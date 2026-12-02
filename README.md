# Kang Wonji — Design Portfolio

정적 웹사이트(HTML + JS + GSAP). 빌드 과정 없이 그대로 GitHub Pages에 올리면 됩니다.

## GitHub Pages 배포

### 1. 저장소 만들기
1. github.com → **New repository**
2. 이름 정하기
   - `아이디.github.io` → 주소가 `https://아이디.github.io/`
   - 그 외 이름(예: `portfolio`) → 주소가 `https://아이디.github.io/portfolio/`
3. **Public**으로 만들기 (무료 플랜은 Public이어야 Pages 사용 가능)

### 2. 파일 올리기
**방법 A — 웹에서 드래그 (가장 쉬움)**
1. 새 저장소 화면에서 **uploading an existing file** 클릭
2. 이 폴더 안의 파일·폴더를 전부 끌어다 놓기 → **Commit changes**
   - 숨김 파일(`.nojekyll`, `.github`)도 같이 올라가야 합니다. Mac Finder에서 `Cmd + Shift + .`로 숨김 파일 표시

**방법 B — 터미널**
```bash
cd wonji-portfolio
git init -b main
git add .
git commit -m "Initial portfolio"
git remote add origin https://github.com/아이디/저장소이름.git
git push -u origin main
```

### 3. Pages 켜기
저장소 → **Settings → Pages → Build and deployment → Source: GitHub Actions**

이후 `main`에 푸시할 때마다 `.github/workflows/pages.yml`이 자동으로 배포합니다. **Actions** 탭에서 진행 상황을 볼 수 있고, 1~2분 뒤 위 주소로 열립니다.

> Actions 대신 **Source: Deploy from a branch → main / (root)** 로 해도 됩니다. `.nojekyll` 파일이 있어서 `_ds/` 폴더도 정상적으로 서빙됩니다.

### 4. (선택) 개인 도메인
Settings → Pages → **Custom domain**에 도메인 입력 후, 도메인 업체 DNS에
- `www` → CNAME → `아이디.github.io`
- 루트(@) → A 레코드 `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`

## 히어로 영상
`assets/hero.mp4`(약 11.6MB)는 zip 용량 제한으로 빠져 있습니다. 원본 캔버스나 Higgsfield에서 받아 `assets/hero.mp4`로 넣고 커밋하면 됩니다. 없으면 `hero-poster.png`가 대신 보입니다.

## 로컬 미리보기
```bash
python3 -m http.server 8000   # → http://localhost:8000
```
