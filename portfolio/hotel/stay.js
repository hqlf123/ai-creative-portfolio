const el=id=>document.getElementById(id)
const form=el('form'), card=el('card'), choice=el('roomChoice')
const spec={
 king:['听潮','门边留了挂外套的位置，灯就在手边。傍晚回来，可以和同伴靠窗坐一会儿。','1 张 1.8 米大床','room','听潮大床房，一张大床和一对看海的座椅'],
 twin:['望屿','两张床分开摆放，床边各有一盏阅读灯。一个人还想看书，另一个人可以先睡。','2 张 1.2 米单人床','twinwide','望屿双床房，两床之间留出通道，靠窗设茶几和两把座椅']
}
function edit(){
 card.hidden=true
 form.hidden=false
}
function selectRoom(k){
 edit()
 choice.value=k
 const [title,desc,beds,image,alt]=spec[k]
 el('roomTitle').textContent=title
 el('roomDesc').textContent=desc
 el('beds').textContent=beds
 el('roomImage').src='../plates/tide-'+image+'.webp'
 el('roomImage').alt=alt
 document.querySelectorAll('[data-room]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.room===k)))
}
document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>selectRoom(b.dataset.room))
choice.onchange=()=>selectRoom(choice.value)
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
const now=new Date()
form.elements.checkin.min=iso(now)
now.setDate(now.getDate()+1)
form.elements.checkin.value=iso(now)
form.onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(form)
 const start=data.get('checkin')
 const end=new Date(start+'T12:00:00')
 const n=Number(data.get('nights'))
 end.setDate(end.getDate()+n)
 el('cardRoom').textContent=choice.selectedOptions[0].textContent+'　'+data.get('guests')
 el('dates').textContent=start+' 至 '+iso(end)+'　共 '+n+' 晚'
 el('preferences').textContent=data.get('pillow')+'　/　'+data.get('meal')
 card.hidden=false;form.hidden=true
 card.focus({preventScroll:true});card.scrollIntoView({block:'center'})
}
el('change').onclick=()=>{edit();choice.focus()}
el('print').onclick=()=>window.print()
selectRoom(choice.value)
