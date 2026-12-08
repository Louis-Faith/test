const cfg=window.WEDDING_CONFIG||{};
const $=s=>document.querySelector(s);
const weddingDate=new Date('2026-12-26T08:00:00+02:00');
let previousSecond=-1;
function tick(){
 const remaining=Math.max(0,weddingDate-new Date());
 const values={
  days:String(Math.floor(remaining/86400000)).padStart(3,'0'),
  hours:String(Math.floor(remaining%86400000/3600000)).padStart(2,'0'),
  minutes:String(Math.floor(remaining%3600000/60000)).padStart(2,'0'),
  seconds:String(Math.floor(remaining%60000/1000)).padStart(2,'0')
 };
 Object.entries(values).forEach(([id,value])=>{
  const el=$('#'+id);
  if(el && el.textContent!==value){
   el.classList.remove('tick-change');
   void el.offsetWidth;
   el.textContent=value;
   el.classList.add('tick-change');
  }
 });
}
tick();setInterval(tick,1000);

// Open a pre-filled Google Calendar event directly; never download an .ics file.
// Google Calendar's universal event URL works on Android, iPhone and desktop.
const calendarButton=$('#addToCalendar');
if(calendarButton){
 calendarButton.addEventListener('click',()=>{
  const params=new URLSearchParams({
   action:'TEMPLATE',
   text:'Kondwani & Fortune — Wedding Day',
   dates:'20261226T080000/20261226T170000',
   ctz:'Africa/Blantyre',
   details:'Join Kondwani and Fortune as they begin their forever. Ceremony starts at 8:00 AM.\n\nSuggested reminders: 1 day before and 1 hour before. Please check your calendar notification settings.',
   location:'Christ Embassy Church, Area 49, Lilongwe, Malawi'
  });
  const calendarUrl='https://calendar.google.com/calendar/render?'+params.toString();
  const status=$('#calendarStatus');
  if(status)status.textContent='Opening your calendar with the wedding details. Review the event and tap Save. Reminder notifications follow your calendar app settings.';
  window.location.href=calendarUrl;
 });
}

// Full-bleed landing background reel: slow cinematic cross-fades and Ken Burns motion.
const heroBackgroundSlides=[...document.querySelectorAll('.hero-bg-slide')];
if(heroBackgroundSlides.length>1){
 let backgroundIndex=0,backgroundTimer=null;
 const reducedBackgroundMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function advanceBackground(){
  heroBackgroundSlides[backgroundIndex].classList.remove('is-active');
  backgroundIndex=(backgroundIndex+1)%heroBackgroundSlides.length;
  heroBackgroundSlides[backgroundIndex].classList.add('is-active');
 }
 if(!reducedBackgroundMotion){
  backgroundTimer=window.setInterval(()=>{if(!document.hidden)advanceBackground()},7200);
  document.addEventListener('visibilitychange',()=>{
   window.clearInterval(backgroundTimer);
   if(!document.hidden)backgroundTimer=window.setInterval(advanceBackground,7200);
  });
 }
}

// Landing-page cinematic photo reel: cross-fade the couple's own photographs.
const heroSlides=[...document.querySelectorAll('.hero-slide')];
if(heroSlides.length>1){
 const heroCaptions=['THE TWO OF US','A MOMENT TO KEEP','FOREVER STARTS HERE'];
 const heroCaption=$('#heroPhotoCaption'),heroIndex=$('#heroPhotoIndex'),heroProgress=$('#heroSlideProgress');
 let heroSlideIndex=0,heroSlideTimer=null;
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function advanceHeroSlide(){
  heroSlides[heroSlideIndex].classList.remove('is-active');
  heroSlideIndex=(heroSlideIndex+1)%heroSlides.length;
  heroSlides[heroSlideIndex].classList.add('is-active');
  if(heroCaption)heroCaption.textContent=heroCaptions[heroSlideIndex]||'KONDWANI & FORTUNE';
  if(heroIndex)heroIndex.textContent='FIG. '+String(heroSlideIndex+1).padStart(2,'0')+' — '+(heroCaptions[heroSlideIndex]||'OUR STORY');
  if(heroProgress){heroProgress.classList.remove('playing');void heroProgress.offsetWidth;heroProgress.classList.add('playing')}
 }
 if(!reducedMotion){
  if(heroProgress)heroProgress.classList.add('playing');
  heroSlideTimer=window.setInterval(()=>{if(!document.hidden)advanceHeroSlide()},5800);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){window.clearInterval(heroSlideTimer)}else{window.clearInterval(heroSlideTimer);heroSlideTimer=window.setInterval(advanceHeroSlide,5800)}});
 }
}

