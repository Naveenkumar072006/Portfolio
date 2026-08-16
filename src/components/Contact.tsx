import { useState, type FormEvent } from "react"
import { Mail, MapPin, Send, CheckCircle2, Phone, Loader2 } from "lucide-react"
import { Github, Linkedin } from "./BrandIcons"
import { Reveal } from "./Reveal"
import { SectionHeading } from "./SectionHeading"
import { profile } from "../data/portfolio"
import emailjs from "@emailjs/browser"

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus("sending")

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || "",
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
        e.currentTarget,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ""
      )
      setStatus("sent")
      e.currentTarget.reset()
      setTimeout(() => setStatus("idle"), 4000)
    } catch (error) {
      console.error("EmailJS Error:", error)
      setStatus("error")
      setTimeout(() => setStatus("idle"), 4000)
    }
  }

  return (
    <section id="contact" className="relative px-6 lg:px-16 py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Have a project in mind or just want to say hello? Drop me a message and I'll get back to you."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Info */}
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/8 bg-black/40 backdrop-blur-[20px] p-8 shadow-sm">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 border border-white/5 text-foreground">
                    <Mail size={19} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Email
                    </p>
                    <a
                      href={profile.social.email}
                      className="text-sm font-medium text-foreground hover:underline"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 border border-white/5 text-foreground">
                    <Phone size={19} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Phone
                    </p>
                    <a
                      href={`tel:${profile.phone}`}
                      className="text-sm font-medium text-foreground hover:underline"
                    >
                      {profile.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 border border-white/5 text-foreground">
                    <MapPin size={19} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Location
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-3">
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
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-foreground transition-all hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.15} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/8 bg-black/40 backdrop-blur-[20px] p-8 shadow-sm"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-foreground"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="rounded-xl border border-white/8 bg-black/30 px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted focus:border-white/20 focus:bg-black/50"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-foreground"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="rounded-xl border border-white/8 bg-black/30 px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted focus:border-white/20 focus:bg-black/50"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="text-sm font-medium text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="resize-none rounded-xl border border-white/8 bg-black/30 px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-muted focus:border-white/20 focus:bg-black/50"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-black shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 disabled:opacity-50 disabled:pointer-events-none"
              >
                {status === "sending" && (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending...
                  </>
                )}
                {status === "sent" && (
                  <>
                    <CheckCircle2 size={16} /> Message Sent
                  </>
                )}
                {status === "error" && (
                  <>
                    Error sending email
                  </>
                )}
                {status === "idle" && (
                  <>
                    <Send size={16} /> Send Message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
