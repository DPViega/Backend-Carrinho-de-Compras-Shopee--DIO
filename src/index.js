import { createItem } from "./services/lg-itens.js";
import * as cartService from "./services/lg-cart.js";


const myCart = [];
const myWishlist = [];

console.log("Welcome to your Shopee Cart!");

//criando dois itens para testar o sistema
const item1 = await createItem("Logitech Mouse", 105.99, 6);
const item2 = await createItem("Redragon Keyboard", 250.99, 1);

//add dois itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

//removendo uma unidade de um dos itens
await cartService.removeItem(myCart, item1);

//mostrando como ficou o carrinho estruturado na tela
await cartService.displayCart(myCart);


//deletei dois itens
// await cartService.deleteItem(myCart, item1.name);
// await cartService.deleteItem(myCart, item2.name);


//calculando e exibindo o total final gasto pelo cliente
await cartService.calculateTotal(myCart);

