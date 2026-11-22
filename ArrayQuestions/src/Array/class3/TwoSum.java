package Array.class3;

import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

public class TwoSum {
    public static void main(String[] args) {
        int arr[]={2,7,11,15};
        int t=9;

        int[] ints = find(arr, t);
        System.out.println(Arrays.toString(ints));
    }

    public static int[] find(int arr[],int t)
    {
        Map<Integer,Integer> map= new HashMap<>();
        for(int i=0;i<arr.length;i++)
        {
            int diff=t-arr[i];
            if(map.containsKey(diff))
            {
                return new int []{map.get(diff),i};
            }
            map.put(arr[i],i);

        }

        return new int[0];
    }
}
