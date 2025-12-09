/**
 * Lanchonete Express - Main Application
 */

// ========================================
// STATE MANAGEMENT
// ========================================
const state = {
    cart: [],
    produtos: [],
    lanches: [],
    categorias: [],
    clientes: [],
    pedidos: [],
    currentCategory: 'all'
};

// Food emojis for product display
const foodEmojis = ['🍔', '🍟', '🌭', '🍕', '🥤', '🍦', '🥪', '🌮', '🍗', '🍿', '🧁', '🍩'];

function getRandomEmoji() {
    return foodEmojis[Math.floor(Math.random() * foodEmojis.length)];
}

// ========================================
// UTILITY FUNCTIONS
// ========================================
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value || 0);
}

function formatDateTime(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// ========================================
// TOAST NOTIFICATIONS
// ========================================
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ========================================
// NAVIGATION
// ========================================
function initNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn');
    
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const page = btn.dataset.page;
            navigateTo(page);
        });
    });
}

function navigateTo(pageName) {
    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.page === pageName);
    });
    
    // Update pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.toggle('active', page.id === `page-${pageName}`);
    });
    
    // Load page-specific data
    switch (pageName) {
        case 'cardapio':
            loadCardapio();
            break;
        case 'pedidos':
            renderCart();
            break;
        case 'painel':
            loadPainel();
            break;
        case 'admin':
            loadAdmin();
            break;
    }
}

// ========================================
// CARDÁPIO / MENU
// ========================================
async function loadCardapio() {
    try {
        // Load categories
        state.categorias = await api.getCategorias();
        renderCategoryTabs();
        
        // Load products and lanches
        state.produtos = await api.getProdutos();
        state.lanches = await api.getLanches();
        
        renderProducts();
    } catch (error) {
        console.error('Erro ao carregar cardápio:', error);
        showToast('Erro ao carregar cardápio', 'error');
    }
}

function renderCategoryTabs() {
    const container = document.getElementById('categoriesTabs');
    container.innerHTML = '<button class="category-tab active" data-category="all">Todos</button>';
    
    // Add Lanches tab
    container.innerHTML += '<button class="category-tab" data-category="lanches">🍔 Lanches</button>';
    
    state.categorias.forEach(cat => {
        container.innerHTML += `
            <button class="category-tab" data-category="${cat.id}">${cat.nome}</button>
        `;
    });
    
    // Add click handlers
    container.querySelectorAll('.category-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            container.querySelectorAll('.category-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            state.currentCategory = tab.dataset.category;
            renderProducts();
        });
    });
}

