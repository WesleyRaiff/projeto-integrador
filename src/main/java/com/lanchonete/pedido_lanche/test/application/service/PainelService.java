package com.lanchonete.pedido_lanche.test.application.service;

import com.lanchonete.pedido_lanche.test.domain.model.Pedido;
import com.lanchonete.pedido_lanche.test.domain.model.StatusPedido;
import com.lanchonete.pedido_lanche.test.domain.repository.PedidoRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PainelService {

    private final PedidoRepository pedidoRepository;

    public PainelService(PedidoRepository pedidoRepository) {
        this.pedidoRepository = pedidoRepository;
    }

    // Atualiza status do pedido
    public Pedido atualizarStatusPedido(Long pedidoId, String status) {
        Optional<Pedido> pedidoOpt = pedidoRepository.findById(pedidoId);

        if (pedidoOpt.isEmpty()) {
            throw new RuntimeException("Pedido não encontrado");
        }

        Pedido pedido = pedidoOpt.get();
        pedido.setStatus(StatusPedido.valueOf(status));
        pedidoRepository.save(pedido);
        return pedido;
    }

    // Lista todos os pedidos
    public List<Pedido> listarPedidos() {
        return pedidoRepository.findAll();
    }

    // Consulta status específico
    public Pedido consultarPedido(Long pedidoId) {
        return pedidoRepository.findById(pedidoId)
                .orElseThrow(() -> new RuntimeException("Pedido não encontrado"));
    }
}
