package com.sanskar.sql_assistant.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class AiProperties {

    @Value("${ai.provider}")
    private String provider;

    @Value("${groq.model}")
    private String groqModel;

    public String getGroqModel() {
        return groqModel;
    }

    @Value("${groq.api.key}")
    private String groqApiKey;

    public String getProvider() {
        return provider;
    }

    public String getGroqApiKey() {
        return groqApiKey;
    }
}