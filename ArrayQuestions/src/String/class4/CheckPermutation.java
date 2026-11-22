package String.class4;

import java.util.Arrays;

public class CheckPermutation {
    public static void main(String[] args) {
        String s="ab";
        String t="eidbaooo";
        System.out.println(helper(s,t));
    }

    public static boolean helper(String s1,String s2)
    {
        int m=s1.length();
        int n=s2.length();

        if(m>n) return false;

        char[] target=s1.toCharArray();
        Arrays.sort(target);

        for(int i=0;i<=n-m;i++)
        {
            char[] win=s2.substring(i,i+m).toCharArray();
            Arrays.sort(win);
            if(Arrays.equals(target,win))
            {
                return true;
            }
        }
        return false;
    }
}
