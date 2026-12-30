import { Code2 } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="border-t py-8 px-6"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4" style={{ color: "var(--primary)" }} />
          <span className="font-semibold text-sm gradient-text">Awais Nasir</span>
        </div>
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>
          © {new Date().getFullYear()} Awais Nasir. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
