"use client";

import { useState } from "react";
import SubjectSelector, { Subject } from "@/components/SubjectSelector";
import ImageUploader from "@/components/ImageUploader";
import ProblemCountSelector from "@/components/ProblemCountSelector";
import ResultDisplay, { AnalysisResult } from "@/components/ResultDisplay";

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleImageSelect(file: File) {
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResult(null);
    setError(null);
  }

  async function handleGenerate() {
    if (!subject) { setError("과목을 먼저 선택해주세요"); return; }
    if (!imageFile) { setError("문제 사진을 업로드해주세요"); return; }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("image", imageFile);
      formData.append("subject", subject);
      formData.append("count", String(count));

      const res = await fetch("/api/analyze", { method: "POST", body: formData });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "알 수 없는 오류");
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  const canGenerate = !!subject && !!imageFile && !loading;

  return (
    <main className="min-h-screen px-4 py-12 hanroro-bg">
      <div className="max-w-2xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-12">
          <div className="hanroro-face mx-auto mb-6" aria-hidden>
            <div className="cat-ear left" />
            <div className="cat-ear right" />
            <div className="cat-ear-inner left" />
            <div className="cat-ear-inner right" />
            <div className="cat-head" />
            <div className="cat-eye left" />
            <div className="cat-eye right" />
            <div className="cat-nose" />
            <div className="cat-mouth" />
            <div className="cat-whisker l1" />
            <div className="cat-whisker l2" />
            <div className="cat-whisker r1" />
            <div className="cat-whisker r2" />
          </div>
          <h1 className="hanroro-title text-4xl mb-3">
            효은의 <span className="hanroro-title-accent">오답노트</span>
          </h1>
          <p className="text-gray-600 text-sm font-medium">
            문제 사진을 업로드하면 AI가 비슷한 유형의 문제를 만들어드려요
          </p>
        </div>

        {/* 과목 선택 */}
        <section className="hanroro-card rounded-2xl p-6 mb-4">
          <h2 className="hanroro-section-title">과목 선택</h2>
          <SubjectSelector selected={subject} onChange={setSubject} />
        </section>

        {/* 이미지 업로드 */}
        <section className="hanroro-card rounded-2xl p-6 mb-4">
          <h2 className="hanroro-section-title">문제 사진 업로드</h2>
          <ImageUploader onImageSelect={handleImageSelect} previewUrl={previewUrl} />
        </section>

        {/* 문제 개수 */}
        <section className="hanroro-card rounded-2xl p-6 mb-4">
          <h2 className="hanroro-section-title">생성할 문제 개수</h2>
          <ProblemCountSelector count={count} onChange={setCount} />
        </section>

        {/* 오류 메시지 */}
        {error && (
          <div className="mb-4 p-4 rounded-xl text-sm text-gray-800 border border-yellow-300 bg-yellow-50 font-medium">
            {error}
          </div>
        )}

        {/* 문제 생성하기 버튼 */}
        <button
          onClick={handleGenerate}
          disabled={!canGenerate}
          className={`hanroro-btn-main w-full py-4 rounded-full text-base font-bold ${loading ? "loading-sway" : ""}`}
        >
          {loading ? "AI가 문제를 만들고 있어요..." : "문제 생성하기"}
        </button>

        {/* 결과 */}
        {result && <ResultDisplay result={result} />}

        <footer className="mt-12 text-center text-gray-400 text-xs tracking-wide">
          made for 효은 · powered by GPT-4o
        </footer>
      </div>
    </main>
  );
}
