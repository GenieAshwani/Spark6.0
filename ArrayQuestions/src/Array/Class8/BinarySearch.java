package Array.Class8;

public class BinarySearch {
    public static void main(String[] args) {
        int arr[]={-1,0,3,5,9,12};

        System.out.println(search(arr,9));
    }

    public static int search(int arr[],int t)
    {
        int left=0;
        int right=arr.length-1;

        while(left<=right)
        {
            int mid=(left+right)/2;

            if(arr[mid]==t) return mid;
            else if(arr[mid]<t) left=mid+1;
            else right=mid-1;
        }
        return -1;
    }
}
