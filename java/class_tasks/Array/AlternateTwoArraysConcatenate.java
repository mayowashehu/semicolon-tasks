import java.util.Arrays;

public class AlternateTwoArraysConcatenate {
    
    public static char[] AlternateConcatenate(){
        boolean alternate = false;

        char[] characters = {'a', 'b', 'c' };
        char[] numbers = {'1', '2', '3'};

        char [] compiledChars = new char[characters.length + numbers.length];
        int index =0;
        int charactersIndex =0;
        int numbersIndex =0;

            while ( index < compiledChars.length){
                alternate = !alternate;
                if(alternate == true){
                    compiledChars[index] = characters[charactersIndex];
                    index++;
                    charactersIndex++;
                }else{
                    compiledChars[index] = numbers[numbersIndex];
                    index++;
                    numbersIndex++;
                }
            }
            return compiledChars;
    }

    public static void main(String[] args){
        char [] result = AlternateConcatenate();
        System.out.println(Arrays.toString(result));
    }
}
