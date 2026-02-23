"use client";

import { ReactLenis } from 'lenis/react';
import ScrollyCanvas from "@/components/ScrollyCanvas";
import BentoAbout from "@/components/BentoAbout";
import TechMarquee from "@/components/TechMarquee";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

export default function Home() {
    return (
        <ReactLenis root options={{ lerp: 0.05, duration: 1.5, smoothWheel: true }}>
            <main className="min-h-screen bg-background relative">
                <ScrollyCanvas />
                <div className="relative z-20">
                    <BentoAbout />
                    <TechMarquee />
                    <Experience />
                    <Skills />
                    <Projects />
                    <Footer />
                </div>
                <Chatbot />
            </main>
        </ReactLenis>
    );
}
