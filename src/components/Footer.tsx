import { Mail, ArrowUp } from "lucide-react"
import { Github, Linkedin } from "./BrandIcons"
import { profile } from "../data/portfolio"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="py-16 px-6 relative overflow-hidden bg-transparent">
      {/* Background soft glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[120px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl flex flex-col items-center justify-center gap-8">
        
        {/* Thank You section */}
        <div className="flex flex-col items-center text-center gap-3 max-w-xl">
          <h3 className="text-xl sm:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-pinky">
            Thank you for visiting my portfolio.
          </h3>
          <p className="text-muted text-sm sm:text-base leading-relaxed">
            Let&apos;s build something amazing together.
          </p>
        </div>

        {/* Contact Email & Social icons */}
        <div className="flex flex-col items-center gap-4">
          <a
            href={profile.social.email}
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors group"
          >
            <Mail size={15} className="group-hover:text-primary transition-colors" />
            <span>{profile.email}</span>
          </a>

          <div className="flex items-center gap-3">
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/5 bg-white/5 backdrop-blur-md text-muted hover:text-foreground hover:border-white/20 hover:bg-white/10 hover:shadow-[0_0_12px_rgba(0,255,255,0.15),0_0_12px_rgba(168,85,247,0.15)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright & Back to Top */}
        <div className="w-full flex flex-col items-center justify-between gap-4 pt-4 text-xs text-muted/60 sm:flex-row">
          <p>&copy; {year} {profile.name}. All rights reserved.</p>
          <a
            href="#home"
            className="hover:text-foreground transition-colors inline-flex items-center gap-1.5"
          >
            Back to top <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}

