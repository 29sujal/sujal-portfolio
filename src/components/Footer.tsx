"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowUp, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode, SiHackerrank } from "react-icons/si";

const footerLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
];

type FooterProps = {
    currentYear: number;
};

export default function Footer({ currentYear }: FooterProps) {

    return (
        <footer className="footer">

            <div className="footer-container">

                {/* TOP SECTION */}

                <motion.div
                    className="footer-top"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >

                    <div className="footer-brand">
                        <a href="#home" className="footer-logo">
                            SUJAL<span>.</span>
                        </a>

                        <p>
                            Building thoughtful digital experiences
                            with clean code, creative ideas and modern
                            web technologies.
                        </p>
                    </div>

                    <div className="footer-navigation">
                        <span className="footer-label">
                            EXPLORE
                        </span>

                        <div className="footer-links">
                            {footerLinks.map((link) => (
                                <a key={link.name} href={link.href}>
                                    {link.name}
                                    <ArrowUpRight
                                        size={13}
                                        aria-hidden="true"
                                    />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="footer-connect">
                        <span className="footer-label">
                            LET&apos;S CONNECT
                        </span>

                        <a
                            href="https://github.com/29sujal"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaGithub size={17} aria-hidden="true" />
                            GitHub
                            <ArrowUpRight size={13} aria-hidden="true" />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/sujal-yadav-7547b4252"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <FaLinkedin size={17} aria-hidden="true" />
                            LinkedIn
                            <ArrowUpRight size={13} aria-hidden="true" />
                        </a>

                        <a
                            href="https://mail.google.com/mail/?view=cm&fs=1&to=sujalyadav328@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Mail size={17} aria-hidden="true" />
                            Email Me
                            <ArrowUpRight size={13} aria-hidden="true" />
                        </a>

                        <a
                            href="https://leetcode.com/u/Sujal290"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <SiLeetcode size={17} aria-hidden="true" />
                            LeetCode
                            <ArrowUpRight size={13} aria-hidden="true" />
                        </a>

                        <a
                            href="https://www.hackerrank.com/profile/sujalyadav915"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <SiHackerrank size={17} aria-hidden="true" />
                            HackerRank
                            <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                    </div>

                </motion.div>

                {/* BOTTOM SECTION */}

                <div className="footer-bottom">

                    <p>
                        © {currentYear} Sujal Yadav.
                        All rights reserved.
                    </p>

                    <p className="footer-credit">
                        Designed & Built by
                        <span> Sujal Yadav</span>
                        <span className="footer-heart">.</span>
                    </p>

                    <a href="#home" className="footer-back-top">
                        BACK TO TOP
                        <span>
                            <ArrowUp size={15} aria-hidden="true" />
                        </span>
                    </a>

                </div>

            </div>

        </footer>
    );
}