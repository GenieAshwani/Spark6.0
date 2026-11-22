package com.cfs.CFS_Messenger.dto;

public class OutGoing {

    private String recipient;
    private String body;

    public OutGoing()
    {


    }

    public String getRecipient() {
        return recipient;
    }

    public void setRecipient(String recipient) {
        this.recipient = recipient;
    }

    public String getBody() {
        return body;
    }

    public void setBody(String body) {
        this.body = body;
    }
}
