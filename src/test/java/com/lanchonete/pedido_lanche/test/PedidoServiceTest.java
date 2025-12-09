package com.lanchonete.pedido_lanche.test;

import com.lanchonete.pedido_lanche.test.application.service.PedidoService;
import com.lanchonete.pedido_lanche.test.domain.model.Pedido;
import com.lanchonete.pedido_lanche.test.domain.model.StatusPedido;
import com.lanchonete.pedido_lanche.test.domain.repository.PedidoRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.mockito.Mockito.*;
import static org.junit.jupiter.api.Assertions.*;

class PedidoServiceTest {

    @Mock
    private PedidoRepository pedidoRepository;

    @InjectMocks
    private PedidoService pedidoService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testListarPedidos() {
        Pedido p1 = new Pedido();
        p1.setStatus(StatusPedido.PENDENTE);
        
        Pedido p2 = new Pedido();
        p2.setStatus(StatusPedido.EM_PREPARACAO);

        when(pedidoRepository.findAll()).thenReturn(Arrays.asList(p1, p2));

        List<Pedido> result = pedidoService.listarPedidos();

        assertEquals(2, result.size());
    }

    @Test
    void testAtualizarStatusPedido() {
        Pedido pedido = new Pedido();
        pedido.setStatus(StatusPedido.PENDENTE);
        
        when(pedidoRepository.findById(1L)).thenReturn(Optional.of(pedido));
        when(pedidoRepository.save(any(Pedido.class))).thenAnswer(i -> i.getArgument(0));

        Pedido atualizado = pedidoService.atualizarStatus(1L, StatusPedido.EM_PREPARACAO);

        assertEquals(StatusPedido.EM_PREPARACAO, atualizado.getStatus());
    }

    @Test
    void testAtualizarStatusPedidoNaoExistente() {
        when(pedidoRepository.findById(999L)).thenReturn(Optional.empty());

        Exception exception = assertThrows(RuntimeException.class, () ->
                pedidoService.atualizarStatus(999L, StatusPedido.EM_PREPARACAO));

        assertEquals("Pedido não encontrado", exception.getMessage());
    }
}
