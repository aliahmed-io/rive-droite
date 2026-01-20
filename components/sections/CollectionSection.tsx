'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

const categories = [
    {
        name: 'Lèvres',
        description: 'Rouges à lèvres, gloss, liners',
        image: '/images/lip1.png',
        href: '/collection?category=lips',
        color: '#D01C1C',
    },
    {
        name: 'Yeux',
        description: 'Palettes, mascara, fards',
        image: '/images/eye1.png',
        href: '/collection?category=eyes',
        color: '#7B5C50',
    },
    {
        name: 'Teint',
        description: 'Fond de teint, correcteur, poudre',
        image: '/images/foundation1.png',
        href: '/collection?category=face',
        color: '#E4C19F',
    },
    {
        name: 'Joues',
        description: 'Blush, highlighter, bronzer',
        image: '/images/blush1.png',
        href: '/collection?category=cheeks',
        color: '#EC9DA6',
    },
]

export default function CollectionSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section ref={ref} className="relative bg-white py-24">
            <div className="max-w-7xl mx-auto px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h4 className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">Nos Produits</h4>
                    <h2 className="text-5xl md:text-6xl font-serif tracking-tight text-gray-900">
                        La Collection
                    </h2>
                </motion.div>

                {/* Category Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category.name}
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <Link href={category.href} className="group block">
                                <div className="relative aspect-3/4 bg-gray-50 rounded-2xl overflow-hidden mb-6">
                                    <img
                                        src={category.image}
                                        alt={category.name}
                                        className="absolute inset-0 w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-700"
                                    />

                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                    {/* Color Accent */}
                                    <div
                                        className="absolute bottom-4 left-4 w-8 h-8 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                        style={{ backgroundColor: category.color }}
                                    ></div>
                                </div>

                                <h3 className="text-xl font-serif tracking-wide text-gray-900 mb-2 group-hover:text-pink-600 transition-colors">
                                    {category.name}
                                </h3>
                                <p className="text-sm text-gray-500 font-light">
                                    {category.description}
                                </p>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-center mt-16"
                >
                    <Link
                        href="/collection"
                        className="inline-flex items-center gap-3 px-10 py-4 bg-gray-900 text-white rounded-full text-xs uppercase tracking-widest font-medium hover:bg-gray-800 transition-colors"
                    >
                        Voir Toute La Collection
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
