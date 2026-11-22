package Array.class3;

import java.util.Arrays;

public class DuplicateZeros {
    public static void main(String[] args) {

        int arr[]={1,0,2,3,0,4,5,0};
        duplicate(arr);
        System.out.println(Arrays.toString(arr));
    }

    public static void diplicate(int arr[])
    {
        for(int i=0;i<arr.length;i++)
        {
            if(arr[i]==0)
            {
                for(int j=arr.length-1;j>i;j--)
                    arr[j]=arr[j-1];

                i++;

            }
        }
    }

    public static void duplicate(int arr[])
    {
       int zeros=0;
       for(int x:arr) if(x==0) zeros++;
       int w=arr.length+zeros-1;

       for(int i=arr.length-1;i>0;i--)
       {
           int x=arr[i];
           if(w<arr.length) arr[w]=x;
           w--;
           if(x==0)
           {
               if(w< arr.length) arr[w]=0;
               w--;
           }
       }
    }

}
