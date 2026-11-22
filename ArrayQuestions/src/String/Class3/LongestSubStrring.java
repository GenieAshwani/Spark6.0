package String.Class3;

import java.util.HashSet;

public class LongestSubStrring {

    public static void main(String[] args) {
        String s="abcd";
        System.out.println(helperOp(s));
    }

    public static int helper(String s)
    {
        HashSet<Character> set= new HashSet<>();
        int maxLen=0;

        for(int i=0;i<s.length();i++)
        {
            set.add(s.charAt(i));
            for(int j=i+1;j<s.length();j++)
            {
                if(set.contains(s.charAt(j)))
                {
                    maxLen=Math.max(maxLen,j-i);
                    break;
                }
                else {
                    set.add(s.charAt(j));
                }

            }
            maxLen=Math.max(maxLen, set.size());
            set.clear();
        }

        return maxLen;
    }


    public static int helperOp(String s)
    {
        HashSet<Character> set= new HashSet<>();
        int left=0;
        int maxLen=0;

        for(int right=0;right<s.length();right++)
        {
            char cc=s.charAt(right);
            //duplication //window shrink
            while (set.contains(cc))
            {
                set.remove(cc);
                left++;
            }

            set.add(cc);
            maxLen=Math.max(maxLen,right-left+1);
        }
        return maxLen;
    }
}
