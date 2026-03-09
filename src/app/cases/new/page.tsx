"use client";

import { useState } from "react";
import AppHeader from "@/components/AppHeader";
import PageHeadline from "@/components/PageHeadline";
import VisaTypeGrid from "./_components/VisaTypeGrid";
import DocumentChecklist from "./_components/DocumentChecklist";
import { visaTypes, requiredDocs } from "./_data/visaTypes";

export default function NewCasePage() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-3xl px-6 py-10">
        <PageHeadline
          title={"비자 종류를 선택하면\n필요한 서류가 자동으로 준비됩니다"}
        />

        <VisaTypeGrid
          visaTypes={visaTypes}
          selected={selected}
          onSelect={setSelected}
        />

        {selected && (
          <DocumentChecklist visaCode={selected} docs={requiredDocs} />
        )}
      </main>
    </div>
  );
}
