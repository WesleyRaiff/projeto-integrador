package com.lanchonete.pedido_lanche.test.api.controller;

import com.lanchonete.pedido_lanche.test.domain.model.Pedido;
import com.lanchonete.pedido_lanche.test.domain.model.StatusPedido;
import com.lanchonete.pedido_lanche.test.application.service.PedidoService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/pedidos")
public class PedidoController {

    private final PedidoService pedidoService;

    public PedidoController(PedidoService pedidoService) {
        this.pedidoService = pedidoService;
    }

    @GetMapping
    public List<Pedido> listarPedidos() {
        return pedidoService.listarPedidos();
    }

    @PatchMapping("/{id}/status")
    public Pedido atualizarStatus(@PathVariable Long id, @RequestParam StatusPedido status) {
        return pedidoService.atualizarStatus(id, status);
    }
}