"use client";

import { motion } from "framer-motion";

const education = [
    {
        degree: "PG Diploma in Advanced Computing (PG-DAC)",
        institution: "CDAC",
        year: "2025 (Expected/Recent)",
    },
    {
        degree: "B.Tech in Computer Science and Engineering",
        institution: "RCET, Bhilai",
        year: "2019",
    },
];

const certifications = [
    {
        name: "Microsoft Certified: Azure AI Engineer Associate",
        id: "Azure-AI-Engineer",
    },
];

export default function Education() {
    return (
        <section className="relative z-20 bg-[#0a0a0a] py-32 px-4 md:px-12 border-t border-white/5">
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                <div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl font-bold mb-12 tracking-tighter text-white"
                    >
                        Education
                    </motion.h2>
                    <div className="space-y-8">
                        {education.map((edu, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                                <p className="text-gray-400">{edu.institution}</p>
                                <p className="text-sm text-gray-500 font-mono mt-1">{edu.year}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl font-bold mb-12 tracking-tighter text-white"
                    >
                        Certifications
                    </motion.h2>
                    <div className="space-y-8">
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <h3 className="text-xl font-bold text-white">{cert.name}</h3>
                                <p className="text-gray-400">{cert.id}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto mt-32">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl font-bold mb-12 tracking-tighter text-white"
                >
                    Technical Skills
                </motion.h2>
                <div className="flex flex-wrap gap-4">
                    {[
                        "Python", "Machine Learning", "LLMs", "RAG", "Agentic AI",
                        "Semantic Kernel", "MCP", "Azure OpenAI", "Azure AI Search",
                        "FastAPI", "React.js", "SQL Server", "Docker", "Azure"
                    ].map((skill, index) => (
                        <motion.span
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-gray-300 text-sm hover:bg-white/10 transition-colors"
                        >
                            {skill}
                        </motion.span>
                    ))}
                </div>
            </div>
        </section>
    );
}
