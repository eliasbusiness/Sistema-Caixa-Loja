const frm = document.querySelector("form")
const resp1 = document.getElementById("resp1")
const resp2 = document.getElementById("resp2")

const produtos = []

function adicionar(){

    const produto = frm.produto.value
    const valor = Number(frm.valor.value)
    const quantidade = Number(frm.quantidade.value)

    const dadosInvalidos = [valor, quantidade].some( numero => !Number.isFinite(numero) || numero <= 0)

    if(dadosInvalidos ||  produto.trim() === "" ){
        alert("Informações informadas Invalidas!")
        return

    }
    produtos.push({nome: produto, Preco: valor, quantidade: quantidade})
    alert(`Perfeito, Produto adicionado com Sucesso`)

    }

    function calcularSubtotal() {

        let subTotal = 0

        for( const item of produtos){
            const subp = item.Preco * item.quantidade
            subTotal += subp
            
        }
        return subTotal


    }