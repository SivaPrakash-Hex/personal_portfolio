"use client";

import { motion } from "framer-motion";
import {
    Server,
    Globe,
    Database,
    Cloud,
    Users,
    Code2,
    Terminal,
    Cpu,
    MonitorSmartphone,
    LayoutTemplate,
    DatabaseBackup,
    Network
} from "lucide-react";

// Helper type for icon props
type IconProps = { className?: string };

const skillCategories = [
    {
        title: "Backend Development",
        icon: (props: IconProps) => <Server {...props} />,
        skills: [
            { name: "Java", icon: <Code2 size={14} /> },
            { name: "C#", icon: <Terminal size={14} /> },
            { name: "Python", icon: <Code2 size={14} /> },
            { name: "REST APIs", icon: <Network size={14} /> },
            { name: "FastAPI", icon: <Server size={14} /> }
        ],
        level: "Intermediate",
        color: "from-emerald-500/20 to-emerald-500/0",
        borderHover: "hover:border-emerald-500/30",
        badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
    },
    {
        title: "Web Development",
        icon: (props: IconProps) => <Globe {...props} />,
        skills: [
            { name: "ReactJS", icon: <LayoutTemplate size={14} /> },
            { name: "Node.js", icon: <Server size={14} /> },
            { name: "Angular", icon: <MonitorSmartphone size={14} /> },
            { name: "HTML5", icon: <Code2 size={14} /> },
            { name: "CSS3", icon: <LayoutTemplate size={14} /> },
            { name: "JavaScript", icon: <Terminal size={14} /> }
        ],
        level: "Intermediate",
        color: "from-blue-500/20 to-blue-500/0",
        borderHover: "hover:border-blue-500/30",
        badgeColor: "text-blue-400 bg-blue-500/10 border-blue-500/20"
    },
    {
        title: "Database Architecture",
        icon: (props: IconProps) => <Database {...props} />,
        skills: [
            { name: "SQL Server", icon: <DatabaseBackup size={14} /> },
            { name: "MongoDB", icon: <Database size={14} /> },
            { name: "MongoDB Atlas", icon: <Cloud size={14} /> }
        ],
        level: "Proficient",
        color: "from-purple-500/20 to-purple-500/0",
        borderHover: "hover:border-purple-500/30",
        badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/20"
    },
    {
        title: "Cloud & DevOps",
        icon: (props: IconProps) => <Cloud {...props} />,
        skills: [
            { name: "Azure Functions", icon: <Cpu size={14} /> },
            { name: "Azure APIs", icon: <Network size={14} /> },
            { name: "Logging", icon: <Terminal size={14} /> },
            { name: "Error Handling", icon: <Terminal size={14} /> }
        ],
        level: "Intermediate",
        color: "from-cyan-500/20 to-cyan-500/0",
        borderHover: "hover:border-cyan-500/30",
        badgeColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20"
    },
    {
        title: "Soft Skills",
        icon: (props: IconProps) => <Users {...props} />,
        skills: [
            { name: "Communication", icon: <Users size={14} /> },
            { name: "Teamwork", icon: <Users size={14} /> },
            { name: "Leadership", icon: <Users size={14} /> },
            { name: "Adaptability", icon: <Users size={14} /> },
            { name: "Time Management", icon: <Users size={14} /> }
        ],
        level: "Proficient",
        color: "from-orange-500/20 to-orange-500/0",
        borderHover: "hover:border-orange-500/30",
        badgeColor: "text-orange-400 bg-orange-500/10 border-orange-500/20"
    },
];

export default function Skills() {
    return (
        <section className="relative z-20 bg-background text-foreground py-32 px-6 overflow-hidden">
            {/* Background ambient glow */}
            <div className="absolute top-1/2 right-0 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/3" />

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-20 text-center"
                >
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
                        Technical Arsenal
                    </h2>
                    <p className="text-white/50 text-xl max-w-2xl mx-auto">
                        Tools, technologies, and interpersonal skills I bring to the table.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                            className={`group relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-md overflow-hidden transition-all duration-500 ${category.borderHover}`}
                        >
                            {/* Dynamic Category Glow */}
                            <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />

                            <div className="flex justify-between items-start mb-8 relative z-10">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white group-hover:scale-110 transition-transform duration-500">
                                        <category.icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white tracking-tight leading-tight">
                                        {category.title}
                                    </h3>
                                </div>
                            </div>

                            <div className="mb-8 relative z-10">
                                <span className={`text-xs font-mono uppercase px-3 py-1.5 rounded-lg border ${category.badgeColor}`}>
                                    {category.level}
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-3 relative z-10">
                                {category.skills.map((skill, sIndex) => (
                                    <div
                                        key={sIndex}
                                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-black/40 text-white/90 rounded-xl border border-white/10 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 hover:border-white/30 hover:shadow-xl cursor-default group/skill"
                                    >
                                        <span className="text-white/40 group-hover/skill:text-white transition-colors duration-300">
                                            {skill.icon}
                                        </span>
                                        {skill.name}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
