"use strict";

const structureEnglish = {
  "big-o": {
    title: "Foundations and Big-O",
    intro: "A data structure defines how data is organized. When choosing one, identify the operations you expect to perform most and the input size n.",
    concepts: [
      "O(1) denotes constant cost, such as reading an array by index. O(n) grows linearly, such as scanning an entire array.",
      "O(log n) often arises when each step discards about half of the data. Merge sort takes O(n log n), and many nested-loop algorithms take O(n²).",
      "Big-O describes how cost grows for large n. State the time, extra memory and case being analyzed separately."
    ],
    diagram: { rows: [["Linear", "3", "7", "9", "12", "18", "25", "31", "*42"], ["Binary", "12", "→", "25", "→", "31", "→", "*42"]],
      caption: "Find 42 in the same sorted array. Each box is one inspected element." },
    examples: [["Count inspected elements", "Find 42 with a scan and with binary search. Increment the corresponding counter every time you inspect a cell.", "[3, 7, 9, 12, 18, 25, 31, 42], target 42"]],
    exercises: [
      ["Measure growth when n doubles", "Count inspected cells when looking for n − 1 in the array 0 to n − 1 for n = 8, 16 and 32.", "Keep the algorithm fixed. Count binary-search loop iterations.", "Linear search takes 8, 16 and 32 steps. Binary search takes 4, 5 and 6 with the example midpoint rule."],
      ["Count pairs with a target sum", "For [1, 2, 2, 3, 4] and target 5, count pairs of indices i < j. Compare two nested loops with a frequency table.", "For each x, add the count of previously seen target − x before recording x.", "There are 3 pairs. Try an empty list and [2, 2, 2] with target 4. Expect 0 and 3."]
    ]
  },
  "array-list": {
    title: "Arrays and linked lists",
    intro: "An array can jump directly to an index. A linked list follows a reference or pointer from one node to the next.",
    concepts: [
      "Indexing an array takes O(1). An insertion or deletion in the middle may shift O(n) elements.",
      "Prepending to a singly linked list takes O(1). Removing a middle node takes O(1) given its predecessor. Finding the predecessor can take O(n).",
      "A doubly linked list also has prev links. A circular list links the last node to the head. A dynamic array occasionally copies all elements to grow."
    ],
    diagram: { rows: [["Before insertion", "12", "7", "25", "empty"], ["After insertion", "12", "*18", "7", "25"], ["Singly linked list", "*18", "→", "12", "→", "7", "→", "null"]],
      caption: "The array shifts elements right to make space. The linked list makes the new node point to the previous head." },
    examples: [
      ["Insert in the middle of an array", "Insert 18 at index 1 in an array with an empty slot. Shift from right to left to avoid overwriting data. Python uses a four-slot list to model a fixed array.", "[12, 7, 25, empty], index = 1"],
      ["Prepend to a singly linked list", "Point node 18 at the old head, then update head. Iterating to print the result takes O(n).", "12 → 7 → null, prepend 18"]
    ],
    exercises: [
      ["Implement a dynamic array", "Implement append, insert and removeAt. Double the capacity when full. Keep size and capacity separate.", "Start with capacity at least 1. Shift backwards to insert and forwards to remove.", "With capacity 1, append 10 and 20, insert 15 at index 1, then remove index 0. Expect [15, 20]. Try an invalid index."],
      ["Reverse a singly linked list in place", "Reverse 1 → 2 → 3 into 3 → 2 → 1 in O(n) time and O(1) extra space.", "Use prev, current and next. Save the successor before redirecting current.next.", "Try an empty list, a one-node list and a three-node list. The new final node must point to null."]
    ]
  },
  "stack-queue": {
    title: "Stacks and queues",
    intro: "Choose a stack to take the newest item first. Choose a queue to process the earliest arrival first.",
    concepts: ["A stack follows LIFO using push, pop and peek. Applications include undo, function calls and balanced brackets.",
      "A queue follows FIFO using enqueue, dequeue and peek. Applications include scheduled work and breadth-first search.",
      "A fixed-size circular array gives O(1) operations at the logical ends of a queue. A deque can add or remove at either end."],
    diagram: { rows: [["Stack · remove", "12", "7", "*25"], ["Queue · remove", "*12", "7", "25"], ["Queue · after adding 18", "*7", "25", "18"]],
      caption: "The yellow box shows the next item to remove. In the last row, 12 was removed before 18 was added." },
    examples: [
      ["Check brackets with a stack", "Store opening brackets and match each closing bracket. The sample accepts six bracket characters and permits at most 64 unmatched opening brackets.", "{[()]} and ([)]"],
      ["Reuse a circular queue slot", "Remove the front item, then write 18 to the physical slot that became available. The remainder operator wraps the index.", "[12, 7, 25], remove the front then add 18"]
    ],
    exercises: [
      ["Undo and redo for an editor", "Simulate TYPE, UNDO and REDO. Typing after an undo clears redo history.", "Use two stacks. Undo transfers the most recent action to the redo stack.", "TYPE A, TYPE B, UNDO, TYPE C, REDO leaves AC. Try UNDO with no history."],
      ["Build a reusable circular queue", "Implement enqueue, dequeue and peek at capacity 3. Define behavior when full or empty.", "Use size to distinguish full from empty. The next rear slot is (front + size) % capacity.", "Add 1, 2, 3. Remove 1 and add 4. Subsequent removals return 2, 3, 4. Try enqueue when full."]
    ]
  },
  "hash": {
    title: "Hash tables",
    intro: "A hash table converts a key to a lookup location. Different keys can map to the same location, causing a collision.",
    concepts: ["Chaining groups colliding keys in the same bucket. Open addressing searches for another slot in the table, for example with linear probing.",
      "Lookup, insertion and deletion are often O(1) on average with a suitable hash and load control. The worst case can be O(n).",
      "Use a map to associate keys with values and a set to track membership."],
    diagram: { rows: [["Initial location", "7 % 5 = 2", "12 % 5 = 2", "25 % 5 = 0"], ["After probing", "0: 25", "1: empty", "*2: 7", "*3: 12", "4: empty"]],
      caption: "12 collides with 7 in slot 2 and moves to slot 3. This is linear probing in the C/C++ version." },
    examples: [["Count integer frequencies", "C/C++ models a five-slot table with nonnegative values and enough capacity. The other versions use library hash maps.", "[7, 12, 7, 25, 12, 7]"]],
    exercises: [
      ["Implement deletion in a hash table", "Build put, get and remove with linear probing. Keys beyond a removed slot must remain reachable.", "Distinguish unused slots, live entries and deleted entries. Probe at most the table capacity.", "With 5 slots, add 7, 12 and 17, then remove 7. Both 12 and 17 remain reachable. Test updating an existing key."],
      ["Find the first value that appears once", "Return the first value that occurs exactly once in input order. Return an empty result if there is none.", "Count with a map. Scan the original input again to preserve order.", "[4, 2, 4, 3, 2, 8] returns 3. [4, 4] returns empty."]
    ]
  },
  "tree": {
    title: "Binary trees and BSTs",
    intro: "Trees organize data through parent-child relationships. In this lesson’s BST, keys on the left are smaller and keys on the right are larger than the subtree root.",
    concepts: ["The root has depth 0. A leaf has no children. When counting edges, a leaf has height 0.",
      "Preorder visits the root first, inorder visits it between subtrees, and postorder visits it last. Level order uses a queue.",
      "BST lookup, insertion and deletion take O(h) for height h. A balanced tree has O(log n) height, while a skewed tree can have O(n) height."],
    diagram: { caption: "Root 8 has children 3 and 10. Node 3 has children 1 and 6, and node 10 has right child 14. Left, root, right yields ascending order." },
    examples: [["Traverse in order", "At each node, visit the left subtree, record the current value, then visit the right subtree. Each node is visited once, giving O(n) time.", "BST shown in the figure"]],
    exercises: [
      ["Delete a BST node with two children", "Implement deletion for leaves and nodes with one or two children. Check inorder traversal after each deletion.", "For two children, replace the key with the minimum key of the right subtree and remove that key from the subtree.", "Removing 8 gives 1 3 6 10 14. Try deleting an absent key and the root of a one-node tree."],
      ["Validate a BST", "Detect violations hidden inside subtrees. Duplicate keys are invalid under the lesson rule.", "Pass the allowed open interval to each node. Descendants must respect ancestor bounds as well as their parent.", "Root 8, left child 3 and 3’s right child 9 is invalid even though 9 > 3."]
    ]
  },
  "heap-graph": {
    title: "Heaps and graphs",
    intro: "A heap helps retrieve the highest-priority element. A graph represents relationships and supports routing.",
    concepts: ["In a min-heap, parent ≤ child. In a binary array heap, the children of i are 2i + 1 and 2i + 2. Peek is O(1); insertion and extraction are O(log n).",
      "An adjacency matrix checks an edge in O(1) and uses O(V²) space. An adjacency list uses O(V + E) space and suits sparse graphs.",
      "BFS uses a queue and finds paths with the fewest edges in an unweighted graph. DFS uses a stack or recursion. With adjacency lists, each takes O(V + E)."],
    diagram: { caption: "The undirected edges are A–B, A–C, B–D, C–D and D–E. The BFS layers from A are {A}, {B, C}, {D} and {E}." },
    examples: [
      ["Extract the minimum from a min-heap", "C/C++ moves the last item to the root, then swaps it with the smaller child until the heap property holds. The other versions use library queues or heaps.", "[1, 3, 2, 7, 5, 4, 6]"],
      ["Count edges from A to E with BFS", "C/C++ uses an adjacency matrix. The other versions use adjacency lists. Set a vertex’s distance when enqueuing to avoid adding it twice.", "Graph in the figure, A = 0 and E = 4"]
    ],
    exercises: [
      ["Keep the K largest values in a stream", "Process [7, 1, 8, 8, 4, 9] with K = 3 and store at most K items. Count duplicate values.", "Use a min-heap of size K. When full, replace its root if the new item is larger. Time is O(n log K) for K ≥ 2.", "Sorted descending, the result is [9, 8, 8]. Try K = 0 and K greater than the input size."],
      ["Reconstruct a shortest path", "Extend BFS to print a route from A to E, or report that E is unreachable.", "Record each vertex’s parent the first time you enqueue it. Follow parents from the target and reverse the result.", "Both A–B–D–E and A–C–D–E work. Remove D–E to test the unreachable case."]
    ]
  },
  "sort-search": {
    title: "Sorting and searching",
    intro: "For one lookup in unsorted data, a simple scan may be appropriate. Repeated lookups in sorted data can benefit from binary search.",
    concepts: ["This insertion sort is stable because equal items keep their order. Best case O(n), worst case O(n²), and O(1) extra space.",
      "Array merge sort typically uses O(n) extra memory and O(n log n) time. Ordinary quicksort averages O(n log n) and can take O(n²).",
      "Binary search needs a known ordering. With duplicates, decide whether to return any match, the first or the last."],
    diagram: { rows: [["Initial array", "12", "7", "25", "3"], ["Insert 7", "*7", "12", "25", "3"], ["Insert 25", "7", "12", "*25", "3"], ["Insert 3", "*3", "7", "12", "25"]],
      caption: "Insertion sort grows the sorted prefix on every pass." },
    examples: [
      ["Insertion sort", "Store the item being inserted. Shift larger items to the right and place the stored item in the open slot.", "[12, 7, 25, 3]"],
      ["Find the first occurrence", "Find the first index whose value is at least the target, then verify equality. Return −1 when no match exists.", "[3, 7, 7, 12, 25], target 7"]
    ],
    exercises: [
      ["Count matches in O(log n)", "Count occurrences of x in a sorted array without scanning the full duplicate range.", "Find the first index with value ≥ x and the first with value > x. Subtract the first index from the second.", "[3, 7, 7, 12, 25] returns 2 for x = 7 and 0 for x = 8. Try an empty array and an array of identical values."],
      ["Sort records stably", "Implement merge sort by ascending score. Records with equal scores must keep their arrival order.", "When both merge candidates have equal scores, take the one in the left half first.", "[(A, 8), (B, 6), (C, 8)] becomes [(B, 6), (A, 8), (C, 8)]."]
    ]
  },
  "du-an": {
    title: "Practice and final project",
    intro: "Combine structures in a small task manager, then apply the same organization when integrating the high school project. Each task has a unique ID and a priority from 1 to 3. Lower numbers run first, and ties follow arrival order.",
    concepts: ["Use a queue per priority when there are few fixed levels, or a priority queue keyed by (level, arrival order).",
      "Use a map to look up IDs and status. Decide how duplicates, cancellations and an empty queue should behave.",
      "Completion criteria: add, inspect, process and cancel tasks, with edge-case tests and a complexity explanation for each command."],
    diagram: { rows: [["Level 1", "*B", "C"], ["Level 2", "A"], ["Level 3", "D"], ["Processing order", "*B", "→", "C", "→", "A", "→", "D"]],
      caption: "B and C both have priority 1. B arrived first, so it runs before C." },
    examples: [["Schedule tasks", "C/C++ uses one queue per level. C#, Java and Python use a priority queue with the arrival index as a tiebreaker.", "A=2, B=1, C=1, D=3"]],
    exercises: [
      ["Cancel tasks and reject duplicate IDs", "Add ADD, NEXT, CANCEL and STATUS. Reject a second pending task with the same ID. Allow reuse after cancellation.", "Track each ID’s active arrival number in a map. In a heap, NEXT skips stale entries when their numbers do not match.", "ADD A priority 1, ADD B priority 2, CANCEL A, ADD A priority 3. NEXT gives B then A. Try canceling a missing ID and NEXT on empty."],
      ["Alternate project: route between places in Can Tho", "Build a small example map with two-way connections. Given a start and target, print a route with the fewest edges.", "Use a map from names to vertices, adjacency lists, and BFS parent links.", "Test unknown names, start equal to target, disconnected locations and multiple equal-length routes."]
    ]
  }
};
