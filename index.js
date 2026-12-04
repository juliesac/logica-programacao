<<<<<<< HEAD
/* # Desafio Classificador de nível de Herói

**O Que deve ser utilizado**

- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisões

## Objetivo

Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:

Se XP for menor do que 1.000 = Ferro
Se XP for entre 1.001 e 2.000 = Bronze
Se XP for entre 2.001 e 5.000 = Prata
Se XP for entre 5.001 e 7.000 = Ouro
Se XP for entre 7.001 e 8.000 = Platina
Se XP for entre 8.001 e 9.000 = Ascendente
Se XP for entre 9.001 e 10.000= Imortal
Se XP for maior ou igual a 10.001 = Radiante

## Saída

Ao final deve se exibir uma mensagem:
"O Herói de nome **{nome}** está no nível de **{nivel}**" */


let herois = [
    {nome: "Super Julie", xp: 5000},
    {nome: "Supeleloi", xp: 8000},
    {nome: "Mulher Marvilha", xp : 12000}
]

 for (let i = 0; i < herois.length; i++) {
      let heroi = herois[i]
      let nivel
// procura primeiro que cair em true. sempre deixar com a variavel se numero. 
    switch(true){
        case heroi.xp < 1000:
        nivel ="Ferro"
        break
        case heroi.xp  <= 2000:
        nivel ="Bronze"
        break 
        case heroi.xp  <= 5000:
        nivel ="Prata"
        break 
        case heroi.xp  <= 7000:
        nivel = "Ouro"
        break
        case heroi.xp  <= 8000:
        nivel = "Platina Diamante"
        break
        case heroi.xp  <= 9000:
        nivel = "Ascendente"
        break
        default:
        nivel = "Radiante"
    }
    console.log("O herói de nome " + heroi.nome + " está no nivel " + nivel)
 }

