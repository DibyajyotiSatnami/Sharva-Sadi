const items=[
 {i:'p01',n:'Sunset Ombré Butta Saree',c:'silk',p:'New arrival'},
 {i:'p15',n:'Indigo Ajrakh Print with Silver Zari',c:'cotton',p:'₹1200'},
 {i:'p08',n:'Embroidered Peacock Banarasi-Style',c:'designer',p:'Enquire'},
 {i:'p07',n:'Classic Red with Golden Border',c:'silk',p:'Enquire'},
 {i:'p12',n:'Red Cotton with Block-Print Border',c:'cotton',p:'₹1200'},
 {i:'p11',n:'Navy Tussar Silk, Floral Embroidery',c:'silk',p:'Enquire'},
 {i:'p14',n:'Powder-Blue Floral Embroidered',c:'designer',p:'₹2100'},
 {i:'p10',n:'Lavender & Purple Butta Silk-Cotton',c:'silk',p:'New arrival'},
 {i:'p13',n:'Yellow Tie-Dye Linen, Silver Zari',c:'cotton',p:'₹1200'},
 {i:'p18',n:'Satin Drape with Digital Floral Pallu',c:'designer',p:'₹1500'},
 {i:'p06',n:'Royal Navy Blue with Sky Border',c:'silk',p:'Enquire'},
 {i:'p17',n:'Geometric Tussar with Gold Border',c:'cotton',p:'₹1200'},
 {i:'p04',n:'Handloom Cotton Rainbow Stack',c:'cotton',p:'Enquire'},
 {i:'p19',n:'Pastel Printed Designer Saree',c:'designer',p:'₹1500'},
 {i:'p16',n:'Midnight Navy with Maroon Border',c:'silk',p:'₹1300'},
 {i:'p03',n:'Tassel Cotton in Teal, Wine & Olive',c:'cotton',p:'Enquire'},
 {i:'p09',n:'Monotone Cocoa Brown, Buttis',c:'designer',p:'New trend'}
];
const grid=document.getElementById('grid');
const label={silk:'Silk & Tussar',cotton:'Cotton & Linen',designer:'Designer'};
function render(f){
  grid.innerHTML=items.filter(x=>f==='all'||x.c===f).map(x=>{
    const msg=encodeURIComponent(`Hi Sharva Sadi, I'm interested in "${x.n}". Is it available?`);
    return `<a class="card" href="https://wa.me/919003840508?text=${msg}" target="_blank" rel="noopener">
      <img loading="lazy" src="images/${x.i}.jpg" alt="${x.n}">
      <div><h3>${x.n}</h3><p>${label[x.c]} · <b>${x.p}</b></p></div></a>`}).join('');
}
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));
  b.classList.add('on');render(b.dataset.f)});
render('all');
document.getElementById('y').textContent=new Date().getFullYear();
