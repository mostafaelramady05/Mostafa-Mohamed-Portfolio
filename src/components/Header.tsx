import "./Header.css";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const sections = [
  { name: "Home", id: "hero" },
  { name: "Work", id: "projects" },
  { name: "Skills", id: "skills" },
  { name: "About", id: "about" },
  { name: "Contact", id: "contact" },
];

function useCurrentSection(pathname: string) {
  const [current, setCurrent] = useState("hero");
  const [compact, setCompact] = useState(false);

  useLayoutEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id));
    function update() {
      setCompact(window.scrollY > 40);
      if (pathname !== "/") {
        setCurrent(pathname === "/intake" ? "contact" : "projects");
        return;
      }
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const threshold = Math.max(108, window.innerHeight * 0.28);
      let active = "hero";
      for (const target of targets) {
        if (target && target.getBoundingClientRect().top <= threshold) active = target.id;
      }
      setCurrent(atEnd ? "contact" : active);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return { current, compact };
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  const { pathname, key } = useLocation();
  const { current, compact } = useCurrentSection(pathname);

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
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      desktop.removeEventListener("change", close);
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

  const links = sections.map(({ name, id }) => (
    <Link key={id} to={id === "hero" ? "/" : "/#" + id} aria-current={current === id ? "location" : undefined}>
      {name}
    </Link>
  ));

  return (
    <header className="site-header" data-compact={compact}>
      <div className="nav-shell glass">
        <Link to="/" className="brand" aria-label="Mostafa Elramady home">
          <span aria-hidden="true" className="brand-mark"><i /><i /><i /></span>
          Mostafa Elramady
        </Link>
        <nav aria-label="Main" className="nav-sections"
          style={{ "--selected": sections.findIndex(({ id }) => current === id) } as CSSProperties}>
          {links}
        </nav>
        <div className="flex items-center gap-1 sm:gap-3">
          <button onClick={switchTheme} className="icon-link theme-toggle" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}>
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
      <nav id="mobile-links" ref={menu} hidden={!open} aria-label="Mobile" className="mobile-links glass">
        {links}
      </nav>
    </header>
  );
}
