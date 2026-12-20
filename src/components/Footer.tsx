"use client";

import Link from "next/link";
import { useExtensionVersion } from "@/hooks/useExtensionVersion";
import { storeUrl } from "@/constants/store";

export default function Footer() {
  const { version } = useExtensionVersion();
  return (
    <footer className="bg-forest-900 py-9 text-sm text-mint-200">
      <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-4">
        <a href="https://shipfriend.dev" className="mr-auto w-full sm:w-auto">
          © {new Date().getFullYear()} shipfriend.dev
        </a>
        <a href={storeUrl}>StoryHelper {version && 'v' + version}</a>
        <Link href="/patch-notes">업데이트</Link>
        <Link href="/privacy">개인정보처리방침</Link>
        <a href="mailto:sjw4371@naver.com">문의하기</a>
      </div>
    </footer>
  );
}
