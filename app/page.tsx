"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "AI-Based Fraud Detection",
    description:
      "Machine Learning powered fraud detection system using Logistic Regression, SVM and XGBoost with Streamlit dashboard integration.",
    tech: ["Python", "Scikit-learn", "XGBoost", "Streamlit"],
    github: "https://github.com/Rosh0011",
  },
  {
    title: "Stock Market Dashboard",
    description:
      "Interactive stock visualization dashboard with technical indicators, real-time insights and dynamic data visualization.",
    tech: ["Python", "Plotly", "Pandas", "APIs"],
    github: "https://github.com/Rosh0011",
  },
  {
    title: "ChatBOT Project",
    description:
      "Intelligent chatbot integrating NLP concepts with conversational response handling and user interaction flow.",
    tech: ["Python", "NLP", "APIs"],
    github: "https://github.com/Rosh0011",
  },
];

export default function Page() {
  return (
    <div className="bg-black text-white min-h-screen">

      {/* HERO */}
      <section className="relative h-screen flex flex-col justify-center px-10 bg-gradient-to-b from-black via-gray-900 to-black">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-bold text-red-600"
        >
          Roshni Tarafdar
        </motion.h1>

        <p className="mt-6 text-xl md:text-2xl text-gray-300">
          IT Engineering Student | Aspiring Data Scientist | AI & Data Enthusiast
        </p>

        <p className="mt-4 max-w-2xl text-gray-400">
          Passionate about building intelligent systems using data, machine learning and analytical thinking. Seeking internship opportunities in Data Science, AI and Software Development.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="https://www.linkedin.com/in/roshni-tarafdar-028048295"
            target="_blank"
            className="bg-red-600 px-6 py-3 rounded-lg hover:bg-red-700 transition"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/Rosh0011"
            target="_blank"
            className="bg-gray-800 px-6 py-3 rounded-lg hover:bg-gray-700 transition"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-10 py-20 bg-gray-950">
        <h2 className="text-4xl font-semibold mb-10 text-red-500">About Me</h2>
        <p className="max-w-4xl text-gray-400 leading-relaxed">
          I am a 3rd year Information Technology student with strong interest in Data Science, Machine Learning and Data Engineering. I enjoy solving real-world problems using analytical approaches and building scalable technical solutions. Beyond academics, I actively contribute to technical communities and leadership initiatives.
        </p>
      </section>

      {/* PROJECTS */}
      <section className="px-10 py-20">
        <h2 className="text-4xl font-semibold mb-12 text-red-500">Trending Projects</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-gray-900 p-6 rounded-2xl shadow-lg"
            >
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="mt-4 text-gray-400 text-sm">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span key={i} className="bg-gray-800 px-3 py-1 text-xs rounded-full">
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                className="inline-block mt-4 text-red-500 hover:underline text-sm"
              >
                View Code →
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="px-10 py-20 bg-gray-950">
        <h2 className="text-4xl font-semibold mb-10 text-red-500">Technical Skills</h2>

        <div className="grid md:grid-cols-3 gap-10 text-gray-400">
          <div>
            <h3 className="text-white font-semibold mb-4">Programming</h3>
            <ul className="space-y-2">
              <li>Python</li>
              <li>Java</li>
              <li>SQL</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">ML & Data</h3>
            <ul className="space-y-2">
              <li>Scikit-learn</li>
              <li>XGBoost</li>
              <li>Pandas</li>
              <li>NumPy</li>
              <li>Plotly</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Tools</h3>
            <ul className="space-y-2">
              <li>Git</li>
              <li>GitHub</li>
              <li>VS Code</li>
            </ul>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="px-10 py-20">
        <h2 className="text-4xl font-semibold mb-10 text-red-500">Leadership & Impact</h2>

        <div className="bg-gray-900 p-8 rounded-2xl">
          <h3 className="text-2xl font-bold">Vice President - BIT Club</h3>
          <p className="mt-4 text-gray-400 leading-relaxed">
            Leading technical and non-technical initiatives, organizing workshops, competitions and collaborative learning events. Managing coordination between students and faculty while fostering innovation, teamwork and technical growth.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 text-gray-500 border-t border-gray-800">
        © {new Date().getFullYear()} Roshni Tarafdar | Premium Portfolio
      </footer>
    </div>
  );
}
