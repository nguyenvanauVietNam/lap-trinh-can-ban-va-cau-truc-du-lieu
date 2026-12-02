"use strict";

const practiceEnglish = {
  "01": {
    visual: ["From source code to output", ["Save the source file", "Compile it or start it with an interpreter", "Run and compare the output"]],
    quiz: ["You save a changed C++ message but still see the old result. The executable is outdated. What should you do?", ["Rename the executable", "Recompile and run the new executable", "Move the source file"], "The compiler builds a new executable from the updated source."],
    task: ["Two-line introduction", "Print exactly two lines: Hoc vien: Lan and Bai hoc: 01.", "Use two print statements or a newline.", "Line 1 is Hoc vien: Lan. Line 2 is Bai hoc: 01, including the leading zero."]
  },
  "02": {
    visual: ["Convert minutes to hours and minutes", ["Read the total minutes", "Divide by 60 and take the integer quotient", "Take the remainder after division by 60"]],
    quiz: ["A box holds 8 pens. With 19 pens, how many full boxes and leftover pens are there?", ["2 boxes, 3 pens", "3 boxes, 2 pens", "2 boxes, 2 pens"], "19 = 2 × 8 + 3. The quotient counts full boxes and the remainder counts leftover pens."],
    task: ["Split minutes", "Read a nonnegative integer. Print the hours and remaining minutes on the same line.", "Use integer quotient and remainder.", "125 → 2 5, 60 → 1 0, 0 → 0 0."]
  },
  "03": {
    visual: ["Branch at a threshold", ["Read book quantity", "Quantity ≥ 5?", "Yes · apply 10% off", "No · keep the price"]],
    quiz: ["A discount applies from 5 books onward. Which branch should run for exactly 5?", ["Keep the price", "Ask for input again", "Apply 10% off"], "The ≥ operator includes equality with 5."],
    task: ["Price tickets by age", "Tickets are free below 6, 30,000 VND from 6 to 17, and 50,000 VND from 18 onward. Reject negative ages.", "Check invalid inputs first and order the thresholds so exactly one branch is taken.", "−1 rejected, 5 → 0, 6 → 30000, 17 → 30000, 18 → 50000."]
  },
  "04": {
    visual: ["Running total after each addition", ["Add 1", "Add 2", "Add 3", "Add 4"], "Total"],
    quiz: ["Start at 0 and add 1, 2, 3, 4 in order. What is the total immediately after adding 3?", ["3", "6", "10"], "The accumulator retains earlier additions, so 1 + 2 + 3 = 6."],
    task: ["Count multiples in a range", "For N ≥ 0, loop through 1 to N inclusive and count multiples of 3.", "Test the remainder after dividing by 3. Compare with the integer quotient N / 3.", "0 → 0, 2 → 0, 3 → 1, 10 → 3."]
  },
  "05": {
    visual: ["Data through a function", ["Main reads the two dimensions", "The area function receives width and length", "Main receives the result and prints it"]],
    quiz: ["How should an area function behave if three applications want to display its result differently?", ["Return the area", "Read from the keyboard", "Print and exit"], "Returning the value lets each caller decide how to display or use it."],
    task: ["Extract a delivery-fee function", "Write fee(distanceKm). Charge 15,000 VND for the first 3 km and 4,000 VND for each additional whole kilometer. Main reads and validates a positive distance.", "Keep the calculation separate from input/output. Subtract 3 for the extra distance.", "1 km → 15000, 3 km → 15000, 5 km → 23000, 0 km rejected."]
  },
  "06": {
    visual: ["Indices and values in a score array", ["Index 0", "Index 1", "Index 2", "Index 3"], "Score"],
    quiz: ["With zero-based indexing, where is the value 9 in the chart?", ["1", "2", "3"], "9 is in the third cell, which has index 2."],
    task: ["Find the first high score", "Read a list of scores and print the index of the first score ≥ 8. Print −1 if none qualifies.", "Start at index 0 and stop at the first match.", "[6, 8, 9] → 1, [8, 7] → 0, [5, 6] → −1, [] → −1."]
  },
  "07": {
    visual: ["Hourly parking fee", ["Read a positive whole number of hours", "Hours ≤ 2?", "Yes · charge 5,000 VND", "No · 5,000 + 3,000 × (hours − 2)"]],
    quiz: ["According to the flowchart, what is the fee for exactly 2 hours?", ["3,000 VND", "8,000 VND", "5,000 VND"], "Exactly 2 hours follows the ≤ 2 branch."],
    task: ["Draw the flow before coding", "Draw the fee flowchart, then add a branch for zero and negative inputs. Write matching pseudocode.", "Place validation immediately after input.", "0 rejected, 1 → 5000, 2 → 5000, 3 → 8000, 5 → 14000."]
  },
  "08": {
    visual: ["Debugging cycle", ["Record input, expected output and actual output", "Find the smallest case that still fails", "Fix it and rerun the failed and previous cases"]],
    quiz: ["A summing loop skips the final element. Which case exposes it most directly?", ["[7], expect 7", "[0], expect 0", "[], expect 0"], "A single nonzero element makes the skipped value visible."],
    task: ["Find a boundary bug", "A function must count values ≥ 5 but uses > 5. Write tests for the bug, a normal case and an empty list.", "Include a test containing exactly the threshold 5.", "[5] → 1, [4, 6] → 1, [] → 0."]
  },
  "09": {
    visual: ["Compare two implementations", ["Specify shared input and output", "Write two language versions", "Run the same tests and compare results"]],
    quiz: ["When porting lookup from Java to C++, what should remain consistent?", ["IDE name", "Index convention and the not-found result", "Exact line count"], "The output contract stays the same even if the syntax changes."],
    task: ["Switch language, preserve behavior", "Write a function to count negative values in C++ and Java. Optionally compare with C# or Python using the same tests.", "Use value < 0 and start the count at zero.", "[−2, 0, 3, −1] → 2, [0, 2] → 0, [] → 0."]
  },
  "10": {
    visual: ["Balance after valid transactions", ["Start", "Deposit 200", "Withdraw 300"], "Thousands of VND"],
    quiz: ["The balance is 400,000 VND. A withdrawal of 450,000 VND is rejected. What is the new balance?", ["0 VND", "50,000 VND", "400,000 VND"], "Update the balance only after all validation checks pass."],
    task: ["Test a transaction sequence", "Start with 500,000 VND. Deposit 200,000, withdraw 300,000 and try to withdraw 450,000. Print the balance after every request.", "Use the latest balance. Declined operations leave it unchanged.", "700000, 400000, 400000. Verify that zero and negative amounts are rejected."]
  },
  "11": {
    visual: ["Increase difficulty gradually", ["Predict the sample output", "Implement and check a small case", "Try boundaries, then extend the requirements"]],
    quiz: ["A digit-counting exercise treats 0 as one digit. What input must appear in the first tests?", ["10", "0", "1000"], "A loop that runs only while n > 0 might incorrectly give zero digits for this value."],
    task: ["Find the largest digit and count it", "Read a nonnegative integer. Print its largest digit and how often that digit occurs. Zero has one digit.", "Take the remainder after dividing by 10. Reset the frequency to 1 whenever you find a new maximum.", "5155 → 5 3, 406 → 6 1, 222 → 2 3, 0 → 0 1."]
  },
  "12": {
    visual: ["Add a student", ["Read the ID and score", "Does the ID already exist?", "Yes · reject and keep the old record", "No · validate the score, then add"]],
    quiz: ["Duplicates are rejected. S01 has score 8. What score should lookup return after attempting to add S01 with score 9?", ["8", "9", "17"], "The rejected operation leaves the old record unchanged."],
    task: ["Acceptance tests for the first release", "Implement add, find and a record count. Reject blank IDs, duplicates and scores outside 0–10.", "Validate before changing records. Test successful and unsuccessful operations.", "Add S01:8, try S01:9 and S02:11. Find S01 → 8; S02 missing; count → 1."]
  },
  "13": {
    visual: ["Learning with a tutor", ["Try the exercise and save the smallest failure", "Ask for a hint with evidence", "Fix it, retest and explain"]],
    quiz: ["What should you provide when asking for a debugging hint?", ["Only the lesson name", "A request to rewrite everything", "Small input, expected and actual outputs, and relevant code"], "The evidence narrows the investigation and helps test a hypothesis."],
    task: ["Ask for a verifiable hint", "Choose an array bug. Write a prompt that asks for a hint, fix it yourself, retest and explain what happened.", "State an initial hypothesis and a test that could disprove it. Use fictional data.", "If [8] gives −1 when searching for the first value ≥ 8, inspect the condition and the first loop iteration."]
  },
  "big-o": {
    visual: ["Inspected cells when searching for the last element", ["8 items · linear", "8 items · binary", "16 items · linear", "16 items · binary"], "Cells"],
    quiz: ["How does the number of inspected cells change for binary search when the input grows from 8 to 16?", ["4 to 8", "4 to 5", "Stays at 4"], "Each step discards about half the search area. Doubling the input adds one step here."],
    task: ["Measure a missing target", "Count inspected cells when looking for 99 in the sorted array 1 to 16. Compare with targets 16 and 8.", "Round the midpoint down and keep an inclusive interval [lo, hi].", "99 and 16 both take 16 linear and 5 binary steps. Target 8 takes 8 and 1."]
  },
  "array-list": {
    visual: ["Insert into a fixed-capacity array", ["Check that the insertion index is valid", "Is there a free slot?", "Yes · shift right and write the value", "No · report full"]],
    quiz: ["With free capacity and [12, 7, 25], how many items shift when 18 is inserted at index 0?", ["1", "2", "3"], "All three existing elements shift one position right."],
    task: ["Compare prepending", "Record the array and list after prepending 4 then 9 to [1, 2, 3]. Count the array shifts.", "Draw five array slots with no space before the first element.", "[9, 4, 1, 2, 3]. The array shifts 3 + 4 = 7 items. The linked list shifts none."]
  },
  "stack-queue": {
    visual: ["Process an item in a queue", ["Read the front item", "Remove it for processing", "Advance the front to the next arrival"]],
    quiz: ["Enqueue A, B, C, remove one, then enqueue D. What does the next removal return?", ["B", "C", "D"], "FIFO leaves B, C, D after A is removed and D is added."],
    task: ["Compare two logs", "For an empty stack and queue, apply add A, add B, remove, add C, remove. Record the two results for each.", "Mark the front and the top after each operation.", "The stack returns B then C. The queue returns A then B."]
  },
  "hash": {
    visual: ["Frequency of each key", ["Key 7", "Key 12", "Key 25"], "Occurrences"],
    quiz: ["A five-slot table uses key % 5. Slot 2 holds 7 and slot 3 is free. Where does linear probing insert 12?", ["Slot 0", "Slot 2", "Slot 3"], "12 hashes to 2, but that slot has a different key, so probing tries 3."],
    task: ["Trace collisions", "Starting with five empty slots, insert 4, 9, 14 and 19 using linear probing.", "Wrap to slot 0 after slot 4. Write each probed index.", "Slots 0 to 4 contain 9, 14, 19, empty, 4."]
  },
  "tree": {
    visual: ["One step of BST lookup", ["Compare the target with the current node", "Equal to the node’s key?", "Yes · found", "No · take the left branch if smaller, right if larger"]],
    quiz: ["In the illustrated tree, which path finds key 6?", ["8 → 10 → 14", "8 → 3 → 6", "8 → 3 → 1"], "6 is smaller than 8, then larger than 3, so go left and then right."],
    task: ["Recognize a skewed tree", "Insert 1, 2, 3, 4, 5 into an empty BST. Draw it and count the nodes inspected to find 5.", "Each new key is greater than every existing key.", "Path 1 → 2 → 3 → 4 → 5 visits 5 nodes. Height in edges is 4."]
  },
  "heap-graph": {
    visual: ["BFS distances from A in the example graph", ["A", "B", "C", "D", "E"], "Edges"],
    quiz: ["Add an edge A–D. How many edges are now needed on the shortest route from A to E?", ["1", "2", "3"], "A–D–E uses two edges, and A is still not adjacent to E."],
    task: ["Trace a min-heap removal", "For [1, 3, 2, 7, 5, 4, 6], trace the swaps after moving 6 to the root and record the final array.", "Compare against the smaller child first. A lone child is the only candidate.", "Swap 6 with 2, then with 4. The resulting heap is [2, 3, 4, 7, 5, 6]."]
  },
  "sort-search": {
    visual: ["Narrow the range in binary search", ["Keep the candidate index range", "Compare the middle item against the target", "Discard the impossible half and repeat if items remain"]],
    quiz: ["Which algorithm immediately works for a lookup in any unsorted array?", ["Linear search", "Binary search", "Binary lower bound"], "A linear scan can inspect each item without assuming an order."],
    task: ["Preserve original indices", "For [5, 2, 5, 1], form (value, original index) pairs. Sort stably by value and find the first 5 in the sorted array.", "Equal values keep original order. Start indices at 0.", "Pairs: (1, 3), (2, 1), (5, 0), (5, 2). Found at sorted index 2 with original index 0."]
  },
  "du-an": {
    visual: ["Process the next scheduled task", ["Read the priority queue front", "Is the task still active in the lookup table?", "Yes · process and update status", "No · skip and try the next item"]],
    quiz: ["A arrives before B and both have the same priority. What extra key guarantees that A runs first?", ["Machine name", "Number of cancellations", "Arrival sequence number"], "The pair (priority, arrival order) handles ties in FIFO order."],
    task: ["Trace commands before coding", "Add A at priority 2, B at 1 and C at 1. Cancel B, re-add it at 3, and record three NEXT results.", "Use a separate arrival number for each insertion to skip stale copies.", "NEXT returns C, A, B. The fourth NEXT reports an empty queue."]
  }
};
