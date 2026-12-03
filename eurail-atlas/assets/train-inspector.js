import{escapeHTML as esc,formatNumber as fmt,selectedDays,sumDays,publicTrainLabels,stationMapPoint}from'./atlas-core.js?v=8af4db9c687b74df';
import{serviceSleepHTML}from'./sleep-service.js?v=8a65912ea6fb3c6f';
import{replacementHTML}from'./replacement-service.js?v=f412953400f9aa28';
import{callPermissionNote,continuationAvailabilityNote,continuationPolicyText}from'./through-continuations.js?v=41eac11a0eaff5fb';
import{callId,groupSegmentRoutes,journeyDaily,sourceServiceDesignations,formatClock,routeRuns,policyJourneysForSelection,serviceDates,runDisplayClockTimes,runUsesStationTimezones,betweenJourneys}from'./train-services.js?v=b74a932187930f75';
import{supplementalRouteGroups,publishedJourneys}from'./supplemental-availability.js?v=a1c757989a4c2200';
import{runSelectionId}from'./native-public-numbers.js?v=14d15b0f7fa61736';
import{hasClockCoverageGaps}from'./clock-coverage.js?v=4b57c256b9e0501a';
import{withheldClockNoticeHTML,loadClockNotices,clockNoticesSettled}from'./clock-notice.js?v=8fcfea3d99c98ce4';

