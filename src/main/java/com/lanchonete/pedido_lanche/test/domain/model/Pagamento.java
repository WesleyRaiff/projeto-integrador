package com.lanchonete.pedido_lanche.test.domain.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Data
public class Pagamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private TipoPagamento tipo;

    @Enumerated(EnumType.STRING)
    private StatusPagamento status = StatusPagamento.PENDENTE;

    private LocalDateTime dataPagamento = LocalDateTime.now();

    @OneToOne
    @JoinColumn(name = "pedido_id")
    private Pedido pedido;
}
