import { useState } from 'react';
import './Practice7.css';
import styles from './Practice7.module.css';

// ─────────────────────────────────────────────
// 실습 7: 스타일링 — 정답
// ─────────────────────────────────────────────

function Practice7() {
  return (
    <div className="page">
      <h1>실습 7: 스타일링</h1>
      <p className="page-subtitle">챕터 11. 인라인 스타일, 12. CSS 클래스네임 학습 후</p>

      <Problem1 />
      <hr style={{ margin: '32px 0' }} />
      <Problem2 />
      <hr style={{ margin: '32px 0' }} />
      <Problem3 />
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 1: 인라인 스타일로 동적 스타일링
// ─────────────────────────────────────────────
function Problem1() {
  const [color, setColor] = useState('#3b82f6');
  const [size, setSize] = useState(16);
  const [progress, setProgress] = useState(40);

  return (
    <div className="exercise">
      <h3>문제 1: 인라인 스타일로 동적 스타일링</h3>

      <div style={{ marginTop: '12px' }}>
        <label>색상: </label>
        <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
        <label style={{ marginLeft: '16px' }}>크기: {size}px </label>
        <input
          type="range"
          min="12"
          max="48"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
        />
      </div>

      {/* ✅ 정답 1-1 */}
      <p style={{
        marginTop: '12px',
        color: color,
        fontSize: size,
        fontWeight: 'bold',
        transition: 'all 0.3s',
      }}>
        이 텍스트의 색상과 크기가 바뀌어요!
      </p>

      <div style={{ marginTop: '24px' }}>
        <label>진행률: {progress}% </label>
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
        />
      </div>

      {/* ✅ 정답 1-2 */}
      <div style={{ height: '24px', background: '#e5e7eb', borderRadius: '12px', overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${progress}%`,
          background: color,
          borderRadius: '12px',
          transition: 'width 0.3s',
        }}></div>
      </div>

      <p style={{ marginTop: '8px', fontSize: '14px', color: 'var(--text)' }}>
        진행률 바의 너비가 슬라이더에 맞춰 변해요 — 이게 인라인 스타일의 진짜 강점!
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: CSS className으로 스타일링
// ─────────────────────────────────────────────

// ✅ 정답 2-1
function StatusBadge({ status = 'default', children }) {
  return (
    <span className={`badge badge-${status}`}>{children}</span>
  );
}

function Problem2() {
  const [selectedVariant, setSelectedVariant] = useState('primary');

  return (
    <div className="exercise">
      <h3>문제 2: CSS className으로 스타일링</h3>

      <p style={{ marginTop: '8px' }}>StatusBadge에 className을 적용하세요:</p>
      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
        <StatusBadge status="active">활성</StatusBadge>
        <StatusBadge status="inactive">비활성</StatusBadge>
        <StatusBadge status="pending">대기중</StatusBadge>
        <StatusBadge>기본</StatusBadge>
      </div>

      <div style={{ marginTop: '24px' }}>
        <p>버튼 variant를 선택하세요:</p>
        <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
          {['primary', 'secondary', 'danger'].map((v) => (
            <button key={v} onClick={() => setSelectedVariant(v)}>
              {v}
            </button>
          ))}
        </div>

        {/* ✅ 정답 2-2 */}
        <button className={`styled-btn styled-btn-${selectedVariant}`} style={{ marginTop: '12px' }}>
          현재: {selectedVariant}
        </button>
      </div>

      <div style={{ marginTop: '24px' }}>
        <p>조건부 클래스를 삼항 연산자로 적용해보세요:</p>
        <TodoItemDemo />
      </div>
    </div>
  );
}

function TodoItemDemo() {
  const [todos, setTodos] = useState([
    { id: 1, text: '인라인 스타일 배우기', done: true },
    { id: 2, text: 'CSS className 배우기', done: false },
    { id: 3, text: 'CSS Modules 배우기', done: false },
  ]);

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  return (
    <div style={{ marginTop: '8px' }}>
      {todos.map((todo) => (
        // ✅ 정답 2-3
        <div
          key={todo.id}
          className={`todo-item ${todo.done ? 'todo-done' : ''}`}
          onClick={() => toggleTodo(todo.id)}
          style={{ cursor: 'pointer' }}
        >
          {todo.done ? '✅' : '⬜'} {todo.text}
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: CSS Modules 사용하기
// ─────────────────────────────────────────────
function Problem3() {
  const [isHighlighted, setIsHighlighted] = useState(false);

  return (
    <div className="exercise">
      <h3>문제 3: CSS Modules 사용하기</h3>
      <p>Practice7.module.css에 정의된 스타일을 적용해보세요.</p>

      {/* ✅ 정답 3-1 */}
      <div className={styles.card} style={{ marginTop: '12px' }}>
        <h4>CSS Modules 카드</h4>
        <p>이 카드에 styles.card 클래스를 적용해보세요.</p>
      </div>

      {/* ✅ 정답 3-2 */}
      <button className={styles.moduleBtn} style={{ marginTop: '12px' }}>CSS Modules 버튼</button>

      {/* ✅ 정답 3-3 */}
      <div style={{ marginTop: '16px' }}>
        <button onClick={() => setIsHighlighted((prev) => !prev)}>
          하이라이트 {isHighlighted ? 'OFF' : 'ON'}
        </button>
        <div className={`${styles.card} ${isHighlighted ? styles.cardHighlighted : ''}`} style={{ marginTop: '8px' }}>
          <h4>조건부 CSS Modules</h4>
          <p>하이라이트 버튼을 눌러보세요!</p>
        </div>
      </div>

      <div style={{ marginTop: '16px', padding: '12px', background: 'var(--code-bg)', borderRadius: '8px' }}>
        <p><strong>CSS Modules의 장점:</strong></p>
        <p>브라우저 개발자 도구(F12)에서 클래스명을 확인해보세요.</p>
        <p>.card 대신 .Practice7_card__xxxx 같은 고유한 이름으로 변환되어 있어요!</p>
      </div>
    </div>
  );
}

export default Practice7;
