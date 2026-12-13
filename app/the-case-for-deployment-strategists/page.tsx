import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "The Case for Deployment Strategists — Vyomesh Iyengar",
  description:
    "A short essay on why more organizations should invest in deployment strategists and why Vyomesh Iyengar is excited by that work.",
};

export default function DeploymentStrategistsPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1">
        <article className="site-shell--content section-space stack-lg">
          <div className="stack-sm">
            <p className="eyebrow">Essay</p>
            <h1 className="page-title page-title--article">
              The case for Deployment Strategists
            </h1>
          </div>

          <div className="stack-md">
            <p className="body-text">
              More and more organizations are hiring a new role: a Deployment
              Strategist. But what does a Deployment Strategist do, and why do
              far more organizations need one even if they&apos;ve never
              considered it before?
            </p>
            <p className="body-text">
              When technology meets real-world operations, products cannot be
              developed in isolation from the people and processes they are
              meant to support. Deployment Strategists embed with teams on the
              ground, map workflows, shadow employees, surface pain points, and
              translate those findings into better product decisions. They help
              design rollouts, enable adoption, write playbooks, and align the
              people who have to make the new system work.
            </p>
            <p className="body-text">
              Their job also doesn&apos;t end at launch. They monitor outcomes,
              validate data, collect feedback, and feed those learnings back
              into product and engineering so the solution keeps getting better
              over time. In other words: they help organizations implement the
              right tools, in the right way, for durable impact.
            </p>
            <p className="body-text">
              This role isn&apos;t hypothetical. Companies like{" "}
              <a
                href="https://jobs.lever.co/palantir/e0ab8226-b928-4e3a-bf87-08fe7b1ea595"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                Palantir
              </a>
              ,{" "}
              <a
                href="https://job-boards.greenhouse.io/valon/jobs/4448396006"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                Valon
              </a>
              ,{" "}
              <a
                href="https://jobs.ashbyhq.com/kaizenlabs/ead8ba09-abe7-4b57-86a5-5bc24b79d7cf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                Kaizen Labs
              </a>
              , and{" "}
              <a
                href="https://careers.salesforce.com/en/jobs/jr305206/agentforceai-deployment-strategist-multiple-levels/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                Salesforce
              </a>{" "}
              have all carved out versions of it.
            </p>
          </div>

          <section className="surface-card">
            <div className="surface-card__body stack-md">
              <p className="eyebrow">Why I fit this work</p>
              <h2 className="section-title">
                The intersection of strategy, systems, and people is where I do
                my best work.
              </h2>
              <p className="body-text">
                I have a technical background in engineering from the University
                of Waterloo, experience in roles that sit close to people and
                data, and a strong bias toward finding the right problem before
                trying to solve it.
              </p>
              <ul className="list-clean">
                <li className="body-text">
                  Running{" "}
                  <Link href="/work/zynga" className="inline-link">
                    A/B tests on a product with millions of daily users
                  </Link>{" "}
                  to rethink user inflows.
                </li>
                <li className="body-text">
                  Working with engineers, designers, and data scientists to
                  contextualize signals while{" "}
                  <Link href="/work/roblox" className="inline-link">
                    evaluating civility on the Roblox platform
                  </Link>
                  .
                </li>
                <li className="body-text">
                  Building{" "}
                  <Link href="/work/deep-tech" className="inline-link">
                    NLP-driven market analyses
                  </Link>{" "}
                  that shaped a $150M investment thesis.
                </li>
              </ul>
            </div>
          </section>

          <div className="stack-md">
            <p className="body-text">
              Across gaming, trust and safety, venture capital, and public
              sector work, I&apos;ve consistently had to learn fast, embed in
              unfamiliar contexts, and connect technical possibilities with
              human adoption. At KPMG, I helped scope opportunities that opened
              new revenue paths. At AccuWeather, I helped launch a new platform
              experience into tens of thousands of vehicles. In my capstone, I
              used machine learning to help reduce waste for technicians using
              telemetry data.
            </p>
            <p className="body-text">
              Looking ahead, I see AI as a way to amplify this work: automate
              repetitive tasks, surface better insights, personalize rollouts at
              scale, and help teams learn faster from what&apos;s actually
              happening in the field.
            </p>
            <p className="body-text">
              If any of this resonates with the needs of your team, email me at{" "}
              <a
                href="mailto:vyomeshiyengar@gmail.com"
                className="inline-link"
              >
                vyomeshiyengar@gmail.com
              </a>{" "}
              and I&apos;d love to chat.
            </p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
