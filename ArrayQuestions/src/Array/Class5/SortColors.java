package Array.Class5;

import java.util.Arrays;

public class SortColors {

    public static void main(String[] args) {
        int arr[]={2,0,2,1,1,0};
        helper(arr);
        System.out.println(Arrays.toString(arr));
    }

    public static void helper(int arr[])
    {
        int l=0,k=0;
        int h=arr.length-1;

        while(k<=h)
        {
            if(arr[k]==0)
            {
                int t=arr[l];
                arr[l]=arr[k];
                arr[k]=t;
                l++;
                k++;
            }
            else if(arr[k]==2)
            {
                int t=arr[k];
                arr[k]=arr[h];
                arr[h]=t;
                k++;
            }
            else {
                k++;
            }
        }
    }

}
