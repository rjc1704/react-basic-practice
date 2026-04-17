// ─────────────────────────────────────────────
// 실습 4: Props & children — 정답
// ─────────────────────────────────────────────

function Practice4() {
  return (
    <div className="page">
      <h1>실습 4: Props & children</h1>
      <p className="page-subtitle">챕터 5. Props, 6. children 학습 후</p>

      <Problem1 />
      <hr style={{ margin: '32px 0' }} />
      <Problem2 />
      <hr style={{ margin: '32px 0' }} />
      <Problem3 />
      <hr style={{ margin: '32px 0' }} />
      <Problem4 />
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 1: Props로 데이터 전달하기
// ─────────────────────────────────────────────

// ✅ 정답 1-1: 구조 분해 할당으로 Props 받기
function UserCard({ name, age, job }) {
  return (
    <div className="practice-card">
      <h4>{name}</h4>
      <p>나이: {age}세</p>
      <p>직업: {job}</p>
    </div>
  );
}

function Problem1() {
  return (
    <div className="exercise">
      <h3>문제 1: Props로 데이터 전달하기</h3>
      <p>UserCard 컴포넌트를 수정하고, 아래에서 Props를 전달해보세요.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '16px' }}>
        {/* ✅ 정답 1-2 */}
        <UserCard name="김철수" age={28} job="개발자" />
        <UserCard name="이영희" age={25} job="디자이너" />
        <UserCard name="박민수" age={30} job="기획자" />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: Props 기본값 설정하기
// ─────────────────────────────────────────────

// ✅ 정답 2-1: 기본 매개변수로 기본값 설정
function Badge({ label = '기본', color = 'gray' }) {
  return (
    <span style={{
      backgroundColor: color,
      color: 'white',
      padding: '4px 12px',
      borderRadius: '12px',
      fontSize: '14px',
    }}>
      {label}
    </span>
  );
}

function Problem2() {
  return (
    <div className="exercise">
      <h3>문제 2: Props 기본값 설정하기</h3>
      <p>Badge 컴포넌트를 수정하고, 다양한 방식으로 사용해보세요.</p>

      <div style={{ display: 'flex', gap: '8px', marginTop: '16px', flexWrap: 'wrap' }}>
        {/* ✅ 정답 2-2 */}
        <Badge />
        <Badge label="신규" />
        <Badge label="인기" color="tomato" />
        <Badge label="할인" color="green" />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: children 사용하기
// ─────────────────────────────────────────────

// ✅ 정답 3-1
function Card({ children }) {
  return (
    <div className="practice-card">
      {children}
    </div>
  );
}

// ✅ 정답 3-2
function Button({ children = '버튼', onClick }) {
  return <button onClick={onClick}>{children}</button>;
}

function Problem3() {
  return (
    <div className="exercise">
      <h3>문제 3: children 사용하기</h3>
      <p>Card와 Button 컴포넌트를 수정하고, children을 전달해보세요.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginTop: '16px' }}>
        {/* ✅ 정답 3-3 */}
        <Card>
          <h4>카드 제목</h4>
          <p>카드 내용입니다</p>
        </Card>

        <Card>
          <p>🎉 자유로운 내용!</p>
          <p>이모지도 넣을 수 있어요</p>
        </Card>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
        {/* ✅ 정답 3-4 */}
        <Button onClick={() => alert('저장!')}>저장하기</Button>
        <Button onClick={() => alert('삭제!')}>삭제하기</Button>
        <Button />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 4: Props + children 조합하기
// ─────────────────────────────────────────────

// ✅ 정답 4-1
function Panel({ title, children }) {
  return (
    <div className="practice-card">
      <h4>{title}</h4>
      <div>{children}</div>
    </div>
  );
}

function Problem4() {
  const skills = ['HTML', 'CSS', 'JavaScript', 'React'];

  return (
    <div className="exercise">
      <h3>문제 4: Props + children 조합하기</h3>
      <p>Panel 컴포넌트를 수정하고, title(Props)과 children을 함께 사용해보세요.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginTop: '16px' }}>
        {/* ✅ 정답 4-2 */}
        <Panel title="자기소개">
          <p>안녕하세요! 프론트엔드 개발을 공부하고 있습니다.</p>
        </Panel>

        <Panel title="기술 스택">
          {skills.map((skill) => (
            <span key={skill}>{skill} </span>
          ))}
        </Panel>
      </div>
    </div>
  );
}

export default Practice4;
