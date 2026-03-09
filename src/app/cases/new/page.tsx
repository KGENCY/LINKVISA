"use client";

import { useState } from "react";
import AppHeader from "@/shared/AppHeader";
import PageHeadline from "@/shared/PageHeadline";
import VisaTypeGrid from "@/app/_components/case-new/VisaTypeGrid";
import DocumentChecklist from "@/app/_components/case-new/DocumentChecklist";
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
