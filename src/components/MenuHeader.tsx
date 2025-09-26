import { Search, MapPin, Clock } from "lucide-react";
import { Input } from "./ui/input";

interface MenuHeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export function MenuHeader({ searchTerm, onSearchChange }: MenuHeaderProps) {
  return (
    <div className="bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="text-center mb-6">
          <h1 className="mb-2">Bella Vista Restaurant</h1>
          <p className="text-muted-foreground">
            Authentic Italian cuisine crafted with passion and tradition
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>123 Main St, Downtown</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Open until 10:00 PM</span>
            </div>
          </div>
          
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </div>
    </div>
  );
}