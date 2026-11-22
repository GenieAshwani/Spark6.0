package String.class4;

public class MinWinSubString {

    public static void main(String[] args) {

        String s = "ADOBECODEBANC";
        String t = "ABC";

        System.out.println(helper(s,t));

    }

    public static String helper(String s,String t)
    {
        int[] windFreq=new int[256];
        int[] targetFreq=new int[256];

        for(char ch:t.toCharArray())
        {
            targetFreq[ch]++;
        }

        int left=0;
        int minLen=Integer.MAX_VALUE;
        int startIndex=0;

        for(int right=0;right<s.length();right++)
        {
            windFreq[s.charAt(right)]++;

            while (containsAll(windFreq,targetFreq))
            {
                int curLen=right-left+1;
                if(curLen<minLen)
                {
                    minLen=curLen;
                    startIndex=left;
                }
                windFreq[s.charAt(left)]--;
                left++;
            }
        }

        return minLen==Integer.MAX_VALUE ? "" :s.substring(startIndex,startIndex+minLen);

    }

    private static boolean containsAll(int[] windowFreq,int[] targFreq)
    {
        for(int i=0;i<256;i++)
        {
            if(windowFreq[i]<targFreq[i])
            {
                return false;
            }
        }
        return true;
    }
}
