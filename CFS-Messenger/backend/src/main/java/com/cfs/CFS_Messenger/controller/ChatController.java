package com.cfs.CFS_Messenger.controller;


import com.cfs.CFS_Messenger.dto.Conversation;
import com.cfs.CFS_Messenger.dto.OutGoing;
import com.cfs.CFS_Messenger.dto.Person;
import com.cfs.CFS_Messenger.dto.Registration;
import com.cfs.CFS_Messenger.entity.ChatMessage;
import com.cfs.CFS_Messenger.service.ChatService;
import org.springframework.http.HttpStatus;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class ChatController {

    private final ChatService chatService;


    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @GetMapping("/csrf")
    public Map<String ,String> csrf(CsrfToken token)
    {
        return Map.of("token",token.getToken(),"headerName",token.getHeaderName());
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public Person register(@RequestBody Registration data)
    {
        return chatService.register(data);
    }

    @GetMapping("/me")
    public Person csrf(Principal principal)
    {
        return chatService.getPerson(principal.getName());
    }

    @GetMapping("/users")
    public List<Person> search(@RequestParam String q,Principal principal)
    {
        return chatService.search(q,principal.getName());
    }


    @GetMapping("/conversations")
    public List<Conversation> conversations(Principal principal)
    {
        return chatService.conversations(principal.getName());
    }

    @GetMapping("/message/{peer}")
    public List<ChatMessage> history(@PathVariable String peer,@RequestParam long before,Principal principal)
    {
        return chatService.history(principal.getName(),peer,before);
    }

    @PostMapping("/messages")
    public ChatMessage send(@RequestBody OutGoing data,Principal principal)
    {
        return chatService.send(data,principal.getName());
    }


}
