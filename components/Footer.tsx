import Link from "next/link";
import { Eye } from "lucide-react";

export default function Footer() {
  return (
    <footer className="wrap">
      <div className="flex items-center justify-between border-t border-line py-5 text-sm text-muted">
        © {new Date().getFullYear()} Nidhin Mohan
        <Link
          href="/genjutsu"
          aria-label="Tsukuyomi, a WebGL experiment"
          title="Tsukuyomi"
          className="icon-button -mr-2"
        >
          <Eye size={19} aria-hidden />
        </Link>
      </div>
    </footer>
  );
}
