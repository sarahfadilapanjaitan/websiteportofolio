// 1. Menu hamburger (mobile)
const burger=document.getElementById('burger'),menu=document.getElementById('menu');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});

// 2. Efek mengetik (Home)
const typed=document.getElementById('typed');
if(typed){const words=['Web Developer','Mahasiswi AMIK ITMI','Desainer Web'];;let w=0,c=0,del=false;
(function tick(){const t=words[w];c+=del?-1:1;typed.textContent=t.slice(0,c);
let d=del?50:100;if(!del&&c===t.length){del=true;d=1400}else if(del&&c===0){del=false;w=(w+1)%words.length;d=300}
setTimeout(tick,d)})();}

// 3. Bar keahlian (Services)
document.querySelectorAll('.bar i').forEach(b=>setTimeout(()=>b.style.width=b.dataset.w+'%',200));

// 4. Filter + lightbox (Gallery)
const gal=document.getElementById('gallery');
if(gal){const tiles=[...gal.querySelectorAll('.tile')];
document.querySelectorAll('.chip').forEach(ch=>ch.addEventListener('click',()=>{
document.querySelectorAll('.chip').forEach(x=>x.classList.remove('on'));ch.classList.add('on');
tiles.forEach(t=>t.classList.toggle('hide',ch.dataset.f!=='all'&&t.dataset.cat!==ch.dataset.f))}));
const lb=document.getElementById('lightbox'),img=document.getElementById('lbImg'),cap=document.getElementById('lbCap');
tiles.forEach(t=>t.addEventListener('click',()=>{img.style.background=getComputedStyle(t).backgroundImage;cap.textContent=t.dataset.title;lb.hidden=false}));
const shut=()=>lb.hidden=true;document.getElementById('lbClose').onclick=shut;
lb.addEventListener('click',e=>{if(e.target===lb)shut()});document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});}

// 5. Validasi formulir (Contact)
const form=document.getElementById('form');
if(form){const rules={nama:v=>v.trim().length>=3||'Nama minimal 3 karakter.',
email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)||'Masukkan email yang valid, contoh: nama@email.com.',
pesan:v=>v.trim().length>=10||'Pesan minimal 10 karakter.'};
const check=id=>{const el=document.getElementById(id),r=rules[id](el.value),ok=r===true;
el.classList.toggle('bad',!ok);el.closest('label').querySelector('small').textContent=ok?'':r;return ok};
Object.keys(rules).forEach(id=>document.getElementById(id).addEventListener('blur',()=>check(id)));
form.addEventListener('submit',e=>{e.preventDefault();const ok=Object.keys(rules).map(check).every(Boolean);
document.getElementById('ok').hidden=!ok;if(ok)form.reset()});}

// Latar bintang
(()=>{const cv=document.createElement('canvas');cv.id='stars';document.body.prepend(cv);const x=cv.getContext('2d');let s=[];
const size=()=>{cv.width=innerWidth;cv.height=innerHeight;s=Array.from({length:Math.min(140,innerWidth/8)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:Math.random()*1.4+.3,v:Math.random()*.15+.03}))};
const draw=()=>{x.clearRect(0,0,cv.width,cv.height);x.fillStyle='#fff';s.forEach(t=>{t.y+=t.v;if(t.y>cv.height)t.y=0;x.globalAlpha=.4+t.r/3;x.beginPath();x.arc(t.x,t.y,t.r,0,7);x.fill()});requestAnimationFrame(draw)};
addEventListener('resize',size);size();draw()})();

// Hitung naik angka statistik (About)
document.querySelectorAll('.stat b').forEach(el=>{const n=+el.dataset.n;
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();let i=0;
const t=setInterval(()=>{el.textContent=++i;if(i>=n)clearInterval(t)},400)}).observe(el)});

// Tab Portfolio (Services)
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{
document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===t));
document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('on',p.id===t.dataset.tab))}));

// Komentar (Contact) - tampil di halaman saja, tanpa server
const cf=document.getElementById('cForm');
if(cf){const list=document.getElementById('cList'),cnt=document.getElementById('cCount');let n=0;
const err=(id,m)=>{const e=document.getElementById(id);e.classList.toggle('bad',!!m);e.closest('label').querySelector('small').textContent=m||'';return !m};
cf.addEventListener('submit',e=>{e.preventDefault();
const nama=document.getElementById('cNama').value.trim(),txt=document.getElementById('cText').value.trim(),f=document.getElementById('cFile').files[0];
const ok=[err('cNama',nama.length<2?'Nama minimal 2 karakter.':''),err('cText',txt.length<3?'Komentar minimal 3 karakter.':''),
err('cFile',f&&(!f.type.startsWith('image/')||f.size>5*1024*1024)?'File harus gambar dan maksimal 5 MB.':'')].every(Boolean);
if(!ok)return;
const li=document.createElement('li'),av=document.createElement('span'),bd=document.createElement('div');
av.className='av';if(f){const im=document.createElement('img');im.src=URL.createObjectURL(f);im.alt='';av.append(im)}else av.textContent=nama[0].toUpperCase();
const b=document.createElement('b');b.textContent=nama;const t=document.createElement('small');t.textContent='Baru saja';
const p=document.createElement('p');p.textContent=txt;bd.append(b,t,p);li.append(av,bd);
const em=list.querySelector('.empty');if(em)em.remove();list.prepend(li);cnt.textContent='('+(++n)+')';cf.reset()})}

// Tombol kembali ke atas
document.getElementById('toTop').addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
