import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Card } from "../components/ui";

export default function NotFound() {
  return (
    <section className="section grid min-h-[70vh] place-items-center px-4">
      <Card className="max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">404</p>
        <h1 className="mt-3 text-3xl font-bold">This page is not available.</h1>
        <p className="mt-3 text-muted-foreground">Use the portfolio navigation to get back to the recruiter-facing sections.</p>
        <Link className="button-primary mx-auto mt-6" to="/">
          <ArrowLeft size={16} />
          Back home
        </Link>
      </Card>
    </section>
  );
}
