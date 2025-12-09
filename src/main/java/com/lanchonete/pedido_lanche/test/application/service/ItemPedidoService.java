package com.lanchonete.pedido_lanche.test.application.service;

import com.lanchonete.pedido_lanche.test.domain.model.ItemPedido;
import com.lanchonete.pedido_lanche.test.domain.repository.ItemPedidoRepository;
import org.springframework.stereotype.Service;

@Service
public class ItemPedidoService {

    private final ItemPedidoRepository itemPedidoRepository;

    public ItemPedidoService(ItemPedidoRepository itemPedidoRepository) {
        this.itemPedidoRepository = itemPedidoRepository;
    }

    public ItemPedido salvar(ItemPedido item) {
        return itemPedidoRepository.save(item);
    }
}