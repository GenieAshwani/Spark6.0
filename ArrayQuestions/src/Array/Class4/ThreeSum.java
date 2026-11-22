package Array.Class4;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

public class ThreeSum {
    public static void main(String[] args) {
        int arr[]={-1,0,1,2,-1,-4};
        System.out.println(threeSum(arr));
    }

    public static List<List<Integer>> threeSum(int[] nums) {

        List<List<Integer>> res= new ArrayList<>();
        Arrays.sort(nums);

        for(int i=0;i<nums.length;i++) {

            if(i>0 && nums[i]==nums[i-1]) continue;

            int l=i+1;
            int r=nums.length-1;

            while (l < r) {
                int sum = nums[l] + nums[r] + nums[i];
                if(sum>0) r--;
                else if(sum<0) l++;
                else {
                    res.add(Arrays.asList(nums[i],nums[l],nums[r] ));
                    l++;
                    r--;
                    while(l<r && nums[l]==nums[l-1]) l++;
                    while(l<r && nums[r]==nums[r+1]) r--;
                }
            }
        }
        return res;
    }
}
