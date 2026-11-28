import heicConvert from 'heic-convert'
import { readFile, writeFile, readdir } from 'fs/promises'
import { join, basename, extname } from 'path'

const inputDir = 'src/img/group class'
const outputDir = 'src/img/group class'

const files = await readdir(inputDir)
const heicFiles = files.filter(f => extname(f).toLowerCase() === '.heic')

console.log(`Converting ${heicFiles.length} HEIC files...`)

for (const file of heicFiles) {
  const inputPath = join(inputDir, file)
  const outputName = basename(file, extname(file)) + '.jpg'
  const outputPath = join(outputDir, outputName)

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

