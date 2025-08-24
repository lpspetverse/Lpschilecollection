// coleccion.js
document.addEventListener("DOMContentLoaded", function() {
  const PASSWORD = "1234"; // Cambiar a la contraseña que quieras
  let lang = "es"; // idioma por defecto

  // Cambiar idioma
  function setLang(newLang){
    lang = newLang;
    document.querySelectorAll("[data-es]").forEach(el=>{
      if(el.placeholder) el.placeholder = el.dataset[lang];
      else el.textContent = el.dataset[lang];
    });
    document.querySelector(".lang-btn").textContent = lang==="es" ? "English" : "Español";
    // Recargar secciones para actualizar botones eliminar
    ['peluches-container','figuras-estandar','figuras-jumbo','figuras-ttt','merchandise-container'].forEach(loadSection);
  }

  document.querySelector(".lang-btn").addEventListener("click", function(){
    setLang(lang === "es" ? "en" : "es");
  });

  function loadSection(sectionId){
    const container = document.getElementById(sectionId);
    const saved = JSON.parse(localStorage.getItem(sectionId)) || [];
    container.innerHTML = '';
    saved.forEach((item, index)=>{
      const div = document.createElement('div');
      div.classList.add('collection-item');
      div.innerHTML = `
        <img src="${item.data}" alt="${item.nombre}">
        <div class="item-info">
          <h4>${item.nombre}</h4>
          <p>${item.generacion}</p>
          <p>${item.anio || (lang==="es" ? "Año desconocido" : "Unknown year")}</p>
        </div>
        <button class="delete-btn" data-section="${sectionId}" data-index="${index}">
          ${lang==="es" ? "Eliminar" : "Delete"}
        </button>
      `;
      container.appendChild(div);
    });

    container.querySelectorAll('.delete-btn').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const pass = prompt(lang==="es" ? "Ingrese la contraseña para eliminar:" : "Enter password to delete:");
        if(pass === PASSWORD){
          const idx = btn.dataset.index;
          const sec = btn.dataset.section;
          const items = JSON.parse(localStorage.getItem(sec)) || [];
          items.splice(idx,1);
          localStorage.setItem(sec, JSON.stringify(items));
          loadSection(sec);
        } else {
          alert(lang==="es" ? "Contraseña incorrecta. No se puede eliminar." : "Wrong password. Cannot delete.");
        }
      });
    });
  }

  ['peluches-container','figuras-estandar','figuras-jumbo','figuras-ttt','merchandise-container'].forEach(loadSection);

  // Subir imágenes
  document.querySelectorAll('.upload-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const section = btn.dataset.section;
      document.querySelector(`.file-input[data-section="${section}"]`).click();
    });
  });

  let selectedFiles = {};
  document.querySelectorAll('.file-input').forEach(input=>{
    input.addEventListener('change', function(){
      const section = this.dataset.section;
      if(this.files[0]){
        selectedFiles[section] = this.files[0];
        document.querySelector(`.form-container[data-section="${section}"]`).style.display='block';
      }
    });
  });

  // Agregar imagen con validación de contraseña
  document.querySelectorAll('.submit-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const section = btn.dataset.section;
      const file = selectedFiles[section];
      if(!file) return;

      const form = document.querySelector(`.form-container[data-section="${section}"]`);
      const nombre = form.querySelector(".nombre").value || (lang==="es" ? "Nombre desconocido" : "Unknown name");
      const generacion = form.querySelector(".generacion").value || (lang==="es" ? "Generación desconocida" : "Unknown generation");
      const anio = form.querySelector(".anio").value || (lang==="es" ? "Año desconocido" : "Unknown year");
      const pass = form.querySelector(".password").value;

      if(pass !== PASSWORD){
        alert(lang==="es" ? "Contraseña incorrecta. No se puede agregar la imagen." : "Wrong password. Cannot add image.");
        return;
      }

      const reader = new FileReader();
      reader.onload = function(e){
        const saved = JSON.parse(localStorage.getItem(section)) || [];
        saved.push({data: e.target.result, nombre, generacion, anio});
        localStorage.setItem(section, JSON.stringify(saved));

        // Limpiar
        selectedFiles[section] = null;
        form.style.display='none';
        form.querySelector('.nombre').value='';
        form.querySelector('.generacion').value='';
        form.querySelector('.anio').value='';
        form.querySelector('.password').value='';
        document.querySelector(`.file-input[data-section="${section}"]`).value='';

        loadSection(section);
      }
      reader.readAsDataURL(file);
    });
  });
});


