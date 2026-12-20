import { storeUrl } from "@/constants/store";

export default function CTASection() {
  return (
    <section className="bg-forest-800 px-5 py-24 text-center text-white">
      <h2 className="mb-8 text-3xl font-bold sm:text-5xl">티스토리에서 바로 써 보세요.</h2>
      <a className="install install-light" href={storeUrl} target="_blank" rel="noopener noreferrer">StoryHelper 무료 설치</a>
    </section>
  );
}
