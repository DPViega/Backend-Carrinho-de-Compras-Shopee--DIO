//quais ações o carrinho pode fazer?

//CASOS DE USO DO CARRINHO

//1. ✅Adicionar itens

export async function addItem(userCart, item) {

    //adiciona o item na lista do carrinho
    userCart.push(item);

};

//2. ✅Remover itens

export async function removeItem(userCart, item) {
    
    //encontra o índice do item na lista comparando os nomes
    const indexFound = userCart.findIndex((p) => p.name === item.name);
    
    //se não encontrou o item, avisa o usuário e para a execução da função
    if(indexFound === -1){
        console.log('Item not found in cart.');
        return;
    }

    //se houver mais de uma unidade do item, diminui apenas a quantidade
    if(userCart[indexFound].quantity > 1){

        userCart[indexFound].quantity -= 1;

        return;
    }

    //se for a última unidade do item no carrinho, remove ele completamente da lista
    if(userCart[indexFound].quantity == 1){
 
        userCart.splice(indexFound,1);
 
        return;
    }

};

//3. ✅Excluir itens

export async function deleteItem(userCart, name) {

    //encontra o indice do item pelo seu nome
    const index = userCart.findIndex((item) => item.name === name);

    //se encontrou o item (indice diferente de -1)
    if(index !== -1) {

        //remove o item da lista
        userCart.splice(index,1);
        console.log(`Item ${name} foi removido do carrinho.`);
    }
    
};

//4. ✅Calcular total

export async function calculateTotal(userCart) {

    //soma o subtotal de todos os itens do carrinho usando reduce
    const result = userCart.reduce((total,item)=> total + item.subtotal(), 0);    
    console.log(`\n----TOTAL----`);
    console.log(`R$ ${result.toFixed(2)}`);
    
};

//5. ✅Mostrar carrinho

export async function displayCart(userCart) {
    
    console.log('\n----Your Cart----')
    
    //percorre cada item do carrinho e mostra suas informacoes
    userCart.forEach((item,index) => {
        //imprime o índice formatado (começando em 1), nome do item, preço, quantidade e o subtotal em reais
        console.log(
            `${index + 1}. ${item.name} - R$ ${item.price.toFixed(2)}
            | ${item.quantity}x | Subtotal: R$ ${item.subtotal().toFixed(2)}`
        );

    })

}