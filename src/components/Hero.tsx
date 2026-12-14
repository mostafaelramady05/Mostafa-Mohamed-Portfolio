import "./Hero.css";
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { portrait } from "@/data/metadata";

export default function Hero() {
  return (
    <section id="hero" className="hero wrap">
      <div className="hero-copy">
        <p className="hero-label"><MapPin size={16} /> Based in Egypt</p>
        <h1>Data analyst <span>&amp; accountant.</span></h1>
        <p className="hero-intro">
          I’m a general accountant working with Saudi businesses. I’ve delivered four Power BI dashboards for clients and built a workflow to check and record the purchase invoices I handle in Daftra.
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
      <div className="portrait">
        <img {...portrait} width="960" height="1200" alt="Mostafa Elramady" />
      </div>
    </section>
  );
}
