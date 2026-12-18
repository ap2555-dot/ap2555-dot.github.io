const $ = s => document.querySelector(s);
const gh = 'https://github.com/ap2555-dot/';
const lab = gh+'review-evidence-lab';
const projects = {
  lore:['Redtail Studios · Co-founder & CTO','Lore','lore',`
    <p>Before we committed months to making a game, I wanted to know what players loved about similar games and what made them quit. We were spending five weeks trying to answer that question for a single idea.</p>
    <h3>From a player comment to a game mechanic</h3>
    <p>In our <a href="#coop">mobile game research</a>, I kept seeing requests to play with friends. I made the two-hawk puzzle above to illustrate the next step. Add a second player and one hawk can hold the switch while the other reaches the gem. The comment is fictional. The question I’d test is whether players want to depend on each other to solve a puzzle.</p>
    <h3>Start with a one-line pitch</h3>
    <p>I built Lore to connect that pitch to comparable games, player reviews and Twitch activity. A developer can question the comparison and follow a claim back to a player’s words. I built a web app and brought the workflow into Claude and ChatGPT.</p>
    <h3>Why did a popular game have zero reviews?</h3>
    <p>Our research step looked up reviews in a scheduled catalog. A developer could choose a perfectly good comparison that had never been cataloged. The interface made a missing lookup look like an empty market.</p>
    <p>I added collection for the selected games, saved progress between requests and deduplicated reviews on refresh. If a source failed, we kept the last successful collection. I split the number saved from the number actually used in the analysis.</p>
    <h3>What changed</h3>
    <p>Our team could evaluate a concept in under two days. More than 100 developers have used Lore. When I interview developers, I pay particular attention to the parts of a report they still feel they have to verify themselves.</p>
    <div class="actions"><a class="button" href="https://redtail-studios.com/connectors">Explore Lore</a><a href="#sampling">Try the sampling experiment</a></div>`],
  pulsecheck:['Independent project · Cloudflare','PulseCheck','pulse',`
    <p>“Thanks for looking into this. Our entire team still can’t log in.” I use examples like this one because a polite person can have a very urgent problem.</p>
    <h3>Three questions for each message</h3>
    <p>What is it about? How does the customer feel? How quickly should someone look at it? I kept category, sentiment and urgency separate so a product manager can sort feedback by the decision they need to make.</p>
    <h3>How it runs</h3><p>A Cloudflare Worker receives feedback with a source label. Workflows coordinates the analysis, Llama 3 runs on Workers AI, and D1 keeps the results available to the dashboard. You can try a sample ticket and inspect the labels yourself.</p>
    <h3>The next test</h3><p>I’d hold the failure constant and vary the tone of the message. I’d count how often an urgent ticket gets downgraded when a user adds “please” or “thank you.” That reliability study is still an open question.</p>
    <div class="actions"><a class="button" href="https://damp-sunset-0d05.ap2555.workers.dev">Try PulseCheck</a><a href="${gh}PulseCheck">Source on GitHub</a></div>`],
  guardant:['Guardant Health · Product manager','From question to chart','health',`
    <p>Guardant Health was my client before it became my employer. I used to sit in meetings with Marketing and Client Services, turn their requests into tickets, and take the call when a production pipeline broke.</p>
    <h3>The question Finance kept asking</h3><p>A question as simple as “What was our profit last month?” could turn into a week of analysis. People needed help with SQL or Tableau just to get to a chart.</p>
    <p>During a three-day hackathon, I built an MVP with Amazon Bedrock and Knowledge Bases. Finance could ask questions in plain English and see a graph. Legal and healthcare teams could condense a hundred-page document into a shorter brief.</p>
    <h3>After the demo</h3><p>I presented the prototype. Finance, Legal and Client Services later implemented the workflows. The analysis Finance had spent a week on typically took one to two days.</p>
    <h3>Underneath the dashboard</h3><p>In separate data platform work, I built a pipeline that moved Salesforce records into AWS through AppFlow, transformed them and made them queryable in Athena. Being on call for the data changed the questions I asked in product meetings.</p>`],
  keva:['KevaAI · AI product manager intern','The cost of a first home','homes',`
    <p>Two homes can have the same list price and very different out-of-pocket costs. For first-time buyers, a down payment assistance program can change which homes are even worth visiting.</p>
    <h3>Where to put assistance</h3><p>I compared four real estate platforms and worked with a team of seven engineers and designers on a grant calculator, home comparison and an AI assistant. I wanted buyers to see assistance while they were comparing listings, with a clear distinction between an estimate and an approval.</p>
    <h3>The filter I wanted to wait on</h3><p>I mapped more than 70 requirements across two Georgia listing services. We could support a price filter from the listing data. A monthly payment depended on taxes and insurance we couldn’t reliably account for yet.</p><p>I pushed to ship the price filter first. A buyer might eliminate a home based on one number, and we needed to be able to explain that number.</p>`],
  tracker:['Cornell High Tech Club · JavaScript','The internship that disappeared','',`
    <p>A business development internship was on the employer’s site. Our tracker had even fetched it. So why couldn’t students see it?</p><p>The title was “Business Development Management Intern.” Our rules had gaps in strategy coverage and assumed the role and the word “intern” would be next to each other.</p>
    <h3>Small words, real consequences</h3><p>I expanded the role list and allowed a role phrase and an internship marker to appear apart. I also needed “Lead” to filter out senior roles without accidentally hiding “Leadership Development Program.” The public code includes tests for both cases.</p>
    <div class="actions"><a class="button" href="https://high-tech-club-jobs.vercel.app">Open tracker</a><a href="${gh}mba-role-filters">See the filters</a></div>`],
  english:['Personal project · Malayalam & English','ഇംഗ്ലീഷ് പഠിക്കാം','',`
    <p>I wanted someone who reads Malayalam to be able to start practicing spoken English without first navigating a whole app in English.</p>
    <h3>From a phrase to a conversation</h3><p>I built bilingual lessons, listening and speaking practice, short stories and an English conversation partner. The browser handles speech recognition where available. Lesson progress is kept on the device.</p>
    <p>For the public edition I’ve included the interface and lesson material, with a local server for optional conversation and feedback. You can explore the lessons without connecting a model.</p>
    <div class="actions"><a class="button" href="${gh}malayalam-english-practice">Explore the code</a></div>`],
  trading:['Loonycorn · Technical developer','What happens in the next five minutes?','',`
    <p>I was one of the intraday traders using the platform I helped build. If I wanted to compare today’s pattern with years of history, I had to be able to do it while the market was still moving.</p><h3>Two different engineering problems</h3>
    <p>I worked with a five-person team on a Snowflake analytics platform for exploring twenty years of five-minute charts. Separately I built a convolutional neural network to predict the next five minutes.</p>
    <p>Faster historical analysis was a practical win for the trading desk. Whether a forecast would have made money after transaction costs is a separate question. I don’t have a validated return to report.</p>`],
  sampling:['Field note · Interactive','We saved 63,931 reviews. How many did the model see?','',`
    <p>In one Lore run the answer was 200. We saved the reviews for five games and picked up to 40 examples from each, across ratings and dates. The largest archive held 37,800 reviews. The smallest held 210.</p>
    <div class="lab"><label for="cap">Cap per game <output id="limit" for="cap">40</output></label><input id="cap" type="range" min="5" max="500" value="40" step="5"><div aria-live="polite" id="total"></div></div>
    <p>Move the slider past 210. The smallest game runs out of examples. The others keep adding them. Only the 40-review setting reflects that run. The rest are simulations using the same archive sizes.</p>
    <h3>What I’d put in a report</h3><p>“Players in three games described problems joining a session” can be checked against examples. “Most players have problems joining” would require a different sample. A balanced set gives a small game a voice, but it can’t tell us how common a problem is across all players.</p>
    <div class="actions"><a class="button" href="${lab}">Reproduce the numbers</a><a href="#lore">Read about Lore</a></div>`],
  quotes:['Field note · AI evaluation','The complaint inside a positive review','',`
    <p>“My friends and I love this game. It still takes us ten minutes to join each other.”</p><p>I made up that example to illustrate an issue I ran into building Lore. If you only search negative reviews for friction, you miss the people who care enough to work around it.</p>
    <h3>What I check</h3><p>I want to know whether the sample includes different ratings, whether the quoted words occur in the linked review, and whether the words actually support the claim. Those are three different tests.</p>
    <p>A literal match catches invented wording. It can still pass “love this game” as evidence that joining a session is easy. I’d give a reviewer the full source, hide the star rating and ask them to judge that claim independently.</p><div class="actions"><a class="button" href="${lab}">Run the quote checks</a></div>`],
  coop:['Field note · Game research','Would a puzzle game be better with two players?','',`
    <p>While comparing five mobile game genres, I kept seeing requests for ways to play with friends. Social or cooperative play stood out in four genres. In idle games, progression speed stood out instead.</p>
    <p>What caught my attention was the puzzle category. Several leading titles in the sample were built around playing alone. Maybe players wanted a shared puzzle. Maybe they just wanted to compare scores.</p>
    <h3>The smallest test I’d run</h3><p>Give one player the clues and the other the controls. Then offer the same pair a second puzzle they can each solve alone. Watch whether they choose to coordinate again without a prompt.</p>
    <p>I’d record second-round choices and where the conversation stalls. A review theme gave me a prototype to test. Demand for a whole game is still unproven.</p>`],
  resume:['Résumé','Amritha Parimala','',`
    <p>Ithaca, NY · ap2555@cornell.edu · github.com/ap2555-dot</p>
    <h3>Cornell Johnson · MBA, May 2027</h3><p>STEM MBA · Digital Technology Immersion · Forté Fellow<br>VP, Internship Education · High Tech Club</p>
    <h3>Redtail Studios · Co-founder & CTO</h3><p>Jan 2026 – present · Built Lore for game concept research across a catalog of 200,000+ Steam titles. Brought it to the web, Claude and ChatGPT. Cut internal concept research from five weeks to under two days.</p>
    <h3>KevaAI · AI Product Manager Intern</h3><p>May – July 2026 · Worked with seven engineers and designers on home comparison, a grant calculator and an AI assistant for first-time buyers.</p>
    <h3>Guardant Health · Product Manager, NPI Lead</h3><p>July 2024 – July 2025 · Built an Amazon Bedrock prototype later implemented by three teams. Finance analysis time fell from a week to one or two days.</p>
    <h3>Novus · Platform Data Engineer I</h3><p>June 2023 – July 2024 · Worked with Guardant Health on requirements, production support and more than 40 releases.</p>
    <h3>Loonycorn · Technical Developer</h3><p>July 2019 – May 2023 · Built trading analytics and a CNN forecasting model. Developed code examples for 55+ technical courses.</p>
    <h3>College of Engineering Trivandrum · 2019</h3><p>BTech, Applied Electronics and Instrumentation</p>
    <div class="actions"><button class="button" id="print">Print or save PDF</button></div>`]
};
const chapters = [
  ['Bengaluru · 2019','I learned by teaching.','At Loonycorn I wrote examples for courses on Python, machine learning and Spark. I also traded intraday and built tools for our trading desk. It’s hard to ignore a clumsy workflow when you have to use it yourself.',''],
  ['Hyderabad · 2024','My client hired me.','At Novus I listened to Guardant Health teams explain what was breaking and worked on the fixes. Then I joined Guardant as a product manager. I still wanted to write the code, so I spent a hackathon building a tool Finance could question in plain English.','health'],
  ['Ithaca · 2025','I went back to school.','At Cornell Johnson I’m working toward my MBA. As VP of Internship Education for the High Tech Club, I’ve also had a very good reason to care about exactly which jobs our tracker misses.','ithaca'],
  ['Redtail Studios · 2026','We wanted to make games.','We kept losing weeks to deciding which ones to build. That’s how Lore started. Today I’m the CTO, and my favorite part of the job is still sitting with a developer while they pick apart a report.','lore']
];
const dialog=$('dialog'), article=$('article');
let step=0;
function story(){
  const [where,title,body,img]=chapters[step];
  render(where+' · '+(step+1)+' of '+chapters.length,title,img,`<p>${body}</p><div class="actions">${step?'<button id="prev">Previous</button>':''}${step===chapters.length-1?'<a class="button" href="#lore">Explore Lore</a>':'<button class="button" id="next">Next chapter</button>'}</div>`);
  if($('#prev'))$('#prev').onclick=()=>{step--;story()};
  if($('#next'))$('#next').onclick=()=>{step++;story()};
}
// A hypothetical co-op mechanic for the Lore research note.
function hawk(player, color, shade, light) {
  return `<g class="hawk p${player}">
    <g transform="translate(0 -1)">
      <g class="float">
        <path fill="#211835" d="M-18-3h9v-6h5v-4h11v2h4v5h4v5h-5v4h-4v3h-15v-2h-4v-2h-6z"/>
        <path fill="${shade}" d="M-17-2h9v-6h6v-4h8v2h4v7h-1v5h-4v3H-8V3h-5v-2h-4z"/>
        <path fill="${color}" d="M-14-2h8v-5h3v-4h10v2h2v6h-2v3h-12v2h-4v-2h-5z"/>
        <path fill="#fff3d4" d="M-1-6h10v4h-3v4h-3v2h-5v-4h-3v-3h4z"/>
        <path fill="#1d1837" d="M2-8h8v4h-2v2H3v-1H1v-4H-1v-2h3z"/>
        <path fill="#e9ffff" d="M5-7h2v2H5z"/>
        <path fill="#ffb934" d="M9-5h3v1h2v2h-2v-1H9zM-5 5h3v2h-4V6h1zM2 5h3v2H2z"/>
        <path fill="${light}" d="M-2-12h8v1h-8zM-17-2h4v1h-4z"/>
        <g class="wing">
          <path fill="#271738" d="M-2 1h-9v-3h-3v-4h-2v-6h5v2h4v2h4v2h3v6h-2z"/>
          <path fill="${color}" d="M-15-11h3v2h5v2h3v2h3v5h-9v-3h-3v-4h-2z"/>
          <path fill="${light}" d="M-15-11h3v2h4v2h-4v-1h-3zM-6-6h2v2h-2z"/>
          <path fill="${shade}" d="M-12-6h2v2h3v2h4v2h-7v-3h-2z"/>
        </g>
      </g>
    </g>
  </g>`;
}