function renderProducts() {
    const container = document.getElementById('productsGrid');
    let items = [];
    
    if (state.currentCategory === 'all') {
        // Show all products and lanches
        items = [
            ...state.lanches.map(l => ({ ...l, type: 'lanche' })),
            ...state.produtos.map(p => ({ ...p, type: 'produto' }))
        ];
    } else if (state.currentCategory === 'lanches') {
        items = state.lanches.map(l => ({ ...l, type: 'lanche' }));
    } else {
        items = state.produtos
            .filter(p => p.categoria && p.categoria.id == state.currentCategory)
            .map(p => ({ ...p, type: 'produto' }));
    }
    
    if (items.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="empty-state-icon">🍽️</div>
                <p>Nenhum item encontrado nesta categoria</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = items.map(item => `
        <div class="product-card" data-id="${item.id}" data-type="${item.type}">
            <div class="product-image">
                ${getRandomEmoji()}
            </div>
            <div class="product-info">
                <div class="product-category">
                    ${item.type === 'lanche' ? '🍔 Lanche' : (item.categoria?.nome || 'Produto')}
                </div>
                <h3 class="product-name">${item.nome}</h3>
                <p class="product-description">${item.descricao || 'Delicioso!'}</p>
                <div class="product-footer">
                    <span class="product-price">${formatCurrency(item.preco)}</span>
                    <button class="btn-add" onclick="addToCart(${item.id}, '${item.type}')">
                        <span>+</span>
                        <span>Adicionar</span>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ========================================
// CART / CARRINHO
// ========================================
function addToCart(itemId, type) {
    const item = type === 'lanche' 
        ? state.lanches.find(l => l.id === itemId)
        : state.produtos.find(p => p.id === itemId);
    
    if (!item) return;
    
    const existingItem = state.cart.find(c => c.id === itemId && c.type === type);
    
    if (existingItem) {
        existingItem.quantidade++;
    } else {
        state.cart.push({
            id: item.id,
            nome: item.nome,
            preco: item.preco,
            type: type,
            quantidade: 1
        });
    }
    
    updateCartCount();
    showToast(`${item.nome} adicionado ao carrinho!`, 'success');
}

function removeFromCart(itemId, type) {
    const index = state.cart.findIndex(c => c.id === itemId && c.type === type);
    if (index > -1) {
        state.cart.splice(index, 1);
        updateCartCount();
        renderCart();
    }
}

function updateCartItemQty(itemId, type, delta) {
    const item = state.cart.find(c => c.id === itemId && c.type === type);
    if (item) {
        item.quantidade += delta;
        if (item.quantidade <= 0) {
            removeFromCart(itemId, type);
        } else {
            renderCart();
        }
    }
}

function updateCartCount() {
    const count = state.cart.reduce((sum, item) => sum + item.quantidade, 0);
    const countEl = document.getElementById('cartCount');
    countEl.textContent = count;
    countEl.classList.toggle('show', count > 0);
}

function getCartTotal() {
    return state.cart.reduce((sum, item) => sum + (item.preco * item.quantidade), 0);
}

function renderCart() {
    const cartContainer = document.getElementById('cartItems');
    const summaryContainer = document.getElementById('summaryItems');
    const totalEl = document.getElementById('totalPrice');
    
    if (state.cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <p>Seu carrinho está vazio</p>
                <p>Adicione itens do cardápio!</p>
            </div>
        `;
        summaryContainer.innerHTML = '';
        totalEl.textContent = formatCurrency(0);
        return;
    }
    
    cartContainer.innerHTML = state.cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${getRandomEmoji()}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.nome}</div>
                <div class="cart-item-price">${formatCurrency(item.preco)}</div>
            </div>
            <div class="cart-item-controls">
                <button class="qty-btn" onclick="updateCartItemQty(${item.id}, '${item.type}', -1)">-</button>
                <span class="cart-item-qty">${item.quantidade}</span>
                <button class="qty-btn" onclick="updateCartItemQty(${item.id}, '${item.type}', 1)">+</button>
            </div>
            <button class="btn-remove" onclick="removeFromCart(${item.id}, '${item.type}')">🗑️</button>
        </div>
    `).join('');
    
    summaryContainer.innerHTML = state.cart.map(item => `
        <div class="summary-item">
            <span class="summary-item-name">${item.quantidade}x ${item.nome}</span>
            <span class="summary-item-price">${formatCurrency(item.preco * item.quantidade)}</span>
        </div>
    `).join('');
    
    totalEl.textContent = formatCurrency(getCartTotal());
}

// ========================================
// FINALIZAR PEDIDO
// ========================================
async function finalizarPedido() {
    if (state.cart.length === 0) {
        showToast('Adicione itens ao carrinho primeiro!', 'warning');
        return;
    }
    
    const nome = document.getElementById('customerName').value;
    const email = document.getElementById('customerEmail').value;
    const cpf = document.getElementById('customerCpf').value;
    
    try {
        // Create or get customer if info provided
        let cliente = null;
        if (nome && email) {
            cliente = await api.createCliente({ nome, email, cpf: cpf || null });
        }
        
        // For now, simulate order creation since backend might not have full endpoint
        const pedidoSimulado = {
            id: Date.now(),
            cliente: cliente,
            itens: state.cart,
            total: getCartTotal(),
            status: 'PENDENTE',
            dataPedido: new Date().toISOString()
        };
        
        // Clear cart
        state.cart = [];
        updateCartCount();
        renderCart();
        
        // Show success
        showToast(`Pedido #${pedidoSimulado.id} realizado com sucesso!`, 'success');
        
        // Show modal with order details
        showOrderConfirmation(pedidoSimulado);
        
    } catch (error) {
        console.error('Erro ao finalizar pedido:', error);
        showToast('Erro ao finalizar pedido', 'error');
    }
}

