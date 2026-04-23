"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { useScroll, useTransform, motion, useSpring, MotionValue, AnimatePresence } from "framer-motion";
import Overlay from "./Overlay";
import { X, ExternalLink, Briefcase, GraduationCap, Code } from "lucide-react";

interface SkillDetail {
    title: string;
    description: string;
    relatedItems: string[];
    category: "Experience" | "Project" | "Education" | "Skill";
}

const SKILL_DETAILS: Record<string, SkillDetail> = {
    "Python": {
        title: "Python Development",
        description: "Primary language for AI/ML development, backend services, and data processing pipelines.",
        relatedItems: ["AIAssist Platform", "Price Prediction Engine", "FastAPI Services"],
        category: "Skill"
    },
    "LLMs": {
        title: "Large Language Models",
        description: "Expertise in integrating and fine-tuning LLMs for enterprise applications.",
        relatedItems: ["Azure OpenAI Integration", "Semantic Kernel Orchestration", "Prompt Engineering"],
        category: "Skill"
    },
    "RAG": {
        title: "Retrieval-Augmented Generation",
        description: "Building knowledge-based AI systems using vector search and proprietary data.",
        relatedItems: ["Enterprise RAG Search", "Azure AI Search Implementation", "Document Ingestion Pipelines"],
        category: "Project"
    },
    "Agentic AI": {
        title: "Agentic AI Systems",
        description: "Designing multi-agent systems that can plan, reason, and execute tasks autonomously.",
        relatedItems: ["Agent Studio", "Multi-Agent Orchestration", "Dynamic Tool Discovery"],
        category: "Experience"
    },
    "Semantic Kernel": {
        title: "Semantic Kernel",
        description: "Using Microsoft's Semantic Kernel to orchestrate LLM workflows and tool integrations.",
        relatedItems: ["AIAssist Platform", "Action Planner", "Custom Plugin Development"],
        category: "Skill"
    },
    "Azure OpenAI": {
        title: "Azure OpenAI",
        description: "Deploying and managing GPT models in Azure for enterprise-grade security and scale.",
        relatedItems: ["Enterprise RAG Search", "GenAI Chatbot Development"],
        category: "Experience"
    },
    "Machine Learning": {
        title: "Machine Learning",
        description: "Building predictive models using classic ML and deep learning techniques.",
        relatedItems: ["Price Prediction Engine", "Scikit-learn", "XGBoost"],
        category: "Skill"
    },
    "MCP": {
        title: "Model Context Protocol",
        description: "Integrating Model Context Protocol for seamless tool and data access in AI agents.",
        relatedItems: ["AIAssist Platform", "Multi-Agent Systems"],
        category: "Skill"
    },
    "Azure AI Search": {
        title: "Azure AI Search",
        description: "Implementing vector search and hybrid search for RAG applications.",
        relatedItems: ["Enterprise RAG Search", "Vector Database Management"],
        category: "Skill"
    }
};

const SKILLS = [
    "Python", "Machine Learning", "LLMs", "RAG", "Agentic AI",
    "Semantic Kernel", "MCP", "Azure OpenAI", "Azure AI Search"
];

const TAG_COLORS = [
    "from-blue-500/20 to-cyan-500/20 text-blue-400 border-blue-500/30",
    "from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30",
    "from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30",
    "from-orange-500/20 to-yellow-500/20 text-orange-400 border-orange-500/30",
    "from-indigo-500/20 to-violet-500/20 text-indigo-400 border-indigo-500/30",
];

