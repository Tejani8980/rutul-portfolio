import React from "react";

const education = [
  {
    degree: "Post Graduation | Full Stack Software Developer",
    school: "Lambton College",
  },
  {
    degree: "Bachelor of Engineering | Computer Engineering",
    school: "Gujarat Technological University",
  },
];

const certifications = [
  "AWS Certified Developer – Associate | Amazon Web Services",
  "React JS – Advanced Concepts | Udemy",
  "Introduction to OpenAI and AI Integration | Coursera",
];

const Education = () => (
  <section id="education" className="py-20 px-8 md:px-24 border-t border-gray-800">
    <h2 className="text-2xl text-primary mb-8"># Education & Certifications</h2>

    {/* Education */}
    <div className="mb-12">
      <h3 className="text-xl font-semibold text-white mb-4">Education</h3>
      <ul className="list-disc ml-6 space-y-2 text-gray-400 text-sm">
        {education.map((edu, i) => (
          <li key={i}>
            <span className="font-semibold text-white">{edu.degree}</span> — {edu.school}
          </li>
        ))}
      </ul>
    </div>

    {/* Certifications */}
    <div>
      <h3 className="text-xl font-semibold text-white mb-4">Certifications</h3>
      <ul className="list-disc ml-6 space-y-2 text-gray-400 text-sm">
        {certifications.map((cert, i) => (
          <li key={i}>{cert}</li>
        ))}
      </ul>
    </div>
  </section>
);

export default Education;
