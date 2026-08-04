"use client";
import { useState } from "react";
import { ShoppingCart, Phone, MapPin, Star, Fish, Truck, Shield, Heart } from "lucide-react";

export default function FishMarket() {
  const [cartItems, setCartItems] = useState(0);
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Fish" },
    { id: "freshwater", name: "Freshwater" },
    { id: "saltwater", name: "Saltwater" },
    { id: "shellfish", name: "Shellfish" },
    { id: "specialty", name: "Specialty" },
  ];

  const featuredFish = [
    {
      id: 1,
      name: "Fresh Salmon Fillet",
      price: 24.99,
      category: "saltwater",
      rating: 4.8,
      description: "Wild-caught Atlantic salmon, perfect for grilling",
      featured: true,
    },
    {
      id: 2,
      name: "Rainbow Trout",
      price: 18.50,
      category: "freshwater",
      rating: 4.6,
      description: "Freshwater trout with delicate flavor",
      featured: true,
    },
    {
      id: 3,
      name: "Jumbo Shrimp",
      price: 32.99,
      category: "shellfish",
      rating: 4.7,
      description: "Large, succulent shrimp ready for cooking",
      featured: true,
    },
    {
      id: 4,
      name: "Tuna Steak",
      price: 28.75,
      category: "saltwater",
      rating: 4.9,
      description: "Premium yellowfin tuna steaks",
      featured: true,
    },
  ];

  const allFish = [
    ...featuredFish,
    {
      id: 5,
      name: "Catfish Fillets",
      price: 15.99,
      category: "freshwater",
      rating: 4.4,
      description: "Tender catfish fillets, perfect for frying",
    },
    {
      id: 6,
      name: "Sea Bass",
      price: 35.50,
      category: "saltwater",
      rating: 4.7,
      description: "European sea bass with white, flaky meat",
    },
    {
      id: 7,
      name: "Mussels",
      price: 12.99,
      category: "shellfish",
      rating: 4.5,
      description: "Fresh live mussels, great for pasta dishes",
    },
    {
      id: 8,
      name: "Octopus",
      price: 42.00,
      category: "specialty",
      rating: 4.6,
      description: "Tender octopus, cleaned and ready to cook",
    },
  ];

  const filteredFish = activeCategory === "all" 
    ? allFish 
    : allFish.filter(fish => fish.category === activeCategory);

  const addToCart = () => {
    setCartItems(cartItems + 1);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Fish className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-800">Akash's Fresh Fish</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-600 hover:text-blue-600 transition">Home</a>
              <a href="#products" className="text-gray-600 hover:text-blue-600 transition">Products</a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition">About</a>
              <a href="#contact" className="text-gray-600 hover:text-blue-600 transition">Contact</a>
            </nav>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <ShoppingCart className="h-6 w-6 text-gray-600" />
                {cartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                    {cartItems}
                  </span>
                )}
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
                Order Now
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-r from-blue-50 to-cyan-50 py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                Fresh Catch <span className="text-blue-600">Daily</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Premium quality fish delivered straight from the ocean to your doorstep. 
                Experience the taste of fresh seafood like never before.
              </p>
              <div className="flex space-x-4">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                  Shop Now
                </button>
                <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
                  Learn More
                </button>
              </div>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/210814de-d23c-4d68-8ddf-fab0152995d8.png" 
                alt="Fresh assortment of various fish on ice display with lemons and herbs" 
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Fresh fish delivered to your door within hours</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guarantee</h3>
              <p className="text-gray-600">100% satisfaction guaranteed on all our products</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-100 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Sustainable Sourcing</h3>
              <p className="text-gray-600">Ethically sourced from trusted local fishermen</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Categories</h2>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-2 rounded-full transition ${
                  activeCategory === category.id
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-blue-50"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredFish.map(fish => (
              <div key={fish.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
                <div className="relative">
                  <img 
                    src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/7d761dcd-4427-487d-a84a-7b6f21aa2c3d.png" 
                    alt={`Fresh ${fish.name} on ice display with garnish`}
                    className="w-full h-48 object-cover"
                  />
                  {fish.featured && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm">
                      Featured
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg">{fish.name}</h3>
                    <span className="text-blue-600 font-bold">${fish.price}</span>
                  </div>
                  <div className="flex items-center mb-3">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(fish.rating)
                              ? "text-yellow-400 fill-current"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500 ml-2">({fish.rating})</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{fish.description}</p>
                  <button 
                    onClick={addToCart}
                    className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <img 
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/79bdad4f-5171-48a5-9fee-66d4aa2db19e.png" 
                alt="Akash the fish market owner smiling with fresh seafood display" 
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="md:w-1/2 md:pl-12">
              <h2 className="text-3xl font-bold mb-6">About Akash's Fresh Fish</h2>
              <p className="text-gray-700 mb-4">
                For over 15 years, Akash's Fresh Fish has been providing the highest quality seafood 
                to our valued customers. Our commitment to freshness and sustainability sets us apart 
                from other fish markets.
              </p>
              <p className="text-gray-700 mb-4">
                We work directly with local fishermen to ensure that our fish is always fresh, 
                never frozen, and sourced responsibly. Every morning, we hand-select the best catch 
                to bring you the finest seafood experience.
              </p>
              <div className="flex items-center mt-6">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <Phone className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Call us to order</p>
                  <p className="font-semibold text-gray-800">273-402-3049</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "The salmon I ordered was incredibly fresh and flavorful. Delivery was prompt and the packaging was excellent!"
              </p>
              <p className="font-semibold">- Priya S.</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Best fish market in town! The quality is always top-notch and Akash is very knowledgeable about his products."
              </p>
              <p className="font-semibold">- Raj M.</p>
            </div>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "I've been a customer for years and never been disappointed. The tuna steaks are always perfect for sushi night!"
              </p>
              <p className="font-semibold">- Amit K.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Taste the Difference?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Order now and get fresh, high-quality fish delivered to your doorstep. 
            Experience the Akash's Fresh Fish difference today!
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
              Order Now
            </button>
            <button className="border border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
              View Menu
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Fish className="h-6 w-6 text-blue-400" />
                <span className="text-xl font-bold">Akash's Fresh Fish</span>
              </div>
              <p className="text-gray-400">
                Providing fresh, high-quality seafood since 2008.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#home" className="text-gray-400 hover:text-white transition">Home</a></li>
                <li><a href="#products" className="text-gray-400 hover:text-white transition">Products</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-white transition">About</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Categories</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition">Freshwater Fish</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Saltwater Fish</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Shellfish</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Specialty Items</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Contact Us</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2 text-blue-400" />
                  <span className="text-gray-400">273-402-3049</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-blue-400" />
                  <span className="text-gray-400">123 Ocean Drive, Coastal City</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>© 2023 Akash's Fresh Fish. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}