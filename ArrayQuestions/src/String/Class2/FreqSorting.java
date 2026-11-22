package String.Class2;

import java.util.HashMap;
import java.util.PriorityQueue;

public class FreqSorting {

    public static void main(String[] args) {
        String s="tree";
        System.out.println(helper(s));
    }

    public static String helper(String s)
    {
        HashMap<Character,Integer> map=new HashMap<>();

        //freq-map
        for(char ch:s.toCharArray())
        {
            map.put(ch,map.getOrDefault(ch,0)+1);
        }

        //max heap
        PriorityQueue<Character> pq= new PriorityQueue<>(
                (a,b)->Integer.compare(map.get(b),map.get(a))
                //(a,b)
        );
        pq.addAll(map.keySet());

        StringBuffer ans=new StringBuffer();
        while(!pq.isEmpty())
        {
            char ch= pq.poll();
            int freq=map.get(ch);

            for(int i=0;i<freq;i++)
            {
                ans.append(ch);
            }
        }

        return ans.toString();
    }
}
