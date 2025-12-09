package com.lanchonete.pedido_lanche.test;

import com.lanchonete.pedido_lanche.test.application.service.PainelService;
import com.lanchonete.pedido_lanche.test.domain.model.Pedido;
import com.lanchonete.pedido_lanche.test.domain.model.StatusPedido;
import com.lanchonete.pedido_lanche.test.domain.repository.PedidoRepository;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.*;

import java.util.Optional;

class PainelServiceTest {

    @Mock
    private PedidoRepository pedidoRepository;

    @InjectMocks
    private PainelService painelService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testAtualizarStatusPedido() {
        Pedido pedido = new Pedido();
        pedido.setStatus(StatusPedido.PENDENTE);

        Mockito.when(pedidoRepository.findById(1L)).thenReturn(Optional.of(pedido));
        Mockito.when(pedidoRepository.save(ArgumentMatchers.any(Pedido.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Pedido atualizado = painelService.atualizarStatusPedido(1L, "EM_PREPARACAO");

        Assertions.assertEquals(StatusPedido.EM_PREPARACAO, atualizado.getStatus());
        Mockito.verify(pedidoRepository, Mockito.times(1)).save(pedido);
    }

    @Test
    void testAtualizarStatusPedidoNaoExistente() {
        Mockito.when(pedidoRepository.findById(999L)).thenReturn(Optional.empty());

        Exception exception = Assertions.assertThrows(RuntimeException.class, () ->
                painelService.atualizarStatusPedido(999L, "EM_PREPARACAO"));

        Assertions.assertEquals("Pedido não encontrado", exception.getMessage());
    }
}
