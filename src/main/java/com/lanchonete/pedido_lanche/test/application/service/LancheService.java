package com.lanchonete.pedido_lanche.test.application.service;

import com.lanchonete.pedido_lanche.test.domain.model.Lanche;
import com.lanchonete.pedido_lanche.test.domain.repository.LancheRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LancheService {

    private final LancheRepository repository;

    public LancheService(LancheRepository repository) {
        this.repository = repository;
    }

    public List<Lanche> listarTodos() {
        return repository.findAll();
    }

    public Lanche salvar(Lanche lanche) {
        return repository.save(lanche);
    }

    public void deletar(Long id) {
        repository.deleteById(id);
    }
}
