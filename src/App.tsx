import { motion } from "framer-motion"
import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { About } from "./components/About"
import { Skills } from "./components/Skills"
import { Projects } from "./components/Projects"
import { Experience } from "./components/Experience"
import { Education } from "./components/Education"
import { Achievements } from "./components/Achievements"
import { Contact } from "./components/Contact"
import { Footer } from "./components/Footer"

function BackgroundEffects() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
      {/* Floating glowing blobs */}
      <motion.div
        className="absolute top-[10%] left-[-5%] h-[350px] w-[350px] rounded-full bg-[#00FFFF] opacity-20 blur-[120px]"
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -60, 40, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-[35%] right-[-5%] h-[400px] w-[400px] rounded-full bg-[#A855F7] opacity-15 blur-[130px]"
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 80, -50, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-[5%] left-[20%] h-[450px] w-[450px] rounded-full bg-[#FF33BB] opacity-15 blur-[120px]"
        animate={{
          x: [0, 40, -50, 0],
          y: [0, -50, 60, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Neon curved lines flowing across (Dashed and animated to simulate flowing laser pulses) */}
      <svg className="absolute inset-0 h-full w-full opacity-35" aria-hidden="true">
        <defs>
          <linearGradient id="neon-trail" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00FFFF" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#A855F7" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FF33BB" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <motion.path
          d="M -100 200 C 200 400, 300 100, 600 500 S 900 200, 1200 600 S 1500 100, 1800 400"
          fill="none"
          stroke="url(#neon-trail)"
          strokeWidth="2.5"
          className="blur-[0.5px]"
          strokeDasharray="100 200"
          animate={{
            strokeDashoffset: [0, -600]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.path
          d="M -50 450 C 300 100, 500 600, 800 200 S 1100 700, 1500 300 S 1600 800, 2000 500"
          fill="none"
          stroke="url(#neon-trail)"
          strokeWidth="1.5"
          opacity="0.6"
          strokeDasharray="80 160"
          animate={{
            strokeDashoffset: [0, 480]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </svg>

      {/* Tiny floating particles (Drifting in 2D space with size scaling) */}
      <div className="absolute inset-0">
        {[...Array(22)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-[#00FFFF]/45"
            style={{
              top: `${(i * 7 + 10) % 100}%`,
              left: `${(i * 13 + 5) % 100}%`,
            }}
            animate={{
              x: [0, i % 2 === 0 ? 40 : -40, 0],
              y: [0, -100, 0],
              opacity: [0.1, 0.8, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 8 + (i % 5) * 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Subtly moving cyber scanline overlay */}
      <div className="absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#00FFFF]/12 to-transparent top-0 animate-scanline pointer-events-none" />
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-transparent text-foreground relative">
      <BackgroundEffects />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
