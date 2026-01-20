'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Instagram, Facebook, Twitter, Youtube, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const footerLinks = {
    explore: [
        { name: 'La Collection', href: '/collection' },
        { name: 'Nouveautés', href: '/collection?filter=new' },
        { name: 'Coffrets Cadeaux', href: '/collection?filter=gifts' },
        { name: 'Miroir Magique', href: '/miroir' },
    ],
    maison: [
        { name: "L'Atelier", href: '/atelier' },
        { name: 'Carrières', href: '/careers' },
        { name: 'Presse', href: '/press' },
        { name: 'Durabilité', href: '/sustainability' },
    ],
    aide: [
        { name: 'FAQ', href: '/faq' },
        { name: 'Contact', href: '/contact' },
        { name: 'Livraison', href: '/shipping' },
        { name: 'Retours', href: '/returns' },
    ],
    legal: [
        { name: 'Mentions Légales', href: '/legal' },
        { name: 'Confidentialité', href: '/privacy' },
        { name: 'CGV', href: '/terms' },
        { name: 'Cookies', href: '/cookies' },
    ],
}

const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
]

export default function Footer() {
    const [email, setEmail] = useState('')
    const [subscribed, setSubscribed] = useState(false)

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault()
        if (email) {
            setSubscribed(true)
            setEmail('')
        }
    }

    return (
        <footer className="bg-gray-950 text-white">
            {/* Newsletter Section */}
            <div className="border-b border-white/10">
                <div className="max-w-7xl mx-auto px-8 py-16 md:py-20">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h3 className="text-3xl md:text-4xl font-serif tracking-wide mb-4">
                                Rejoignez La Maison
                            </h3>
                            <p className="text-gray-400 font-light tracking-wide">
                                Inscrivez-vous pour recevoir nos nouveautés, offres exclusives et conseils beauté.
                            </p>
                        </div>
                        <form onSubmit={handleSubscribe} className="flex gap-4">
                            {!subscribed ? (
                                <>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Votre email"
                                        className="flex-1 bg-transparent border-b border-white/30 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-white transition-colors"
                                        required
                                    />
                                    <button
                                        type="submit"
                                        className="group flex items-center gap-2 px-6 py-3 border border-white/30 rounded-full hover:bg-white hover:text-gray-900 transition-all"
                                    >
                                        <span className="text-xs tracking-widest font-medium">S'INSCRIRE</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </>
                            ) : (
                                <motion.p
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-pink-300 font-light tracking-wide"
                                >
                                    Merci ! Bienvenue dans La Maison Rive Droite. ✨
                                </motion.p>
                            )}
                        </form>
                    </div>
                </div>
            </div>

            {/* Links Grid */}
            <div className="max-w-7xl mx-auto px-8 py-16">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                    {/* Explore */}
                    <div>
                        <h4 className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-6">Explorer</h4>
                        <ul className="space-y-4">
                            {footerLinks.explore.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm font-light tracking-wide hover:text-pink-300 transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Maison */}
                    <div>
                        <h4 className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-6">La Maison</h4>
                        <ul className="space-y-4">
                            {footerLinks.maison.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm font-light tracking-wide hover:text-pink-300 transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Aide */}
                    <div>
                        <h4 className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-6">Aide</h4>
                        <ul className="space-y-4">
                            {footerLinks.aide.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm font-light tracking-wide hover:text-pink-300 transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Légal */}
                    <div>
                        <h4 className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-6">Légal</h4>
                        <ul className="space-y-4">
                            {footerLinks.legal.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-sm font-light tracking-wide hover:text-pink-300 transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Logo */}
                    <Link href="/" className="text-xl font-serif tracking-[0.2em]">
                        RIVE DROITE
                    </Link>

                    {/* Social Icons */}
                    <div className="flex items-center gap-6">
                        {socialLinks.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                aria-label={social.label}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <social.icon className="w-5 h-5" strokeWidth={1.5} />
                            </a>
                        ))}
                    </div>

                    {/* Copyright */}
                    <p className="text-xs text-gray-500 tracking-wide">
                        © 2026 Rive Droite. Tous droits réservés.
                    </p>
                </div>
            </div>
        </footer>
    )
}
