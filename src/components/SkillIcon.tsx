import React from "react"

interface SkillIconProps {
  name: string
  className?: string
}

const JavaIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...props} fill="none" stroke="#E76F51" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
    <path d="M6 2v2" />
    <path d="M10 2v2" />
    <path d="M14 2v2" />
  </svg>
)

const PythonIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...props} fill="currentColor">
    <path d="M11.97 0C9.64.01 7.42.54 6.84 1.3c-.76 1-1.02 2.76-.32 3.82l.96 1.44h4.48c.84 0 1.5.66 1.5 1.5v2.4h2.4c.84 0 1.5-.66 1.5-1.5V5.5c0-1.85-1.5-3.35-3.35-3.35H12V0zm-.22 2.1c.36 0 .64.28.64.64s-.28.64-.64.64-.64-.28-.64-.64.28-.64.64-.64z" fill="#3776AB" />
    <path d="M12.03 24c2.33-.01 4.55-.54 5.13-1.3.76-1 1.02-2.76.32-3.82l-.96-1.44H12.04c-.84 0-1.5-.66-1.5-1.5v-2.4H8.14c-.84 0-1.5.66-1.5 1.5V18.5c0 1.85 1.5 3.35 3.35 3.35h2.04V24zm.19-2.1c-.36 0-.64-.28-.64-.64s.28-.64.64-.64.64.28.64.64-.28.64-.64.64z" fill="#FFD343" />
  </svg>
)

const CppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...props} fill="currentColor">
    <path d="M22.5 10.42h-3v-3h-1.67v3h-3v1.67h3v3h1.67v-3h3v-1.67zm-9.33-4.17c-4.6 0-8.33 3.73-8.33 8.33s3.73 8.33 8.33 8.33c3.08 0 5.75-1.67 7.18-4.17h-2.1c-1.18 1.4-3.02 2.29-5.08 2.29-3.56 0-6.46-2.9-6.46-6.46s2.9-6.46 6.46-6.46c2.06 0 3.9 0.89 5.08 2.29h2.1C18.92 7.92 16.25 6.25 13.17 6.25z" fill="#00599C" />
  </svg>
)

const JavascriptIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...props} fill="currentColor">
    <path d="M0 0h24v24H0V0z" fill="#F7DF1E" />
    <path d="M12.15 19.14c.21 1.25 1.1 2.07 2.72 2.07 1.69 0 2.76-.82 2.76-3.83v-8.87h-2v8.9c0 1.83-.53 2.15-1.36 2.15-.82 0-1.28-.42-1.52-1.25zm5.72-8.87h2v10.87h-2zm4.16 8.08c.24 1.25 1.25 2.07 3.03 2.07 1.8 0 2.92-.93 2.92-2.23 0-1.42-.93-1.92-2.45-2.58-1.5-.66-2.51-1.1-2.51-2.73 0-1.39 1.13-2.26 2.72-2.26 1.63 0 2.59.8 2.8 2.07h-1.93c-.15-.65-.7-.99-1.42-.99-.79 0-1.23.47-1.23 1.15 0 .93.58 1.34 1.84 1.9 1.9.83 3.12 1.38 3.12 3.4 0 1.62-1.28 2.65-3.32 2.65-2.07 0-3.15-.97-3.41-2.54z" fill="#000000" transform="scale(0.8) translate(3, 3)" />
  </svg>
)

const SqlIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#00758F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
  </svg>
)

const HtmlCssIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#E34F26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <polyline points="16 18 22 12 16 6" stroke="#E34F26" />
    <polyline points="8 6 2 12 8 18" stroke="#1572B6" />
    <line x1="12" y1="2" x2="12" y2="22" stroke="#ff33bb" />
  </svg>
)

const GitIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#F05032" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="6" y1="3" x2="6" y2="15" />
    <circle cx="18" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M18 9a9 9 0 0 1-9 9" />
  </svg>
)

const EmbeddedIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
    <rect x="9" y="9" width="6" height="6" />
    <line x1="9" y1="1" x2="9" y2="4" />
    <line x1="15" y1="1" x2="15" y2="4" />
    <line x1="9" y1="20" x2="9" y2="23" />
    <line x1="15" y1="20" x2="15" y2="23" />
    <line x1="20" y1="9" x2="23" y2="9" />
    <line x1="20" y1="15" x2="23" y2="15" />
    <line x1="1" y1="9" x2="4" y2="9" />
    <line x1="1" y1="15" x2="4" y2="15" />
  </svg>
)

const ArduinoIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#00979D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 12c-2-2.5-4-3.5-6-3.5a3.5 3.5 0 1 0 0 7c2 0 4-1 6-3.5zm0 0c2 2.5 4 3.5 6 3.5a3.5 3.5 0 1 0 0-7c-2 0-4 1-6 3.5z" />
    <line x1="18" y1="11" x2="18" y2="13" stroke="#00979D" strokeWidth="1.5" />
    <line x1="17" y1="12" x2="19" y2="12" stroke="#00979D" strokeWidth="1.5" />
    <line x1="5" y1="12" x2="7" y2="12" stroke="#00979D" strokeWidth="1.5" />
  </svg>
)

const MatlabIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#D12C00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M4 19L9 15L14 18L20 12" />
    <path d="M4 14L9 10L14 13L20 7" />
    <path d="M4 9L9 5L14 8L20 2" />
    <path d="M9 5v10M14 8v10M20 2v10M4 9v10" />
  </svg>
)

const iconMap: Record<string, (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  java: JavaIcon,
  python: PythonIcon,
  "c/c++": CppIcon,
  "c / c++": CppIcon,
  javascript: JavascriptIcon,
  js: JavascriptIcon,
  sql: SqlIcon,
  "html & css": HtmlCssIcon,
  git: GitIcon,
  "git & github": GitIcon,
  "embedded systems": EmbeddedIcon,
  arduino: ArduinoIcon,
  "arduino & raspberry pi": ArduinoIcon,
  matlab: MatlabIcon,
}

