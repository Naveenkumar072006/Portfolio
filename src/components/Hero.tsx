import { motion } from "framer-motion"
import { Mail, Download, ArrowRight } from "lucide-react"
import { Github, Linkedin } from "./BrandIcons"
import { profile } from "../data/portfolio"

export function Hero() {
  return (
    <>
      {/* Fixed Vertical Social Sidebar on the left */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed left-4 md:left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4"
      >
        {[
          { icon: Github, href: profile.social.github, label: "GitHub" },
          { icon: Linkedin, href: profile.social.linkedin, label: "LinkedIn" },
          { icon: Mail, href: profile.social.email, label: "Email" },
        ].map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            aria-label={label}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-foreground shadow-[0_0_12px_rgba(0,255,255,0.15),0_0_12px_rgba(168,85,247,0.15)] transition-all duration-300 hover:text-foreground hover:scale-110 hover:border-white/20 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(0,255,255,0.45),0_0_20px_rgba(168,85,247,0.45)]"
          >
            <Icon size={20} />
          </a>
        ))}
      </motion.div>

      <section
        id="home"
        className="relative overflow-hidden px-6 lg:px-16 pb-20 pt-32 sm:pt-40"
      >
      <div className="mx-auto flex flex-col lg:flex-row max-w-7xl items-center justify-between gap-10">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 w-full"
        >

          <h1 className="text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-pinky">{profile.name}</span>
          </h1>

          <p className="mt-4 text-lg font-medium text-muted sm:text-xl">
            <span className="text-white">Aspiring</span>{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-pinky">
              Software Developer
            </span>
          </p>

          <p className="mt-5 text-pretty leading-relaxed text-muted">
            {profile.intro}
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-black shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30"
            >
              Contact Me <ArrowRight size={16} />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-6 py-3 text-sm font-semibold text-foreground transition-all hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
            >
              View Projects
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/5 bg-white/5 backdrop-blur-md px-4 py-3 text-sm font-semibold text-muted transition-colors hover:bg-white/10 hover:text-foreground hover:-translate-y-0.5"
            >
              <Download size={16} /> Download Resume
            </a>
          </div>
        </motion.div>

        {/* Right */}
        <div className="relative flex items-center justify-center lg:justify-end shrink-0">
          <div className="relative">
              {/* soft circular background */}
              <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-white/5 border border-white/5 backdrop-blur-md" />
              {/* Glow effects behind profile */}
              <div className="absolute -inset-10 -z-20 rounded-full bg-primary opacity-20 blur-[80px] pointer-events-none" />
              <div className="absolute -inset-16 -z-20 rounded-full bg-secondary opacity-15 blur-[100px] pointer-events-none" />

            {/* decorative shapes */}
            <motion.span
              className="absolute -left-4 top-8 -z-10 h-16 w-16 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-sm"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.span
              className="absolute -right-2 bottom-10 -z-10 h-10 w-10 rounded-full border border-white/5 bg-white/5 backdrop-blur-md shadow-sm"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
              className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-background shadow-xl sm:h-80 sm:w-80 lg:h-80 lg:w-80"
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src="/profile.jpg"
                alt={`Portrait of ${profile.name}`}
                className="h-full w-full object-cover"
                style={{ objectPosition: "center -1px" }}
                loading="eager"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}
