# CTE 웹사이트 관리 매뉴얼

> **Junior 개발자를 위한 완벽 가이드**
> 
> 이 매뉴얼은 프로그래밍 초보자도 쉽게 웹사이트를 관리하고 수정할 수 있도록 작성되었습니다.

---

## 📚 목차

1. [프로젝트 소개](#프로젝트-소개)
2. [시작하기](#시작하기)
3. [콘텐츠 수정 방법](#콘텐츠-수정-방법)
4. [프로젝트 관리](#프로젝트-관리)
5. [이미지 업로드](#이미지-업로드)
6. [문제 해결](#문제-해결)
7. [배포 방법](#배포-방법)

---

## 🎯 프로젝트 소개

### 기술 스택
- **Next.js 16**: 최신 React 프레임워크
- **TypeScript**: 타입 안정성
- **Tailwind CSS**: 모던한 디자인
- **next-intl**: 다국어 지원 (한국어, 영어, 라오어)

### 주요 특징
✅ **단일 콘텐츠 관리**: 한 번 수정하면 모든 언어에 자동 반영  
✅ **JSON 기반 CMS**: 코드 수정 없이 콘텐츠만 변경  
✅ **반응형 디자인**: 모바일/태블릿/데스크톱 최적화  
✅ **쉬운 프로젝트 관리**: 관리자 페이지에서 간편하게 관리

---

## 🚀 시작하기

### 1. 필수 프로그램 설치

#### Node.js 설치
1. [Node.js 공식 사이트](https://nodejs.org/) 접속
2. LTS 버전 다운로드 및 설치
3. 터미널(명령 프롬프트)에서 확인:
   ```bash
   node --version
   npm --version
   ```

#### 코드 에디터 설치
- **VS Code** 추천: [다운로드](https://code.visualstudio.com/)

### 2. 프로젝트 실행

#### 프로젝트 폴더로 이동
```bash
cd /home/user/webapp/cte-website-new
```

#### 의존성 설치 (최초 1회만)
```bash
npm install
```

#### 개발 서버 실행
```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 열기

#### 서버 종료
터미널에서 `Ctrl + C` 누르기

---

## ✏️ 콘텐츠 수정 방법

### 📝 텍스트 수정하기

모든 텍스트는 `/locales` 폴더의 JSON 파일에 저장되어 있습니다.

#### 파일 구조
```
locales/
├── ko/
│   └── common.json  (한국어)
├── en/
│   └── common.json  (영어)
└── lo/
    └── common.json  (라오어)
```

#### 수정 예시: 홈페이지 제목 변경

**파일:** `locales/ko/common.json`

```json
{
  "home": {
    "title": "CTE",  // ← 여기를 수정
    "subtitle": "Climate-Tech Carbon Credit Business Development",
    "heading": "라오스 탄소중립,\n지속가능한 에너지 솔루션"
  }
}
```

#### ⚠️ 주의사항
1. **쌍따옴표 유지**: `"텍스트"` 형식 지키기
2. **쉼표 확인**: 마지막 항목 제외하고 쉼표(,) 필수
3. **파일 저장 후**: 브라우저 새로고침 (Ctrl + R)

### 🔢 숫자/통계 수정하기

**파일:** `locales/ko/common.json`

```json
{
  "home": {
    "stats": {
      "solar": {
        "value": "300MW+",      // ← 숫자 변경
        "label": "태양광발전소 개발"  // ← 라벨 변경
      }
    }
  }
}
```

### 🌐 다국어 콘텐츠 수정

**중요:** 세 언어 모두 동일하게 수정해야 합니다!

1. `locales/ko/common.json` - 한국어 수정
2. `locales/en/common.json` - 영어 수정
3. `locales/lo/common.json` - 라오어 수정

**팁:** 번역이 필요하면 [Google 번역](https://translate.google.com/) 사용

---

## 📦 프로젝트 관리

### 관리자 페이지 접속

브라우저에서:
- 한국어: `http://localhost:3000/ko/admin`
- 영어: `http://localhost:3000/en/admin`
- 라오어: `http://localhost:3000/lo/admin`

### 새 프로젝트 추가하기

1. **"새 프로젝트 추가" 버튼** 클릭
2. **폼 작성**:
   - **제목**: 프로젝트 이름
   - **카테고리**: Solar Energy, Biogas, EV 등
   - **위치**: 프로젝트 위치
   - **용량**: 100MW, 5MW 등
   - **상태**: 개발 중, 운영 중, 완료 등
   - **설명**: 프로젝트 상세 설명
   - **타임라인**: 2024-2026 형식
   - **탄소감축량**: 75,000 tCO₂/year 형식
   - **주요 특징**: 여러 개 추가 가능

3. **"저장" 버튼** 클릭
4. **JSON 파일 다운로드**됨
5. **다운로드된 파일을** `/public/data/` 폴더에 복사

### 기존 프로젝트 수정하기

1. 수정할 프로젝트의 **"수정" 버튼** 클릭
2. 내용 수정
3. **"저장" 버튼** 클릭
4. 다운로드된 JSON 파일을 `/public/data/` 폴더에 복사

### 프로젝트 삭제하기

1. 삭제할 프로젝트의 **"삭제" 버튼** 클릭
2. 확인 메시지에서 **"확인"** 클릭
3. 다운로드된 JSON 파일을 `/public/data/` 폴더에 복사

### ⚠️ 중요: 3개 언어 모두 업데이트

프로젝트를 추가/수정/삭제할 때는 **세 언어 모두** 동일하게 작업해야 합니다:

1. `/ko/admin` - 한국어 프로젝트 관리
2. `/en/admin` - 영어 프로젝트 관리  
3. `/lo/admin` - 라오어 프로젝트 관리

---

## 🖼️ 이미지 업로드

### 이미지 저장 위치

```
public/
├── images/          # 일반 이미지
├── projects/        # 프로젝트 관련 이미지
└── ...
```

### 이미지 추가 방법

1. **이미지 파일 준비**
   - 형식: JPG, PNG, WebP
   - 권장 크기: 최대 2MB
   - 파일명: 영문, 숫자, 하이픈(-)만 사용
   - 예: `solar-project-1.jpg`

2. **이미지 파일 복사**
   - 프로젝트 이미지 → `/public/projects/` 폴더
   - 일반 이미지 → `/public/images/` 폴더

3. **이미지 경로 사용**
   ```json
   {
     "image": "/projects/solar-project-1.jpg"
   }
   ```

### 이미지 최적화 팁

- **크기 줄이기**: [TinyPNG](https://tinypng.com/) 사용
- **적절한 해상도**: 
  - 큰 이미지: 1920x1080
  - 썸네일: 800x600
  - 아이콘: 256x256

---

## 🔧 문제 해결

### 서버가 시작되지 않을 때

**문제**: `npm run dev` 실행 시 오류

**해결 방법**:
```bash
# 1. node_modules 삭제
rm -rf node_modules

# 2. 패키지 캐시 정리
npm cache clean --force

# 3. 다시 설치
npm install

# 4. 서버 실행
npm run dev
```

### 페이지가 하얗게 나올 때

**문제**: 브라우저에 빈 화면

**해결 방법**:
1. 브라우저 콘솔 열기 (F12)
2. 에러 메시지 확인
3. 주로 JSON 문법 오류:
   - 쉼표(,) 누락 확인
   - 따옴표(") 누락 확인
   - 중괄호 {} 짝 확인

### JSON 문법 오류 찾기

**온라인 검증 도구 사용**:
1. [JSONLint](https://jsonlint.com/) 접속
2. JSON 파일 내용 복사
3. "Validate JSON" 클릭
4. 오류 위치 확인 및 수정

### 번역이 적용되지 않을 때

**체크리스트**:
- [ ] 파일 저장했는지 확인
- [ ] 브라우저 새로고침 (Ctrl + R)
- [ ] 올바른 JSON 파일 수정했는지 확인
- [ ] 서버 재시작 (Ctrl + C 후 npm run dev)

### 이미지가 안 보일 때

**확인 사항**:
1. **파일 위치**: `/public/` 폴더 안에 있는지
2. **파일명**: 대소문자 구분 (정확히 일치해야 함)
3. **경로**: `/images/파일명.jpg` 형식인지
4. **파일 형식**: JPG, PNG, GIF, WebP만 지원

---

## 🚀 배포 방법

### 빌드하기

배포 전에 최적화된 버전 생성:

```bash
npm run build
```

### 빌드 테스트

```bash
npm run start
```

`http://localhost:3000`에서 확인

### Vercel 배포 (추천)

1. [Vercel](https://vercel.com/) 가입
2. GitHub에 코드 푸시
3. Vercel에서 "New Project" 클릭
4. GitHub 저장소 연결
5. 자동 배포 완료!

**장점**: 무료, 자동 배포, HTTPS 제공

### 기타 배포 옵션

- **Netlify**: [netlify.com](https://www.netlify.com/)
- **AWS S3**: 정적 호스팅
- **자체 서버**: PM2로 Node.js 실행

---

## 📋 체크리스트

### 콘텐츠 수정 시

- [ ] 세 언어 모두 수정 완료
- [ ] JSON 문법 오류 없음
- [ ] 브라우저에서 확인
- [ ] 모바일 화면에서도 확인

### 프로젝트 추가/수정 시

- [ ] 모든 필드 입력 완료
- [ ] 이미지 파일 업로드
- [ ] 세 언어 버전 모두 작업
- [ ] JSON 파일 교체 완료
- [ ] 페이지에서 확인

### 배포 전

- [ ] `npm run build` 성공
- [ ] `npm run start`로 테스트
- [ ] 모든 페이지 동작 확인
- [ ] 모든 링크 작동 확인
- [ ] 이미지 모두 로딩 확인

---

## 💡 유용한 팁

### VS Code 확장 프로그램

추천 확장:
- **ES7+ React/Redux/React-Native snippets**: 자동완성
- **Prettier**: 코드 자동 정렬
- **Tailwind CSS IntelliSense**: CSS 자동완성

### 단축키

- **파일 저장**: `Ctrl + S` (Mac: `Cmd + S`)
- **전체 검색**: `Ctrl + Shift + F`
- **파일 찾기**: `Ctrl + P`
- **브라우저 새로고침**: `Ctrl + R`

### Git 사용법 (선택사항)

변경사항 저장:
```bash
git add .
git commit -m "프로젝트 업데이트"
git push
```

---

## 📞 도움이 필요할 때

### 문서 참고

- **Next.js 공식 문서**: [nextjs.org/docs](https://nextjs.org/docs)
- **Tailwind CSS**: [tailwindcss.com/docs](https://tailwindcss.com/docs)
- **TypeScript**: [typescriptlang.org/docs](https://www.typescriptlang.org/docs)

### 커뮤니티

- **Stack Overflow**: 영어로 질문
- **생활코딩**: 한국어 튜토리얼
- **YouTube**: "Next.js 튜토리얼" 검색

---

## 🎓 학습 자료

### 초보자를 위한 추천 강의

1. **HTML/CSS 기초**
   - 생활코딩 WEB1, WEB2
   - 무료, 한글

2. **JavaScript 기초**
   - 생활코딩 JavaScript
   - 무료, 한글

3. **React 기초**
   - React 공식 튜토리얼
   - 영어 (한글 번역 있음)

4. **Next.js**
   - Next.js 공식 Learn 코스
   - 영어

### 단계별 학습 로드맵

1. **1주차**: HTML/CSS 기초
2. **2주차**: JavaScript 기초
3. **3주차**: React 기초
4. **4주차**: Next.js 시작
5. **5주차**: 프로젝트 실습

---

## 📝 파일 구조 이해하기

```
cte-website-new/
├── app/                    # 페이지 파일들
│   ├── [locale]/          # 다국어 라우팅
│   │   ├── page.tsx       # 홈페이지
│   │   ├── about/         # 회사소개
│   │   ├── business/      # 사업영역
│   │   ├── projects/      # 프로젝트
│   │   ├── impact/        # 사업가치
│   │   ├── actions/       # 주요활동
│   │   ├── contact/       # 연락처
│   │   └── admin/         # 관리자 페이지
│   ├── layout.tsx         # 전체 레이아웃
│   └── globals.css        # 전역 스타일
├── components/            # 재사용 컴포넌트
│   ├── Header.tsx         # 헤더 (네비게이션)
│   └── Footer.tsx         # 푸터
├── locales/              # 다국어 번역 파일
│   ├── ko/               # 한국어
│   ├── en/               # 영어
│   └── lo/               # 라오어
├── public/               # 정적 파일
│   ├── images/           # 이미지
│   ├── projects/         # 프로젝트 이미지
│   └── data/             # JSON 데이터
├── package.json          # 프로젝트 설정
└── next.config.js        # Next.js 설정
```

---

## ✅ 마무리

이 매뉴얼을 따라하면 코딩 경험이 없어도 웹사이트를 관리할 수 있습니다.

**핵심 포인트**:
1. JSON 파일만 수정하면 됨
2. 세 언어 모두 동일하게 수정
3. 저장 후 새로고침으로 확인
4. 문제 발생 시 문제 해결 섹션 참고

**자신감을 가지세요!** 처음에는 어렵게 느껴질 수 있지만, 몇 번 해보면 쉬워집니다. 💪

---

**버전**: 1.0.0  
**최종 업데이트**: 2025-01-22  
**작성자**: CTE Development Team
