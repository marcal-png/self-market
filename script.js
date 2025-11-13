// ==============================
// 1. DADOS DOS PRODUTOS
// ==============================
const produtosDisponiveis = [
    { id: 1, nome: "Fone de Ouvido Sem Fio", preco: 149.99, estoque: 15, imagem: "fone.jpg" },
    { id: 2, nome: "Mouse Pad Gamer XL", preco: 49.50, estoque: 30, imagem: "mousepad.jpg" },
    { id: 3, nome: "Webcam Full HD", preco: 199.90, estoque: 10, imagem: "webcam.jpg" },
    { id: 4, nome: "Cabo USB-C 2 Metros", preco: 25.00, estoque: 50, imagem: "cabo.jpg" }
];

let carrinhoDeCompras = [];

// ==============================
// 2. SELECIONAR OS CONTAINERS
// ==============================
const vitrineProdutos = document.getElementById('vitrine-produtos');
const carrinhoDetalhes = document.getElementById('carrinho-detalhes');

// ==============================
// 3. FUNÇÕES UTILITÁRIAS
// ==============================
const formatarPreco = (preco) => preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const salvarCarrinhoNoLocalStorage = () => {
    localStorage.setItem('carrinhoSELFMARKET', JSON.stringify(carrinhoDeCompras));
};

const carregarCarrinhoDoLocalStorage = () => {
    const carrinhoSalvo = localStorage.getItem('carrinhoSELFMARKET');
    if (carrinhoSalvo) {
        carrinhoDeCompras = JSON.parse(carrinhoSalvo);
        carrinhoDeCompras.forEach(item => {
            const produtoOriginal = produtosDisponiveis.find(p => p.id === item.id);
            if (produtoOriginal) produtoOriginal.estoque -= item.quantidade;
        });
    }
    atualizarCarrinhoVisual();
    renderizarVitrine();
};

// ==============================
// 4. ADICIONAR AO CARRINHO
// ==============================
const adicionarAoCarrinho = (produtoId) => {
    const produto = produtosDisponiveis.find(p => p.id === produtoId);
    if (!produto || produto.estoque <= 0) {
        alert("Produto esgotado!");
        return;
    }

    const itemExistente = carrinhoDeCompras.find(item => item.id === produtoId);
    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinhoDeCompras.push({ ...produto, quantidade: 1 });
    }

    produto.estoque--;
    salvarCarrinhoNoLocalStorage();
    atualizarCarrinhoVisual();
    renderizarVitrine();
};

// ==============================
// 5. ATUALIZAR CARRINHO
// ==============================
const atualizarCarrinhoVisual = () => {
    const totalItens = carrinhoDeCompras.reduce((t, i) => t + i.quantidade, 0);
    const subtotal = carrinhoDeCompras.reduce((t, i) => t + (i.preco * i.quantidade), 0);

    const carrinhoInfo = document.getElementById('carrinho-info');
    if (carrinhoInfo) carrinhoInfo.textContent = `Carrinho (${totalItens} itens)`;

    carrinhoDetalhes.innerHTML = '';

    if (totalItens === 0) {
        carrinhoDetalhes.innerHTML = `<p>Seu carrinho está vazio. Adicione um produto!</p>`;
        return;
    }

    let html = `
        <h2>Seu Carrinho</h2>
        <table>
            <thead>
                <tr><th>Produto</th><th>Preço</th><th>Qtde</th><th>Total</th><th>Ações</th></tr>
            </thead>
            <tbody>
    `;

    carrinhoDeCompras.forEach(item => {
        html += `
            <tr>
                <td>${item.nome}</td>
                <td>${formatarPreco(item.preco)}</td>
                <td>
                    <button class="controle-qtde" data-id="${item.id}" data-acao="remover">-</button>
                    ${item.quantidade}
                    <button class="controle-qtde" data-id="${item.id}" data-acao="adicionar">+</button>
                </td>
                <td>${formatarPreco(item.preco * item.quantidade)}</td>
                <td><button class="remover-item" data-id="${item.id}">Remover</button></td>
            </tr>
        `;
    });

    html += `
            </tbody>
        </table>
        <div class="carrinho-total">
            <h3>Subtotal: ${formatarPreco(subtotal)}</h3>
            <button id="btn-checkout">Efetuar Pagamento</button>
        </div>
    `;

    carrinhoDetalhes.innerHTML = html;
};

