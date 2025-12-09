package com.lanchonete.pedido_lanche.test.domain.repository;

import com.lanchonete.pedido_lanche.test.domain.model.Lanche;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LancheRepository extends JpaRepository<Lanche, Long> {
}
