import React from "react";

const LANGUAGES = [
  { code: "Hindi", label: "हिंदी" },
  { code: "English", label: "English" },
  { code: "Marathi", label: "मराठी" },
];

export default function LanguageSelector({ language, onChange }) {
  return (
    <div className="language-selector">
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          className={`lang-btn ${language === l.code ? "active" : ""}`}
          onClick={() => onChange(l.code)}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
