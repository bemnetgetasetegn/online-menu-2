import { Search, Clock, Phone, MapPin, Wifi } from "lucide-react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CafeHeroProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export function CafeHero({ searchTerm, onSearchChange }: CafeHeroProps) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-stone-900 via-amber-900 to-stone-800">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1646681828239-843f5ed340de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb2ZmZWUlMjBzaG9wJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU4Njk2ODAyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="Modern coffee shop interior"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-16 lg:py-24">
        <div className="text-center text-white space-y-6">
          <div className="space-y-4">
            <Badge className="bg-amber-500/20 text-amber-200 border-amber-400/30">
              Artisan Coffee & Fresh Food
            </Badge>
            <h1 className="text-5xl lg:text-6xl text-white tracking-tight">
              Roast & Co.
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Expertly crafted coffee and thoughtfully prepared food in a modern, welcoming space
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/70">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Daily 6:00 AM - 8:00 PM</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>(555) 234-5678</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>Downtown Arts District</span>
            </div>
            <div className="flex items-center gap-2">
              <Wifi className="h-4 w-4" />
              <span>Free WiFi</span>
            </div>
          </div>

          <div className="max-w-lg mx-auto pt-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/60" />
              <Input
                placeholder="Search our menu..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-12 h-12 bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder:text-white/60 focus:bg-white/15 focus:border-white/40"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}