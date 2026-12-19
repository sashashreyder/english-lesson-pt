interface BilingualProps {
  en: string;
  pt: string;
  as?: "p" | "h1" | "h2" | "h3" | "span";
  className?: string;
}

export function Bilingual({ en, pt, as = "p", className = "" }: BilingualProps) {
  const Tag = as;
  return (
    <Tag className={`bilingual ${className}`.trim()}>
      <span className="bilingual__en">{en}</span>
      <span className="bilingual__pt" lang="pt">
        {pt}
      </span>
    </Tag>
  );
}
