package com.lanchonete.pedido_lanche.test.domain.repository;


import com.lanchonete.pedido_lanche.test.domain.model.ItemPedido;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ItemPedidoRepository extends JpaRepository<ItemPedido, Long> {
}
