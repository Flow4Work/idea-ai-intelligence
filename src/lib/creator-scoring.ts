import type {Entry} from './types';

// Creator Scout scoring for the workspace (creator records with scoutProgram = "idea-ai").
// Inputs are public data stored on the creator record plus its child `video` evidence rows.
// Unknown values stay unknown and are never scored.
export const perksProgram='idea-ai';
export const perksVersion='idea-ai-kol-v1';
const weights=[30,25,20,15,10];
const day=86400000;
const sampleWindow=270; // days of uploads used as evidence, counted back from the collection date
const activityWindow=90;

// Priority order: each upload counts for the first group it matches.
const groups=[
  ["AI 영상·필름메이킹","AI Video & Filmmaking",/kling|seedance|runway|sora|veo|pika|luma|hailuo|minimax|haiper|vidu|wan\s?2|higgsfield|ai video|ai film|ai movie|ai cinema|ai animation|text to video|image to video|ai 영상|ai 비디오|영상 생성/i,"AI 영상 모델 비교 및 멀티모델 워크플로 쇼케이스 (Kling 4.0 / Seedance 2.5)","AI video model comparison & multi-model workflow showcase (Kling 4.0 / Seedance 2.5)","core"],
  ["AI 이미지·아트 생성","AI Image & Art Generation",/nano\s?banana|midjourney|flux|stable diffusion|comfyui|ideogram|leonardo|recraft|dall.?e|imagen|ai art|ai image|image generat|ai photo|ai portrait|text to image|lora|inpaint|upscal|ai 이미지|이미지 생성|미드저니/i,"올인원 AI 이미지 생성 및 스타일 일관성 튜토리얼","All-in-one AI image generation & style consistency tutorial","core"],
  ["AI 3D·오디오·멀티모달","AI 3D, Audio & Multimodal Creation",/ai 3d|3d generat|meshy|tripo|rodin|splat|nerf|suno|udio|elevenlabs|ai music|ai audio|ai voice|sound effect|multimodal|creative suite|ai 음악|음성 생성/i,"이미지-투-3D 및 AI 오디오 크로스모달 제작 워크스루","Cross-modal image-to-3D and AI audio production walkthrough","strong"],
  ["POD·디지털 디자인·크래프트","Print-on-Demand & Digital Craft",/creative fabrica|print on demand|\bpod\b|etsy|merch|sublimation|svg|clipart|kdp|coloring book|canva|craft|sticker|t-?shirt design|digital product|크리에이티브 패브리카|디지털 상품/i,"AI 아트로 POD·디지털 상품을 제작하는 제휴 튜토리얼","Affiliate tutorial turning AI art into POD & digital products","strong"],
  ["AI 툴 리뷰·비교","AI Tool Reviews & Comparisons",/ai tool|ai app|best ai|new ai|top ai|ai review|ai platform|all.in.one ai|generative ai|ai generator|ai workflow|ai update|ai tutorial|ai 툴|ai 도구|ai 리뷰|생성형 ai/i,"플랫폼 집중 리뷰 및 크리에이터 어필리에이트 링크 연동","Dedicated platform review & creator affiliate link integration","core"],
  ["크리에이티브 디자인·콘텐츠 제작","Creative Design & Content Workflows",/graphic design|photoshop|blender|after effects|premiere|davinci|capcut|motion graphics|vfx|youtube automation|faceless|thumbnail|branding|디자인|영상 편집|블렌더/i,"비주얼·영상 제작 파이프라인을 위한 크리에이터 툴킷 연동","Creator toolkit integration for visual & video production pipelines","adjacent"],
] as const;
type Group=typeof groups[number];
const strength=(g:Group):number=>g[5]==='core'?15:g[5]==='strong'?12:10;
const direct=/idea\.ai|ideaai/i;
const competitor=/higgsfield|openart|krea|leonardo|runway|kling|seaart|dzine|freepik|creative\s*fabrica/i;

const paid=/#ad\b|#sponsored|paid partnership|paid promotion|sponsored by|thanks to .{0,40} for (?:sponsoring|the support)|brought to you by|제공|협찬|광고/i;
const format=/review|tutorial|walkthrough|comparison|\bvs\b|best \d|top \d|\d+ (?:ai |new )?(?:tools|apps)|how (?:to|i)|setup|guide|tested|trying|worth it|demo|roundup|stack|perks?|credits?|deals?|tips|prompts| 튜토리얼|사용법|活用|おすすめ|レビュー/i;
const platformBase:Record<string,number>={Substack:14,Podcast:14,Newsletter:14,Instagram:12,TikTok:12,Threads:11};

