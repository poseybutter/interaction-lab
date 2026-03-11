/**
 * 인터랙션 가이드 표준값 (디자이너–퍼블리셔 공용)
 * - 가이드 페이지 문서화 + 데모 랩에서 "강도" 프리셋 등으로 사용
 */

/** 표준 강도(속도): 이름 → duration(ms) */
export const STANDARD_SPEED = {
  fast: { label: "빠름", duration: 300 },
  base: { label: "기본", duration: 550 },
  slow: { label: "느림", duration: 900 }
};

/** 표준 easing 세트 (이름 → CSS cubic-bezier 또는 키워드) */
export const STANDARD_EASING = {
  default: { label: "기본", value: "cubic-bezier(0.4, 0, 0.2, 1)" },
  emphasis: { label: "강조", value: "cubic-bezier(0.2, 0, 0, 1)" },
  natural: { label: "자연스러움", value: "cubic-bezier(0.4, 0, 0.6, 1)" }
};

/** 모션 역할 (Enter/Exit/Transition/Interaction) — 라벨·문서용 */
export const MOTION_ROLES = {
  enter: "등장",
  exit: "퇴장",
  transition: "전환",
  interaction: "상호작용"
};
