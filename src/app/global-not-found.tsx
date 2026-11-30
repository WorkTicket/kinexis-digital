import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";
import DocumentShell from "@/components/DocumentShell";
import SiteChrome from "@/components/SiteChrome";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page Not Found | Kinexis Digital",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <DocumentShell locale="en">
      <SiteChrome locale="en">
        <PageHero h1="Page Not Found" sub="That page doesn’t exist or has moved." />
        <section className="section">
          <div className="container center">
            <Link className="btn btn--primary btn--lg" href="/" prefetch={false}>
              Back to Home
            </Link>{" "}
            <Link className="btn btn--ghost btn--lg" href="/contact" prefetch={false}>
              Contact Kinexis
            </Link>
          </div>
        </section>
      </SiteChrome>
    </DocumentShell>
  );
}
