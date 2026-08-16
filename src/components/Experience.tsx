import { motion } from "framer-motion"
import { SectionHeading } from "./SectionHeading"
import { experience } from "../data/portfolio"

export function Experience() {
  return (
    <section id="experience" className="relative px-6 lg:px-16 py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="My professional journey building software across teams and projects."
        />

        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 mt-12">
          {experience.map((item, i) => (
            <motion.div
              key={item.title + item.period}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group flex flex-col p-8 rounded-[20px] border border-primary/20 bg-black/40 backdrop-blur-[20px] shadow-lg shadow-black/10 transition-all duration-300 hover:bg-black/50 hover:border-primary/50 hover:shadow-[0_0_25px_rgba(0,255,255,0.15)]"
            >
              {/* Date Badge */}
              <div className="flex">
                <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 mb-4">
                  {item.period}
                </span>
              </div>

              {/* Title & Organization */}
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-sm font-medium text-muted-foreground mt-1">
                {item.org}
              </p>

              {/* Description */}
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
