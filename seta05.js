function criarPessoa(nome,idade){
    return {nome:nome, idade:idade}
}
console.log(criarPessoa("Marcos", 45));

const criarPessoa2 = (nome,idade) => ({nome:nome,idade:idade});
console.log(criarPessoa2("Ana", 40));