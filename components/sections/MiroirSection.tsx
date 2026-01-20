'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { Sparkles, Camera, Wand2 } from 'lucide-react'

export default function MiroirSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section ref={ref} className="relative py-32 overflow-hidden">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-purple-100 to-pink-200"></div>

            {/* Animated Gradient Orbs */}
            <motion.div
                animate={{
                    x: [0, 50, 0],
                    y: [0, -30, 0],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-20 left-20 w-64 h-64 bg-pink-300/40 rounded-full blur-3xl"
            />
            <motion.div
                animate={{
                    x: [0, -40, 0],
                    y: [0, 40, 0],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-20 right-20 w-96 h-96 bg-purple-300/40 rounded-full blur-3xl"
            />

            <div className="relative max-w-5xl mx-auto px-8 text-center">
                {/* Icon */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6 }}
                    className="mb-8"
                >
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-white/80 backdrop-blur-sm shadow-xl relative overflow-hidden group hover:scale-105 transition-transform duration-500">
                        <div className="absolute inset-0 bg-gradient-to-tr from-pink-200/50 to-purple-200/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Custom Mirror Icon */}
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-pink-600 relative z-10">
                            <path d="M12 2C7.58172 2 4 5.58172 4 10V14C4 18.4183 7.58172 22 12 22C16.4183 22 20 18.4183 20 14V10C20 5.58172 16.4183 2 12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12 2V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 3" />
                            <path d="M15 6C15 6 16 7 16 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
                        </svg>
                    </div>
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="space-y-6"
                >
                    <h4 className="text-xs uppercase tracking-[0.3em] text-pink-600">Technologie Beauté</h4>
                    <h2 className="text-5xl md:text-7xl font-serif tracking-tight text-gray-900">
                        Miroir Magique
                    </h2>
                    <p className="text-xl text-gray-700 font-light max-w-2xl mx-auto leading-relaxed">
                        Découvrez votre look parfait avant l'achat.
                        Notre technologie d'essayage virtuel vous permet de tester nos produits
                        en temps réel, directement depuis votre écran.
                    </p>
                </motion.div>

                {/* Features */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-wrap justify-center gap-8 mt-12"
                >
                    <div className="flex items-center gap-3 text-gray-700">
                        <Camera className="w-5 h-5 text-pink-500" />
                        <span className="text-sm font-light tracking-wide">Caméra en direct</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                        <Wand2 className="w-5 h-5 text-pink-500" />
                        <span className="text-sm font-light tracking-wide">Couleurs réalistes</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                        <Sparkles className="w-5 h-5 text-pink-500" />
                        <span className="text-sm font-light tracking-wide">Recommandations IA</span>
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="mt-12"
                >
                    <Link
                        href="/miroir"
                        className="inline-flex items-center gap-3 px-12 py-5 bg-gray-900 text-white rounded-full text-sm uppercase tracking-widest font-medium hover:bg-gray-800 hover:scale-105 transition-all shadow-xl hover:shadow-2xl"
                    >
                        <Sparkles className="w-5 h-5" />
                        Essayer Maintenant
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
