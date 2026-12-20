import Link from "next/link";
import { patchNotes } from "@/constants/patchNotes";

export default function PatchNotesSection({ latest = false }: { latest?: boolean }) {
  const notes = latest ? patchNotes.slice(0, 1) : patchNotes;
  if (latest && !notes.length) return null;

  return (
    <section className="wrap block-grid">
      {latest ? (
        <div>
          <h2>최신 업데이트</h2>
          <Link href="/patch-notes" className="inline-block py-4 text-forest-600 underline underline-offset-4">
            전체 업데이트 보기
          </Link>
        </div>
      ) : (
        <h1 className="text-4xl font-bold tracking-tight">업데이트</h1>
      )}
      <div className="divide-y divide-sage-200 border-y border-sage-200">
        {notes.map(note => (
          <Link key={note.version} href={note.blogUrl}
            target={note.blogUrl.startsWith("/") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="group block py-6">
            <div className="flex gap-4 text-sm text-sage-600">
              <strong>v{note.version}</strong>
              <time>{note.date}</time>
            </div>
            <p className="mt-2 text-xl font-semibold underline-offset-4 group-hover:underline">{note.title}</p>
          </Link>
        ))}
        {!notes.length && <p className="py-6">아직 패치노트가 없습니다.</p>}
      </div>
    </section>
  );
}
