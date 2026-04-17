// ─────────────────────────────────────────────
// 실습 3: 컴포넌트 (Component) — 정답
// ─────────────────────────────────────────────

// ✅ 정답: import 주석 해제
import BlogHeader from '../components/practice3/BlogHeader';
import BlogFooter from '../components/practice3/BlogFooter';

function Practice3() {
  return (
    <div className="page">
      <h1>실습 3: 컴포넌트</h1>
      <p className="page-subtitle">챕터 4. 컴포넌트 (Component) 학습 후</p>

      <Problem1 />
      <hr style={{ margin: '32px 0' }} />
      <Problem2 />
      <hr style={{ margin: '32px 0' }} />
      <Problem3 />
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 1: 컴포넌트 만들어보기
// ─────────────────────────────────────────────

// ✅ 정답 1-1
function ProfileImage() {
  return (
    <img
      src="https://placehold.co/80x80"
      alt="프로필 이미지"
      style={{ borderRadius: '50%' }}
    />
  );
}

// ✅ 정답 1-2
function ProfileInfo() {
  return (
    <div>
      <h4>김리액트</h4>
      <p>프론트엔드 개발자 | React 좋아요</p>
    </div>
  );
}

function Problem1() {
  return (
    <div className="exercise">
      <h3>문제 1: 컴포넌트 만들어보기</h3>
      <p>위의 TODO를 따라 ProfileImage, ProfileInfo 컴포넌트를 만들고</p>
      <p>아래에서 사용해보세요.</p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '16px' }}>
        {/* ✅ 정답 1-3, 1-4 */}
        <ProfileImage />
        <ProfileInfo />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: 컴포넌트 재사용의 힘
// ─────────────────────────────────────────────

// ✅ 정답 2-1
function FeatureItem() {
  return (
    <div className="practice-card">
      <h4>기능 제목</h4>
      <p>기능에 대한 설명입니다.</p>
    </div>
  );
}

function Problem2() {
  return (
    <div className="exercise">
      <h3>문제 2: 컴포넌트 재사용의 힘</h3>
      <p>FeatureItem 컴포넌트를 만들고 아래에 3번 반복 사용해보세요.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '16px' }}>
        {/* ✅ 정답 2-2 */}
        <FeatureItem />
        <FeatureItem />
        <FeatureItem />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: 파일로 분리하기 (export / import)
// ─────────────────────────────────────────────
function Problem3() {
  return (
    <div className="exercise">
      <h3>문제 3: 파일로 분리하기</h3>
      <p>아래 단계를 따라 컴포넌트를 파일로 분리해보세요.</p>

      <div style={{ marginTop: '16px', padding: '16px', background: 'var(--code-bg)', borderRadius: '8px' }}>
        <p><strong>Step 1:</strong> src/components/practice3/ 폴더를 만드세요</p>
        <p><strong>Step 2:</strong> BlogHeader.jsx 파일을 만들고 아래 내용의 컴포넌트를 작성하세요</p>
        <ul>
          <li>header 태그 안에 h2로 &quot;My Blog&quot; 표시</li>
          <li>nav 태그 안에 a 태그 2개: &quot;홈&quot;, &quot;소개&quot;</li>
          <li>export default로 내보내기</li>
        </ul>
        <p><strong>Step 3:</strong> BlogFooter.jsx 파일을 만들고 아래 내용의 컴포넌트를 작성하세요</p>
        <ul>
          <li>footer 태그 안에 p로 &quot;&copy; 2025 My Blog&quot; 표시</li>
          <li>export default로 내보내기</li>
        </ul>
        <p><strong>Step 4:</strong> 이 파일(Practice3.jsx) 맨 위의 import 주석을 해제하세요</p>
        <p><strong>Step 5:</strong> 아래 TODO에 컴포넌트를 사용하세요</p>
      </div>

      <div style={{ marginTop: '16px', border: '2px dashed var(--border)', borderRadius: '8px', padding: '16px' }}>
        {/* ✅ 정답 3-1 */}
        <BlogHeader />

        <main>
          <p>여기는 블로그 본문 영역입니다.</p>
        </main>

        {/* ✅ 정답 3-2 */}
        <BlogFooter />
      </div>
    </div>
  );
}

export default Practice3;
