'use client'

import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { ReactNode, useRef } from 'react'

export default function MagneticButton({ children, className = "" }: { children: ReactNode, className?: string }) {
    const ref = useRef<HTMLButtonElement>(null)
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const xSpring = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 })
    const ySpring = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 })

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return

        const { left, top, width, height } = ref.current.getBoundingClientRect()
        const relativeX = e.clientX - left
        const relativeY = e.clientY - top

        const centerX = width / 2
        const centerY = height / 2

        const distanceX = relativeX - centerX
        const distanceY = relativeY - centerY

        x.set(distanceX * 0.3)
        y.set(distanceY * 0.3)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.button
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: xSpring, y: ySpring }}
            className={`relative ${className}`}
        >
            {children}
        </motion.button>
    )
}
