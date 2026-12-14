import { Download } from "lucide-react";

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="wrap section-spacing grid items-start gap-7 lg:grid-cols-[2fr_3fr] lg:gap-20">
      <div>
        <h2 className="section-title">About me</h2>
        <a className="text-link mt-4" href="/Mostafa-Elramady-CV.pdf" download>Download CV <Download /></a>
      </div>
      <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
        <p>I’m Mostafa Mohamed Elramady, a data analyst based in Egypt. Since May 2025, I’ve worked remotely as a general accountant for an accounting office serving Saudi businesses.</p>
        <p>My day-to-day work includes sales and purchase invoices, tax returns and zakat returns. That experience shapes the questions I ask when building reports. Is the period complete? Can we trace a balance back to its source?</p>
        <p>Alongside my accounting role, I’ve delivered four Power BI dashboards for clients covering production planning, inventory, childcare operations and salon performance.</p>
        <p>I’m a fourth-year Business Information Systems student at Tanta University with an overall grade of Excellent.</p>
      </div>
    </section>
  );
}
