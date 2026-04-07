//quais ações os itens podem fazer?
//CASOS DE USO DOS ITENS

//1. ✅Criar item com subtotal certo

export async function createItem (name, price, quantity) {

    //retorna um objeto com as informacoes e uma funcao para o subtotal
    return {
        name,
        price,
        quantity,
        subtotal: function() {
            return this.price * this.quantity;
        },
    }

};

