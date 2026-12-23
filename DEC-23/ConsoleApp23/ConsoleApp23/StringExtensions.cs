//using System;
//using System.Collections.Generic;
//using System.Text;

//namespace ConsoleApp1
//{
//    public static class StringExtensions
//    {
//        public static int WordCount(this string value)
//        {
//            return value.Split(' ',
//                StringSplitOptions.RemoveEmptyEntries).Length;
//        }
//    }
//}



namespace ConsoleApp23
{
    public static class StringExtensions
    {
        // 1. Count words
        public static int WordCount(this string text)
        {
            return text.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
        }

        // 2. Reverse string
        public static string ReverseText(this string text)
        {
            char[] characters = text.ToCharArray();

            Array.Reverse(characters);

            return new string(characters);
        }

        // 3. Check palindrome
        public static bool IsPalindrome(this string text)
        {
            string reversed = text.ReverseText();

            return text.Equals(reversed, StringComparison.OrdinalIgnoreCase);
        }

        // 4. Remove spaces
        public static string RemoveSpaces(this string text)
        {
            return text.Replace(" ", "");
        }
    }
}
