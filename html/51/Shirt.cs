using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace HW
{
    internal class Shirt
    {
        static List<string> Colors = new List<string>() { "Red", "Yellow", "Green" };
        static List<string> Patterns = new List<string>() { "Plain", "Striped", "Checked" };
        public string Color { get; set; }
        public string Pattern { get; set; }
        public Shirt(string theColor, string thePattern)
        {
            Color = theColor;
            Pattern = thePattern;
        }
        public Shirt(){ }

        public void GetShirtsAndPrint()
        {
            foreach (var color in Colors)
            {
                foreach(var pattern in Patterns)
                {
                    Shirt shirt = new Shirt(color,pattern);
                    Console.WriteLine($"Color:{shirt.Color},Pattern:{shirt.Pattern}");
                }
            }
        }   
    }
    internal class CallMain
    {
        static void Main(string[] args)
        {
            Shirt shirt = new Shirt();
            shirt.GetShirtsAndPrint();
        }
    }
}
