import { Instagram, Facebook, Twitter, MapPin, Clock, Phone, Mail } from "lucide-react";
import { Button } from "./ui/button";

export function EditorialFooter() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-serif">The Daily Grind</h3>
            <p className="text-gray-400 leading-relaxed">
              Crafting exceptional coffee experiences since 2019. 
              Your neighborhood cafe for artisan coffee, fresh food, and community connections.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white p-2">
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-lg font-medium">Menu</h4>
            <div className="space-y-3 text-gray-400">
              <a href="#coffee" className="block hover:text-white transition-colors">Coffee & Espresso</a>
              <a href="#tea" className="block hover:text-white transition-colors">Tea & Specialty Drinks</a>
              <a href="#pastries" className="block hover:text-white transition-colors">Pastries & Baked Goods</a>
              <a href="#breakfast" className="block hover:text-white transition-colors">Breakfast</a>
              <a href="#lunch" className="block hover:text-white transition-colors">Lunch</a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-lg font-medium">Hours</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center space-x-3">
                <Clock className="h-4 w-4 flex-shrink-0" />
                <div>
                  <div>Mon - Fri: 6:00 AM - 8:00 PM</div>
                  <div>Sat - Sun: 7:00 AM - 9:00 PM</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-lg font-medium">Contact</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <div>
                  <div>123 Artisan Street</div>
                  <div>Creative District</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>(555) 123-BREW</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>hello@dailygrind.cafe</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500">
          <p>&copy; 2025 The Daily Grind. All rights reserved. Made with ☕ and passion.</p>
        </div>
      </div>
    </footer>
  );
}