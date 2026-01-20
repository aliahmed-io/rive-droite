'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowLeft } from 'lucide-react'

export interface Product {
    id: number
    name: string
    description: string
    image: string
    price: string
    shades: string[]
    finish: string
    benefits: string
    colors: string[]
}

const products: Product[] = [
    {
        id: 1,
        name: 'Lipstick Rouge',
        description: 'Velvety finish, long-lasting color that hydrates lips.',
        image: '/images/lip1.png',
        price: '$35.00',
        shades: ['Classic Red', 'Nude Rose', 'Berry'],
        finish: 'Satin',
        benefits: 'Hydrating, Long-wear',
        colors: ['#D01C1C', '#E6A89B', '#9D4555']
    },
    {
        id: 2,
        name: 'Eyeshadow Palette',
        description: 'High-pigment colors, silky texture for seamless blending.',
        image: '/images/eye1.png',
        price: '$55.00',
        shades: ['12 Shades'],
        finish: 'Matte & Shimmer',
        benefits: 'Crease-proof',
        colors: ['#C58F78', '#E2B8A8', '#7B5C50', '#D4AF37']
    },
    {
        id: 3,
        name: 'Foundation',
        description: 'Full coverage, weightless feel that breathes.',
        image: '/images/foundation1.png',
        price: '$45.00',
        shades: ['24 Shades'],
        finish: 'Luminous',
        benefits: '12h Wear',
        colors: ['#F3D4B6', '#E4C19F', '#B38B6D']
    },
    {
        id: 4,
        name: 'Blush',
        description: 'Soft matte, natural flush for a healthy glow.',
        image: '/images/blush1.png',
        price: '$30.00',
        shades: ['Rose', 'Peach', 'Coral'],
        finish: 'Soft Matte',
        benefits: 'Buildable',
        colors: ['#EC9DA6', '#F5B799', '#F08080']
    },
]

