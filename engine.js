'use strict';
(() => {
  const profiles = [
    {id:'digital',name:'컴퓨터·AI',pattern:/컴퓨터|소프트웨어|인공지능|데이터|정보보호|사이버|게임|IT융합|디지털콘텐츠/i,subjects:['수학','정보','물리'],keywords:['코딩','개발','프로그래밍','웹','앱','인공지능','데이터','로봇','알고리즘','파이썬']},
    {id:'engineering',name:'공학·기술',pattern:/기계|전자|전기|반도체|건축|토목|건설|항공|자동차|산업공학|에너지|신소재|메카트로닉스/,subjects:['수학','물리','화학','정보'],keywords:['설계','제작','로봇','발명','공학','회로','실험','에너지','건축']},
    {id:'health',name:'보건·의료',pattern:/간호|의예|의학|치의|약학|한의|보건|재활|물리치료|작업치료|응급|방사선|임상병리|치위생|안경광학/,subjects:['생명과학','화학','영어'],keywords:['간호','의료','병원','건강','돌봄','응급','보건','치료','생명','봉사']},
    {id:'bio',name:'생명·환경',pattern:/생명|생물|바이오|환경|식품|동물|농업|원예|수산|산림|해양자원/,subjects:['생명과학','화학','지구과학'],keywords:['생명','환경','생태','동물','식물','실험','식품','미생물','기후','재활용']},
    {id:'business',name:'경영·경제',pattern:/경영|경제|회계|세무|금융|무역|물류|통상|관광|호텔|마케팅/,subjects:['사회','수학','영어'],keywords:['창업','경제','경영','마케팅','판매','회계','금융','투자','무역','기획']},
    {id:'social',name:'사회·심리',pattern:/사회|심리|상담|복지|행정|정치|법학|경찰|언론|미디어|신문|커뮤니케이션/,subjects:['사회','국어','역사'],keywords:['상담','봉사','토론','심리','인권','사회','복지','정책','기사','미디어']},
    {id:'humanities',name:'언어·인문',pattern:/국어|국문|영어|영문|일어|일문|중어|중문|독어|불어|어문|외국어|인문|철학|사학|역사|문예|문헌/,subjects:['국어','영어','역사','제2외국어'],keywords:['독서','글쓰기','문학','역사','번역','외국어','영어','언어','철학','작문']},
    {id:'education',name:'교육',pattern:/교육|사범|유아|보육/,subjects:['국어','사회','영어'],keywords:['교육','가르','멘토','튜터','설명','아동','수업','학습','또래','봉사']},
    {id:'arts',name:'예술·체육',pattern:/디자인|미술|음악|예술|연극|영화|영상|애니메이션|체육|스포츠|무용|공연|실용음악|패션/,subjects:['미술','음악','체육','국어'],keywords:['디자인','그림','미술','영상','편집','음악','연주','운동','스포츠','공연','사진']},
    {id:'science',name:'수학·자연과학',pattern:/수학|물리|화학|통계|천문|지구과학|자연과학/,subjects:['수학','물리','화학','지구과학'],keywords:['수학','과학','탐구','실험','분석','통계','연구','물리','화학']}
  ];
  const fallback = {'공학':'engineering','의약':'health','자연':'science','사회':'social','인문':'humanities','교육':'education','예체능':'arts'};
  // Only explicitly general names are enabled by default; eligibility is still unverified.
  const generalNames = new Set(['일반전형','일반','일반학생','교과전형','학생부교과전형','학생부교과','일반학생전형','교과일반전형']);
  function profileFor(row) {
    // Subject education belongs to education rather than the subject's industry.
    if (/교육|사범|보육/.test(row.department)) return profiles.find(p=>p.id==='education');
    return profiles.find(p=>p.pattern.test(row.department)) || profiles.find(p=>p.id===fallback[row.field]) || null;
  }
  function fitFor(profile,input) {
    if(!profile) return {score:0,interest:false,subjects:[],keywords:[],parts:{interest:0,subjects:0,experience:0},weight:80};
    const interest=input.interests.includes(profile.id);
    const subjects=input.subjects.filter(s=>profile.subjects.includes(s));
    const text=input.experience.trim().toLowerCase();
    const keywords=profile.keywords.filter(k=>text.includes(k.toLowerCase()));
    const parts={interest:interest?45:0,subjects:35*Math.min(1,subjects.length/Math.min(2,input.subjects.length)),experience:20*Math.min(1,keywords.length/2)};
    const weight=text?100:80;
    return {score:Math.round((parts.interest+parts.subjects+(text?parts.experience:0))/weight*100),interest,subjects,keywords,parts,weight};
  }
  function classify(grade,cut,scale) {
    if(scale!==9 || !Number.isFinite(cut) || cut<1 || cut>9) return null;
    const delta=Number((cut-grade).toFixed(4));
    return delta>=0.5?'stable':delta>=-0.3?'target':delta>=-1?'reach':null;
  }
  const rowKey = row => JSON.stringify([row.university,row.department,row.track,String(row.year)]);
  function assess(row,input) {
    if(input.scale===5)return {basis:'none',grade:null,group:'explore',delta:null,issues:['5등급제 실제 합격선 없음'],review:null};
    if(!Number.isFinite(row.cut70)||row.cut70<1||row.cut70>9||row.cut70<row.cut50)return {basis:'average',grade:input.grade,group:'hold',delta:null,issues:['입결 자료의 범위·순서를 확인해야 하므로 성적 비교 보류'],review:null};
    const review=input.reviews?.[rowKey(row)] || null;
    const converted=!!(review?.sameBasis && Number.isFinite(review.grade) && review.grade>=1 && review.grade<=9);
    const grade=converted?review.grade:input.grade;
    const issues=[];
    if(!converted)issues.push('대학별 환산등급 미반영');
    if(review?.minimum==='no')issues.push('수능최저 미충족(사용자 입력)');
    else if(!['yes','none'].includes(review?.minimum))issues.push('수능최저 확인 필요');
    if(review?.eligibility==='no')issues.push('지원 자격 미충족(사용자 입력)');
    else if(review?.eligibility!=='yes')issues.push('지원 자격 확인 필요');
    if(!['yes','none'].includes(review?.other))issues.push('면접·실기·서류 등 기타 평가 확인 필요');
    let group=classify(grade,row.cut70,9);
    if(review?.minimum==='no'||review?.eligibility==='no')group='hold';
    if(!group && review){group='hold';issues.push('과거 컷과의 차이가 도전 탐색 범위를 벗어남');}
    return {basis:converted?'converted':'average',grade,group,delta:Number((row.cut70-grade).toFixed(2)),issues,review};
  }
  function recommend(rows,input) {
    const groups={explore:[],stable:[],target:[],reach:[],hold:[]};
    const unique=new Map();
    const stats={regionRows:0,restricted:0,invalidCuts:0,far:0,lowFit:0};
    for(const row of rows) {
      if(input.region && row.region!==input.region) continue;
      stats.regionRows++;
      const isGeneral=generalNames.has(row.track);
      if(!isGeneral && !input.includeSpecial){stats.restricted++;continue;}
      if(input.scale===9 && (!Number.isFinite(row.cut70)||row.cut70<1||row.cut70>9||row.cut70<row.cut50)) {stats.invalidCuts++;continue;}
      const profile=profileFor(row);
      const fit=fitFor(profile,input);
      if(fit.score<20){stats.lowFit++;continue;}
      const assessment=assess(row,input);
      const group=assessment.group;
      if(!group){stats.far++;continue;}
      const candidate={...row,profile,fit,group,isGeneral,assessment,delta:assessment.delta};
      const key=row.university+'|'+row.department;
      const existing=unique.get(key);
      // Pick one comparable track per university/department rather than repeat it in multiple groups.
      const distance=input.scale===9?Math.abs(candidate.delta):0;
      const reviewed=!!assessment.review;
      if(!existing||(reviewed&&!existing.reviewed)||(reviewed===existing.reviewed&&distance<existing.distance))unique.set(key,{candidate,distance,reviewed});
    }
    for(const {candidate} of unique.values())groups[candidate.group].push(candidate);
    for(const list of Object.values(groups)) list.sort((a,b)=>b.fit.score-a.fit.score || Math.abs(a.delta||0)-Math.abs(b.delta||0) || a.university.localeCompare(b.university,'ko'));
    return {groups,stats,count:unique.size};
  }
  window.CareerEngine={profiles,profileFor,fitFor,classify,recommend,generalNames,rowKey,assess};
})();
