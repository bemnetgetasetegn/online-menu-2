import { Search, Clock, Phone, MapPin } from "lucide-react";
import { Input } from "./ui/input";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface MenuHeroProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export function MenuHero({ searchTerm, onSearchChange }: MenuHeroProps) {
  return (
    <div className="relative h-80 bg-gradient-to-r from-black/60 to-black/40 overflow-hidden">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1728891715962-ffee8c61e38e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwcmVzdGF1cmFudCUyMGludGVyaW9yfGVufDF8fHx8MTc1ODY3NTU1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="Restaurant interior"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
      
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-4">
        <h1 className="text-5xl mb-4 text-white">Lumière</h1>
        <p className="text-xl mb-8 text-white/90 max-w-2xl">
          Fine dining experience where culinary artistry meets exceptional service
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center mb-8">
          <div className="flex items-center gap-2 text-white/80">
            <Clock className="h-4 w-4" />
            <span>Open 5:00 PM - 11:00 PM</span>
          </div>
          <div className="flex items-center gap-2 text-white/80">
            <Phone className="h-4 w-4" />
            <span>(555) 987-6543</span>
          </div>
          <div className="flex items-center gap-2 text-white/80">
            <MapPin className="h-4 w-4" />
            <span>Downtown District</span>
          </div>
        </div>

        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search our menu..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/60 backdrop-blur-sm"
          />
        </div>
      </div>
    </div>
  );
}