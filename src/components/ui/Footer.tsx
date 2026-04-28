export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-8 md:px-16 py-8 border-t border-border bg-bg-primary
      flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="font-mono text-[0.65rem] text-text-muted tracking-[0.08em]">
        © {year} Suriya Narayanan K G — All rights reserved
      </p>
      <p className="font-mono text-[0.65rem] text-text-muted tracking-[0.08em]">
        Crafted in Chennai · Built with Next.js + Tailwind
      </p>
    </footer>
  );
}
