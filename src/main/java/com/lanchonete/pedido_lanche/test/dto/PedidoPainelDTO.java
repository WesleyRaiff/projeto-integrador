package com.lanchonete.pedido_lanche.test.dto;

import com.lanchonete.pedido_lanche.test.domain.model.StatusPedido;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class PedidoPainelDTO {
    private Long id;
    private String clienteNome;
    private StatusPedido status;
    private String itensResumo;
}
