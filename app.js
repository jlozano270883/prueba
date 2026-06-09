// Buscamos el botón y el texto en el HTML usando sus IDs
const boton = document.getElementById('miBoton');
const texto = document.getElementById('miTexto');

// Le decimos al botón que "escuche" cuando alguien le hace clic
boton.addEventListener('click', function() {
    // 1. Cambia el texto en la pantalla
    texto.textContent = "¡Felicidades! Acabas de ejecutar tu primer script de JavaScript. 🎉";
    
    // 2. Cambia el color del texto a verde
    texto.style.color = "#2ec4b6";
    
    // 3. Lanza una alerta emergente en el navegador
    alert("¡Código JS ejecutado con éxito!");
});