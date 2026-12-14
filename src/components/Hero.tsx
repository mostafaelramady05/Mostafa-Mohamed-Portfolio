import "./Hero.css";
import { ArrowDown, ArrowUpRight, Check, Download, FileText, Github, Linkedin, Mail, MapPin, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import { portrait } from "@/data/metadata";

function Portrait() {
  return (
    <div className="portrait">
      <div className="portrait-frame">
        <img {...portrait} width="960" height="1200" alt="Mostafa Elramady" />
      </div>
      <Link to="/#projects" className="tool-float bi-link" aria-label="Explore my Power BI dashboards">
        <span className="tool-glass glass">
          <span className="bi-logo" aria-hidden="true"><i /><i /><i /></span>
          Power BI
        </span>
      </Link>
      <Link to="/#purchase-invoice-automation" className="tool-float automation-link">
        <span className="tool-glass glass">
          <span className="flow-icons" aria-hidden="true">
            <FileText /><i /><Workflow /><i /><Check />
          </span>
          <span className="flex items-center justify-between gap-2">Invoice automation <ArrowUpRight size={16} /></span>
        </span>
      </Link>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="hero wrap">
      <div className="hero-copy">
        <p className="hero-label"><MapPin size={16} /> Based in Egypt</p>
        <h1>Data analyst <span>&amp; accountant.</span></h1>
        <p className="hero-intro">
          I build Power BI dashboards that help teams plan production, manage stock and track profit. I also automate invoice checks with n8n and Daftra.
        </p>
        <div className="hero-actions">
          <Link to="/#projects" className="action inline-flex">View my work <ArrowDown /></Link>
          <a href="/Mostafa-Elramady-CV.pdf" download className="action action-outline inline-flex">Download CV <Download /></a>
        </div>
        <div className="hero-social">
          <a href="https://github.com/mostafaelramady05" className="icon-link" aria-label="Mostafa on GitHub" target="_blank" rel="noreferrer"><Github /></a>
          <a href="https://www.linkedin.com/in/mostafa-mohamed-2749b42a4/" className="icon-link" aria-label="Mostafa on LinkedIn" target="_blank" rel="noreferrer"><Linkedin /></a>
          <a href="mailto:mostafaelramady516@gmail.com" className="icon-link" aria-label="Email Mostafa"><Mail /></a>
        </div>
      </div>
      <Portrait />
    </section>
  );
}
