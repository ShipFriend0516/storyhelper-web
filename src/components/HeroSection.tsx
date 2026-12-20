"use client";

import { useState } from "react";
import { useBrowser } from "@/hooks/useBrowser";
import { storeUrl } from "@/constants/store";

export default function HeroSection() {
  const browser = useBrowser();
  const [draft, setDraft] = useState(
    "이른 아침, 안개가 걷히기 전에 길을 나섰다. 능선 너머로 햇살이 번지자 숲의 색이 조금씩 짙어졌다."
  );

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
        <div className="paper">
          <div className="flex justify-between text-sm text-sage-600">
            <span>글쓰기 체험</span>
            <label htmlFor="sample">본문을 수정해 보세요</label>
          </div>
          <p className="my-5 text-2xl font-bold tracking-tight">숲이 깨어나는 시간</p>
          <div className="hills" aria-hidden="true"><i /><i /><i /></div>
          <textarea id="sample" value={draft} onChange={event => setDraft(event.target.value)}
            placeholder="여기에 글을 써 보세요" rows={3} />
          <div className="counter">
            <strong>StoryHelper</strong>
            <span>공백 포함 <b>{Array.from(draft).length}자</b></span>
            <span>공백 제외 <b>{Array.from(draft.replace(/\s/g, "")).length}자</b></span>
          </div>
        </div>
      </div>
    </section>
  );
}
