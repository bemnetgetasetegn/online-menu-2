import { ImageWithFallback } from "./figma/ImageWithFallback";

export function EditorialStory() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm tracking-widest uppercase text-gray-500">Our Story</p>
              <h2 className="text-4xl lg:text-5xl font-serif leading-tight">
                Where Coffee Meets Craft
              </h2>
            </div>
            
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p className="text-lg">
                Founded in 2019, The Daily Grind began as a passion project to bring exceptional coffee 
                culture to our community. We believe that every cup should tell a story—from the farmers 
                who grow our beans to the skilled baristas who craft your perfect drink.
              </p>
              
              <p>
                Our commitment extends beyond just great coffee. We source directly from sustainable farms, 
                support local artists and musicians, and create a space where neighbors become friends over 
                shared conversations and perfect brews.
              </p>
              
              <p>
                Whether you're here for our award-winning single-origin pour-overs, house-made pastries, 
                or simply a quiet moment with your laptop, we're dedicated to making every visit memorable.
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center">
                <div className="text-2xl font-serif">50+</div>
                <div className="text-xs tracking-wide uppercase text-gray-500">Coffee Origins</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-serif">5</div>
                <div className="text-xs tracking-wide uppercase text-gray-500">Awards Won</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-serif">1000+</div>
                <div className="text-xs tracking-wide uppercase text-gray-500">Happy Customers</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1625225314254-6ddc29a3dd56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwY2FmZSUyMGludGVyaW9yfGVufDF8fHx8MTc1ODY5OTc3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Minimalist cafe interior"
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white border border-gray-200 flex items-center justify-center">
              <div className="text-center">
                <div className="text-lg font-serif">Est.</div>
                <div className="text-2xl font-serif">2019</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}