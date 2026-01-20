'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const reviews = [
    {
        id: 1,
        name: 'Sophie M.',
        location: 'Paris',
        rating: 5,
        text: "Le rouge à lèvres Rouge Éternel a une tenue incroyable. Je n'ai jamais trouvé une couleur aussi parfaite pour mon teint.",
        product: 'Lipstick Rouge',
    },
    {
        id: 2,
        name: 'Camille D.',
        location: 'Lyon',
        rating: 5,
        text: "La palette d'ombres est un vrai bijou. Les pigments sont d'une qualité exceptionnelle et les couleurs se marient parfaitement.",
        product: 'Eyeshadow Palette',
    },
    {
        id: 3,
        name: 'Marie L.',
        location: 'Bordeaux',
        rating: 5,
        text: "Le Miroir Magique m'a permis de trouver ma teinte parfaite de fond de teint. Une vraie révolution !",
        product: 'Foundation',
    },
    {
        id: 4,
        name: 'Isabelle T.',
        location: 'Nice',
        rating: 5,
        text: "Produits luxueux et service impeccable. Rive Droite est devenue ma marque préférée.",
        product: 'Blush',
    },
]

export default function TestimonialsSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })
    const [currentIndex, setCurrentIndex] = useState(0)

    const next = () => setCurrentIndex((prev) => (prev + 1) % reviews.length)
    const prev = () => setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)

    return (
        <section ref={ref} className="relative bg-[#FDF9F6] py-24 overflow-hidden">
            <div className="max-w-6xl mx-auto px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h4 className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4">Ce Qu'elles Disent</h4>
                    <h2 className="text-5xl md:text-6xl font-serif tracking-tight text-gray-900">
                        Témoignages
                    </h2>
                </motion.div>

                {/* Review Carousel */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    <div className="max-w-3xl mx-auto text-center">
                        {/* Quote Icon */}
                        <Quote className="w-12 h-12 text-pink-200 mx-auto mb-8" />

                        {/* Review Content */}
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            {/* Stars */}
                            <div className="flex justify-center gap-1 mb-6">
                                {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-amber-400" fill="currentColor" />
                                ))}
                            </div>

                            {/* Text */}
                            <p className="text-2xl md:text-3xl font-serif text-gray-800 leading-relaxed mb-8">
                                "{reviews[currentIndex].text}"
                            </p>

                            {/* Author */}
                            <div className="space-y-1">
                                <p className="text-sm font-medium text-gray-900 tracking-wide">
                                    {reviews[currentIndex].name}
                                </p>
                                <p className="text-xs text-gray-400 tracking-widest uppercase">
                                    {reviews[currentIndex].location} • {reviews[currentIndex].product}
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Navigation */}
                    <div className="flex justify-center gap-4 mt-12">
                        <button
                            onClick={prev}
                            className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:border-gray-900 hover:bg-gray-900 hover:text-white transition-all"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={next}
                            className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:border-gray-900 hover:bg-gray-900 hover:text-white transition-all"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Dots */}
                    <div className="flex justify-center gap-2 mt-6">
                        {reviews.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentIndex(i)}
                                className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? 'bg-gray-900 w-6' : 'bg-gray-300'}`}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
