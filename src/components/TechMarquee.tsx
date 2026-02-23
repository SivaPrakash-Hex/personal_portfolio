"use client";

import { motion } from "framer-motion";
import { MoveRight } from "lucide-react";

const techStack = [
    "FastAPI", "ReactJS", "Azure Functions", "MongoDB", "Python", "Serverless Architecture",
    "Document Processing", "Java", "C#", "REST APIs", "Node.js", "Angular", "SQL Server"
];

export default function TechMarquee() {
    return (
        <section className="relative z-20 bg-black py-16 overflow-hidden border-y border-white/5">

            {/* Container to handle the infinite scroll width */}
            <div className="flex whitespace-nowrap overflow-hidden">

                {/* We animate this entire block to translate to the left */}
                <motion.div
                    initial={{ x: 0 }}
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 35, // Adjust speed
                        ease: "linear",
                        repeat: Infinity,
                    }}
                    className="flex items-center gap-12 text-5xl md:text-7xl font-bold tracking-tighter"
                >
                    {/* We duplicate the array to create the seamless loop. When it hits 50%, it resets instantly. */}
                    {[...techStack, ...techStack].map((tech, index) => (
                        <div key={index} className="flex items-center">
                            <span className="text-white/10 hover:text-white/80 transition-colors duration-500 cursor-default">
                                {tech}
                            </span>
                            <MoveRight className="w-8 h-8 md:w-12 md:h-12 text-blue-500/30 mx-12" />
                        </div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}
