package Array.Class6;

import java.util.HashSet;

public class LongestSubString {
    public static void main(String[] args) {
        String s="abcabcbb";
        System.out.println(lengthOfLongestSubstring(s));
    }


    public static int lengthOfLongestSubstring(String s) {

        HashSet<Character> set= new HashSet<>();
        int left=0;
        int maxLen=0;

        for(int right=0;right<s.length();right++)
        {
            //remove duplicate
            while(set.contains(s.charAt(right)))
            {
                set.remove(s.charAt(left));
                left++;
            }

            set.add(s.charAt(right));

            maxLen=Math.max(maxLen,right-left+1);
        }
        return maxLen;
    }
}
