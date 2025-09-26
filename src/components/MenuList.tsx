import { MenuListItem } from "./MenuListItem";
import { MenuItem } from "./MenuCard";

interface MenuListProps {
  title: string;
  items: MenuItem[];
}

export function MenuList({ title, items }: MenuListProps) {
  if (items.length === 0) return null;

  return (
    <section className="mb-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl mb-2">{title}</h2>
        <div className="w-24 h-0.5 bg-primary mx-auto"></div>
      </div>
      
      <div className="max-w-4xl mx-auto">
        {items.map((item, index) => (
          <MenuListItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}