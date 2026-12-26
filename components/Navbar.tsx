import Link from "next/link";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

const links = [
  ["Experience", "/#experience"],
  ["Selected work", "/#projects"],
  ["Writing", "/#writing"],
  ["About", "/#about"],
  ["Contact", "/#contact"],
];

export default function Navbar() {
  const items = links.map(([title, href]) => (
    <Link
      key={href}
      href={href}
      className="flex min-h-11 items-center font-medium text-secondary hover:text-accent"
    >
      {title}
    </Link>
  ));
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:left-4 focus:top-3 focus:bg-background focus:p-2"
      >
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center md:h-[76px]">
        <Link
          href="/"
          aria-label="Nidhin Mohan, home"
          className="mr-auto flex min-h-11 items-center text-[26px] font-black tracking-[-0.09em]"
        >
          NM<span className="text-accent">.</span>
        </Link>
        <nav
          aria-label="Main"
          className="hidden gap-7 text-[15px] md:flex lg:gap-9"
        >
          {items}
        </nav>
        <div className="flex items-center md:ml-7 md:before:mr-4 md:before:h-5 md:before:border-l md:before:border-line">
          <ThemeToggle />
          <MobileNav>{items}</MobileNav>
        </div>
      </div>
    </header>
  );
}
