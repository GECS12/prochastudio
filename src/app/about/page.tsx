import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | PROCHA",
  description: "About the artist and the work.",
};

export default function AboutPage() {
  return (
    <div className="py-16 bg-paper-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-16">
          <h1 className="text-xs tracking-[0.3em] text-ink-500 mb-4">
            ABOUT
          </h1>
        </div>

        <div className="space-y-8 text-ink-600 leading-relaxed">
          <p>
            Working primarily in black ink on paper, with occasional touches of
            dark red. The work explores the tension between control and chaos,
            the deliberate and the accidental.
          </p>
          <p>
            Each piece is an original—there are no reproductions except for
            numbered limited edition prints. When a painting sells, it&apos;s gone.
          </p>
          <p>
            Based in Portugal. Shipping worldwide with full insurance and
            tracking.
          </p>
        </div>

        {/* Process */}
        <div className="mt-20 pt-12 border-t border-ink-100">
          <h2 className="text-xs tracking-[0.3em] text-ink-500 mb-8 text-center">
            PROCESS
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-ink-400 text-xs tracking-wide mb-2">01</p>
              <p className="text-ink-700 text-sm">Ink on paper</p>
            </div>
            <div>
              <p className="text-ink-400 text-xs tracking-wide mb-2">02</p>
              <p className="text-ink-700 text-sm">No sketches</p>
            </div>
            <div>
              <p className="text-ink-400 text-xs tracking-wide mb-2">03</p>
              <p className="text-ink-700 text-sm">One take</p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="mt-20 pt-12 border-t border-ink-100 text-center">
          <h2 className="text-xs tracking-[0.3em] text-ink-500 mb-8">
            CONTACT
          </h2>
          <div className="space-y-4">
            <p>
              <a
                href="mailto:hello@procha.studio"
                className="text-ink-700 hover:text-blood-500 transition-colors"
              >
                hello@procha.studio
              </a>
            </p>
            <p>
              <a
                href="https://instagram.com/procha.studio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-400 hover:text-blood-500 text-sm transition-colors"
              >
                @procha.studio
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
