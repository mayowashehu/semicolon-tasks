public class PalindromeString {
    public static boolean isPalindrome(){
        String [] words = {"helen", "eye"};
        boolean result = false;
        for(String word: words){
            String tempString = "";
            for (int index =word.length() - 1; index >= 0; index--){
                tempString += word.charAt(index);
            }
            if (tempString.equals(word)){
                System.out.println(word + " is a palindrome");
                return result = true;
            }

        }
        return  result;
    }
    public static void main (String[] args){
        System.out.print(isPalindrome());
    }
}
