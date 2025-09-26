import { useState } from "react";
import { EditorialCafePage } from "./components/EditorialCafePage";
import { CafeAdminPage } from "./components/CafeAdminPage";
import { cafeItems as initialCafeItems } from "./data/cafeData";
import { CafeItem } from "./data/cafeData";

type AppView = "cafe" | "admin";

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>("cafe");
  const [cafeItems, setCafeItems] = useState<CafeItem[]>(initialCafeItems);

  const handleOpenAdmin = () => {
    setCurrentView("admin");
  };

  const handleBackToMenu = () => {
    setCurrentView("cafe");
  };

  const handleItemsChange = (items: CafeItem[]) => {
    setCafeItems(items);
  };

  return (
    <>
      {currentView === "cafe" && (
        <EditorialCafePage
          items={cafeItems}
          onOpenAdmin={handleOpenAdmin}
        />
      )}
      
      {currentView === "admin" && (
        <CafeAdminPage
          items={cafeItems}
          onItemsChange={handleItemsChange}
          onBackToMenu={handleBackToMenu}
        />
      )}
    </>
  );
}