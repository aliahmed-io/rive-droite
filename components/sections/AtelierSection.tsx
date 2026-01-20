'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import RevealText from '@/components/ui/RevealText'
import Image from 'next/image'

export default function AtelierSection() {
    const containerRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

    const yImg1 = useTransform(scrollYProgress, [0, 1], [0, -100])
    const yImg2 = useTransform(scrollYProgress, [0, 1], [0, -200])
    const yImg3 = useTransform(scrollYProgress, [0, 1], [0, -50])
    const yText = useTransform(scrollYProgress, [0, 1], [50, -50])

    return (
        <section ref={containerRef} className="relative min-h-[120vh] bg-[#F8F5F0] py-32 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative">

                {/* Large Background Typography */}
                <div className="absolute top-20 left-0 w-full overflow-hidden opacity-[0.03] select-none pointer-events-none">
                    <h1 className="text-[15vw] font-serif leading-none tracking-tighter text-gray-900 whitespace-nowrap">
                        SAVOIR FAIRE
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">

                    {/* Column 1: Main Text & Small Image */}
                    <div className="md:col-span-5 space-y-24 mt-20 md:mt-0">
                        <motion.div style={{ y: yText }} className="space-y-10 relative z-20">
                            <div className="space-y-4">
                                <h4 className="text-xs uppercase tracking-[0.3em] text-gray-400">Not just makeup</h4>
                                <RevealText
                                    text="L'Atelier Parisien"
                                    className="text-6xl md:text-7xl font-serif tracking-tight text-gray-900 leading-[0.9]"
                                />
                            </div>
                            <p className="text-xl text-gray-600 font-light leading-relaxed max-w-md">
                                In the heart of the Rive Droite, we blend heritage with innovation.
                                Our artisans treat every pigment as a masterpiece, every texture as a love letter to the skin.
                            </p>
                            <motion.a
                                href="/atelier"
                                whileHover={{ x: 10 }}
                                className="inline-flex items-center gap-3 text-gray-900 font-medium tracking-widest text-sm group"
                            >
                                <span className="uppercase">Entrer dans l'Atelier</span>
                                <span className="w-12 h-px bg-gray-900 group-hover:w-20 transition-all duration-500"></span>
                            </motion.a>
                        </motion.div>

                        <motion.div style={{ y: yImg3 }} className="hidden md:block w-3/4 ml-auto">
                            <div className="aspect-[4/5] relative overflow-hidden rounded-sm">
                                <Image
                                    src="/images/atelier/ingredients.png"
                                    alt="Raw Ingredients"
                                    fill
                                    className="object-cover transition-transform duration-1000 hover:scale-105"
                                />
                            </div>
                            <p className="text-xs tracking-widest text-gray-400 mt-4 text-right">01. INGRÉDIENTS RARES</p>
                        </motion.div>
                    </div>

                    {/* Column 2: Large Image & Overlapping Elements */}
                    <div className="md:col-span-7 relative">
                        <motion.div style={{ y: yImg1 }} className="relative z-10 w-full md:w-[90%] ml-auto">
                            <div className="aspect-[3/4] relative overflow-hidden rounded-sm shadow-2xl">
                                <Image
                                    src="/images/atelier/artisan.png"
                                    alt="Artisan at work"
                                    fill
                                    priority
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-black/10"></div>
                            </div>
                        </motion.div>

                        {/* Floating Image overlapping the main one */}
                        <motion.div
                            style={{ y: yImg2 }}
                            className="absolute -bottom-20 -left-10 md:-left-20 w-1/2 z-20"
                        >
                            <div className="aspect-square relative overflow-hidden rounded-sm shadow-xl border-4 border-[#F8F5F0]">
                                <Image
                                    src="/images/atelier/lab.png"
                                    alt="Laboratory"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <p className="text-xs tracking-widest text-gray-900 mt-4 font-semibold">02. INNOVATION</p>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    )
}
