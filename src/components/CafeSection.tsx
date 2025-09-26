import { CafeItemCard } from "./CafeItemCard";
import { CafeItem } from "../data/cafeData";

interface CafeSectionProps {
  title: string;
  items: CafeItem[];
  showTitle?: boolean;
}

export function CafeSection({ title, items, showTitle = true }: CafeSectionProps) {
  if (items.length === 0) return null;

  return (
    <section className="space-y-8">
      {showTitle && (
        <div className="text-center space-y-2">
          <h2 className="text-3xl tracking-tight">{title}</h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <CafeItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}