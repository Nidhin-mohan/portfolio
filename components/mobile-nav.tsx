"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Menu, X } from "lucide-react";

export function MobileNav({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) menu.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="icon-button -mr-2"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => menu.current?.showModal()}
      >
        <Menu size={23} aria-hidden />
      </button>
      <dialog
        onClick={(event) => {
          const dialog = event.currentTarget;
          if (
            event.clientX < dialog.getBoundingClientRect().left &&
            event.target === dialog
          )
            dialog.close();
        }}
        ref={menu}
        aria-label="Navigation"
        className="m-0 ml-auto h-dvh max-h-none w-[min(88%,22rem)] bg-background px-6 text-foreground backdrop:bg-black/60"
      >
        <div className="flex h-16 items-center justify-between">
          <span className="text-muted">Menu</span>
          <button
            type="button"
            className="icon-button -mr-2"
            aria-label="Close menu"
            onClick={() => menu.current?.close()}
          >
            <X size={22} aria-hidden />
          </button>
        </div>
        <nav
          aria-label="Mobile"
          className="divide-y divide-line text-xl [&>a]:py-4"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a"))
              menu.current?.close();
          }}
        >
          {children}
        </nav>
      </dialog>
    </div>
  );
}