// Chapter navigation follows the section currently in view.
const navLinks=[...document.querySelectorAll('.chapter-nav a')];
const navObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){navLinks.forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))}}),{rootMargin:'-35% 0px -55% 0px'});
document.querySelectorAll('.chapter').forEach(s=>navObserver.observe(s));

// Automatic cinematic photo slideshow with manual controls and accessible pause.
const photos=[
 ['assets/couple-moment.webp','01 — A MOMENT TO KEEP'],
 ['assets/couple-portrait.webp','02 — THE JOY OF US'],
 ['assets/couple-full-portrait.webp','03 — FOREVER STARTS HERE'],
 ['assets/save-the-date.jpg','04 — THE DATE IS SET']
];
let photoIndex=0, slideshowTimer=null, slideshowPaused=false;
const deck=$('#deck'), front=$('#frontCard'), deckImage=$('#deckImage');
function showPhoto(n){
 photoIndex=(n+photos.length)%photos.length;
 if(front) front.classList.add('is-changing');
 window.setTimeout(()=>{
  deckImage.src=photos[photoIndex][0];
  deckImage.alt=photos[photoIndex][1].replace(/^\d+ — /,'');
  $('#deckCaption').textContent=photos[photoIndex][1];
  $('#deckCount').textContent=String(photoIndex+1).padStart(2,'0')+' / '+String(photos.length).padStart(2,'0');
  $('#deckCurrent').textContent=String(photoIndex+1).padStart(2,'0');
  $('#deckBar').style.width=((photoIndex+1)/photos.length*100)+'%';
  const cards=[...document.querySelectorAll('.deck-card:not(.card-front)')];
  cards.forEach((c,i)=>{
   const idx=(photoIndex+photos.length-1-i)%photos.length;
   c.dataset.index=idx;
   c.querySelector('img').src=photos[idx][0];
   c.querySelector('span').textContent=photos[idx][1];
  });
  if(front) front.classList.remove('is-changing');
 },220);
}
function startSlideshow(){
 window.clearInterval(slideshowTimer);
 slideshowTimer=window.setInterval(()=>{if(!slideshowPaused)showPhoto(photoIndex+1)},5000);
}
$('#deckNext').addEventListener('click',()=>{showPhoto(photoIndex+1);startSlideshow()});
$('#deckPrev').addEventListener('click',()=>{showPhoto(photoIndex-1);startSlideshow()});
document.querySelectorAll('.deck-card:not(.card-front)').forEach(c=>c.addEventListener('click',()=>{showPhoto(Number(c.dataset.index));startSlideshow()}));
$('#frontCard').addEventListener('click',()=>{showPhoto(photoIndex+1);startSlideshow()});
if(deck){
 deck.addEventListener('mouseenter',()=>{slideshowPaused=true});
 deck.addEventListener('mouseleave',()=>{slideshowPaused=false});
 deck.addEventListener('focusin',()=>{slideshowPaused=true});
 deck.addEventListener('focusout',()=>{slideshowPaused=false});
}
showPhoto(0);startSlideshow();

