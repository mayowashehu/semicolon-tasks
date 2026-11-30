import java.util.Scanner;
import java.util.Arrays;

public class TotalElementsInArray {
    static Scanner input = new Scanner(System.in);
    public static int sumElements (){
       int [] numbers =new int[7];
       int total = 0;
       System.out.println("Enter seven integers: ");
       for(int index =0; index < numbers.length; index++){
        numbers[index] = input.nextInt();
       }
       System.out.print("Compiled array of elements: ");
       System.out.println(Arrays.toString(numbers));

       System.out.println("Total elemnets of the array: ");
      for(int number: numbers){
        total +=number;
      }
       return total;
   }
    public static void main(String[] args){
        System.out.println("final total " + sumElements());
    }
}

