
export default function StructuredData() {
  const siteUrl = process.env.SITE_URL;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: "Sujal Yadav",
        jobTitle: "Full Stack Developer",
        description:
          "Full Stack Developer specializing in React.js, Next.js and MERN stack development.",

        url: siteUrl,

        sameAs: [
          "https://github.com/29sujal",
          "https://www.linkedin.com/in/sujal-yadav-7547b4252",
          "https://leetcode.com/u/Sujal290",
          "https://www.hackerrank.com/profile/sujalyadav915"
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
        name: "Sujal Yadav Portfolio",
        url: siteUrl,
        description:
          "Personal developer portfolio showcasing projects, technical skills and web development capabilities.",
        inLanguage: "en",
        author: {
          "@type": "Person",
          name: "Sujal Yadav",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
