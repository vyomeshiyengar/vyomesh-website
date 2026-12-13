import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1">
        <section className="site-shell section-space stack-lg">
          <div className="stack-sm">
            <p className="eyebrow">404</p>
            <h1 className="page-title">Page not found</h1>
            <p className="body-text">
              This page doesn&apos;t exist or has moved.
            </p>
          </div>
          <div>
            <Link href="/landing" className="button-base button-primary">
              Go to home
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
