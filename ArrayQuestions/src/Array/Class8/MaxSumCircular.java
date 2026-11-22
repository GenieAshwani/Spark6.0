package Array.Class8;

public class MaxSumCircular {
    public static void main(String[] args) {
        int arr[]={1,-2,3,-2};
        System.out.println(helper(arr));
        System.out.println("----------------------------");
        System.out.println(maxSub(arr));
    }

    public static int helper(int arr[])
    {
        int n=arr.length;
        int maxSum=Integer.MIN_VALUE;

        for(int i=0;i<arr.length;i++)
        {
            int sum=0;
            for(int j=0;j< arr.length;j++)
            {
                sum+=arr[(i+j)%n];
                maxSum=Math.max(sum,maxSum);
            }
        }
       return maxSum;
    }


    public static int maxSub(int arr[])
    {
        int totalSum=arr[0];

        int currentMax=arr[0];
        int maxSum=arr[0];

        int currentMin=arr[0];
        int minSum=arr[0];

        for(int i=1;i<arr.length;i++)
        {
            totalSum+=arr[i];

            //maxsum
            currentMax=Math.max(arr[i],currentMax+arr[i]);
            maxSum=Math.max(maxSum,currentMax);

            //minSum
            //maxsum
            currentMin=Math.min(arr[i],currentMin+arr[i]);
            minSum=Math.min(maxSum,currentMax);

        }
        if(maxSum<0) return maxSum;

        return Math.max(maxSum,totalSum-minSum);
    }

}
