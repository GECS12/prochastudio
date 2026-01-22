import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Prints | PROCHA",
  description: "Limited edition prints of original works.",
};

const prints = [
  {
    id: "p1",
    title: "Fragment (Print)",
    edition: "Edition of 25",
    price: 85,
    soldOut: false,
  },
  {
    id: "p2",
    title: "Untitled I (Print)",
    edition: "Edition of 25",
    price: 85,
    soldOut: false,
  },
  {
    id: "p3",
    title: "Study in Black No. 3",
    edition: "Edition of 15",
    price: 95,
    soldOut: true,
  },
];

export default function PrintsPage() {
  return (
    <div className="py-16 bg-paper-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-xs tracking-[0.3em] text-ink-500 mb-4">
            PRINTS
          </h1>
          <p className="text-ink-400 text-sm max-w-md mx-auto">
            Limited edition archival prints on Hahnemühle paper.
            Each print is numbered and signed.
          </p>
        </div>

        <div className="divide-y divide-ink-100">
          {prints.map((print) => (
            <div
              key={print.id}
              className="py-8 flex items-center justify-between"
            >
              <div>
                <h3 className="text-ink-900 text-sm font-light">
                  {print.title}
                </h3>
                <p className="text-ink-400 text-xs mt-1">{print.edition}</p>
              </div>
              <div className="text-right">
                {print.soldOut ? (
                  <span className="text-ink-400 text-sm">Sold Out</span>
                ) : (
                  <>
                    <p className="text-ink-800 text-sm">€{print.price}</p>
                    <button className="text-blood-500 hover:text-blood-600 text-xs mt-1 transition-colors">
                      Add to cart
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center py-12 border-t border-ink-100">
          <p className="text-ink-500 text-sm mb-4">
            All prints ship flat, worldwide.
          </p>
          <p className="text-ink-400 text-xs">
            Free shipping on orders over €150
          </p>
        </div>
      </div>
    </div>
  );
}
