package Array.Class6;

import java.util.Arrays;

public class DefuseBomb {

    public static void main(String[] args) {
        int arr[]={5,7,1,4};
        int k=3;
        int[] decrypt = encyptOptimized(arr, k);
        System.out.println(Arrays.toString(decrypt));

    }


    public static int[] decrypt(int[] code, int k) {
        int arr[]=new int[code.length];

        if(k>0)
        {
            for(int i=0;i<code.length;i++)
            {
                int sum=0;
                for(int j=i+1;j<i+k+1;j++)
                {
                    sum+=code[j% code.length];
                }
                arr[i]=sum;
            }
        }
        else if(k<0)
        {
            for(int i=0;i<code.length;i++)
            {
                int sum=0;
                for(int j=i-1;j>=i+k;j--)
                {
                    sum+=code[(j+code.length)% code.length];
                }
                arr[i]=sum;
            }
        }
        else {
            return arr;
        }
        return arr;
    }


    public static int[] encyptOptimized(int code[],int k)
    {
        int n= code.length;;
        int[] res=new int[n];

        if(k==0) return res;

        int sum=0;
        if(k>0)
        {
            for(int i=1;i<=k;i++)
            {
                sum+=code[i%n];
            }

            res[0]=sum;
            //remaning
            for(int i=1;i<n;i++)
            {
                sum-=code[i%n];
                sum+=code[(i+k)%n];
                res[i]=sum;
            }
        }
        return res;
    }
}
