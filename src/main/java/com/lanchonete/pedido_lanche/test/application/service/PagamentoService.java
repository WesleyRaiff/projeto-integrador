package com.lanchonete.pedido_lanche.test.application.service;

import com.lanchonete.pedido_lanche.test.domain.model.Pagamento;
import com.lanchonete.pedido_lanche.test.domain.model.StatusPagamento;
import com.lanchonete.pedido_lanche.test.domain.model.StatusPedido;
import com.lanchonete.pedido_lanche.test.domain.repository.PagamentoRepository;
import com.lanchonete.pedido_lanche.test.domain.repository.PedidoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PagamentoService {

    private final PagamentoRepository pagamentoRepository;
    private final PedidoRepository pedidoRepository;

    public PagamentoService(PagamentoRepository pagamentoRepository, PedidoRepository pedidoRepository) {
        this.pagamentoRepository = pagamentoRepository;
        this.pedidoRepository = pedidoRepository;
    }

    @Transactional
    public Pagamento processarPagamento(Pagamento pagamento) {
        pagamento.setStatus(StatusPagamento.APROVADO); // simulação
        pagamentoRepository.save(pagamento);

        // Atualiza status do pedido se pagamento aprovado
        if (pagamento.getStatus() == StatusPagamento.APROVADO) {
            var pedido = pedidoRepository.findById(pagamento.getPedido().getId())
                    .orElseThrow();
            pedido.setStatus(StatusPedido.CONFIRMADO);
            pedidoRepository.save(pedido);
        }

        return pagamento;
    }
}