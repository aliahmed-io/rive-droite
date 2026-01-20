'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [isHovering, setIsHovering] = useState(false)

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY })

            // Check if hovering over clickable elements
            const target = e.target as HTMLElement
            const isClickable = target.closest('a') !== null ||
                target.closest('button') !== null ||
                target.closest('.cursor-pointer') !== null

            setIsHovering(isClickable)
        }

        window.addEventListener('mousemove', updateMousePosition)

        return () => {
            window.removeEventListener('mousemove', updateMousePosition)
        }
    }, [])

    return (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] hidden md:block mix-blend-difference">
            {/* Main Cursor Dot - Stylized Diamond/Star */}
            <motion.div
                className="absolute bg-white"
                animate={{
                    x: mousePosition.x - 4,
                    y: mousePosition.y - 4,
                    scale: isHovering ? 0 : 1,
                    rotate: isHovering ? 45 : 0,
                }}
                transition={{ type: "tween", ease: "backOut", duration: 0.2 }}
                style={{
                    width: '8px',
                    height: '8px',
                    // diamond shape
                    clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
                }}
            />

            {/* Hover Ring - Expands when Interaction */}
            <motion.div
                className="absolute border border-white"
                animate={{
                    x: mousePosition.x - 20,
                    y: mousePosition.y - 20,
                    scale: isHovering ? 1.5 : 0.5,
                    opacity: isHovering ? 1 : 0,
                }}
                transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
                style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                }}
            />

            {/* Trail Effect - Subtle elegance */}
            <motion.div
                className="absolute border-[0.5px] border-white/50"
                animate={{
                    x: mousePosition.x - 6,
                    y: mousePosition.y - 6,
                    scale: isHovering ? 0 : 1,
                    opacity: isHovering ? 0 : 0.5,
                }}
                transition={{ type: "tween", ease: "linear", duration: 0.15 }}
                style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%', // Circle trail for diamond cursor
                }}
            />
        </div>
    )
}
