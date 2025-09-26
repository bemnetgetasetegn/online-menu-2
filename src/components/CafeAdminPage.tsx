import { useState } from "react";
import { AdminLayout } from "./AdminLayout";
import { CafeAdminTable } from "./CafeAdminTable";
import { CafeItemForm } from "./CafeItemForm";
import { CafeItem } from "../data/cafeData";

interface CafeAdminPageProps {
  items: CafeItem[];
  onItemsChange: (items: CafeItem[]) => void;
  onBackToMenu: () => void;
}

type AdminView = "table" | "add" | "edit";

export function CafeAdminPage({ items, onItemsChange, onBackToMenu }: CafeAdminPageProps) {
  const [currentView, setCurrentView] = useState<AdminView>("table");
  const [editingItem, setEditingItem] = useState<CafeItem | null>(null);

  const handleAddItem = () => {
    setEditingItem(null);
    setCurrentView("add");
  };

  const handleEditItem = (item: CafeItem) => {
    setEditingItem(item);
    setCurrentView("edit");
  };

  const handleDeleteItem = (id: string) => {
    const updatedItems = items.filter((item) => item.id !== id);
    onItemsChange(updatedItems);
  };

  const handleSaveItem = (itemData: Omit<CafeItem, 'id'> & { id?: string }) => {
    if (itemData.id) {
      // Edit existing item
      const updatedItems = items.map((item) =>
        item.id === itemData.id ? { ...itemData, id: itemData.id } : item
      );
      onItemsChange(updatedItems);
    } else {
      // Add new item
      const newItem = {
        ...itemData,
        id: Date.now().toString(), // Simple ID generation for demo
      };
      onItemsChange([...items, newItem]);
    }
    setCurrentView("table");
    setEditingItem(null);
  };

  const handleCancel = () => {
    setCurrentView("table");
    setEditingItem(null);
  };

  return (
    <AdminLayout onBackToMenu={onBackToMenu}>
      {currentView === "table" && (
        <CafeAdminTable
          items={items}
          onAdd={handleAddItem}
          onEdit={handleEditItem}
          onDelete={handleDeleteItem}
        />
      )}
      
      {(currentView === "add" || currentView === "edit") && (
        <div className="flex justify-center">
          <CafeItemForm
            item={editingItem}
            onSave={handleSaveItem}
            onCancel={handleCancel}
          />
        </div>
      )}
    </AdminLayout>
  );
}