export function SkillIcon({ name, className = "w-6 h-6" }: SkillIconProps) {
  const normalized = name.toLowerCase().trim()

  // 1. Java
  if (normalized === "java") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#E76F51" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <path d="M6 2v2" />
        <path d="M10 2v2" />
        <path d="M14 2v2" />
      </svg>
    )
  }

  // 2. Python
  if (normalized === "python") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M11.97 0C9.64.01 7.42.54 6.84 1.3c-.76 1-1.02 2.76-.32 3.82l.96 1.44h4.48c.84 0 1.5.66 1.5 1.5v2.4h2.4c.84 0 1.5-.66 1.5-1.5V5.5c0-1.85-1.5-3.35-3.35-3.35H12V0zm-.22 2.1c.36 0 .64.28.64.64s-.28.64-.64.64-.64-.28-.64-.64.28-.64.64-.64z" fill="#3776AB" />
        <path d="M12.03 24c2.33-.01 4.55-.54 5.13-1.3.76-1 1.02-2.76.32-3.82l-.96-1.44H12.04c-.84 0-1.5-.66-1.5-1.5v-2.4H8.14c-.84 0-1.5.66-1.5 1.5V18.5c0 1.85 1.5 3.35 3.35 3.35h2.04V24zm.19-2.1c-.36 0-.64-.28-.64-.64s.28-.64.64-.64.64.28.64.64-.28.64-.64.64z" fill="#FFD343" />
      </svg>
    )
  }

  // 3. C / C++
  if (normalized.includes("c / c++") || normalized.includes("c++") || normalized === "c") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M22.5 10.42h-3v-3h-1.67v3h-3v1.67h3v3h1.67v-3h3v-1.67zm-9.33-4.17c-4.6 0-8.33 3.73-8.33 8.33s3.73 8.33 8.33 8.33c3.08 0 5.75-1.67 7.18-4.17h-2.1c-1.18 1.4-3.02 2.29-5.08 2.29-3.56 0-6.46-2.9-6.46-6.46s2.9-6.46 6.46-6.46c2.06 0 3.9 0.89 5.08 2.29h2.1C18.92 7.92 16.25 6.25 13.17 6.25z" fill="#00599C" />
      </svg>
    )
  }

  // 4. JavaScript
  if (normalized === "javascript" || normalized === "js") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M0 0h24v24H0V0z" fill="#F7DF1E" />
        <path d="M12.15 19.14c.21 1.25 1.1 2.07 2.72 2.07 1.69 0 2.76-.82 2.76-3.83v-8.87h-2v8.9c0 1.83-.53 2.15-1.36 2.15-.82 0-1.28-.42-1.52-1.25zm5.72-8.87h2v10.87h-2zm4.16 8.08c.24 1.25 1.25 2.07 3.03 2.07 1.8 0 2.92-.93 2.92-2.23 0-1.42-.93-1.92-2.45-2.58-1.5-.66-2.51-1.1-2.51-2.73 0-1.39 1.13-2.26 2.72-2.26 1.63 0 2.59.8 2.8 2.07h-1.93c-.15-.65-.7-.99-1.42-.99-.79 0-1.23.47-1.23 1.15 0 .93.58 1.34 1.84 1.9 1.9.83 3.12 1.38 3.12 3.4 0 1.62-1.28 2.65-3.32 2.65-2.07 0-3.15-.97-3.41-2.54z" fill="#000000" transform="scale(0.8) translate(3, 3)" />
      </svg>
    )
  }

  // 5. SQL
  if (normalized === "sql") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#00758F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    )
  }

  // 6. HTML & CSS
  if (normalized.includes("html") || normalized.includes("css")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#E34F26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <polyline points="16 18 22 12 16 6" stroke="#E34F26" />
        <polyline points="8 6 2 12 8 18" stroke="#1572B6" />
        <line x1="12" y1="2" x2="12" y2="22" stroke="#ff33bb" />
      </svg>
    )
  }

  // 7. Git & GitHub
  if (normalized.includes("git")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#F05032" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="6" y1="3" x2="6" y2="15" />
        <circle cx="18" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M18 9a9 9 0 0 1-9 9" />
      </svg>
    )
  }

  // 8. Embedded Systems
  if (normalized.includes("embedded")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" />
        <line x1="20" y1="15" x2="23" y2="15" />
        <line x1="1" y1="9" x2="4" y2="9" />
        <line x1="1" y1="15" x2="4" y2="15" />
      </svg>
    )
  }

  // 9. Arduino & Raspberry Pi
  if (normalized.includes("arduino") || normalized.includes("raspberry")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#00979D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 12c-2-2.5-4-3.5-6-3.5a3.5 3.5 0 1 0 0 7c2 0 4-1 6-3.5zm0 0c2 2.5 4 3.5 6 3.5a3.5 3.5 0 1 0 0-7c-2 0-4 1-6 3.5z" />
        <line x1="18" y1="11" x2="18" y2="13" stroke="#00979D" strokeWidth="1.5" />
        <line x1="17" y1="12" x2="19" y2="12" stroke="#00979D" strokeWidth="1.5" />
        <line x1="5" y1="12" x2="7" y2="12" stroke="#00979D" strokeWidth="1.5" />
      </svg>
    )
  }

  // 10. MATLAB
  if (normalized === "matlab") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#D12C00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M4 19L9 15L14 18L20 12" />
        <path d="M4 14L9 10L14 13L20 7" />
        <path d="M4 9L9 5L14 8L20 2" />
        <path d="M9 5v10M14 8v10M20 2v10M4 9v10" />
      </svg>
    )
  }

  // Default fallback if name not matched (clean generic code/terminal icon)
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  )
}
