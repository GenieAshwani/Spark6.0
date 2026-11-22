package String.Class3;

public class IsSubSeq {
    public static void main(String[] args) {
        String s="abc";
        String t="ahbgdc";

        System.out.println(helperOp(s,t));
    }

    public static boolean helper(String s,String t)
    {
        int prevIndex=-1;

        for(int i=0;i<s.length();i++)
        {
            boolean found=false;

            for(int j=0;j<t.length();j++)
            {
                if(s.charAt(i)==s.charAt(j) && j>prevIndex)
                {
                    prevIndex=j;
                    found=true;
                    break;
                }
            }

            if(!found)
            {
                return false;

            }
        }

        return true;

    }

    public static boolean helperOp(String s,String t)
    {
        int i=0;
        int j=0;

        while (i<s.length() && j<t.length())
        {
            if(s.charAt(i)==s.charAt(j))
            {
                i++;
            }
            j++;
        }

        return i==s.length();
    }
}
