import type { ReactNode } from "react";

export function scrollToContact() {
  document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function ContactLink({
  children,
  className,
  onNavigate,
}: {
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <a
      href="#contacto"
      className={className}
      onClick={(event) => {
        event.preventDefault();
        onNavigate?.();
        scrollToContact();
      }}
    >
      {children}
    </a>
  );
}
