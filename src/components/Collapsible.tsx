import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { ReactNode } from "react";
import { Bilingual } from "./Bilingual.tsx";

interface CollapsibleProps {
  id: string;
  title: string;
  titlePt: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function Collapsible({ id, title, titlePt, defaultOpen = true, children }: CollapsibleProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="quest-panel" id={id}>
      <button
        type="button"
        className="section-toggle"
        aria-expanded={open}
        aria-controls={`${id}-body`}
        onClick={() => setOpen((current) => !current)}
      >
        <Bilingual en={title} pt={titlePt} as="h2" />
        <ChevronDown className={`section-toggle__icon${open ? " is-open" : ""}`} size={22} aria-hidden="true" />
      </button>
      {open && (
        <div id={`${id}-body`} className="section-body">
          {children}
        </div>
      )}
    </section>
  );
}
