'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import { Play, Clock, ArrowRight } from 'lucide-react'

const tutorials = [
    {
        id: 1,
        title: 'Le Smoky Eye Parisien',
        description: 'Un regard intense et sophistiqué pour vos soirées.',
        duration: '12 min',
        image: '/images/tutorials/hijab.png', // Hijab tutorial
        color: '#7B5C50',
    },
    {
        id: 2,
        title: 'Lèvres Parfaites',
        description: 'Techniques pour une application impeccable.',
        duration: '8 min',
        image: '/images/tutorials/lips.png',
        color: '#D01C1C',
    },
    {
        id: 3,
        title: 'Le Teint Lumineux',
        description: 'Secrets pour un glow naturel et éclatant.',
        duration: '15 min',
        image: '/images/tutorials/skin_halal.png', // New Halal/Skin texture image
        color: '#E4C19F',
    },
]

export default function EditorialSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <section ref={ref} className="relative bg-gray-950 text-white py-24">
            <div className="max-w-7xl mx-auto px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
                >
                    <div>
                        <h4 className="text-xs uppercase tracking-[0.3em] text-pink-400 mb-4">Tutoriels & Conseils</h4>
                        <h2 className="text-5xl md:text-6xl font-serif tracking-tight">
                            L'Art du Maquillage
                        </h2>
                    </div>
                    <Link
                        href="/tutorials"
                        className="mt-6 md:mt-0 inline-flex items-center gap-2 text-sm tracking-widest text-gray-400 hover:text-white transition-colors group"
                    >
                        <span>TOUS LES TUTORIELS</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

                {/* Tutorial Cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    {tutorials.map((tutorial, index) => (
                        <motion.div
                            key={tutorial.id}
                            initial={{ opacity: 0, y: 40 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                        >
                            <Link href={`/tutorials/${tutorial.id}`} className="group block">
                                {/* Thumbnail */}
                                <div className="relative aspect-video rounded-xl overflow-hidden mb-6 group-hover:shadow-2xl transition-all duration-500">
                                    <img
                                        src={tutorial.image!}
                                        alt={tutorial.title}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>

                                    {/* Play Button */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-white/20 transition-all">
                                            <Play className="w-6 h-6 text-white ml-1" fill="white" />
                                        </div>
                                    </div>

                                    {/* Duration */}
                                    <div className="absolute bottom-4 right-4 flex items-center gap-1 text-xs text-white/80 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                                        <Clock className="w-3 h-3" />
                                        {tutorial.duration}
                                    </div>
                                </div>

                                {/* Content */}
                                <h3 className="text-xl font-serif tracking-wide mb-2 group-hover:text-pink-300 transition-colors">
                                    {tutorial.title}
                                </h3>
                                <p className="text-sm text-gray-400 font-light">
                                    {tutorial.description}
                                </p>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
