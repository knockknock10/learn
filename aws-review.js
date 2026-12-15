// A topic quiz may cover several task statements. Never present topic scores as official domain scores.
function awsReviewData(){
  const lessons=allTopics().map(x=>x.topic);
  const byID=new Map(lessons.map(t=>[t.id,t]));
  const tasks=CLF_CURRICULUM.coverage.map(([id,title,ids])=>{
    const topics=ids.map(k=>byID.get(k));
    const completed=topics.filter(t=>passed(t.id)).length;
    return {id,title,topics,completed,ready:completed===topics.length};
  });
  const exams=[CLF_CURRICULUM.weeks.find(w=>w.timedMinutes),CLF_MOCK_B];
  const score=w=>studyRecord(checkpointId(w))?.last;
  const weak=lessons.filter(t=>studyRecord(t.id)&&!passed(t.id));
  const fresh=lessons.filter(t=>!studyRecord(t.id));
  const review=lessons.filter(t=>passed(t.id)&&due(t.id));
  const next=weak[0]||fresh[0]||review[0];
  const checkpoint=CLF_CURRICULUM.weeks.find(w=>w.topics?.length&&w.checkpoint&&!passed(checkpointId(w)));
  const exam=exams.find(w=>score(w)==null);
  return {lessons,tasks,exams,score,weak,fresh,review,next,checkpoint,exam};
}
function awsReviewRow(t){
  return `<div><strong>${esc(t.title)}</strong> <small>${studyRecord(t.id)?studyRecord(t.id).last+'% latest':'Untested'}</small><div class="pp-actions"><a class="pp-link" href="${topicHref(t)}">Lesson</a><a class="pp-link" href="${quizHref(t)}">Quiz</a><a class="pp-link" href="${notebookHref(t)}">Notes</a></div></div>`;
}
function awsReviewPage(){
  const {lessons,tasks,exams,score,weak,fresh,review,next,checkpoint,exam}=awsReviewData();
  const target=next?topicHref(next):checkpoint?checkpointHref(checkpoint):exam?checkpointHref(exam):STUDY_BASE+'/revision';
  const action=next?next.title:checkpoint?checkpoint.title+' checkpoint':exam?mockTitle(exam):'Open revision';
  const reason=weak.length?'Start with a quiz you missed. Explain the incorrect options before trying again.':fresh.length?'Take the next lesson and quiz. Reading alone does not update a quiz score.':review.length?'A previous pass is due for recall. Try the scenario with the notes closed.':checkpoint?'Complete a weekly checkpoint to test topics together.':exam?'Try an unused timed form. Save the second form until you have reviewed the first.':'Review your latest mistakes and check the official practice material. A local percentage cannot predict your scaled exam result.';
  return `<div class="pp pp-flow"><h2>CLF-C02 study check</h2>
    <p>${tasks.filter(x=>x.ready).length} of ${tasks.length} tasks have a passing quiz for every linked lesson. These are practice results saved in this browser.</p>
    <div class="pp-feedback pp-flow"><strong>${weak.length} below 80% · ${fresh.length} untested · ${review.length} due</strong>${prepText(reason)}<a class="pp-btn pp-main" href="${target}">${esc(action)}</a></div>
    ${awsCaseView()}
    <h3>Check your reasoning by objective</h3><p>A topic can support several objectives. The percentages below are exam weights. The counts reflect mapped lessons, with the latest attempt used for each quiz.</p>
    ${MOCK_DOMAINS.map((domain,i)=>{
      const mapped=tasks.filter(x=>x.id.startsWith((i+1)+'.'));
      return prepDetail(domain+' · '+[24,30,34,12][i]+'% · '+mapped.filter(x=>x.ready).length+'/'+mapped.length+' tasks covered by passes',
        mapped.map(x=>`<div class="pp-flow"><h3>${esc(x.id+' · '+x.title)}</h3>${x.topics.map(awsReviewRow).join('')}</div>`).join(''));
    }).join('')}
    ${prepDetail('Exam skills across all four domains',prepText('These three lessons bring several objectives together. Their results are separate from the 19 task counts above.')+
      CLF_CURRICULUM.coveragePractice.map(([id,desc])=>`<div class="pp-task">${awsReviewRow(lessons.find(t=>t.id===id))}<small>${esc(desc)}</small></div>`).join(''))}
    <h3>Timed exam evidence</h3>${exams.map(w=>`<a class="pp-link" href="${checkpointHref(w)}">${esc(mockTitle(w))} · ${score(w)==null?'No submitted result':score(w)+'% latest'}</a>`).join('')}
    <p>Each form has 65 original questions and a 90-minute timer. Use the result to find what to revisit. AWS uses scaled scoring and includes unscored items.</p>
    <h3>Official readings for every lesson</h3>
    <p>Pick the topic you need. Read one source, close it and explain when the service would be the wrong choice.</p>
    ${CLF_CURRICULUM.weeks.filter(w=>w.topics?.length).map(w=>prepDetail(w.title,w.topics.map(t=>`<div class="pp-flow"><h3>${esc(t.title)}</h3>${t.sources.map(s=>prepExternal(s.url,s.title)).join('')}<a class="pp-btn" href="${topicHref(t)}">Back to lesson</a></div>`).join(''))).join('')}
    ${prepExternal(READING.aws1[1],READING.aws1[0])}
    <div class="pp-actions"><a class="pp-btn" href="${STUDY_BASE}/coverage">Coverage and services</a><a class="pp-btn" href="#placements/guide">2027 study guide</a></div></div>`;
}
