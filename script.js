// Obtener referencias a los elementos del DOM
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const luckyBtn = document.getElementById('luckyBtn');

// Función para realizar la búsqueda en Google
function searchGoogle() {
    const query = searchInput.value.trim();
    
    if (query) {
        // Redirigir a Google con el query del usuario
        window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    }
}

// Función para "Me siento con suerte"
function feelingLucky() {
    const query = searchInput.value.trim();
    
    if (query) {
        // Redirigir a la búsqueda de "Me siento con suerte"
        window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}&btnI=1`;
    }
}

// Event listener para el botón de búsqueda
searchBtn.addEventListener('click', searchGoogle);

// Event listener para el botón "Me siento con suerte"
luckyBtn.addEventListener('click', feelingLucky);

// Event listener para la tecla Enter en el input
searchInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        searchGoogle();
    }
});

// Enfocar el input al cargar la página
window.addEventListener('load', function() {
    searchInput.focus();
});
