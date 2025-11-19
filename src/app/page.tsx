import { MapPin, Star, Clock, Phone, ExternalLink, UtensilsCrossed } from "lucide-react";

export default function Home() {
  const restaurants = [
    {
      id: 1,
      name: "Sukiyabashi Jiro",
      cuisine: "Sushi",
      rating: 4.9,
      location: "Ginza, Chuo City",
      price: "¥30,000+",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop",
      description: "World-renowned sushi restaurant offering an omakase experience that defines perfection.",
      tags: ["Michelin 3-Star", "Omakase", "Legendary"]
    },
    {
      id: 2,
      name: "Narisawa",
      cuisine: "Innovative Satoyama",
      rating: 4.8,
      location: "Minami Aoyama, Minato City",
      price: "¥35,000+",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop",
      description: "Innovative cuisine inspired by the rich nature of Japan, known as 'Satoyama' style.",
      tags: ["World's 50 Best", "Sustainable", "Modern"]
    },
    {
      id: 3,
      name: "Kagari",
      cuisine: "Ramen",
      rating: 4.7,
      location: "Ginza, Chuo City",
      price: "¥1,500+",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=2070&auto=format&fit=crop",
      description: "Famous for its creamy chicken paitan broth that attracts queues from around the world.",
      tags: ["Ramen", "Casual", "Creamy Broth"]
    },
    {
      id: 4,
      name: "Tempura Kondo",
      cuisine: "Tempura",
      rating: 4.8,
      location: "Ginza, Chuo City",
      price: "¥20,000+",
      image: "https://images.unsplash.com/photo-1605494701190-6c5025816f38?q=80&w=2071&auto=format&fit=crop",
      description: "Elevating tempura to an art form with light, crisp batters and seasonal ingredients.",
      tags: ["Michelin 2-Star", "Traditional", "Counter Seat"]
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-amber-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="w-6 h-6 text-amber-500" />
              <span className="font-bold text-xl tracking-tight">Tokyo<span className="text-amber-500">Gourmet</span></span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#" className="hover:text-amber-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">Home</a>
                <a href="#featured" className="hover:text-amber-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">Featured</a>
                <a href="#areas" className="hover:text-amber-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">Areas</a>
                <a href="#about" className="hover:text-amber-500 transition-colors px-3 py-2 rounded-md text-sm font-medium">About</a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent z-10" />
          <img
            src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1974&auto=format&fit=crop"
            alt="Tokyo Night Street"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Discover Tokyo's <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600">
              Culinary Secrets
            </span>
          </h1>
          <p className="text-lg md:text-xl text-neutral-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            From hidden alleyway izakayas to world-class Michelin stars.
            Explore the finest dining experiences Tokyo has to offer.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg shadow-amber-900/20">
              Explore Restaurants
            </button>
            <button className="px-8 py-4 bg-neutral-800/50 hover:bg-neutral-800 text-white border border-neutral-700 rounded-full font-semibold backdrop-blur-sm transition-all">
              View Map
            </button>
          </div>
        </div>
      </div>

      {/* Featured Section */}
      <div id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Curated Selections</h2>
            <p className="text-neutral-400">Hand-picked recommendations for the discerning palate</p>
          </div>
          <a href="#" className="hidden sm:flex items-center text-amber-500 hover:text-amber-400 transition-colors">
            View all <ExternalLink className="w-4 h-4 ml-2" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {restaurants.map((restaurant) => (
            <div key={restaurant.id} className="group relative bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 hover:border-amber-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-amber-900/10">
              <div className="aspect-video overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent opacity-60 z-10" />
                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 z-20 bg-neutral-950/70 backdrop-blur-md px-3 py-1 rounded-full border border-neutral-800 flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-bold">{restaurant.rating}</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1 group-hover:text-amber-500 transition-colors">{restaurant.name}</h3>
                    <p className="text-neutral-400 text-sm flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {restaurant.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-amber-500 font-semibold">{restaurant.price}</p>
                    <p className="text-neutral-500 text-xs">{restaurant.cuisine}</p>
                  </div>
                </div>

                <p className="text-neutral-300 mb-6 line-clamp-2">
                  {restaurant.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {restaurant.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-neutral-800 text-neutral-300 text-xs rounded-full border border-neutral-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-neutral-900 border-t border-neutral-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <UtensilsCrossed className="w-6 h-6 text-amber-500" />
              <span className="font-bold text-xl tracking-tight">Tokyo<span className="text-amber-500">Gourmet</span></span>
            </div>
            <div className="text-neutral-500 text-sm">
              © 2024 Tokyo Gourmet Guide. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
