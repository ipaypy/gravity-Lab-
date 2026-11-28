import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, wa } from "../data/content";
import { Btn } from "./ui";
import logo1 from "../img/Gambar 3.png";
export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-ink border-b border-paper/10">
      <nav
        className="mx-auto flex h-[88px] max-w-7xl items-center justify-between px-6 md:px-12"
        aria-label="Main"
      >
        <a href="#home" className="shrink-0">
          <img
            src={logo1}
            alt="Gravity Lab"
            width={240}
            height={72}
            className="h-[66px] w-auto object-contain"
          />
        </a>
        <ul className="hidden lg:flex items-center gap-8">
          {nav.map(([l, id]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="text-sm font-semibold transition-colors hover:underline decoration-green decoration-2 underline-offset-8"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block">
          <Btn href={wa()} target="_blank" rel="noreferrer">
            Join our class
          </Btn>
        </div>
        <button
          className="lg:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="lg:hidden bg-ink border-t border-paper/10 px-6 pb-8">
          {nav.map(([l, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="block py-4 text-2xl font-bold uppercase border-b border-paper/10"
            >
              {l}
            </a>
          ))}
          <div className="mt-6">
            <Btn href={wa()} target="_blank" rel="noreferrer">
              Join our class
            </Btn>
          </div>
        </div>
      )}
    </header>
  );
}
