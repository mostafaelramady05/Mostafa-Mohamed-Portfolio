import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const sections = [
  { name: "Work", href: "/#projects" },
  { name: "Skills", href: "/#skills" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const { hash, key } = useLocation();

  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: Event) {
      const target = event.target as Node;
      if (!menu.current?.contains(target) && !trigger.current?.contains(target)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  function switchTheme() {
    const enabled = !dark;
    setDark(enabled);
    document.documentElement.classList.toggle("dark", enabled);
    try {
      localStorage.setItem("darkMode", String(enabled));
    } catch {
      // The current document can still switch themes when storage is blocked.
    }
  }

  const links = sections.map(({ name, href }) => (
    <Link key={href} to={href} aria-current={href === "/" + hash ? "location" : undefined}
      className="block px-4 py-3 text-sm font-semibold text-muted-foreground hover:text-primary aria-[current]:text-primary">
      {name}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-border/75 bg-background">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-2">
        <Link to="/" className="inline-flex items-center gap-2.5 text-lg font-extrabold tracking-tight" aria-label="Mostafa Elramady home">
          <span aria-hidden="true" className="brand-mark"><i /><i /><i /></span>
          <span>Mostafa<span className="hidden min-[380px]:inline"> Elramady</span></span>
        </Link>
        <nav aria-label="Main" className="hidden items-center lg:flex">{links}</nav>
        <div className="flex items-center gap-1 sm:gap-3">
          <button onClick={switchTheme} className="icon-link" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <Link className="action hidden sm:inline-flex" to="/#contact">
            Start a project <ArrowUpRight />
          </Link>
          <button ref={trigger} className="icon-link lg:hidden" onClick={() => setOpen(!open)}
            aria-label="Toggle navigation menu" aria-expanded={open} aria-controls="mobile-links">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav id="mobile-links" ref={menu} hidden={!open} aria-label="Mobile"
        className="absolute inset-x-0 top-full border-b border-border bg-background px-2 pb-3 shadow-lg lg:hidden">
        {links}
      </nav>
    </header>
  );
}
