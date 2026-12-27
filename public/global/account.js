// Бағыттағы аккаунт пен анкета. Global өз тестін алмайды: оқушы Бағытта толтырған анкетаны оқиды, базаға ештеңе жазбайды.
const Account={kind:'anon',id:'',grade:null,an:null,
 // Анкета жауаптарынан ел есептеуге керегін шығарады. Анкетада жоғы (тіл деңгейі, бюджет сомасы, дайындық жылы) бөлек сұралады.
 derive(){if(this.kind!=='anketa')return{};const a=this.an,fav=a.fav_subjects||[],d={};
  if(this.grade)d.g=String(Math.max(9,this.grade));
  d.m={5:'3',45:'2',4:'2',34:'1',3:'1'}[a.grades]||'2';
  if(a.grant_need==='must')d.b='0';
  d.f=a.object==='art'||a.unt_pair==='creative'?'art':a.unt_pair==='bio-chem'?'med':a.unt_pair==='math-it'||(a.object==='tech'&&fav.includes('it'))?'it':a.object==='tech'||a.unt_pair==='math-phys'?'tech':{nature:'sci',signs:'biz',people:'hum'}[a.object]||'';
  return d},
 wantsAbroad(){return !!this.an&&(this.an.after_school==='uni_abroad'||this.an.city==='abroad')},
 async load(){
  let token=false;try{token=Object.keys(localStorage).some(k=>/^sb-.+-auth-token$/.test(k))}catch(e){}
  if(!token)return;
  const wait=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),ms))]);
  try{
   await wait(new Promise((ok,no)=>{const s=document.createElement('script');s.src='../js/vendor/supabase-2.120.1.js';s.onload=ok;s.onerror=no;document.head.append(s)}),12000);
   const {SUPABASE_URL,SUPABASE_KEY}=await import('../js/config.js?v=39');
   const sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{detectSessionInUrl:false}});
   const {data:{session}}=await wait(sb.auth.getSession(),9000);if(!session)return;
   const id=session.user.id,[p,t]=await wait(Promise.all([sb.from('profiles').select('role,grade').eq('id',id).maybeSingle(),
    sb.from('test_sessions').select('answers').eq('user_id',id).eq('test_key','anketa').eq('status','completed').order('completed_at',{ascending:false}).limit(1)]),12000);
   if(p.error||t.error)throw p.error||t.error;
   this.id=id;this.grade=p.data&&p.data.grade;
   if(p.data&&['admin','counselor'].includes(p.data.role))this.kind='staff';
   else if(t.data&&t.data[0]){this.an=t.data[0].answers||{};this.kind='anketa'}else this.kind='none';
  }catch(e){this.kind='err'}
 }};
