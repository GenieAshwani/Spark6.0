package String.Class2;

import java.util.*;

public class GroupAnagram {
    public static void main(String[] args) {
        String[] arr={"eat","tea","tan","ate","nat","bat"};
        System.out.println(helper(arr));
    }

    public static List<List<String>> helper(String[] s)
    {
        Map<String,List<String>> map=new HashMap<>();

        for(String word:s)
        {
            char[] charArray = word.toCharArray();
            Arrays.sort(charArray);
            String sortedWord=new String(charArray);

            if(!map.containsKey(sortedWord))
            {
                map.put(sortedWord,new ArrayList<>());
            }
            map.get(sortedWord).add(word);
        }

        return new ArrayList<>(map.values());
    }
}
