function Practice1() {
  return (
    <div className="page">
      <h1>실습 1: JSX & Fragment</h1>
      <p className="page-subtitle">챕터 1. JSX, 2. 프래그먼트 (Fragment) 학습 후</p>

      <Problem1 />
      <hr style={{ margin: '32px 0' }} />
      <Problem2 />
      <hr style={{ margin: '32px 0' }} />
      <Problem3 />
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 1: JSX 속성 이름 규칙
// ─────────────────────────────────────────────
function Problem1() {
  return (
    <div className="exercise">
      <h3>문제 1: JSX 속성 이름 규칙</h3>
      <p>브라우저 콘솔(F12)을 열어 경고 메시지를 확인해보세요!</p>

      {/* ✅ 정답 1-1: class → className */}
      <p className="highlight">이 텍스트에 스타일을 적용하고 싶어요</p>

      {/* ✅ 정답 1-2: for → htmlFor */}
      <label htmlFor="username">이름:</label>
      <input type="text" id="username" placeholder="이름을 입력하세요" />

      {/* ✅ 정답 1-3: onclick → onClick */}
      <button onClick={() => alert('클릭 성공!')}>클릭해보세요</button>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: 셀프 클로징 태그 작성하기
// ─────────────────────────────────────────────
function Problem2() {
  return (
    <div className="exercise">
      <h3>문제 2: 셀프 클로징 태그 작성하기</h3>

      <p>여기 아래에 줄바꿈이 필요해요!</p>
      {/* ✅ 정답 2-1 */}
      <br />
      <p>줄바꿈 성공!</p>

      {/* ✅ 정답 2-2 */}
      <img src="https://placehold.co/200x100" alt="예시 이미지" />

      {/* ✅ 정답 2-3 */}
      <input type="text" placeholder="여기에 입력하세요" />
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: Fragment 활용하기
// ─────────────────────────────────────────────
function Problem3() {
  // ✅ 정답 3-1: <div> → Fragment
  return (
    <>
      <div className="exercise">
        <h3>문제 3: Fragment 활용하기</h3>
        <p>바깥의 불필요한 div를 Fragment로 바꿔보세요</p>
      </div>

      <div className="exercise" style={{ marginTop: '16px' }}>
        <h3>JSX 주석 연습</h3>
        {/* ✅ 정답 3-2: JSX 주석으로 감싸기 */}
        {/* <p>이 문장을 JSX 주석으로 감싸서 화면에서 숨겨보세요!</p> */}
        <p>위 문장이 안 보이면 성공!</p>
      </div>
    </>
  );
}

export default Practice1;
