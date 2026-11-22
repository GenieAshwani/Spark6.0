package String.class4;

public class LongestPrefix {
    public static void main(String[] args) {

        String s[]={"flower","flow","flight"};
        System.out.println(helper(s));
    }


    public static String helper(String[] str)
    {
        if(str.length==0) return  "";

        for(int i=0;i<str[0].length();i++)
        {
            for(int j=1;j<str.length;j++)
            {
                if(str[0].charAt(i)!=str[j].charAt(i) || i==str[j].length())
                {
                    return str[0].substring(0,i);
                }
            }
        }
        return str[0];
    }
}
