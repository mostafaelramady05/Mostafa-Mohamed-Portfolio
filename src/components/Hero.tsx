import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { portrait } from "@/data/metadata";

export default function Hero() {
  return (
    <section id="hero" className="wrap hero">
      <div className="hero-copy">
        <h1>Data analyst<br />&amp; accountant<span className="text-primary">.</span></h1>
        <p className="hero-intro">
          I’m Mostafa Elramady. I use Power BI to flag material shortages and slow-moving stock, and n8n to check invoices before they reach Daftra.
        </p>
        <div className="hero-actions">
          <Link to="/#projects" className="action inline-flex">View my work <ArrowDown /></Link>
          <a href="/Mostafa-Elramady-CV.pdf" download className="action action-outline inline-flex">Download CV <Download /></a>
        </div>
        <div className="hero-social">
          <a href="https://github.com/mostafaelramady05" className="icon-link" aria-label="Mostafa on GitHub" target="_blank" rel="noreferrer"><Github /></a>
          <a href="https://www.linkedin.com/in/mostafa-mohamed-2749b42a4/" className="icon-link" aria-label="Mostafa on LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></a>
          <a href="mailto:mostafaelramady516@gmail.com" className="icon-link" aria-label="Email Mostafa"><Mail /></a>
          <span className="ms-3 flex items-center gap-1.5 border-s border-border ps-5 text-sm font-medium text-muted-foreground"><MapPin size={16} />Based in Egypt</span>
        </div>
      </div>
      <div className="portrait">
        <img {...portrait} width="960" height="1200" alt="Mostafa Elramady" />
      </div>
    </section>
  );
}