function lorePreview() {
  return `<div class="grove" role="group" aria-label="Lore co-op puzzle concept">
    <svg viewBox="0 0 240 120" aria-hidden="true" shape-rendering="crispEdges">
      <g class="fireflies" fill="#ffec87">
        <path d="M26 49h1v4h-1zM25 50h3v1h-3zM118 33h2v2h-2zM157 58h1v1h-1zM71 75h2v2h-2zM213 30h2v2h-2zM121 87h2v2h-2zM57 48h2v2h-2z"/>
      </g>
      <path fill="#1b173c" d="M36 81v-5h4v-3h20v3h4v5zM133 79h20v6h-20zM133 32h20v5h-20z"/>
      <path class="pad" fill="#ff816b" d="M40 79v-5h20v5z"/>
      <path fill="#fff4b7" d="M42 74h16v1H42z"/>
      <g class="gate">
        <path fill="#ff5287" opacity=".33" d="M136 35h14v46h-14z"/>
        <path fill="#f73e82" d="M140 36h6v44h-6z"/>
        <path fill="#ffd7d9" d="M142 36h2v44h-2z"/>
        <path fill="#431843" d="M134 53h3v-5h3v-2h6v2h3v5h3v13h-18z"/>
        <path fill="#ffdca4" d="M136 55h3v-6h8v6h3v9h-14z"/>
        <path fill="#6f235a" d="M141 51h4v4h-4zM142 57h2v5h-2z"/>
      </g>
      <path fill="#bb9adc" d="M134 79h18v2h-18zM134 36h18v2h-18z"/>
      <g class="gem">
        <path fill="#653656" d="M178 54l5-7h15l5 7-12 15z"/>
        <path fill="#ffb126" d="M180 54l4-5h13l4 5-10 12z"/>
        <path fill="#fff98c" d="M180 54l4-5h13l4 5z"/>
        <path fill="#fffddd" d="M186 54l5-5 4 5zM175 46h5v1h-5zM177 44h1v5h-1zM203 60h5v1h-5zM205 58h1v5h-1z"/>
        <path fill="#fa712d" d="M195 54h6l-10 12z"/>
        <path fill="#ffea64" d="M186 54h9l-4 12z"/>
      </g>
      ${hawk(2,'#38cace','#2f719b','#9bffeb')}
      ${hawk(1,'#ff613d','#bc3150','#ffaf55')}
      <g fill="#ffef9e" class="burst">
        <path d="M166 49h6v2h-6zM168 47h2v6h-2zM197 32h6v2h-6zM199 30h2v6h-2zM212 61h6v2h-6zM214 59h2v6h-2zM182 73h6v2h-6zM184 71h2v6h-2zM171 68h2v2h-2zM209 42h2v2h-2z"/>
      </g>
    </svg>
    <div class="thought" aria-live="polite"><strong>Sample player feedback</strong><span>“I wish we could play together.”</span></div>
    <button class="still" type="button" aria-label="Pause animation" title="Pause animation"><span aria-hidden="true"></span></button>
    <button class="join" type="button"><svg width="21" height="16" viewBox="0 0 21 16" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M3 1h15v2h2v5h1v7h-4v-2h-2v-2H6v2H4v2H0V8h1V3h2zm2 3v2H3v2h2v2h2V8h2V6H7V4zm8 3v2h2V7zm3-3v2h2V4z"/></svg><span>Add player 2</span></button>
  </div>`;
}

