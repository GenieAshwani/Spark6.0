package com.cfs.GeniAi.config;

import com.cfs.GeniAi.controller.GeneniAiController;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;

@Configuration
@EnableWebSocket
public class WebSocketConfig implements WebSocketConfigurer {

    private final GeneniAiController geneniAiController;

    public WebSocketConfig(GeneniAiController geneniAiController) {
        this.geneniAiController = geneniAiController;
    }


    @Override
    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
            registry.addHandler(geneniAiController,"/chat").setAllowedOrigins("*");
    }
}
