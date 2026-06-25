package com.sanskar.sql_assistant.service;
import com.sanskar.sql_assistant.dto.groq.*;
import java.util.List;
import com.sanskar.sql_assistant.config.AiProperties;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

@Service
public class AiService {

    private final RestTemplate restTemplate;
    private final AiProperties aiProperties;

    public AiService(RestTemplate restTemplate,
                     AiProperties aiProperties) {
        this.restTemplate = restTemplate;
        this.aiProperties = aiProperties;
    }

    public String askAI(String prompt) {

        try {

            String url = "https://api.groq.com/openai/v1/chat/completions";

            Message message = new Message("user", prompt);
            GroqRequest request = new GroqRequest(aiProperties.getGroqModel(), List.of(message));
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            headers.setBearerAuth(aiProperties.getGroqApiKey());

            HttpEntity<GroqRequest> entity = new HttpEntity<>(request, headers);

            GroqResponse response = restTemplate.postForObject(
                            url,
                            entity,
                            GroqResponse.class
                    );

            if (response == null || response.getChoices() == null || response.getChoices().isEmpty()) {

                return "No response from Groq";
            }

            String sql = response.getChoices()
                    .get(0)
                    .getMessage()
                    .getContent();

            sql = sql.replace("```sql", "")
                    .replace("```", "")
                    .trim();

            return sql;

        } catch (HttpClientErrorException e) {

            System.out.println(e.getResponseBodyAsString());

            return "Groq Error: "
                    + e.getStatusCode();

        }
    }



}