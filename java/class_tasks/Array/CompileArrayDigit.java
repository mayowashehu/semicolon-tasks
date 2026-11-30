import java.util.Arrays;
import java.util.Scanner;

public class CompileArrayDigit {
    static Scanner input = new Scanner(System.in);
    public static int [] CompileDigitsToArray(){
        System.out.print("Enter integer(s): ");
        int digits = input.nextInt();
        int DigitLength = String.valueOf(digits).length();
        int divisor = 1;
        int [] numbers = new int[DigitLength];

        for (int index = 0; index < numbers.length; index ++){
            for(int Digitindex =0; Digitindex < DigitLength-1; Digitindex++){
                divisor *=10;
            }
            int number = digits / divisor;
            numbers[index] = number;
            digits = digits % divisor;
            DigitLength = String.valueOf(digits).length();
            divisor = 1;
        }
        
        return numbers;
    }

    public static void main(String[] args){
        System.out.println(Arrays.toString(CompileDigitsToArray()));
    }

}
