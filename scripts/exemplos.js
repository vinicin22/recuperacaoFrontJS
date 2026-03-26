function ex1() {
    const comrpimento = Number(prompt("digite um  comrpimento :"))
    const largura =  Number(prompt("digite uma largura :"))

    alert(comrpimento + largura)

}
const buttonex1 = document.getElementById("ex1")
buttonex1.addEventListener("click", () => { ex1() })
 
function ex2() {
    const numero  = Number(prompt("digite um  numero:"))
const numero2 = Number(prompt("digite outro  numero:"))
    alert( numero / numero2)


}
const buttonex2 = document.getElementById("ex2")
buttonex2.addEventListener("click", () => { ex2() })

function ex3() {
    const  deposito  = Number(prompt("digite o dposito :"))
    const rendimento  = Number(prompt("digite o rendimento :"))

    alert (deposito ) 
    alert (rendimento* 1.02 )
}
const buttonex3 = document.getElementById("ex3")
buttonex3.addEventListener("click", () => { ex3() })

function ex4 () {


const compra  = Number(prompt("digite os compra :"))
const parcelas  = Number(prompt("digite parcelas :"))
  

alert (compra)
alert (parcelas* 1 )
alert (parcelas* 2 )
alert (parcelas* 3 )
alert (parcelas* 4 )
alert (parcelas* 5 )
alert (parcelas* 6 )
alert (parcelas* 7 )
alert (parcelas* 8 )
alert (parcelas* 9 )
alert (parcelas* 10 )
alert (parcelas* 11)
alert (parcelas* 12)


}

const buttonex4 = document.getElementById("ex4")
buttonex4.addEventListener("click", () => { ex4() })


function ex5 () {
const menordeidade =  Number(prompt("digite os menor de idade :"))
const entreaiadade = Number(prompt("digite os  entre a idade :"))
const maiordeidade = Number(prompt("digite os maiores de idade:"))

  
    alert(menordeidade = 15)


    alert(entreaiadade  = 16  +  17 )

    alert( maiordeidade = + 18 ) 
 }
const buttonex5 = document.getElementById("ex5")
buttonex5.addEventListener("click", () => { ex5() })