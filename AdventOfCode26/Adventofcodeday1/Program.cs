using System.Diagnostics.Metrics;

namespace Adventofcodeday1;

internal class Program
{
    static void Main(string[] args)
    {
        string path = "../../../inputs/realinput.txt";
        string[] lines = File.ReadAllLines(path);

        int[] array = lines
            .Where(line => !string.IsNullOrWhiteSpace(line))
            .Select(line => int.Parse(line.Trim()))
            .ToArray();

        int[] countofretry = new int[array.Length];

        for (int i = 0; i< lines.Length; i++)
        {
            int counter = 0;
            for(int j = 0;j<lines.Length;j++)
            {
                if (lines[i] == lines[j])
                {
                    counter++;
                }
            }
            countofretry[i] = counter;
        }

        (int number, int count)[] tekilValues = array
            .GroupBy(x => x)
            .Select(g => (number: g.Key, count: g.Count()))
            .ToArray();

        int[] ilkUcSayi = tekilValues
            .OrderByDescending(x => x.count)
            .Take(3)
            .Select(x => x.number)
            .ToArray();

        int[] sonUcSayi = tekilValues
            .OrderBy(x => x.count)
            .Take(3)
            .Select(x => x.number)
            .ToArray();

        int result = 1;
        int result2 = 1;

        for (int i = 0; i<ilkUcSayi.Length; i++)
        {
            result *= ilkUcSayi[i];
        }

        for(int i = 0; i<sonUcSayi.Length; i++)
        {
            result2 *= sonUcSayi[i];
        }
        Console.WriteLine(result);
        Console.WriteLine(result2);
    }
}
