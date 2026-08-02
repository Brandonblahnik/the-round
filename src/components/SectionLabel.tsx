export default function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 mb-5">
      <span className="inline-block w-2.5 h-2.5 bg-gold shrink-0" />
      <span className="font-mono text-xs tracking-[0.25em] uppercase text-gold">
        {children}
      </span>
    </div>
  );
}
