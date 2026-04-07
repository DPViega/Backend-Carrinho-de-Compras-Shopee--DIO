<div align="center">
  <h1>🛒 Carrinho de Compras - Estilo Shopee</h1>
  <p>Um simulador robusto de carrinho de compras usando JavaScript e Node.js</p>
</div>

## 📌 Objetivo do Projeto

Criar um sistema lógico de carrinho de compras inspirado na Shopee, onde é possível armazenar itens, atualizar quantidades dinamicamente e calcular automaticamente os subtotais e o total final gasto pelo cliente.

## 🛠️ Funcionalidades

O sistema do carrinho cobre os seguintes casos de uso:

- ✅ **Adicionar Itens**: Insere novos produtos à lista do carrinho.
- ✅ **Diminuir Quantidade / Remover Itens**: Lê os produtos no carrinho e baixa a quantidade sem remover, exceto se a quantidade for a última unidade, caso em que o item é totalmente removido.
- ✅ **Excluir Item Diretamente**: Busca um item específico e o limpa do carrinho instantaneamente.
- ✅ **Calcular o Total**: Faz o balanço matemático lendo exatamente o que está no carrinho e exibe o valor final.
- ✅ **Mostrar Carrinho**: Exibe para o usuário um extrato limpo com a visualização amigável contendo nome, preço de unidade, quantidade selecionada e o subtotal por produto.

## 📁 Estrutura de Domínio e Arquivos

O projeto aplica separação de responsabilidades (Clean Code), separando a lógica da aplicação em dois serviços distintos localizados na pasta `src/services`:

* **`lg-itens.js`**: Domínio dos Produtos. Responsável por criar no sistema a "entidade" do item e abrigar seus comportamentos intrínsecos (como o próprio cálculo de subtotal usando sua variável de estado).
* **`lg-cart.js`**: Domínio do Carrinho. Atua como o gerenciador da lista. Manipula o array principal operando adições, exclusões e os processamentos matemáticos dos totais.
* **`index.js`**: Arquivo de entrada (Ponto de Orquestração). Chama os fluxos de adicionar, atualizar e visualizar como se fosse o usuário utilizando o site.

## 🚀 Como testar localmente

Basta possuir o **Node.js** instalado na sua máquina. A partir do diretório do projeto, execute:
```bash
node src/index.js
```
Ou, se quiser ficar observando ativamente qualquer modificação feita no código em tempo real:
```bash
node --watch src/index.js
```

## 🧠 O que aprendemos durante o desenvolvimento

Durante este projeto, consolidamos um conjunto fundamental de conceitos avançados e intermediários de Javascript:

1. **Passagem de Objetos como Argumentos**: Aprendemos a passar o objeto do próprio item como um todo nas funções (por exemplo, ao invés de passar apenas "o número referente ao item") para dar ao carrinho os super poderes de testar propriedades específicas como `item.name`.
2. **"Arrow Functions" vs Funções Clássicas**: Vimos as armadilhas comuns entre declarar `() =>` e `function()`. Excluímos o uso de *Arrow Functions* em métodos atrelados a um Objeto para garantir que esse método fosse capaz... 
3. **...O "this" no JavaScript**: Entendemos que `this.price` e `this.quantity` conseguem olhar para o valor modificado dinamicamente no espaço de memória "do próprio item" apenas quando usamos uma função clássica.
4. **Manipulação Extensa de Arrays List**: Praticamos na vida real métodos embutidos como `.push()` para adicionar itens, `.findIndex()` para encontrar índices baseado em regras lógicas, `.splice()` para remoção precisa, `.forEach()` em laços de repetição de display, e a mágica de `.reduce()` para fazer contagens de valores agregados em matrizes.
5. **Comentários de Qualidade**: Estabelecemos a cultura de manter o código 100% autodocumentado com comentários fluidos e didáticos acima de toda e qualquer regra ou checagem (`if`) elaborada, pensando no programador de amanhã!

---
<p align="center">Desenvolvido como atividade do Bootcamp de Node.JS</p>
