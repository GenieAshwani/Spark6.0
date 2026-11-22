package Array.Class7;

import java.util.HashMap;

public class SubArraySumDivByk {

    public static void main(String[] args) {
        int arr[]={4,5,0,-2,-3,1};
        System.out.println(helper(arr,5));
    }

    public static int helper(int arr[],int k)
    {
        HashMap<Integer,Integer> map=new HashMap<>();
        map.put(0,1);
        int sum=0;
        int c=0;

        for(int i=0;i<arr.length;i++)
        {
            sum+=arr[i];

            //rem
            int rem=sum%k;
            if(map.containsKey(rem))
            {
                c+=map.get(rem);
            }
            map.put(rem,map.getOrDefault(rem,0)+1);
        }

        return c;

    }
}
