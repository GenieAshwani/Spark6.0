package com.cfs.GeniAi.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;


@Component
public class GeneniAiController extends TextWebSocketHandler {

    @Value("${gemini.api.key}")
    private String apiKey;
    private final String GEMINI_URL="https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent ?key=";

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {

        String userInput = message.getPayload().trim().toLowerCase();
        System.out.println("Original User Input: "+userInput);
        String response = callGemeniForAnswer(userInput);
        session.sendMessage(new TextMessage(response));

    }


    private String callGemeniForAnswer(String userInput)
    {
        try {
            RestTemplate restTemplate = new RestTemplate();

            String jsonPayload = "{\"contents\": [{\"parts\":[{\"text\":\"" + userInput + "\"}]}]}";
            System.out.println(jsonPayload);

            HttpHeaders headers=new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<String> entity=new HttpEntity<>(jsonPayload,headers);

            String url=GEMINI_URL + apiKey;

            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
            return response.getBody();
        }
        catch (Exception e)
        {
            System.out.println(e.getMessage());
            return "API call failed";
        }
    }
}
