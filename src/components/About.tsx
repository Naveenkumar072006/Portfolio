import { Reveal } from "./Reveal"
import { SectionHeading } from "./SectionHeading"
import { profile } from "../data/portfolio"

export function About() {
  return (
    <section id="about" className="relative px-6 lg:px-16 py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About Me"
          title="A little about who I am"
        />

        <div className="mx-auto max-w-3xl">
          <Reveal delay={0.15}>
            <h3 className="text-2xl font-bold tracking-tight text-foreground">
              {profile.role}
            </h3>
            <p className="mt-4 leading-relaxed text-muted">{profile.intro}</p>
            <p className="mt-4 leading-relaxed text-muted">{profile.aboutLong}</p>

            {profile.aboutFacts && profile.aboutFacts.length > 0 && (
              <dl className="mt-8 grid grid-cols-2 gap-4">
                {profile.aboutFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-2xl border border-white/8 bg-black/40 backdrop-blur-[20px] p-5 shadow-lg shadow-black/10 transition-all hover:bg-black/50 hover:border-white/12"
                  >
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 font-semibold text-foreground">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
