package Array.Class7;

import java.util.HashMap;

public class SubArraySum {



    public static void main(String[] args) {
        int arr[]={1,1,1};
    }

    public static int helper(int arr[],int k)
    {
        HashMap<Integer,Integer> map=new HashMap<>();
        map.put(0,1);
        int prefix=0;
        int res=0;
        for(int data:arr)
        {
            prefix+=data;

            //check difference
            int diff=prefix-k;
            if(map.containsKey(diff))
            {
                res+=map.get(diff);
            }
            map.put(prefix, map.getOrDefault(prefix,0)+1);
        }
        return res;
    }

}
