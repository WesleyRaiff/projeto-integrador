package com.lanchonete.pedido_lanche.test.domain.repository;

import com.lanchonete.pedido_lanche.test.domain.model.Pagamento;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PagamentoRepository extends JpaRepository<Pagamento, Long> {
}