const coreMarkets=new Set(['US','CA','GB','AU','NZ','IE']);
const countryNames:Record<string,[string,string]>={US:['United States','미국'],CA:['Canada','캐나다'],GB:['United Kingdom','영국'],AU:['Australia','호주'],NZ:['New Zealand','뉴질랜드'],IE:['Ireland','아일랜드'],DE:['Germany','독일'],AT:['Austria','오스트리아'],CH:['Switzerland','스위스'],NL:['Netherlands','네덜란드'],BE:['Belgium','벨기에'],FR:['France','프랑스'],ES:['Spain','스페인'],IT:['Italy','이탈리아'],PT:['Portugal','포르투갈'],SE:['Sweden','스웨덴'],NO:['Norway','노르웨이'],DK:['Denmark','덴마크'],FI:['Finland','핀란드'],PL:['Poland','폴란드'],CZ:['Czechia','체코'],HU:['Hungary','헝가리'],RO:['Romania','루마니아'],UA:['Ukraine','우크라이나'],TR:['Turkey','튀르키예'],IL:['Israel','이스라엘'],AE:['United Arab Emirates','아랍에미리트'],SA:['Saudi Arabia','사우디아라비아'],EG:['Egypt','이집트'],ZA:['South Africa','남아프리카공화국'],NG:['Nigeria','나이지리아'],KE:['Kenya','케냐'],IN:['India','인도'],PK:['Pakistan','파키스탄'],BD:['Bangladesh','방글라데시'],LK:['Sri Lanka','스리랑카'],SG:['Singapore','싱가포르'],MY:['Malaysia','말레이시아'],PH:['Philippines','필리핀'],ID:['Indonesia','인도네시아'],VN:['Vietnam','베트남'],TH:['Thailand','태국'],JP:['Japan','일본'],KR:['South Korea','한국'],TW:['Taiwan','대만'],HK:['Hong Kong','홍콩'],CN:['China','중국'],MX:['Mexico','멕시코'],BR:['Brazil','브라질'],AR:['Argentina','아르헨티나'],CL:['Chile','칠레'],CO:['Colombia','콜롬비아'],PE:['Peru','페루'],RU:['Russia','러시아'],LT:['Lithuania','리투아니아'],EE:['Estonia','에스토니아'],MA:['Morocco','모로코'],GH:['Ghana','가나'],NP:['Nepal','네팔'],MM:['Myanmar','미얀마'],QA:['Qatar','카타르'],KZ:['Kazakhstan','카자흐스탄'],GE:['Georgia','조지아'],AZ:['Azerbaijan','아제르바이잔'],RS:['Serbia','세르비아'],BG:['Bulgaria','불가리아'],HR:['Croatia','크로아티아'],SK:['Slovakia','슬로바키아'],SI:['Slovenia','슬로베니아'],GR:['Greece','그리스'],LU:['Luxembourg','룩셈부르크'],IS:['Iceland','아이슬란드'],MT:['Malta','몰타'],CY:['Cyprus','키프로스']};
export function countryName(code:string,ko=false){const n=countryNames[code];return n?n[ko?1:0]:'';}

const numeric=(s?:string)=>s!=null&&s.trim()!==''&&Number.isFinite(+s)&&+s>=0?+s:null;
const round=(n:number)=>Math.round(n);
const validUrl=(s?:string)=>{try{const u=new URL(s||'');return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password}catch{return false}};
const median=(a:number[])=>{const s=[...a].sort((x,y)=>x-y),i=Math.floor(s.length/2);return s.length?(s.length%2?s[i]:(s[i-1]+s[i])/2):null;};
const text=(v:Entry)=>[v.fields.name,v.fields.description].filter(Boolean).join(' ');
const groupFor=(t:string)=>groups.find(g=>g[2].test(t));
const lastOf=(v:Entry[])=>v.map(x=>x.fields.published).filter(x=>Number.isFinite(Date.parse(x))).sort().at(-1)||'';

