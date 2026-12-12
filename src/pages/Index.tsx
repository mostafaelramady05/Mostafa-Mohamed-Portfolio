import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import IntakeForm from "@/components/IntakeForm";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <IntakeForm />
      </main>
      <Footer />
    </>
  );
}
