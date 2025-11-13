import React from "react";

const About = () => {
  return (
    <section id="about" className="py-20 px-8 md:px-24 border-t border-gray-800">
      <h2 className="text-2xl text-primary mb-6"># About Me</h2>
      <p className="text-gray-400 leading-relaxed max-w-3xl">
        I'm a software developer passionate about crafting clean, scalable, and meaningful applications. 
        Over the past 5 years, I’ve engineered enterprise SPAs, built cloud-native microservices, and 
        integrated AI workflows using Python and OpenAI APIs.  
        <br /><br />
        I love working across the full stack — from designing smooth React interfaces to 
        optimizing Node.js APIs and deploying secure solutions on Azure.
      </p>
    </section>
  );
};

export default About;
