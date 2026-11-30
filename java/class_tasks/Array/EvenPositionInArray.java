import java.util.Scanner;
import java.util.Arrays;

public class EvenPositionInArray {
    static Scanner input = new Scanner(System.in);
    public static void printEvenPosition (){
       int [] numbers =new int[7];
       System.out.println("Enter seven integers: ");
       for(int index =0; index < numbers.length; index++){
        numbers[index] = input.nextInt();
       }
       System.out.print("Compiled array of elements: ");
       System.out.println(Arrays.toString(numbers));

       System.out.println("Integers at even position: ");
       for(int index =0; index < numbers.length; index++){
       if(index % 2 == 0 ){
        System.out.print(numbers[index] + " ");
       }
       }
       System.out.println();
   }
    public static void main(String[] args){
        printEvenPosition();
    }
}

