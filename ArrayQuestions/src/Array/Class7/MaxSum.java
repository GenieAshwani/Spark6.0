package Array.Class7;

public class MaxSum {
    public static void main(String[] args) {
        int arr[]={2,-3,4,-1,2};
        System.out.println(max(arr));
    }

    public static int helper(int arr[])
    {
        int maxSum=Integer.MIN_VALUE;
        for(int i=0;i<arr.length;i++)
        {
            int sum=0;
            for(int j=i;j<arr.length;j++)
            {
                sum=sum+arr[j];
                if(sum>maxSum)
                    maxSum=sum;
            }
        }
        return maxSum;
    }


    public static int max(int arr[])
    {
        int cs=arr[0];
        int maxSum=arr[0];

        for(int i=1;i<arr.length;i++)
        {
            cs=Math.max(arr[i],cs+arr[i]); //2 choice
            maxSum=Math.max(maxSum,cs);
        }
        return maxSum;
    }
}
