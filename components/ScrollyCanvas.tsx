"use client";

import { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, motion, useSpring } from "framer-motion";
import Overlay from "./Overlay";
import Image from "next/image";

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            const x = (clientX / innerWidth - 0.5) * 90;
            const y = (clientY / innerHeight - 0.5) * 40;
            setMousePosition({ x, y });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    const springConfig = { damping: 30, stiffness: 100 };
    const rotateX = useSpring(mousePosition.y, springConfig);
    const rotateY = useSpring(-mousePosition.x, springConfig);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Auto-rotation oscillation
    const [autoRotate, setAutoRotate] = useState(0);
    useEffect(() => {
        let frame: number;
        const start = Date.now();
        const animate = () => {
            const elapsed = Date.now() - start;
            // Oscillate between -45 and 45 degrees over 4 seconds
            const angle = Math.sin(elapsed / 1000) * 45;
            setAutoRotate(angle);
            frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frame);
    }, []);

    // Create a scroll-reactive background effect
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0.4]);
    const scrollRotate = useTransform(scrollYProgress, [0, 0.3], [0, 15]);

    return (
        <div ref={containerRef} className="h-[500vh] relative">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#1e1c1a]">
                <motion.div
                    style={{ 
                        scale, 
                        opacity,
                        rotateX,
                        rotateY: useTransform(() => autoRotate + scrollRotate.get()),
                        perspective: 1000
                    }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none group"
                >
                    <div 
                        className="relative w-[300px] h-[300px] md:w-[600px] md:h-[600px] transition-all duration-300 rounded-3xl overflow-hidden border border-white/10"
                        style={{
                            boxShadow: `
                                0 20px 50px rgba(0,0,0,0.4),
                                0 0 0 1px rgba(255,255,255,0.05),
                                0 40px 80px rgba(0,0,0,0.3)
                            `,
                            transform: "translateZ(60px)"
                        }}
                    >
                        <Image
                            src="/avatar_3d.png"
                            alt="3D Avatar"
                            fill
                            priority
                            className="object-cover"
                        />
                        {/* Dynamic Glare Effect */}
                        <motion.div 
                            className="absolute inset-0 bg-gradient-to-tr from-white/15 to-transparent pointer-events-none"
                            style={{
                                x: useTransform(() => (autoRotate / 45) * 100),
                                y: useTransform(rotateX, [-20, 20], [-100, 100]),
                            }}
                        />
                    </div>
                </motion.div>
                
                {/* Background glow effects - Adjusted to warm beige/gold */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-[#d1cbc6]/10 rounded-full blur-[140px]" />
                    <div className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] bg-[#a89e94]/10 rounded-full blur-[140px]" />
                </div>

                <Overlay scrollYProgress={scrollYProgress} />
            </div>
        </div>
    );
}
