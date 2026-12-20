const nambaYangu = "255773696063";

const vituVyaMwanzo = [
  {jina:"Simu Samsung A15", bei:"350,000", picha:"https://picsum.photos/400/300?1"},
  {jina:"Viatu Nike", bei:"80,000", picha:"https://picsum.photos/400/300?2"},
];

let vitu = JSON.parse(localStorage.getItem("bidhaa")) || vituVyaMwanzo;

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
