class Carta {
    constructor(code, value, suit, imagen) {
        this.code = code;
        this.value = value;
        this.suit = suit;
        this.imagen = imagen;
    }

    toJsonString() {
        return JSON.stringify({
            code: this.code,
            value: this.value,
            suit: this.suit,
            imagen: this.imagen
        });
    }

    static createFromJsonString(json) {
        const d = JSON.parse(json);
        return new Carta(d.code, d.value, d.suit, d.imagen);
    }
    createHtmlElement() {
        const card = document.createElement('div');
        card.classList.add('carta-card');

        const img = document.createElement('img');
        img.src = this.imagen;
        img.alt = this.code;
        img.addEventListener('click', () => {
            window.open(this.imagen, '_blank');
        });

        const pCode = document.createElement('p');
        pCode.textContent = 'Codigo: ' + this.code;

        const pSuit = document.createElement('p');
        pSuit.textContent = 'Palo: ' + this.suit;

        const pValue = document.createElement('p');
        pValue.textContent = 'Valor: ' + this.value;

        const btnGuardar = document.createElement('button');
        btnGuardar.textContent = 'Guardar';
        btnGuardar.addEventListener('click', () => {
            Carta.guardarCarta(this);
        });

        card.appendChild(img);
        card.appendChild(pCode);
        card.appendChild(pSuit);
        card.appendChild(pValue);
        card.appendChild(btnGuardar);

        return card;
    }
    static guardarCarta(carta) {
        const guardadas = JSON.parse(localStorage.getItem('cartasGuardadas') || '[]');

        const yaExiste = guardadas.some(c => c.code === carta.code);
        if (yaExiste) {
            alert('La carta ' + carta.code + ' ya está guardada.');
            return;
        }

        guardadas.push({
            code: carta.code,
            value: carta.value,
            suit: carta.suit,
            imagen: carta.imagen  
        });

        localStorage.setItem('cartasGuardadas', JSON.stringify(guardadas));
        alert('Carta ' + carta.code + ' guardada.');
    }
}