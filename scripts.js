// Classe Paquimetro
class Parquimetro {
    constructor(valorInserido) {
        this.valorInserido = parseFloat(valorInserido);
        this.tabela = {
            1.00: 30,  // R$1,00 = 30 minutos
            1.75: 60,
            3.00: 120
        };
    }

    calcularTempoETroco() {
    if (this.valorInserido < 1) {
        return "❌ Valor insuficiente! O mínimo é R$1,00.";
    }

    let tempo = 0;
    let valorBase = 0;

    // transforma as chaves em números e ordena
    const precos = Object.keys(this.tabela)
        .map(Number)
        .sort((a, b) => a - b);

    for (let preco of precos) {
        if (this.valorInserido >= preco) {
            tempo = this.tabela[preco];
            valorBase = preco;
        }
    }

    const troco = (this.valorInserido - valorBase).toFixed(2);

    let resultado = `🕒 Tempo de permanência: ${tempo} minutos.`;
    if (troco > 0) resultado += `<br>💰 Troco: R$${troco}`;

    return resultado;
    }
}

// Ligando á interface
document.getElementById("calcular").addEventListener("click", () => {
    const valor = document.getElementById("valor").value;
    const resultadoDiv = document.getElementById("resultado");
    document.getElementById("valor").value = '';

    const parquimetro = new Parquimetro(valor);
    resultadoDiv.innerHTML = parquimetro.calcularTempoETroco();
});