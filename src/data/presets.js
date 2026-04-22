export const PRESETS = [
  { id: 'fadeUp',     label: 'Fade Up',      labelKo: '위로 페이드',      category: 'fade',    emoji: '↑' },
  { id: 'fadeIn',     label: 'Fade In',      labelKo: '페이드 인',        category: 'fade',    emoji: '◎' },
  { id: 'fadeDown',   label: 'Fade Down',    labelKo: '아래로 페이드',    category: 'fade',    emoji: '↓' },
  { id: 'slideLeft',  label: 'Slide Left',   labelKo: '왼쪽 슬라이드',   category: 'slide',   emoji: '←' },
  { id: 'slideRight', label: 'Slide Right',  labelKo: '오른쪽 슬라이드', category: 'slide',   emoji: '→' },
  { id: 'scaleIn',    label: 'Scale In',     labelKo: '확대 진입',        category: 'scale',   emoji: '⊕' },
  { id: 'scaleOut',   label: 'Scale Out',    labelKo: '축소 진입',        category: 'scale',   emoji: '⊖' },
  { id: 'stagger',    label: 'Stagger',      labelKo: '순차 진입',        category: 'stagger', emoji: '≡' },
  { id: 'spring',     label: 'Spring',       labelKo: '스프링',           category: 'special', emoji: '〜' },
  { id: 'flip',       label: 'Flip',         labelKo: '플립',             category: 'special', emoji: '⟳' },
]

export const CATEGORIES = ['전체', 'fade', 'slide', 'scale', 'stagger', 'special']

export const EASING_OPTIONS = [
  { value: 'ease',                            label: 'ease',        desc: '기본' },
  { value: 'ease-in',                         label: 'ease-in',     desc: '가속' },
  { value: 'ease-out',                        label: 'ease-out',    desc: '감속' },
  { value: 'ease-in-out',                     label: 'ease-in-out', desc: '가속→감속' },
  { value: 'linear',                          label: 'linear',      desc: '일정' },
  { value: 'cubic-bezier(0.34,1.56,0.64,1)', label: 'spring',      desc: '탄성' },
]

export const PLAYBACK_OPTIONS = [
  { value: 'single',   label: 'Single',   desc: '단독 실행' },
  { value: 'parallel', label: 'Parallel', desc: '동시 실행' },
  { value: 'serial',   label: 'Serial',   desc: '순차 실행' },
  { value: 'stagger',  label: 'Stagger',  desc: '시차 실행' },
]

export const TRIGGER_OPTIONS = [
  { value: 'manual', label: 'Manual', desc: '수동' },
  { value: 'scroll', label: 'Scroll', desc: '스크롤 진입' },
  { value: 'load',   label: 'Load',   desc: '페이지 로드' },
  { value: 'hover',  label: 'Hover',  desc: '호버 시' },
]

export const PLAY_COUNT_OPTIONS = [
  { value: 1, label: '1×', desc: '1회' },
  { value: 2, label: '2×', desc: '2회' },
  { value: 3, label: '3×', desc: '3회' },
  { value: 0, label: '∞',  desc: '무한' },
]

export const DEFAULT_CONFIG = {
  preset:    'fadeUp',
  duration:  0.6,
  delay:     0.1,
  easing:    'ease-out',
  distance:  30,
  playCount: 1,
  playback:  'single',
  stagger:   0.1,
  trigger:   'manual',
}

export const GUIDE_TERMS = [
  { term: 'Duration',  ko: '재생 시간', desc: '애니메이션이 완료되기까지 걸리는 시간. ms가 아닌 s 단위로 통일합니다.',                                                        example: 'duration: 0.6s',                           rallyNote: 'fast(0.3s) / default(0.6s) / slow(1s) 3단계 강도로 전달 가능' },
  { term: 'Delay',     ko: '시작 지연', desc: '트리거 발생 후 애니메이션이 시작되기까지의 대기 시간.',                                                                          example: 'delay: 0.1s',                              rallyNote: null },
  { term: 'Easing',    ko: '이징 커브', desc: '애니메이션의 속도 변화 곡선. 대부분의 UI에서는 ease-out이 가장 자연스럽습니다.',                                                 example: 'easing: ease-out',                         rallyNote: 'spring은 탄성 있는 바운스 효과' },
  { term: 'Distance',  ko: '이동 거리', desc: '슬라이드/페이드 애니메이션의 시작 위치 오프셋. 방향은 preset이 결정합니다.',                                                     example: 'distance: 30px',                           rallyNote: null },
  { term: 'PlayCount', ko: '재생 횟수', desc: '총 재생 횟수. 반복 횟수가 아닌 총 재생 횟수로 정의합니다. 플랫폼별 해석 차이를 없애기 위한 Rally 철학입니다.',                   example: 'playCount: 1 → 1회 / playCount: 2 → 2회', rallyNote: '반복(repeat)이 아닌 재생(play) 개념' },
  { term: 'Playback',  ko: '재생 방식', desc: '여러 요소 애니메이션의 시퀀싱 방식을 정의합니다.',                                                                               example: 'parallel / serial / stagger',              rallyNote: 'Rally Timeline 개념과 동일' },
  { term: 'Stagger',   ko: '시차 간격', desc: 'playback이 stagger일 때 각 요소 사이의 시간 간격.',                                                                              example: 'stagger: 0.1s',                            rallyNote: null },
  { term: 'Trigger',   ko: '트리거',    desc: '애니메이션을 시작하는 조건.',                                                                                                     example: 'scroll / load / hover / click',            rallyNote: '디자이너가 전달해야 할 최소 정보 중 하나' },
]

export const DESIGNER_CHECKLIST = [
  { num: '01', label: '언제',   desc: '트리거', examples: ['scroll 진입 시', '페이지 load 시', 'hover 시'] },
  { num: '02', label: '무엇이', desc: '대상',   examples: ['.section', '.card-list', '.hero-title'] },
  { num: '03', label: '어떻게', desc: '프리셋', examples: ['fadeUp', 'slideLeft', 'stagger', 'spring'] },
  { num: '04', label: '얼마나', desc: '강도',   examples: ['fast (0.3s)', 'default (0.6s)', 'slow (1.0s)'] },
]
