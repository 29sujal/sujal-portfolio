
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const stats = [
    { value: "8.28 CGPA", label: "Academic CGPA" },
    { value: "2026", label: "Computer Science Graduate" },
    { value: "Full Stack", label: "Development Focus" },
];

export default function About() {
    return (
        <section className="about-section" id="about">
            <div className="about-container">

                <motion.div
                    className="about-visual"
                    initial={{ opacity: 0, x: -45 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="about-photo-frame">
                        <Image
                            src="/images/profile.png"
                            alt="Sujal Yadav - Web Developer"
                            fill
                            priority={false}
                            sizes="(max-width: 900px) 80vw, 40vw"
                            className="about-photo"
                        />

                        <div className="about-photo-overlay" />

                        <div className="about-photo-caption">
                            <span>SUJAL YADAV</span>
                            <span>WEB DEVELOPER</span>
                        </div>
                    </div>

                    <div className="about-photo-decoration" />
                </motion.div>

                <motion.div
                    className="about-content"
                    initial={{ opacity: 0, x: 45 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                >
                    <span className="about-eyebrow">
                        02 / ABOUT ME
                    </span>

                    <h2 className="about-title">
                        More than just code.
                        <span> I build experiences.</span>
                    </h2>

                    <p className="about-description">
                        I&apos;m Sujal Yadav, a Computer Science graduate
                        passionate about building modern and meaningful
                        digital experiences.
                    </p>

                    <p className="about-description">
                        My development journey revolves around React,
                        Next.js and the MERN stack. I enjoy transforming
                        ideas into functional web applications, exploring
                        new technologies and solving real-world problems
                        through code.
                    </p>

                    <p className="about-description">
                        I&apos;m continuously learning, improving my
                        development skills and looking forward to
                        contributing to exciting projects.
                    </p>

                    <a href="#projects" className="about-link">
                        EXPLORE MY WORK
                        <ArrowUpRight size={17} />
                    </a>

                    <div className="about-stats">
                        {stats.map((stat) => (
                            <div className="about-stat" key={stat.label}>
                                <span className="about-stat-number">
                                    {stat.value}
                                </span>
                                <span className="about-stat-label">
                                    {stat.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
