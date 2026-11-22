package Array.Class4;

public class ContinerWithMostWater {

    public static void main(String[] args) {
        int arr[]={1,8,6,2,5,4,8,3,7};
        System.out.println(helper(arr));
    }

    public static int helper(int arr[])
    {
        int l=0,r=arr.length-1;
        int best=0;
        while(l<r)
        {
            int area=(Math.min(arr[l],arr[r])) * (r-l);
            best=Math.max(best,area);
            if(arr[l]<=arr[r]) l++;
            else r--;
        }
        return best;
    }
}
