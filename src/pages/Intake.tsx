import Header from "@/components/Header";
import Footer from "@/components/Footer";
import IntakeForm from "@/components/IntakeForm";

const Intake = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main" tabIndex={-1}>
        <IntakeForm standalone />
      </main>
      <Footer />
    </div>
  );
};

export default Intake;
