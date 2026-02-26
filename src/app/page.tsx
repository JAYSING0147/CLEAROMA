
'use client';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Heart, Leaf, Zap, Award, ArrowRight, ShieldCheck, Target, Handshake, Gem, Menu, Plus, Sparkles, Globe, CheckCircle2, Users, Lightbulb, Home, Mail, FlaskConical, Info } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { BackgroundPaths } from "@/components/ui/background-paths";
import { GradualSpacing } from "@/components/ui/gradual-spacing";
import { Counter } from "@/components/ui/counter";


export default function ClearomaHome() {
  const [selectedProduct, setSelectedProduct] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const aboutRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const topProducts = [
    {
      id: 1,
      name: 'Anethole',
      scent: 'Sweet Anise',
      color: '#E0D6FF', // Softer Lavender
      description: 'Sweet, anise, licorice notes for food, beverages, and perfumery.',
      imageUrl: '/CARDS/ANETHOLE_CARD.png',
      productIndex: 0,
    },
    {
      id: 2,
      name: 'Sandal Mysore Core',
      scent: 'Exotic Sandalwood',
      color: '#E8DCC6', // Softer Tan
      description: 'Rich, warm, creamy sandalwood for high-end perfumery.',
      imageUrl: '/CARDS/Sandal_mysore.png',
      productIndex: 2,
    },
    {
      id: 3,
      name: 'Melonal',
      scent: 'Fruity Melon',
      color: '#C1E8D5', // Softer Mint
      description: 'Fresh and fruity melon scent for perfumes, soaps, and lotions.',
      imageUrl: '/CARDS/melonal_card.png',
      productIndex: 7,
    },
    {
      id: 4,
      name: 'Evernyl',
      scent: 'Mossy Oak',
      color: '#C6E8C6', // Softer Green
      description: 'Mossy and earthy base note for chypre and fougère fragrances.',
      imageUrl: '/CARDS/everlyn_card.png',
      productIndex: 1,
    },
    {
      id: 5,
      name: 'Anisyl acetone',
      scent: 'Floral Powdery',
      color: '#DBEAFE', // Softer Blue
      description: 'Sweet, floral, and slightly spicy aroma for fine fragrances.',
      imageUrl: '/CARDS/Anisyl acetone.png',
      productIndex: 4,
    }
  ];

  const coreValues = [
    {
      icon: ShieldCheck,
      title: 'Purity Above All',
      description: 'We believe true quality starts with purity. Every molecule we create undergoes strict checks, ensuring unmatched consistency, safety, and clarity.'
    },
    {
      icon: Target,
      title: 'Innovation with Purpose',
      description: 'We innovate not for trend, but for transformation. From new aroma molecules to specialty chemical solutions, our goal is to push boundaries and create meaningful impact.'
    },
    {
      icon: Handshake,
      title: 'Integrity in Every Action',
      description: 'Honesty guides our work. We operate with transparency, ethical practices, and respect—for customers, partners, teams, and the environment.'
    },
    {
      icon: Gem,
      title: 'Excellence in Craftsmanship',
      description: 'Chemistry is our craft. We approach every formulation with precision, engineering excellence, and a dedication to world-class standards.'
    }
  ];

  return (
    <div className="bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <Link href="/">
            <Image src="/logo.png" alt="Clearoma Logo" width={150} height={50} className="cursor-pointer" />
          </Link>
          <div className="hidden md:flex gap-12 font-light text-gray-700">
            <Link href="/" className="hover:text-green-600 transition">Home</Link>
            <Link href="/about" className="hover:text-green-600 transition">About</Link>
            <Link href="/products" className="hover:text-green-600 transition">Products</Link>
            <Link href="/strategies" className="hover:text-green-600 transition">Strategies</Link>
            <button onClick={() => scrollTo(contactRef)} className="hover:text-green-600 transition">Contact</button>
          </div>
          <div className="hidden md:flex">
            <a href="https://wa.me/918793953155" target="_blank" rel="noopener noreferrer" className="bg-green-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition hover:bg-green-700">
              Inquire Now
            </a>
          </div>
          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6 text-gray-800" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] p-0 border-l border-gray-100 bg-white">
                <SheetHeader>
                  <SheetTitle className="sr-only">Main Menu</SheetTitle>
                </SheetHeader>
                {/* Decorative Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div className="absolute -top-20 -right-20 w-64 h-64 bg-gray-100 rounded-full blur-3xl" />
                  <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-gray-50 rounded-full blur-3xl" />
                </div>

                <div className="relative z-10 flex flex-col h-full px-8 py-12">
                  {/* Logo/Brand */}
                  <div className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-900 tracking-wide">CLEAROMA</h2>
                    <p className="text-gray-400 text-sm mt-1">Premium Chemicals</p>
                  </div>

                  {/* Navigation Links */}
                  <nav className="flex-1 flex flex-col gap-2">
                    {[
                      { href: "/", label: "Home", icon: Home },
                      { href: "/about", label: "About", icon: Info },
                      { href: "/products", label: "Products", icon: FlaskConical },
                      { href: "/strategies", label: "Strategies", icon: Target },
                      { href: "/#contact", label: "Contact", icon: Mail },
                    ].map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="group flex items-center gap-4 px-5 py-4 rounded-2xl text-gray-600 hover:text-green-700 hover:bg-green-50/50 transition-all duration-300 border border-transparent hover:border-green-100/50"
                          style={{ animationDelay: `${idx * 50}ms` }}
                        >
                          <div className="p-2.5 rounded-xl bg-gray-50 group-hover:bg-white group-hover:shadow-sm transition-all duration-300">
                            <Icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                          </div>
                          <span className="text-lg font-medium tracking-tight leading-none">{item.label}</span>
                          <ChevronRight className="ml-auto w-4 h-4 text-gray-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                        </Link>
                      );
                    })}
                  </nav>

                  {/* CTA Button */}
                  <div className="mt-auto pt-8">
                    <a
                      href="https://wa.me/918793953155"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-5 rounded-2xl font-bold shadow-lg shadow-green-100/50 hover:shadow-xl hover:shadow-green-200/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group"
                    >
                      <span className="text-lg">Inquire Now</span>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>

                  {/* Footer */}
                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <p className="text-gray-300 text-xs text-center">© 2025 Clearoma Chemicals</p>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <BackgroundPaths title="Premium Aromas & Specialty Chemicals" />

      {/* Mission & Vision Section */}
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center items-center gap-2 mb-16">
          <GradualSpacing
            className="text-4xl md:text-5xl font-light text-gray-800"
            text="Mission"
          />
          <GradualSpacing
            className="text-4xl md:text-5xl font-light text-green-700"
            text="& Vision"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Vision Statement */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 md:p-12 shadow-lg border border-green-100 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                <Sparkles className="text-white" size={28} />
              </div>
              <h3 className="text-3xl font-semibold text-gray-800">Our Vision</h3>
            </div>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-light">
              To produce sustainable, high-purity aroma and specialty chemicals that elevate global industries through innovation, quality, and ethical practices.
            </p>
          </div>

          {/* Mission Statement */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 md:p-12 shadow-lg border border-blue-100 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center shadow-lg">
                <Target className="text-white" size={28} />
              </div>
              <h3 className="text-3xl font-semibold text-gray-800">Our Mission</h3>
            </div>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-light">
              To craft high quality & specialty chemicals that meets industry standards while inspiring new sensory experiences at Clearoma Chemicals, we craft pure, sustainable aroma and specialty chemicals through cutting-edge R&D. As global leaders in our segment, we blend science with nature to deliver unparalleled quality and transformative solutions that elevate industries worldwide.
            </p>
          </div>
        </div>

        {/* Mission Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Innovation */}
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-purple-100">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center mb-4">
              <Lightbulb className="text-white" size={24} />
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-3">Innovation</h4>
            <p className="text-gray-600 font-light leading-relaxed">
              Develop cutting-edge aroma compounds and specialty chemicals for perfumery, cosmetics, flavors, and industrial applications.
            </p>
          </div>

          {/* Sustainability */}
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-green-100">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mb-4">
              <Leaf className="text-white" size={24} />
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-3">Sustainability</h4>
            <p className="text-gray-600 font-light leading-relaxed">
              Prioritize eco-friendly production, responsibly sourced materials, and reduced environmental impact for a sustainable future.
            </p>
          </div>

          {/* Global Excellence */}
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-blue-100">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center mb-4">
              <Globe className="text-white" size={24} />
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-3">Global Excellence</h4>
            <p className="text-gray-600 font-light leading-relaxed">
              Expand as a trusted global manufacturer and exporter, fostering long-term partnerships for reliable supply and superior value.
            </p>
          </div>

          {/* Quality Focus */}
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-amber-100">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mb-4">
              <CheckCircle2 className="text-white" size={24} />
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-3">Quality Focus</h4>
            <p className="text-gray-600 font-light leading-relaxed">
              Implement comprehensive quality control with defined standards and protocols from raw materials to final output.
            </p>
          </div>

          {/* Customer Focused */}
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-rose-100 sm:col-span-2 lg:col-span-1">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-400 to-rose-600 flex items-center justify-center mb-4">
              <Users className="text-white" size={24} />
            </div>
            <h4 className="text-xl font-bold text-gray-800 mb-3">Customer Focused</h4>
            <p className="text-gray-600 font-light leading-relaxed">
              Anticipate client needs, providing tailored solutions and reliable supply chains for mutual growth and success.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center items-center gap-2 mb-16">
            <GradualSpacing
              className="text-4xl md:text-5xl font-light text-gray-800"
              text="Our"
            />
            <GradualSpacing
              className="text-4xl md:text-5xl font-light text-green-700"
              text="Core Values"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-green-100"
                  >
                    <Icon size={32} className="text-green-700" />
                  </div>
                  <h4 className="text-2xl font-semibold mb-3 text-gray-800">{value.title}</h4>
                  <p className="text-gray-600 font-light leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top Products Section */}
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center items-center gap-2 mb-16">
          <GradualSpacing
            className="text-4xl md:text-5xl font-light text-gray-800"
            text="Bestselling"
          />
          <GradualSpacing
            className="text-4xl md:text-5xl font-light text-green-700"
            text="Products"
          />
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {topProducts.map((product, idx) => (
            <Link key={product.id} href={`/products?chem=${product.productIndex}`} className="group">
              <div
                onClick={() => setSelectedProduct(idx)}
                className={`relative rounded-3xl cursor-pointer transition-all duration-300 transform hover:shadow-2xl h-[400px] flex flex-col overflow-hidden ${selectedProduct === idx ? 'ring-4 ring-green-500 scale-[1.02]' : 'hover:-translate-y-2'
                  }`}
              >
                <div className="absolute inset-0">
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Gradient Overlay for better text visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                </div>

                <div className="relative z-10 mt-auto p-6 flex items-end justify-between w-full">
                  <h4 className="text-2xl font-bold text-white drop-shadow-md mb-1">{product.name}</h4>

                  <div className="bg-white/80 text-gray-800 w-10 h-10 rounded-full flex items-center justify-center font-bold hover:scale-110 transition shadow-sm">
                    <ChevronRight size={18} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link href="/products" className="border-2 border-green-600 text-green-700 px-8 py-3 rounded-full font-semibold hover:bg-green-50 transition">
            View All Products
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8 bg-green-600">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl md:text-5xl font-light text-white mb-6">Ready to Transform Your AROMA?</h3>
          <p className="text-white text-lg font-light mb-8 opacity-90">
            Discover our complete collection of premium aroma and specility chemicals to elevate your creations.
          </p>
          <Link href="/products" className="bg-white text-green-700 px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition flex items-center gap-2 mx-auto w-fit">
            Explore Now <ArrowRight size={20} />
          </Link>
        </div>
      </section>



      {/* Footer */}
      <footer id="contact" ref={contactRef} className="bg-gray-900 text-white py-16 px-8 scroll-mt-20">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-12 mb-12">
          <div>
            <Image
              src="/FOOTER_LOGO.png"
              alt="Clearoma"
              width={200}
              height={70}
              className="object-contain brightness-0 invert opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
          <div>
            <h5 className="font-semibold mb-4">Products</h5>
            <ul className="space-y-2 text-gray-400 font-light">
              <li><Link href="/products" className="hover:text-white transition">All Chemicals</Link></li>
              <li><button onClick={() => scrollTo(aboutRef)} className="hover:text-white transition">Top Sellers</button></li>
              <li><a href="#" className="hover:text-white transition">New Releases</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Company</h5>
            <ul className="space-y-2 text-gray-400 font-light">
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><button onClick={() => scrollTo(contactRef)} className="hover:text-white transition">Contact</button></li>
            </ul>
          </div>
          <div>
            <h5 className="font-semibold mb-4">Contact Us</h5>
            <ul className="space-y-4 text-gray-400 font-light">
              <li>
                <span className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Mail</span>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=Clearoma.Chemicals@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition whitespace-nowrap"
                >
                  Clearoma.Chemicals@gmail.com
                </a>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-gray-500 mb-1">Phone</span>
                <div className="space-y-1">
                  <a href="tel:8793953155" className="block hover:text-white transition">8793953155</a>
                  <a href="tel:7058921873" className="block hover:text-white transition">70589 21873</a>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 font-light">
          <p>&copy; 2025 Clearoma. All rights reserved. Your Partner In Organic Excellence</p>
        </div>
      </footer>
    </div>
  );
}

