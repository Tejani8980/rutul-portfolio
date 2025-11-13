import React from "react";


const experiences = [
  {
    company: "Capital Numbers",
    role: "Software Engineer",
    time: "Jul 2023 – Mar 2024",
    desc: [
      "Developed responsive and accessible UI components using React.js, TypeScript, and SCSS, translating complex Figma designs into maintainable solutions.",
      "Implemented micro-frontend architecture, enabling independent feature releases across multiple teams.",
      "Integrated RESTful APIs and GraphQL endpoints, ensuring smooth communication between frontend and backend.",
      "Managed application state with Redux Toolkit and React Query, optimizing data caching and reducing redundant requests.",
      "Automated CI/CD pipelines with Azure DevOps and Docker, streamlining deployment and rollback processes.",
      "Applied OWASP security practices and secure coding guidelines across frontend modules.",
      "Conducted code reviews and pair programming, raising code quality and developer productivity.",
      "Mentored and trained 10+ junior developers on React, TypeScript, and testing best practices.",
      "Coordinated with cross-functional teams (QA, design, DevOps) under Agile methodology, ensuring sprint success.",
      "Collaborated on cloud-native backend services in Node.js and PostgreSQL for scalable data handling.",
      "Delivered 8+ enterprise-grade applications in domains like security, fintech, and SaaS.",
      "Documented system architecture and created knowledge-sharing sessions for internal teams.",
    ],
  },
  {
    company: "IGeek",
    role: "Software Engineer",
    time: "Feb 2020 – Jul 2023",
    desc: [
      "Developed cross-platform applications using React.js, Next.js, Redux Toolkit, and React Query.",
      "Designed mobile-first, responsive interfaces for e-commerce and real estate platforms.",
      "Built Node.js + MongoDB backend services, deployed across AWS EC2 and DigitalOcean.",
      "Optimized applications with SSR, lazy loading, and code splitting, improving UX and performance.",
      "Applied OWASP security standards to protect sensitive user and payment data.",
      "Managed Agile sprint planning, task assignments, and stakeholder demos.",
      "Mentored 20+ junior developers, improving onboarding and overall team efficiency.",
      "Collaborated with UI/UX teams to implement pixel-perfect, accessible designs.",
      "Delivered 12+ production-ready applications across multiple business domains.",
      "Coordinated deployments via AWS, Netlify, Vercel, and IIS, ensuring smooth rollouts.",
      "Introduced component-driven architecture, standardizing frontend development patterns.",
      "Conducted training workshops for internal dev teams on React, TypeScript, and modern JS practices.",
    ],
  },
  {
    company: "Freelance (Remote)",
    role: "Frontend Developer",
    time: "Sep 2019 – Feb 2020",
    desc: [
      "Designed and built modular UI components with Next.js, React, TypeScript, and Material UI.",
      "Integrated OpenAI API and performed fine-tuning of GPT models for AI-driven assistants and chatbots.",
      "Developed serverless APIs with AWS Lambda + API Gateway and deployed apps on AWS S3/EC2.",
      "Implemented DynamoDB as a high-availability, low-latency storage solution.",
      "Built real-time dashboards with role-based authentication and analytics visualizations.",
      "Integrated Stripe/PayPal payments for secure, PCI-compliant financial transactions.",
      "Conducted API integrations with 3rd-party services, ensuring seamless client workflows.",
      "Applied frontend security best practices (CSP, HTTPS, secure cookies) in all implementations.",
      "Collaborated with global clients to transform business requirements into technical deliverables.",
      "Delivered 5+ fully functional projects across industries like e-commerce, SaaS, and EdTech.",
      "Deployed and monitored solutions using GitHub Actions and CloudWatch.",
      "Provided post-deployment support and documentation, ensuring zero downtime handovers.",
    ],
  },
];


const Experience = () => (
  <section id="experience" className="py-20 px-8 md:px-24 border-t border-gray-800">
    <h2 className="text-2xl text-primary mb-6"># Experience</h2>
    <div className="space-y-10">
      {experiences.map((exp) => (
        <div key={exp.company}>
          <h3 className="text-xl font-semibold text-white">
            {exp.role} @ {exp.company}
          </h3>
          <p className="text-sm text-gray-500 mb-3">{exp.time}</p>
          <ul className="list-disc ml-6 space-y-1 text-gray-400 text-sm">
            {exp.desc.map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Experience;