// Optional Supabase connection retains RSVP and wishes functionality.
let supabase=null;
const configured=cfg.supabaseUrl?.startsWith('https://')&&cfg.supabaseAnonKey&&cfg.supabaseAnonKey!=='YOUR_SUPABASE_ANON_KEY';
if(configured){import('https://esm.sh/@supabase/supabase-js@2').then(({createClient})=>{supabase=createClient(cfg.supabaseUrl,cfg.supabaseAnonKey);loadWishes()}).catch(console.error)}
function status(id,msg,error=false){const el=$(id);el.textContent=msg;el.style.color=error?'#d88f83':''}
$('#rsvpForm').addEventListener('submit',async e=>{e.preventDefault();if(!supabase){status('#rsvpStatus','Connect Supabase in config.js to activate RSVP submissions.',true);return}const f=new FormData(e.currentTarget);const item={full_name:f.get('full_name').trim(),email:f.get('email').trim(),phone:f.get('phone').trim(),attendance:f.get('attendance'),guest_count:Number(f.get('guest_count')),notes:f.get('notes').trim()};const btn=e.currentTarget.querySelector('button');btn.disabled=true;status('#rsvpStatus','Sending your response…');const {error}=await supabase.from('rsvps').insert(item);if(error){status('#rsvpStatus','We could not save your RSVP. Please try again.',true);btn.disabled=false;return}e.currentTarget.reset();status('#rsvpStatus','Thank you! Your RSVP has been received.');btn.disabled=false});
$('#wishForm').addEventListener('submit',async e=>{e.preventDefault();if(!supabase){status('#wishStatus','Connect Supabase in config.js to publish your wish.',true);return}const f=new FormData(e.currentTarget),item={name:f.get('name').trim(),message:f.get('message').trim()};const {error}=await supabase.from('wishes').insert(item);if(error){status('#wishStatus','Your message could not be sent. Please try again.',true);return}e.currentTarget.reset();status('#wishStatus','Your wish has been shared. Thank you!');loadWishes()});
async function loadWishes(){if(!supabase)return;const {data,error}=await supabase.from('wishes').select('id,name,message,created_at').eq('approved',true).order('created_at',{ascending:false}).limit(20);if(error||!data?.length)return;const wall=$('#wishWall');wall.innerHTML='';data.forEach(w=>{const card=document.createElement('article');card.className='wish-card';const name=document.createElement('strong');name.textContent=w.name;const msg=document.createElement('p');msg.textContent=w.message;card.append(name,msg);wall.append(card)})}

// Music controls: add three MP3 files in /music and edit config.js.
const tracks=cfg.tracks||[];
let trackIndex=0,repeat=false;
const audio=$('#audioPlayer');
function setTrack(i,autoplay=false){if(!tracks.length){$('#trackStatus').textContent='ADD MP3 FILES IN THE MUSIC FOLDER';return}trackIndex=(i+tracks.length)%tracks.length;const t=tracks[trackIndex];audio.src=t.src;$('#trackName').textContent=t.title;$('#trackStatus').textContent='TRACK '+String(trackIndex+1).padStart(2,'0')+' / '+String(tracks.length).padStart(2,'0');if(autoplay)audio.play().then(()=>$('#musicPlay').textContent='Ⅱ').catch(()=>$('#trackStatus').textContent='PRESS PLAY TO START')}
$('#musicPlay').addEventListener('click',()=>{if(!tracks.length){$('#trackStatus').textContent='ADD YOUR MP3 FILES IN CONFIG.JS';return}if(!audio.src)setTrack(trackIndex);if(audio.paused)audio.play().then(()=>$('#musicPlay').textContent='Ⅱ').catch(()=>{});else{audio.pause();$('#musicPlay').textContent='▶'}});
$('#musicNext').addEventListener('click',()=>setTrack(trackIndex+1,true));
$('#musicPrev').addEventListener('click',()=>setTrack(trackIndex-1,true));
$('#musicRepeat').addEventListener('click',()=>{repeat=!repeat;audio.loop=repeat;$('#musicRepeat').classList.toggle('active',repeat)});
audio.addEventListener('ended',()=>{if(!repeat)setTrack(trackIndex+1,true)});
$('#soundToggle').addEventListener('click',()=>$('#musicDrawer').classList.toggle('closed'));
setTrack(0,false);
