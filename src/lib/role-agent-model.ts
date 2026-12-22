type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "creator-outreach-loop",
    "name": [
      "Daily Multi-Channel Outreach",
      "일간 멀티채널 크리에이터 아웃리치"
    ],
    "steps": [
      "Prospect creators on YouTube, TikTok, Instagram, and X daily, personalize hooks using AI workflows, and run 3-step CRM follow-ups.",
      "매일 유튜브·틱톡·인스타그램·X에서 크리에이터를 발굴해 AI 워크플로 맞춤 문구로 제안하고 3단계 팔로업을 실행합니다."
    ],
    "measurement": [
      "Track daily pitches sent, positive reply rate, and prospect-to-negotiation conversion.",
      "일일 발송 건수, 긍정 회신율, 발굴 대비 협상 전환율을 추적합니다."
    ],
    "channels": [
      "youtube",
      "tiktok",
      "instagram",
      "x",
      "gmail"
    ]
  },
  {
    "id": "deal-onboarding-loop",
    "name": [
      "Deal Desk & Partner Launch",
      "단가 협상 및 파트너 온보딩 런칭"
    ],
    "steps": [
      "Negotiate hybrid fees and commissions, issue product access, Awin tracking links, and briefs, and clear launch approvals on deadline.",
      "고정비·커미션 조건을 협상해 계약을 체결하고, 제품 권한·Awin 링크·브리프를 발급해 기한 내 검수 및 발행을 완료합니다."
    ],
    "measurement": [
      "Measure negotiation win rate, blended CPA, and on-time content publish rate.",
      "협상 타결률, 혼합 CPA, 약속 일정 내 콘텐츠 발행률을 측정합니다."
    ],
    "channels": [
      "gmail",
      "docs",
      "slack",
      "product"
    ]
  },
  {
    "id": "model-drop-campaign",
    "name": [
      "New AI Model Launch Wave",
      "신규 AI 모델 크리에이터 동시 캠페인"
    ],
    "steps": [
      "Coordinate seeded creator drops around flagship model launches such as Seedance 2.5, Kling 4.0, and Nano Banana 2.",
      "Seedance 2.5, Kling 4.0, Nano Banana 2 등 핵심 AI 모델 출시 시점에 맞춰 크리에이터 동시 시딩 캠페인을 조율합니다."
    ],
    "measurement": [
      "Track launch-week referral visits, first prompt activations, and model-attributed sign-ups.",
      "런칭 주간 추천 유입량, 첫 프롬프트 실행률, 모델별 기여 가입자 수를 추적합니다."
    ],
    "channels": [
      "youtube",
      "tiktok",
      "x",
      "product"
    ]
  },
  {
    "id": "affiliate-attribution-loop",
    "name": [
      "Attribution, Reactivation & Repeat Scale",
      "성과 분석·휴면 활성화·반복 협업 루프"
    ],
    "steps": [
      "Audit PostHog and Awin revenue attribution weekly, reactivate dormant affiliates, and book repeat deals with top-converting creators.",
      "매주 PostHog와 Awin 매출 기여도를 분석해 휴면 제휴사를 재활성화하고 고효율 크리에이터와 반복 협업을 확대합니다."
    ],
    "measurement": [
      "Monitor sign-ups, paid subscriptions, net revenue ROAS, and repeat collaboration share.",
      "가입 수, 유료 구독 전환, 순매출 ROAS, 반복 협업 비중을 모니터링합니다."
    ],
    "channels": [
      "analytics",
      "gmail",
      "product"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "model-drop-campaign",
  "affiliate-tracking": "affiliate-attribution-loop",
  "creator-brief-kit": "deal-onboarding-loop",
  "competitor-creator-audit": "creator-outreach-loop",
  "crm-outreach-pipeline": "creator-outreach-loop",
  "youtube-creator-seeding": "creator-outreach-loop",
  "tiktok-ig-shortform-push": "creator-outreach-loop",
  "x-ai-community-outreach": "creator-outreach-loop",
  "outreach-automation-test": "creator-outreach-loop",
  "awin-affiliate-recruiting": "deal-onboarding-loop",
  "seedance-kling-launch-wave": "model-drop-campaign",
  "deal-desk-negotiation": "deal-onboarding-loop",
  "partner-onboarding-sprint": "deal-onboarding-loop",
  "nano-banana-video-showcases": "model-drop-campaign",
  "dormant-partner-activation": "affiliate-attribution-loop",
  "landing-offer-split-test": "affiliate-attribution-loop",
  "weekly-pipeline-monitoring": "affiliate-attribution-loop",
  "attribution-commission-audit": "affiliate-attribution-loop",
  "repeat-collab-scale-loop": "affiliate-attribution-loop"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
