'use strict';
(() => {
  const $=id=>document.getElementById(id);
  const engine=window.CareerEngine;
  const rows=window.ADMISSIONS_DATA;
  if(!engine||!Array.isArray(rows)||!window.CareerFeatures){$('form-error').textContent='자료를 불러오지 못했어요. data/admissions.js, engine.js, features.js가 같은 폴더 구조로 있는지 확인해 주세요.';$('profile-form').querySelector('button[type=submit]').disabled=true;return;}
  const chosen={interests:new Set(),subjects:new Set()};
  const subjectNames=['국어','수학','영어','사회','역사','물리','화학','생명과학','지구과학','정보','미술','음악','체육','제2외국어'];
  function el(tag,className,text){const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;}
  let currentInput=null;
  const features=window.CareerFeatures.init({el,engine,rows,getInput:()=>currentInput,onReviewChange:()=>{if(currentInput)$('profile-form').requestSubmit();}});
  function invalidate(){currentInput=null;features.refresh();$('form-error').textContent='';if(!$('results').hidden){$('results').hidden=true;$('empty-state').hidden=false;$('result-status').textContent='입력 내용이 바뀌었어요. 다시 분석해 주세요.';}}
  function chips(id,items){items.forEach(item=>{const button=el('button','chip',item.name);button.type='button';button.dataset.value=item.id;button.setAttribute('aria-pressed','false');button.addEventListener('click',()=>{const set=chosen[id];if(set.has(item.id))set.delete(item.id);else{if(id==='interests'&&set.size>=3){$('form-error').textContent='관심 분야는 최대 3개까지 선택해 주세요.';return;}set.add(item.id);}button.setAttribute('aria-pressed',String(set.has(item.id)));invalidate();});$(id).append(button);});}
  chips('interests',engine.profiles);chips('subjects',subjectNames.map(name=>({id:name,name})));
  [...new Set(rows.map(row=>row.region))].sort((a,b)=>a.localeCompare(b,'ko')).forEach(region=>{const option=el('option','',region);option.value=region;$('region').append(option);});
  const universityCount=new Set(rows.map(row=>row.university)).size;
  $('data-description').textContent=`사용자 제공 2026학년도 학생부교과 자료 ${universityCount}개 대학 · ${rows.length.toLocaleString('ko-KR')}개 전형 행을 사용합니다. 동일 대학·학과는 비교 가능한 전형 1개만 표시합니다. 70% 컷이 없거나 범위를 벗어나거나 50% 컷보다 낮으면 9등급제 성적 비교에서 제외합니다.`;
  function scale(){return Number(document.querySelector('input[name=scale]:checked').value);}
  function updateScale(){const value=scale();$('grade').max=String(value);$('grade-help').textContent=`1.00 ~ ${value}.00`;$('scale-note').textContent=value===5?'2028학년도부터 적용 · 실제 합격선이 없어 관심사 탐색만 제공':'2026학년도 사용자 제공 입결과 성적 비교 · 대학별 환산 미적용';invalidate();}
  document.querySelectorAll('input[name=scale]').forEach(node=>node.addEventListener('change',updateScale));
  for(const id of ['grade','region','experience','special-tracks'])$(id).addEventListener('input',invalidate);
  const names={explore:'어울리는 대학·학과',stable:'안정',target:'적정',reach:'도전',hold:'재검토'};
  const descriptions={explore:'2026 자료의 학과 목록을 바탕으로 한 관심사 추천 · 2028 모집 여부는 공식 계획 확인',stable:'과거 70% 컷보다 비교 등급이 0.50 이상 우수한 후보 · 조건 미확인 시 임시 분류',target:'과거 70% 컷과 비교 등급이 가까운 후보 · 조건 미확인 시 임시 분류',reach:'과거 70% 컷보다 비교 등급이 0.30 초과 ~ 1.00 이내 낮은 후보 · 조건 미확인 시 임시 분류',hold:'입력한 지원 조건이 미충족이거나, 환산등급이 탐색 범위를 벗어난 후보'};
  function renderCard(row,input){
    const card=el('article','recommendation');const top=el('div','card-top');const name=el('div');name.append(el('div','school',row.university+' · '+row.region),el('h4','',row.department));
    const metrics=el('div','card-metrics');
    if(input.scale===9){const admission=el('div','admission-status '+row.group);admission.append(el('strong','',names[row.group]),el('small','',row.group==='hold'?'조건·범위 재확인':row.assessment?.issues.length?'임시 · 조건 확인 필요':'과거 컷 비교(사용자 기준)'));metrics.append(admission);}
    const fit=el('div','fit');fit.append(el('strong','',row.fit.score+'%'),el('small','','전공 어울림'));metrics.append(fit);top.append(name,metrics);card.append(top);
    const tags=el('div','card-tags');
    tags.append(el('span','badge',row.profile.name),el('span','badge',row.track));if(!row.isGeneral)tags.append(el('span','badge caution','지원 자격 확인 필요'));card.append(tags);
    const reasons=[];
    if(row.fit.interest)reasons.push(`관심 분야 ‘${row.profile.name}’와 연결돼요.`);
    if(row.fit.subjects.length)reasons.push(`좋아하는 과목 ${row.fit.subjects.join('·')}을 활용할 수 있는 분야예요.`);
    if(row.fit.keywords.length)reasons.push(`경험에서 ${row.fit.keywords.slice(0,3).map(s=>'‘'+s+'’').join('·')} 키워드를 찾았어요.`);
    if(!row.fit.keywords.length && input.experience.trim())reasons.push('경험에서 이 분야의 등록 키워드는 찾지 못했어요.');
    card.append(el('p','why',reasons.join(' ')));
    const parts=row.fit.parts;const points=value=>Math.round(value*10)/10;
    card.append(el('div','breakdown',`관심 ${points(parts.interest)}/45 · 과목 ${points(parts.subjects)}/35 · 경험 ${input.experience.trim()?points(parts.experience)+'/20':'미입력(제외)'} → ${row.fit.weight}점 만점에서 % 환산`));
    const bottom=el('div','card-bottom');
    if(input.scale===9)bottom.append(el('span','',`${row.year} 70% 컷 ${row.cut70.toFixed(2)} · ${row.assessment.basis==='converted'?'환산':'평균'} 등급 ${row.assessment.grade.toFixed(2)} · 차이 ${row.delta>=0?'+':''}${row.delta.toFixed(2)}`));
    else bottom.append(el('span','','2026 학과 목록 참고 · 5등급제 합격선 미산출'));
    const link=el('a','','공식 입시정보 ↗');link.href='https://www.adiga.kr';link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label',row.university+' '+row.department+' 전형을 어디가에서 확인(새 창)');bottom.append(link);card.append(bottom);
    features.decorate(card,row,input);return card;
  }
  function renderGroup(key,list,input){const section=el('section','group');const head=el('div','group-header');head.append(el('h3','',names[key]),el('span','count',list.length+'개'));section.append(head,el('p','group-desc',descriptions[key]));
    if(!list.length){section.append(el('div','no-results','현재 입력과 자료 범위에서 해당 후보를 찾지 못했어요. 관심 분야·희망 지역을 조정해 보세요.'));return section;}
    const cards=el('div');section.append(cards);let shown=0;const more=el('button','load-more');more.type='button';
    function append(){const next=Math.min(list.length,shown+6);for(let i=shown;i<next;i++)cards.append(renderCard(list[i],input));shown=next;more.textContent=`${names[key]} 후보 6개 더 보기 (${shown}/${list.length})`;more.hidden=shown>=list.length;}
    more.addEventListener('click',append);section.append(more);append();return section;
  }
  $('profile-form').addEventListener('submit',event=>{
    event.preventDefault();$('form-error').textContent='';
    if(!chosen.interests.size||!chosen.subjects.size){$('form-error').textContent='관심 분야와 좋아하는 과목을 각각 1개 이상 선택해 주세요.';return;}
    const input={scale:scale(),grade:Number($('grade').value),region:$('region').value,interests:[...chosen.interests],subjects:[...chosen.subjects],experience:$('experience').value,includeSpecial:$('special-tracks').checked,reviews:features.getReviews()};
    if(!Number.isFinite(input.grade)||input.grade<1||input.grade>input.scale){$('form-error').textContent=`평균 등급은 1.00부터 ${input.scale}.00 사이로 입력해 주세요.`;return;}
    currentInput=input;const output=engine.recommend(rows,input);$('empty-state').hidden=true;$('results').hidden=false;
    $('result-summary').replaceChildren(el('h3','',`${output.count.toLocaleString('ko-KR')}개의 다음 가능성을 찾았어요`),el('p','',`${input.region||'전국'} · ${input.scale}등급제 ${input.grade.toFixed(2)} · ${input.interests.map(id=>engine.profiles.find(p=>p.id===id).name).join(', ')}`),el('p','',input.scale===5?'전공 어울림 순으로 정렬했어요. 입력 성적은 순위나 지원 분류에 반영하지 않았어요.':'전공 어울림 순으로 정렬했어요. 안정·적정·도전은 과거 컷과의 단순 비교예요.'));
    $('mode-notice').textContent=input.scale===5?'5등급제의 첫 대입인 2028학년도 실제 입결이 아직 없습니다. 9등급 컷을 변환하지 않으며, 성적별 안정·적정·도전은 산출하지 않습니다. 아래 후보는 2026 자료의 학과 목록이므로 2028학년도 모집 여부를 공식 계획에서 확인하세요.':'2026학년도 사용자 제공 자료를 비교합니다. 내 평균과 대학별 환산등급은 계산 방식이 다를 수 있어요. 이 분류는 합격 보장이 아니며 수능최저·면접·지원 자격은 별도 확인이 필요합니다.';
    $('result-groups').replaceChildren(...(input.scale===5?['explore']:['stable','target','reach',...(output.groups.hold.length?['hold']:[])]).map(key=>renderGroup(key,output.groups[key],input)));features.refresh();
    $('result-status').textContent=`분석 완료 · 중복 학과 제외 ${output.count}개 후보 · 기본 범위에서 제외된 자격 확인 전형 ${output.stats.restricted.toLocaleString('ko-KR')}행${input.scale===9?' · 컷 기준 확인 필요로 제외 '+output.stats.invalidCuts+'행':''}`;
    $('results-heading').focus({preventScroll:true});if(window.matchMedia('(max-width:760px)').matches)$('results-heading').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth',block:'start'});
  });
  $('sample').addEventListener('click',()=>{
    $('grade').value=scale()===5?'2.50':'3.50';$('region').value='부산';$('experience').value='코딩 동아리에서 웹사이트를 개발했고, 수학 문제를 친구에게 설명하는 활동을 했어요.';
    chosen.interests=new Set(['digital','engineering']);chosen.subjects=new Set(['수학','정보']);
    for(const id of ['interests','subjects'])$(id).querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(chosen[id].has(b.dataset.value))));
    $('special-tracks').checked=false;invalidate();$('profile-form').requestSubmit();
  });
  const dialog=$('scale-dialog');let hasSelectedScale=false;
  dialog.querySelectorAll('button[data-scale]').forEach(button=>button.addEventListener('click',()=>{
    document.querySelector(`input[name=scale][value="${button.dataset.scale}"]`).checked=true;
    hasSelectedScale=true;updateScale();dialog.close();$('profile-heading').scrollIntoView({behavior:'instant',block:'start'});$('grade').focus({preventScroll:true});
  }));
  dialog.addEventListener('cancel',event=>{if(!hasSelectedScale)event.preventDefault();});
  $('change-scale').addEventListener('click',()=>dialog.showModal());
  updateScale();dialog.showModal();
})();
