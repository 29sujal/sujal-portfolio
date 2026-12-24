
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    ExternalLink,
} from "lucide-react";

import {
    FaGithub,
} from "react-icons/fa";

const projects = [
    {
        number: "01",
        name: "DevHire",
        category: "FULL STACK JOB PORTAL",
        description:
            "A full-stack recruitment platform connecting job seekers and companies. Features AI-powered career tools, job applications, real-time notifications and secure premium payments.",
        image: "/images/devhire.png",
        technologies: [
            "Next.js",
            "Node.js",
            "MongoDB",
            "Redux Toolkit",
            "Socket.io",
            "Razorpay",
            "Gemini AI",
        ],
        live: "https://devhire-0fo2.onrender.com/",
        github: "https://github.com/29sujal/Devhire",
        featured: true,
    },
    {
        number: "02",
        name: "Task Manager",
        category: "PRODUCTIVITY WEB APPLICATION",
        description:
            "A task management application with user authentication, personalized task organization, CRUD operations, search, filtering, pagination and dashboard statistics.",
        image: "/images/task-manager.png",
        technologies: [
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "JWT",
            "Tailwind CSS",
        ],
        live: "https://task-manager-weld-ten-31.vercel.app",
        github: "https://github.com/29sujal/task-manager",
        featured: false,
    },
];

export default function Projects() {
    return (
        <section className="projects-section" id="projects">

            <div className="projects-container">

                {/* SECTION HEADER */}

                <motion.div
                    className="projects-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <div className="projects-heading-left">
                        <span className="projects-eyebrow">
                            03 / SELECTED WORK
                        </span>

                        <h2 className="projects-title">
                            Things I&apos;ve
                            <span> Built.</span>
                        </h2>
                    </div>

                    <p className="projects-intro">
                        A collection of projects where I turn ideas
                        into functional, user-focused web applications
                        using modern technologies.
                    </p>
                </motion.div>

                {/* PROJECT CARDS */}

                <div className="projects-grid">

                    {projects.map((project, index) => (
                        <motion.article
                            className={`project-card ${
                                project.featured
                                    ? "project-featured"
                                    : ""
                            }`}
                            key={project.number}
                            initial={{ opacity: 0, y: 45 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{
                                once: true,
                                amount: 0.15,
                            }}
                            transition={{
                                duration: 0.7,
                                delay: index * 0.15,
                            }}
                        >

                            {/* PROJECT IMAGE */}

                            <div className="project-image-wrapper">

                                <Image
                                    src={project.image}
                                    alt={`${project.name} project preview`}
                                    fill
                                    sizes="(max-width: 900px) 90vw, 60vw"
                                    className="project-image"
                                />

                                <div className="project-image-overlay" />

                                <span className="project-number">
                                    {project.number}
                                </span>

                                <a
                                    href={project.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-preview-link"
                                    aria-label={`Open ${project.name} live demo`}
                                >
                                    <ExternalLink size={20} />
                                </a>

                            </div>

                            {/* PROJECT INFORMATION */}

                            <div className="project-content">

                                <span className="project-category">
                                    {project.category}
                                </span>

                                <h3 className="project-name">
                                    {project.name}
                                    <span>.</span>
                                </h3>

                                <p className="project-description">
                                    {project.description}
                                </p>

                                {/* TECHNOLOGIES */}

                                <div className="project-technologies">
                                    {project.technologies.map((tech) => (
                                        <span key={tech}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* PROJECT LINKS */}

                                <div className="project-actions">

                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-live-btn"
                                    >
                                        Live Demo
                                        <ArrowUpRight size={17} />
                                    </a>

                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-github-btn"
                                        aria-label={`${project.name} GitHub repository`}
                                    >
                                        <FaGithub size={19} />
                                        GitHub
                                    </a>

                                </div>

                            </div>

                        </motion.article>
                    ))}

                </div>

                {/* BOTTOM NOTE */}

                <motion.div
                    className="projects-bottom"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span>MORE IDEAS. MORE CODE. MORE TO BUILD.</span>
                    <a href="#contact">
                        Have a project in mind?
                        <ArrowUpRight size={16} />
                    </a>
                </motion.div>

            </div>

        </section>
    );
}
