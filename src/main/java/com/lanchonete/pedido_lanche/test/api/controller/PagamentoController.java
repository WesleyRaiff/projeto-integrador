package com.lanchonete.pedido_lanche.test.api.controller;

import com.lanchonete.pedido_lanche.test.domain.model.Pagamento;
import com.lanchonete.pedido_lanche.test.application.service.PagamentoService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/pagamentos")
public class PagamentoController {

    private final PagamentoService pagamentoService;

    public PagamentoController(PagamentoService pagamentoService) {
        this.pagamentoService = pagamentoService;
    }

    @PostMapping
    public Pagamento realizarPagamento(@RequestBody Pagamento pagamento) {
        return pagamentoService.processarPagamento(pagamento);
    }
}