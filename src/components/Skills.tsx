import { motion } from "framer-motion"
import { SectionHeading } from "./SectionHeading"
import { skills } from "../data/portfolio"
import { SkillIcon } from "./SkillIcon"

export function Skills() {
  const softwareSkills = skills.filter((skill) => skill.category === "software")
  const hardwareSkills = skills.filter((skill) => skill.category === "hardware")

  return (
    <section id="skills" className="relative px-6 lg:px-16 py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="Technologies I work with"
          description="A snapshot of the languages and tools I use to design, build, and ship software."
        />

        {/* Technical Skills Category */}
        <div className="mb-16 flex flex-col items-center">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60 mb-8 flex items-center gap-2 self-start md:self-center">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(0,255,255,0.6)]" /> TECHNICAL SKILLS
          </h3>
          <div className="grid gap-[32px] grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 justify-center justify-items-center w-full">
            {softwareSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -6, scale: 1.05 }}
                className="group flex flex-col items-center justify-between w-[180px] h-[160px] mx-auto rounded-[18px] border border-primary/20 bg-black/40 backdrop-blur-[20px] py-6 px-4 shadow-[0_0_15px_rgba(0,255,255,0.03)] transition-all duration-300 hover:bg-black/50 hover:border-primary/50 hover:shadow-[0_0_25px_rgba(0,255,255,0.15)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 border border-white/5 transition-all group-hover:bg-primary/10 group-hover:scale-110 group-hover:border-primary/20 group-hover:shadow-[0_0_12px_rgba(0,255,255,0.15)]">
                  <SkillIcon name={skill.name} className="w-[26px] h-[26px] transition-transform group-hover:rotate-3" />
                </div>
                <span className="text-[16px] font-semibold text-foreground text-center line-clamp-2 leading-snug">
                  {skill.name}
                </span>
                <div className="h-1.5 w-[75%] overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_8px_rgba(0,255,255,0.4)]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Technologies Category */}
        <div className="flex flex-col items-center">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60 mb-8 flex items-center gap-2 self-start md:self-center">
            <span className="h-2 w-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(168,85,247,0.6)]" /> CORE TECHNOLOGIES
          </h3>
          <div className="grid gap-[32px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 lg:max-w-3xl justify-center justify-items-center w-full">
            {hardwareSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -6, scale: 1.05 }}
                className="group flex flex-col items-center justify-between w-[180px] h-[160px] mx-auto rounded-[18px] border border-primary/20 bg-black/40 backdrop-blur-[20px] py-6 px-4 shadow-[0_0_15px_rgba(0,255,255,0.03)] transition-all duration-300 hover:bg-black/50 hover:border-primary/50 hover:shadow-[0_0_25px_rgba(0,255,255,0.15)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 border border-white/5 transition-all group-hover:bg-secondary/10 group-hover:scale-110 group-hover:border-secondary/20 group-hover:shadow-[0_0_12px_rgba(168,85,247,0.15)]">
                  <SkillIcon name={skill.name} className="w-[26px] h-[26px] transition-transform group-hover:rotate-3" />
                </div>
                <span className="text-[16px] font-semibold text-foreground text-center line-clamp-2 leading-snug">
                  {skill.name}
                </span>
                <div className="h-1.5 w-[75%] overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_8px_rgba(0,255,255,0.4)]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
