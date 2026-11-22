package Array.Class4;

public class RainTrapping {

    public static void main(String[] args) {
            int arr[]={0,1,0,2,1,0,1,3,2,1,2,1};
            System.out.println(helper(arr));
    }

    public static int helper(int arr[])
    {
        int l=0,r=arr.length-1;
        int lm=0,rm=0;
        int res=0;
        while(l<=r)
        {
            if(lm<=rm)
            {
                lm=Math.max(lm,arr[l]);
                res+=lm-arr[l];
                l++;
            }
            else {
                rm=Math.max(rm,arr[r]);
                res+=rm-arr[r];
                r--;
            }
        }
        return res;
    }
}
