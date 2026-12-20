const nambaYangu = "255773696063";

const vituVyaMwanzo = [
  {jina:"Simu Samsung A15", bei:"350,000", picha:"https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600"},
  {jina:"Viatu Nike", bei:"80,000", picha:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"},
  {jina:"Saa Smart Watch", bei:"45,000", picha:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"},
  {jina:"Begi la Mgongoni", bei:"35,000", picha:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"}
];

let zilizohifadhiwa = null;
try {
  zilizohifadhiwa = JSON.parse(localStorage.getItem("bidhaa2"));
} catch(e) {}

let vitu = (zilizohifadhiwa && zilizohifadhiwa.length) ? zilizohifadhiwa : vituVyaMwanzo;

function onyesha(list){
  document.getElementById("bidhaa").innerHTML = list.map(k => `
    <div class="card">
      <img src="${k.picha}">
      <div class="info">
        <h3>${k.jina}</h3>
        <div class="price">TSh ${k.bei}</div>
        <a class="btn" target="_blank"
           href="https://wa.me/${nambaYangu}?text=${encodeURIComponent('Habari, nataka hii: '+k.jina+' - TSh '+k.bei)}">
           Nataka Hii 📞
        </a>
      </div>
    </div>`).join("");
}

onyesha(vitu);

function tafuta(neno){
  onyesha(vitu.filter(k => k.jina.toLowerCase().includes(neno.toLowerCase())));
}
