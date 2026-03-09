"use client";

import { useState } from "react";

interface RequestLinkCardProps {
  title: string;
  description: string;
  buttonLabel: string;
  mockUrl: string;
}

export default function RequestLinkCard({ title, description, buttonLabel, mockUrl }: RequestLinkCardProps) {
  const [link, setLink] = useState<string | null>(null);

  return (
    <div className="rounded-xl border border-black/5 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-black/40">{description}</p>
        </div>
        <button
          onClick={() => setLink(mockUrl)}
          className="shrink-0 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-dark"
        >
          {buttonLabel}
        </button>
      </div>
      {link && (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-primary-light/30 p-3">
          <span className="flex-1 truncate text-sm font-mono text-primary-dark">
            {link}
          </span>
          <button
            onClick={() => navigator.clipboard.writeText(link)}
            className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-primary shadow-sm hover:bg-primary-light/50"
          >
            복사
          </button>
        </div>
      )}
    </div>
  );
}
