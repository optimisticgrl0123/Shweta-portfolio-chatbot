"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, User, Bot, Sparkles } from "lucide-react";

const KNOWLEDGE_BASE = {
    "rag": "Retrieval-Augmented Generation (RAG) is a technique that combines LLMs with external data retrieval. Shweta has built enterprise RAG search systems using Azure AI Search and Azure OpenAI to provide accurate, data-driven answers.",
    "agentic ai": "Agentic AI refers to systems where AI agents can autonomously plan and execute tasks. Shweta specializes in this, specifically using Semantic Kernel and MCP to build multi-agent orchestration platforms like AIAssist.",
    "semantic kernel": "Semantic Kernel is an SDK that integrates LLMs with conventional programming. Shweta uses it to orchestrate AI agents, manage prompts, and connect AI to existing APIs and tools.",
    "mcp": "Model Context Protocol (MCP) is an open standard for connecting AI models to data sources and tools. Shweta integrates MCP into her agentic systems for dynamic tool discovery and execution.",
    "experience": "Shweta has over 3 years of experience as an AI/ML Engineer. She currently works at Saxon AI as an Associate Consultant, developing AIAssist and multi-agent systems. Previously, she worked on computer vision and enterprise chatbots.",
    "skills": "Her technical stack includes Python, Machine Learning, LLMs, RAG, Agentic AI, Semantic Kernel, MCP, Azure OpenAI, Azure AI Search, FastAPI, React.js, and Docker.",
    "projects": "Key projects: 1. AIAssist Platform (Agentic AI), 2. Price Prediction Engine (ML), 3. Enterprise RAG Search (GenAI), 4. CV Safety Monitoring (Computer Vision).",
    "python": "Python is Shweta's core language for all things AI, from building RAG pipelines to developing microservices with FastAPI.",
    "azure": "Shweta is a Microsoft Certified Azure AI Engineer Associate. she has deep expertise in Azure AI Foundry, Azure OpenAI, and Azure AI Search.",
    "education": "She holds a PG Diploma in Advanced Computing from CDAC (2025) and a B.Tech in Computer Science and Engineering from RCET, Bhilai (2019).",
    "contact": "You can connect with Shweta via LinkedIn or email as listed in the footer of this portfolio!",
    "aiassist": "AIAssist is Shweta's flagship project—an enterprise AI platform for multi-agent orchestration using Semantic Kernel and MCP."
};

const SUGGESTED_QUESTIONS = [
    "What is Agentic AI?",
    "Tell me about RAG search",
    "What are Shweta's top skills?",
    "Show me her projects",
];

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: "bot", text: "Hi! I'm Shweta's AI assistant. I can answer questions about her work, technical concepts like RAG and Agentic AI, or her projects!" }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) scrollToBottom();
    }, [messages, isOpen, isTyping]);

    const handleSend = (text?: string) => {
        const query = text || input;
        if (!query.trim()) return;

        const userMsg = { role: "user", text: query };
        setMessages([userMsg]);
        if (!text) setInput("");
        setIsTyping(true);

        setTimeout(() => {
            const botResponse = generateResponse(query);
            setMessages([userMsg, { role: "bot", text: botResponse }]);
            setIsTyping(false);
        }, 800 * Math.random() + 500);
    };

    const generateResponse = (query: string) => {
        const q = query.toLowerCase();

        // Exact matches or key concept matches
        for (const [key, value] of Object.entries(KNOWLEDGE_BASE)) {
            if (q.includes(key)) return value;
        }

        // Broad technical categories
        if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
            return "Hello! I'm here to help you learn about Shweta's AI/ML expertise. What would you like to know?";
        }
        if (q.includes("thank")) {
            return "You're welcome! Feel free to ask more questions.";
        }
        if (q.includes("machine learning") || q.includes("ml")) {
            return "Shweta has strong foundations in ML, from regression and ensemble models to deep learning with PyTorch. She's built price prediction engines and computer vision systems.";
        }
        if (q.includes("orchestration") || q.includes("agent")) {
            return KNOWLEDGE_BASE["agentic ai"];
        }

        return "That's an interesting question! While I focus on Shweta's portfolio and AI expertise (like RAG and Agentic AI), I can tell you that she's always eager to discuss new tech. Could you try rephrasing or asking about her specific projects?";
    };

    return (
        <div className="fixed bottom-8 right-8 z-[100]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="mb-4 w-[350px] md:w-[450px] h-[600px] bg-[#0a0a0a]/95 border border-white/10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden backdrop-blur-2xl"
                    >
                        {/* Header */}
                        <div className="p-5 bg-white/5 border-b border-white/10 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-2xl bg-blue-600/20 flex items-center justify-center border border-blue-500/30">
                                    <Bot size={22} className="text-blue-400" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white tracking-tight">Shweta AI</h3>
                                    <span className="text-[10px] text-blue-400 uppercase tracking-widest font-bold">Online Knowledge Base</span>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-hide">
                            {messages.map((m, i) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={i}
                                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    <div
                                        className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-lg ${m.role === "user"
                                            ? "bg-blue-600 text-white rounded-tr-none"
                                            : "bg-white/10 text-gray-200 rounded-tl-none border border-white/10 backdrop-blur-md"
                                            }`}
                                    >
                                        {m.text}
                                    </div>
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none border border-white/10 flex gap-1 items-center">
                                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" />
                                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                                        <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Suggestions */}
                        <div className="px-5 pb-2 flex flex-wrap gap-2">
                            {SUGGESTED_QUESTIONS.map((q, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSend(q)}
                                    className="text-[11px] bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-gray-300 py-1.5 px-3 rounded-full flex items-center gap-1.5"
                                >
                                    <Sparkles size={10} className="text-blue-400" />
                                    {q}
                                </button>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-5 bg-white/5 border-t border-white/10">
                            <div className="relative group">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                                    placeholder="Ask about RAG, Agents, or Skills..."
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 px-5 pr-14 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all focus:bg-white/[0.08]"
                                />
                                <button
                                    onClick={() => handleSend()}
                                    className="absolute right-2.5 top-2 p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-95"
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-300 ${isOpen ? "bg-white text-black rotate-90" : "bg-blue-600 text-white hover:bg-blue-500 shadow-blue-600/20"
                    }`}
            >
                {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
                {!isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-[#121212]"
                    />
                )}
            </motion.button>
        </div>
    );
}
