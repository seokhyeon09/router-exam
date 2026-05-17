# 📌 router-exam (SPA 라우터 및 다중 서비스 통합 프로젝트)

React Router를 핵심으로 활용하여 홈, 커뮤니티 게시판, 할 일 관리(Todo) 등 여러 독립적인 기능들을 하나의 단일 페이지 애플리케이션(SPA)으로 통합한 포털 성격의 프로젝트입니다. 특히 기존에 개발했던 전역 상태 관리 기반의 Todo 앱을 새로운 라우팅 환경에 성공적으로 모듈화하여 이식했습니다.

## 🔗 Links
- **배포 주소:** https://router-exam.vercel.app/
- **GitHub 저장소:** https://github.com/seokhyeon09/router-exam

## 🛠️ Tech Stack (사용 기술)
- **Framework & Build Tool:** React 19, Vite
- **Language:** JavaScript
- **Routing:** React Router DOM
- **State Management:** Context API, useReducer
- **Libraries & Storage:** Swiper.js, LocalStorage

## ✨ Key Features (주요 기능)
- **React Router 기반 다중 페이지 제어 (SPA):** react-router-dom의 NavLink를 활용하여 활성화된 메뉴를 시각적으로 처리하고, 새로고침 없이 부드럽게 화면이 전환되도록 구현했습니다. 잘못된 경로로 접근 시 NotFound 페이지로 연결되도록 와일드카드(*)를 활용한 방어 로직도 적용했습니다.
- **게시판(Board) 동적 라우팅 구현:** 커뮤니티 게시판의 목록에서 특정 게시글을 클릭하면 useParams 훅을 이용해 URL 파라미터(id)를 읽어오고, 해당 id에 일치하는 데이터만 필터링하여 상세 페이지(BoardDetail)를 렌더링하는 동적 라우팅을 성공적으로 구현했습니다. 존재하지 않는 게시물 접근 시 에러 처리도 꼼꼼히 추가했습니다.
- **전역 상태 기반 Todo 앱의 성공적인 이식:** 이전에 Context API와 useReducer, 로컬 스토리지로 설계해 두었던 Todo 애플리케이션의 비즈니스 로직을 하나도 손상시키지 않고 새로운 라우터 환경의 특정 페이지(Todo) 내에 완벽하게 결합했습니다. 또한 useMemo를 활용한 검색어 필터링 기능까지 그대로 유지하며 컴포넌트 재사용성을 입증했습니다.
- **Swiper.js를 활용한 자동 재생 슬라이더:** 홈(Home) 화면에 Swiper.js의 Autoplay, Navigation, Pagination 모듈을 적용하여 시각적으로 돋보이는 메인 배너 슬라이더를 구축했습니다.
- **정적 데이터 모듈화:** UI 컴포넌트 코드가 복잡해지는 것을 방지하기 위해 게시판 데이터, SNS 링크 데이터, 홈 슬라이더 데이터 등을 외부 JS 파일로 분리하여 효율적으로 관리했습니다.

## ⚙️ Getting Started (로컬 실행 방법)

1. 저장소 클론 (Clone the repository)
git clone https://github.com/seokhyeon09/router-exam

2. 패키지 설치 (Install dependencies)
npm install

3. 개발 서버 실행 (Run the dev server)
npm run dev
