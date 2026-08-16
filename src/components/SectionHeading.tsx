import { Reveal } from "./Reveal"

type Props = {
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center flex flex-col items-center">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      <div className="mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_8px_rgba(0,255,255,0.3)]" />
      {description && (
        <p className="mt-4 text-pretty leading-relaxed text-muted">{description}</p>
      )}
    </Reveal>
  )
}
