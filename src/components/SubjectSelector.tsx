"use client";

const SUBJECTS: { name: Subject; emoji: string }[] = [
  { name: "국어", emoji: "📖" },
  { name: "영어", emoji: "🔤" },
  { name: "수학", emoji: "➗" },
  { name: "과학", emoji: "🔬" },
  { name: "역사", emoji: "🏛️" },
];

export type Subject = "국어" | "영어" | "수학" | "과학" | "역사";

interface SubjectSelectorProps {
  selected: Subject | null;
  onChange: (subject: Subject) => void;
}

export default function SubjectSelector({ selected, onChange }: SubjectSelectorProps) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
      {SUBJECTS.map(({ name, emoji }) => (
        <button
          key={name}
          onClick={() => onChange(name)}
          className={`hanroro-btn px-3 py-3 rounded-xl text-sm flex flex-col items-center gap-1 ${
            selected === name ? "hanroro-btn-active" : ""
          }`}
        >
          <span className="text-xl leading-none">{emoji}</span>
          <span className="text-xs">{name}</span>
        </button>
      ))}
    </div>
  );
}
