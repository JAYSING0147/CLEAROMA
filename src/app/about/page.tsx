'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, ArrowRight, Home, Info, FlaskConical, Target, Mail, ChevronRight } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { GradualSpacing } from "@/components/ui/gradual-spacing";

export default function AboutPage() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="bg-white min-h-screen flex flex-col">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
                    <Link href="/">
                        <Image src="/logo.png" alt="Clearoma Logo" width={150} height={50} className="cursor-pointer" />
                    </Link>
                    <div className="hidden md:flex gap-12 font-light text-gray-700">
                        <Link href="/" className="hover:text-green-600 transition">Home</Link>
                        <Link href="/about" className="text-green-600 font-medium transition">About</Link>
                        <Link href="/products" className="hover:text-green-600 transition">Products</Link>
                        <Link href="/strategies" className="hover:text-green-600 transition">Strategies</Link>
                        <Link href="/#contact" className="hover:text-green-600 transition">Contact</Link>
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
                                            { href: "/about", label: "About", icon: Info, isActive: true },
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

            {/* Main Content */}
            <main className="flex-grow pt-32 pb-20 px-8 max-w-7xl mx-auto">
                <div className="flex flex-wrap justify-center items-center gap-2 mb-16">
                    <GradualSpacing
                        className="text-4xl md:text-5xl font-light text-gray-800"
                        text="About"
                    />
                    <GradualSpacing
                        className="text-4xl md:text-5xl font-light text-green-700"
                        text="Clearoma"
                    />
                </div>

                <div className="space-y-24">
                    {/* Section 1: Introduction - Text Left, Image Right */}
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6 text-gray-600 font-light leading-relaxed text-lg">
                            <h4 className="text-2xl font-semibold text-gray-800">CLEAROMA CHEMICALS</h4>
                            <p>
                                Every great idea begins with a spark. For Anis Shaikh, that spark came from a simple but powerful belief: aroma is more than fragrance — it is chemistry with emotion. During his journey as a chemical engineer, Anis discovered how fine and specialty chemicals could shape experiences, industries, and even memories. Inspired by this potential, he envisioned a company that would combine scientific precision with creative aroma innovation.
                            </p>
                            <p>
                                To turn this vision into reality, Anis partnered with his long-time friend and fellow chemical engineer, Tawkir Sharif — a sharp financial mind with a deep understanding of chemical processes and business sustainability. What began as late-night discussions, notebooks filled with ideas, and a shared passion soon grew into something bigger.
                            </p>
                            <p>And so, Clearoma Chemicals was born.</p>

                            {/* Mobile Read More Button */}
                            <div className="md:hidden">
                                {!isExpanded ? (
                                    <button
                                        onClick={() => setIsExpanded(true)}
                                        className="text-green-600 font-medium hover:underline focus:outline-none"
                                    >
                                        Read More
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => setIsExpanded(false)}
                                        className="text-green-600 font-medium hover:underline focus:outline-none mt-4"
                                    >
                                        Show Less
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="relative hidden md:block h-full min-h-[300px]">
                            <div className="bg-white rounded-3xl p-8 h-full flex items-center justify-center">
                                <Image src="/1st.png" alt="Clearoma Story" width={400} height={300} className="object-contain" />
                            </div>
                        </div>
                    </div>

                    {/* Collapsible Content for Mobile */}
                    <div className={`${isExpanded ? 'block' : 'hidden'} md:block space-y-24`}>
                        {/* Section 2: Mission - Image Left, Text Right */}
                        <div className="grid md:grid-cols-2 gap-16 items-center">
                            <div className="relative hidden md:block h-full min-h-[300px] order-2 md:order-1">
                                <div className="bg-white rounded-3xl p-8 h-full flex items-center justify-center">
                                    <Image src="/2nd.png" alt="Science Meets Scent" width={400} height={300} className="object-contain" />
                                </div>
                            </div>
                            <div className="space-y-6 text-gray-600 font-light leading-relaxed text-lg order-1 md:order-2">
                                <h4 className="text-2xl font-semibold text-gray-800">Where Science Meets Scent</h4>
                                <p>
                                    Clearoma Chemicals was established with a clear mission: To craft high quality & specialty chemicals that meets industry standards while inspiring new sensory experiences at Clearoma Chemicals, we craft pure, sustainable aroma and specialty chemicals through cutting-edge R&D. As global leaders in our segment, we blend science with nature to deliver unparalleled quality and transformative solutions that elevate industries worldwide.
                                </p>
                                <ul className="list-disc list-inside space-y-2 pl-4 text-green-700">
                                    <li className="text-gray-600"><span className="font-medium text-green-700">Advanced chemical engineering</span></li>
                                    <li className="text-gray-600"><span className="font-medium text-green-700">Reliable manufacturing practices</span></li>
                                    <li className="text-gray-600"><span className="font-medium text-green-700">A commitment to purity, performance, and consistency</span></li>
                                </ul>
                                <p>Each product is designed to help perfumers, formulators, and manufacturers bring their creations to life.</p>
                            </div>
                        </div>

                        {/* Section 3: Founders - Text Left, Image Right (or styled box) */}
                        <div className="grid md:grid-cols-2 gap-16 items-center">
                            <div className="space-y-6 text-gray-600 font-light leading-relaxed text-lg">
                                <h4 className="text-2xl font-semibold text-gray-800">Built by Engineers. Driven by Passion.</h4>
                                <p>
                                    As a company founded by two chemical engineers, Clearoma Chemicals stands on a rare foundation — a blend of deep technical understanding, innovative thinking, and fearless entrepreneurship.
                                </p>
                                <div className="space-y-6 mt-8">
                                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-green-500">
                                        <h5 className="font-semibold text-xl text-gray-800 mb-2">Anis Shaikh — Founder & CEO</h5>
                                        <p className="text-sm">The visionary mind behind Clearoma. Anis leads innovation, product development, and the company’s long-term direction. His passion for aroma chemistry fuels everything the brand creates.</p>
                                    </div>
                                    <div className="bg-gray-50 p-6 rounded-xl border-l-4 border-teal-500">
                                        <h5 className="font-semibold text-xl text-gray-800 mb-2">Tawkir Sharif — Co-Founder & CFO</h5>
                                        <p className="text-sm">The strategic backbone of the business. Tawkir oversees financial planning, sustainable growth, and operational excellence, ensuring Clearoma remains strong and future-ready.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="relative hidden md:block h-full min-h-[300px]">
                                <div className="bg-white rounded-3xl p-8 h-full flex items-center justify-center">
                                    <Image src="/3rd.png" alt="Partnership" width={400} height={300} className="object-contain" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-16 px-8">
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
                            <li><Link href="/products" className="hover:text-white transition">Top Sellers</Link></li>
                            <li><Link href="/products" className="hover:text-white transition">New Releases</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h5 className="font-semibold mb-4">Company</h5>
                        <ul className="space-y-2 text-gray-400 font-light">
                            <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
                            <li><Link href="/#contact" className="hover:text-white transition">Contact</Link></li>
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
