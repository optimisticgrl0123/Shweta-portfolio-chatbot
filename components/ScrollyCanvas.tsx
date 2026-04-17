"use client";

import { useRef } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import Overlay from "./Overlay";
import Image from "next/image";

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Create a scroll-reactive background effect
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0.4]);

    return (
        <div ref={containerRef} className="h-[500vh] relative">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
                <motion.div
                    style={{ scale, opacity }}
                    className="absolute inset-0 w-full h-full"
                >
                    <Image
                        src="/background.jpg"
                        alt="Background"
                        fill
                        priority
                        className="object-cover"
                    />
                    {/* Dark gradient for better text readability */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
                </motion.div>

                <Overlay scrollYProgress={scrollYProgress} />
            </div>
        </div>
    );
}
