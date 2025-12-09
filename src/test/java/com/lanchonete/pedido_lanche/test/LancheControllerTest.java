package com.lanchonete.pedido_lanche.test;

import com.lanchonete.pedido_lanche.test.api.controller.LancheController;
import com.lanchonete.pedido_lanche.test.application.service.LancheService;
import com.lanchonete.pedido_lanche.test.domain.model.Lanche;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

import java.util.Arrays;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;

@WebMvcTest(LancheController.class)
public class LancheControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private LancheService lancheService;

    @Test
    void testGetAllLanches() throws Exception {
        Lanche l1 = new Lanche("X-Burger", 12.0);
        Lanche l2 = new Lanche("X-Salada", 14.0);

        Mockito.when(lancheService.listarTodos()).thenReturn(Arrays.asList(l1, l2));

        mockMvc.perform(MockMvcRequestBuilders.get("/lanches")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.length()").value(2))
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].nome").value("X-Burger"))
                .andExpect(MockMvcResultMatchers.jsonPath("$[1].nome").value("X-Salada"));
    }
}
