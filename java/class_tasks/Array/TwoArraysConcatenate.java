import java.util.Arrays;
import java.util.Scanner;

public class TwoArraysConcatenate {
    static Scanner input = new Scanner(System.in);
    
    public static char[] ConcatenateArray (){
        char [] firstChars = {'a', 'b', 'c'};
        char [] secondChars = {'d', 'e', 'f'};
        char [] compiledChars = new char[firstChars.length + secondChars.length];
        int index =0;

            while ( index < compiledChars.length){

                for (int CharsIndex = 0; CharsIndex < firstChars.length; CharsIndex ++){
                    compiledChars[index] = firstChars[CharsIndex];
                    index++;
                }
                   for (int CharsIndex = 0; CharsIndex < secondChars.length; CharsIndex ++){
                    compiledChars[index] = secondChars[CharsIndex];
                    index++;
                }
                System.out.println("index: " + index);
            }
            return compiledChars;

    }

    public static void main (String[] args){
        System.out.print("Concatenated: ");
        System.out.println(Arrays.toString(ConcatenateArray()));

    }

}
