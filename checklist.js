
// checklist.js
document.addEventListener("DOMContentLoaded", function() {
  const PASSWORD = "1234"; // Cambia a tu contraseña

  const checklistSections = ["gen1","gen2","gen3","gen4","gen5","gen6","gen7","extras"];

  // Inicializar checklist en localStorage si no existe
  let checklistData = JSON.parse(localStorage.getItem("checklist")) || {};
  checklistSections.forEach(sec => {
    if(!checklistData[sec]) checklistData[sec] = [];
  });

  function loadChecklistSection(sectionId) {
    const container = document.getElementById(`checklist-${sectionId}`);
    container.innerHTML = `<h3>${sectionId === "extras" ? "Extras" : "Generación " + sectionId.slice(-1)}</h3>`;

    // Formulario
    const form = document.createElement("div");
    form.className = "form-container";
    form.innerHTML = `
      <button class="upload-btn" data-section="${sectionId}">Subir Imagen</button>
      <input type="file" class="file-input" data-section="${sectionId}" accept="image/*" style="display:none">
      <input type="text" class="nombre" placeholder="Nombre">
      <input type="text" class="generacion" placeholder="Generación">
      <input type="text" class="anio" placeholder="Año">
      <input type="password" class="password" placeholder="Contraseña">
      <button class="submit-btn" data-section="${sectionId}">Agregar</button>
    `;
    container.appendChild(form);

    // Contenedor de items
    const listContainer = document.createElement("div");
    listContainer.className = "collection-container";
    container.appendChild(listContainer);

    // Mostrar items guardados
    checklistData[sectionId].forEach((item, idx) => {
      const div = document.createElement("div");
      div.className = "collection-item";
      div.innerHTML = `
        <img src="${item.data}" alt="${item.nombre}">
        <div class="item-info">
          <h4>${item.nombre}</h4>
          <p>${item.generacion} | ${item.anio}</p>
        </div>
        <button class="delete-btn" data-section="${sectionId}" data-index="${idx}">Eliminar</button>
      `;
      listContainer.appendChild(div);
    });

    // Manejar botones eliminar
    listContainer.querySelectorAll(".delete-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const pass = prompt("Ingrese contraseña para eliminar:");
        if(pass === PASSWORD){
          const idx = btn.dataset.index;
          const sec = btn.dataset.section;
          checklistData[sec].splice(idx,1);
          localStorage.setItem("checklist", JSON.stringify(checklistData));
          loadChecklistSection(sec);
        } else {
          alert("Contraseña incorrecta. No se puede eliminar.");
        }
      });
    });

    // Subir imagen
    const uploadBtn = form.querySelector(".upload-btn");
    const fileInput = form.querySelector(".file-input");
    uploadBtn.addEventListener("click", ()=> fileInput.click());

    let selectedFile = null;
    fileInput.addEventListener("change", function(){
      if(this.files[0]) selectedFile = this.files[0];
    });

    // Agregar item
    const submitBtn = form.querySelector(".submit-btn");
    submitBtn.addEventListener("click", ()=>{
      if(!selectedFile) return alert("Selecciona una imagen");

      const nombre = form.querySelector(".nombre").value || "Nombre desconocido";
      const generacion = form.querySelector(".generacion").value || "Generación desconocida";
      const anio = form.querySelector(".anio").value || "Año desconocido";
      const pass = form.querySelector(".password").value;

      if(pass !== PASSWORD) return alert("Contraseña incorrecta. No se puede agregar la imagen.");

      const reader = new FileReader();
      reader.onload = function(e){
        checklistData[sectionId].push({
          data: e.target.result,
          nombre, generacion, anio
        });
        localStorage.setItem("checklist", JSON.stringify(checklistData));
        loadChecklistSection(sectionId);

        // Limpiar formulario
        selectedFile = null;
        fileInput.value = "";
        form.querySelector(".nombre").value = "";
        form.querySelector(".generacion").value = "";
        form.querySelector(".anio").value = "";
        form.querySelector(".password").value = "";
      }
      reader.readAsDataURL(selectedFile);
    });
  }

  checklistSections.forEach(loadChecklistSection);
});

function toggleLang() {
  const esElems = document.querySelectorAll('.es');
  const enElems = document.querySelectorAll('.en');

  const isSpanish = esElems[0].style.display !== 'none';

  if(isSpanish){
    esElems.forEach(el => el.style.display = 'none');
    enElems.forEach(el => el.style.display = 'inline-block');
    document.querySelector('.lang-btn').textContent = 'Español';
  } else {
    esElems.forEach(el => el.style.display = 'inline-block');
    enElems.forEach(el => el.style.display = 'none');
    document.querySelector('.lang-btn').textContent = 'English';
  }
}
 

