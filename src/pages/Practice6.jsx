import { useState } from 'react';

// ─────────────────────────────────────────────
// 실습 6: 컴포넌트 재사용하기 — 정답
// ─────────────────────────────────────────────

function Practice6() {
  return (
    <div className="page">
      <h1>실습 6: 컴포넌트 재사용하기</h1>
      <p className="page-subtitle">챕터 9. 컴포넌트 재사용하기 학습 후</p>

      <Problem1 />
      <hr style={{ margin: '32px 0' }} />
      <Problem2 />
      <hr style={{ margin: '32px 0' }} />
      <Problem3 />
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 1: 반복 코드를 컴포넌트로 추출하기
// ─────────────────────────────────────────────

// ✅ 정답 1-1
function ProductCard({ name, price, description, onSale = false }) {
  return (
    <div className="practice-card">
      <h4>{name}</h4>
      <p>₩{price.toLocaleString()}</p>
      <p>{description}</p>
      {onSale && <p>🏷️ 할인 중!</p>}
    </div>
  );
}

function Problem1() {
  return (
    <div className="exercise">
      <h3>문제 1: 반복 코드를 컴포넌트로 추출하기</h3>
      <p>아래의 반복되는 코드를 ProductCard 컴포넌트로 바꿔보세요.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '16px' }}>
        {/* ✅ 정답 1-2 */}
        <ProductCard name="맥북 프로" price={2490000} description="최신 M4 칩 탑재 노트북" />
        <ProductCard name="아이패드 에어" price={929000} description="가성비 태블릿의 정석" onSale />
        <ProductCard name="에어팟 프로" price={349000} description="노이즈 캔슬링 이어폰" onSale />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 2: 배열 데이터 + map으로 자동 렌더링
// ─────────────────────────────────────────────

// ✅ 정답 2-1
function MemberCard({ name, role, team, isLeader = false }) {
  return (
    <div className="practice-card">
      <h4>{name}{isLeader && ' ⭐'}</h4>
      <p>{role}</p>
      <p>{team}</p>
    </div>
  );
}

function Problem2() {
  const members = [
    { id: 1, name: '김리더', role: '프로젝트 매니저', team: '기획팀', isLeader: true },
    { id: 2, name: '이개발', role: '프론트엔드 개발자', team: '개발팀', isLeader: false },
    { id: 3, name: '박디자', role: 'UI 디자이너', team: '디자인팀', isLeader: false },
    { id: 4, name: '최백엔', role: '백엔드 개발자', team: '개발팀', isLeader: true },
    { id: 5, name: '정기획', role: '서비스 기획자', team: '기획팀', isLeader: false },
  ];

  return (
    <div className="exercise">
      <h3>문제 2: 배열 데이터 + map으로 자동 렌더링</h3>
      <p>members 배열을 map으로 순회하며 MemberCard를 렌더링하세요.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '16px' }}>
        {/* ✅ 정답 2-2 */}
        {members.map((member) => (
          <MemberCard
            key={member.id}
            name={member.name}
            role={member.role}
            team={member.team}
            isLeader={member.isLeader}
          />
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// 문제 3: 범용 Alert 컴포넌트 만들기
// ─────────────────────────────────────────────

function getAlertColor(variant) {
  if (variant === 'success') return '#dcfce7';
  if (variant === 'warning') return '#fef9c3';
  if (variant === 'error') return '#fef2f2';
  return '#e0f2fe';
}

// ✅ 정답: Alert 컴포넌트
function Alert({ children, variant = 'info', onClose }) {
  return (
    <div style={{
      padding: '16px',
      borderRadius: '8px',
      backgroundColor: getAlertColor(variant),
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <span>{children}</span>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '18px',
            cursor: 'pointer',
            padding: '0 4px',
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}

function Problem3() {
  const [alerts, setAlerts] = useState([
    { id: 1, variant: 'info', message: '새로운 업데이트가 있습니다.' },
    { id: 2, variant: 'success', message: '저장이 완료되었습니다!' },
    { id: 3, variant: 'warning', message: '저장 공간이 부족합니다.' },
    { id: 4, variant: 'error', message: '네트워크 오류가 발생했습니다.' },
  ]);

  // ✅ 정답 3-2
  function removeAlert(id) {
    setAlerts(alerts.filter((alert) => alert.id !== id));
  }

  return (
    <div className="exercise">
      <h3>문제 3: 범용 Alert 컴포넌트 만들기</h3>
      <p>Alert 컴포넌트를 만들고, variant에 따라 다른 스타일을 적용해보세요.</p>
      <p>✕ 버튼으로 알림을 닫을 수도 있어요!</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
        {/* ✅ 정답 3-3 */}
        {alerts.map((alert) => (
          <Alert
            key={alert.id}
            variant={alert.variant}
            onClose={() => removeAlert(alert.id)}
          >
            {alert.message}
          </Alert>
        ))}
      </div>

      {alerts.length === 0 && (
        <p style={{ marginTop: '16px', color: 'var(--text)' }}>
          모든 알림을 닫았어요! 🎉
        </p>
      )}
    </div>
  );
}

export default Practice6;
