'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Beaker, Target, Leaf, Lightbulb, TrendingUp, Plus, Menu, ArrowRight, ChevronRight, FlaskConical, Home, Info, Mail } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { GradualSpacing } from "@/components/ui/gradual-spacing";
import { Counter } from "@/components/ui/counter";
import { AnimatedProgressRing } from "@/components/ui/animated-progress-ring";
import { AnimatedBarChart } from "@/components/ui/animated-bar-chart";

export default function StrategiesPage() {
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    const contactRef = React.useRef<HTMLElement>(null);

    const scrollTo = (ref: React.RefObject<HTMLElement>) => {
        ref.current?.scrollIntoView({ behavior: 'smooth' });
        setMobileMenuOpen(false);
    };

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
                        <Link href="/strategies" className="text-green-600 font-semibold transition">Strategies</Link>
                        <button onClick={() => scrollTo(contactRef)} className="hover:text-green-600 transition">Contact</button>
                    </div>
                    <div className="hidden md:flex">
                        <Link href="/products" className="bg-green-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition hover:bg-green-700">
                            Inquire Now
                        </Link>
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
                                            { href: "/strategies", label: "Strategies", icon: Target, isActive: true },
                                            { href: "/#contact", label: "Contact", icon: Mail },
                                        ].map((item, idx) => {
                                            const Icon = item.icon;
                                            return (
                                                <Link
                                                    key={item.label}
                                                    href={item.href}
                                                    onClick={() => setMobileMenuOpen(false)}
                                                    className={`group flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 border border-transparent ${item.isActive ? 'text-green-700 bg-green-50/50 border-green-100/50' : 'text-gray-600 hover:text-green-700 hover:bg-green-50/50 hover:border-green-100/50'}`}
                                                    style={{ animationDelay: `${idx * 50}ms` }}
                                                >
                                                    <div className={`p-2.5 rounded-xl transition-all duration-300 ${item.isActive ? 'bg-white shadow-sm' : 'bg-gray-50 group-hover:bg-white group-hover:shadow-sm'}`}>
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
            <section className="pt-32 pb-20 bg-gradient-to-br from-green-50 via-white to-green-50/30">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="flex flex-wrap justify-center items-center gap-2 mb-8">
                        <GradualSpacing
                            className="text-5xl md:text-6xl font-light text-gray-800"
                            text="Our"
                        />
                        <GradualSpacing
                            className="text-5xl md:text-6xl font-light text-green-700"
                            text="Strategies"
                        />
                    </div>
                    <p className="text-center text-xl text-gray-600 max-w-3xl mx-auto font-light leading-relaxed">
                        Driving innovation through strategic research, sustainable practices, and cutting-edge technology to deliver world-class chemical solutions.
                    </p>
                </div>
            </section>

            {/* Strategies & R&D Section */}
            <section className="py-20 bg-gradient-to-br from-gray-50 via-green-50/30 to-gray-50">
                <div className="max-w-7xl mx-auto px-8">
                    {/* R&D Investment Section */}
                    <div className="mb-16 bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-green-100">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                                <Beaker className="text-green-700" size={24} />
                            </div>
                            <h3 className="text-3xl font-semibold text-gray-800">Research & Development</h3>
                        </div>

                        <p className="text-lg text-gray-700 leading-relaxed mb-8">
                            We commit <span className="font-bold text-green-700">15-20% of annual revenue</span> to cutting-edge R&D, powering proprietary aroma compounds and sustainable specialty chemicals. State-of-the-art labs leverage AI-driven molecular modeling and green synthesis to fast-track discoveries from lab to market.
                        </p>

                        {/* Investment Metrics - Progress Rings */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 py-8 bg-gray-50 rounded-2xl px-6">
                            <AnimatedProgressRing
                                percentage={20}
                                label="Revenue to R&D"
                                color="#16a34a"
                                size={140}
                                delay={200}
                            />
                            <AnimatedProgressRing
                                percentage={85}
                                label="Lab-to-Market Success Rate"
                                color="#0891b2"
                                size={140}
                                delay={400}
                            />
                            <AnimatedProgressRing
                                percentage={95}
                                label="Sustainable Process Adoption"
                                color="#059669"
                                size={140}
                                delay={600}
                            />
                        </div>
                    </div>

                    {/* Advanced Chemical Processes */}
                    <div className="mb-16">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                                <FlaskConical className="text-green-700" size={24} />
                            </div>
                            <h3 className="text-3xl font-semibold text-gray-800">Advanced Synthesis Capabilities</h3>
                        </div>

                        <div className="bg-white rounded-3xl shadow-lg border border-green-100 p-8">
                            <p className="text-lg text-gray-600 mb-8 max-w-4xl">
                                Our R&D facility is equipped to handle complex chemical transformations, enabling us to produce high-purity aroma ingredients through diverse organic reactions.
                            </p>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                {[
                                    "Aldol Condensation",
                                    "Friedel-Crafts Acylation",
                                    "Allylation",
                                    "Methylation",
                                    "Oxidation",
                                    "Reduction Reaction",
                                    "Cyclisation",
                                    "Epoxidation",
                                    "Chlorination",
                                    "Cyanation"
                                ].map((process, idx) => (
                                    <div key={idx} className="bg-gray-50 border border-gray-100 p-4 rounded-xl flex items-center justify-center text-center hover:bg-green-50 hover:border-green-200 transition-colors duration-300 group cursor-default">
                                        <span className="font-medium text-gray-700 group-hover:text-green-700 transition-colors">{process}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Strategic Focus Areas */}
                    <div className="mb-16">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                                <Target className="text-green-700" size={24} />
                            </div>
                            <h3 className="text-3xl font-semibold text-gray-800">Strategic Focus Areas</h3>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {/* Sustainable Breakthroughs */}
                            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-green-100">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mb-6">
                                    <Leaf className="text-white" size={28} />
                                </div>
                                <h4 className="text-xl font-bold text-gray-800 mb-4">Sustainable Breakthroughs</h4>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Pioneering bio-based aroma alternatives with zero-waste processes for personal care, food, and beyond.
                                </p>
                                <div className="mt-6 pt-6 border-t border-gray-100">
                                    <AnimatedBarChart
                                        data={[
                                            { label: 'Bio-based Materials', value: 90, color: '#16a34a' },
                                            { label: 'Zero-waste Processes', value: 85, color: '#059669' },
                                        ]}
                                        delay={800}
                                    />
                                </div>
                            </div>

                            {/* Tailored Innovations */}
                            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-green-100">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center mb-6">
                                    <Lightbulb className="text-white" size={28} />
                                </div>
                                <h4 className="text-xl font-bold text-gray-800 mb-4">Tailored Innovations</h4>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    Delivering custom specialty chemicals for clean beauty fragrances and pharmaceutical additives.
                                </p>
                                <div className="mt-6 pt-6 border-t border-gray-100">
                                    <AnimatedBarChart
                                        data={[
                                            { label: 'Custom Formulations', value: 95, color: '#0891b2' },
                                            { label: 'Pharma-grade Quality', value: 88, color: '#0284c7' },
                                        ]}
                                        delay={1000}
                                    />
                                </div>
                            </div>

                            {/* Intellectual Leadership */}
                            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-green-100">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center mb-6">
                                    <TrendingUp className="text-white" size={28} />
                                </div>
                                <h4 className="text-xl font-bold text-gray-800 mb-4">Intellectual Leadership</h4>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    In the process of acquiring the patents.
                                </p>
                                <div className="mt-6 pt-6 border-t border-gray-100">
                                    <div className="flex flex-col items-center justify-center py-6">
                                        <div className="text-5xl font-bold text-purple-600 mb-2 flex items-center">
                                            <Counter value={5} />
                                            <Plus size={32} className="ml-1" />
                                        </div>
                                        <p className="text-gray-600 text-sm font-light">Patents</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Key Statistics */}
                    <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-3xl p-8 md:p-12 shadow-2xl">
                        <h3 className="text-2xl md:text-3xl font-semibold text-white mb-8 text-center">Our Impact</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                            <div className="flex flex-col items-center justify-center">
                                <h3 className="text-5xl font-bold text-white flex items-center">
                                    <Counter value={20} /><Plus size={36} className="ml-1" />
                                </h3>
                                <p className="text-lg text-green-100 mt-2 font-light">Products</p>
                            </div>
                            <div className="flex flex-col items-center justify-center">
                                <h3 className="text-5xl font-bold text-white flex items-center">
                                    <Counter value={25} /><Plus size={36} className="ml-1" />
                                </h3>
                                <p className="text-lg text-green-100 mt-2 font-light">Global Clients</p>
                            </div>
                            <div className="flex flex-col items-center justify-center">
                                <h3 className="text-5xl font-bold text-white flex items-center">
                                    <Counter value={9} /><Plus size={36} className="ml-1" />
                                </h3>
                                <p className="text-lg text-green-100 mt-2 font-light">Years of Experience</p>
                            </div>
                        </div>
                    </div>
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
                            <li><Link href="/" className="hover:text-white transition">Top Sellers</Link></li>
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
