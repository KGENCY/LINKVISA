# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Dev Commands

```bash
npm run dev      # Start Next.js dev server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

LINKVISA is a Korean visa document automation platform built with **Next.js 16 (App Router)**, **React 19**, **Zustand 5**, **Tailwind CSS 4**, and **TypeScript 5**.

Users create visa cases, upload documents, extract data via mock OCR, generate required forms via mock AI, fill manual fields, and produce final output documents. All data is persisted client-side in **IndexedDB**.

### Key Directories

- `src/app/` — Next.js App Router pages and route-scoped components
- `src/app/_components/landing/` — Landing page (`/`) components
- `src/app/cases/` — Case dashboard (`/cases`) and case workspace (`/cases/[id]`)
- `src/app/cases/[id]/_components/step{1-4}-*/` — Multi-step wizard: upload → review → manual input → output
- `src/lib/` — Registries (document types, manual fields), mock services (OCR, AI generation), file utils, IndexedDB storage
- `src/store/` — Zustand store (`case-store.ts`) with IndexedDB persistence and hydration provider (`StoreProvider.tsx`)
- `src/types/` — TypeScript interfaces (`case.ts`)

### State Management

Zustand store in `src/store/case-store.ts` manages all case data. Uses `persist()` middleware with custom IndexedDB storage (`linkvisa-db`, key `linkvisa-cases`). Access via `useCaseStore((s) => s.property)`. `StoreProvider.tsx` wraps the app in root layout for hydration.

### Data Model

- **Case**: id, foreignerName, companyName, visaType, status, documents[], manualFields, customDocTypes
- **CaseDocument**: typeId referencing `document-registry.ts`, status progression (pending → uploaded → ocr-processing → ocr-complete → ai-generating → complete)
- **DocumentTypeDef**: 45+ document types across categories (foreigner/company/generated) with source types (upload/ocr/ai-generate/form-generate)

### Processing Flow (Case Workspace)

Step 1 (Upload) → Step 2 (Review: mock OCR + AI generation + AutoFill animation showcase) → Step 3 (Manual field input) → Step 4 (Output/download)

### Conventions

- `_components/` directories are route-private components
- Path alias: `@/*` → `./src/*`
- Components use `'use client'` directive (client-side app)
- PascalCase for components, camelCase for functions, snake_case for form field IDs
- Korean language UI with Korean-specific visa types (E-7, E-9, D-10, D-2, F-6, F-2, H-2)
- CSS animations defined in `globals.css` (shimmer, fieldGlow, fadeInUp, typewriterBlink, etc.)

## Design Principles

**타겟 사용자: 디지털 문해력이 낮은 보수적인 행정사 집단**

### UI/UX 원칙
- **극도의 단순함**: 한 화면에 하나의 행동만 유도. 선택지를 최소화하고, 다음에 뭘 해야 하는지 명확히 보여줄 것
- **큰 텍스트와 큰 버튼**: 본문 최소 16px, 제목/헤딩은 24px 이상. 버튼·터치 영역은 충분히 크게 (최소 48px 높이)
- **토스 스타일의 친근한 디자인**: 딱딱한 관공서 느낌이 아닌, 부드럽고 귀여운 톤. 넉넉한 여백, 둥근 모서리(rounded-xl~2xl), 가벼운 그림자
- **한눈에 파악 가능한 구조**: 복잡한 중첩 메뉴나 드롭다운 지양. 카드 기반 레이아웃으로 정보 구분

### 색감 & 비주얼
- **AI 느낌 금지**: 그라데이션, 보라-파랑 네온 톤, "AI스러운" 시각 효과 절대 사용 금지
- **단색(Solid color) 위주**: 깔끔하고 따뜻한 단색 팔레트 사용
- **Primary color**: #2463EB (밝은 파랑) — 신뢰감을 주되 차갑지 않게
- **배경**: 순백(#FFFFFF) 또는 따뜻한 회색(#F8F9FA) 계열
- **강조/포인트 색**: 최소한으로 사용, 상태 표시(성공: 초록, 경고: 주황, 에러: 빨강) 정도만

### 타이포그래피
- 폰트: Geist (기본), 가독성 최우선
- 본문: 16px 이상, line-height 넉넉하게 (1.6~1.8)
- 레이블/설명: 14px 미만 지양
- 중요 정보는 font-weight 600~700으로 시각적 위계 확보
