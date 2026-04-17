function Practice2() {
  return (
    <div className="page">
      <h1>실습 2: JSX에서 JavaScript 사용하기</h1>
      <p className="page-subtitle">챕터 3. JSX에서 JavaScript 사용하기 학습 후</p>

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
// 문제 1: 변수와 객체를 JSX에 표시하기
// ─────────────────────────────────────────────
function Problem1() {
  const title = '나의 자기소개';
  const user = {
    name: '김코딩',
    age: 25,
    job: '프론트엔드 개발자',
  };

  return (
    <div className="exercise">
      <h3>문제 1: 변수와 객체를 JSX에 표시하기</h3>

      {/* ✅ 정답 1-1 */}
      <h4>{title}</h4>

      {/* ✅ 정답 1-2 */}
      <p>이름: {user.name}</p>
      <p>나이: {user.age}세</p>
      <p>직업: {user.job}</p>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: 조건에 따라 다르게 표시하기
// ─────────────────────────────────────────────
function Problem2() {
  const score = 85;
  const isLoggedIn = true;

  return (
    <div className="exercise">
      <h3>문제 2: 조건에 따라 다르게 표시하기</h3>

      {/* ✅ 정답 2-1 */}
      <p>{isLoggedIn ? '환영합니다!' : '로그인해주세요'}</p>

      {/* ✅ 정답 2-2 */}
      <p>결과: {score >= 80 ? '합격' : '불합격'}</p>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: 복잡한 조건은 함수로 분리하기
// ─────────────────────────────────────────────

// ✅ 정답 3-1
function getGrade(score) {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  return 'D';
}

// ✅ 정답 3-2
function getGradeEmoji(grade) {
  if (grade === 'A') return '🎉';
  if (grade === 'B') return '👍';
  if (grade === 'C') return '💪';
  return '📚';
}

function Problem3() {
  const students = [
    { name: '김철수', score: 95 },
    { name: '이영희', score: 82 },
    { name: '박민수', score: 67 },
    { name: '정수진', score: 73 },
  ];

  return (
    <div className="exercise">
      <h3>문제 3: 복잡한 조건은 함수로 분리하기</h3>

      {/* ✅ 정답 3-3 */}
      {students.map((student) => (
        <p key={student.name}>
          {student.name}: {student.score}점 - 등급: {getGrade(student.score)} {getGradeEmoji(getGrade(student.score))}
        </p>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 4: 배열을 리스트로 렌더링하기
// ─────────────────────────────────────────────
function Problem4() {
  const todos = [
    { id: 1, text: '리액트 공부하기', done: true },
    { id: 2, text: '점심 먹기', done: true },
    { id: 3, text: '운동하기', done: false },
    { id: 4, text: '프로젝트 과제', done: false },
    { id: 5, text: '일기 쓰기', done: false },
  ];

  return (
    <div className="exercise">
      <h3>문제 4: 배열을 리스트로 렌더링하기</h3>

      <h4>전체 할 일 목록</h4>
      <ul>
        {/* ✅ 정답 4-1 */}
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.done ? '✅' : '⬜'} {todo.text}
          </li>
        ))}
      </ul>

      <h4>아직 안 한 일</h4>
      <ul>
        {/* ✅ 정답 4-2 */}
        {todos
          .filter((todo) => !todo.done)
          .map((todo) => (
            <li key={todo.id}>⬜ {todo.text}</li>
          ))}
      </ul>
    </div>
  );
}

export default Practice2;
