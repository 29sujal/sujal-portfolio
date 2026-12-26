
"use client";

import { motion } from "framer-motion";
import {
    Code2,
    Server,
    Database,
    Wrench,
    Layers,
    Globe,
} from "lucide-react";

import "./Skills.css";

const skillCategories = [
    {
        number: "01",
        title: "Frontend Development",
        description:
            "Building responsive, interactive and accessible user interfaces.",
        icon: Code2,
        skills: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "TypeScript",
            "React.js",
            "Next.js",
            "Tailwind CSS",
            "Framer Motion",
        ],
    },
    {
        number: "02",
        title: "Backend Development",
        description:
            "Developing server-side applications and REST APIs.",
        icon: Server,
        skills: [
            "Node.js",
            "Express.js",
            "PHP",
            "CodeIgniter 4",
            "REST APIs",
        ],
    },
    {
        number: "03",
        title: "Databases & Caching",
        description:
            "Managing application data and working with database and caching technologies.",
        icon: Database,
        skills: [
            "MongoDB",
            "MySQL",
            "Mongoose",
            "Redis",
        ],
    },
    {
        number: "04",
        title: "Tools & Platforms",
        description:
            "Development tools, version control and deployment workflows.",
        icon: Wrench,
        skills: [
            "Git",
            "GitHub",
            "Postman",
            "VS Code",
            "GitHub Actions",
            "Render",
            "Vercel",
        ],
    },
    {
        number: "05",
        title: "Libraries & Integrations",
        description:
            "Integrating libraries and third-party services into web applications.",
        icon: Layers,
        skills: [
            "Redux Toolkit",
            "Socket.io",
            "JWT",
            "Razorpay",
            "Cloudinary",
            "Gemini API",
            "Resend",
            "Cloudflare Turnstile",
        ],
    },
    {
        number: "06",
        title: "Web Fundamentals",
        description:
            "Applying modern web development, security and performance practices.",
        icon: Globe,
        skills: [
            "Responsive Design",
            "Authentication",
            "RBAC",
            "CRUD Operations",
            "API Integration",
            "Rate Limiting",
            "Input Validation",
            "Technical SEO",
        ],
    },
];

export default function Skills() {
    return (
        <section className="skills-section" id="skills">
            <div className="skills-container">

                {/* SECTION HEADER */}

                <motion.div
                    className="skills-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div>
                        <span className="skills-eyebrow">
                            04 / MY EXPERTISE
                        </span>

                        <h2 className="skills-title">
                            Tools I
                            <span> Work With.</span>
                        </h2>
                    </div>

                    <p className="skills-intro">
                        Technologies and tools I use to design,
                        develop and build modern web applications.
                        Always learning, always improving.
                    </p>
                </motion.div>

                {/* SKILL CARDS */}

                <div className="skills-grid">
                    {skillCategories.map((category, index) => {
                        const Icon = category.icon;

                        return (
                            <motion.article
                                className="skill-card"
                                key={category.number}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{
                                    once: true,
                                    amount: 0.15,
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.1,
                                }}
                            >
                                <div className="skill-card-top">
                                    <div className="skill-icon">
                                        <Icon size={23} strokeWidth={1.7} />
                                    </div>

                                    <span className="skill-number">
                                        {category.number}
                                    </span>
                                </div>

                                <h3 className="skill-card-title">
                                    {category.title}
                                </h3>

                                <p className="skill-card-description">
                                    {category.description}
                                </p>

                                <div className="skill-tags">
                                    {category.skills.map((skill) => (
                                        <span key={skill}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.article>
                        );
                    })}
                </div>

                {/* BOTTOM NOTE */}

                <motion.div
                    className="skills-bottom"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span>
                        ALWAYS LEARNING. ALWAYS BUILDING.
                    </span>

                    <span className="skills-status">
                        <span className="skills-status-dot" />
                        Open to learning new technologies
                    </span>
                </motion.div>

            </div>
        </section>
    );
}
