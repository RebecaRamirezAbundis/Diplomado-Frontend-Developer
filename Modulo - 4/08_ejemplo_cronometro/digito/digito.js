import style from './estilo.js';
import html from './template.js';


const numeros = new Map([
    [0, ['central-superior', 'izqui-superior', 'dere-superior', 'izqui-inferior', 'dere-inferior', 'central-inferior']],
    [1, ['dere-inferior', 'dere-superior']],
    [2, ['central-superior', 'dere-superior', 'central', 'izqui-inferior', 'central-inferior']],
    [3, ['central-superior', 'dere-superior', 'central', 'dere-inferior', 'central-inferior']],
    [4, ['izqui-superior', 'central', 'dere-superior', 'dere-inferior']],
    [5, ['central-superior', 'izqui-superior', 'central', 'dere-inferior', 'central-inferior']],
    [6, ['central-superior', 'izqui-superior', 'izqui-inferior', 'central', 'dere-inferior', 'central-inferior']],
    [7, ['central-superior', 'dere-superior', 'dere-inferior']],
    [8, ['central-superior', 'izqui-superior', 'dere-superior', 'central', 'izqui-inferior', 'dere-inferior', 'central-inferior']],
    [9, ['central-superior', 'izqui-superior', 'dere-superior', 'central', 'dere-inferior', 'central-inferior']]
]);

class Digito extends HTMLElement {
    constructor() {
        super();

        const shadowRoot = this.attachShadow({ mode: 'open' });
        shadowRoot.innerHTML = `<style>${style}</style>${html}`;

        this._contenedorDigito = shadowRoot.querySelector('#contenedor-digito');
        this.intervalo = null;
    }

    connectedCallback() {
        this.numero = 0;

        /*setInterval(() => {
            this.avanzar(this.numero);
        }, 1000);*/
    }

    disconnectedCallback() {
        clearInterval(this.intervalo);
    }

    get numero() {
        return parseInt(this.getAttribute('numero') ?? '0', 10);
    }

    set numero(numero) {
        this.setAttribute('numero', numero);
    }

    avanzar(numero) {
        this.numero = numero === 9 ? 0 : numero + 1;
    }

    static get observedAttributes() {
        return ['numero'];
    }

    attributeChangedCallback(nombre, viejoValor, nuevoValor) {
        if (
            nombre === 'numero' &&
            viejoValor !== nuevoValor &&
            this._contenedorDigito
        ) {
            this.renderNumero();
        }
    }

    renderNumero() {
        Array.from(this._contenedorDigito.children).forEach(child => {
            child.classList.add('white');
        });

        const segmentos = numeros.get(this.numero);

        if (segmentos) {
            segmentos.forEach(identificador => {
                const segmento = this._contenedorDigito.querySelector('#' + identificador);

                if (segmento) {
                    segmento.classList.remove('white');
                }
            });
        }
    }
}

//window.customElements.define('wc-digito', Digito);
export default Digito;