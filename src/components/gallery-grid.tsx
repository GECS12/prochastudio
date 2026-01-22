import { PaintingCard } from "@/components/painting-card";
import type { Painting } from "@/lib/paintings";

interface GalleryGridProps {
  paintings: Painting[];
  showFeaturedOnly?: boolean;
}

export function GalleryGrid({ paintings, showFeaturedOnly = false }: GalleryGridProps) {
  const displayPaintings = showFeaturedOnly
    ? paintings.filter((p) => p.featured)
    : paintings;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {displayPaintings.map((painting) => (
        <PaintingCard key={painting.id} painting={painting} />
      ))}
    </div>
  );
}
