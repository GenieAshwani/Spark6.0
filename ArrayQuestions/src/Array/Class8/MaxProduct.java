package Array.Class8;

public class MaxProduct {

    public static void main(String[] args) {
        int arr[]={2,3,-2,4};
        System.out.println(maxProd(arr));

        System.out.println("-------------------------");
        System.out.println(maxProdOP(arr));
    }

    public static int maxProd(int arr[])
    {
        int maxPro=arr[0];

        for(int i=0;i<arr.length;i++)
        {
            int product=1;
            for(int j=i;j<arr.length;j++)
            {
                product*=arr[j];
                maxPro=Math.max(maxPro,product);
            }
        }
        return maxPro;
    }


    public static int maxProdOP(int arr[])
    {
        int currentMax=arr[0];
        int currentMin=arr[0];
        int maxProduct=arr[0];

        for(int i=1;i<arr.length;i++)
        {
            int num=arr[i];

            int a=num;
            int b=currentMax*num;
            int c=currentMin*num;

            currentMax=Math.max(a,Math.max(b,c));
            currentMin=Math.min(a,Math.min(b,c));

            maxProduct=Math.max(maxProduct,currentMax);


        }

        return maxProduct;
    }





}
