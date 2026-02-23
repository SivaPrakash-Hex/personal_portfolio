"use client";

import { motion } from "framer-motion";

const projects = [
    {
        title: "IntelliDoc",
        description: "An advanced IDP document processing solution that converts unstructured and semi-structured data into structured data, reducing manual validation and improving overall processing efficiency.",
        tags: ["React", "FastAPI", "Azure"],
    },
    {
        title: "Commercial Salon Website",
        description: "A highly responsive commercial salon platform designed to interact seamlessly with users for booking appointments and providing real-time service information.",
        tags: ["Fullstack", "Booking Engine", "UI/UX"],
    },
    {
        title: "Kavaach Hackathon",
        description: "Developed and prototyped a hardware-software integrated project leveraging near-field communication (NFC) technology.",
        tags: ["Hackathon", "NFC", "Prototyping"],
    }
];

export default function Projects() {
    return (
        <section className="relative z-20 bg-background text-foreground py-32 px-6">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-5xl md:text-7xl font-bold tracking-tighter mb-20 text-center"
                >
                    Selected Work
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {projects.map((proj, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: i * 0.15, ease: "easeOut" }}
                            className="group relative rounded-[2rem] border border-white/10 bg-white/[0.02] backdrop-blur-md overflow-hidden flex flex-col justify-end p-8 transition-all duration-500 hover:border-white/20 hover:bg-white/[0.04] min-h-[400px] cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

                            <div className="relative z-10 flex flex-col h-full justify-between">
                                <div className="flex flex-wrap gap-2">
                                    {proj.tags.map((tag, tIndex) => (
                                        <span key={tIndex} className="px-3 py-1 text-xs font-mono uppercase tracking-widest bg-white/10 text-white/80 rounded-full backdrop-blur-md border border-white/5">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-8">
                                    <h3 className="text-3xl font-bold mb-4 text-white transform transition-transform duration-500 group-hover:-translate-y-2">
                                        {proj.title}
                                    </h3>
                                    <p className="text-white/60 text-lg leading-relaxed transform transition-transform duration-500 group-hover:-translate-y-2 line-clamp-4">
                                        {proj.description}
                                    </p>
                                </div>
                            </div>

                            {/* Glowing hover effect */}
                            <div className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-white/10 to-transparent rounded-[2rem]" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
