package com.sanskar.sql_assistant.controller;

import com.sanskar.sql_assistant.dto.PromptRequest;
import com.sanskar.sql_assistant.dto.SqlResponse;
import com.sanskar.sql_assistant.service.SqlGeneratorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/sql")
public class SqlAssistantController {

    private final SqlGeneratorService sqlGeneratorService;

    @Autowired
    public SqlAssistantController(SqlGeneratorService sqlGeneratorService) {
        this.sqlGeneratorService = sqlGeneratorService;
    }

    @PostMapping("/generate")
    public SqlResponse generateSql(
            @RequestBody PromptRequest request) {

        String sql = sqlGeneratorService.generateSql(
                        request.getPrompt());

        return new SqlResponse(sql);
    }

    @PostMapping("/explain")
    public SqlResponse explainSql(
            @RequestBody PromptRequest request) {

        String explanation =
                sqlGeneratorService.explainSql(
                        request.getPrompt());

        return new SqlResponse(explanation);
    }
}