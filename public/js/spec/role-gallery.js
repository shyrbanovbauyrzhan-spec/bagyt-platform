// Swipeable role pictures, the enlarged view and their styles. Shared by profile-page.js and guide43.js.
export const galleryStyle=`<style>
.sp-page .sp-hero2{display:flex;align-items:center;gap:24px;flex-wrap:wrap}
.sp-hero2 .sp-hero-txt{min-width:0;flex:1 1 320px;overflow-wrap:anywhere}
.album42{width:min(100%,280px);margin:auto;text-align:center;min-width:0}
.pic42{display:block;border:0;width:100%;aspect-ratio:1;background-size:400% 400%;border-radius:16px;cursor:zoom-in;padding:0;background-color:#e3edf8}
.rail42{display:flex;scroll-snap-type:x mandatory;overflow:auto;scrollbar-width:none}
.rail42 figure{margin:0;flex:0 0 100%;scroll-snap-align:start;min-width:0}
.rail42 figcaption,.jobs42 h3{font-size:17px;line-height:1.4;margin:10px 0;font-weight:700;overflow-wrap:anywhere}
.bar42{display:flex;align-items:center;justify-content:space-between;gap:8px}
.bar42 button{border:none;border-radius:40px;background:#e4efff;color:#163d79;min-width:44px;height:44px;cursor:pointer;font-size:24px}
.bar42 [data-job]{font-size:15px;padding:0 16px}
.jobs42{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:16px}
.jobs42 article{max-width:650px;min-width:0;overflow-wrap:anywhere;padding:13px;border:1px solid #dce7f5;border-radius:22px;background:#fff;box-shadow:0 6px 18px #15376709}
.jobs42 small{display:block;color:#315c93;margin-top:10px;font-weight:600}
.jobs42 p,.text42 p,.text42 li{line-height:1.65;margin:8px 0}
.zoom42{border:none;border-radius:20px;width:min(92vw,64vh,640px);padding:16px;color:#173562;margin:auto}
.zoom42::backdrop{background:#0b2045cc}
.zoom42[open]{position:fixed;inset:0;z-index:90;max-height:90vh;overflow:auto}
.sp-page :is(article,.sp-sec,.sp-ud-box,.sp-skill,.sp-hero-txt h1){overflow-wrap:anywhere;min-width:0}
.sp-page .sp-nav{max-width:100%;overflow-x:auto}
@media(max-width:1100px){.jobs42{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:620px){.jobs42,.sp-page .sp-skills2,.sp-page .sp-two2,.sp-page .sp-ud-grid{grid-template-columns:minmax(0,1fr)}.sp-page .sp-hero2{flex-direction:column;padding:16px}.sp-hero2 .sp-hero-txt{flex:auto;width:100%}.sp-page .sp-hero2 h1{font-size:clamp(22px,6vw,30px)}.jobs42 p{font-size:16px}}
.sp-page .album42{width:min(100%,255px);padding:12px;background:#f4f8ff;border:1px solid #dbe6fa;color:#1c3d6b;border-radius:24px;box-sizing:border-box}
.sp-page .pic42{background-repeat:no-repeat}
.jobs42 .pic42{width:min(90%,225px);margin:6px auto 16px;box-shadow:0 0 0 5px #f0f5ff}
.jobs42 article{color:#213650}
.jobs42.career-options{margin-top:16px}
.career-photo{margin:0 0 12px;overflow:hidden;border-radius:14px;background:#edf4fa}
.career-photo-tile{width:100%;aspect-ratio:1;background-color:#e5edf4;background-repeat:no-repeat;background-size:400% 400%}
.career-photo figcaption{color:#38546c;padding:7px 10px;font-size:.79rem;line-height:1.35}
.career-options article h3{font-size:1.06rem}
.sp-page .jobs42 .career-photo h3{font-size:.82rem;line-height:1.38;margin:0}
.jobs42 .career-field{margin:10px 0;line-height:1.55}
.jobs42 .career-field b{color:#18366b}
.jobs42 .career-field:last-child{margin-bottom:0}
.sp-page .jobs42 article h3{color:#18366b}
.sp-page .jobs42 article p{color:#304565}
.sp-page .case43{padding:18px 20px;border-left:4px solid #4d83ce;background:#eff6ff;color:#183968;border-radius:0 14px 14px 0}
.sp-page .case43 p{color:#183968}
@media(max-width:620px){.jobs42 .pic42{max-width:210px}.sp-page .album42{width:min(100%,236px)}}
.sp-page .text42 p{max-width:78ch;font-size:17px;line-height:1.72;margin:12px 0}.sp-page .sp-skill span{display:block;margin-top:6px;line-height:1.55}.sp-page .sp-skill div{min-width:0}.sp-page .jobs42 article:only-child{grid-column:1/-1}.bar42:has([data-job]:only-child){justify-content:center}
</style>`;

let activePhotos;
export function bindGallery(app){
 activePhotos?.disconnect();
 const rail=app.querySelector('.rail42'),d=app.querySelector('.zoom42')
 if(!rail||!d)return
 const loadPhoto=photo=>{photo.style.backgroundImage=`url("${photo.dataset.photo}")`}
 const photos=app.querySelectorAll('[data-photo]')
 if(typeof IntersectionObserver==='function'){
  activePhotos=new IntersectionObserver((entries,observer)=>{
   for(const entry of entries)if(entry.isIntersecting){loadPhoto(entry.target);observer.unobserve(entry.target)}
  },{rootMargin:'180px'})
  photos.forEach(photo=>activePhotos.observe(photo))
 }else photos.forEach(loadPhoto)
 const size=rail.children.length;let pos=0
 if(!size)return
 function show(n){
 pos=(n+size)%size
 rail.scrollLeft=pos*rail.clientWidth
const photo=rail.children[pos].firstElementChild
 loadPhoto(photo)
 d.querySelector('.pic42').style.cssText=photo.style.cssText+';cursor:default;margin:10px 0'
 d.querySelector('b').textContent=photo.getAttribute('aria-label')
 app.querySelectorAll('[data-job]').forEach(b=>b.textContent=(pos+1)+' / '+size+' ↓')
 }
 rail.onscroll=()=>{if(!rail.clientWidth)return;pos=Math.max(0,Math.min(size-1,Math.round(rail.scrollLeft/rail.clientWidth)));app.querySelector('[data-job]').textContent=(pos+1)+' / '+size+' ↓'}
 app.querySelectorAll('[data-zoom],[data-step],[data-close],[data-job]').forEach(b=>b.onclick=()=>{
 if(b.hasAttribute('data-zoom')){show(+b.dataset.zoom);if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','')}
 else if(b.dataset.step)show(pos+Number(b.dataset.step))
 else {if(typeof d.close==='function')d.close();else d.removeAttribute('open');if(b.hasAttribute('data-job')){const job=app.querySelector('#job42-'+pos);if(job.tagName==='DETAILS')job.open=true;job.scrollIntoView({block:job.open?'start':'center'})}}
 })
 d.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')show(pos+(e.key==='ArrowLeft'?-1:1))}
}
