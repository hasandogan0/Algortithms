namespace AdventOfCodeDay3;

internal class Program
{
    static void Main(string[] args)
    {
        string path = "../../../inputs/realinput.txt";
        string[] content = File.ReadAllLines(path);
        int counter = 0;
        for(int x = 0; x<content.Length-1; x++)
        {
            for(int y = 0; y < content[0].Length-1; y++)
            {
                if (content[x][y] != '#') continue;
                for(int k = 1; x + k < content.Length && y + k < content[0].Length; k++)
                {
                    if (content[x][y + k] == '#' &&
                        content[x + k][y] == '#' &&
                        content[x + k][y + k] == '#')
                    {
                        counter++;
                    }
                }
            }
        }
        Console.WriteLine(counter);
    }
}
