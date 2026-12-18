'use strict';
(() => {
  // General field guidance, not a university's verified curriculum or admission requirement.
  const guides={
    digital:{learn:['프로그래밍과 자료구조','알고리즘·데이터베이스','인공지능·컴퓨터 시스템'],jobs:['소프트웨어 개발','데이터 분석','정보보안'],activities:['생활 속 문제를 해결하는 작은 앱을 만들고 개선 과정 기록하기','공개 데이터를 분석하고 데이터 출처·한계 설명하기'],question:'만든 결과물뿐 아니라 오류를 어떻게 찾고 고쳤는지 설명할 수 있나요?'},
    engineering:{learn:['수학·물리 기반의 공학 기초','설계와 모델링','실험·시스템 분석'],jobs:['설계·개발 엔지니어','생산·품질 관리','연구개발'],activities:['간단한 구조물·회로·장치를 설계하고 성능 비교하기','설계 조건을 바꿔 실험하고 개선 근거 정리하기'],question:'성능·비용·안전 중 무엇을 기준으로 설계 결정을 내렸나요?'},
    health:{learn:['인체와 생명과학 기초','보건·의료 분야별 전공 지식','윤리와 의사소통'],jobs:['전공별 보건·의료 분야','보건 연구','건강 관련 기관'],activities:['공개 보건 통계로 건강 문제의 원인과 자료 한계 탐구하기','보건 캠페인을 기획하고 정확한 정보 전달 방식 점검하기'],question:'사람을 돕고 싶은 마음을 과학적 근거와 어떻게 연결했나요?'},
    bio:{learn:['생명 현상과 화학 기초','생태·환경 또는 생물자원','실험 설계와 데이터 해석'],jobs:['생명·환경 연구','식품·바이오 산업','환경 관리'],activities:['학교 주변 생태나 폐기물 문제를 관찰하고 변화 기록하기','안전한 범위의 실험에서 대조군·변인을 구분해 보기'],question:'관찰한 결과를 다른 원인으로 설명할 가능성도 검토했나요?'},
    business:{learn:['경영·경제의 기초','회계·재무와 자료 해석','조직·마케팅·의사결정'],jobs:['경영 기획','마케팅·시장 조사','재무·회계 관련 업무'],activities:['주변 소비 행동을 설문하고 표본 편향 분석하기','모의 서비스의 비용·수익 구조와 개선안을 정리하기'],question:'숫자와 사람의 행동을 함께 고려해 결론을 내렸나요?'},
    social:{learn:['사회 현상과 제도','조사 방법과 통계','사람·조직·정책의 이해'],jobs:['조사·정책 분야','복지·상담 관련 분야','공공·미디어 분야'],activities:['사회 문제의 여러 관점을 비교하고 근거를 출처와 함께 정리하기','설문·인터뷰 동의를 지키며 소규모 탐구 진행하기'],question:'다른 입장의 사람에게도 설명 가능한 근거를 모았나요?'},
    humanities:{learn:['언어와 문학·문화','자료 읽기와 비판적 해석','글쓰기·번역·논증'],jobs:['콘텐츠 기획·편집','언어·문화 관련 업무','출판·연구'],activities:['같은 주제를 다룬 책과 자료를 비교해 비평문 쓰기','번역·글쓰기 결과를 독자 피드백으로 수정하기'],question:'나의 해석과 자료에 직접 적힌 사실을 구분할 수 있나요?'},
    education:{learn:['교육·학습의 원리','교과 내용과 교수법','발달·평가·교육 현장 이해'],jobs:['전공별 교육 분야','교육 콘텐츠 개발','교육 연구·운영'],activities:['친구에게 개념을 설명하고 이해도를 확인해 설명 개선하기','학습 자료를 만들고 학습자에 따라 바꿔 보기'],question:'설명을 잘했다는 판단을 학습자의 어떤 변화로 확인했나요?'},
    arts:{learn:['분야별 기초 표현과 실기','작품·공연·신체 활동의 이해','기획·제작·비평'],jobs:['창작·디자인','공연·영상 제작','체육·스포츠 관련 분야'],activities:['작품·훈련 과정을 기록하고 피드백에 따른 개선 비교하기','관객·사용자를 정해 작품이나 프로그램 기획하기'],question:'기술적인 완성도와 나만의 표현 의도를 함께 설명할 수 있나요?'},
    science:{learn:['수학·자연과학 기초 이론','실험·관측·수리적 모델링','통계와 근거 해석'],jobs:['기초·응용 연구','과학기술 산업','분석·교육 관련 분야'],activities:['궁금한 현상을 가설로 만들고 반증 가능한 실험 설계하기','공개 관측 자료를 그래프로 만들고 오차 분석하기'],question:'결과가 가설과 달랐을 때 어떤 설명을 검토했나요?'}
  };
  const officialPlans={
    '국립부경대학교':'https://iphak.pknu.ac.kr/pknu/board/board.htm?bbsid=notice&bltn_seq=1161&code=iphak_help&mode=view',
    '부경대학교':'https://iphak.pknu.ac.kr/pknu/board/board.htm?bbsid=notice&bltn_seq=1161&code=iphak_help&mode=view',
    '동아대학교':'https://ent.donga.ac.kr/admission/html/counsel/noticeView.asp?BOARD_IDX=30585'
  };
  window.CareerFeatures={init({el,engine,rows,getInput,onReviewChange}){
    const $=id=>document.getElementById(id), key=engine.rowKey;
    const lookup=new Map(rows.map(row=>[key(row),row]));
    const storageKey='career-fit:favorites:v1';const favorites=new Set(), compare=new Set(), reviews={};
    let storageAvailable=true;
    try{const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(saved))saved.slice(0,50).forEach(id=>{if(typeof id==='string'&&lookup.has(id))favorites.add(id);});}catch{storageAvailable=false;}
    const dialog=$('detail-dialog'), content=$('detail-content');
    const labels={stable:'안정',target:'적정',reach:'도전',hold:'재검토',explore:'관심사 탐색'};
    $('close-detail').addEventListener('click',()=>dialog.close());
    function notice(text){$('feature-status').textContent=text;}
    function persist(){try{localStorage.setItem(storageKey,JSON.stringify([...favorites]));}catch{storageAvailable=false;}if(!storageAvailable)notice('이 브라우저에서는 찜 저장을 사용할 수 없어 현재 탭에서만 유지합니다.');}
    function links(row){const div=el('div','detail-links');const definitions=[['어디가 · 전형·성적 계산 확인','https://www.adiga.kr'],['커리어넷 · 학과·직업 탐색','https://www.career.go.kr']];
      if(officialPlans[row.university])definitions.unshift(['이 대학 2028 시행계획 ↗',officialPlans[row.university]]);
      else definitions.unshift(['대교협 2028 시행계획 안내 ↗','https://kcue.or.kr/news/sub02/sub01.php?at=view&idx=2765091']);
      definitions.forEach(([text,url])=>{const a=el('a','',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';div.append(a);});return div;}
    function listSection(title,items){const section=el('section','detail-section');section.append(el('h3','',title));const list=el('ul');items.forEach(item=>list.append(el('li','',item)));section.append(list);return section;}
    function guideFor(row){const profile=engine.profileFor(row);return {profile,guide:guides[profile?.id]};}
    function view(row){const input=getInput();const {profile,guide}=guideFor(row);return {input,profile,guide,fit:input&&profile?engine.fitFor(profile,input):null,assessment:input?engine.assess(row,{...input,reviews}):null};}
    function conditionText(assessment){if(!assessment)return '분석 후 확인';if(assessment.basis==='none')return '5등급제 합격선 없음';return assessment.issues.length?assessment.issues.join(' · '):'사용자 입력상 조건 확인 완료 · 합격 보장 아님';}
    function openDetail(row,reviewFirst=false){
      const {input,profile,guide,fit,assessment}=view(row);
      content.replaceChildren(el('p','eyebrow',row.university+' · '+row.region),el('h2','',row.department));content.querySelector('h2').id='detail-title';
      content.append(el('p','detail-intro',`${row.track} · ${row.year}학년도 CSV 기준${fit?' · 전공 어울림 '+fit.score+'%':''}`));
      const hint=el('div','detail-notice','아래 내용은 자동 분류된 분야의 공통 설명입니다. 이 대학·학과의 실제 교육과정이나 필수 이수과목으로 확인된 내용은 아닙니다. 관련 직업에 필요한 자격·면허는 별도 확인하세요.');content.append(hint);
      if(reviewFirst&&input?.scale===9)content.append(reviewForm(row));
      if(guide){const grid=el('div','detail-grid');grid.append(listSection('무엇을 배우나요?',guide.learn),listSection('어떤 진로와 연결되나요?',guide.jobs));content.append(grid,listSection('탐색에 도움이 되는 과목',profile.subjects),listSection('해볼 만한 탐구·활동',guide.activities),el('p','reflection','생각해 볼 질문: '+guide.question));}
      if(assessment)content.append(listSection('현재 성적 비교 상태',[input.scale===5?'5등급제는 과거 9등급 입결과 비교하지 않습니다.':`${labels[assessment.group]||'탐색 범위 밖'} · ${assessment.basis==='converted'?'직접 입력한 대학 환산등급':'단순 평균등급'} 기준`,conditionText(assessment)]));
      if(input?.scale===5)content.append(preparation(row,profile,guide));
      if(!reviewFirst&&input?.scale===9)content.append(reviewForm(row));
      if(!input)content.append(el('p','detail-notice','입력을 분석하면 개인별 어울림과 성적 비교 정보를 함께 볼 수 있습니다.'));
      content.append(links(row));dialog.showModal();dialog.scrollTop=0;
    }
    function preparation(row,profile,guide){const section=el('section','preparation');section.append(el('h3','','5등급제 · 나의 준비 로드맵'),el('p','',`${profile?.name||row.field} 분야의 탐색 예시입니다. 내신 등급을 합격 확률로 바꾸지 않습니다.`));
      const steps=[['이번 주 · 과목 연결',`${profile?.subjects.join('·')||'관심 과목'} 관련 수업에서 궁금한 질문 1개를 적어 보세요. 아래 과목은 앱의 탐색 제안이며 대학 지정 필수 과목이 아닙니다.`],['이번 달 · 작은 탐구',guide?.activities[0]||'관심 전공의 문제를 골라 자료를 찾아보세요.'],['한 학기 · 과정 정리','질문 → 근거·자료 → 시행착오 → 바뀐 생각 순서로 수업과 탐구 경험을 정리하세요. 활동 개수보다 본인이 배운 점을 설명해 보세요.'],['지원 전 · 공식 기준 대조',`${row.university}의 2028 최종 모집요강에서 모집단위, 전공 연계 과목, 교과 반영 방법, 수능최저, 면접, 지원 자격을 확인하세요. 2026 CSV에 있는 학과가 2028에도 그대로 모집된다고 가정하지 마세요.`]];
      const list=el('ol','roadmap');steps.forEach(([title,text])=>{const li=el('li');li.append(el('strong','',title),el('p','',text));list.append(li);});section.append(list);return section;}
    function reviewForm(row){const section=el('section','review-section');section.append(el('h3','','9등급제 · 대학별 성적·지원 조건 확인'),el('p','detail-notice',`${row.year}학년도 ${row.track}의 과거 컷과 같은 반영 방법·등급 척도로 산출한 값을 사용하세요. 공식 자동 환산식을 수록한 기능이 아닙니다. 대학 공식 계산기·어디가에서 확인한 환산등급만 직접 입력합니다. 100점·1,000점 만점의 환산점수는 입력할 수 없습니다.`));
      const form=el('form','review-form');const current=reviews[key(row)]||{};
      const gradeLabel=el('label','','대학별 환산등급 (1~9, 선택)');const grade=el('input');grade.type='number';grade.min='1';grade.max='9';grade.step='0.01';grade.autocomplete='off';grade.name='converted-grade';grade.placeholder='예: 3.25';grade.value=current.grade??'';gradeLabel.append(grade);form.append(gradeLabel);
      const basisLabel=el('label','check-line');const basis=el('input');basis.type='checkbox';basis.checked=!!current.sameBasis;basisLabel.append(basis,document.createTextNode(`${row.year}학년도·동일 전형의 반영 방법과 등급 척도를 확인했어요`));form.append(basisLabel);
      function select(label,name,options){const wrap=el('label','',label);const control=el('select');control.name=name;options.forEach(([value,text])=>{const option=el('option','',text);option.value=value;control.append(option);});control.value=current[name]||'unknown';wrap.append(control);form.append(wrap);return control;}
      const minimum=select('수능최저 충족 여부','minimum',[['unknown','아직 확인하지 않았어요'],['yes','공식 기준을 확인했고 충족해요'],['none','공식 기준상 수능최저가 없어요'],['no','충족하지 못해요']]);
      const eligibility=select('지원 자격','eligibility',[['unknown','아직 확인하지 않았어요'],['yes','학교 유형·지역·추천 등 지원 자격을 충족해요'],['no','지원 자격을 충족하지 못해요']]);
      const other=select('면접·실기·서류 등 기타 평가','other',[['unknown','아직 확인하지 않았어요'],['yes','평가 요소와 준비 필요 사항을 확인했어요'],['none','공식 기준상 기타 평가가 없어요']]);
      const error=el('p','review-error');error.setAttribute('role','alert');const buttons=el('div','detail-actions');const apply=el('button','action-button accent','입력 기준 반영');apply.type='submit';const clear=el('button','action-button','확인 내용 초기화');clear.type='button';buttons.append(apply,clear);form.append(error,buttons,el('p','feature-help','확인 내용은 사용자가 직접 입력한 상태이며, 검증된 합격 판정이 아닙니다. 이 탭을 닫거나 새로고침하면 지워집니다.'));
      form.addEventListener('submit',event=>{event.preventDefault();error.textContent='';const value=grade.value===''?null:Number(grade.value);if(value!==null&&(!Number.isFinite(value)||value<1||value>9)){error.textContent='환산등급은 1부터 9 사이로 입력해 주세요.';return;}if(value!==null&&!basis.checked){error.textContent='환산등급을 반영하려면 동일 학년도·전형의 기준 확인을 선택해 주세요.';return;}if(basis.checked&&value===null){error.textContent='기준을 확인한 대학별 환산등급을 입력해 주세요.';return;}reviews[key(row)]={grade:value,sameBasis:basis.checked,minimum:minimum.value,eligibility:eligibility.value,other:other.value};dialog.close();onReviewChange();renderSaved();notice('대학별 입력 기준을 반영했습니다. 조건이 미충족이면 재검토로 표시합니다.');});
      clear.addEventListener('click',()=>{delete reviews[key(row)];dialog.close();onReviewChange();renderSaved();notice('이 학과의 확인 내용을 초기화했습니다.');});section.append(form);return section;
    }
    function refreshButtons(){document.querySelectorAll('[data-favorite]').forEach(button=>{const active=favorites.has(button.dataset.favorite);button.textContent=active?'★ 찜 해제':'☆ 찜하기';button.setAttribute('aria-pressed',String(active));});document.querySelectorAll('[data-compare]').forEach(button=>{const active=compare.has(button.dataset.compare);button.textContent=active?'비교에서 빼기':'비교 추가';button.setAttribute('aria-pressed',String(active));});$('saved-count').textContent=String(favorites.size);}
    function toggleFavorite(row){const id=key(row);if(favorites.has(id)){favorites.delete(id);compare.delete(id);}else{if(favorites.size>=50){notice('찜은 최대 50개까지 가능합니다.');return;}favorites.add(id);}persist();refreshButtons();renderSaved();}
    function toggleCompare(row){const id=key(row);if(compare.has(id))compare.delete(id);else{if(compare.size>=4){notice('한 번에 최대 4개까지 비교할 수 있어요. 먼저 하나를 빼 주세요.');return;}if(!favorites.has(id)&&favorites.size>=50){notice('찜은 최대 50개까지 가능합니다. 먼저 하나를 지워 주세요.');return;}compare.add(id);favorites.add(id);persist();}refreshButtons();renderSaved();notice(`${compare.size}개 후보를 비교 중입니다. 아래 비교표에서 확인하세요.`);}
    function buttons(row,input){const actions=el('div','feature-actions');const detail=el('button','action-button','학과 상세·준비');detail.type='button';detail.addEventListener('click',()=>openDetail(row));const save=el('button','action-button');save.type='button';save.dataset.favorite=key(row);save.textContent=favorites.has(key(row))?'★ 찜 해제':'☆ 찜하기';save.setAttribute('aria-pressed',String(favorites.has(key(row))));save.addEventListener('click',()=>toggleFavorite(row));const comp=el('button','action-button');comp.type='button';comp.dataset.compare=key(row);comp.textContent=compare.has(key(row))?'비교에서 빼기':'비교 추가';comp.setAttribute('aria-pressed',String(compare.has(key(row))));comp.addEventListener('click',()=>toggleCompare(row));actions.append(detail,save,comp);if(input?.scale===9){const review=el('button','action-button accent','성적·조건 확인');review.type='button';review.addEventListener('click',()=>openDetail(row,true));actions.append(review);}return actions;}
    function renderSaved(){const list=$('saved-list');list.replaceChildren();if(!favorites.size)list.append(el('p','no-results','추천 카드의 ☆ 찜하기를 누르면 이곳에 모입니다. 비교할 후보를 최대 4개 골라 보세요.'));
      else{const toolbar=el('div','saved-toolbar');toolbar.append(el('span','',`찜 ${favorites.size}개 · 비교 ${compare.size}/4개`));const clear=el('button','action-button','모든 찜 삭제');clear.type='button';clear.addEventListener('click',()=>{favorites.clear();compare.clear();persist();refreshButtons();renderSaved();notice('모든 찜과 비교 선택을 지웠습니다.');});toolbar.append(clear);list.append(toolbar);for(const id of favorites){const row=lookup.get(id);const item=el('article','saved-item');item.append(el('h3','',row.university+' · '+row.department),el('p','',`${row.region} · ${row.track} · ${row.year}`),buttons(row,getInput()));list.append(item);}}
      renderComparison();refreshButtons();}
    function renderComparison(){const container=$('comparison');container.replaceChildren();if(!compare.size)return;container.append(el('h3','','나란히 비교하기'),el('p','feature-help',getInput()?'현재 분석 입력을 기준으로 어울림·비교 조건을 갱신합니다. 희망 지역 밖의 찜도 비교표에는 유지합니다.':'분석 전에는 학과 정보만 비교합니다. 입력 후 나의 다음 찾기를 눌러 주세요.'));
      const table=el('table','comparison-table');const caption=el('caption','','선택한 대학·학과 비교');table.append(caption);const head=el('thead'),tr=el('tr');const first=el('th','','비교 항목');first.scope='col';tr.append(first);const entries=[...compare].map(id=>lookup.get(id));table.style.minWidth=(130+230*entries.length)+'px';entries.forEach(row=>{const th=el('th','',row.university+'\n'+row.department);th.scope='col';tr.append(th);});head.append(tr);table.append(head);const body=el('tbody');
      const values=[['지역',r=>r.region],['자료·전형',r=>r.year+'학년도 · '+r.track],['전공 어울림',r=>{const v=view(r);return v.fit?v.fit.score+'%':'분석 전';}],['지원 탐색 분류',r=>{const a=view(r).assessment;return a?(labels[a.group]||'탐색 범위 밖')+(a.basis==='none'?'':' · 임시 비교'):'분석 전';}],['비교 성적',r=>{const a=view(r).assessment;return !a?'분석 전':a.basis!=='none'?`${a.grade.toFixed(2)} (${a.basis==='converted'?'직접 입력한 환산등급':'단순 평균'})`:'5등급제 컷 비교 미제공';}],['과거 70% 컷',r=>getInput()?.scale===5?'5등급으로 변환하지 않음':r.cut70>=1&&r.cut70<=9&&r.cut70>=r.cut50?r.cut70.toFixed(2)+' (2026·9등급 자료)':'자료 기준 확인 필요'],['지원 조건',r=>conditionText(view(r).assessment)],['모집·경쟁률',r=>`2026 자료: ${r.seats||'미기재'}명 · ${r.competition||'미기재'}:1`],['탐색 과목',r=>view(r).profile?.subjects.join(' · ')||'분야 확인 필요'],['배우는 내용(분야 공통)',r=>view(r).guide?.learn.join(' · ')||'학과 공식 안내 확인'],['관련 진로(분야 공통)',r=>view(r).guide?.jobs.join(' · ')||'학과 공식 안내 확인'],['준비 활동 예시',r=>view(r).guide?.activities[0]||'전공 관련 탐구 질문 정하기']];
      values.forEach(([name,get])=>{const row=el('tr');const th=el('th','',name);th.scope='row';row.append(th);entries.forEach(entry=>row.append(el('td','',get(entry))));body.append(row);});table.append(body);const scroll=el('div','comparison-scroll');scroll.tabIndex=0;scroll.setAttribute('role','region');scroll.setAttribute('aria-label','대학·학과 비교표, 좁은 화면에서는 좌우로 스크롤');scroll.append(table);container.append(scroll,el('p','feature-help','전공 설명은 분야별 공통 안내입니다. 실제 교육과정·모집인원·자격 요건은 대학별 최신 공식 자료를 확인하세요.'));
    }
    renderSaved();
    return {getReviews:()=>reviews,refresh:renderSaved,decorate(card,row,input){
      if(input.scale===9){const a=row.assessment||engine.assess(row,{...input,reviews});const status=el('div','condition-status');status.append(el('strong','',a.basis==='converted'?'직접 입력한 환산등급 반영':'평균등급 단순 비교 · 환산 미반영'),el('p','',conditionText(a)));card.append(status);}
      card.append(buttons(row,input));
    }};
  }};
})();
