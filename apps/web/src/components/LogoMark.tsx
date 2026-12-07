import { useId } from "react";

/** Marca do NaRégua: tesoura cruzada sobre um pente. Vetorial, sem imagem externa. */
export function LogoMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="40 60 432 410" width={size} height={size * 410 / 432} className={className} role="img" aria-label="NaRégua" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}amb`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd166" /><stop offset="1" stopColor="#d99a1e" /></linearGradient>
      </defs>
      <g transform="rotate(-14 256 270)">
  <rect x="70" y="196" width="372" height="56" rx="16" fill={`url(#${id}amb)`}/>
  <g fill={`url(#${id}amb)`}><rect x="86" y="246" width="17" height="92" rx="7"/><rect x="117" y="246" width="17" height="92" rx="7"/><rect x="148" y="246" width="17" height="92" rx="7"/><rect x="179" y="246" width="17" height="92" rx="7"/><rect x="210" y="246" width="17" height="92" rx="7"/><rect x="241" y="246" width="17" height="92" rx="7"/><rect x="272" y="246" width="17" height="92" rx="7"/><rect x="303" y="246" width="17" height="92" rx="7"/><rect x="334" y="246" width="17" height="92" rx="7"/><rect x="365" y="246" width="17" height="92" rx="7"/><rect x="396" y="246" width="17" height="92" rx="7"/></g>
</g>
<g stroke="#14110f" strokeWidth="9" strokeLinejoin="round" paintOrder="stroke" fill="#f6efe4">
  <polygon points="364.7,85.4 359.3,82.6 198.9,364.2 229.1,379.8"/>
  <polygon points="147.3,85.4 152.7,82.6 313.1,364.2 282.9,379.8"/>
</g>
<g fill="none" strokeLinecap="round">
  <g stroke="#14110f" strokeWidth="30"><path d="M214 372 L196 394"/><path d="M298 372 L316 394"/></g>
  <g stroke="#f6efe4" strokeWidth="20"><path d="M214 372 L196 394"/><path d="M298 372 L316 394"/></g>
  <circle cx="176" cy="420" r="32" stroke="#14110f" strokeWidth="34"/><circle cx="336" cy="420" r="32" stroke="#14110f" strokeWidth="34"/>
  <circle cx="176" cy="420" r="32" stroke="#f2b134" strokeWidth="18"/><circle cx="336" cy="420" r="32" stroke="#f2b134" strokeWidth="18"/>
</g>
<circle cx="256" cy="290" r="17" fill="#f2b134" stroke="#14110f" strokeWidth="6"/><circle cx="256" cy="290" r="6" fill="#14110f"/>
    </svg>
  );
}
