namespace AdventOfCodeDay2;

internal class Program
{
    static void Main(string[] args)
    {
        string path = "../../../inputs/input.txt";
        string content = File.ReadAllText(path);
        var colors = new Dictionary<char, int>
        {
            {'r',0 },
            {'o',1 },
            {'y',2 },
            {'g',3 },
            {'b',4 },
            {'v',5 }
        };

        var counts = new Dictionary<char, int>
        {
            {'r', 0}, {'o', 0}, {'y', 0}, {'g', 0}, {'b', 0}, {'v', 0}
        };


        int sum = 0;
        int availableval = 0;

        foreach (char c in content)
        {
            if (counts.ContainsKey(c))
                counts[c]++;

            Console.WriteLine($"karakter : {c} sayısı{counts[c]}");

            if (colors.TryGetValue(c,out int aimm))
            {
                int step = Distance(aim: aimm, available: availableval);
                sum += step;
                Console.WriteLine($"{c} (hedef : {aimm} | mevcut : {availableval} -> adım : {step} | toplam {sum})");
                availableval = aimm;
            }
        }

        int total = 0;
        int current = 0;

        foreach (char color in "rvbgyo")
        {
            for (int i = 0; i < counts[color]; i++)
            {
                int target = colors[color];
                total += Distance(aim: target, available: current);
                current = target;
            }
        }

        Console.WriteLine($"Genel Toplam: {total}");
    }
    static int Distance(int aim, int available)
    {
        int distance = (aim - available + 6) % 6;
        if(distance == 0)
        {
            distance = 6;
        }
        return distance;
    }
}
