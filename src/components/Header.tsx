/*
 * HEADER COMPONENT - NAVIGATION BAR
 * 
 * Design:
 * - Sticky header that stays at top when scrolling
 * - Logo on left, nav menu in center, CTA button on right
 * - Smooth scroll to sections (single page navigation)
 * - Mobile hamburger menu (responsive)
 * - Glass morphism effect with backdrop blur
 */

'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Menu, X, Sparkles } from 'lucide-react';
import Link from 'next/link';

// Navigation menu items
const navItems = [
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'FAQ', href: '#faq' },
];

export default function Header() {
    // State for mobile menu toggle
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    // Auth state to switch CTA buttons
    const { isAuthenticated } = useAuth();
    const router = useRouter();

    return (
        // Sticky header with backdrop blur
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
            <nav className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">

                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold text-gray-900">LocalizeAI</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className="text-sm font-medium text-gray-700 hover:text-purple-600 transition-colors"
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>

                    {/* Desktop CTA Buttons - show Dashboard if logged in, else Login/Register */}
                    <div className="hidden md:flex items-center gap-3">
                        {isAuthenticated ? (
                            <Button
                                className="bg-purple-600 hover:bg-purple-700 text-white shadow-sm"
                                onClick={() => router.push('/dashboard')}
                            >
                                Dashboard
                            </Button>
                        ) : (
                            <>
                                <Link href="/login">
                                    <Button
                                        variant="ghost"
                                        className="text-gray-700 hover:text-purple-600 hover:bg-purple-50"
                                    >
                                        Log in
                                    </Button>
                                </Link>
                                <Link href="/register">
                                    <Button className="bg-purple-600 hover:bg-purple-700 text-white shadow-sm">
                                        Get Started
                                    </Button>
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Menu className="w-6 h-6" />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-gray-200 animate-in slide-in-from-top-2 duration-300">
                        <div className="flex flex-col space-y-3">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="text-sm font-medium text-gray-700 hover:text-purple-600 py-2 px-3 rounded-lg hover:bg-purple-50 transition-colors"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </a>
                            ))}
                            <div className="pt-3 border-t border-gray-200 flex flex-col gap-2">
                                {isAuthenticated ? (
                                    <Button
                                        className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                                        onClick={() => {
                                            setMobileMenuOpen(false);
                                            router.push('/dashboard');
                                        }}
                                    >
                                        Dashboard
                                    </Button>
                                ) : (
                                    <>
                                        <Link href="/login">
                                            <Button
                                                variant="ghost"
                                                className="w-full text-gray-700 hover:text-purple-600 hover:bg-purple-50"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                Log in
                                            </Button>
                                        </Link>
                                        <Link href="/register">
                                            <Button
                                                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
                                                onClick={() => setMobileMenuOpen(false)}
                                            >
                                                Get Started
                                            </Button>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
