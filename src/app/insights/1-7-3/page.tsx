import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import { version173 as note } from "@/constants/patchNotes";

const description = "StoryHelper 1.7.1부터 1.7.3까지 바뀐 미리보기, SEO 점검, 설치 기본값과 편집 도구를 소개합니다.";

export const metadata: Metadata = {
  title: note.title,
  description,
  alternates: { canonical: note.blogUrl },
  openGraph: {
    type: "article",
    title: note.title,
    description,
    url: note.blogUrl,
    publishedTime: note.date,
  },
};

export default function Version173Insight() {
  return (
    <>
      <main className="wrap max-w-2xl flex-1 py-12 sm:py-20">
        <article className="text-gray-700">
          <header className="border-b border-sage-200 pb-8">
            <div className="flex flex-wrap items-center gap-4 text-sm text-sage-600">
              <Link href="/patch-notes" className="underline underline-offset-4">업데이트</Link>
              <span>인사이트 · v{note.version}</span>
              <time dateTime={note.date}>{note.date}</time>
            </div>
            <h1 className="mt-5 text-3xl leading-tight font-bold tracking-tight text-balance text-forest-900 sm:text-5xl">
              {note.title}
            </h1>
          </header>
          <div className="space-y-5 pt-8 text-lg leading-8 [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-forest-800">
            <p>
              1.7.0에서 글을 쓰면서 발행 화면을 확인할 수 있는 미리보기 사이드뷰를 선보였습니다.
              그 뒤 세 번의 업데이트에서는 편집기를 처음 열 때부터 사진 크기를 조정하고
              단축키를 누르는 순간까지, 글쓰기 흐름이 끊기던 부분을 다듬었습니다.
            </p>
            <h2>1.7.1 · 빈 글에서는 SEO 알림을 잠시 숨깁니다</h2>
            <p>
              새 글을 열자마자 SEO 경고가 떠서 무엇을 고쳐야 할지 당황하셨을 수 있어요.
              이제 본문에 글자나 이미지, 제목이 하나도 없으면 점검 결과를 숨깁니다.
              본문 제목을 아직 넣지 않은 경우에도 제목이 중복됐다는 경고가 뜨지 않습니다.
            </p>
            <p>
              Chrome 웹 스토어에서 설치한 버전에서 브라우저의 접근 제한으로
              미리보기가 열리지 않던 문제도 해결했습니다.
            </p>
            <figure>
              <Image src="/insights/1-7-3/editor.png" width={920} height={280}
                className="rounded-xl border border-sage-200"
                alt="글자 수가 0이고 SEO 알림이 보이지 않는 티스토리 새 글 편집기" />
              <figcaption className="mt-2 text-sm text-sage-600">
                새 글을 열면 글자 수는 0으로 표시되고 SEO 알림은 숨겨집니다.
              </figcaption>
            </figure>
            <h2>1.7.2 · 편집기와 미리보기의 충돌을 줄였습니다</h2>
            <p>
              티스토리 화면에 미리보기 패널을 추가할 때 확장 프로그램의 코드가
              페이지의 다른 코드와 같은 이름을 사용하면 충돌할 수 있었습니다.
              패널을 불러오는 코드가 독립된 범위에서 실행되도록 변경했습니다.
            </p>
            <h2>1.7.3 · 설치하고 바로 글을 쓸 수 있습니다</h2>
            <p>
              처음 설치하면 글자 수, SEO 점검, 이미지 도구와 단축키가 기본으로 켜집니다.
              미리보기 사이드뷰는 기본으로 꺼져 있습니다. 글과 미리보기를 나란히 보고 싶을 때
              StoryHelper 팝업에서 사이드뷰를 켜고 글쓰기 페이지를 새로고침하세요.
              사이드뷰를 꺼 둔 상태에서도 첫 방문 안내를 볼 수 있습니다.
            </p>
            <div className="grid items-start gap-6 sm:grid-cols-2">
              <figure>
                <Image src="/insights/1-7-3/settings.png" width={720} height={680}
                  className="rounded-xl" alt="StoryHelper 기능 목록에서 미리보기 사이드뷰만 꺼진 모습" />
                <figcaption className="mt-2 text-sm text-sage-600">
                  처음 설치했을 때의 설정입니다. 마지막 스위치로 사이드뷰를 켤 수 있어요.
                </figcaption>
              </figure>
              <figure>
                <Image src="/insights/1-7-3/shortcut.png" width={720} height={978}
                  className="rounded-xl" alt="에디터 변환 단축키에 Shift + Ctrl + 7을 입력한 모습" />
                <figcaption className="mt-2 text-sm text-sage-600">
                  에디터 변환 단축키에 숫자 키를 조합한 예시입니다. 저장 후 글쓰기 화면을 새로고침하세요.
                </figcaption>
              </figure>
            </div>
            <ul className="list-disc space-y-4 pl-5 marker:text-sage-500">
              <li><strong>단축키</strong>에 숫자 키를 저장하고 실행할 수 있도록 수정했습니다.
                설정한 보조 키 조합이 정확히 일치할 때만 동작합니다.</li>
              <li><strong>이미지 크기</strong> 입력을 취소하면 그대로 종료합니다.
                원본 크기 정보가 없을 때는 표시된 크기를 확인하고, 비율을 계산할 수 없는 사진은 건너뜁니다.</li>
              <li><strong>글자 수 표시</strong>가 일부 편집 화면에서 빠지던 문제를 수정했습니다.
                한 도구를 불러오다가 오류가 나도 나머지 도구는 계속 불러옵니다.</li>
            </ul>
            <p>
              확장 프로그램을 삭제할 때 열리는 설문 주소에는 버전과 브라우저 언어가 포함됩니다.
              설치 시점을 확인할 수 있는 경우에는 사용 일수도 함께 전달됩니다.
            </p>
          </div>
          <nav aria-label="관련 페이지" className="mt-12 flex justify-between border-t border-sage-200 py-6 font-semibold text-forest-700">
            <Link href="/patch-notes">전체 업데이트</Link>
            <Link href="/introduce">시작 가이드</Link>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
