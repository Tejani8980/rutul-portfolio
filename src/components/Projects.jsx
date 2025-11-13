import React from "react";

const projects = [
  {
    name: "Netra360",
    desc: "Real-time monitoring platform integrating IoT sensors and rule-based automation.",
    tech: "React, Node.js, Azure",
  },
  {
    name: "MN Xaviga",
    desc: "AI-powered personal development tool using GPT APIs for contextual recommendations.",
    tech: "React, Python, OpenAI, Firebase",
  },
  {
    name: "Finovative",
    desc: "FinTech SPA with secure fund transfers and portfolio management.",
    tech: "Angular, Spring Boot, SQL Server",
  },
];

const Projects = () => (
  <section id="projects" className="py-20 px-8 md:px-24 border-t border-gray-800 bg-[#0B0F14]">
    <h2 className="text-2xl text-primary mb-6"># Featured Projects</h2>
    <div className="grid md:grid-cols-3 gap-6">
      {projects.map((proj) => (
        <div
          key={proj.name}
          className="p-6 bg-[#161B22] border border-gray-800 rounded-xl hover:-translate-y-1 hover:border-primary transition"
        >
          <h3 className="text-lg font-semibold text-white mb-2">{proj.name}</h3>
          <p className="text-sm text-gray-400 mb-2">{proj.desc}</p>
          <p className="text-xs text-gray-500">Tech: {proj.tech}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
