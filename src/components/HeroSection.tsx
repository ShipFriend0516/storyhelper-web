"use client";

import Image from "next/image";
import { useExtensionVersion } from "@/hooks/useExtensionVersion";
import { useBrowser } from "@/hooks/useBrowser";
import { storeUrl } from "@/constants/store";

export default function HeroSection() {
  const browser = useBrowser();
  const { version, loading } = useExtensionVersion();

  return (
    <section className="intro">
      <div className="wrap intro-grid">
        <div>
          <p className="kicker">티스토리 전용 브라우저 확장 프로그램</p>
          <h1>글쓰기에만<br /><span>집중하세요.</span></h1>
          <p className="summary">
            글자 수 확인부터 이미지 최적화, SEO 점검까지.<br />
            StoryHelper로 티스토리 편집기 안에서 해결하세요.
          </p>
          <div className="actions">
            <a className="install" href={storeUrl} target="_blank" rel="noopener noreferrer">{browser}에 무료로 추가</a>
            <a href="#features">기능 살펴보기</a>
          </div>
        </div>
        <div className="identity">
          <div className="emblem">
            <Image src="/assets/storyhelper-128.png" width={128} height={128} alt="" preload />
          </div>
          <p className="wordmark">StoryHelper</p>
          <dl className="metrics">
            <div><dt>사용자</dt><dd>250+</dd></div>
            {(loading || version) && (
              <div>
                <dt>현재 버전</dt>
                <dd aria-busy={loading}>{version ? `v${version}` : "…"}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </section>
  );
}
