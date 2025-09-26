import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ChevronDown } from "lucide-react";

export function HeroMagazine() {
  return (
    <section className="relative h-[60vh] min-h-[500px] flex items-center">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1565466603532-c82e565f269e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXJpc3RhJTIwcG91cmluZyUyMGNvZmZlZXxlbnwxfHx8fDE3NTg3MzU4NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Barista pouring coffee"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-sm tracking-widest uppercase text-white/80">Artisan Cafe Menu</p>
              <h2 className="text-4xl lg:text-5xl font-serif leading-tight text-white">
                The Daily Grind
              </h2>
              <p className="text-lg text-white/90">
                Premium Coffee & Fresh Food
              </p>
            </div>
            <p className="text-base text-white/80 leading-relaxed max-w-lg">
              From single-origin pour-overs to artisan pastries, explore our carefully curated menu 
              of exceptional coffee and fresh, locally-sourced food.
            </p>
            <div className="flex items-center space-x-4 text-sm text-white/70">
              <span>Est. 2019</span>
              <span>•</span>
              <span>Daily 6AM-8PM</span>
              <span>•</span>
              <span>Downtown Arts District</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white/70 animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-xs tracking-wide uppercase">View Menu</span>
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>
    </section>
  );
}