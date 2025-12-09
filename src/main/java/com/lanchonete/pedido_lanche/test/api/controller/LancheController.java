package com.lanchonete.pedido_lanche.test.api.controller;

import com.lanchonete.pedido_lanche.test.application.service.LancheService;
import com.lanchonete.pedido_lanche.test.domain.model.Lanche;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/lanches")
public class LancheController {

    private final LancheService service;

    public LancheController(LancheService service) {
        this.service = service;
    }

    @GetMapping
    public List<Lanche> listarTodos() {
        return service.listarTodos();
    }

    @PostMapping
    public Lanche salvar(@RequestBody Lanche lanche) {
        return service.salvar(lanche);
    }

    @DeleteMapping("/{id}")
    public void deletar(@PathVariable Long id) {
        service.deletar(id);
    }
}