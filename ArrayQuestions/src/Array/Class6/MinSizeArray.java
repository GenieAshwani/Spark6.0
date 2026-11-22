package Array.Class6;

public class MinSizeArray {
    public static void main(String[] args) {
        int arr[]={2,3,1,2,4,3};

        System.out.println(minSubArray(7,arr));
    }

    public static int minSubArray(int t,int[] arr)
    {
        int left=0;
        int sum=0;
        int minLen=Integer.MAX_VALUE;
        for(int right=0;right<arr.length;right++)
        {
            sum+=arr[right];
            while (sum>=t)
            {
                minLen=Math.min(minLen,right-left+1);
                sum-=arr[left];
                left++;
            }
        }
        return minLen==Integer.MAX_VALUE ? 0 :minLen;
    }
}

