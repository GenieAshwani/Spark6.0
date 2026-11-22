package String.Class3;

public class CountPalindromSubString {
    public static void main(String[] args) {


        String s="aba";
        System.out.println(CountPalindrom(s));
    }

    public static int CountPalindrom(String s)
    {
        int count=0;
        for(int i=0;i<s.length();i++)
        {
            //odd-lenght
            count+=helper(s,i,i);

            //even
            count+=helper(s,i,i+1);


        }
        return count;
    }

    public static int helper(String s,int left,int right)
    {
        int count=0;
        while(left>=0 && right<s.length() && s.charAt(left)==s.charAt(right))
        {
            count++;
            left--;
            right++;
        }
        return count;
    }
}
