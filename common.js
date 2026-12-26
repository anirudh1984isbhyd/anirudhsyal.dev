// Local interactions only. Analytics remain disabled until a collector and consent are configured.
const chosenLibrary=document.getElementById('library');
if(chosenLibrary){
 const input=document.getElementById('find');
 const types=Array.from(chosenLibrary.querySelectorAll('[data-type]'));
 const groups=Array.from(chosenLibrary.querySelectorAll('details'));
 let format='all';
 function showResults(){
  const words=input.value.toLowerCase().trim().split(/\s+/);
  let total=0;
  types.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.type===format)));
  groups.forEach(group=>{
   let n=0;
   group.querySelectorAll('.row').forEach(row=>{
    const label=(row.innerText+' '+row.textContent+' '+row.dataset.keywords).toLowerCase();
    row.hidden=!(format==='all'||format===group.id)||!words.every(w=>label.includes(w));
    if(!row.hidden)n++;
   });
   group.hidden=n===0;
   group.open=!!n;
   total+=n;
  });
  document.getElementById('total').textContent=total?total+(total===1?' result':' results'):'No results. Try “MCP”, “memory” or “store”.';
 }
 input.addEventListener('input',showResults);
 types.forEach(b=>b.addEventListener('click',()=>{format=b.dataset.type;showResults()}));
 document.getElementById('clear').onclick=()=>{input.value='';format='all';showResults();input.focus()};
 function route(){
  const id=location.hash.slice(1);
  if(!['writing','films','library'].includes(id))return;
  input.value='';format=id==='library'?'all':id;
  showResults();
  chosenLibrary.scrollIntoView();
 }
 addEventListener('hashchange',route);
 document.querySelectorAll('a[href="#writing"],a[href="#films"],a[href="#library"]').forEach(a=>a.addEventListener('click',()=>{if(location.hash===a.hash)route()}));
 route();
}
const bar=document.querySelector('.progress');
if(bar){
 function progress(){
  const size=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  bar.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/size))+')';
 }
 addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();
}
