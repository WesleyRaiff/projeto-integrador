package com.lanchonete.pedido_lanche.test.domain.repository;

import com.lanchonete.pedido_lanche.test.domain.model.Cliente;

import java.util.Optional;
import java.util.List;

public interface ClienteRepository {

    Cliente save(Cliente cliente);

    Optional<Cliente> findById(Long id);

    Optional<Cliente> findByCpf(String cpf);

    Optional<Cliente> findByEmail(String email);

    List<Cliente> findAll();
}
