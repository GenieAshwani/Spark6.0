package Array.Class5;

public class MaxSubArrayAvg {

    public static void main(String[] args) {
        int arr[]={1,12,-5,-6,50,3};
        System.out.println(helper(arr,4));
        System.out.println("-------------------");
        System.out.println(helper2(arr,4));
    }

    public static double helper(int arr[],int k)
    {
        double maxAvg=Double.NEGATIVE_INFINITY;

        for(int i=0;i<=arr.length-k;i++)
        {
            int sum=0;
            for(int j=i;j<i+k;j++)
            {
                sum+=arr[j];
            }
            double avg=(double) sum/k;
            maxAvg=Math.max(maxAvg,avg);
        }

        return maxAvg;
    }

    public static double helper2(int arr[],int k)
    {
        int n=arr.length;
        int cs=0;
        for(int i=0;i<k;i++)
        {
            cs+=arr[i];
        }
        int ms=cs;
        for(int i=k;i<n;i++)
        {
            cs=cs-arr[i-k]+arr[i];
            ms=Math.max(ms,cs);
        }

        return (double) ms/k;
    }


}