const dayText=dates=>dates.map(date=>new Date(date+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'})).join(' · ');

export function setupTrainInspector({getState,getDates,getJourneys,station,sourceName,loadTimetables,onFocus,onBack,onRetry,onStation,getSupplementalKey=()=>null,loadSupplementalAvailability,getNumberMetadataStatus=()=>({}),onRetryNumberMetadata,onGroups=null}){
  let edgeId='',routeKey='',trainLabel='',runId='',generation=0,loading=false,failure=false,timetable=null,groups=[],listScroll=0,cityRouteLimit=80,stretchKeys=null;
  let supplemental=null,supplementalKey=null,supplementalController=null,supplementalLoading=false,supplementalError=false,supplementalGeneration=0;
  const name=id=>station(id).name||'Recorded station';
  const numberMetadataNote=()=>getNumberMetadataStatus().failed?'<p class="helper" role="status">Additional public train numbers could not load. Source routes and times remain available. <button class="text-button" id="retryNativeNumbers">Retry numbers →</button></p>':'';
  const bindNumberRetry=root=>root.querySelector('#retryNativeNumbers')?.addEventListener('click',()=>{Promise.resolve(onRetryNumberMetadata?.()).then(()=>render());});
  const scrollPanel=()=>{const body=document.getElementById('inspectorScroll');return body?.clientHeight>0?body:document.getElementById('inspector');};
  const endpoints=group=>`${esc(group.sourceStopNames?.[0]||name(callId(group.stops[0])))} → ${esc(group.sourceStopNames?.at(-1)||name(callId(group.stops.at(-1))))}`;
  function reset(){stretchKeys=null;edgeId='';routeKey='';trainLabel='';runId='';generation++;loading=false;failure=false;timetable=null;groups=[];cityRouteLimit=80;supplementalGeneration++;supplementalController?.abort();supplementalController=null;supplementalLoading=false;supplementalError=false;}
  function ensureSupplemental(journeys){
    const key=getSupplementalKey();if(key!==supplementalKey){supplementalGeneration++;supplementalController?.abort();supplementalController=null;supplemental=null;supplementalKey=key;supplementalLoading=false;supplementalError=false;}
    if(!key||!loadSupplementalAvailability||!journeys||supplemental||supplementalLoading||supplementalError)return;
    const state=getState(),dates=getDates(),days=selectedDays(state.day,dates);
    if(!journeys.some(j=>!journeyDaily(j,state,dates).some((n,i)=>days.includes(i)&&n>0)&&journeyDaily(j,{...state,alternatives:true},dates).some((n,i)=>days.includes(i)&&n>0)))return;
    const ticket=++supplementalGeneration,controller=new AbortController();supplementalController=controller;supplementalLoading=true;
    Promise.resolve().then(()=>loadSupplementalAvailability({signal:controller.signal})).then(value=>{if(ticket!==supplementalGeneration)return;supplemental=value;supplementalLoading=false;render();},error=>{if(ticket!==supplementalGeneration||error.name==='AbortError')return;supplementalLoading=false;supplementalError=true;render();});
  }
  function back(){if(!routeKey&&stretchKeys){stretchKeys=null;render();return true;}if(!routeKey)return false;routeKey='';trainLabel='';runId='';generation++;onBack();render();const panel=scrollPanel();if(panel)panel.scrollTop=listScroll;return true;}
  function currentGroup(){return groups.find(group=>group.key===routeKey);}
  async function choose(group){
    stretchKeys=null;if(!routeKey)listScroll=scrollPanel()?.scrollTop||0;routeKey=group.key;trainLabel='';runId='';timetable=null;loading=true;failure=false;const ticket=++generation;
    onFocus(group);render();const panel=scrollPanel();if(panel)panel.scrollTop=0;document.getElementById('trainRouteBack')?.focus({preventScroll:true});
    try{const result=await loadTimetables(group);if(ticket!==generation)return;timetable=result;}
    catch{if(ticket!==generation)return;failure=true;}
    if(ticket===generation){loading=false;render();}
  }
  // Between two stations, a run shows its time at the boarding and alighting stations; otherwise its first and last.
  function runSpanText(run,group,edge){
    const times=runDisplayClockTimes(run),span=edge?._between?betweenJourneys([{source:'',snapshot:'',id:'',stops:group.stops||[]}],edge._between.from,edge._between.to)[0]?._match:null;
    const start=span?times[span.from]:times[0],end=span?times[span.to]:times.at(-1);
    return `${formatClock(start?.[1]??start?.[0])} → ${formatClock(end?.[0]??end?.[1])}`;
  }
  function render(edge,error=false){
    const root=document.getElementById('segmentTrains');if(!root)return;
    if(edge){if(edge.id!==edgeId){reset();edgeId=edge.id;}root._trainEdge=edge;}
    edge=root._trainEdge;if(!edge)return;
    const atStation=!!edge._stationIds&&!edge._cityConnection&&!edge._directLookup;
    const state=getState(),dates=getDates(),journeys=getJourneys(edge.id),days=Math.max(1,selectedDays(state.day,dates).length);
    // Additional complete routes read the patterns as published (supplemental-availability.js).
    const published=publishedJourneys(journeys);ensureSupplemental(published);
    const normalGroups=edge._supplementalOnly?[]:edge.cityGroups||groupSegmentRoutes(journeys,edge,state,dates);let extraGroups=[];
    try{extraGroups=supplementalRouteGroups(published,edge,state,dates,supplemental);}catch{supplementalError=true;}
    groups=[...normalGroups,...extraGroups];onGroups?.(groups);
    if(routeKey&&!currentGroup()){routeKey='';trainLabel='';runId='';generation++;onBack();}
    const group=currentGroup();root.className='segment-trains';
    const sleepMarkup=group=>serviceSleepHTML(group,item=>sumDays(item,state.day,dates));
    if(!group){
      const normalShown=edge._cityArea?normalGroups.slice(0,cityRouteLimit):normalGroups;
      const extraShown=edge._cityArea?extraGroups.slice(0,Math.max(0,cityRouteLimit-normalGroups.length)):extraGroups;
      const more=edge._cityArea&&groups.length>cityRouteLimit?`<p class="helper">Showing ${fmt(cityRouteLimit)} of ${fmt(groups.length)} route groups.</p><button class="text-button" id="loadMoreCityRoutes">Load more routes ↓</button>`:'';
      const cards=(items,offset=0,extra=false)=>`<div class="route-service-list">${items.map((g,i)=>`<article class="route-service-card"><button class="route-service" data-route-index="${offset+i}"><strong>${esc(g.operator)}</strong>${g.lineDesignations?.length?`<small class="source-service-designation">Line: ${g.lineDesignations.map(esc).join(' · ')}</small>`:''}${extra?'<small>Additional native source · separate from frequency totals</small>':''}${g.availabilityOnly?'<small>Dated through service · partial coverage</small>':''}${g.logicalOverlapAlternative?'<small>Shares the same train on this selected stretch; counted once in totals.</small>':''}${g.serviceMode==='temporary_replacement_bus'?'<small class="replacement-label">Temporary rail-replacement bus</small>':''}<span>${endpoints(g)}</span><small>${g.stops.length} ${g.availabilityOnly?'recorded stops':'stops'} · ${fmt((g.routeCount??g.count)/days)} / day</small><small>${g.serviceMode==='temporary_replacement_bus'?'Replacement services':'Trains'}: ${g.labels.length?esc(g.labels.slice(0,8).map(n=>n.label).join(', '))+(g.labels.length>8?` +${g.labels.length-8} more`:''):'public number unavailable'}</small><span class="route-service-action">Times & full route →</span></button>${sleepMarkup(g)}</article>`).join('')}</div>`;
      const normal=edge._supplementalOnly?'':`<h4 class="detail-heading">${edge._cityArea?'SERVICES THROUGH THIS CITY AREA':atStation?'SERVICES AT THIS STATION':'SERVICES ON THIS CONNECTION'}</h4>${journeys?`<p class="helper">${fmt(normalGroups.length)} route${normalGroups.length===1?'':'s'} · ${fmt(normalGroups.reduce((sum,g)=>sum+g.count,0)/days)} scheduled services / day. Select a route for its train numbers, dates and full stopping pattern.</p>${cards(normalShown)}${normalGroups.length?'':'<p class="helper">No recorded services match the selected dates and filters.</p>'}`:error?'<p class="helper">The complete train list could not load.</p><button class="text-button" id="retrySegmentTrains">Retry train list →</button>':'<p class="helper" role="status">Loading every matching service and its full route…</p>'}`;
      const additional=extraShown.length?`<h4 class="detail-heading">ADDITIONAL COMPLETE ROUTES</h4><p class="helper">Published full routes from your selected sources, shown separately from the frequency totals. Each retains its original train, date and pass information.</p>${cards(extraShown,normalGroups.length,true)}`:supplementalLoading?'<p class="helper" role="status">Checking additional complete native routes…</p>':supplementalError?'<p class="helper">Additional native routes could not load.</p><button class="text-button" id="retrySupplementalRoutes">Retry additional routes →</button>':'';
      // A map click on a stretch several of this station's routes share lists only those routes.
      const stretch=stretchKeys?groups.map((g,i)=>[g,i]).filter(([g])=>stretchKeys.has(g.key)):null;
      if(stretch?.length){
        root.innerHTML=numberMetadataNote()+`<button class="train-route-back text-button" id="stretchRoutesBack">← ${edge._cityArea?'All city routes':'All services at this station'}</button><h4 class="detail-heading">ROUTES ON THIS STRETCH</h4><p class="helper" role="status">${fmt(stretch.length)} of this ${edge._cityArea?'city area’s':'station’s'} ${fmt(groups.length)} routes use the stretch you clicked. Select one for its train numbers, dates and full stopping pattern.</p><div class="route-service-list stretch-route-list">${stretch.map(([g,i])=>cards([g],i,extraGroups.includes(g)).replace(/^<div class="route-service-list">|<\/div>$/g,'')).join('')}</div>`;
        bindNumberRetry(root);
        root.querySelector('#stretchRoutesBack').onclick=()=>{stretchKeys=null;render();document.querySelector('#segmentTrains [data-route-index]')?.focus({preventScroll:true});};
        root.querySelectorAll('[data-route-index]').forEach(button=>button.onclick=()=>choose(groups[Number(button.dataset.routeIndex)]));
        return;
      }
      stretchKeys=null;
      root.innerHTML=numberMetadataNote()+normal+additional+more;bindNumberRetry(root);
      root.querySelector('#loadMoreCityRoutes')?.addEventListener('click',()=>{cityRouteLimit+=80;render();root.querySelector('#loadMoreCityRoutes')?.focus({preventScroll:true});});
      root.querySelectorAll('[data-route-index]').forEach(button=>button.onclick=()=>choose(groups[Number(button.dataset.routeIndex)]));
      root.querySelector('#retrySegmentTrains')?.addEventListener('click',onRetry);root.querySelector('#retrySupplementalRoutes')?.addEventListener('click',()=>{supplementalError=false;render();});return;
    }
    const routeState=group.supplementalAvailability?{...state,alternatives:true}:state,runs=routeRuns(group,timetable?.journeys||new Map(),routeState,dates),labels=group.labels;
    if(trainLabel&&!labels.some(label=>label.label===trainLabel)){trainLabel='';runId='';}
    const filteredRuns=trainLabel?runs.filter(run=>run.label===trainLabel):runs;
    const selectedRun=filteredRuns.find(run=>runSelectionId(run)===runId),policyRows=policyJourneysForSelection(group.journeys,{trainLabel,run:selectedRun,dates}),activeLabels=trainLabel?labels.filter(label=>label.label===trainLabel):labels;
    const missingClocks=hasClockCoverageGaps(policyRows,timetable?.journeys,state.day,dates),scope=timetable?.status;
    const lineDesignations=sourceServiceDesignations(policyRows.filter(journey=>sumDays(journey,state.day,dates)>0));
    root.innerHTML=numberMetadataNote()+`<button class="train-route-back text-button" id="trainRouteBack">← ${edge._cityArea?'All city routes':atStation?'All services at this station':'All services on this connection'}</button><div class="route-focus-note"><span>${group.supplementalAvailability?'Native route selected · map filters retained':'Full route highlighted'}</span><button class="text-button" id="clearTrainFocus">Restore map</button></div><h4 class="train-route-title">${endpoints(group)}</h4><p class="helper">${esc(group.operator)} · ${group.stops.length} ${group.availabilityOnly?'recorded stops':'stops'} · ${fmt((group.routeCount??group.count)/days)} services / day</p>${group.logicalOverlapAlternative?'<p class="helper">Shares the same train on this selected stretch; counted once in totals.</p>':''}${group.supplementalAvailability?'<p class="helper">Additional native source observation · separate from map frequency totals. Original pass restrictions still apply.</p>':''}${continuationAvailabilityNote(policyRows)?'<p class="helper">'+esc(continuationAvailabilityNote(policyRows))+'</p>':''}${continuationPolicyText(policyRows,state,dates)?'<p class="helper">'+esc(continuationPolicyText(policyRows,state,dates))+'</p>':''}${replacementHTML(group.journeys[0])}${lineDesignations.length?`<p class="helper source-service-designation">Line: ${lineDesignations.map(esc).join(' · ')}</p>`:''}${sleepMarkup(group)}<label class="train-number-filter" for="routeTrainNumber">Train number<select id="routeTrainNumber"><option value="">All ${labels.length||''} train numbers</option>${labels.map(label=>`<option value="${esc(label.label)}"${label.label===trainLabel?' selected':''}>${esc(label.label)}</option>`).join('')}</select></label>${activeLabels.length?`<div class="train-number-list">${activeLabels.map(label=>`<button class="train-number${trainLabel===label.label?' active':''}" data-train-number="${esc(label.label)}">${esc(label.label)}<small>${esc(dayText(serviceDates(label.daily,state,dates)))}</small></button>`).join('')}</div>`:''}<h4 class="detail-heading">SCHEDULED DEPARTURES</h4>${loading?'<p class="helper" role="status">Loading departure and arrival times…</p>':failure?'<p class="helper">Departure times could not load.</p><button class="text-button" id="retryTrainTimes">Retry times →</button>':filteredRuns.length?`<p class="helper">${runUsesStationTimezones(filteredRuns[0])?'Times are local to each station; the timezone is shown beside each stop.':'Times use '+esc(filteredRuns[0].timezone||'the timetable source')+'.'} +1 means the next day after the service date. Select a departure for all stop times.</p><div class="train-run-list">${filteredRuns.map((run,i)=>`<button class="train-run${runSelectionId(run)===runId?' active':''}" data-run-index="${i}" aria-expanded="${runSelectionId(run)===runId}"><strong>${esc(run.label||'Scheduled train')}</strong><span>${runSpanText(run,group,edge)}</span><small>${esc(dayText(run.dates))}</small></button>`).join('')}</div>`:scope?.restricted?withheldClockNoticeHTML(scope,group.source):'<p class="helper">Exact departure times are unavailable in this release. The recorded operating dates and full route are shown here.</p>'}${!loading&&!failure&&(missingClocks&&!scope?.restricted||scope?.observation)?`<p class="helper">${scope?.restricted?'':missingClocks?'Timetable coverage is partial for the selected dates; some recorded trains have dates only.':''}${scope?.observation?' Clock times use a newer observation of the same source, matched to the complete calls, train labels and service dates. Frequencies retain the map snapshot.':''}</p>`:''}<h4 class="detail-heading" id="trainStopsHeading">${selectedRun?(group.availabilityOnly?'RECORDED STOPS · ':'ALL STOPS · ')+esc(selectedRun.label||'SELECTED TRAIN'):(group.availabilityOnly?'RECORDED STOPPING PATTERN':'FULL STOPPING PATTERN')}</h4><div class="train-stop-table-wrap"><table class="train-stop-table"><thead><tr><th>Station</th>${selectedRun?'<th>Arrives</th><th>Departs</th>':''}</tr></thead><tbody>${(selectedRun?.journey.stops||group.stops).map((call,i)=>`<tr${(edge._stationIds||[edge.a,edge.b]).includes(callId(call))?' class="clicked-segment-stop"':''}><th scope="row"><button class="station-link" data-open-station="${esc(callId(call))}">${esc(selectedRun?.journey.sourceStopNames?.[i]||group.sourceStopNames?.[i]||name(callId(call)))}</button>${!stationMapPoint(station(callId(call)))?'<small>Location unavailable · timetable retained</small>':''}${selectedRun&&runUsesStationTimezones(selectedRun)?'<small>'+esc(selectedRun.callTimezones[i])+'</small>':''}${callPermissionNote(selectedRun?.journey||group.journeys[0],i,'pickup')?'<small>'+esc(callPermissionNote(selectedRun?.journey||group.journeys[0],i,'pickup'))+'</small>':''}${callPermissionNote(selectedRun?.journey||group.journeys[0],i,'dropoff')?'<small>'+esc(callPermissionNote(selectedRun?.journey||group.journeys[0],i,'dropoff'))+'</small>':''}</th>${selectedRun?`<td>${selectedRun.timepoints?.[i]===false?'≈ ':''}${formatClock(runDisplayClockTimes(selectedRun)[i]?.[0])}</td><td>${selectedRun.timepoints?.[i]===false?'≈ ':''}${formatClock(runDisplayClockTimes(selectedRun)[i]?.[1])}</td>`:''}</tr>`).join('')}</tbody></table></div><p class="detail-note">${sourceName(group.source)?`Source: ${esc(sourceName(group.source))}. `:''}Routes combine numbers only for the same provider, service mode and complete ordered stop sequence. Map alignments remain representative; exact operating tracks are unverified.${selectedRun?._publicNumberSource?' Public number: SNCF Voyageurs NeTEx, matched to these exact calls, clocks and dates.':''}</p>`;
    if(scope?.restricted&&!clockNoticesSettled()){const ticket=generation;loadClockNotices().then(()=>{if(ticket===generation)render();});}
    bindNumberRetry(root);root.querySelector('#trainRouteBack').onclick=back;root.querySelector('#clearTrainFocus').onclick=back;
    root.querySelector('#routeTrainNumber').onchange=event=>{trainLabel=event.target.value;runId='';render();};
    root.querySelectorAll('[data-train-number]').forEach(button=>button.onclick=()=>{trainLabel=trainLabel===button.dataset.trainNumber?'':button.dataset.trainNumber;runId='';render();});
    root.querySelectorAll('[data-run-index]').forEach(button=>button.onclick=()=>{const run=filteredRuns[Number(button.dataset.runIndex)];runId=runId===runSelectionId(run)?'':runSelectionId(run);render();if(runId)document.getElementById('trainStopsHeading')?.scrollIntoView({block:'start'});});
    root.querySelectorAll('[data-open-station]').forEach(button=>button.onclick=()=>onStation?.(button.dataset.openStation));
    root.querySelector('#retryTrainTimes')?.addEventListener('click',()=>choose(group));
  }
  // Map picks: open one route, or list the routes sharing the clicked stretch.
  function pickRoutes(keys){
    const matches=groups.filter(group=>keys.includes(group.key));if(!matches.length)return false;
    if(matches.length===1){if(matches[0].key!==routeKey)choose(matches[0]);return true;}
    if(routeKey){routeKey='';trainLabel='';runId='';generation++;onBack();}
    stretchKeys=new Set(matches.map(group=>group.key));render();document.getElementById('stretchRoutesBack')?.scrollIntoView({block:'start'});
    document.querySelector('#segmentTrains .stretch-route-list [data-route-index]')?.focus({preventScroll:true});
    return true;
  }
  return{render,reset,back,pickRoutes,get groups(){return groups;},get focused(){return!!routeKey;},get routeKey(){return routeKey;}};
}
