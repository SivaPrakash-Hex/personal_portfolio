"use client";

import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="relative z-20 bg-black text-foreground pt-32 pb-16 px-6 border-t border-white/10 overflow-hidden">
            {/* Footer background glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/5 blur-[150px] pointer-events-none rounded-full" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 lg:gap-8 mb-24">

                    {/* Contact Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col"
                    >
                        <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>
                        <p className="text-white/60 mb-8 max-w-sm">
                            I am always open to discussing product design work or partnership opportunities.
                        </p>
                        <a href="mailto:sivaprakash111818@gmail.com" className="text-xl md:text-2xl font-bold text-white hover:text-blue-400 transition-colors inline-block w-fit mb-2">
                            sivaprakash111818@gmail.com
                        </a>
                        <p className="text-white/60 font-mono">+91 9655678310</p>
                        <p className="text-white/60 font-mono mt-2">Madurai, Tamil Nadu, India</p>
                    </motion.div>

                    {/* Education Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex flex-col"
                    >
                        <h3 className="text-2xl font-bold text-white mb-6">Education</h3>
                        <div className="mb-6">
                            <h4 className="text-lg font-bold text-white">B.Tech in Information Technology</h4>
                            <p className="text-blue-400/80 mb-1">PSNA College of Engineering and Technology</p>
                            <p className="text-white/50 text-sm font-mono tracking-wider">CGPA: 7.7/10 • Graduating 2025</p>
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-white">Higher Secondary Education</h4>
                            <p className="text-blue-400/80 mb-1">SPJ Matriculation Higher Secondary School</p>
                            <p className="text-white/50 text-sm font-mono tracking-wider">Score: 91.3/100</p>
                        </div>
                    </motion.div>

                    {/* Achievements Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col"
                    >
                        <h3 className="text-2xl font-bold text-white mb-6">Achievements</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start text-white/70">
                                <span className="mr-3 mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                                <span>Participated in Kavaach Hackathon 2024 and developed a project using NFC technology.</span>
                            </li>
                            <li className="flex items-start text-white/70">
                                <span className="mr-3 mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                                <span>Runners-up in Intercollege UI/UX designing competition.</span>
                            </li>
                            <li className="flex items-start text-white/70 mt-6 pt-6 border-t border-white/10">
                                <span className="text-blue-400 font-bold mr-2">Certifications:</span>
                                <span>Planned Azure Certifications (AZ-900, AZ-102)</span>
                            </li>
                        </ul>
                    </motion.div>
                </div>

                {/* Bottom Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10"
                >
                    <p className="text-white/40 text-sm mb-4 md:mb-0">
                        © {new Date().getFullYear()} Siva Prakash G. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        <span className="text-white/40 font-mono text-xs border border-white/10 rounded px-2 py-1">React</span>
                        <span className="text-white/40 font-mono text-xs border border-white/10 rounded px-2 py-1">Next.js</span>
                        <span className="text-white/40 font-mono text-xs border border-white/10 rounded px-2 py-1">Tailwind CSS</span>
                        <span className="text-white/40 font-mono text-xs border border-white/10 rounded px-2 py-1">Framer Motion</span>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}
