function verificarMultiplo(numero) {
    if (numero % 5) {
        return "Não é múltiplo de 5";
    } else {
        return "É múltiplo de 5";
    }
}

console.log(verificarMultiplo(20));