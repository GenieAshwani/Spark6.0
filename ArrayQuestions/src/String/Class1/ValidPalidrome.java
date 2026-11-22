package String.Class1;

public class ValidPalidrome {

    public static void main(String[] args) {
        String s = "A man, a plan, a canal: Panama";
        System.out.println(isPalin(s));

    }

    public static boolean isPalin(String s)
    {
        int left=0,right=s.length()-1;
        while(left<=right)
        {
            if(!Character.isLetterOrDigit(s.charAt(left)))
            {
               left++;
               continue;
            }

            if(!Character.isLetterOrDigit(s.charAt(right)))
            {
                right--;
                continue;
            }
            if(Character.toLowerCase(s.charAt(left))!=Character.toLowerCase(s.charAt(right)))
            {
                return false;
            }
            left++;
            right--;

        }
        return true;
    }

}
