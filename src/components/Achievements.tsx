import { motion } from "framer-motion"
import { Rocket, Lightbulb, Trophy, Laptop } from "lucide-react"
import { SectionHeading } from "./SectionHeading"
import { achievements } from "../data/portfolio"

const iconMap: Record<string, React.ComponentType<any>> = {
  rocket: Rocket,
  lightbulb: Lightbulb,
  trophy: Trophy,
  laptop: Laptop,
}

export function Achievements() {
  return (
    <section id="achievements" className="relative px-6 lg:px-16 py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Milestones & Highlights"
          title="Key Achievements"
        />

        <div className="grid gap-6 grid-cols-2 lg:grid-cols-4 mt-6">
          {achievements.map((achievement, i) => {
            const Icon = iconMap[achievement.icon] || Rocket
            return (
              <motion.div
                key={achievement.label}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -8 }}
                className="group flex flex-col items-center justify-center text-center p-8 rounded-2xl border border-white/8 bg-black/40 backdrop-blur-[20px] shadow-lg shadow-black/10 transition-all hover:bg-black/50 hover:border-primary/30 hover:shadow-[0_0_20px_rgba(0,255,255,0.08)]"
              >
                {/* Icon Circle */}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 border border-white/5 text-primary mb-6 transition-all group-hover:bg-primary/10 group-hover:scale-110 group-hover:border-primary/20 group-hover:shadow-[0_0_15px_rgba(0,255,255,0.15)]">
                  <Icon size={24} className="transition-transform group-hover:rotate-6" />
                </div>

                {/* Value */}
                <span className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-none group-hover:text-primary transition-colors">
                  {achievement.value}
                </span>

                {/* Label */}
                <span className="mt-3 text-sm font-medium uppercase tracking-wider text-muted-foreground group-hover:text-foreground/90 transition-colors">
                  {achievement.label}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