function mountPreview(root) {
  const stage=root.querySelector('.grove');
  if(!stage)return;
  const join=stage.querySelector('.join'),still=stage.querySelector('.still');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function pause(value) {
    stage.classList.toggle('paused',value);
    still.title=value?'Play animation':'Pause animation';
    still.setAttribute('aria-label',still.title);
  }
  still.onclick=()=>pause(!stage.classList.contains('paused'));
  join.onclick=()=>{
    const hero=stage.querySelector('.p1');
    if(!stage.classList.contains('joined'))hero.style.setProperty('--start',getComputedStyle(hero).transform);
    const coop=stage.classList.toggle('joined');
    const staticMode=reduced.matches || stage.classList.contains('paused');
    stage.classList.toggle('instant',staticMode);
    stage.querySelector('.thought strong').textContent=coop?'Co-op idea':'Sample player feedback';
    stage.querySelector('.thought span').textContent=coop?'One holds the switch. One flies through.':'“I wish we could play together.”';
    join.querySelector('span').textContent=coop?'Play solo':'Add player 2';
  };
}


$('#lore-demo').innerHTML=lorePreview();
mountPreview($('#lore-demo'));

function render(label,title,img,body){
  article.innerHTML=(img==='lore'?lorePreview():img?'<img src="'+img+'.svg" alt="">':'')+'<div class="category">'+label+'</div><h2 tabindex="-1" id="title">'+title+'</h2>'+body;
  mountPreview(article);
  if(!dialog.open)dialog.showModal();
  else $('#title').focus({preventScroll:true});
  dialog.scrollTop=0;
}
function update(){
  const cap=Number($('#cap').value);
  const count=[1395,4665,37800,210,19861].reduce((n,x)=>n+Math.min(cap,x),0);
  $('#limit').value=cap;
  $('#total').innerHTML='<b>'+count.toLocaleString('en-US')+' examples</b>'+ (100*count/63931).toFixed(2)+'% of the archive · '+(100*Math.min(210,cap)/count).toFixed(1)+'% of examples from the smallest game';
}
function route(){
  menu(false);
  const key=location.hash.slice(1);
  if(key==='story'){step=0;story();return}
  if(!Object.hasOwn(projects,key)){if(dialog.open)dialog.close();return}
  render(...projects[key]);
  if(key==='sampling'){$('#cap').oninput=update;update()}
  if(key==='resume')$('#print').onclick=()=>window.print();
}
function menu(open){
  $('#nav').classList.toggle('open',open);
  $('.menu').setAttribute('aria-expanded',String(open));
  $('.menu').textContent=open?'Close':'Menu';
}
$('.menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
$('#nav').onclick=()=>menu(false);
dialog.onclose=()=>{if(location.hash==='#story'||Object.hasOwn(projects,location.hash.slice(1)))history.replaceState(null,'',location.pathname+location.search)};
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')menu(false);
  if(location.hash!=='#story')return;
  if(e.key==='ArrowRight')$('#next')?.click();
  if(e.key==='ArrowLeft')$('#prev')?.click();
});
function theme(light){
  document.documentElement.classList.toggle('light',light);
  $('.theme').setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme');
  try{localStorage.setItem('theme',light?'light':'dark')}catch{}
}
$('.theme').onclick=()=>theme(!document.documentElement.classList.contains('light'));
try{theme(localStorage.getItem('theme')==='light')}catch{}
for(const [x,y,s] of [[32,27,11],[92,17,15],[85,43,8],[43,37,14],[54,10,10],[25,59,8],[80,66,12],[95,74,9],[45,79,12]]){
  const star=document.createElement('i');
  star.style.cssText='left:'+x+'%;top:'+y+'%;height:'+s+'px;width:'+s+'px;animation-delay:-'+(x%9)/3+'s';
  $('.stars').append(star);
}
window.addEventListener('hashchange',route);
route();

