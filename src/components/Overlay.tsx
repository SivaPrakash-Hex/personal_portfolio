"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    // Section 1: 0% scroll (Center)
    const opacity1 = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.15], [0, -100]);

    // Section 2: 30% scroll (Left aligned)
    const opacity2 = useTransform(scrollYProgress, [0.15, 0.3, 0.45], [0, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.15, 0.3, 0.45], [100, 0, -100]);

    // Section 3: 60% scroll (Right aligned)
    const opacity3 = useTransform(scrollYProgress, [0.45, 0.6, 0.75], [0, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.45, 0.6, 0.75], [100, 0, -100]);

    return (
        <div className="absolute inset-0 z-10 pointer-events-none w-full h-full flex flex-col justify-center max-w-7xl mx-auto px-6">
            <motion.div
                style={{ opacity: opacity1, y: y1 }}
                className="absolute inset-0 flex items-center justify-center font-bold text-5xl md:text-7xl tracking-tighter"
            >
                <span className="text-white drop-shadow-2xl text-center">
                    Siva Prakash G <br />
                    <span className="text-white/60 font-light text-3xl md:text-5xl mt-2 block">Software Engineer</span>
                </span>
            </motion.div>

            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute top-1/2 -translate-y-1/2 left-6 md:left-24 font-bold text-4xl md:text-6xl tracking-tight max-w-lg"
            >
                <span className="text-white drop-shadow-lg leading-tight block">
                    Building end-to-end applications.
                </span>
            </motion.div>

            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute top-1/2 -translate-y-1/2 right-6 md:right-24 font-bold text-4xl md:text-6xl tracking-tight max-w-lg text-right"
            >
                <span className="text-white drop-shadow-lg leading-tight block">
                    Scalable backends. Beautiful frontends.
                </span>
            </motion.div>
        </div>
    );
}