// ==============================
// 6. VITRINE DE PRODUTOS
// ==============================
const renderizarVitrine = () => {
    vitrineProdutos.innerHTML = '';
    produtosDisponiveis.forEach(produto => {
        const card = document.createElement('div');
        card.classList.add('produto-card');

        const botaoDesabilitado = produto.estoque <= 0 ? 'disabled' : '';
        const textoEstoque = produto.estoque <= 0 ? 'ESGOTADO' : `Em estoque: ${produto.estoque}`;

        card.innerHTML = `
            <img src="assets/images/${produto.imagem}" alt="${produto.nome}">
            <h3>${produto.nome}</h3>
            <p class="preco">${formatarPreco(produto.preco)}</p>
            <p class="estoque">${textoEstoque}</p>
            <button class="add-carrinho" data-id="${produto.id}" ${botaoDesabilitado}>Adicionar ao Carrinho</button>
        `;

        vitrineProdutos.appendChild(card);
    });
};

// ==============================
// 7. EVENTOS DE CLIQUE
// ==============================
document.addEventListener('click', (evento) => {
    const id = parseInt(evento.target.dataset.id);
    if (evento.target.classList.contains('add-carrinho')) {
        adicionarAoCarrinho(id);
    }
    if (evento.target.classList.contains('remover-item')) {
        removerDoCarrinho(id);
    }
    if (evento.target.classList.contains('controle-qtde')) {
        alterarQuantidade(id, evento.target.dataset.acao);
    }
    if (evento.target.id === 'btn-checkout') {
        iniciarCheckout();
    }
    if (evento.target.id === 'btn-simular-confirmacao') {
        simularConfirmacao(evento.target.dataset.pedidoId);
    }
});

// ==============================
// 8. CONTROLE DE QUANTIDADE E REMOÇÃO
// ==============================
const alterarQuantidade = (produtoId, acao) => {
    const item = carrinhoDeCompras.find(i => i.id === produtoId);
    const produtoOriginal = produtosDisponiveis.find(p => p.id === produtoId);

    if (!item || !produtoOriginal) return;

    if (acao === 'adicionar' && produtoOriginal.estoque > 0) {
        item.quantidade++;
        produtoOriginal.estoque--;
    } else if (acao === 'remover') {
        item.quantidade--;
        produtoOriginal.estoque++;
        if (item.quantidade <= 0) {
            carrinhoDeCompras = carrinhoDeCompras.filter(i => i.id !== produtoId);
        }
    }

    salvarCarrinhoNoLocalStorage();
    atualizarCarrinhoVisual();
    renderizarVitrine();
};

const removerDoCarrinho = (produtoId) => {
    const item = carrinhoDeCompras.find(i => i.id === produtoId);
    if (item) {
        const produtoOriginal = produtosDisponiveis.find(p => p.id === produtoId);
        produtoOriginal.estoque += item.quantidade;
    }
    carrinhoDeCompras = carrinhoDeCompras.filter(i => i.id !== produtoId);
    salvarCarrinhoNoLocalStorage();
    atualizarCarrinhoVisual();
    renderizarVitrine();
};

// ==============================
// 9. CHECKOUT E PAGAMENTO
// ==============================
const iniciarCheckout = () => {
    if (carrinhoDeCompras.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const totalPedido = carrinhoDeCompras.reduce((t, i) => t + (i.preco * i.quantidade), 0);
    const pedidoId = 'PED-' + Date.now();
    const qrCodeData = `SELFMARKET/pedido?id=${pedidoId}&valor=${totalPedido.toFixed(2)}`;

    vitrineProdutos.style.display = 'none';
    carrinhoDetalhes.style.display = 'none';

    const checkoutHTML = `
        <div id="checkout-area">
            <h2>Pagamento via QR Code (PIX Simulado)</h2>
            <p>Valor total a pagar: <strong>${formatarPreco(totalPedido)}</strong></p>
            <div id="qrcode-container"></div>
            <p>Aguardando confirmação...</p>
            <button id="btn-simular-confirmacao" data-pedido-id="${pedidoId}" class="btn-confirmacao">
                Simular Pagamento Confirmado
            </button>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', checkoutHTML);

    new QRCode(document.getElementById("qrcode-container"), {
        text: qrCodeData,
        width: 180,
        height: 180,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
};

const simularConfirmacao = (pedidoId) => {
    localStorage.removeItem('carrinhoSELFMARKET');
    carrinhoDeCompras = [];

    document.getElementById('checkout-area').remove();

    const confirmacaoHTML = `
        <div id="retirada-area">
            <h2>🎉 Pagamento Aprovado!</h2>
            <p>Seu pedido foi confirmado e está pronto para retirada.</p>
            <p>Apresente o código abaixo ao atendente:</p>
            <div class="codigo-retirada"><strong>${pedidoId.replace('PED-', 'CÓD: ')}</strong></div>
            <button id="btn-nova-compra" onclick="window.location.reload();">Iniciar Nova Compra</button>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', confirmacaoHTML);
    document.querySelector('header').style.display = 'none';
};

// ==============================
// 10. INICIALIZAÇÃO DO APP
// ==============================
carregarCarrinhoDoLocalStorage();
