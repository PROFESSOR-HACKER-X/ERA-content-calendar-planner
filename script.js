const KEY='eraContentCalendar',STATUSES=['Idea','Drafted','Scheduled','Published'];
let posts=JSON.parse(localStorage.getItem(KEY)||'[]');
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function save(){localStorage.setItem(KEY,JSON.stringify(posts))}
function render(){document.getElementById('counts').innerHTML=STATUSES.map(s=>
  '<div class="stat"><b>'+posts.filter(p=>p.status===s).length+'</b><span>'+s+'</span></div>').join('');
 const f=document.getElementById('filter').value;
 const shown=STATUSES.filter(s=>!f||s===f);
 const html=shown.map(s=>{const rows=posts.map((p,i)=>[p,i]).filter(([p])=>p.status===s)
   .sort((a,b)=>a[0].date<b[0].date?-1:1);
  if(f&&!rows.length)return '<p class="small">No '+s.toLowerCase()+' posts yet.</p>';
  if(!rows.length)return '';
  return '<h3 style="color:#8fd14f">'+s+' ('+rows.length+')</h3>'+rows.map(([p,i])=>
   '<div class="item"><div><b>'+esc(p.title)+'</b><br><span class="small">'+esc(p.platform)+' &middot; '+esc(p.date)+'</span></div>'+
   '<span class="row" style="flex:none"><select data-status="'+i+'" style="width:auto">'+
   STATUSES.map(o=>'<option'+(o===p.status?' selected':'')+'>'+o+'</option>').join('')+
   '</select><button class="ghost" data-del="'+i+'">Delete</button></span></div>').join('')}).join('');
 document.getElementById('list').innerHTML=html||'<p class="small">Nothing planned yet. Add your first post above and it will be saved in this browser.</p>';
 document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{posts.splice(+b.dataset.del,1);save();render()});
 document.querySelectorAll('[data-status]').forEach(s=>s.onchange=()=>{posts[+s.dataset.status].status=s.value;save();render()})}
document.getElementById('add').onclick=()=>{const title=document.getElementById('title').value.trim(),
 date=document.getElementById('date').value;
 if(!title||!date){document.getElementById('msg').textContent='Please add a title and a date.';return}
 posts.push({title,date,platform:document.getElementById('platform').value,status:document.getElementById('status').value});
 document.getElementById('title').value='';save();render();
 document.getElementById('msg').textContent='Post added and saved.'};
document.getElementById('filter').onchange=render;
document.getElementById('copy').onclick=async()=>{const txt='CONTENT PLAN\n'+STATUSES.map(s=>
  '\n'+s+':\n'+posts.filter(p=>p.status===s).sort((a,b)=>a.date<b.date?-1:1)
   .map(p=>'- '+p.date+' | '+p.platform+' | '+p.title).join('\n')).join('\n');
 try{await navigator.clipboard.writeText(txt);document.getElementById('msg').textContent='Plan summary copied.'}
 catch(e){document.getElementById('msg').textContent=txt}};
render();
