class Produto {
    constructor(){
        this.nomeDisplay = document.querySelector('#card-nome');
        this.preview = document.querySelector('#card-preview');
        this.estaAtivo = true;
    }

    atualizarTexto(novoTexto){
        this.nomeDisplay.innerText = novoTexto;
    }

    mudarCor(novaCor){
        this.preview.style.backgroundColor = novaCor;
    }

    alternarStatus(){
       this.estaAtivo = !this.estaAtivo;
       this.atualizarBorda();
    }

    atualizarBorda(){
        if(this.estaAtivo){
            this.preview.style.border = '4px solid green';
        } 
        else {
            this.preview.style.border = '4px dashed red';
        }
    }
}
Produto = new Produto();

document.querySelector('#in-nome').addEventListener('input', (event) => {
    Produto.atualizarTexto(event.target.value);
});

document.querySelector('#in-cor').addEventListener('input', (event) => {
    Produto.mudarCor(event.target.value);
});

Produto.preview.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    Produto.alternarStatus();
});
