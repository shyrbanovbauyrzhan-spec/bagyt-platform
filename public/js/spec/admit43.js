export function admissions(g,T,w,num,esc,QUOTA,UNIS){
 const years=[2024,2025,2026], values=years.map(y=>g.grants.find(x=>+x[0]===y)||[y,null,null,null])
 const max=Math.max(1,...values.map(v=>v[1]||0))
 const missing=T(['— дерек расталмаған','— нет подтверждённых данных','— no verified figure'])
 const short=T(['Жалпы конкурс','Общий конкурс','General'])
 const rural=T(['Ауыл квотасы','Сельская квота','Rural quota'])
 const points=T(['Өту балы','Проходной балл','Cutoff'])
 const change=(a,b)=>a==null||b==null?'—':(a-b>0?'+':'')+num(a-b)
 const diff=values[1][1]!=null&&values[2][1]!=null?'<p class="diff43">2026 / 2025 &nbsp; · &nbsp; '+w('gCount')+' <b>'+change(values[2][1],values[1][1])+'</b>'+(values[2][2]!=null&&values[1][2]!=null?' &nbsp; · &nbsp; '+short+' <b>'+change(values[2][2],values[1][2])+'</b>':'')+'</p>':''
 const grants=`<section class="sp-sec" id="s5"><style>
 .charts43{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:20px 0}
 .charts43 article{display:flex;flex-direction:column;gap:6px;border:1px solid #d9e5f5;border-radius:18px;padding:18px;background:#f8fbff;color:#233f65}
 .charts43 article:last-child{border-color:#79a7ee;background:#eaf3ff}
 .charts43 strong{font-size:clamp(21px,2vw,30px);color:#174b92}
 .charts43 i{display:block;height:9px;margin:4px 0 10px;border-radius:6px;background:#dbe6f4}
 .charts43 i span{display:block;background:#457ec7;height:100%;border-radius:6px}
 .charts43 article:last-child i span{background:#1355ad}
 .charts43 footer{display:flex;gap:6px;justify-content:space-between;font-size:14px;align-items:center;padding:6px 0;border-top:1px solid #d9e5f5}
 .diff43{color:#205090;background:#edf5ff;padding:14px;border-radius:12px;line-height:1.65}
 .qt43{border-collapse:collapse;width:100%;margin:12px 0;font-size:14px;table-layout:fixed}
 .qt43 th,.qt43 td{padding:12px 7px;border-bottom:1px solid #d6e1ee;overflow-wrap:anywhere;text-align:center}
 .qt43 th:first-child,.qt43 td:first-child{text-align:left;width:40%}
 .qt43 thead,.qt43 tr:nth-child(even){background:#edf4fc;color:#183e74}
 .qt43 summary{cursor:pointer;line-height:1.5}
 .qt43 small{display:block;font-size:12px}
 .qt43 td b{display:block;font-size:16px}
 .qt43 td span{display:block;font-size:12px}
 .sp-page .sp-ud-grid .wide{grid-column:1/-1;overflow-wrap:anywhere}
 .sp-page .sp-ud-box a{color:#215ca5}
 @media(max-width:650px){.charts43{gap:8px;grid-template-columns:1fr}.charts43 article{display:grid;grid-template-columns:1fr 1fr;padding:14px;align-items:center}.charts43 i{grid-column:1/-1;margin:3px 0}.charts43 article>small{display:none}.charts43 strong{text-align:right}.charts43 footer{display:grid;gap:2px;font-size:13px}.qt43 th,.qt43 td{padding:9px 3px;font-size:12px}.qt43 td b{font-size:14px}.qt43 th:first-child,.qt43 td:first-child{width:36%}.sp-page .sp-ud-head h3{overflow-wrap:anywhere}}
 </style><h2>${w('grants')} · 2024–2026</h2>
 <div class="charts43">${values.map(([y,n,b,r])=>`<article><b>${y}</b><strong>${num(n)}</strong><small>${w('gCount')}</small><i><span style="width:${100*(n||0)/max}%"></span></i><footer>${short}<b>${num(b)}</b></footer><footer>${rural}<b>${num(r)}</b></footer></article>`).join('')}</div>
 ${diff}<p class="sp-note">${T(['Жолақ грант санын көрсетеді. Төмендегі сандар сол жылғы ең төмен өту балын білдіреді.','Полоса показывает число грантов. Ниже указаны минимальные проходные баллы за год.','Bars show grant counts. The figures below are annual cutoff scores.'])} ${missing}.</p></section>`
 const conditions={
 rural:['Ауылдың дамуына қажетті бағдарламалар тізіміне кіретін бағыттарға түсетін ауыл жастарына.','Для сельской молодёжи на программах из перечня направлений, важных для развития села.','For rural youth applying to designated rural development programmes.'],
 disabled:['I немесе II топтағы, бала кезінен мүгедектігі бар азаматтар және мүгедектігі бар балалар.','Граждане с инвалидностью I или II группы, с инвалидностью с детства и дети с инвалидностью.','Citizens with group I or II disabilities, disabilities since childhood or children with disabilities.'],
 disfam:['Бала кезінен мүгедектігі бар балаларды немесе I, II топтағы мүгедектігі бар адамдарды тәрбиелейтін отбасылардың балалары.','Дети из семей, воспитывающих детей с инвалидностью с детства или лиц с инвалидностью I или II группы.','Children in families raising children with disabilities since childhood or people with group I or II disabilities.'],
 orphan:['Жетім балалар, ата-анасының қамқорлығынсыз қалған балалар және кәмелетке дейін осындай жағдайда қалған ҚР жастары.','Дети-сироты, дети без попечения родителей и молодые граждане РК, утратившие родителей или их попечение до совершеннолетия.','Orphans, children without parental care and young citizens who lost their parents or parental care before adulthood.'],
 kandas:['Қазақстан азаматы емес ұлты қазақ талапкерлерге.','Для абитуриентов казахской национальности, не имеющих гражданства Казахстана.','Ethnic Kazakh applicants who are not citizens of Kazakhstan.'],
 veterans:['Басқа мемлекеттердегі ұрыс қимылдарының ардагерлері және жеңілдіктері бойынша ҰОС ардагерлеріне теңестірілгендер.','Ветераны боевых действий в других государствах и ветераны, приравненные по льготам к ветеранам Великой Отечественной войны.','Veterans of combat abroad and veterans with benefits equivalent to those of Great Patriotic War veterans.']
 }
 const rates={rural:35,kandas:4,orphan:1,large:5,single:3,disabled:2,disfam:2,relocate:3,veterans:0.2,conscript:2.5}
 const data=Object.fromEntries(Object.keys(rates).map(k=>[k,{}]))
 for(const [key,byYear] of Object.entries(g.quotas||{}))for(const y of years)if(byYear[y])(data[key]??={})[y]=byYear[y]
 for(const [key,min,total] of g.quotaRows||[])(data[key]??={})[2025]??=[total,min]
 for(const [y,,,r] of values)if(r!=null)(data.rural??={})[y]??=[null,r]
 const entries=Object.entries(data).filter(([k])=>QUOTA[k])
 const byUni=g.uni.filter(x=>x[3]!=null)
 const quotas=`<section class="sp-sec" id="s6"><h2>${w('quotas')}</h2>${entries.length?`<p class="sp-lead">${T(['Әр ұяшықта алдымен грант саны, астында өту балы берілген. Квота атауын бассаң, кімдерге арналғанын оқисың.','Вверху число грантов, ниже проходной балл. Нажми на название квоты, чтобы узнать условия.','Each cell shows grants above the cutoff score. Select a category to read about eligibility.'])}</p>
 <p class="sp-note">${T(['2026 жылғы үлес мемлекеттік тапсырыс бойынша берілген. Әр бағдарламаға барлық квота жүрмейді. Сызықша осы топтың нәтижесі расталмағанын білдіреді.','Проценты показывают доли госзаказа на 2026 год. Не все квоты действуют на каждой программе. Прочерк означает, что результат по группе не подтверждён.','Percentages refer to the national 2026 allocation. Eligibility varies by programme. A dash means no confirmed result for this group.'])}</p><table class="qt43"><thead><tr><th>${w('quotas')}</th>${years.map(y=>'<th>'+y+'</th>').join('')}</tr></thead><tbody>${entries.map(([k,all])=>`<tr><td><details><summary>${esc(T(QUOTA[k][0]))}${rates[k]?'<br><b style="color:#184dab">'+rates[k]+'%</b>':''}</summary>${esc(T(conditions[k]||QUOTA[k][1]))}</details></td>${years.map(y=>all[y]?'<td><b>'+num(all[y][0])+'</b><span>'+num(all[y][1])+'</span></td>':'<td>—</td>').join('')}</tr>`).join('')}</tbody></table>` : ''}<p class="sp-note">${entries.length?missing:T(['Бұл топ бойынша квота нәтижесі расталмаған.','По этой группе нет подтверждённых данных о квотах.','No verified quota results for this group.'])}</p>
 ${byUni.length?`<details><summary>${rural} · ${w('unis')} · 2026</summary><table class="qt43"><thead><tr><th>${w('unis')}</th><th>${short}</th><th>${rural}</th></tr></thead><tbody>${byUni.map(([id,,a,b])=>'<tr><td>'+esc(UNIS[id]?.[0]||id)+'</td><td>'+num(a)+'</td><td>'+num(b)+'</td></tr>').join('')}</tbody></table></details>`:''}</section>`
 return {grants,quotas}
}
