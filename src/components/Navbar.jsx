import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-[#0B0F14]/90 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-800">
      <h1 className="text-xl text-primary font-bold">&lt;RutulTejani.dev /&gt;</h1>
      <div className="hidden md:flex space-x-6 text-sm">
        {["About", "Skills", "Experience", "Projects", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="hover:text-primary transition-colors"
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
