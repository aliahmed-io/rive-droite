'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Search, ShoppingBag, Menu, X, User, Sparkles } from 'lucide-react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'

const navLinks = [
    { name: 'La Collection', href: '/collection' },
    { name: "L'Atelier", href: '/atelier' },
    { name: 'Miroir Magique', href: '/miroir', icon: Sparkles },
]

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [searchOpen, setSearchOpen] = useState(false)
    const { scrollYProgress } = useScroll()
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    })

    return (
        <>
            <header className="fixed top-0 left-0 w-full z-50 mix-blend-difference text-white">
                <div className="flex items-center justify-between px-8 md:px-12 py-6">
                    {/* Left: Menu & Search */}
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="p-2 hover:scale-110 transition-transform"
                            aria-label="Menu"
                        >
                            {menuOpen ? <X className="w-6 h-6" strokeWidth={1.5} /> : <Menu className="w-6 h-6" strokeWidth={1.5} />}
                        </button>
                        <button
                            onClick={() => setSearchOpen(!searchOpen)}
                            className="p-2 hover:scale-110 transition-transform"
                            aria-label="Search"
                        >
                            <Search className="w-5 h-5" strokeWidth={1.5} />
                        </button>
                    </div>

                    {/* Center: Logo */}
                    <Link href="/" className="absolute left-1/2 -translate-x-1/2">
                        <h1 className="text-2xl md:text-3xl font-serif tracking-[0.25em] font-bold whitespace-nowrap">
                            RIVE DROITE
                        </h1>
                    </Link>

                    {/* Right: AI, Account, Cart */}
                    <div className="flex items-center gap-4 md:gap-6">
                        <Link href="/miroir" className="hidden md:flex items-center gap-2 group">
                            <Sparkles className="w-4 h-4 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                            <span className="text-xs tracking-widest font-medium group-hover:underline underline-offset-4">TRY ON</span>
                        </Link>
                        <Link href="/account" className="p-2 hover:scale-110 transition-transform" aria-label="Account">
                            <User className="w-5 h-5" strokeWidth={1.5} />
                        </Link>
                        <Link href="/cart" className="flex items-center gap-2 group">
                            <span className="text-xs tracking-widest font-medium hidden sm:block group-hover:underline underline-offset-4">PANIER (0)</span>
                            <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                        </Link>
                    </div>
                </div>

                {/* Search Bar */}
                <AnimatePresence>
                    {searchOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-md text-gray-900 px-12 py-6"
                        >
                            <div className="max-w-2xl mx-auto">
                                <input
                                    type="text"
                                    placeholder="Rechercher..."
                                    className="w-full bg-transparent border-b-2 border-gray-900 py-3 text-lg font-light tracking-wide focus:outline-none placeholder:text-gray-400"
                                    autoFocus
                                />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* Full Screen Menu Overlay */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-white text-gray-900 flex items-center justify-center"
                    >
                        <motion.nav
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-center space-y-8"
                        >
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.15 + i * 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="flex items-center justify-center gap-3 text-4xl md:text-6xl font-serif tracking-wide hover:text-pink-500 transition-colors"
                                    >
                                        {link.icon && <link.icon className="w-8 h-8" />}
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="pt-12 flex justify-center gap-8 text-sm tracking-widest text-gray-400"
                            >
                                <Link href="/account" onClick={() => setMenuOpen(false)} className="hover:text-gray-900 transition-colors">Mon Compte</Link>
                                <Link href="/contact" onClick={() => setMenuOpen(false)} className="hover:text-gray-900 transition-colors">Contact</Link>
                                <Link href="/faq" onClick={() => setMenuOpen(false)} className="hover:text-gray-900 transition-colors">FAQ</Link>
                            </motion.div>
                        </motion.nav>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Scroll Progress Bar */}
            <motion.div
                className="fixed top-[88px] left-0 right-0 h-[2px] bg-pink-500 origin-left z-50 md:top-[88px]"
                style={{ scaleX }}
            />
        </>
    )
}
