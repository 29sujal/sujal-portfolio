
import { siteConfig } from "@/lib/site";

export default function StructuredData() {
    const siteUrl = `${siteConfig.url}/`;

    const structuredData = {
        "@context": "https://schema.org",

        "@graph": [
            {
                "@type": "Person",
                "@id": `${siteUrl}#person`,

                name: siteConfig.name,
                jobTitle: "Full Stack Developer",

                description:
                    "Full Stack Developer specializing in React.js, Next.js and MERN stack development.",

                url: siteUrl,

                image: `${siteUrl}images/profile.png`,

                sameAs: [
                    "https://github.com/29sujal",
                    "https://www.linkedin.com/in/sujal-yadav-7547b4252",
                    "https://leetcode.com/u/Sujal290",
                    "https://www.hackerrank.com/profile/sujalyadav915",
                ],

                knowsAbout: [
                    "JavaScript",
                    "TypeScript",
                    "React.js",
                    "Next.js",
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "REST APIs",
                    "Full Stack Development",
                    "Frontend Development",
                ],
            },

            {
                "@type": "WebSite",
                "@id": `${siteUrl}#website`,

                name: "Sujal Yadav Portfolio",
                url: siteUrl,

                description:
                    "Personal developer portfolio showcasing projects, technical skills and web development capabilities.",

                inLanguage: "en",

                author: {
                    "@id": `${siteUrl}#person`,
                },

                publisher: {
                    "@id": `${siteUrl}#person`,
                },
            },
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(structuredData).replace(
                    /</g,
                    "\\u003c"
                ),
            }}
        />
    );
}
