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
    return `<article class="card">
      <img loading="lazy" src="images/${x.i}.jpg" alt="${x.n}">
      <div><h3>${x.n}</h3><p>${label[x.c]}</p><p><b>${x.p}</b></p>
      <a class="wa" href="https://wa.me/919003840508?text=${msg}" target="_blank" rel="noopener"><svg viewBox="0 0 32 32" width="18" height="18" fill="currentColor"><path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.8 6.5L3 29l6.7-1.8c1.9 1 4 1.6 6.3 1.6 7.2 0 13-5.8 13-13S23.2 3 16 3zm6 15.500c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.200-.2.300-.8 1-1 1.200-.2.200-.4.200-.7.100-.3-.2-1.400-.5-2.600-1.600-1-.9-1.600-1.900-1.800-2.200-.2-.3 0-.5.100-.7l.5-.6c.2-.2.200-.3.300-.5.100-.2.100-.4 0-.6l-1-2.200c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.100-.9.400-.3.300-1.200 1.100-1.200 2.800s1.200 3.300 1.400 3.500c.2.200 2.400 3.700 5.800 5.100.8.400 1.400.6 1.900.7.800.3 1.500.2 2.100.1.600-.1 1.900-.8 2.200-1.500.3-.8.300-1.400.2-1.500-.1-.2-.3-.3-.6-.4z"/></svg>Order on WhatsApp</a></div></article>`}).join('');
}
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));
  b.classList.add('on');render(b.dataset.f)});
render('all');
document.getElementById('y').textContent=new Date().getFullYear();
