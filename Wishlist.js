
// wishlist.js
document.addEventListener("DOMContentLoaded", function() {
  const PASSWORD = "291997"; // Cambia a tu contraseña
  const wishlistSections = ["gen1","gen2","gen3","gen4","gen5","gen6","gen7","extras"];

  // Inicializar wishlist en localStorage si no existe
  let wishlistData = JSON.parse(localStorage.getItem("wishlist")) || {};
  wishlistSections.forEach(sec => {
    if(!wishlistData[sec]) wishlistData[sec] = [];
  });

  function loadWishlistSection(sectionId) {
    const container = document.getElementById(`wishlist-${sectionId}`);
    const listContainer = container.querySelector("ul");
    listContainer.innerHTML = "";

    // Mostrar items guardados
    wishlistData[sectionId].forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "wishlist-item";

      // Imagen
      if(item.imgSrc){
        const img = document.createElement("img");
        img.src = item.imgSrc;
        img.alt = item.nombre;
        img.style.width = "80px";
        img.style.marginRight = "10px";
        li.appendChild(img);
      }

      // Texto
      const spanText = document.createElement("span");
      spanText.textContent = `${item.nombre} (${item.anio})`;
      li.appendChild(spanText);

      // Botón eliminar
      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Eliminar";
      removeBtn.className = "delete-btn";
      removeBtn.addEventListener("click", () => {
        const pass = prompt("Ingrese contraseña para eliminar:");
        if(pass === PASSWORD){
          wishlistData[sectionId].splice(idx,1);
          localStorage.setItem("wishlist", JSON.stringify(wishlistData));
          loadWishlistSection(sectionId);
        } else {
          alert("Contraseña incorrecta. No se puede eliminar.");
        }
      });
      li.appendChild(removeBtn);

      listContainer.appendChild(li);
    });

    // Manejar formulario de esta sección
    const form = container.querySelector(".form-container");
    const nombreInput = container.querySelector(".nombre");
    const anioInput = container.querySelector(".anio");
    const passwordInput = container.querySelector(".password");
    const imageInput = container.querySelector(".upload-image");
    const submitBtn = container.querySelector(".submit-btn");

    submitBtn.onclick = () => {
      const nombre = nombreInput.value.trim() || "Nombre desconocido";
      const anio = anioInput.value.trim() || "Año desconocido";
      const pass = passwordInput.value;

      if(pass !== PASSWORD){
        alert("Contraseña incorrecta. No se puede agregar.");
        return;
      }
      if(!imageInput.files[0]){
        alert("Selecciona una imagen.");
        return;
      }

      const imgSrc = URL.createObjectURL(imageInput.files[0]);
      wishlistData[sectionId].push({nombre, anio, imgSrc});
      localStorage.setItem("wishlist", JSON.stringify(wishlistData));

      // Limpiar formulario
      nombreInput.value = "";
      anioInput.value = "";
      passwordInput.value = "";
      imageInput.value = "";

      loadWishlistSection(sectionId);
    };
  }

  wishlistSections.forEach(loadWishlistSection);
});

// Función para cambiar idioma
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
 
