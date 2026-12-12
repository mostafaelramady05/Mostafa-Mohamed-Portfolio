import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => (
  <main id="main" tabIndex={-1} className="min-h-screen flex items-center justify-center bg-background px-4">
    <div className="text-center max-w-lg">
      <p className="text-sm font-semibold text-primary mb-3">404</p>
      <h1 className="section-title mb-4">Page not found</h1>
      <p className="text-muted-foreground mb-7">You can <Link className="underline" to="/#projects">browse my work</Link> or return home.</p>
      <Button asChild className="rounded-xl"><Link to="/"><ArrowLeft className="w-4 h-4 mr-2" />Return home</Link></Button>
    </div>
  </main>
);

export default NotFound;
