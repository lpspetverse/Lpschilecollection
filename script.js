// --- Toggle Idioma ---
let currentLang = "es";
function toggleLang(){
  const esElements = document.querySelectorAll(".es");
  const enElements = document.querySelectorAll(".en");
  const button = document.querySelector(".lang-btn");

  if(currentLang==="es"){
    esElements.forEach(el=>el.style.display="none");
    enElements.forEach(el=>el.style.display="block");
    button.textContent="Español";
    currentLang="en";
  } else {
    esElements.forEach(el=>el.style.display="block");
    enElements.forEach(el=>el.style.display="none");
    button.textContent="English";
    currentLang="es";
  }
}

// --- Wishlist / Checklist Variables ---
const genIds=["gen1","gen2","gen3"];
const passwordBtn=document.getElementById("wishlist-password-btn");
const passwordMsg=document.getElementById("wishlist-password-msg");
const passwordEl=document.getElementById("wishlist-password");
const addItemSection=document.getElementById("add-item-section");
const addBtn=document.getElementById("add-btn");
const newItemInput=document.getElementById("new-item");
const itemGenSelect=document.getElementById("item-gen");
const checklistEl=document.getElementById("checklist");
const correctPassword="291997";

// Datos iniciales
let wishlistData=JSON.parse(localStorage.getItem("wishlist"))||{gen1:["Basset Hound #222","Basset Hound #312","Basset Hound #502"],gen2:[],gen3:[]};
let checklistData=JSON.parse(localStorage.getItem("checklist"))||{gen1:[],gen2:[],gen3:[]};

// Guardar inicial
localStorage.setItem("wishlist",JSON.stringify(wishlistData));
localStorage.setItem("checklist",JSON.stringify(checklistData));

// Render Checklist
function renderChecklist(){
  if(!checklistEl) return;
  checklistEl.innerHTML="";
  genIds.forEach(gen=>{
    if(checklistData[gen].length===0) return;
    const genHeader=document.createElement("h4"); genHeader.textContent=gen.toUpperCase();
    checklistEl.appendChild(genHeader);
    const ul=document.createElement("ul");
    checklistData[gen].forEach(item=>{ const li=document.createElement("li"); li.textContent=item; ul.appendChild(li); });
    checklistEl.appendChild(ul);
  });
}

// Contraseña
if(passwordBtn){
  passwordBtn.addEventListener("click",()=>{
    if(passwordEl.value===correctPassword){
      genIds.forEach(gen=>{ const ul=document.getElementById(`wishlist-${gen}`); if(ul) ul.classList.remove("disabled"); });
      passwordMsg.style.color="green"; passwordMsg.textContent="¡Contraseña correcta!";
      addItemSection.style.display="block"; localStorage.setItem("wishlistAccess","true");
    } else {
      genIds.forEach(gen=>{ const ul=document.getElementById(`wishlist-${gen}`); if(ul) ul.classList.add("disabled"); });
      passwordMsg.style.color="red"; passwordMsg.textContent="Contraseña incorrecta.";
      addItemSection.style.display="none"; localStorage.removeItem("wishlistAccess");
    }
  });
}

// Agregar item
if(addBtn){
  addBtn.addEventListener("click",()=>{
    const newItem=newItemInput.value.trim();
    const gen=`gen${itemGenSelect.value}`;
    if(newItem && !wishlistData[gen].includes(newItem)){
      wishlistData[gen].push(newItem);
      localStorage.setItem("wishlist",JSON.stringify(wishlistData));
      newItemInput.value="";
      renderWishlist();
    }
  });
}

// Mover a Checklist
function moveToChecklist(item,gen){
  wishlistData[gen]=wishlistData[gen].filter(i=>i!==item);
  localStorage.setItem("wishlist",JSON.stringify(wishlistData));
  if(!checklistData[gen].includes(item)){ checklistData[gen].push(item); localStorage.setItem("checklist",JSON.stringify(checklistData)); }
  renderWishlist(); renderChecklist();
}

// Si ya desbloqueada
if(localStorage.getItem("wishlistAccess")==="true"){
  genIds.forEach(gen=>{ const ul=document.getElementById(`wishlist-${gen}`); if(ul) ul.classList.remove("disabled"); });
  if(passwordMsg){ passwordMsg.style.color="green"; passwordMsg.textContent="¡Contraseña correcta!"; }
  if(addItemSection) addItemSection.style.display="block";
}

// Render inicial
renderWishlist(); renderChecklist();
