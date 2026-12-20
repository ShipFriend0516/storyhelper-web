const faqs = [
  {
    question: "설치 후 작동하지 않아요",
    answer:
      "기능 활성화 후 페이지를 새로고침 해주세요. 확장프로그램 설정을 변경한 후에는 반드시 새로고침이 필요합니다.",
  },
  {
    question: "단축키가 작동하지 않아요",
    answer:
      "브라우저 기본 단축키와 겹치는 경우 작동하지 않을 수 있습니다. 다른 단축키로 변경해보세요. Chrome 설정에서 확장프로그램 단축키를 확인할 수 있습니다.",
  },
  {
    question: "개인정보는 안전한가요?",
    answer:
      "StoryHelper는 어떠한 데이터도 수집하거나 외부로 전송하지 않습니다. 모든 기능은 로컬에서 동작하며, 사용자의 개인정보는 완벽하게 보호됩니다.",
  },
  {
    question: "네이버 블로그에서도 사용할 수 있나요?",
    answer:
      "현재는 티스토리 전용입니다. 티스토리 플랫폼에 최적화된 기능들을 제공하고 있습니다.",
  },
  {
    question: "무료인가요?",
    answer:
      "네, 완전 무료입니다. 모든 기능을 제한 없이 사용하실 수 있으며, 향후에도 무료로 제공될 예정입니다.",
  },
];

export default function FAQSection() {
  return (
    <section id="faq" className="bg-white">
      <div className="wrap block-grid">
        <div>
          <h2>자주 묻는 질문</h2>
          <a className="inline-block py-4 text-forest-600 underline underline-offset-4"
            href="mailto:sjw4371@naver.com">이메일로 문의하기</a>
        </div>
        <div className="divide-y divide-sage-200 border-y border-sage-200">
          {faqs.map(({question, answer}) => (
            <details key={question} className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-5 py-5 text-lg font-semibold">
                {question}
                <span aria-hidden="true" className="text-sm font-medium whitespace-nowrap text-sage-600">
                  <span className="group-open:hidden">보기</span>
                  <span className="hidden group-open:inline">접기</span>
                </span>
              </summary>
              <p className="pb-6 leading-7 text-gray-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
