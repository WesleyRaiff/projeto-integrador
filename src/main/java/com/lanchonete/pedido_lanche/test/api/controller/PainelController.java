package com.lanchonete.pedido_lanche.test.api.controller;

import com.lanchonete.pedido_lanche.test.domain.model.Pedido;
import com.lanchonete.pedido_lanche.test.application.service.PainelService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/painel")
public class PainelController {

    private final PainelService painelService;

    public PainelController(PainelService painelService) {
        this.painelService = painelService;
    }

    // Listar todos os pedidos
    @GetMapping("/pedidos")
    public List<Pedido> listarPedidos() {
        return painelService.listarPedidos();
    }

    // Consultar status de um pedido
    @GetMapping("/pedido/{id}")
    public Pedido consultarPedido(@PathVariable Long id) {
        return painelService.consultarPedido(id);
    }

    // Atualizar status de um pedido
    @PutMapping("/pedido/{id}")
    public Pedido atualizarStatus(@PathVariable Long id, @RequestParam String status) {
        return painelService.atualizarStatusPedido(id, status);
    }
}
