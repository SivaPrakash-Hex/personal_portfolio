"use client";

import { motion } from "framer-motion";
import { MapPin, Briefcase, GraduationCap, ArrowUpRight } from "lucide-react";

export default function BentoAbout() {
    return (
        <section className="relative z-20 bg-background text-foreground py-20 px-6">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                        About Me
                    </h2>
                </motion.div>

                {/* Bento Grid layout */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px] md:auto-rows-[300px]">

                    {/* Main Bio Card (Takes up 2 columns on desktop) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="md:col-span-2 relative p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-md overflow-hidden group hover:border-white/10 transition-colors"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <Briefcase className="w-8 h-8 text-blue-400 mb-6" />
                            <div>
                                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">The Journey</h3>
                                <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-2xl">
                                    Entry-level Software Engineer with hands-on experience in building end-to-end applications using modern backend and frontend technologies. I specialize in API development, document processing workflows, and cloud-based serverless solutions. My philosophy is rooted in building scalable architectures while delivering pixel-perfect, premium user interfaces.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Location Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="relative p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-md overflow-hidden group hover:border-white/10 transition-colors flex flex-col items-center justify-center text-center"
                    >
                        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                            {/* Abstract geometric map representation */}
                            <div className="w-full h-full border-[10px] border-blue-500/20 rounded-full scale-150 rotate-45" />
                        </div>

                        <div className="relative z-10">
                            <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500">
                                <MapPin className="w-8 h-8 text-blue-400" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Madurai</h3>
                            <p className="text-white/60">Tamil Nadu, India</p>
                            <div className="mt-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono uppercase tracking-wider">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                Open To Work
                            </div>
                        </div>
                    </motion.div>

                    {/* Education Mini Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="relative p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-md overflow-hidden group hover:border-white/10 transition-colors flex flex-col justify-between"
                    >
                        <div className="flex justify-between items-start">
                            <GraduationCap className="w-8 h-8 text-purple-400" />
                            <ArrowUpRight className="w-5 h-5 text-white/20 group-hover:text-white/60 transition-colors" />
                        </div>
                        <div>
                            <p className="text-white/40 text-sm font-mono uppercase tracking-wider mb-2">Education</p>
                            <h3 className="text-xl font-bold text-white mb-1">B.Tech IT</h3>
                            <p className="text-purple-400 text-sm">PSNA College</p>
                            <p className="text-white/40 text-xs mt-2 font-mono">2021 - 2025</p>
                        </div>
                    </motion.div>

                    {/* Quick Stats or Quote (Takes up 2 columns on desktop)  */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="md:col-span-2 relative p-8 rounded-[2rem] bg-blue-600/5 border border-blue-500/10 backdrop-blur-md overflow-hidden group hover:bg-blue-600/10 transition-colors flex items-center justify-center"
                    >
                        <h3 className="text-2xl md:text-4xl text-center font-bold text-white/90 leading-tight">
                            "Actively contributed to production-aligned projects involving automation, integration, and scalable system design."
                        </h3>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
