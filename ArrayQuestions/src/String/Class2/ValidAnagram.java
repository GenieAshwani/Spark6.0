package String.Class2;

public class ValidAnagram {

    public static void main(String[] args) {
        String s="bat" , t="tab";

        System.out.println(helper(s,t));
    }

    public static boolean helper(String s,String t)
    {
        if(s.length()!=t.length()) return false;

        int[] freq=new int[26];

        for(int i=0;i<s.length();i++)
        {
            freq[s.charAt(i)-'a']++;
            freq[t.charAt(i)-'a']--;
        }

        for (int c:freq)
        {
            if(c!=0) return  false;
        }
        return true;
    }
}
