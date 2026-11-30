import java.util.Arrays;
import java.util.Scanner;

public class SumOfArrayThreeLoops {
    static Scanner input = new Scanner(System.in);
    static int total = 0;
    public static int SumForLoop(){
         int [] numbers =new int[5];
       System.out.println("Enter five integers: ");
       for(int index =0; index < numbers.length; index++){
        numbers[index] = input.nextInt();
       }
       System.out.print("Compiled array of elements: ");
       System.out.println(Arrays.toString(numbers));
      for(int number: numbers){
        total +=number;
      }
       return total;
    }

     public static int SumDoWhileLoop(){
        int [] numbers =new int[5];
       System.out.println("Enter five integers: ");
       for(int index =0; index < numbers.length; index++){
        numbers[index] = input.nextInt();
       }
       System.out.print("Compiled array of elements: ");
       System.out.println(Arrays.toString(numbers));
       int index = 0;
       do {
            total += numbers[index];
            index++;
       } while ( index <= numbers.length-1 );
    
       return total;
    }

     public static int SumWhileLoop(){
         int [] numbers =new int[5];
       System.out.println("Enter five integers: ");
       for(int index =0; index < numbers.length; index++){
        numbers[index] = input.nextInt();
       }
       System.out.print("Compiled array of elements: ");
       System.out.println(Arrays.toString(numbers));
       int index = 0;
       while ( index <= numbers.length-1 ){
            total += numbers[index];
            index++;
       };
    
       return total;
    }

    public static int ChooseLoopForSum(int loopChoice){
        System.out.print("Choose between these loops options to run: 1:forLoop, 2: DowhileLoop, 3: WhileLoop: " );
        loopChoice = input.nextInt();
        System.out.println();
        switch (loopChoice) {
            case 1:
               return SumForLoop();
            case 2:
                return SumDoWhileLoop();
            case 3:
                return SumWhileLoop();
            default:
                System.out.println("Incorrect Loop Choice!");
                return total=0;
        }
    }

    public static void main (String[] args){
        int result = ChooseLoopForSum(1);
         System.out.print("Total elemnets of the array: ");
        System.out.println(result);
    }
}