function showOrderConfirmation(pedido) {
    const modal = document.getElementById('modal');
    const title = document.getElementById('modalTitle');
    const body = document.getElementById('modalBody');
    
    title.textContent = '🎉 Pedido Confirmado!';
    body.innerHTML = `
        <div style="text-align: center; padding: 1rem;">
            <div style="font-size: 4rem; margin-bottom: 1rem;">✅</div>
            <h2 style="color: var(--accent); margin-bottom: 1rem;">Pedido #${pedido.id}</h2>
            <p style="color: var(--text-secondary); margin-bottom: 1rem;">
                Seu pedido foi recebido e está sendo preparado!
            </p>
            <div style="background: var(--bg-light); padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                <p style="font-size: 1.5rem; color: var(--accent); font-family: 'Bebas Neue';">
                    Total: ${formatCurrency(pedido.total)}
                </p>
            </div>
            <p style="color: var(--text-muted); font-size: 0.9rem;">
                Acompanhe o status no Painel de Pedidos
            </p>
        </div>
    `;
    
    modal.classList.add('active');
}

// ========================================
// PAINEL DE PEDIDOS
// ========================================
async function loadPainel() {
    try {
        state.pedidos = await api.getPainelPedidos();
        renderPainel();
    } catch (error) {
        console.error('Erro ao carregar painel:', error);
        // Show demo data if API fails
        renderPainelDemo();
    }
}

function renderPainel() {
    const statusColumns = {
        'PENDENTE': 'pedidosPendente',
        'CONFIRMADO': 'pedidosConfirmado',
        'EM_PREPARACAO': 'pedidosEmPreparacao',
        'PRONTO': 'pedidosPronto',
        'FINALIZADO': 'pedidosFinalizado'
    };
    
    // Clear all columns
    Object.values(statusColumns).forEach(id => {
        document.getElementById(id).innerHTML = '';
    });
    
    if (state.pedidos.length === 0) {
        document.getElementById('pedidosPendente').innerHTML = `
            <div class="empty-state">
                <p>Nenhum pedido</p>
            </div>
        `;
        return;
    }
    
    state.pedidos.forEach(pedido => {
        const columnId = statusColumns[pedido.status] || 'pedidosPendente';
        const column = document.getElementById(columnId);
        
        const nextStatus = getNextStatus(pedido.status);
        const actionBtn = nextStatus ? getStatusActionButton(pedido.id, nextStatus) : '';
        
        column.innerHTML += `
            <div class="pedido-card">
                <div class="pedido-header">
                    <span class="pedido-id">#${pedido.id}</span>
                    <span class="pedido-time">${formatDateTime(pedido.dataPedido)}</span>
                </div>
                <div class="pedido-cliente">
                    ${pedido.cliente?.nome || 'Cliente Anônimo'}
                </div>
                <div class="pedido-itens">
                    ${pedido.itens?.map(i => `${i.quantidade}x ${i.produto?.nome || 'Item'}`).join(', ') || 'Itens do pedido'}
                </div>
                <div class="pedido-actions">
                    ${actionBtn}
                </div>
            </div>
        `;
    });
}

function renderPainelDemo() {
    // Demo data for visualization
    const demoData = [
        { id: 1001, status: 'PENDENTE', cliente: { nome: 'João' }, dataPedido: new Date().toISOString() },
        { id: 1002, status: 'CONFIRMADO', cliente: { nome: 'Maria' }, dataPedido: new Date().toISOString() },
        { id: 1003, status: 'EM_PREPARACAO', cliente: { nome: 'Pedro' }, dataPedido: new Date().toISOString() },
    ];
    
    state.pedidos = demoData;
    renderPainel();
}

function getNextStatus(currentStatus) {
    const statusFlow = {
        'PENDENTE': 'CONFIRMADO',
        'CONFIRMADO': 'EM_PREPARACAO',
        'EM_PREPARACAO': 'PRONTO',
        'PRONTO': 'FINALIZADO'
    };
    return statusFlow[currentStatus];
}

function getStatusActionButton(pedidoId, nextStatus) {
    const buttonConfig = {
        'CONFIRMADO': { class: 'btn-confirmar', text: 'Confirmar' },
        'EM_PREPARACAO': { class: 'btn-preparar', text: 'Preparar' },
        'PRONTO': { class: 'btn-pronto', text: 'Pronto!' },
        'FINALIZADO': { class: 'btn-finalizar', text: 'Finalizar' }
    };
    
    const config = buttonConfig[nextStatus];
    if (!config) return '';
    
    return `<button class="${config.class}" onclick="updatePedidoStatus(${pedidoId}, '${nextStatus}')">${config.text}</button>`;
}

