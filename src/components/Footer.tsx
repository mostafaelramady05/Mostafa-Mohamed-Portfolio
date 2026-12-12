import { Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8">
        <Link to="/" className="font-semibold">© {new Date().getFullYear()} Mostafa Elramady</Link>
        <div className="flex flex-wrap items-center gap-1">
          <a href="mailto:mostafaelramady516@gmail.com" className="text-link me-2 text-sm" dir="ltr">
            <Mail /> mostafaelramady516@gmail.com
          </a>
          <a href="https://www.linkedin.com/in/mostafa-mohamed-2749b42a4/" target="_blank" rel="noreferrer" aria-label="Mostafa on LinkedIn" className="icon-link"><Linkedin /></a>
          <a href="https://github.com/mostafaelramady05" target="_blank" rel="noreferrer" aria-label="Mostafa on GitHub" className="icon-link"><Github /></a>
        </div>
      </div>
    </footer>
  );
}
