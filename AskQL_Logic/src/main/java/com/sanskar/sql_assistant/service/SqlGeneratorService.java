package com.sanskar.sql_assistant.service;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class SqlGeneratorService {

    private final AiService aiService;

    @Autowired
    public SqlGeneratorService(AiService aiService) {
        this.aiService = aiService;
    }

    public String generateSql(String userPrompt) {

        String prompt =
                """
                You are a SQL generator.
            
                Return ONLY the SQL query.
            
                Do not explain.
                Do not use markdown.
                Do not wrap in ```sql.
                Return only executable MySQL SQL.
            
                User Request:
                """ + userPrompt;

        return aiService.askAI(prompt);
    }
    public String explainSql(String sql) {

        String prompt =
                """
                Explain this SQL query in simple English.
    
                SQL:
                """
                        + sql;

        return aiService.askAI(prompt);
    }
}