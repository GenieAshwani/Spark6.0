package Array.class3;

import java.util.HashSet;
import java.util.Set;

public class ContainsDuplicate {
    public static void main(String[] args) {
        int arr[]={1,2,3,1};

        boolean res = containsBrute(arr);
        System.out.println("result : "+res);
        System.out.println("------------------------");
        System.out.println(containsOptimized(arr));

    }

    public static boolean containsBrute(int arr[])
    {
        for(int i=0;i<arr.length;i++)
        {
            for(int j=i+1;j<arr.length;j++)
            {
                if(arr[i]==arr[j]) return true;
            }
        }
        return  false;
    }

    public static boolean containsOptimized(int arr[])
    {
        Set<Integer> seen=new HashSet<>();
        for(int x:arr)
        {
            if(!seen.add(x)) return true;
        }
        return  false;
    }

}
