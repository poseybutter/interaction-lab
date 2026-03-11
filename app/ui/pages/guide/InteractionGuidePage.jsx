import React from "react";
import { Link } from "react-router-dom";
import { STANDARD_SPEED } from "../../../constants/interactionGuide.js";

/**
 * 인터랙션 표준 용어·전달 방식 가이드 (사전)
 * - 디자이너–퍼블리셔가 같은 단어를 쓰도록
 * - 데모(Demo)에서 쓰는 모션/트리거/대상/강도와 1:1 대응
 */
export function InteractionGuidePage() {
  return (
    <div className="guide-page krds-typography">
      <header className="guide-header lab-mb-5">
        <h1 className="guide-title">인터랙션 가이드 사전</h1>
        <p className="guide-desc">
          데모에서 쓰는 모션·트리거·대상을 설명합니다. 디자이너가 “이건 fade-enter다”처럼 말할 수 있게, 퍼블리셔는 “트리거/대상/강도”만 받으면 구현할 수 있게 하는 게 목표입니다.
        </p>
      </header>

      <section className="guide-section lab-mb-5" aria-labelledby="sec-structure">
        <h2 id="sec-structure">1. 인터랙션 표준 구조 (통일성)</h2>
        <p>모든 인터랙션은 <strong>이름으로 식별</strong>하고, 디자이너–퍼블리셔가 <strong>같은 단어</strong>를 씁니다. 숫자(속도·easing)는 표준값을 쓰고, 필요 시만 조정합니다.</p>

        <h3>① 이름 통일 (행동 기준)</h3>
        <ul>
          <li><strong>행동(변형)</strong>: fade / slide / scale / rotate / stagger 등</li>
          <li><strong>역할</strong>: 등장(enter) / 퇴장(exit) / 전환(transition) / 상호작용(interaction)</li>
        </ul>
        <p>조합 예: <code>fade-enter</code>, <code>slide-up-enter</code>, <code>scale-hover</code>, <code>fade-slide-exit</code></p>

        <h3>② 숫자 기준 통일</h3>
        <ul>
          <li><strong>duration</strong>: 빠름 / 보통 / 느림 → 실제 ms 값으로 고정 (아래 표준값 참고)</li>
          <li><strong>easing</strong>: 기본 / 강조 / 자연스러움 등 세트 정의</li>
        </ul>

        <h3>③ 적용 단위 통일</h3>
        <ul>
          <li>단일 요소</li>
          <li>리스트(반복) — stagger로 순서 재생</li>
          <li>섹션 단위</li>
        </ul>
      </section>

      <section className="guide-section lab-mb-5" aria-labelledby="sec-minimum">
        <h2 id="sec-minimum">2. 디자이너가 적어주면 좋은 최소 정보 (4가지)</h2>
        <p>“예쁜 설명”보다 <strong>판단 안 해도 되는 정보</strong>가 중요합니다. 아래 4가지만 있으면 구현 난이도가 줄어듭니다.</p>
        <ol>
          <li><strong>언제 시작하는가</strong> — on load / on scroll / hover / click</li>
          <li><strong>무엇이 움직이는가</strong> — 대상 요소 (단일 / 그룹 / 순차)</li>
          <li><strong>어떻게 움직이는가</strong> — 이동 방향, opacity/scale 변화 여부</li>
          <li><strong>어느 정도로</strong> — 빠름 / 기본 / 강조 (표준값에 매핑)</li>
        </ol>
      </section>

      <section className="guide-section lab-mb-5" aria-labelledby="sec-handoff">
        <h2 id="sec-handoff">3. 디자이너 → 퍼블리셔 전달, 가장 편한 순서</h2>
        <p>퍼블리셔 입장에서 편한 순서: <strong>모션 이름 → 트리거 → 대상 → 강도(·특이사항)</strong></p>

        <div className="guide-example lab-mt-3">
          <h4>이상적인 전달 예시</h4>
          <pre className="guide-code">
{`모션: fade-enter / 기본
트리거: scroll
대상: 카드 리스트
특이사항: 순차(stagger)`}
          </pre>
          <p className="guide-note">이 한 블록만 있으면 Demo 랩에서 “fade + scroll + 카드 리스트 + stagger”로 바로 세팅 가능합니다.</p>
        </div>

        <h3>데모와의 대응</h3>
        <ul>
          <li><strong>모션</strong> → Demo의 프리셋 (fade / scale / rotate / drawSvg 등) + vars(속도·easing)</li>
          <li><strong>트리거</strong> → 즉시(immediate) / 스크롤(scroll) / 클릭(click)</li>
          <li><strong>대상</strong> → 대상 선택자 (단일 요소 또는 리스트)</li>
          <li><strong>강도·특이사항</strong> → duration, easing, stagger 옵션</li>
        </ul>
      </section>

      <section className="guide-section lab-mb-5" aria-labelledby="sec-speed">
        <h2 id="sec-speed">4. 표준 강도 (속도) 참고</h2>
        <p>디자이너가 “느리게”라고 말하지 않아도, “기본” “빠름” 같은 표준 이름만 써도 되게 하기 위한 참고값입니다. 데모에서 강도 프리셋으로 쓸 수 있습니다.</p>
        <table className="guide-table krds-table">
          <thead>
            <tr>
              <th>이름</th>
              <th>duration (참고)</th>
              <th>용도</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>{STANDARD_SPEED.fast.label}</td><td>{STANDARD_SPEED.fast.duration}ms</td><td>버튼·호버 등 반응 강조</td></tr>
            <tr><td>{STANDARD_SPEED.base.label}</td><td>{STANDARD_SPEED.base.duration}ms</td><td>등장·전환 일반</td></tr>
            <tr><td>{STANDARD_SPEED.slow.label}</td><td>{STANDARD_SPEED.slow.duration}ms</td><td>분위기·강조 등장</td></tr>
          </tbody>
        </table>
      </section>

      <section className="guide-section lab-mb-5" aria-labelledby="sec-real">
        <h2 id="sec-real">5. 자주 쓰는 모션과 “시안에 없는데 퍼블이 채우는 것”</h2>
        <p>다음처럼 <strong>디자인 시안에는 없는데 퍼블리셔가 매번 판단해서 채우는 요소</strong>가 많을수록, 위 표준화가 필요해집니다.</p>
        <ul>
          <li><strong>스크롤 진입</strong> — 언제 시작할지(visibleRatio), 한 번만 재생할지(playOnce)</li>
          <li><strong>리스트 stagger</strong> — 간격(delay), 순서(staggerFrom: 1→2→3 / 가운데→양쪽 등)</li>
          <li><strong>hover</strong> — hover 범위, focus 상태 정의</li>
          <li><strong>탭·전환</strong> — height auto 처리, opacity 전환 방식</li>
        </ul>
        <p>데모 랩에서는 트리거(스크롤/클릭/즉시), 대상 선택자, stagger 옵션을 직접 바꿔보며 위 값들을 실험할 수 있습니다.</p>
      </section>

      <section className="guide-section lab-mb-5" aria-labelledby="sec-next">
        <h2 id="sec-next">다음 단계</h2>
        <p>
          <Link to="/demo">Demo</Link>에서 프리셋(fade / scale / rotate / drawSvg)을 고르고, 트리거·대상·강도(stagger 포함)를 설정해 보세요. 이 가이드의 “모션 / 트리거 / 대상 / 특이사항”과 1:1로 맞춰져 있습니다.
        </p>
      </section>
    </div>
  );
}
