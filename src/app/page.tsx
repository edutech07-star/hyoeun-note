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
    if (!subject) { setError("과목을 먼저 골라주세요! 🐤"); return; }
    if (!imageFile) { setError("문제 사진을 올려주세요! 🐤"); return; }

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
    <main className="min-h-screen px-4 py-10 chick-bg">
      <div className="max-w-2xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-10">
          <div className="chick-face mx-auto mb-3" aria-hidden>
            <div className="chick-tuft" />
            <div className="chick-wing left" />
            <div className="chick-wing right" />
            <div className="chick-cheek left" />
            <div className="chick-cheek right" />
            <div className="chick-eye left" />
            <div className="chick-eye right" />
            <div className="chick-beak" />
            <div className="chick-beak-bottom" />
            <div className="chick-foot left" />
            <div className="chick-foot right" />
          </div>
          <h1 className="chick-title text-4xl mb-2">김수현의 오답노트</h1>
          <p className="text-amber-800 text-sm font-semibold">
            🐤 문제 사진을 올리면 AI가 삐약삐약~ 비슷한 문제를 만들어줘요!
          </p>
        </div>

        {/* 과목 선택 */}
        <section className="chick-card rounded-3xl p-6 mb-5">
          <h2 className="chick-section-title">🌾 과목 선택</h2>
          <SubjectSelector selected={subject} onChange={setSubject} />
        </section>

        {/* 이미지 업로드 */}
        <section className="chick-card rounded-3xl p-6 mb-5">
          <h2 className="chick-section-title">📸 문제 사진 업로드</h2>
          <ImageUploader onImageSelect={handleImageSelect} previewUrl={previewUrl} />
        </section>

        {/* 문제 개수 */}
        <section className="chick-card rounded-3xl p-6 mb-5">
          <h2 className="chick-section-title">🔢 생성할 문제 개수</h2>
          <ProblemCountSelector count={count} onChange={setCount} />
        </section>

        {/* 오류 메시지 */}
        {error && (
          <div className="mb-4 p-4 rounded-2xl text-sm text-amber-900 border-2 border-amber-300 bg-amber-50 font-semibold">
            {error}
          </div>
        )}

        {/* 문제 생성하기 버튼 */}
        <button
          onClick={handleGenerate}
          disabled={!canGenerate}
          className={`chick-btn-main w-full py-5 rounded-full text-lg font-extrabold ${loading ? "loading-peep" : ""}`}
        >
          {loading ? "🐤 삐약삐약~ AI가 문제를 만들고 있어요..." : "🌾 문제 생성하기"}
        </button>

        {/* 결과 */}
        {result && <ResultDisplay result={result} />}

        <footer className="mt-10 text-center text-amber-700 text-xs">
          🐤 made for 김수현 with love 🌾
        </footer>
      </div>
    </main>
  );
}
