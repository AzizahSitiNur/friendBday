//Redirect halaman ke countdown dari index
const btnStrt = document.getElementById("btn-strt");
if (btnStrt){
    btnStrt.addEventListener("click", () =>{
        window.location.href = "countdown.html";
    });
}

//redirect ke halaman dekorasi
const btnDekor = document.getElementById("decorate");
if(btnDekor){
    btnDekor.addEventListener("click", () =>{
        window.location.href = "decoration.html";
    })
}

//redirect ke halaman sebelumnya
const btnBack = document.getElementById("btn-back");
if(btnBack){
    btnBack.addEventListener("click", ()=>{
        window.history.back();
    })
}

//countdown
var countDate = new Date ("Aug 16, 2025 00:00:00").getTime();
var x = setInterval(function(){
    var now = new Date().getTime();
    var gap = countDate - now;

    var days = Math.floor(gap/(1000 * 60 * 60  * 24));
    var hour = Math.floor((gap%(1000 * 60 * 60  * 24)) / (1000 * 60 * 60));
    var minute = Math.floor((gap%(1000*60*60))/(1000 * 60));
    var second = Math.floor((gap%(1000*60))/1000);

    document.getElementById("cntdwn").innerHTML = days + "d" + " " + hour + "h" + " " + minute + "m" + " " + second + "s";

    if (gap < 0){
        clearInterval(x);
        window.location.href = "final.html";
    }
})

//nampilin kue dll
function showCategory(category) {
    const allItem = document.querySelectorAll('#items .item');
    allItem.forEach(item=>{
        item.style.display = 'none';
        if(item.classList.contains(category)){
            item.style.display='inline';
        }
    });
}

function dragstartHandler(ev) {
  ev.dataTransfer.setData("text", ev.target.id);
}

function dragoverHandler(ev) {
  ev.preventDefault();
}

function dropHandler(ev) {
  ev.preventDefault();
  const data = ev.dataTransfer.getData("text");
  const draggableElement = document.getElementById(data);
  const dragElement = draggableElement.cloneNode(true);
  dragElement.id = data + "-" + Date.now(); 

  dragElement.classList.remove(".item");
  dragElement.classList.add(".fix-cake");
  dragElement.style.width = "105px";
  dragElement.style.height = "auto";
  dragElement.style.right = "auto";
    dragElement.style.top = "auto";
    
  if (dragElement.classList.contains("cake")){
    dragElement.classList.add("fix-cake");
  } else if (dragElement.classList.contains("cream")){
    dragElement.classList.add("fix-cream");
  } else if (dragElement.classList.contains("topping")){
    dragElement.classList.add("fix-topping");
  }

  let slotId;
  if (draggableElement.classList.contains("cake")) slotId = "slot-cake";
  else if (draggableElement.classList.contains("cream")) slotId = "slot-cream";
  else if (draggableElement.classList.contains("topping")) slotId = "slot-topping";

  const slot = document.getElementById(slotId);
  slot.innerHTML = ""; 
  slot.appendChild(dragElement); 
  
}

//save dekorasi
const btnSave = document.getElementById("btn-save");
if(btnSave){
    btnSave.addEventListener("click", () =>{
        
            const slots = document.querySelectorAll('.fix-cake, .fix-cream, .fix-topping');
            const cakeData = Array.from(slots).map(slot => {
                return {
                    id: slot.id,
                    class: slot.className,
                    src: slot.src
                };
            });

            localStorage.setItem('cakeData', JSON.stringify(cakeData));
            localStorage.setItem('dekorDone', 'true'); // tanda kalau dekor udah selesai

            alert("Cake saved successfully!");

            // Pindah ke halaman countdown
            window.location.href = 'countdown.html';  
    });
}

//disable decor button if already decorated
document.addEventListener('DOMContentLoaded', () => {
    const decorBtn = document.getElementById('decorate');
    if(localStorage.getItem('dekorDone') === 'true'){
        decorBtn.disabled = true;
    }
    if(decorBtn.disabled === true){
        const btnBack = document.getElementById("btn-back");
        if(btnBack){
        btnBack.addEventListener("click", ()=>{
            window.location.href = "index.html";
    })
}
    }
});

//render kue di halaman final
document.addEventListener('DOMContentLoaded', ()=> {
    if(window.location.pathname.includes('final.html')){
        const cakeData = JSON.parse(localStorage.getItem('cakeData'));
        const cakeContainer = document.getElementById('cake-container');

        if(cakeData){
            cakeData.forEach(item =>{
                const cakeElement = document.createElement('img');
                cakeElement.id = item.id;
                cakeElement.className = item.class;
                cakeElement.src = item.src;
                cakeContainer.appendChild(cakeElement);
                cakeElement.style.position = "absolute";
                cakeElement.style.top = "50%";
                cakeElement.style.width ="200px";
                cakeElement.style.height = "auto";
                cakeElement.style.filter = "drop-shadow(10px 2px 4px rgba(0, 0, 0, 0.2))";
            });

            document.addEventListener('click', ()=> {
                const audio = document.getElementById('audio');
                music.muted = false;
            }, {once: true});
        }
    }
})

//popup message
const surat = document.getElementById('surat');
const popup = document.getElementById('popup');
surat.addEventListener('click', () => {
    popup.style.display = 'block';
    setTimeout(() => {
        popup.style.display = 'none';
    }, 15000); // Popup akan muncul selama 10 detik
});

 const remote = require('electron').remote;

  document.getElementById("min-btn").addEventListener("click", function (e) {
       var window = remote.getCurrentWindow();
       window.minimize(); 
  });

  document.getElementById("max-btn").addEventListener("click", function (e) {
       var window = remote.getCurrentWindow();
       if (!window.isMaximized()) {
           window.maximize();          
       } else {
           window.unmaximize();
       }
  });


