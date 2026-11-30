import java.util.Scanner;
import java.util.Arrays;

public class OddPositionInArray {
    static Scanner input = new Scanner(System.in);
    public static void printOddPosition (){
       int [] numbers =new int[7];
       System.out.println("Enter seven integers: ");
       for(int index =0; index < numbers.length; index++){
        numbers[index] = input.nextInt();
       }
       System.out.print("Compiled array of elements: ");
       System.out.println(Arrays.toString(numbers));

       System.out.println("Integers at odd position: ");
       for(int index =0; index < numbers.length; index++){
       if(index % 2 != 0 ){
        System.out.print(numbers[index] + " ");
       }
       }
       System.out.println();
   }
    public static void main(String[] args){
        printOddPosition();
    }
}
