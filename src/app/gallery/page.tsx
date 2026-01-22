import { GalleryGrid } from "@/components/gallery-grid";
import { paintings } from "@/lib/paintings";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paintings for Sale | PROCHA",
  description: "Original paintings available for purchase. Black ink, white paper, occasional blood.",
};

export default function GalleryPage() {
  return (
    <div className="py-16 bg-paper-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-xs tracking-[0.3em] text-ink-500 mb-4">
            PAINTINGS FOR SALE
          </h1>
          <p className="text-ink-400 text-sm max-w-md mx-auto">
            Original works on paper and canvas. Worldwide shipping available.
          </p>
        </div>

        <GalleryGrid paintings={paintings} />

        {/* Contact Note */}
        <div className="mt-20 text-center py-12 border-t border-ink-100">
          <p className="text-sm text-ink-600 mb-2">
            Questions about a piece?
          </p>
          <a
            href="mailto:hello@procha.studio"
            className="text-blood-500 hover:text-blood-600 text-sm tracking-wide transition-colors"
          >
            hello@procha.studio
          </a>
        </div>
      </div>
    </div>
  );
}
