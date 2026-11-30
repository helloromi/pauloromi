import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales — Paul Oromi",
  description:
    "Mentions légales du site pauloromi.com : éditeur, directeur de la publication et hébergeur.",
  alternates: {
    canonical: "/mentions-legales",
  },
};

export default function MentionsLegalesPage() {
  return (
    <div className="grain min-h-screen bg-cream text-ink">
      <main className="mx-auto max-w-2xl px-6 pt-14 pb-20 sm:px-10 sm:pt-20">
        <nav
          className="label fade-up text-ink-soft"
          style={{ "--stagger": 0 } as React.CSSProperties}
          aria-label="Retour à l’accueil"
        >
          <Link
            href="/"
            className="link-underline tap-expand transition-colors hover:text-blue"
          >
            Paul Oromi
          </Link>
        </nav>

        <h1 className="mt-10 font-serif text-4xl leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl">
          Mentions légales
        </h1>

        <div className="mt-10 flex flex-col gap-8 text-base leading-7 text-ink-soft">
          <section>
            <h2 className="label text-ink">Éditeur</h2>
            <p className="mt-2">
              Ce site est édité par Paul Oromi, éditeur à titre personnel et non
              professionnel.
            </p>
          </section>

          <section>
            <h2 className="label text-ink">Directeur de la publication</h2>
            <p className="mt-2">Paul Oromi</p>
          </section>

          <section>
            <h2 className="label text-ink">Contact</h2>
            <p className="mt-2">
              <a
                href="mailto:hello@pauloromi.com"
                className="link-underline text-blue"
              >
                hello@pauloromi.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="label text-ink">Hébergeur</h2>
            <p className="mt-2">
              Vercel Inc.
              <br />
              440 N Barranca Ave #4133, Covina, CA 91723, États-Unis
              <br />
              <a
                href="https://vercel.com"
                className="link-underline text-blue"
                target="_blank"
                rel="noreferrer"
              >
                vercel.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="label text-ink">Propriété intellectuelle</h2>
            <p className="mt-2">
              Sauf mention contraire, les contenus présents sur ce site
              (textes, visuels, code) sont la propriété de leur auteur. Toute
              reproduction sans autorisation est interdite.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
