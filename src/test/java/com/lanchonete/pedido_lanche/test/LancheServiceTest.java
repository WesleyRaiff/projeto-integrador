package com.lanchonete.pedido_lanche.test;

import com.lanchonete.pedido_lanche.test.application.service.LancheService;
import com.lanchonete.pedido_lanche.test.domain.model.Lanche;
import com.lanchonete.pedido_lanche.test.domain.repository.LancheRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.*;

public class LancheServiceTest {

    @Mock
    private LancheRepository lancheRepository;

    @InjectMocks
    private LancheService lancheService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testListarTodos() {
        Lanche l1 = new Lanche("X-Burger", 12.0);
        Lanche l2 = new Lanche("X-Salada", 14.0);
        when(lancheRepository.findAll()).thenReturn(Arrays.asList(l1, l2));

        List<Lanche> lanches = lancheService.listarTodos();

        assertEquals(2, lanches.size());
        verify(lancheRepository, times(1)).findAll();
    }

    @Test
    void testSalvar() {
        Lanche l = new Lanche("X-Egg", 15.0);
        Lanche saved = new Lanche("X-Egg", 15.0);
        when(lancheRepository.save(l)).thenReturn(saved);

        Lanche result = lancheService.salvar(l);

        assertEquals("X-Egg", result.getNome());
        verify(lancheRepository, times(1)).save(l);
    }
}
