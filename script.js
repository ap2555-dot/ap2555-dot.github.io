const $ = s => document.querySelector(s);
const gh = 'https://github.com/ap2555-dot/';
const lab = gh+'review-evidence-lab';
const projects = {
  lore:['Redtail Studios · Co-founder & CTO','Lore','lore',`
    <p>Before we committed months to making a game, I wanted to know what players loved about similar games and what made them quit. We were spending five weeks trying to answer that question for a single idea.</p>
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
function render(label,title,img,body){
  article.innerHTML=(img?'<img src="'+img+'.svg" alt="">':'')+'<div class="category">'+label+'</div><h2 tabindex="-1" id="title">'+title+'</h2>'+body;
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
