import { EditorialItem } from "./EditorialItem";
import { CafeItem } from "../data/cafeData";

interface EditorialGridProps {
  title: string;
  items: CafeItem[];
}

export function EditorialGrid({ title, items }: EditorialGridProps) {
  if (items.length === 0) return null;

  // Create layout pattern for variety
  const getItemLayout = (index: number, totalItems: number) => {
    if (index === 0 && totalItems > 3) return 'large';
    if (index % 5 === 1 || index % 5 === 4) return 'small';
    return 'medium';
  };

  const getFeatured = (index: number) => {
    return index === 0; // First item is featured
  };

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl lg:text-5xl font-serif mb-4">{title}</h2>
          <div className="w-24 h-px bg-gray-900 mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 auto-rows-auto gap-6 lg:gap-8">
          {items.map((item, index) => (
            <EditorialItem
              key={item.id}
              item={item}
              layout={getItemLayout(index, items.length)}
              featured={getFeatured(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}