import Link from "next/link";
import { storeUrl } from "@/constants/store";

export default function HowItWorksSection() {
  return (
    <section className="bg-mint-100">
      <div className="wrap block-grid">
        <div>
          <h2>시작하는 방법</h2>
          <Link href="/introduce" className="inline-block py-4 text-forest-600 underline underline-offset-4">화면으로 따라 하기</Link>
        </div>
        <ol className="list-decimal space-y-5 pl-6 text-lg leading-8 marker:font-semibold marker:text-forest-600">
          <li><a href={storeUrl} className="underline underline-offset-4">Chrome 웹 스토어</a>에서 StoryHelper를 추가하세요.</li>
          <li>티스토리 글쓰기 화면을 열면 기본 기능을 바로 쓸 수 있어요.</li>
          <li>확장 프로그램에서 설정을 바꿨다면 글쓰기 화면을 새로고침하세요.</li>
        </ol>
      </div>
    </section>
  );
}