// Replay the original welcome on home visits. Project links always open directly.
const welcome = $('#welcome');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const introTitle = $('#hello-title');
const introBody = $('#hello-text');
const message = [introTitle.textContent, introBody.textContent];
let introTimer;
function finishWelcome() {
  clearTimeout(introTimer);
  if(welcome.open) welcome.close();
}
function leaveWelcome() {
  if (!welcome.open || welcome.classList.contains('leaving')) return;
  if (motion.matches) return finishWelcome();
  clearTimeout(introTimer);
  welcome.classList.add('leaving');
  introTimer=setTimeout(finishWelcome,440);
}
function playWelcome() {
  if(dialog.open || welcome.open) return;
  clearTimeout(introTimer);
  welcome.className='';
  const still=motion.matches;
  [introTitle,introBody].forEach((node,i)=>{
    node.setAttribute('aria-label',message[i]);
    node.textContent=still?message[i]:'';
  });
  welcome.showModal();
  welcome.scrollTop=0;
  if(still) return;
  function type(node,words,delay,done) {
    let i=0;
    function next() {
      node.textContent=words.slice(0,++i);
      if(i<words.length) introTimer=setTimeout(next,delay);
      else done();
    }
    next();
  }
  welcome.classList.add('pending');
  introTimer=setTimeout(()=>{
    welcome.classList.remove('pending');
    type(introTitle,message[0],48,()=>{
      introTimer=setTimeout(()=>type(introBody,message[1],22,()=>{
        introTimer=setTimeout(leaveWelcome,2850);
      }),250);
    });
  },1650);
}
welcome.addEventListener('cancel',finishWelcome);
welcome.addEventListener('click',leaveWelcome);
welcome.addEventListener('keydown',e=>{
  if(e.key==='Enter' || e.key===' '){e.preventDefault();leaveWelcome()}
});
$('#replay-intro').addEventListener('click',playWelcome);
window.addEventListener('hashchange',finishWelcome);
if(!location.hash || location.hash==='#top') playWelcome();