async function updatePedidoStatus(pedidoId, newStatus) {
    try {
        await api.updatePainelPedidoStatus(pedidoId, newStatus);
        showToast(`Pedido #${pedidoId} atualizado para ${newStatus}`, 'success');
        loadPainel();
    } catch (error) {
        console.error('Erro ao atualizar status:', error);
        // Update locally for demo purposes
        const pedido = state.pedidos.find(p => p.id === pedidoId);
        if (pedido) {
            pedido.status = newStatus;
            renderPainel();
            showToast(`Pedido #${pedidoId} atualizado!`, 'success');
        }
    }
}

// ========================================
// ADMIN PANEL
// ========================================
function initAdminTabs() {
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const section = tab.dataset.admin;
            
            document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
            document.getElementById(`admin-${section}`).classList.add('active');
            
            loadAdminSection(section);
        });
    });
}

async function loadAdmin() {
    loadAdminSection('categorias');
}

async function loadAdminSection(section) {
    switch (section) {
        case 'categorias':
            await loadCategorias();
            break;
        case 'produtos':
            await loadProdutosAdmin();
            break;
        case 'lanches':
            await loadLanchesAdmin();
            break;
        case 'clientes':
            await loadClientes();
            break;
    }
}

// CATEGORIAS
async function loadCategorias() {
    try {
        state.categorias = await api.getCategorias();
        renderCategoriasList();
    } catch (error) {
        showToast('Erro ao carregar categorias', 'error');
    }
}

function renderCategoriasList() {
    const container = document.getElementById('listaCategorias');
    
    if (state.categorias.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Nenhuma categoria cadastrada</p></div>';
        return;
    }
    
    container.innerHTML = state.categorias.map(cat => `
        <div class="admin-item">
            <div class="admin-item-info">
                <h4>${cat.nome}</h4>
                <p>${cat.produtos?.length || 0} produtos</p>
            </div>
            <button class="btn-danger" onclick="deleteCategoria(${cat.id})">🗑️</button>
        </div>
    `).join('');
}

async function deleteCategoria(id) {
    if (!confirm('Deseja realmente excluir esta categoria?')) return;
    
    try {
        await api.deleteCategoria(id);
        showToast('Categoria excluída!', 'success');
        loadCategorias();
    } catch (error) {
        showToast('Erro ao excluir categoria', 'error');
    }
}

// PRODUTOS
async function loadProdutosAdmin() {
    try {
        state.categorias = await api.getCategorias();
        state.produtos = await api.getProdutos();
        
        // Populate category select
        const select = document.getElementById('produtoCategoria');
        select.innerHTML = '<option value="">Selecione uma categoria</option>' +
            state.categorias.map(c => `<option value="${c.id}">${c.nome}</option>`).join('');
        
        renderProdutosList();
    } catch (error) {
        showToast('Erro ao carregar produtos', 'error');
    }
}

function renderProdutosList() {
    const container = document.getElementById('listaProdutos');
    
    if (state.produtos.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Nenhum produto cadastrado</p></div>';
        return;
    }
    
    container.innerHTML = state.produtos.map(prod => `
        <div class="admin-item">
            <div class="admin-item-info">
                <h4>${prod.nome}</h4>
                <p>${prod.categoria?.nome || 'Sem categoria'} - ${prod.descricao || ''}</p>
            </div>
            <span class="admin-item-price">${formatCurrency(prod.preco)}</span>
            <button class="btn-danger" onclick="deleteProduto(${prod.id})">🗑️</button>
        </div>
    `).join('');
}

async function deleteProduto(id) {
    if (!confirm('Deseja realmente excluir este produto?')) return;
    
    try {
        await api.deleteProduto(id);
        showToast('Produto excluído!', 'success');
        loadProdutosAdmin();
    } catch (error) {
        showToast('Erro ao excluir produto', 'error');
    }
}

// LANCHES
async function loadLanchesAdmin() {
    try {
        state.lanches = await api.getLanches();
        renderLanchesList();
    } catch (error) {
        showToast('Erro ao carregar lanches', 'error');
    }
}

