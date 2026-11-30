package Array;
import java.util.Scanner;

public class LargestElement {
	public static void main (String[] args){
	  Scanner input = new Scanner(System.in);
	  System.out.println("Enter five integers: ");
	  int [] numbers = new int[5];
	  int digit = 0;
	  int largest = 0;
	  for (int index = 0; index < numbers.length; index++){
	    numbers[index] = input.nextInt();
	  }
	  
	    for (int index = 0; index < numbers.length; index++){
	      if (numbers[index] > digit){
	        largest = numbers[index];
	        }
	      digit = numbers[index]; 
	      System.out.print(numbers[index]);
	  }
	  System.out.println();
	  System.out.printf("Largest number is: %d", largest);
	}

}
