package Array.Class5;

public class RemoveDuplicate {

    public static void main(String[] args) {
        int arr[]={0,0,1,1,1,1,2,3,3};
        System.out.println(helper(arr));
    }

    public static int helper(int arr[])
    {
        int k=2;
        for(int i=k;i<arr.length;i++)
        {
            if(arr[i]!=arr[k-2])
            {
                arr[k]=arr[i];
                k++;
            }
        }

        return k;
    }

}
