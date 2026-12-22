export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Explore idea.ai models and tools",
    "ko": "idea.ai 모델과 기능 탐색",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Test Seedance, Kling, Nano Banana, and 3D tools.",
      "Document standout creator workflows across video, image, audio, and 3D."
    ],
    "stepsKo": [
      "Seedance와 Kling 등 핵심 생성 기능을 써봅니다.",
      "영상·이미지·오디오·3D별 크리에이터 추천 시연을 정리합니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "affiliate-tracking",
    "phase": 0,
    "start": 1,
    "end": 6,
    "kind": "building",
    "en": "Set up Awin and link tracking",
    "ko": "Awin 및 제휴 링크 트래킹 구축",
    "channels": [
      "analytics",
      "product",
      "docs"
    ],
    "steps": [
      "Configure creator referral links and PostHog events.",
      "Verify UTM parameters, Awin postbacks, and trial-to-paid attribution."
    ],
    "stepsKo": [
      "크리에이터 추천 링크와 PostHog 이벤트를 연결합니다.",
      "UTM 파라미터, Awin 포스트백, 유료 전환 귀속을 검증합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "creator-brief-kit",
    "phase": 0,
    "start": 4,
    "end": 10,
    "kind": "documentation",
    "en": "Write creator brief and rate card",
    "ko": "크리에이터 브리프와 단가표 작성",
    "channels": [
      "docs",
      "gmail",
      "product"
    ],
    "steps": [
      "Prepare outreach templates, briefs, and payout tiers.",
      "Include clear trial coin disclosures and deliverables checklists."
    ],
    "stepsKo": [
      "아웃리치 템플릿, 브리프, 보상 티어를 정리합니다.",
      "체험 코인 안내 문구와 산출물 체크리스트를 포함합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "competitor-creator-audit",
    "phase": 0,
    "start": 2,
    "end": 7,
    "kind": "research",
    "en": "Audit rival AI creator programs",
    "ko": "경쟁 AI 크리에이터 프로그램 분석",
    "channels": [
      "youtube",
      "tiktok",
      "docs"
    ],
    "steps": [
      "Benchmark creator rates, hooks, and affiliate terms.",
      "Map top AI video and design sponsors across YouTube and TikTok."
    ],
    "stepsKo": [
      "경쟁사의 크리에이터 단가와 제휴 조건을 비교합니다.",
      "유튜브와 틱톡의 주요 AI 툴 스폰서십 패턴을 수집합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "crm-outreach-pipeline",
    "phase": 0,
    "start": 4,
    "end": 12,
    "kind": "planning",
    "en": "Build daily creator CRM pipeline",
    "ko": "일간 크리에이터 CRM 파이프라인 세팅",
    "channels": [
      "docs",
      "gmail",
      "slack"
    ],
    "steps": [
      "Track prospects from outreach to signed deal stages.",
      "Set daily pitch quotas, follow-up cadence, and approval SLA tags."
    ],
    "stepsKo": [
      "발굴부터 계약 완료까지 단계별 파이프라인을 구성합니다.",
      "일일 제안 목표량, 팔로업 주기, 승인 기한 태그를 설정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview",
      "competitor-creator-audit"
    ]
  },
  {
    "id": "youtube-creator-seeding",
    "phase": 1,
    "start": 8,
    "end": 35,
    "kind": "seeding",
    "en": "Seed YouTube AI tool reviewers",
    "ko": "유튜브 AI 리뷰어 시딩 및 섭외",
    "channels": [
      "youtube",
      "gmail",
      "product"
    ],
    "steps": [
      "Pitch YouTube creators on multi-model workflows.",
      "Send tailored video demo angles with Seedance 2.5 and Kling 4.0 access."
    ],
    "stepsKo": [
      "유튜브 크리에이터에게 멀티모델 워크플로를 제안합니다.",
      "Seedance 2.5와 Kling 4.0 체험 계정을 포함한 맞춤 제안을 보냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-brief-kit",
      "crm-outreach-pipeline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "tiktok-ig-shortform-push",
    "phase": 1,
    "start": 8,
    "end": 38,
    "kind": "video",
    "en": "Launch TikTok and Reels creator push",
    "ko": "틱톡과 릴스 숏폼 크리에이터 공략",
    "channels": [
      "tiktok",
      "instagram",
      "gmail"
    ],
    "steps": [
      "Outreach short-form creators for visual AI demos.",
      "Source fast-turning Shorts, Reels, and TikTok tutorial creators daily."
    ],
    "stepsKo": [
      "틱톡과 릴스 크리에이터에게 영상 데모를 제안합니다.",
      "시각적 변화가 빠른 숏폼 튜토리얼 크리에이터를 매일 섭외합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-brief-kit",
      "crm-outreach-pipeline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "x-ai-community-outreach",
    "phase": 1,
    "start": 12,
    "end": 42,
    "kind": "seeding",
    "en": "Pitch X AI builders and curators",
    "ko": "X AI 빌더와 큐레이터 아웃리치",
    "channels": [
      "x",
      "gmail",
      "chatgpt"
    ],
    "steps": [
      "Send tailored pitches to X AI demo creators daily.",
      "Target prompt engineers and AI showcase threads for affiliate links."
    ],
    "stepsKo": [
      "X의 AI 데모 크리에이터에게 매일 맞춤 제안을 보냅니다.",
      "프롬프트 공유 계정과 AI 비교 스레드 운영자를 집중 공략합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "competitor-creator-audit",
      "crm-outreach-pipeline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "outreach-automation-test",
    "phase": 1,
    "start": 10,
    "end": 24,
    "kind": "testing",
    "en": "Test AI outreach hook variants",
    "ko": "AI 아웃리치 메시지 문구 테스트",
    "channels": [
      "gmail",
      "claude",
      "analytics"
    ],
    "steps": [
      "Compare reply rates across three pitch angles.",
      "Use AI outreach automation to score subject lines and follow-up timing."
    ],
    "stepsKo": [
      "세 가지 제안 문구의 답장률과 전환율을 비교합니다.",
      "AI 자동화 도구로 제목과 팔로업 시점별 응답률을 검증합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "crm-outreach-pipeline",
      "creator-brief-kit"
    ]
  },
  {
    "id": "awin-affiliate-recruiting",
    "phase": 1,
    "start": 15,
    "end": 50,
    "kind": "partner",
    "en": "Recruit Awin affiliates and agencies",
    "ko": "Awin 어필리에이트 및 에이전시 영입",
    "channels": [
      "gmail",
      "docs",
      "analytics"
    ],
    "steps": [
      "Onboard performance affiliates and talent agencies.",
      "Expand publisher recruitment across AI tool roundups and creator networks."
    ],
    "stepsKo": [
      "퍼포먼스 어필리에이트와 에이전시를 영입합니다.",
      "AI 툴 리뷰 매체와 MCN·탤런트 에이전시 파트너십을 넓힙니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "affiliate-tracking",
      "competitor-creator-audit"
    ],
    "repeatEvery": 14
  },
  {
    "id": "seedance-kling-launch-wave",
    "phase": 1,
    "start": 22,
    "end": 48,
    "kind": "campaign",
    "en": "Run Seedance and Kling creator wave",
    "ko": "Seedance와 Kling 모델 캠페인",
    "channels": [
      "youtube",
      "tiktok",
      "x"
    ],
    "steps": [
      "Coordinate creator drops for new video AI models.",
      "Align embargoed creator access with marketing launch windows."
    ],
    "stepsKo": [
      "신규 영상 AI 모델에 맞춘 동시 캠페인을 진행합니다.",
      "마케팅 런칭 일정에 맞춰 크리에이터 사전 체험과 업로드를 조율합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "youtube-creator-seeding",
      "tiktok-ig-shortform-push"
    ]
  },
  {
    "id": "deal-desk-negotiation",
    "phase": 2,
    "start": 15,
    "end": 45,
    "kind": "conversion",
    "en": "Close creator deals and rate terms",
    "ko": "크리에이터 단가 협상과 계약 체결",
    "channels": [
      "gmail",
      "docs",
      "slack"
    ],
    "steps": [
      "Negotiate flat fees, commissions, and deliverables.",
      "Handle pricing objections with hybrid CPA and Awin rev-share tiers."
    ],
    "stepsKo": [
      "고정비, 커미션, 산출물 조건을 협상해 체결합니다.",
      "단가 이견을 고정비+Awin 성과 수수료 하이브리드 조건으로 해결합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "affiliate-tracking",
      "creator-brief-kit"
    ],
    "repeatEvery": 7
  },
  {
    "id": "partner-onboarding-sprint",
    "phase": 2,
    "start": 18,
    "end": 55,
    "kind": "partner",
    "en": "Get signed partners live on time",
    "ko": "계약 파트너 온보딩 및 콘텐츠 발행",
    "channels": [
      "product",
      "slack",
      "docs"
    ],
    "steps": [
      "Ship product access, links, and launch approvals.",
      "Coordinate script review and publishing dates with internal launch leads."
    ],
    "stepsKo": [
      "제품 권한, 트래킹 링크, 검수 일정을 챙겨 발행합니다.",
      "마케팅 및 런칭 팀과 원고 검수·업로드 일정을 실시간 조율합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "deal-desk-negotiation",
      "affiliate-tracking"
    ],
    "repeatEvery": 7
  },
  {
    "id": "nano-banana-video-showcases",
    "phase": 2,
    "start": 30,
    "end": 60,
    "kind": "video",
    "en": "Co-produce Nano Banana creator demos",
    "ko": "Nano Banana 크리에이터 데모 제작",
    "channels": [
      "youtube",
      "instagram",
      "product"
    ],
    "steps": [
      "Guide creators to showcase image-to-video flows.",
      "Bundle Nano Banana 2 character consistency with Kling 4.0 motion clips."
    ],
    "stepsKo": [
      "이미지-영상 연계 워크플로 데모 제작을 지원합니다.",
      "Nano Banana 2 캐릭터 일관성과 Kling 4.0 영상 생성을 결합해 시연합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "partner-onboarding-sprint",
      "tiktok-ig-shortform-push"
    ]
  },
  {
    "id": "dormant-partner-activation",
    "phase": 2,
    "start": 28,
    "end": 64,
    "kind": "growth",
    "en": "Activate dormant affiliate partners",
    "ko": "휴면 어필리에이트 파트너 재활성화",
    "channels": [
      "gmail",
      "analytics",
      "product"
    ],
    "steps": [
      "Re-engage signed partners who have not posted yet.",
      "Send quick-start briefs and fresh model hooks to unblock first posts."
    ],
    "stepsKo": [
      "가입 후 미발행 파트너에게 신규 훅을 제안합니다.",
      "바로 쓸 수 있는 숏폼 브리프와 최신 모델 소식으로 첫 발행을 유도합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "partner-onboarding-sprint",
      "affiliate-tracking"
    ],
    "repeatEvery": 14
  },
  {
    "id": "landing-offer-split-test",
    "phase": 2,
    "start": 36,
    "end": 68,
    "kind": "testing",
    "en": "Test creator landing and trial offers",
    "ko": "크리에이터 유입 랜딩과 체험 오퍼 테스트",
    "channels": [
      "product",
      "analytics",
      "docs"
    ],
    "steps": [
      "Test coin bonus and trial framing for traffic.",
      "Measure trial-to-paid conversion across model-specific landing pages."
    ],
    "stepsKo": [
      "제휴 유입 랜딩의 코인 보너스 문구를 실험합니다.",
      "모델별 전용 랜딩과 일반 홈 랜딩의 유료 전환율을 비교합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "affiliate-tracking",
      "deal-desk-negotiation"
    ]
  },
  {
    "id": "weekly-pipeline-monitoring",
    "phase": 3,
    "start": 18,
    "end": 74,
    "kind": "monitoring",
    "en": "Monitor outreach and live campaign KPIs",
    "ko": "주간 파이프라인과 캠페인 성과 점검",
    "channels": [
      "analytics",
      "slack",
      "docs"
    ],
    "steps": [
      "Review pitches, signups, and CPA every week.",
      "Flag stalled negotiations and reallocate budget toward high-ROAS channels."
    ],
    "stepsKo": [
      "매주 아웃리치, 가입자 수, CPA를 점검합니다.",
      "지연 중인 협상을 정리하고 고효율 채널에 예산을 재배분합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "crm-outreach-pipeline",
      "affiliate-tracking"
    ],
    "repeatEvery": 7
  },
  {
    "id": "attribution-commission-audit",
    "phase": 3,
    "start": 45,
    "end": 84,
    "kind": "analytics",
    "en": "Audit attribution and payout tiers",
    "ko": "전환 기여도와 커미션 티어 정산 분석",
    "channels": [
      "analytics",
      "docs",
      "product"
    ],
    "steps": [
      "Tie creator codes to paid plans and renewals.",
      "Adjust Awin commission tiers based on subscription retention and LTV."
    ],
    "stepsKo": [
      "크리에이터 코드별 유료 구독과 유지율을 분석합니다.",
      "구독 유지율과 매출 기여도에 맞춰 Awin 커미션 티어를 최적화합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-pipeline-monitoring",
      "dormant-partner-activation"
    ],
    "repeatEvery": 14
  },
  {
    "id": "repeat-collab-scale-loop",
    "phase": 3,
    "start": 45,
    "end": 88,
    "kind": "experiment",
    "en": "Scale repeat deals with top creators",
    "ko": "상위 성과 크리에이터와 반복 협업 확대",
    "channels": [
      "youtube",
      "tiktok",
      "gmail"
    ],
    "steps": [
      "Pitch new models and retainers to top earners.",
      "Convert top 20 percent of partners into multi-month ambassador packages."
    ],
    "stepsKo": [
      "고효율 파트너에게 신규 모델 리테이너를 제안합니다.",
      "상위 20% 성과 크리에이터를 다회차 앰배서더 계약으로 전환합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "seedance-kling-launch-wave",
      "dormant-partner-activation"
    ],
    "repeatEvery": 30
  }
];

const roadmapVersion = "20261222-idea-ai-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'idea-ai-growth-strategy-v1';
    const revisionKey = 'idea-ai-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Hands-on walkthrough of idea.ai core tools (Seedance 2.5, Kling 4.0, Nano Banana 2, audio, and 3D generators) to identify demo hooks that resonate with creators.",
    "briefKo": "idea.ai 핵심 모델(Seedance 2.5, Kling 4.0, Nano Banana 2, 오디오·3D)을 직접 체험해 크리에이터에게 어필할 데모 포인트를 도출합니다.",
    "kpi": "5 model-specific creator demo angles documented",
    "kpiKo": "모델별 크리에이터 데모 훅 5종 정리 완료",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "affiliate-tracking": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Implement Awin tracking integration, custom creator referral links, and PostHog funnel events from landing view to paid subscription.",
    "briefKo": "Awin 제휴 트래킹, 크리에이터별 추천 링크, 랜딩부터 유료 결제까지의 PostHog 퍼널 이벤트를 구축합니다.",
    "kpi": "100% referral links and Awin postbacks verified",
    "kpiKo": "추천 링크 및 Awin 포스트백 100% 정상 검증",
    "gate": "No live creator spend before end-to-end attribution QA passes.",
    "gateKo": "전환 귀속 QA 통과 전 유료 집행 금지",
    "url": "/market-research/opportunities"
  },
  "creator-brief-kit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Standardize creator briefs, rate cards, commission tiers, and clear trial/coin messaging so partners set accurate user expectations.",
    "briefKo": "크리에이터 브리프, 단가표, 커미션 티어 및 투명한 체험 코인 안내 가이드를 표준화합니다.",
    "kpi": "Brief kit, 3 payout tiers, and FAQ approved",
    "kpiKo": "브리프 키트, 보상 3티어, FAQ 승인 완료",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "competitor-creator-audit": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Analyze how competing AI video and creative suites structure sponsorships, affiliate commissions, and creator hooks across YouTube and TikTok.",
    "briefKo": "경쟁 AI 영상·디자인 플랫폼들의 유튜브·틱톡 스폰서십 단가, 제휴 수수료, 소구 포인트를 벤치마킹합니다.",
    "kpi": "20 competitor sponsorships and affiliate benchmarks logged",
    "kpiKo": "경쟁사 스폰서십 및 제휴 벤치마크 20건 확보",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "crm-outreach-pipeline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Structure the daily outreach CRM covering prospect sourcing, pitch sent, follow-up 1/2/3, negotiation, signed, onboarding, and live stages.",
    "briefKo": "발굴, 1차 제안, 팔로업, 협상, 계약, 온보딩, 발행 단계를 관리하는 일간 CRM 파이프라인을 구축합니다.",
    "kpi": "CRM live with 200+ tagged creator prospects",
    "kpiKo": "200명+ 태그된 크리에이터 CRM 가동",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "youtube-creator-seeding": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run daily outreach to YouTube AI educators, video editors, and Creative Fabrica-adjacent design channels for dedicated reviews and integrations.",
    "briefKo": "유튜브 AI 튜토리얼, 영상 편집, 디자인 툴 리뷰 채널을 매일 발굴해 전용 리뷰 및 중간 삽입 협업을 제안합니다.",
    "kpi": "25+ qualified YouTube creator pitches/week, >=15% reply rate",
    "kpiKo": "주간 유튜브 제안 25건+, 답장률 15% 이상",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "tiktok-ig-shortform-push": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Recruit high-velocity TikTok and Instagram Reels creators producing viral before/after AI video and image transformations.",
    "briefKo": "바이럴 비포/애프터 AI 영상·이미지 변환을 다루는 틱톡 및 인스타그램 릴스 크리에이터를 집중 섭외합니다.",
    "kpi": "30+ short-form pitches/week, 8+ live clips/month",
    "kpiKo": "주간 숏폼 제안 30건+, 월간 라이브 클립 8건+",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "x-ai-community-outreach": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Engage X AI artists, prompt curators, and workflow thread authors with early model access and recurring affiliate payouts.",
    "briefKo": "X의 AI 아티스트, 프롬프트 큐레이터, 워크플로 스레드 작성자에게 신규 모델 선체험과 어필리에이트 수익을 제안합니다.",
    "kpi": "20+ X creator pitches/week, 5+ active threads/month",
    "kpiKo": "주간 X 제안 20건+, 월간 스레드 협업 5건+",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "outreach-automation-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Use AI-assisted personalization and automated follow-up sequences to A/B test value props (model consolidation vs commission upside).",
    "briefKo": "AI 맞춤화 및 자동 팔로업 시퀀스를 활용해 제안 소구점(모델 통합 가치 vs 수익 쉐어)을 A/B 테스트합니다.",
    "kpi": "+25% positive reply rate vs baseline template",
    "kpiKo": "기존 템플릿 대비 긍정 회신율 25% 개선",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "awin-affiliate-recruiting": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Recruit SaaS review publishers, comparison blogs, and talent agencies through Awin and direct outreach to build always-on affiliate volume.",
    "briefKo": "Awin 네트워크 및 직접 아웃리치를 통해 AI 리뷰 매체, 비교 블로그, 탤런트 에이전시를 상시 제휴사로 영입합니다.",
    "kpi": "25+ Awin affiliates and 3+ agencies onboarded",
    "kpiKo": "Awin 어필리에이트 25곳+ 및 에이전시 3곳+ 온보딩",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "seedance-kling-launch-wave": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Coordinate a synchronized multi-creator launch wave highlighting Seedance 2.5 and Kling 4.0 video generation inside idea.ai.",
    "briefKo": "idea.ai 내 Seedance 2.5와 Kling 4.0 영상 생성 기능을 집중 조명하는 동시 다발 크리에이터 런칭 캠페인을 운영합니다.",
    "kpi": "12+ coordinated launch posts, 1,500+ attributed signups",
    "kpiKo": "런칭 동시 발행 12건+, 기여 가입 1,500건+",
    "gate": "Creative briefs and model demo assets finalized 5 days prior.",
    "gateKo": "런칭 5일 전 브리프 및 데모 자산 확정 필수",
    "url": "/market-research/opportunities"
  },
  "deal-desk-negotiation": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Own commercial deal structuring: evaluate creator view-to-signup economics, handle rate objections, and lock in favorable CPA/hybrid contracts.",
    "briefKo": "조회수 대비 가입 효율을 산정하고 단가 이견을 조율해 유리한 CPA 및 하이브리드 계약을 체결합니다.",
    "kpi": "15+ signed creator contracts within target CPA",
    "kpiKo": "목표 CPA 이내 크리에이터 계약 15건+ 체결",
    "gate": "Deals above $2,500 flat fee require blended CPA guardrail.",
    "gateKo": "고정비 $2,500 초과 계약 시 혼합 CPA 가드레일 충족 필요",
    "url": "/creator-scout"
  },
  "partner-onboarding-sprint": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Deliver product credits, tracking links, and review feedback quickly while coordinating with internal launch teams so every signed deal goes live on schedule.",
    "briefKo": "제품 크레딧, 트래킹 링크, 검수 피드백을 신속히 전달하고 런칭 팀과 조율해 계약 건이 제때 발행되게 합니다.",
    "kpi": ">=90% of signed deals published on agreed date",
    "kpiKo": "계약 건의 90% 이상 합의 일정 내 라이브 완료",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "nano-banana-video-showcases": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Co-create visual storytelling tutorials pairing Nano Banana 2 image editing with Kling 4.0 or Seedance 2.5 animation.",
    "briefKo": "Nano Banana 2 이미지 편집과 Kling 4.0·Seedance 2.5 영상화를 결합한 스토리텔링 튜토리얼 제작을 지원합니다.",
    "kpi": "8+ Nano Banana multi-tool creator videos published",
    "kpiKo": "Nano Banana 연계 멀티툴 영상 8편+ 발행",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  },
  "dormant-partner-activation": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Identify signed affiliates and creators with zero clicks or delayed drafts and re-activate them with plug-and-play scripts and model bonuses.",
    "briefKo": "가입 후 클릭이나 발행이 없는 휴면 어필리에이트에게 즉시 활용 가능한 스크립트와 신규 모델 보너스를 제안해 활성화합니다.",
    "kpi": "35% of dormant signed partners publish first link",
    "kpiKo": "휴면 계약 파트너의 35% 첫 게시물 발행 전환",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "landing-offer-split-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Split-test creator referral landing pages comparing model-specific hero demos and transparent trial coin allowances to maximize paid conversion.",
    "briefKo": "크리에이터 유입 랜딩에서 모델별 맞춤 데모와 투명한 체험 코인 안내를 테스트해 유료 구독 전환율을 높입니다.",
    "kpi": "+15% trial-to-paid conversion on creator traffic",
    "kpiKo": "크리에이터 유입의 유료 전환율 15% 개선",
    "gate": "Minimum 1,000 sessions per variant before calling winner.",
    "gateKo": "안당 최소 1,000세션 확보 후 승자 확정",
    "url": "/market-research/opportunities"
  },
  "weekly-pipeline-monitoring": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Run weekly funnel reviews across outreach volume, reply rate, signed deals, live content, sign-ups, subscriptions, and revenue.",
    "briefKo": "아웃리치 발송량, 답장률, 계약, 발행, 가입, 유료 구독, 매출까지 주간 단위 퍼널 성과를 점검합니다.",
    "kpi": "Weekly KPI scorecard delivered every Monday",
    "kpiKo": "매주 월요일 주간 KPI 스코어카드 공유",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "attribution-commission-audit": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Audit creator-level subscription revenue, refund rates, and Awin payout tiers to double down on top-ROI partners and prune low performers.",
    "briefKo": "크리에이터별 구독 매출, 환불률, Awin 정산 티어를 분석해 고효율 파트너 투자를 늘리고 저효율 딜을 정리합니다.",
    "kpi": "Net ROAS >=2.5x across active creator cohort",
    "kpiKo": "활성 크리에이터 코호트 순 ROAS 2.5배 이상 달성",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "repeat-collab-scale-loop": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn top-performing one-off creators into repeat monthly collaborators pitched on every new model release and Creative Fabrica crossover angle.",
    "briefKo": "성과가 검증된 단발성 크리에이터에게 신규 모델 출시마다 반복 협업 및 월간 리테이너 계약을 제안해 복리 성장을 만듭니다.",
    "kpi": ">=40% of profitable creators booked for repeat drops",
    "kpiKo": "수익성 검증 크리에이터의 40% 이상 반복 협업 전환",
    "gate": "",
    "gateKo": "",
    "url": "/creator-scout"
  }
};
