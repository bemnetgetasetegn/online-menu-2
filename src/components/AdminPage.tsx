import { useState } from "react";
import { AdminLayout } from "./AdminLayout";
import { AdminMenuTable } from "./AdminMenuTable";
import { MenuItemForm } from "./MenuItemForm";
import { MenuItem } from "./MenuCard";

interface AdminPageProps {
  items: MenuItem[];
  onItemsChange: (items: MenuItem[]) => void;
  onBackToMenu: () => void;
}

type AdminView = "table" | "add" | "edit";

export function AdminPage({ items, onItemsChange, onBackToMenu }: AdminPageProps) {
  const [currentView, setCurrentView] = useState<AdminView>("table");
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const handleAddItem = () => {
    setEditingItem(null);
    setCurrentView("add");
  };

  const handleEditItem = (item: MenuItem) => {
    setEditingItem(item);
    setCurrentView("edit");
  };

  const handleDeleteItem = (id: string) => {
    const updatedItems = items.filter((item) => item.id !== id);
    onItemsChange(updatedItems);
  };

  const handleSaveItem = (itemData: Omit<MenuItem, 'id'> & { id?: string }) => {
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
        <AdminMenuTable
          items={items}
          onAdd={handleAddItem}
          onEdit={handleEditItem}
          onDelete={handleDeleteItem}
        />
      )}
      
      {(currentView === "add" || currentView === "edit") && (
        <div className="flex justify-center">
          <MenuItemForm
            item={editingItem}
            onSave={handleSaveItem}
            onCancel={handleCancel}
          />
        </div>
      )}
    </AdminLayout>
  );
}