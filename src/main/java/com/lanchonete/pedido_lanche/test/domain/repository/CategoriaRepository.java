package com.lanchonete.pedido_lanche.test.domain.repository;

import com.lanchonete.pedido_lanche.test.domain.model.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
}
