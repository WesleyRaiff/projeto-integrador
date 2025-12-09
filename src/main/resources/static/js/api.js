/**
 * API Service - Lanchonete Express
 * Handles all communication with the backend
 */

const API_BASE = '';

const api = {
    // ========================================
    // CATEGORIAS
    // ========================================
    async getCategorias() {
        const response = await fetch(`${API_BASE}/categorias`);
        if (!response.ok) throw new Error('Erro ao buscar categorias');
        return response.json();
    },

    async createCategoria(nome) {
        const response = await fetch(`${API_BASE}/categorias`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome })
        });
        if (!response.ok) throw new Error('Erro ao criar categoria');
        return response.json();
    },

    async deleteCategoria(id) {
        const response = await fetch(`${API_BASE}/categorias/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Erro ao deletar categoria');
    },

    // ========================================
    // PRODUTOS
    // ========================================
    async getProdutos() {
        const response = await fetch(`${API_BASE}/produtos`);
        if (!response.ok) throw new Error('Erro ao buscar produtos');
        return response.json();
    },

    async getProdutosByCategoria(categoriaId) {
        const response = await fetch(`${API_BASE}/produtos/categoria/${categoriaId}`);
        if (!response.ok) throw new Error('Erro ao buscar produtos');
        return response.json();
    },

    async createProduto(produto) {
        const response = await fetch(`${API_BASE}/produtos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(produto)
        });
        if (!response.ok) throw new Error('Erro ao criar produto');
        return response.json();
    },

    async deleteProduto(id) {
        const response = await fetch(`${API_BASE}/produtos/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Erro ao deletar produto');
    },

    // ========================================
    // LANCHES
    // ========================================
    async getLanches() {
        const response = await fetch(`${API_BASE}/lanches`);
        if (!response.ok) throw new Error('Erro ao buscar lanches');
        return response.json();
    },

    async createLanche(lanche) {
        const response = await fetch(`${API_BASE}/lanches`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(lanche)
        });
        if (!response.ok) throw new Error('Erro ao criar lanche');
        return response.json();
    },

    async deleteLanche(id) {
        const response = await fetch(`${API_BASE}/lanches/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Erro ao deletar lanche');
    },

    // ========================================
    // CLIENTES
    // ========================================
    async getClientes() {
        const response = await fetch(`${API_BASE}/clientes`);
        if (!response.ok) throw new Error('Erro ao buscar clientes');
        return response.json();
    },

    async createCliente(cliente) {
        const response = await fetch(`${API_BASE}/clientes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cliente)
        });
        if (!response.ok) throw new Error('Erro ao criar cliente');
        return response.json();
    },

    async getClienteByCpf(cpf) {
        const response = await fetch(`${API_BASE}/clientes/cpf/${cpf}`);
        if (response.status === 404) return null;
        if (!response.ok) throw new Error('Erro ao buscar cliente');
        return response.json();
    },

    // ========================================
    // PEDIDOS
    // ========================================
    async getPedidos() {
        const response = await fetch(`${API_BASE}/pedidos`);
        if (!response.ok) throw new Error('Erro ao buscar pedidos');
        return response.json();
    },

    async updatePedidoStatus(pedidoId, status) {
        const response = await fetch(`${API_BASE}/pedidos/${pedidoId}/status?status=${status}`, {
            method: 'PATCH'
        });
        if (!response.ok) throw new Error('Erro ao atualizar status');
        return response.json();
    },

    // ========================================
    // PAINEL
    // ========================================
    async getPainelPedidos() {
        const response = await fetch(`${API_BASE}/painel/pedidos`);
        if (!response.ok) throw new Error('Erro ao buscar pedidos do painel');
        return response.json();
    },

    async updatePainelPedidoStatus(pedidoId, status) {
        const response = await fetch(`${API_BASE}/painel/pedido/${pedidoId}?status=${status}`, {
            method: 'PUT'
        });
        if (!response.ok) throw new Error('Erro ao atualizar status');
        return response.json();
    },

    // ========================================
    // PAGAMENTOS
    // ========================================
    async realizarPagamento(pagamento) {
        const response = await fetch(`${API_BASE}/pagamentos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pagamento)
        });
        if (!response.ok) throw new Error('Erro ao realizar pagamento');
        return response.json();
    }
};