const FloatingTag = ({ text, index, total, scrollYProgress, onClick }: {
    text: string, index: number, total: number, scrollYProgress: MotionValue<number>, onClick: () => void
}) => {
    // Distribute tags in a sphere-like space
    const phi = Math.acos(-1 + (2 * index) / total);
    const theta = Math.sqrt(total * Math.PI) * phi;

    const x = 350 * Math.cos(theta) * Math.sin(phi);
    const y = 350 * Math.sin(theta) * Math.sin(phi);
    const z = 350 * Math.cos(phi);

    // Improved visibility mapping
    const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.6]);
    const scale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);

    const colorStyle = TAG_COLORS[index % TAG_COLORS.length];

    return (
        <motion.div
            style={{ x, y, z, opacity, scale }}
            whileHover={{ scale: 1.2, z: z + 100 }}
            onClick={onClick}
            className={`absolute p-5 md:p-7 bg-gradient-to-br ${colorStyle} backdrop-blur-xl border rounded-3xl whitespace-nowrap font-black text-xl md:text-2xl shadow-[0_0_30px_rgba(0,0,0,0.3)] transition-all pointer-events-auto cursor-pointer group hover:shadow-[0_0_50px_rgba(255,255,255,0.1)]`}
        >
            <span className="relative z-10">{text}</span>
            <div className={`absolute inset-0 bg-current opacity-5 group-hover:opacity-10 rounded-3xl transition-opacity blur-2xl`} />
        </motion.div>
    );
};

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (selectedSkill) return;
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            const x = (clientX / innerWidth - 0.5) * 50;
            const y = (clientY / innerHeight - 0.5) * 30;
            setMousePosition({ x, y });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [selectedSkill]);

    const springConfig = { damping: 40, stiffness: 80 };
    const rotateX = useSpring(mousePosition.y, springConfig);
    const rotateY = useSpring(-mousePosition.x, springConfig);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const [autoRotate, setAutoRotate] = useState(0);
    useEffect(() => {
        let frame: number;
        const start = Date.now();
        const animate = () => {
            const elapsed = Date.now() - start;
            const angle = Math.sin(elapsed / 2000) * 20; // Slower oscillation
            setAutoRotate(angle);
            frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frame);
    }, []);

    const scrollRotate = useTransform(scrollYProgress, [0, 1], [0, 180]); // Large rotation on scroll

    return (
        <div ref={containerRef} className="h-[500vh] relative">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
                <div className={`absolute inset-0 flex items-center justify-center [perspective:1500px] transition-all duration-700 ${selectedSkill ? "blur-md scale-95 opacity-50" : "blur-0 scale-100 opacity-100"}`}>
                    <motion.div
                        style={{
                            rotateX,
                            rotateY: useTransform(() => autoRotate + scrollRotate.get()),
                            transformStyle: "preserve-3d"
                        }}
                        className="relative w-full h-full flex items-center justify-center pointer-events-none"
                    >
                        {SKILLS.map((skill, i) => (
                            <FloatingTag
                                key={i}
                                text={skill}
                                index={i}
                                total={SKILLS.length}
                                scrollYProgress={scrollYProgress}
                                onClick={() => setSelectedSkill(skill)}
                            />
                        ))}
                    </motion.div>
                </div>

                {/* Background glow effects - Professional AI Theme */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-[20%] left-[20%] w-[50rem] h-[50rem] bg-blue-600/10 rounded-full blur-[150px]" />
                    <div className="absolute bottom-[20%] right-[20%] w-[50rem] h-[50rem] bg-purple-600/10 rounded-full blur-[150px]" />
                    <div className="absolute inset-0 bg-[#050505]/40 backdrop-blur-[2px]" />
                </div>

                <Overlay scrollYProgress={scrollYProgress} />

                <AnimatePresence>
                    {selectedSkill && SKILL_DETAILS[selectedSkill] && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm"
                            onClick={() => setSelectedSkill(null)}
                        >
                            <motion.div
                                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                                animate={{ scale: 1, y: 0, opacity: 1 }}
                                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                                onClick={(e) => e.stopPropagation()}
                                className="w-full max-w-lg bg-[#0f0f0f] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
                            >
                                <div className="p-8">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <span className="text-blue-400 text-xs font-mono uppercase tracking-widest mb-2 block">
                                                {SKILL_DETAILS[selectedSkill].category}
                                            </span>
                                            <h3 className="text-3xl font-bold text-white tracking-tight">{SKILL_DETAILS[selectedSkill].title}</h3>
                                        </div>
                                        <button
                                            onClick={() => setSelectedSkill(null)}
                                            className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-500 hover:text-white"
                                        >
                                            <X size={24} />
                                        </button>
                                    </div>

                                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                                        {SKILL_DETAILS[selectedSkill].description}
                                    </p>

                                    <div className="space-y-4">
                                        <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                                            <Briefcase size={14} /> Related Work
                                        </h4>
                                        <div className="grid grid-cols-1 gap-3">
                                            {SKILL_DETAILS[selectedSkill].relatedItems.map((item, idx) => (
                                                <div key={idx} className="flex items-center gap-3 p-3 bg-white/5 border border-white/5 rounded-xl text-gray-300">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                                                    {item}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <button
                                        className="w-full mt-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                                        onClick={() => setSelectedSkill(null)}
                                    >
                                        Explore More
                                    </button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
