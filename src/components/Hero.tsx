"use client";

import { motion } from "framer-motion";

import {
    ArrowDown,
    ArrowUpRight,
    Download,
} from "lucide-react";

import {
    FaGithub,
    FaLinkedin,
} from "react-icons/fa";

export default function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-grid-bg" />

            <div className="hero-container">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="availability">
                        <span className="availability-dot" />
                        AVAILABLE FOR OPPORTUNITIES
                    </div>

                    <motion.p
                        className="hero-greeting"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        HELLO, I&apos;M SUJAL YADAV
                    </motion.p>

                    <motion.h1
                        className="hero-title"
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.8,
                            delay: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        Building Modern
                        <br />
                        <span>Full Stack</span>
                        <br />
                        Web Experiences
                        <span className="hero-period">.</span>
                    </motion.h1>

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.55 }}
                    >
                        I&apos;m a Full Stack Web Developer specializing in
                        React, Next.js and the MERN stack, building modern,
                        responsive and user-friendly web applications.
                    </motion.p>

                    <motion.div
                        className="hero-actions"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.75 }}
                    >
                        <a href="#projects" className="btn-primary">
                            Explore My Work
                            <ArrowUpRight size={18} />
                        </a>

                        <a
                            href="/resume/Sujal_Yadav_Resume.pdf"
                            download="Sujal_Yadav_Resume.pdf"
                            className="btn-secondary"
                        >
                            Download Resume
                            <Download size={17} />
                        </a>
                    </motion.div>

                    <div className="hero-socials">
                        <span>FIND ME ON</span>

                        <a
                            href="https://github.com/29sujal"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                        >
                            <FaGithub size={19} />
                        </a>

                        <a
                            href="https://www.linkedin.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin size={19} />
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                >
                    <div className="visual-orbit orbit-one" />
                    <div className="visual-orbit orbit-two" />

                    <div className="visual-center">
                        <span>DEVELOPER</span>
                        <strong>SY.</strong>
                        <span>CREATIVE MIND</span>
                    </div>

                    <div className="floating-card card-top">
                        <span>01 / DESIGN</span>
                        <strong>Creative UI</strong>
                    </div>

                    <div className="floating-card card-bottom">
                        <span>02 / DEVELOPMENT</span>
                        <strong>Full Stack Web</strong>
                    </div>
                </motion.div>
            </div>

            <a href="#about" className="scroll-indicator">
                <ArrowDown size={16} />
                SCROLL TO EXPLORE
            </a>

            <div className="hero-index">PORTFOLIO — 2026</div>
        </section>
    );
}
