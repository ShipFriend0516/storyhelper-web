"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { storeUrl } from "@/constants/store";

const links = [
  ["/#features", "주요 기능"],
  ["/introduce", "시작 가이드"],
  ["/patch-notes", "업데이트"],
  ["/#faq", "자주 묻는 질문"],
];

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: Event) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    const desktop = matchMedia("(min-width: 761px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <header className="mast">
      <nav ref={nav} className="wrap" aria-label="주 메뉴">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image src="/assets/storyhelper-logo.png" width={23} height={23} alt="" />
          StoryHelper
        </Link>
        <button ref={toggle} aria-controls="site-links" aria-expanded={open}
          onClick={() => setOpen(!open)}>{open ? "닫기" : "메뉴"}</button>
        <div id="site-links" data-open={open}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
              onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </div>
        <a className="get" href={storeUrl} onClick={() => setOpen(false)}
          target="_blank" rel="noopener noreferrer">무료 설치</a>
      </nav>
    </header>
  );
}