export default function HeroCarousel() {
    const [items, setItems] = useState(products)
    const [showDetail, setShowDetail] = useState(false)

    const next = () => {
        if (showDetail) return
        // Move first item to end
        setItems((prev) => [...prev.slice(1), prev[0]])
    }

    const prev = () => {
        if (showDetail) return
        // Move last item to front
        setItems((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)])
    }

    // Helper to calculate position for each item
    // Index 0 = Active (front and center-left)
    // Index 1, 2, 3 = Stacked to the right, each slightly lower and further right
    const getItemStyle = (index: number) => {
        if (index === 0) {
            // Active item: front, left-center
            return {
                x: 0,
                y: 0,
                scale: 1,
                opacity: 1,
                blur: 0,
                zIndex: 100,
            }
        }

        // Stacked items to the right
        // Each item: moves further right, slightly lower, smaller, more blurred
        const xOffset = 280 + (index - 1) * 180  // Stack horizontally to the right
        const yOffset = (index - 1) * 30          // Each one slightly lower
        const scaleValue = 1 - index * 0.1       // Each one slightly smaller
        const opacityValue = 1 - index * 0.2     // Each one slightly more faded
        const blurValue = index * 4              // Each one more blurred

        return {
            x: xOffset,
            y: yOffset,
            scale: scaleValue,
            opacity: opacityValue,
            blur: blurValue,
            zIndex: 100 - index * 10,
        }
    }

    return (
        <div className="relative h-[800px] w-full overflow-hidden bg-linear-to-br from-pink-50 via-white to-pink-100 font-sans text-gray-900">
            {/* Carousel Container */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full flex items-center justify-center">

                {/* Text Content - Only for active item */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={items[0].id}
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="absolute left-[8%] top-1/2 -translate-y-1/2 w-[35%] z-50 text-left"
                    >
                        <div className="space-y-6">
                            {!showDetail && (
                                <motion.h4
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="text-xs uppercase tracking-[0.2em] text-gray-400"
                                >
                                    Best Seller
                                </motion.h4>
                            )}

                            <h2 className={`font-light tracking-tight text-gray-900 leading-tight font-serif transition-all duration-500 ${showDetail ? 'text-5xl' : 'text-7xl'}`}>
                                {items[0].name}
                            </h2>

                            <p className="text-lg text-gray-600 font-light tracking-wide leading-relaxed">
                                {items[0].description}
                            </p>

                            {!showDetail ? (
                                <button
                                    onClick={() => setShowDetail(true)}
                                    className="group flex items-center gap-3 px-8 py-4 border border-gray-900 rounded-full hover:bg-gray-900 hover:text-white transition-all duration-300 mt-8"
                                >
                                    <span className="uppercase tracking-widest text-xs font-medium">See Details</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            ) : (
                                /* RICH DETAIL VIEW */
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    className="space-y-8 mt-8 border-t border-gray-200 pt-8"
                                >
                                    <div className="grid grid-cols-2 gap-8">
                                        <div>
                                            <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Price</span>
                                            <span className="text-2xl font-serif text-gray-900">{items[0].price}</span>
                                        </div>
                                        <div>
                                            <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Finish</span>
                                            <span className="text-lg font-light text-gray-800">{items[0].finish}</span>
                                        </div>
                                    </div>

                                    <div>
                                        <span className="block text-xs uppercase tracking-widest text-gray-400 mb-3">Shades</span>
                                        <div className="flex gap-2">
                                            {items[0].colors.map((color, i) => (
                                                <div key={i} className="w-8 h-8 rounded-full border border-gray-100 shadow-sm cursor-pointer hover:scale-110 transition-transform" style={{ backgroundColor: color }} />
                                            ))}
                                        </div>
                                        <p className="text-sm text-gray-500 mt-2 font-light">{items[0].shades.join(', ')}</p>
                                    </div>

                                    <div>
                                        <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Benefits</span>
                                        <div className="flex gap-2 flex-wrap">
                                            {items[0].benefits.split(', ').map((b, i) => (
                                                <span key={i} className="px-3 py-1 bg-pink-50 text-pink-900 text-xs tracking-wider rounded-md">{b}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex gap-4 pt-4">
                                        <button className="flex-1 bg-gray-900 text-white py-4 px-8 rounded-full uppercase tracking-widest text-xs font-medium hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                                            Add to Cart
                                        </button>
                                        <button
                                            onClick={() => setShowDetail(false)}
                                            className="px-6 py-4 border border-gray-200 rounded-full text-gray-500 hover:border-gray-900 hover:text-gray-900 transition-colors"
                                        >
                                            Back
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Product Images - Stacked from right */}
                <div className="absolute right-[5%] top-1/2 -translate-y-1/2 w-[55%] h-[600px]">
                    <AnimatePresence mode="popLayout" initial={false}>
                        {items.slice(0, 4).map((item, index) => {
                            const style = getItemStyle(index)

                            // Hide non-active items when detail is shown
                            if (showDetail && index !== 0) return null

                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{
                                        opacity: 0,
                                        x: 500, // Enter from far right
                                        y: 100,
                                        scale: 0.6
                                    }}
                                    animate={{
                                        opacity: style.opacity,
                                        x: style.x,
                                        y: style.y,
                                        scale: style.scale,
                                        filter: `blur(${style.blur}px)`,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        x: -300, // Exit to the left
                                        scale: 0.8,
                                        filter: 'blur(10px)',
                                    }}
                                    transition={{
                                        type: 'spring',
                                        stiffness: 80,
                                        damping: 20,
                                        mass: 1,
                                    }}
                                    style={{ zIndex: style.zIndex }}
                                    className="absolute left-0 top-0 w-[400px] h-[500px] flex items-center justify-center"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-contain drop-shadow-2xl"
                                    />

                                    {/* Dynamic Background Glow for Active Item */}
                                    {index === 0 && (
                                        <div
                                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 rounded-full blur-[80px] opacity-50 transition-all duration-1000"
                                            style={{
                                                width: showDetail ? '350px' : '250px',
                                                height: showDetail ? '350px' : '250px',
                                                background: item.colors[0] || '#FFD1DC'
                                            }}
                                        />
                                    )}
                                </motion.div>
                            )
                        })}
                    </AnimatePresence>
                </div>
            </div>

            {/* Controls - Hide when detail is shown */}
            {!showDetail && (
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="absolute bottom-12 right-20 flex gap-4 z-50"
                >
                    <button
                        onClick={prev}
                        className="w-14 h-14 flex items-center justify-center rounded-full border border-gray-200 hover:border-gray-900 hover:bg-white transition-all bg-white/50 backdrop-blur-sm"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <button
                        onClick={next}
                        className="w-14 h-14 flex items-center justify-center rounded-full border border-gray-200 hover:border-gray-900 hover:bg-white transition-all bg-white/50 backdrop-blur-sm"
                    >
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </motion.div>
            )}

            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none mix-blend-multiply opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        </div>
    )
}
