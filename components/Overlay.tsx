"use client";

import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import Image from "next/image";

const Section = ({
    text,
    subText,
    image,
    align = "center",
    start,
    end,
    scrollYProgress,
}: {
    text: string;
    subText?: string;
    image?: string;
    align?: "left" | "center" | "right";
    start: number;
    end: number;
    scrollYProgress: MotionValue<number>;
}) => {
    const opacity = useTransform(
        scrollYProgress,
        [start - 0.05, start, end, end + 0.05],
        [0, 1, 1, 0]
    );

    const y = useTransform(
        scrollYProgress,
        [start - 0.05, end + 0.05],
        [50, -50]
    );

    const alignClass =
        align === "left"
            ? "items-start text-left"
            : align === "right"
                ? "items-end text-right"
                : "items-center text-center";

    return (
        <motion.div
            style={{ opacity, y }}
            className={`fixed top-0 left-0 w-full h-full pointer-events-none flex flex-col justify-center px-8 md:px-20 ${alignClass}`}
        >
            {image && (
                <div className="mb-8 relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
                    <Image
                        src={image}
                        alt="Profile"
                        fill
                        className="object-cover"
                    />
                </div>
            )}
            <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-lg">
                {text}
            </h2>
            {subText && (
                <p className="text-xl md:text-2xl text-gray-300 mt-4 font-light tracking-wide max-w-2xl">
                    {subText}
                </p>
            )}
        </motion.div>
    );
};

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    return (
        <>
            <Section
                text="Shweta Singh."
                subText="AI/ML Engineer"
                image="/profile.jpg"
                align="center"
                start={0.05}
                end={0.2}
                scrollYProgress={scrollYProgress}
            />
            <Section
                text="3+ Years Experience."
                subText="Building multi-agent systems, RAG applications, and real-time AI monitoring."
                align="left"
                start={0.3}
                end={0.45}
                scrollYProgress={scrollYProgress}
            />
            <Section
                text="Expert in Agentic AI."
                subText="Semantic Kernel, MCP, and Multi-Agent Orchestration."
                align="right"
                start={0.6}
                end={0.75}
                scrollYProgress={scrollYProgress}
            />
        </>
    );
}
