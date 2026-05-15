const historial = [];
let paginaActual = -1;

function renderizarCartas(cartas) {
    const contenedor = document.getElementById('cartas');
    contenedor.innerHTML = '';
    cartas.forEach(carta => {
        contenedor.appendChild(carta.createHtmlElement());
    });
}

async function fetchCartas() {
    const res = await fetch('https://deckofcardsapi.com/api/deck/new/draw/?count=6');
    const data = await res.json();
    return data.cards.map(c => new Carta(c.code, c.value, c.suit, c.image));
}

async function paginaSiguiente() {
    try {
        const cartas = await fetchCartas();
        paginaActual++;
        historial.splice(paginaActual); 
        historial.push(cartas);
        renderizarCartas(cartas);
    } catch (e) {
        document.getElementById('cartas').innerHTML = '<p>Error al cargar las cartas.</p>';
        console.error(e);
    }
}

function paginaAnterior() {
    if (paginaActual <= 0) return;
    paginaActual--;
    renderizarCartas(historial[paginaActual]);
}

document.getElementById('siguiente').addEventListener('click', paginaSiguiente);
document.getElementById('anterior').addEventListener('click', paginaAnterior);

paginaSiguiente();