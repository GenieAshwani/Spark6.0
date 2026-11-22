package Array.Class7;

import java.util.HashMap;

public class MaxContiguousArray {

    public static void main(String[] args) {
        int arr[]={0,1,1,1,1,1,0,0,0};
        System.out.println(findMaxLengthBF(arr));

    }


    public static int findMaxLengthBF(int arr[])
    {
        int maxLen=0;
        for(int i=0;i<arr.length;i++)
        {
            int bal=0;
            for(int j=i;j<arr.length;j++)
            {
                if(arr[j]==0) bal--;
                else bal++;

                if(bal==0) maxLen=Math.max(maxLen,j-i+1);
            }
        }
        return maxLen;
    }

    public static int findMaxLengthOP(int arr[])
    {
        HashMap<Integer,Integer> map=new HashMap<>();
        map.put(0,-1);
        int cs=0;
        int maxLen=0;
        for(int i=0;i<arr.length;i++)
        {
            if(arr[i]==1) cs=cs+1;
            else cs=cs-1;

            if(map.containsKey(cs))
            {
                maxLen=Math.max(maxLen,i-map.get(cs));
            }
            else {
                map.put(cs,i);
            }
        }
        return  maxLen;
    }
}
