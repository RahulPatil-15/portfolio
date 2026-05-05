import { motion } from "framer-motion";

const fade = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function App() {
  return (
    <div className="bg-[#0b0b13] text-white min-h-screen font-sans">

      {/* NAVBAR */}
      <div className="fixed w-full top-0 bg-black/40 backdrop-blur-md border-b border-white/10 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
          <h1 className="font-semibold">Rahul Patil</h1>
          <div className="flex gap-6 text-gray-400 text-sm">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 pt-32 pb-20">
        <motion.div initial="hidden" animate="show" variants={fade}>
          <p className="text-green-400 mb-3">● Open to opportunities</p>

          <h1 className="text-6xl font-bold mb-3">
            Rahul <span className="text-indigo-400 italic">Patil</span>
          </h1>

          <p className="text-gray-400 mb-6">
            Full Stack Developer · ML Enthusiast
          </p>

          <p className="text-gray-300 max-w-xl mb-8">
            Computer Science graduate experienced in full-stack systems and machine learning.
            Focused on building scalable applications and clean backend architecture.
          </p>

          <div className="flex gap-4">
            <a href="mailto:rahulrpatil1502@gmail.com" className="bg-indigo-500 px-5 py-2 rounded-lg">
              Contact
            </a>
            <a href="https://github.com/RahulPatil-15" target="_blank" className="border border-gray-700 px-5 py-2 rounded-lg">
              GitHub
            </a>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-indigo-400 text-sm mb-6 tracking-widest">ABOUT</h2>

        <motion.p variants={fade} initial="hidden" whileInView="show" className="text-gray-300 leading-relaxed max-w-3xl">
          Computer Science & Engineering graduate from KLE Technological University.
          Experience building real-time systems and scalable backend APIs during internship at Pravinya Infotech.
          Strong understanding of system design, data flow, and clean code practices.
        </motion.p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-indigo-400 text-sm mb-8 tracking-widest">PROJECTS</h2>

        <div className="grid md:grid-cols-2 gap-8">

          <motion.div whileHover={{ scale: 1.05 }} className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <h3 className="text-xl mb-2">Real-Time Messaging Platform</h3>
            <p className="text-gray-400 text-sm mb-4">
              Full-stack chat app using Socket.IO for real-time communication and MongoDB for persistence.
            </p>
            <div className="text-xs text-gray-500">React · Node · MongoDB · JWT</div>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} className="bg-white/5 border border-white/10 p-6 rounded-2xl">
            <h3 className="text-xl mb-2">Image Denoising CNN</h3>
            <p className="text-gray-400 text-sm mb-4">
              Deep learning autoencoder model published in IEEE for image restoration.
            </p>
            <div className="text-xs text-gray-500">Python · PyTorch</div>
          </motion.div>

        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-indigo-400 text-sm mb-6 tracking-widest">EXPERIENCE</h2>

        <motion.div variants={fade} initial="hidden" whileInView="show">
          <h3 className="text-lg">Full Stack Developer Intern</h3>
          <p className="text-gray-400 text-sm mb-2">Pravinya Infotech · Jan 2024 – May 2024</p>
          <ul className="text-gray-300 text-sm space-y-2">
            <li>• Built LMS modules using React, Node.js, MongoDB</li>
            <li>• Developed secure APIs with JWT & RBAC</li>
            <li>• Integrated full system data flow</li>
            <li>• Improved performance via query optimization</li>
          </ul>
        </motion.div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-indigo-400 text-sm mb-6 tracking-widest">SKILLS</h2>

        <div className="flex flex-wrap gap-3">
          {[
            "React","Node.js","Express","MongoDB",
            "Tailwind","TypeScript","Python","JWT","MySQL"
          ].map((s) => (
            <span key={s} className="bg-white/10 px-4 py-2 rounded-lg text-sm">
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-indigo-400 text-sm mb-6 tracking-widest">CONTACT</h2>

        <p className="text-gray-400 mb-4">
          Available for full-time roles.
        </p>

        <div className="flex gap-4">
          <a href="mailto:rahulrpatil1502@gmail.com" className="bg-indigo-500 px-5 py-2 rounded-lg">
            Email
          </a>
          <a href="https://linkedin.com/in/rahulrpatil15" className="border border-gray-700 px-5 py-2 rounded-lg">
            LinkedIn
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <div className="text-center text-gray-500 pb-6">
        © 2026 Rahul Patil
      </div>

    </div>
  );
}