package com.cfs.CFS_Messenger.dto;

import com.cfs.CFS_Messenger.entity.ChatMessage;

public class Conversation {

    private Person person;
    private ChatMessage lastMessage;

    public Conversation()
    {

    }

    public Conversation(Person person, ChatMessage lastMessage) {
        this.person = person;
        this.lastMessage = lastMessage;
    }

    public Person getPerson() {
        return person;
    }

    public void setPerson(Person person) {
        this.person = person;
    }

    public ChatMessage getLastMessage() {
        return lastMessage;
    }

    public void setLastMessage(ChatMessage lastMessage) {
        this.lastMessage = lastMessage;
    }
}
