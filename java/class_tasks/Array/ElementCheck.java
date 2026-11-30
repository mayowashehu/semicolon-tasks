
public class ElementCheck {

    public static boolean checkElement( int n ){
        boolean result = false;
        int [] numbers = {22, 33, 44, 76, 4, 12, 4,5, 60, 9, 0, 2};
        for (int number: numbers){
            if (number == n){
                result = true;
            }
        }
        return result;
    }

    public static void main (String[] args){
        boolean result = checkElement(34);
        if (result== true){
            System.out.println("The number occured in the array!");
        } else{
            System.out.println("The number did not occur in the array!");
        }
    } 
}
