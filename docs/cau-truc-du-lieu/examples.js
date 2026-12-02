"use strict";

const languages = ["C/C++", "C#", "Java", "Python"];

function indent(code, spaces = 4) {
  return code.split("\n").map(line => line ? " ".repeat(spaces) + line : "").join("\n");
}

function cProgram(body, helpers = "") {
  return ["#include <stdio.h>", helpers, "int main(void) {\n" + indent(body) + "\n    return 0;\n}"]
    .filter(Boolean).join("\n\n");
}

function csProgram(body, helpers = "") {
  return "using System;\nusing System.Collections.Generic;\n\nclass Program {\n"
    + (helpers ? indent(helpers) + "\n\n" : "")
    + "    static void Main() {\n" + indent(body, 8) + "\n    }\n}";
}

function javaProgram(body, helpers = "") {
  return "import java.util.*;\n\nclass Main {\n"
    + (helpers ? indent(helpers) + "\n\n" : "")
    + "    public static void main(String[] args) {\n" + indent(body, 8) + "\n    }\n}";
}

const examples = {
  comparisons: [
    cProgram(`int sorted[] = {3, 7, 9, 12, 18, 25, 31, 42};
int n = sizeof(sorted) / sizeof(sorted[0]);
int target = 42, linear = 0, binary = 0;

for (int i = 0; i < n; ++i) {
    ++linear;
    if (sorted[i] == target) break;
}
int lo = 0, hi = n - 1;
while (lo <= hi) {
    ++binary;
    int mid = lo + (hi - lo) / 2;
    if (sorted[mid] == target) break;
    if (sorted[mid] < target) lo = mid + 1;
    else hi = mid - 1;
}
printf("%d %d\\n", linear, binary);`),
    csProgram(`int[] sorted = {3, 7, 9, 12, 18, 25, 31, 42};
int target = 42, linear = 0, binary = 0;

foreach (int value in sorted) {
    ++linear;
    if (value == target) break;
}
int lo = 0, hi = sorted.Length - 1;
while (lo <= hi) {
    ++binary;
    int mid = lo + (hi - lo) / 2;
    if (sorted[mid] == target) break;
    if (sorted[mid] < target) lo = mid + 1;
    else hi = mid - 1;
}
Console.WriteLine($"{linear} {binary}");`),
    javaProgram(`int[] sorted = {3, 7, 9, 12, 18, 25, 31, 42};
int target = 42, linear = 0, binary = 0;

for (int value : sorted) {
    ++linear;
    if (value == target) break;
}
int lo = 0, hi = sorted.length - 1;
while (lo <= hi) {
    ++binary;
    int mid = lo + (hi - lo) / 2;
    if (sorted[mid] == target) break;
    if (sorted[mid] < target) lo = mid + 1;
    else hi = mid - 1;
}
System.out.println(linear + " " + binary);`),
    `values = [3, 7, 9, 12, 18, 25, 31, 42]
target = 42
linear = binary = 0

for value in values:
    linear += 1
    if value == target:
        break

lo, hi = 0, len(values) - 1
while lo <= hi:
    binary += 1
    mid = lo + (hi - lo) // 2
    if values[mid] == target:
        break
    if values[mid] < target:
        lo = mid + 1
    else:
        hi = mid - 1
print(linear, binary)`
  ],
  array: [
    cProgram(`int values[4] = {12, 7, 25};
int size = 3, index = 1;
for (int i = size; i > index; --i) {
    values[i] = values[i - 1];
}
values[index] = 18;
++size;
for (int i = 0; i < size; ++i) {
    printf("%s%d", i == 0 ? "" : " ", values[i]);
}
puts("");`),
    csProgram(`int[] values = {12, 7, 25, 0};
int size = 3, index = 1;
for (int i = size; i > index; --i) {
    values[i] = values[i - 1];
}
values[index] = 18;
Console.WriteLine(string.Join(" ", values));`),
    javaProgram(`int[] values = {12, 7, 25, 0};
int size = 3, index = 1;
for (int i = size; i > index; --i) {
    values[i] = values[i - 1];
}
values[index] = 18;
StringJoiner result = new StringJoiner(" ");
for (int value : values) result.add(Integer.toString(value));
System.out.println(result);`),
    `values = [12, 7, 25, 0]
size, index = 3, 1
for i in range(size, index, -1):
    values[i] = values[i - 1]
values[index] = 18
print(*values)`
  ],
  linked: [
    cProgram(`Node second = {7, NULL};
Node first = {12, &second};
Node extra = {18, &first};
Node *head = &extra;
for (Node *node = head; node != NULL; node = node->next) {
    printf("%s%d", node == head ? "" : " ", node->value);
}
puts("");`, `typedef struct Node {
    int value;
    struct Node *next;
} Node;`),
    csProgram(`Node head = new Node(12, new Node(7, null));
head = new Node(18, head);
var result = new List<int>();
for (Node? node = head; node != null; node = node.Next) {
    result.Add(node.Value);
}
Console.WriteLine(string.Join(" ", result));`, `class Node {
    public readonly int Value;
    public readonly Node? Next;
    public Node(int value, Node? next) {
        Value = value;
        Next = next;
    }
}`),
    javaProgram(`Node head = new Node(12, new Node(7, null));
head = new Node(18, head);
StringJoiner result = new StringJoiner(" ");
for (Node node = head; node != null; node = node.next) {
    result.add(Integer.toString(node.value));
}
System.out.println(result);`, `static class Node {
    final int value;
    final Node next;
    Node(int value, Node next) {
        this.value = value;
        this.next = next;
    }
}`),
    `class Node:
    def __init__(self, value, next_node=None):
        self.value = value
        self.next = next_node

head = Node(12, Node(7))
head = Node(18, head)
result = []
node = head
while node is not None:
    result.append(node.value)
    node = node.next
print(*result)`
  ],
  brackets: [
    cProgram(`puts(balanced("{[()]}") ? "OK" : "ERROR");
puts(balanced("([)]") ? "OK" : "ERROR");`, `int balanced(const char *text) {
    char stack[64];
    int size = 0;
    for (int i = 0; text[i] != '\\0'; ++i) {
        char ch = text[i];
        if (ch == '(' || ch == '[' || ch == '{') {
            if (size == 64) return 0;
            stack[size++] = ch;
        } else if (ch == ')' || ch == ']' || ch == '}') {
            char needed = ch == ')' ? '(' : ch == ']' ? '[' : '{';
            if (size == 0 || stack[--size] != needed) return 0;
        } else {
            return 0;
        }
    }
    return size == 0;
}`),
    csProgram(`Console.WriteLine(Balanced("{[()]}") ? "OK" : "ERROR");
Console.WriteLine(Balanced("([)]") ? "OK" : "ERROR");`, `static bool Balanced(string text) {
    var stack = new Stack<char>();
    foreach (char ch in text) {
        if (ch == '(' || ch == '[' || ch == '{') {
            if (stack.Count == 64) return false;
            stack.Push(ch);
        } else if (ch == ')' || ch == ']' || ch == '}') {
            char needed = ch == ')' ? '(' : ch == ']' ? '[' : '{';
            if (stack.Count == 0 || stack.Pop() != needed) return false;
        } else {
            return false;
        }
    }
    return stack.Count == 0;
}`),
    javaProgram(`System.out.println(balanced("{[()]}") ? "OK" : "ERROR");
System.out.println(balanced("([)]") ? "OK" : "ERROR");`, `static boolean balanced(String text) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char ch : text.toCharArray()) {
        if (ch == '(' || ch == '[' || ch == '{') {
            if (stack.size() == 64) return false;
            stack.push(ch);
        } else if (ch == ')' || ch == ']' || ch == '}') {
            char needed = ch == ')' ? '(' : ch == ']' ? '[' : '{';
            if (stack.isEmpty() || stack.pop() != needed) return false;
        } else {
            return false;
        }
    }
    return stack.isEmpty();
}`),
    `def balanced(text):
    stack = []
    opening = {")": "(", "]": "[", "}": "{"}
    for ch in text:
        if ch in "([{":
            if len(stack) == 64:
                return False
            stack.append(ch)
        elif ch not in opening or not stack or stack.pop() != opening[ch]:
            return False
    return not stack

for text in ("{[()]}", "([)]"):
    print("OK" if balanced(text) else "ERROR")`
  ],
  queue: [
    cProgram(`int data[3] = {12, 7, 25};
int front = 0, size = 3;
int removed = data[front];
front = (front + 1) % 3;
--size;
data[(front + size) % 3] = 18;
++size;

printf("%d |", removed);
for (int offset = 0; offset < size; ++offset) {
    printf(" %d", data[(front + offset) % 3]);
}
puts("");`),
    csProgram(`int[] data = {12, 7, 25};
int front = 0, size = 3;
int removed = data[front];
front = (front + 1) % data.Length;
--size;
data[(front + size) % data.Length] = 18;
++size;

var remaining = new List<int>();
for (int offset = 0; offset < size; ++offset) {
    remaining.Add(data[(front + offset) % data.Length]);
}
Console.WriteLine($"{removed} | {string.Join(" ", remaining)}");`),
    javaProgram(`int[] data = {12, 7, 25};
int front = 0, size = 3;
int removed = data[front];
front = (front + 1) % data.length;
--size;
data[(front + size) % data.length] = 18;
++size;

StringJoiner remaining = new StringJoiner(" ");
for (int offset = 0; offset < size; ++offset) {
    remaining.add(Integer.toString(data[(front + offset) % data.length]));
}
System.out.println(removed + " | " + remaining);`),
    `data = [12, 7, 25]
front, size = 0, 3
removed = data[front]
front = (front + 1) % len(data)
size -= 1
data[(front + size) % len(data)] = 18
size += 1
remaining = [data[(front + offset) % len(data)] for offset in range(size)]
print(removed, "|", *remaining)`
  ],
  hash: [
    cProgram(`int values[] = {7, 12, 7, 25, 12, 7};
Entry table[5] = {{0, 0}};
for (int i = 0; i < 6; ++i) {
    int key = values[i];
    int slot = key % 5;
    while (table[slot].count != 0 && table[slot].key != key) {
        slot = (slot + 1) % 5;
    }
    table[slot].key = key;
    ++table[slot].count;
}
printf("7=%d 12=%d 25=%d\\n",
       table[find(table, 7)].count,
       table[find(table, 12)].count,
       table[find(table, 25)].count);`, `typedef struct { int key; int count; } Entry;

int find(const Entry table[], int key) {
    int slot = key % 5;
    for (int tried = 0; tried < 5; ++tried) {
        if (table[slot].count == 0) return -1;
        if (table[slot].key == key) return slot;
        slot = (slot + 1) % 5;
    }
    return -1;
}`),
    csProgram(`int[] values = {7, 12, 7, 25, 12, 7};
var counts = new Dictionary<int, int>();
foreach (int value in values) {
    counts.TryGetValue(value, out int oldCount);
    counts[value] = oldCount + 1;
}
Console.WriteLine($"7={counts[7]} 12={counts[12]} 25={counts[25]}");`),
    javaProgram(`int[] values = {7, 12, 7, 25, 12, 7};
Map<Integer, Integer> counts = new HashMap<>();
for (int value : values) {
    counts.merge(value, 1, Integer::sum);
}
System.out.printf("7=%d 12=%d 25=%d%n", counts.get(7), counts.get(12), counts.get(25));`),
    `values = [7, 12, 7, 25, 12, 7]
counts = {}
for value in values:
    counts[value] = counts.get(value, 0) + 1
print(*(f"{key}={counts[key]}" for key in (7, 12, 25)))`
  ],
  tree: [
    cProgram(`Node one = {1, NULL, NULL}, six = {6, NULL, NULL};
Node fourteen = {14, NULL, NULL};
Node three = {3, &one, &six};
Node ten = {10, NULL, &fourteen};
Node root = {8, &three, &ten};
int first = 1;
in_order(&root, &first);
puts("");`, `typedef struct Node {
    int value;
    struct Node *left, *right;
} Node;

void in_order(const Node *node, int *first) {
    if (node == NULL) return;
    in_order(node->left, first);
    printf("%s%d", *first ? "" : " ", node->value);
    *first = 0;
    in_order(node->right, first);
}`),
    csProgram(`var root = new Node(8, new Node(3, new Node(1), new Node(6)),
                       new Node(10, null, new Node(14)));
var result = new List<int>();
InOrder(root, result);
Console.WriteLine(string.Join(" ", result));`, `class Node {
    public readonly int Value;
    public readonly Node? Left, Right;
    public Node(int value, Node? left = null, Node? right = null) {
        Value = value;
        Left = left;
        Right = right;
    }
}

static void InOrder(Node? node, List<int> result) {
    if (node == null) return;
    InOrder(node.Left, result);
    result.Add(node.Value);
    InOrder(node.Right, result);
}`),
    javaProgram(`Node root = new Node(8, new Node(3, new Node(1), new Node(6)),
                        new Node(10, null, new Node(14)));
StringJoiner result = new StringJoiner(" ");
inOrder(root, result);
System.out.println(result);`, `static class Node {
    final int value;
    final Node left, right;
    Node(int value) { this(value, null, null); }
    Node(int value, Node left, Node right) {
        this.value = value;
        this.left = left;
        this.right = right;
    }
}

static void inOrder(Node node, StringJoiner result) {
    if (node == null) return;
    inOrder(node.left, result);
    result.add(Integer.toString(node.value));
    inOrder(node.right, result);
}`),
    `class Node:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def in_order(node, result):
    if node is None:
        return
    in_order(node.left, result)
    result.append(node.value)
    in_order(node.right, result)

root = Node(8, Node(3, Node(1), Node(6)), Node(10, None, Node(14)))
result = []
in_order(root, result)
print(*result)`
  ],
  heap: [
    cProgram(`int heap[] = {1, 3, 2, 7, 5, 4, 6};
int size = 7;
int smallest = pop_min(heap, &size);
printf("%d %d\\n", smallest, heap[0]);`, `int pop_min(int heap[], int *size) {
    int result = heap[0];
    heap[0] = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int child = 2 * i + 1;
        if (child + 1 < *size && heap[child + 1] < heap[child]) ++child;
        if (heap[i] <= heap[child]) break;
        int temp = heap[i];
        heap[i] = heap[child];
        heap[child] = temp;
        i = child;
    }
    return result;
}`),
    csProgram(`var heap = new PriorityQueue<int, int>();
foreach (int value in new[] {1, 3, 2, 7, 5, 4, 6}) {
    heap.Enqueue(value, value);
}
int smallest = heap.Dequeue();
Console.WriteLine($"{smallest} {heap.Peek()}");`),
    javaProgram(`PriorityQueue<Integer> heap = new PriorityQueue<>(
    Arrays.asList(1, 3, 2, 7, 5, 4, 6));
int smallest = heap.remove();
System.out.println(smallest + " " + heap.element());`),
    `import heapq

heap = [1, 3, 2, 7, 5, 4, 6]
heapq.heapify(heap)
smallest = heapq.heappop(heap)
print(smallest, heap[0])`
  ],
  graph: [
    cProgram(`const int edges[5][5] = {
    {0, 1, 1, 0, 0},
    {1, 0, 0, 1, 0},
    {1, 0, 0, 1, 0},
    {0, 1, 1, 0, 1},
    {0, 0, 0, 1, 0}
};
int dist[] = {0, -1, -1, -1, -1};
int queue[5] = {0}, front = 0, end = 1;
while (front < end) {
    int u = queue[front++];
    for (int v = 0; v < 5; ++v) {
        if (edges[u][v] && dist[v] == -1) {
            dist[v] = dist[u] + 1;
            queue[end++] = v;
        }
    }
}
printf("%d\\n", dist[4]);`),
    csProgram(`int[][] edges = {new[] {1, 2}, new[] {0, 3}, new[] {0, 3},
                 new[] {1, 2, 4}, new[] {3}};
int[] dist = {0, -1, -1, -1, -1};
var queue = new Queue<int>();
queue.Enqueue(0);
while (queue.Count > 0) {
    int u = queue.Dequeue();
    foreach (int v in edges[u]) {
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            queue.Enqueue(v);
        }
    }
}
Console.WriteLine(dist[4]);`),
    javaProgram(`int[][] edges = {{1, 2}, {0, 3}, {0, 3}, {1, 2, 4}, {3}};
int[] dist = {0, -1, -1, -1, -1};
Queue<Integer> queue = new ArrayDeque<>();
queue.add(0);
while (!queue.isEmpty()) {
    int u = queue.remove();
    for (int v : edges[u]) {
        if (dist[v] == -1) {
            dist[v] = dist[u] + 1;
            queue.add(v);
        }
    }
}
System.out.println(dist[4]);`),
    `from collections import deque

edges = [[1, 2], [0, 3], [0, 3], [1, 2, 4], [3]]
dist = [0, -1, -1, -1, -1]
queue = deque([0])
while queue:
    u = queue.popleft()
    for v in edges[u]:
        if dist[v] == -1:
            dist[v] = dist[u] + 1
            queue.append(v)
print(dist[4])`
  ],
  sort: [
    cProgram(`int values[] = {12, 7, 25, 3};
int n = sizeof(values) / sizeof(values[0]);
for (int i = 1; i < n; ++i) {
    int value = values[i], j = i;
    while (j > 0 && values[j - 1] > value) {
        values[j] = values[j - 1];
        --j;
    }
    values[j] = value;
}
for (int i = 0; i < n; ++i) printf("%s%d", i ? " " : "", values[i]);
puts("");`),
    csProgram(`int[] values = {12, 7, 25, 3};
for (int i = 1; i < values.Length; ++i) {
    int value = values[i], j = i;
    while (j > 0 && values[j - 1] > value) {
        values[j] = values[j - 1];
        --j;
    }
    values[j] = value;
}
Console.WriteLine(string.Join(" ", values));`),
    javaProgram(`int[] values = {12, 7, 25, 3};
for (int i = 1; i < values.length; ++i) {
    int value = values[i], j = i;
    while (j > 0 && values[j - 1] > value) {
        values[j] = values[j - 1];
        --j;
    }
    values[j] = value;
}
StringJoiner result = new StringJoiner(" ");
for (int value : values) result.add(Integer.toString(value));
System.out.println(result);`),
    `values = [12, 7, 25, 3]
for i in range(1, len(values)):
    value = values[i]
    j = i
    while j > 0 and values[j - 1] > value:
        values[j] = values[j - 1]
        j -= 1
    values[j] = value
print(*values)`
  ],
  search: [
    cProgram(`int values[] = {3, 7, 7, 12, 25};
int target = 7, lo = 0, hi = 5;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (values[mid] < target) lo = mid + 1;
    else hi = mid;
}
printf("%d\\n", lo < 5 && values[lo] == target ? lo : -1);`),
    csProgram(`int[] values = {3, 7, 7, 12, 25};
int target = 7, lo = 0, hi = values.Length;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (values[mid] < target) lo = mid + 1;
    else hi = mid;
}
Console.WriteLine(lo < values.Length && values[lo] == target ? lo : -1);`),
    javaProgram(`int[] values = {3, 7, 7, 12, 25};
int target = 7, lo = 0, hi = values.length;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (values[mid] < target) lo = mid + 1;
    else hi = mid;
}
System.out.println(lo < values.length && values[lo] == target ? lo : -1);`),
    `values = [3, 7, 7, 12, 25]
target = 7
lo, hi = 0, len(values)
while lo < hi:
    mid = lo + (hi - lo) // 2
    if values[mid] < target:
        lo = mid + 1
    else:
        hi = mid
print(lo if lo < len(values) and values[lo] == target else -1)`
  ],
  project: [
    cProgram(`const char *jobs[] = {"A", "B", "C", "D"};
int priority[] = {2, 1, 1, 3};
int queues[4][4], front[4] = {0}, end[4] = {0};
for (int i = 0; i < 4; ++i) {
    int level = priority[i];
    queues[level][end[level]++] = i;
}
int first = 1;
for (int level = 1; level <= 3; ++level) {
    while (front[level] < end[level]) {
        int i = queues[level][front[level]++];
        printf("%s%s", first ? "" : " ", jobs[i]);
        first = 0;
    }
}
puts("");`),
    csProgram(`var jobs = new[] {("A", 2), ("B", 1), ("C", 1), ("D", 3)};
var queue = new PriorityQueue<string, (int Level, int Order)>();
for (int i = 0; i < jobs.Length; ++i) {
    queue.Enqueue(jobs[i].Item1, (jobs[i].Item2, i));
}
var result = new List<string>();
while (queue.Count > 0) result.Add(queue.Dequeue());
Console.WriteLine(string.Join(" ", result));`),
    javaProgram(`String[] jobs = {"A", "B", "C", "D"};
int[] priority = {2, 1, 1, 3};
Comparator<Integer> order = Comparator
    .comparingInt((Integer i) -> priority[i])
    .thenComparingInt(i -> i);
PriorityQueue<Integer> queue = new PriorityQueue<>(order);
for (int i = 0; i < jobs.length; ++i) queue.add(i);

StringJoiner result = new StringJoiner(" ");
while (!queue.isEmpty()) result.add(jobs[queue.remove()]);
System.out.println(result);`),
    `import heapq

jobs = [("A", 2), ("B", 1), ("C", 1), ("D", 3)]
queue = [(level, i, name) for i, (name, level) in enumerate(jobs)]
heapq.heapify(queue)
result = []
while queue:
    result.append(heapq.heappop(queue)[2])
print(*result)`
  ]
};
