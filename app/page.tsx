'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle, Leaf, Truck, Award, Heart } from 'lucide-react';

export default function Home() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks for subscribing with ${email}!`);
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-4xl">🍌</span>
            <span className="text-2xl font-bold text-yellow-600">BananaHaven</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#products" className="text-gray-700 hover:text-yellow-600 transition">Products</a>
            <a href="#about" className="text-gray-700 hover:text-yellow-600 transition">About</a>
            <a href="#contact" className="text-gray-700 hover:text-yellow-600 transition">Contact</a>
          </div>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-full font-semibold transition transform hover:scale-105">
            Shop Now
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
              The Finest
              <span className="text-yellow-500"> Bananas</span>
              <br />
              Delivered Fresh
            </h1>
            <p className="text-xl text-gray-600">
              Premium, organically grown bananas sourced from sustainable farms. 
              Experience nature's perfect snack delivered right to your door.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition transform hover:scale-105 flex items-center justify-center gap-2">
                Order Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-50 px-8 py-4 rounded-full font-semibold text-lg transition">
                Learn More
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="w-full h-96 bg-gradient-to-br from-yellow-200 to-yellow-400 rounded-3xl flex items-center justify-center text-9xl shadow-2xl transform hover:rotate-2 transition-transform duration-300">
              🍌
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-500" />
                <span className="font-semibold">100% Organic</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose BananaHaven?
            </h2>
            <p className="text-xl text-gray-600">
              We're committed to bringing you the best bananas with exceptional service
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Leaf className="w-8 h-8" />,
                title: "100% Organic",
                description: "Grown without harmful pesticides or chemicals"
              },
              {
                icon: <Truck className="w-8 h-8" />,
                title: "Fast Delivery",
                description: "Fresh bananas delivered within 24 hours"
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: "Premium Quality",
                description: "Hand-picked at perfect ripeness"
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Sustainably Sourced",
                description: "Supporting fair-trade farming communities"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-yellow-50 p-8 rounded-2xl hover:shadow-xl transition-shadow duration-300">
                <div className="bg-yellow-500 text-white w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-gradient-to-b from-white to-yellow-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Premium Selection
            </h2>
            <p className="text-xl text-gray-600">
              Choose from our variety of fresh, delicious bananas
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Classic Yellow",
                price: "$4.99",
                description: "Perfect for everyday snacking",
                emoji: "🍌"
              },
              {
                name: "Organic Bundle",
                price: "$12.99",
                description: "Family-sized organic pack",
                emoji: "🍌🍌🍌",
                popular: true
              },
              {
                name: "Premium Select",
                price: "$8.99",
                description: "Hand-picked premium quality",
                emoji: "✨🍌"
              }
            ].map((product, index) => (
              <div key={index} className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 relative ${product.popular ? 'ring-4 ring-yellow-500' : ''}`}>
                {product.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="text-6xl mb-4 text-center">{product.emoji}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-yellow-600">{product.price}</span>
                  <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-full font-semibold transition transform hover:scale-105">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                review: "Best bananas I've ever tasted! Always fresh and delivered on time.",
                rating: 5
              },
              {
                name: "Mike Chen",
                review: "Love the organic quality. My kids can't get enough of them!",
                rating: 5
              },
              {
                name: "Emma Davis",
                review: "Exceptional service and the most delicious bananas. Highly recommend!",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-yellow-50 p-8 rounded-2xl">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-500 text-2xl">⭐</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.review}"</p>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-yellow-500">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Get Exclusive Deals
            </h2>
            <p className="text-xl text-yellow-100 mb-8">
              Subscribe to our newsletter for special offers and banana recipes!
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-4 focus:ring-yellow-300"
                required
              />
              <button
                type="submit"
                className="bg-white text-yellow-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition transform hover:scale-105"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-4xl">🍌</span>
                <span className="text-2xl font-bold text-yellow-500">BananaHaven</span>
              </div>
              <p className="text-gray-400">
                Premium organic bananas delivered fresh to your door.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-500 transition">All Products</a></li>
                <li><a href="#" className="hover:text-yellow-500 transition">Organic</a></li>
                <li><a href="#" className="hover:text-yellow-500 transition">Bundles</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-500 transition">About Us</a></li>
                <li><a href="#" className="hover:text-yellow-500 transition">Our Farms</a></li>
                <li><a href="#" className="hover:text-yellow-500 transition">Sustainability</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-yellow-500 transition">Contact</a></li>
                <li><a href="#" className="hover:text-yellow-500 transition">FAQ</a></li>
                <li><a href="#" className="hover:text-yellow-500 transition">Shipping</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 BananaHaven. All rights reserved. Made with 🍌 and ❤️</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