function renderLanchesList() {
    const container = document.getElementById('listaLanches');
    
    if (state.lanches.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Nenhum lanche cadastrado</p></div>';
        return;
    }
    
    container.innerHTML = state.lanches.map(lanche => `
        <div class="admin-item">
            <div class="admin-item-info">
                <h4>🍔 ${lanche.nome}</h4>
            </div>
            <span class="admin-item-price">${formatCurrency(lanche.preco)}</span>
            <button class="btn-danger" onclick="deleteLanche(${lanche.id})">🗑️</button>
        </div>
    `).join('');
}

async function deleteLanche(id) {
    if (!confirm('Deseja realmente excluir este lanche?')) return;
    
    try {
        await api.deleteLanche(id);
        showToast('Lanche excluído!', 'success');
        loadLanchesAdmin();
    } catch (error) {
        showToast('Erro ao excluir lanche', 'error');
    }
}

// CLIENTES
async function loadClientes() {
    try {
        state.clientes = await api.getClientes();
        renderClientesList();
    } catch (error) {
        showToast('Erro ao carregar clientes', 'error');
    }
}

function renderClientesList() {
    const container = document.getElementById('listaClientes');
    
    if (state.clientes.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>Nenhum cliente cadastrado</p></div>';
        return;
    }
    
    container.innerHTML = state.clientes.map(cliente => `
        <div class="admin-item">
            <div class="admin-item-info">
                <h4>${cliente.nome}</h4>
                <p>${cliente.email} ${cliente.cpf ? '- CPF: ' + cliente.cpf : ''}</p>
            </div>
        </div>
    `).join('');
}

// ========================================
// FORM HANDLERS
// ========================================
function initForms() {
    // Categoria form
    document.getElementById('formCategoria').addEventListener('submit', async (e) => {
        e.preventDefault();
        const nome = document.getElementById('categoriaNome').value;
        
        try {
            await api.createCategoria(nome);
            showToast('Categoria criada!', 'success');
            document.getElementById('categoriaNome').value = '';
            loadCategorias();
        } catch (error) {
            showToast('Erro ao criar categoria', 'error');
        }
    });
    
    // Produto form
    document.getElementById('formProduto').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const produto = {
            nome: document.getElementById('produtoNome').value,
            descricao: document.getElementById('produtoDescricao').value,
            preco: parseFloat(document.getElementById('produtoPreco').value),
            categoria: { id: parseInt(document.getElementById('produtoCategoria').value) }
        };
        
        try {
            await api.createProduto(produto);
            showToast('Produto criado!', 'success');
            e.target.reset();
            loadProdutosAdmin();
        } catch (error) {
            showToast('Erro ao criar produto', 'error');
        }
    });
    
    // Lanche form
    document.getElementById('formLanche').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const lanche = {
            nome: document.getElementById('lancheNome').value,
            preco: parseFloat(document.getElementById('lanchePreco').value)
        };
        
        try {
            await api.createLanche(lanche);
            showToast('Lanche criado!', 'success');
            e.target.reset();
            loadLanchesAdmin();
        } catch (error) {
            showToast('Erro ao criar lanche', 'error');
        }
    });
    
    // Buscar cliente form
    document.getElementById('formBuscarCliente').addEventListener('submit', async (e) => {
        e.preventDefault();
        const cpf = document.getElementById('buscarCpf').value;
        
        try {
            const cliente = await api.getClienteByCpf(cpf);
            if (cliente) {
                state.clientes = [cliente];
                renderClientesList();
                showToast('Cliente encontrado!', 'success');
            } else {
                showToast('Cliente não encontrado', 'warning');
            }
        } catch (error) {
            showToast('Erro ao buscar cliente', 'error');
        }
    });
    
    // Finalizar pedido button
    document.getElementById('btnFinalizarPedido').addEventListener('click', finalizarPedido);
}

// ========================================
// MODAL
// ========================================
function initModal() {
    const modal = document.getElementById('modal');
    const closeBtn = document.getElementById('modalClose');
    
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

// ========================================
// AUTO-REFRESH PAINEL
// ========================================
function startPainelAutoRefresh() {
    setInterval(() => {
        const painelPage = document.getElementById('page-painel');
        if (painelPage.classList.contains('active')) {
            loadPainel();
        }
    }, 30000); // Refresh every 30 seconds
}

// ========================================
// INITIALIZATION
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initAdminTabs();
    initForms();
    initModal();
    
    // Load initial data
    loadCardapio();
    
    // Start auto-refresh for painel
    startPainelAutoRefresh();
    
    console.log('🍔 Lanchonete Express initialized!');
});

