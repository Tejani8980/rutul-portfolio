// import React from "react";

// const Contact = () => (
//   <section id="contact" className="py-20 px-8 md:px-24 border-t border-gray-800 text-center">
//     <h2 className="text-2xl text-primary mb-6"># Contact</h2>
//     <p className="text-gray-400 mb-8">
//       Want to collaborate or discuss an opportunity? <br />
//       Let’s build something meaningful together.
//     </p>
//     <a
//       href="mailto:Rutul.cnd@gmail.com"
//       className="px-8 py-3 bg-primary text-white rounded-md hover:bg-blue-600 transition"
//     >
//       Send an Email
//     </a>
//   </section>
// );

// export default Contact;

import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("https://script.google.com/macros/s/AKfycbyQXzBZlwloDoAa7MQWnipVR1OEgWwX-Pp8OXlWMcvNuI1O4UxaDrjMdBaIwcjIbSsnJg/exec", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.status === "success") {
        setStatus("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("Failed to send message.");
      }
    } catch (err) {
      console.error(err);
      setStatus("Error sending message.");
    }
  };

  return (
    <section id="contact" className="py-20 px-8 md:px-24 border-t border-gray-800">
      <h2 className="text-2xl text-primary mb-8"># Contact Me</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          value={formData.name}
          onChange={handleChange}
          className="w-full p-3 rounded bg-[#161B22] border border-gray-700 text-white"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full p-3 rounded bg-[#161B22] border border-gray-700 text-white"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          required
          value={formData.message}
          onChange={handleChange}
          className="w-full p-3 rounded bg-[#161B22] border border-gray-700 text-white h-32"
        ></textarea>
        <button
          type="submit"
          className="px-8 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
  >
          Send
        </button>
      </form>
      {status && <p className="mt-4 text-gray-400">{status}</p>}
    </section>
  );
};

export default Contact;
