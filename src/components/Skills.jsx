import React from "react";

// const skills = {
//   Frontend: ["React", "Next.js", "Fluent UI", "Tailwind", "Redux"],
//   Backend: ["Node.js", "Express", "Spring Boot", "GraphQL", "Microservices"],
//   Cloud: ["Azure PaaS", "AWS Lambda", "Docker", "Kubernetes"],
//   Tools: ["GitHub Actions", "SonarQube", "Postman", "Jira", "Figma"]
// };

const skills = {
  "Languages & Markup": ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3/SCSS", "JSON"],
  "Frontend Development": [
    "React.js",
    "Next.js",
    "Redux",
    "Redux Toolkit",
    "React Query",
    "Material UI",
    "Tailwind CSS",
    "Bootstrap",
    "Ant Design",
  ],
  "Backend Development & APIs": ["Node.js", "Express.js", "REST APIs", "GraphQL", "Firebase", "MySQL"],
  "Cloud & Deployment": ["AWS (EC2, S3)", "DigitalOcean", "Vercel", "Netlify"],
  "DevOps & Tools": [
    "Git",
    "GitHub",
    "GitLab",
    "Azure DevOps",
    "CI/CD pipelines",
    "Postman",
    "Jira",
    "Trello",
    "Figma",
  ],
  "Architecture & Practices": [
    "Micro-Frontend Architecture",
    "Agile/Scrum",
    "Secure Coding Practices",
    "Performance Optimization",
  ],
  "Additional Knowledge": [
    "AI Integration Basics",
    "Web Security Principles (OWASP)",
    "Cross-Browser & Mobile Optimization",
  ],
  "Soft Skills": ["Problem-Solving & Analytical Thinking", "Communication", "Collaboration", "Mentorship"],
};

const Skills = () => (
  <section id="skills" className="py-20 px-8 md:px-24 border-t border-gray-800">
    <h2 className="text-2xl text-primary mb-6"># Technical Stack</h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {Object.entries(skills).map(([category, items]) => (
        <div
          key={category}
          className="bg-[#161B22] p-6 rounded-xl border border-gray-800 hover:border-primary transition"
        >
          <h3 className="text-lg font-semibold mb-3 text-white">{category}</h3>
          <ul className="space-y-1 text-gray-400 text-sm">
            {items.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
