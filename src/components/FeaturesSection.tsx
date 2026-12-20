const features = [
  ["실시간 글자 수", "글을 쓰면서 공백을 포함한 길이와 제외한 길이를 바로 확인하세요."],
  ["이미지 최적화", "두 가지 이미지 도구로 사진 용량을 줄여 페이지를 더 빠르게 불러오세요."],
  ["자동 SEO 점검", "제목 태그가 중복되거나 이미지 대체 텍스트가 빠진 곳을 찾아보세요."],
  ["나만의 단축키", "자주 쓰는 편집 기능에 손에 익은 키 조합을 지정하세요."],
];

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-white">
      <div className="wrap block-grid">
        <h2>글을 쓰는 동안<br />곁에서 돕는 기능</h2>
        <div className="grid gap-9 sm:grid-cols-2">
          {features.map(([title, description]) => (
            <article key={title} className="border-t border-sage-200 pt-5">
              <h3 className="mb-2 text-xl font-semibold text-forest-700">{title}</h3>
              <p className="leading-7 text-gray-600">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
