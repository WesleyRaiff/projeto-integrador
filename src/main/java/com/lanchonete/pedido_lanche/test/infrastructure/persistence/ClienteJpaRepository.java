package com.lanchonete.pedido_lanche.test.infrastructure.persistence;

import com.lanchonete.pedido_lanche.test.domain.model.Cliente;
import com.lanchonete.pedido_lanche.test.domain.repository.ClienteRepository;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ClienteJpaRepository
        extends JpaRepository<Cliente, Long>, ClienteRepository {

    Optional<Cliente> findByCpf(String cpf);

    Optional<Cliente> findByEmail(String email);

}
