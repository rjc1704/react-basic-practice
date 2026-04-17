import { useState } from 'react';

// ─────────────────────────────────────────────
// 실습 5: State & 참조형 State — 정답
// ─────────────────────────────────────────────

function Practice5() {
  return (
    <div className="page">
      <h1>실습 5: State & 참조형 State</h1>
      <p className="page-subtitle">챕터 7. State, 8. 참조형 State 학습 후</p>

      <Problem1 />
      <hr style={{ margin: '32px 0' }} />
      <Problem2 />
      <hr style={{ margin: '32px 0' }} />
      <Problem3 />
      <hr style={{ margin: '32px 0' }} />
      <Problem4 />
      <hr style={{ margin: '32px 0' }} />
      <Problem5 />
      <hr style={{ margin: '32px 0' }} />
      <Problem6 />
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 1: 카운터 만들기
// ─────────────────────────────────────────────
function Problem1() {
  // ✅ 정답 1-1
  const [count, setCount] = useState(0);

  return (
    <div className="exercise">
      <h3>문제 1: 카운터 만들기</h3>

      {/* ✅ 정답 1-2 */}
      <p style={{ fontSize: '32px', fontWeight: 'bold' }}>{count}</p>

      <div style={{ display: 'flex', gap: '8px' }}>
        {/* ✅ 정답 1-3 */}
        <button onClick={() => setCount(count - 1)}>-1</button>
        <button onClick={() => setCount(0)}>초기화</button>
        <button onClick={() => setCount(count + 1)}>+1</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: 토글 버튼 만들기
// ─────────────────────────────────────────────
function Problem2() {
  // ✅ 정답 2-1
  const [isVisible, setIsVisible] = useState(false);

  // ✅ 정답 2-2
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className="exercise">
      <h3>문제 2: 토글 버튼 만들기</h3>

      {/* ✅ 정답 2-3 */}
      <button onClick={() => setIsVisible((prev) => !prev)}>
        내용 {isVisible ? '숨기기' : '보기'}
      </button>

      {/* ✅ 정답 2-4 */}
      {isVisible && (
        <div style={{ marginTop: '12px', padding: '16px', background: 'var(--code-bg)', borderRadius: '8px' }}>
          <p>짠! 숨겨진 내용이 보여요!</p>
          <p>토글 버튼으로 보이기/숨기기를 할 수 있어요.</p>
        </div>
      )}

      <div style={{ marginTop: '16px' }}>
        {/* ✅ 정답 2-5 */}
        <button onClick={() => setIsDarkMode((prev) => !prev)}>
          다크 모드 {isDarkMode ? 'ON' : 'OFF'}
        </button>

        {/* ✅ 정답 2-6 */}
        <div style={{
          marginTop: '8px',
          padding: '16px',
          borderRadius: '8px',
          border: '1px solid var(--border)',
          background: isDarkMode ? '#1a1a2e' : 'white',
          color: isDarkMode ? 'white' : 'black',
        }}>
          <p>이 영역의 스타일이 바뀌어요!</p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: 입력 폼 만들기
// ─────────────────────────────────────────────
function Problem3() {
  // ✅ 정답 3-1
  const [nickname, setNickname] = useState('');

  // ✅ 정답 3-2
  const [message, setMessage] = useState('');

  return (
    <div className="exercise">
      <h3>문제 3: 입력 폼 만들기</h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
        <div>
          <label>닉네임: </label>
          {/* ✅ 정답 3-3 */}
          <input
            type="text"
            placeholder="닉네임을 입력하세요"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
          />
        </div>

        <div>
          <label>메시지: </label>
          {/* ✅ 정답 3-4 */}
          <textarea
            placeholder="메시지를 입력하세요"
            rows={3}
            style={{ width: '100%' }}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        {/* ✅ 정답 3-5, 3-6 */}
        <div style={{ padding: '16px', background: 'var(--code-bg)', borderRadius: '8px' }}>
          <h4>미리보기</h4>
          <p><strong>닉네임:</strong> {nickname ? nickname : '닉네임을 입력해주세요'}</p>
          <p><strong>메시지:</strong> {message ? message : '메시지를 입력해주세요'}</p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 4: 함수형 업데이트 이해하기
// ─────────────────────────────────────────────
function Problem4() {
  const [countA, setCountA] = useState(0);
  const [countB, setCountB] = useState(0);

  // ✅ 정답 4-1: 직접 값 전달 (1만 증가)
  function handleDirectUpdate() {
    setCountA(countA + 1);
    setCountA(countA + 1);
    setCountA(countA + 1);
  }

  // ✅ 정답 4-2: 함수형 업데이트 (3 증가)
  function handleFunctionalUpdate() {
    setCountB((prev) => prev + 1);
    setCountB((prev) => prev + 1);
    setCountB((prev) => prev + 1);
  }

  return (
    <div className="exercise">
      <h3>문제 4: 함수형 업데이트 이해하기</h3>
      <p>두 버튼을 각각 클릭해서 차이를 비교해보세요!</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
        <div className="practice-card">
          <h4>직접 값 전달</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{countA}</p>
          <button onClick={handleDirectUpdate}>+3 시도 (직접 값)</button>
          <p style={{ fontSize: '12px', color: 'var(--text)', marginTop: '8px' }}>
            setCountA(countA + 1) x 3
          </p>
        </div>

        <div className="practice-card">
          <h4>함수형 업데이트</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{countB}</p>
          <button onClick={handleFunctionalUpdate}>+3 시도 (함수형)</button>
          <p style={{ fontSize: '12px', color: 'var(--text)', marginTop: '8px' }}>
            setCountB(prev =&gt; prev + 1) x 3
          </p>
        </div>
      </div>

      <div style={{ marginTop: '16px', padding: '12px', background: 'var(--code-bg)', borderRadius: '8px' }}>
        <p><strong>정답:</strong> 직접 값 전달은 한 번에 1 증가 / 함수형 업데이트는 한 번에 3 증가</p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 5: 객체 State 다루기 (불변성)
// ─────────────────────────────────────────────
function Problem5() {
  const [profile, setProfile] = useState({
    name: '김코딩',
    age: 25,
    job: '학생',
  });

  return (
    <div className="exercise">
      <h3>문제 5: 객체 State 다루기</h3>

      <div className="practice-card" style={{ marginTop: '12px' }}>
        <p><strong>이름:</strong> {profile.name}</p>
        <p><strong>나이:</strong> {profile.age}세</p>
        <p><strong>직업:</strong> {profile.job}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
        {/* ✅ 정답 5-1 */}
        <button onClick={() => setProfile({ ...profile, name: '박리액트' })}>
          이름 변경 (박리액트)
        </button>

        {/* ✅ 정답 5-2 */}
        <button onClick={() => setProfile({ ...profile, age: profile.age + 1 })}>
          나이 +1
        </button>

        {/* ✅ 정답 5-3 */}
        <button onClick={() => setProfile({ ...profile, job: '개발자' })}>
          취업 성공! (개발자)
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 6: 배열 State 다루기 (Todo 리스트)
// ─────────────────────────────────────────────
function Problem6() {
  const [todos, setTodos] = useState([
    { id: 1, text: '리액트 공부하기', done: false },
    { id: 2, text: '점심 먹기', done: true },
    { id: 3, text: '운동하기', done: false },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [nextId, setNextId] = useState(4);

  // ✅ 정답 6-1
  function addTodo() {
    if (!inputValue) return;
    setTodos([...todos, { id: nextId, text: inputValue, done: false }]);
    setNextId(nextId + 1);
    setInputValue('');
  }

  // ✅ 정답 6-2
  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  // ✅ 정답 6-3
  function toggleTodo(id) {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  }

  return (
    <div className="exercise">
      <h3>문제 6: 배열 State 다루기 (Todo 리스트)</h3>

      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="할 일을 입력하세요"
          style={{ flex: 1 }}
        />
        {/* ✅ 정답 6-4 */}
        <button onClick={addTodo}>추가</button>
      </div>

      <div style={{ marginTop: '12px' }}>
        {todos.map((todo) => (
          <div
            key={todo.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px',
              borderBottom: '1px solid var(--border)',
            }}
          >
            {/* ✅ 정답 6-5 */}
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => toggleTodo(todo.id)}
            />

            <span style={{
              flex: 1,
              textDecoration: todo.done ? 'line-through' : 'none',
              color: todo.done ? 'var(--text)' : 'var(--text-h)',
            }}>
              {todo.text}
            </span>

            {/* ✅ 정답 6-6 */}
            <button onClick={() => deleteTodo(todo.id)} style={{ fontSize: '12px' }}>
              삭제
            </button>
          </div>
        ))}
      </div>

      <p style={{ marginTop: '12px', fontSize: '14px', color: 'var(--text)' }}>
        총 {todos.length}개 | 완료 {todos.filter((t) => t.done).length}개
      </p>
    </div>
  );
}

export default Practice5;
