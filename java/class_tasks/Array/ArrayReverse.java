/* import java.util.Scanner;
import java.util.Arrays;


public class ArrayReverse {
    public static int [] reverse (){
        Scanner input = new Scanner (System.in);
        int [] tempNumbers = new int [5];
        int [] numbers = new int [5];
        System.out.println("Enter five integers: ");
        int indexCount =0;
        for (int index = 0; index < numbers.length; index++){
            int number = input.nextInt();
            numbers[index] = number;
        }
        System.out.print("Arrays of numbers compiled are: ");
        System.out.println(Arrays.toString(numbers));
        
        for (int index =0; index < numbers.length; index ++){
            tempNumbers[index] = numbers[index];
        }

        for (int index = numbers.length-1; index >=0; index-- ){ 
             numbers[index] = tempNumbers[indexCount];
             indexCount++;
        }
        
        return numbers;
    }

    public static void main (String[] args){
        int [] result =reverse();
         System.out.print("Reversed: ");
        System.out.println(Arrays.toString(result));
    }
} */


import java.util.Scanner;
import java.util.Arrays;

public class ArrayReverse {
    public static int [] reverse (){
        Scanner input = new Scanner (System.in);
        int [] numbers = new int [6];
        System.out.println("Enter five integers: ");
        int leftIndex =0;
        int tempNum =0;
        for (int index = 0; index < numbers.length; index++){
            int number = input.nextInt();
            numbers[index] = number;
        }
        System.out.print("Arrays of numbers compiled are: ");
        System.out.println(Arrays.toString(numbers));

        for (int rightIndex = numbers.length-1; rightIndex >=0; rightIndex-- ){ 
            if(leftIndex >= rightIndex){
                break;
            }else{
             tempNum =  numbers[rightIndex];
             numbers[rightIndex] = numbers[leftIndex];
             numbers[leftIndex] = tempNum;
             leftIndex++;
        }
        }
        
        return numbers;
    }

    public static void main (String[] args){
        int [] result =reverse();
         System.out.print("Reversed: ");
        System.out.println(Arrays.toString(result));
    }
}
