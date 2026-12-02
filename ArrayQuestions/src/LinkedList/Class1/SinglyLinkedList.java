package LinkedList.Class1;

public class SinglyLinkedList {

    static class Node
    {
        int data;
        Node next;

        Node(int data)
        {
            this.data=data;
            this.next=null;
        }
    }

    private Node head;
    private int size;


    //insert at beginning
    public void insertAtBeginning(int data)
    {
        Node newNode=new Node(data);
        newNode.next=head;
        head=newNode;
        size++;
    }

    public void display()
    {
        Node temp=head;

        while(temp!=null)
        {
            System.out.print(temp.data + " -> ");
            temp=temp.next;
        }
        System.out.println("null");
    }


    public void insertAtEnd(int data)
    {
        Node newNode=new Node(data);

        if(head==null)
        {
            head=newNode;
        }
        else {
            Node temp=head;

            while(temp.next!=null)
            {
                temp=temp.next;
            }
            temp.next=newNode;
        }
        size++;
    }

    public void deleteAtBeg()
    {
        if(head==null) return;
        head=head.next;
        size--;
    }

    public void deleteAtEnd()
    {
        if(head==null) return;

        if(head.next==null)
        {
            head=null;
            size--;
            return;
        }
        Node temp=head;
        while (temp.next.next!=null)
        {
            temp=temp.next;
        }
        temp.next=null;
        size--;
    }

    public void deleteByValue(int value)
    {
        if(head==null) return;

        if(head.data==value)
        {
            deleteAtBeg();
            return;
        }

        Node temp=head;

        while (temp.next != null && temp.next.data != value)
        {
            temp=temp.next;
        }
        if (temp.next == null) return;

        temp.next = temp.next.next;
        size--;

    }

    public static void main(String[] args) {
        SinglyLinkedList list=new SinglyLinkedList();
        list.insertAtBeginning(10);
        list.insertAtBeginning(20);
        list.insertAtBeginning(30);

        list.display();
    }

}
