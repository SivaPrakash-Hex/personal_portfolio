"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        company: "Synergech",
        role: "Graduate Engineer Trainee",
        date: "Jan 2026 - Present",
        points: [
            "Designed and developed REST APIs using FastAPI for document processing and system integration.",
            "Implemented backend services for file ingestion, validation, orchestration, and response handling.",
            "Worked with Azure Functions to deploy lightweight, scalable APIs.",
            "Integrated email notification workflows as part of document processing automation.",
        ],
    },
    {
        company: "Phoenix Softtech",
        role: "Java Fullstack Intern",
        date: "June 2024 - July 2024",
        points: [
            "Gained foundational knowledge in Java programming by developing multiple projects.",
            "Built practical applications that strengthened understanding of core Java concepts.",
            "Developed skills in problem-solving, debugging, and applying industry best practices.",
        ],
    },
];

export default function Experience() {
    return (
        <section className="relative z-20 bg-background text-foreground py-32 px-6 overflow-hidden">
            {/* Background glowing orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-3xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
                        Experience
                    </h2>
                    <p className="text-white/50 text-base max-w-xl mx-auto">
                        My professional journey building software applications.
                    </p>
                </motion.div>

                <div className="space-y-6">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                            className="group relative p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/10 backdrop-blur-xl overflow-hidden hover:bg-white/[0.04] transition-all duration-300 shadow-lg hover:shadow-2xl hover:border-white/20"
                        >
                            {/* Subtle hover gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-transparent to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 transition-all duration-500 pointer-events-none" />

                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-5 relative z-10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex flex-shrink-0 items-center justify-center text-blue-400 font-bold text-xl">
                                        {exp.company.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">{exp.company}</h3>
                                        <p className="text-sm md:text-base text-blue-400/90 font-medium mt-0.5">{exp.role}</p>
                                    </div>
                                </div>
                                <div className="mt-3 md:mt-0 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit">
                                    <p className="text-white/60 text-xs font-mono tracking-widest uppercase">
                                        {exp.date}
                                    </p>
                                </div>
                            </div>

                            <ul className="space-y-2.5 ml-16 relative z-10">
                                {exp.points.map((point, i) => (
                                    <li key={i} className="flex items-start text-white/60 leading-relaxed text-sm md:text-base group-hover:text-white/80 transition-colors duration-300">
                                        <span className="mr-3 mt-2 w-1.5 h-1.5 rounded-full bg-blue-500/50 group-hover:bg-blue-400 transition-colors duration-300 flex-shrink-0" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
