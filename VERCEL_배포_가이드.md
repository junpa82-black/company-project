# Vercel 배포 단계별 가이드 (company-project)

## 1단계: GitHub에 코드 올리기

### 1-1. Git 저장소 확인
- 터미널에서 `company-project` 폴더로 이동한 뒤 아래 실행.
```bash
cd c:\Users\user\cursorstudy\company-project
git status
```
- `fatal: not a git repository` 가 나오면 **1-2**부터 진행.
- 이미 git이 초기화되어 있으면 **1-3**으로.

### 1-2. Git 초기화 및 첫 커밋
```bash
cd c:\Users\user\cursorstudy\company-project
git init
git add .
git commit -m "Initial commit: MAISON site"
```

### 1-3. GitHub에서 새 저장소 만들기
1. https://github.com/new 접속 후 로그인.
2. **Repository name** 에 `company-project` (또는 원하는 이름) 입력.
3. **Public** 선택.
4. **"Add a README file"** 체크하지 않기.
5. **Create repository** 클릭.

### 1-4. 로컬과 GitHub 연결 후 푸시
- GitHub에서 저장소를 만든 뒤 나오는 안내에서 **"…or push an existing repository from the command line"** 부분의 명령어를 사용.
- 사용자명이 `junpa82-black` 이고 저장소 이름이 `company-project` 라면:
```bash
cd c:\Users\user\cursorstudy\company-project
git remote add origin https://github.com/junpa82-black/company-project.git
git branch -M main
git push -u origin main
```
- 저장소 이름/사용자명이 다르면 GitHub 페이지에 표시된 URL로 `origin` 주소만 바꿔서 실행.

---

## 2단계: Vercel 가입 및 GitHub 연동

### 2-1. Vercel 접속
1. 브라우저에서 **https://vercel.com** 접속.
2. **Sign Up** 또는 **Log In** 클릭.
3. **Continue with GitHub** 선택 후 GitHub 로그인/권한 허용.

### 2-2. 새 프로젝트 불러오기
1. 로그인 후 대시보드에서 **Add New...** → **Project** 클릭.
2. **Import Git Repository** 목록에서 방금 푸시한 저장소 선택 (예: `junpa82-black/company-project`).
3. **Import** 클릭.

---

## 3단계: 프로젝트 설정 (중요)

### 3-1. Root Directory 설정
- **Root Directory** 옆 **Edit** 클릭.
- `company-project` 만 배포하는 경우:
  - 이 저장소가 **company-project 폴더만** 있다면: 비워 두거나 `.` 그대로.
  - 저장소가 **cursorstudy 전체** (그 안에 company-project 폴더가 있다면): `company-project` 입력.
- **Continue** 클릭.

### 3-2. Build 설정 확인
- **Framework Preset**: Next.js 로 자동 감지되면 그대로 두기.
- **Build Command**: `next build` 또는 비워 두기 (기본값 사용).
- **Output Directory**: 비워 두기 (Next.js 기본값).
- **Install Command**: 이미 `vercel.json` 에 `npm install --legacy-peer-deps` 가 있으면 수정하지 않아도 됨.  
  - 없다면 여기서 **Override** 체크 후 `npm install --legacy-peer-deps` 입력.

### 3-3. 환경 변수
- 이 프로젝트는 별도 환경 변수가 없으면 **그대로 두고** **Deploy** 클릭.

---

## 4단계: 배포 완료

1. **Deploy** 클릭 후 빌드 로그가 나오면 완료될 때까지 대기 (보통 1~2분).
2. **Congratulations!** 화면이 나오면 **Visit** 버튼으로 사이트 접속.
3. 배포된 주소는 `https://프로젝트이름.vercel.app` 형태이며, 이후 GitHub에 push 할 때마다 자동으로 다시 배포됨.

---

## 문제 해결

| 증상 | 조치 |
|------|------|
| 빌드 중 `ERESOLVE` / dependency 오류 | **Install Command** 에 `npm install --legacy-peer-deps` 설정 여부 확인. `vercel.json` 의 `installCommand` 도 확인. |
| 404 / 페이지 안 나옴 | Root Directory 가 실제 Next.js 앱 루트인지 확인 (저장소가 상위 폴더일 경우 `company-project` 로 설정). |
| 이미지 깨짐 | Unsplash 등 외부 이미지는 그대로 동작. 로컬 `/images/` 사용 시 `public/images/` 에 파일이 있어야 함. |

---

정리: **GitHub에 올린 뒤 → Vercel에서 해당 저장소 Import → Root/Install 설정 확인 → Deploy** 순서로 진행하면 됩니다.
