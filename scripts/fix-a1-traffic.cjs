const fs = require('fs');
const p = '.research/a1-company.json';
const a = JSON.parse(fs.readFileSync(p, 'utf8'));
a.traffic = {
  provider: 'Vaneform',
  period: '2026-11',
  sourceUrl: 'https://vaneform.com/e/idea-ai',
  visits: 1286331,
  momPercent: 181.7,
  prevPeriod: '2026-10',
  prevVisits: 456606,
  confidence: 'Medium',
  channels: [
    ['Display ads', '디스플레이 광고', 29.2],
    ['Direct', '직접 방문', 27.5],
    ['Paid search', '유료 검색', 15.1],
    ['Email', '이메일', 9.6],
    ['Referrals', '추천 링크', 6.1],
    ['Social', '소셜 미디어', 5.6],
    ['Search', '검색', 5.2],
    ['Generative AI', '생성형 AI', 1.7]
  ],
  countries: [
    ['United States', '미국', 28.0],
    ['India', '인도', 9.0],
    ['Brazil', '브라질', 6.8],
    ['Colombia', '콜롬비아', 4.1],
    ['Indonesia', '인도네시아', 4.1],
    ['Others', '기타', 48.0]
  ],
  engagement: { durationSeconds: 196, pagesPerVisit: 7.25, bounceRate: 40.36 },
  searchVisibility: [
    { keyword: 'idea ai', monthlySearches: 2640, estimatedVisits: 3200, relevance: 'brand' },
    { keyword: 'free ai video generator', monthlySearches: 232470, estimatedVisits: 1400, relevance: 'non-brand' },
    { keyword: 'ai video generator free', monthlySearches: 134370, estimatedVisits: 1120, relevance: 'non-brand' },
    { keyword: 'opus clip', monthlySearches: 405820, estimatedVisits: 700, relevance: 'non-brand' },
    { keyword: 'kostenloses ki video tool', monthlySearches: 280, estimatedVisits: 700, relevance: 'non-brand' }
  ]
};
fs.writeFileSync(p, JSON.stringify(a, null, 1) + '\n');
const check = JSON.parse(fs.readFileSync(p, 'utf8'));
console.log('traffic visits:', check.traffic.visits, 'channels:', check.traffic.channels.length);
