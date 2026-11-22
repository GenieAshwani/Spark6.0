package String.Class1;

public class ReverWord {
    public static void main(String[] args) {
        String s="abcd edf xyz";
        System.out.println(reverse(s));
    }

    public static String reverse(String s)
    {


        String words[]=s.split(" ");
        for(int i=0;i<words.length;i++)
        {
            words[i]=new StringBuilder(words[i]).reverse().toString();
        }
        return String.join(" ",words);
    }
}
