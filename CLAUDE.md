# 강원지 포트폴리오 웹사이트

Claude Design(claude.ai)에서 만든 포트폴리오 페이지를 Claude Code로 옮겨온 프로젝트.
원본 캔버스: https://claude.ai/artifact/QVDWkW3MgvszJ5hRP2sYAJ

## 구조
- `index.html` — 메인 페이지 (원본 `Portfolio.dc.html`). Claude Design의 `.dc.html` 포맷(`<x-dc>`, `<helmet>`, `<sc-if>`, `<sc-for>` 등)으로 작성됨
- `support.js` — `.dc.html`을 렌더링하는 dc 런타임 (자동 생성 파일, 직접 수정 금지). `window.React`가 먼저 로드돼야 해서 index.html 상단에서 `vendor/` 로컬 사본(React 18.3.1)을 불러옴
- `_ds/human-hours-design-system-…/` — 디자인 시스템 토큰(colors, typography, spacing, effects, fonts)과 번들
- `chroma-key.js` — 히어로 영상 크로마키(배경 제거) 처리
- `wonji-figure.js` — 캐릭터 피규어 스크립트 (현재 index.html에서는 사용 안 함)
- `assets/` — hero-poster.png, character.png, character-contact.png, hero.mp4
- `vendor/` — React 18.3.1, ReactDOM 18.3.1, GSAP 3.12.5 + ScrollTrigger 로컬 사본 (CDN 장애 대비)
- 외부 의존(CDN): Pretendard·Google Fonts 웹폰트, lucide 아이콘(unpkg)

## 실행
정적 파일이라 로컬 서버로 열면 됨:
```
npx serve .        # 또는 python3 -m http.server 8000
```
`file://`로 직접 열면 영상/스크립트 로딩이 막힐 수 있음.

## 작업 방향
- 참고 레퍼런스: effepinnastudio.com 레이아웃·모션
- 장기적으로 `.dc.html` 런타임 의존을 걷어내고 순수 HTML/CSS/JS(+GSAP) 또는 Vite/Next.js 구조로 전환하는 것을 고려
- 한글 카피는 따뜻하고 간결하게, 영문은 짧게

## 주의
- `assets/hero.mp4`(약 11.6MB)는 내보내기 용량 제한으로 포함되지 않음 → 원본 캔버스나 Higgsfield에서 받아 `assets/hero.mp4`로 넣을 것. 없으면 hero-poster.png가 대신 보임

## 배포 (GitHub Pages)
- `.nojekyll` 필수 — 없으면 Jekyll이 `_ds/` 폴더를 무시해 스타일이 깨짐
- `.github/workflows/pages.yml` — main 푸시 시 자동 배포 (Settings → Pages → Source: GitHub Actions)
- 자세한 순서는 README.md
- dc 런타임은 `componentDidUpdate`에 prevState를 넘기지 않음 → 이전 상태는 `this._prevSt`로 직접 추적
