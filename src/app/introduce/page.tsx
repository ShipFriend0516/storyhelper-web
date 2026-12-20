"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

const steps = [
  {
    title: "확장프로그램 아이콘 클릭",
    description: "크롬 우측 상단의 확장프로그램 목록에서 Storyhelper 아이콘을 클릭하세요.",
    tip: "퍼즐 조각 아이콘을 눌러 확장프로그램 목록을 열 수 있어요.",
    imageSrc: "/guide/step-1.png",
  },
  {
    title: "기능은 기본으로 켜져 있어요",
    description:
      "티스토리 글쓰기 화면을 열면 바로 사용할 수 있어요. 꺼져 있는 기능이 있다면 팝업에서 토글을 켜주세요. 미리보기 사이드뷰는 기본으로 꺼져 있어요.",
    tip: "필요 없는 기능은 꺼둘 수 있어요. 설정을 바꾼 뒤에는 글쓰기 페이지를 새로고침(F5)해주세요.",
    imageSrc: "/guide/step-2.png",
  },
  {
    title: "이미지 도구바 추가됨",
    description: "이미지 관련 기능이 티스토리 에디터 상단 도구바에 자연스럽게 추가됩니다.",
    tip: "이미지를 선택하면 추가 도구 버튼이 나타나요.",
    imageSrc: "/guide/step-4.png",
  },
  {
    title: "SEO 검증 기능",
    description:
      "SEO 검증 기능은 화면 우측 하단에 나타납니다. 글을 작성하면서 실시간으로 확인할 수 있어요.",
    tip: "SEO 점수가 실시간으로 업데이트돼요.",
    variants: [
      { label: "성공", imageSrc: "/guide/step-5-success.png" },
      { label: "실패", imageSrc: "/guide/step-5-fail.png" },
    ],
  },
  {
    title: "텍스트 카운터",
    description:
      "텍스트 카운터는 화면 우측 상단에 위치합니다. 글자 수를 실시간으로 확인할 수 있어요.",
    tip: "목표 글자 수를 설정해두면 더 편리하게 관리할 수 있어요.",
    imageSrc: "/guide/step-6.png",
  },
  {
    title: "인디케이터로 빠르게 토글",
    description:
      "화면 왼쪽 하단의 인디케이터를 통해서도 기능을 켜고 끌 수 있어요. 팝업을 열지 않고도 빠르게 조정할 수 있답니다.",
    tip: "인디케이터는 현재 활성화된 기능 수를 함께 보여줘요.",
    imageSrc: "/guide/step-7.png",
  },
];

export default function IntroducePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [imgLoading, setImgLoading] = useState(true);

  const totalSteps = steps.length;
  const isLastStep = currentStep === totalSteps - 1;
  const isFirstStep = currentStep === 0;
  const step = steps[currentStep];

  const goToStep = useCallback((index: number) => {
    if (index === currentStep) return;
    setCurrentStep(index);
    setImgError(false);
    setImgLoading(true);
    setSelectedVariant(0);
  }, [currentStep]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && !isLastStep) goToStep(currentStep + 1);
      if (e.key === "ArrowLeft" && !isFirstStep) goToStep(currentStep - 1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentStep, goToStep, isLastStep, isFirstStep]);

  return (
    <main className="min-h-screen bg-linear-to-br from-sage-50 to-mint-50">
      <div className="wrap max-w-5xl py-7 sm:py-14">
        <div className="mb-6 flex items-center justify-between sm:mb-10">
          <h1 className="text-xl font-bold tracking-tight text-forest-900">시작 가이드</h1>
          <span className="text-sm text-sage-600 tabular-nums">{currentStep + 1} / {totalSteps}</span>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center md:gap-16">
          {/* Image */}
          <div className="flex flex-col gap-0">
            {"variants" in step && step.variants && (
              <div className="flex rounded-t-2xl overflow-hidden border border-b-0 border-gray-200">
                {step.variants.map((v, i) => (
                  <button
                    key={i}
                    aria-pressed={selectedVariant === i}
                    onClick={() => {
                      if (selectedVariant === i && !imgError) return;
                      setSelectedVariant(i);
                      setImgError(false);
                      setImgLoading(true);
                    }}
                    className={`flex-1 cursor-pointer py-2 text-sm font-semibold transition-colors ${
                      i === selectedVariant
                        ? "bg-forest-700 text-white"
                        : "bg-white text-gray-400 hover:text-gray-600"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            )}
            <div
              className={`relative flex h-52 sm:h-80 items-center justify-center overflow-hidden bg-white p-6 shadow-sm ${"variants" in step && step.variants ? "rounded-b-2xl border border-gray-200" : "rounded-2xl"}`}
            >
              {/* Skeleton */}
              {imgLoading && !imgError && (
                <div className="absolute inset-0 animate-pulse">
                  <div className="h-full w-full bg-gray-100" />
                </div>
              )}

              {imgError ? (
                <div className="flex flex-col items-center gap-3 text-gray-300">
                  <div className="h-16 w-16 rounded-full bg-gray-100" />
                  <span className="text-sm">스크린샷 준비 중</span>
                </div>
              ) : (
                <Image
                  key={currentStep + "-" + selectedVariant}
                  src={
                    "variants" in step && step.variants
                      ? step.variants[selectedVariant].imageSrc
                      : (step as { imageSrc: string }).imageSrc
                  }
                  alt={step.title}
                  width={1280}
                  height={720}
                  onLoad={() => setImgLoading(false)}
                  onError={() => {
                    setImgLoading(false);
                    setImgError(true);
                  }}
                  className={`max-h-full w-full object-contain transition-opacity duration-300 ${imgLoading ? "opacity-0" : "opacity-100"}`}
                />
              )}
            </div>
          </div>

          <div aria-live="polite">
            <h2 className="mb-3 text-2xl font-bold tracking-tight text-forest-900 sm:text-4xl">
              {step.title}
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-gray-600">{step.description}</p>
            {step.tip && (
              <div className="rounded-xl bg-white px-5 py-4 text-sm text-sage-700 shadow-sm">
                <span className="font-semibold">TIP.</span> {step.tip}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-sage-200 pt-4">
          <div className="flex w-full justify-center sm:w-auto">
            {steps.map((item, i) => (
              <button key={item.title} onClick={() => goToStep(i)}
                aria-label={item.title} aria-current={i === currentStep ? "step" : undefined}
                className="size-11 rounded-full text-sage-600 aria-current:bg-sage-100 aria-current:font-bold">
                {i + 1}
              </button>
            ))}
          </div>
          <div className="flex w-full items-center justify-between gap-4 whitespace-nowrap sm:w-auto">
            <button onClick={() => goToStep(currentStep - 1)} disabled={isFirstStep}
              className="px-5 py-3 text-forest-700 disabled:opacity-40">이전</button>
            {isLastStep ? (
              <a href="https://www.tistory.com" target="_blank" rel="noopener noreferrer"
                className="install">티스토리 열기</a>
            ) : (
              <button onClick={() => goToStep(currentStep + 1)} className="install">다음</button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
