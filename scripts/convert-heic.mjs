import heicConvert from 'heic-convert'
import { readFile, writeFile, readdir, access } from 'fs/promises'
import { join, basename, extname } from 'path'

const inputDir = 'src/img/group class'
const outputDir = 'src/img/group class'

const files = await readdir(inputDir)
const heicFiles = files.filter(f => extname(f).toLowerCase() === '.heic')

console.log(`Found ${heicFiles.length} HEIC files...`)

for (const file of heicFiles) {
  const inputPath = join(inputDir, file)
  const outputName = basename(file, extname(file)) + '.jpg'
  const outputPath = join(outputDir, outputName)

  const exists = await access(outputPath).then(() => true, () => false)
  if (exists) {
    console.log(`  - ${outputName} already exists, skipping`)
    continue
  }

  const inputBuffer = await readFile(inputPath)
  const outputBuffer = await heicConvert({
    buffer: inputBuffer,
    format: 'JPEG',
    quality: 0.82,
  })

  await writeFile(outputPath, Buffer.from(outputBuffer))
  console.log(`  ✓ ${file} → ${outputName}`)
}

console.log('Done.')

