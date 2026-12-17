const frm = document.querySelector("form")
const resp1 = document.getElementById("resp1")
const resp2 = document.getElementById("resp2")

    const produtos = []
    
    function moedaBR(valor){
        return valor.toLocaleString("pt-BR", {style: "currency", currency: "BRL"})
    }


    function adicionar(){

        if (compraFinalizada) {
        alert("Esta compra já foi finalizada!")
        return
    }

    const produto = frm.produto.value
    const valor = Number(frm.valor.value)
    const quantidade = Number(frm.quantidade.value)

    const dadosInvalidos = [valor, quantidade].some( numero => !Number.isFinite(numero) || numero <= 0)

    if(dadosInvalidos ||  produto.trim() === "" ){
        alert("Informações informadas Invalidas!")
        return

    }
    produtos.push({nome: produto, preco: valor, quantidade: quantidade})
    alert(`Perfeito, Produto adicionado com Sucesso`)
    listarProduto()

    frm.produto.value = ""
    frm.valor.value = ""
    frm.quantidade.value = ""
    }

    let compraFinalizada = false

    function calcularSubtotal() {

        let subTotal = 0

        for( const item of produtos){
            const subp = item.preco * item.quantidade
            subTotal += subp
            
        }
        return subTotal


    }

    function listarProduto(){
        let listaprodutos = ""

        for(const item of produtos){
            listaprodutos += `
            Produto: ${item.nome}\n\n
            Preço: ${item.preco}\n\n
            Quantidade: ${item.quantidade}`
        }
            resp1.innerText = `${listaprodutos}`
            resp2.innerText = `${ moedaBR(calcularSubtotal())}`

    }

    function removerProduto(){

        if (compraFinalizada) {
            alert("Esta compra já foi finalizada!")
            return
        }

        const nome = frm.remover.value.trim().toLowerCase()
        const posicao = produtos.findIndex(item=> item.nome.trim().toLowerCase() === nome)

       if(nome == ""){
        alert("Digite o nome do produto!")
        return
       }
       
        if (posicao > -1){
            produtos.splice(posicao, 1)
            alert("Produto, removido com sucesso!")
        } else {
            alert("Produto, não encontrado")
        }
        listarProduto()

        frm.remover.value = ""
    }

    

    function finalizar(){

            if (compraFinalizada) {
            alert("Esta compra já foi finalizada!")
            return
        }

        if(produtos.length === 0){
            alert("Adicione, pelo menos 1 produto!")
            return
        }

        const recebido = Number(frm.recebimento.value)
        const subTotal = calcularSubtotal()

        if (frm.recebimento.value.trim() === "" || !Number.isFinite(recebido) || recebido < 0){
            alert("Informe um valor recebido válido")
            return
        }
        const percentual = calcularPercentualDesconto()
        const valorDesconto = subTotal * (percentual / 100)
        const totalFinal = subTotal - valorDesconto


        if(recebido < totalFinal){
            alert("Dinheiro insuficiente para finalizar a compra!")
            return
        }

        const troco = recebido - totalFinal

        resp2.innerText = `
            SubTotal:         ${moedaBR(subTotal)}
            Desconto:         ${percentual}%
            Valor descontado: ${moedaBR(valorDesconto)}
            

            Total Final:      ${moedaBR(totalFinal)}
            Recebimento:      ${moedaBR(recebido)}
            Troco:            ${moedaBR(troco)}
            `
        compraFinalizada = true
        alert("Compra finalizada com sucesso!")
    }

    

    function novaCompra(){

        compraFinalizada = false
    
        produtos.length = 0

        frm.reset()

        resp1.innerText = ""
        resp2.innerText = ""

        alert("Caixa pronto para uma nova compra!")
    }

    function calcularPercentualDesconto(){

        const nomes = produtos.map(item => item.nome.trim().toLowerCase())
        const produtoDiferentes = new Set(nomes).size
        let desconto = 0

        if(produtoDiferentes >= 2){
            desconto = Math.min(45,(produtoDiferentes - 1) * 5)
        }

        const primeiroProduto = produtos[0]
        if(primeiroProduto.quantidade > 7){
            desconto = Math.max(desconto, 6)
        }
        return desconto
    }