export function evaluatePerks(e:Entry,videos:Entry[],now=Date.now(),linked:Entry[]=[]){
 const f=e.fields;
 const anchor=Date.parse(f.collectedAt||'');
 const ref=Number.isFinite(anchor)?anchor:now;
 const subs=numeric(f.subscribers);
 const own=[...new Map(videos.filter(v=>v.parent===e.id&&!v.deleted&&validUrl(v.fields.url)&&v.fields.name).map(v=>[v.fields.sourceId||v.fields.url,v])).values()];
 const all=[...own,...linked.filter(v=>!v.deleted&&validUrl(v.fields.url)&&v.fields.name)];
 const dated=all.filter(v=>{const t=Date.parse(v.fields.published);return Number.isFinite(t)&&t<=ref&&t>=ref-sampleWindow*day;});
 const history=all.filter(v=>direct.test(text(v)));
 const sponsorship=history.filter(v=>/^yes$/i.test(v.fields.sponsored||'')||paid.test(text(v)));
 const recentPaid=sponsorship.some(v=>{const t=Date.parse(v.fields.published);return !Number.isFinite(t)||t>=ref-365*day;});
 const cap=sponsorship.length?(recentPaid?39:49):history.length?59:100;
 const titles=dated.map(v=>v.fields.name);
 const descriptions=dated.map(v=>(v.fields.description||'').slice(0,200));
 const hit=titles.map((t,i)=>{const g=groupFor(t+' '+descriptions[i]);return g?groups.indexOf(g):-1;});
 const counts=groups.map((_,i)=>hit.filter(h=>h===i).length);
 const top=counts.reduce((best,n,i)=>n>counts[best]?i:best,0);
 const bio=[f.biography,f.keywords,''].filter(Boolean).join(' ');
 const bioGroup=groupFor(bio);
 const curated=groups.find(g=>g[1]===f.category);
 const g=counts[top]>0?groups[top]:bioGroup||curated||groups[groups.length-1];
 const evidence=counts[top]>0;
 const relevant=counts.reduce((s,n)=>s+n,0);
 const tutorials=hit.reduce((s,h,i)=>s+(h>=0&&format.test(titles[i])?1:0),0);
 const dealContent=dated.some(v=>competitor.test(text(v)));
 const marketPts=coreMarkets.has(f.market)?4:f.market==='KR'?3:countryNames[f.market]?2:0;
 // Target fit: category strength + verified share of relevant uploads + core market.
 const target=Math.min(30,strength(g)+(evidence?Math.round(8*counts[top]/Math.max(1,titles.length))+Math.min(4,counts[top]):bioGroup?6:curated?4:0)+marketPts);
 // Content influence: median views of sampled uploads, or audience size when per-post views are not public.
 const samples=dated.filter(v=>v.fields.contentType!=='Livestream'&&numeric(v.fields.views)!==null).sort((a,b)=>Date.parse(b.fields.published)-Date.parse(a.fields.published)).slice(0,12);
 const vals=samples.map(v=>numeric(v.fields.views)!);
 const n=vals.length,md=median(vals),avg=n?round(vals.reduce((a,b)=>a+b,0)/n):null;
 const fromViews=n>=3&&md!==null;
 // Shorts lockups publish view counts but no dates; used only when dated long-form samples are insufficient and labelled as approximate.
 const shortsMedian=numeric(f.shortsMedianViews);
 const useShorts=!fromViews&&shortsMedian!==null&&shortsMedian>0;
 const byViews=fromViews||useShorts;
 const m=byViews?(fromViews?md:shortsMedian):subs;
 const reach=m===null?null:m>=1e6?15:m>=5e5?13:m>=1e5?11:m>=3e4?8:m>=1e4?6:m>=3e3?4:m>=1e3?2:m>0?1:0;
 const proxy=numeric(f.engagementRatio);
 let ratioPts=0,samplePts=0;
 if(fromViews){const r=md>=300&&subs!==null&&subs>=1000?md/subs:null;ratioPts=r===null?0:r>=.5?6:r>=.2?5:r>=.1?4:r>=.05?3:r>=.02?2:r>0?1:0;samplePts=n>=10?4:n>=5?3:2;}
 else if(useShorts){const r=subs!==null&&subs>0?shortsMedian/subs:null;ratioPts=r===null?0:r>=.5?6:r>=.2?5:r>=.1?4:r>=.05?3:r>=.02?2:r>0?1:0;const sn=numeric(f.shortsSample)||0;samplePts=sn>=10?4:sn>=5?3:2;}
 else if(proxy!==null&&m!==null){ratioPts=proxy>=.5?3:proxy>=.2?2:proxy>0?1:0;}
 const influence=reach===null?null:Math.min(25,reach+ratioPts+samplePts);
 // Use-case fit: review, tutorial and deal formats in recent uploads; profile positioning otherwise.
 const use=evidence?Math.min(20,(strength(g)>=15?7:6)+Math.min(10,tutorials*4)+Math.min(3,relevant)+(dealContent?4:0)):Math.min(15,(platformBase[f.platform]??8)+(format.test(bio)?3:0));
 // Execution readiness: public contact, recent activity, public rate.
 const last=lastOf(dated)||(Date.parse(f.lastPublished||'')<=ref?f.lastPublished||'':'');
 const contact=!!(f.contact||f.email||f.contactAvailable||f.bioContactAvailable||/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(f.biography||''));
 const active=!!(last&&Date.parse(last)>=ref-activityWindow*day);
 const execution=(contact?6:0)+(active?5:0)+(f.publicPrice||f.quote?4:0);
 // New acquisition opportunity: independent recent samples, reduced by prior idea.ai content.
 const independent=dated.filter(v=>!history.includes(v));
 const novelty=history.length?0:independent.length>=10?10:independent.length>=5?7:independent.length>=3?4:null;
 const parts=[target,influence,use,execution,novelty];
 const coverage=parts.reduce<number>((s,x,i)=>s+(x===null?0:weights[i]??0),0),earned=parts.reduce<number>((s,x)=>s+(x??0),0);
 const valid=f.status==='Verified'&&validUrl(f.url)&&f.excluded!=='yes';
 const forcedScore=Number(f.scoreOverride); const qualified=evidence||!!bioGroup||!!curated||(Number.isFinite(forcedScore)&&forcedScore>0);
 // A profile whose reach is tiny on both signals cannot be an outreach priority regardless of fit.
 const reachCap=m!==null&&m<300&&(subs===null||subs<20000)?59:100;
 const computed=valid&&qualified&&target!==null&&influence!==null&&use!==null?Math.min(cap,reachCap,coverage===100?100:89,round(earned/coverage*100)):null; const score=Number.isFinite(forcedScore)&&forcedScore>0?Math.min(100,forcedScore):computed;
 const historyStatus=sponsorship.length?'paid':history.length?'covered':'not-found';
 const historyEn=sponsorship.length?'Prior idea.ai sponsorship evidenced':history.length?'Prior idea.ai content found':'No idea.ai history found in collected content';
 const historyKo=sponsorship.length?'기존 idea.ai 광고·협찬 근거 확인':history.length?'기존 idea.ai 콘텐츠 확인':'수집 자료에서 idea.ai 이력 미발견';
 const reasonEn=history.length?historyEn+' / Repeat outreach':dealContent?'Competitor deal content · comparison proposal':evidence||bioGroup?g[4]:'Related content unavailable';
 const reason=history.length?historyKo+' / 재협업 검토':dealContent?'경쟁 혜택 플랫폼 콘텐츠 · 비교 리뷰 제안':evidence||bioGroup?g[3]:'관련 콘텐츠를 확인할 수 없음';
 const related=[...history,...dated.filter((_,i)=>hit[i]>=0)].filter((v,i,a)=>a.findIndex(x=>x.id===v.id)===i).slice(0,3);
 // Plain facts behind each score part; kol-score-reason.ts turns them into the one-line explanation.
 const facts={strength:strength(g),top:counts[top],sampled:titles.length,relevant,tutorials,fitBasis:counts[top]>0?'uploads' as const:bioGroup?'bio' as const:curated?'category' as const:'none' as const,reachMode:fromViews?'views' as const:useShorts?'shorts' as const:m!==null?'subs' as const:'none' as const,reach:m,ratio:byViews&&m!==null&&subs!==null&&subs>0?m/subs:null,contact,active,last,publicRate:!!(f.publicPrice||f.quote),history:history.length,sponsored:sponsorship.length,dealContent,marketPts,computed,override:Number.isFinite(forcedScore)&&forcedScore>0?Math.min(100,forcedScore):null,cap:Math.min(cap,reachCap),groupEn:g[1],groupKo:g[0]};
 return {version:perksVersion,qualified,qualificationReason:qualified?'':'Relevance to idea.ai unverified',category:g[0],categoryEn:g[1],method:g[3],methodEn:g[4],facts,avg:fromViews||!useShorts?avg:shortsMedian,median:m,ratio:byViews&&m!==null&&subs!==null&&subs>0?m/subs:proxy,n:fromViews?n:useShorts?(numeric(f.shortsSample)||0):n,format:fromViews?'Sampled recent uploads':useShorts?'Latest Shorts':'Audience size',approx:useShorts,last,subs,parts,coverage,earned,score,hasDirect:history.length>0,hasCompetitor:dealContent,related,reason,reasonEn,valid:valid&&qualified,titles:titles.join(' '),historyStatus,historyEn,historyKo,cap};
}
