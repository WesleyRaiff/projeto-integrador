package com.lanchonete.pedido_lanche.test.domain.repository;

import com.lanchonete.pedido_lanche.test.domain.model.Produto;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    List<Produto> findByCategoriaId(Long categoriaId);
}
