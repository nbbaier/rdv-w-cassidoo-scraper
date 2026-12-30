# Enrichment review packet

Built 2026-12-30 from the dry run completed 2026-12-30T02:44:49.956Z. Nothing has been written to any Question file.

The dry run covered all **489 Questions** with **0 failures**. 9 Questions needed fresh inference (the ones added since October 31); the rest came from the response cache. This packet replaces the October [review checkpoint](review.md) as the thing to read; [results.md](results.md) and [results.json](results.json) hold the full scores.

## What I need from you

About an hour, in this order:

1. **Title fixes.** Read the [suggested fixes](#suggested-title-fixes) and say which to apply. Then skim [all titles](#all-titles) and name any other you would not want beside Cassidy's name. Hand edits stick: the enrichment pass never replaces a valid existing title.
2. **Threshold.** Pick 0.5, 0.6 or 0.7 from the [comparison](#threshold-comparison). I recommend 0.6.
3. **Approve.** Reply "approved, threshold X" in the thread, plus any title changes.

**Choose a threshold, not a vocabulary.** If a [definition](#the-26-topic-definitions) looks wrong, note it and it becomes a January issue. Changing a definition discards every cached score and forces a second review. Topics are optional, so an untagged Question simply shows no chip.

## Threshold comparison

A Topic is assigned when its score is at or above the threshold, up to three per Question. All three columns come from the same stored scores.

| | 0.5 | **0.6** | 0.7 |
| --- | ---: | ---: | ---: |
| Questions with at least one Topic | 460 (94.1%) | 443 (90.6%) | 416 (85.1%) |
| Questions left untagged | 29 | 46 | 73 |
| Questions where more than three Topics qualify | 22 | 11 | 3 |
| Topic assignments in total | 870 | 755 | 613 |
| Average Topics per tagged Question | 1.89 | 1.70 | 1.47 |

Moving from 0.6 to 0.5 changes the Topics on 101 Questions, and moving to 0.7 changes 128. The acceptance test for this launch needs at least 80% of Questions tagged, which all three values meet.

**Why 0.6.** Going to 0.5 tags 17 more Questions, but most of the 115 extra assignments land on Questions that already have a Topic, and the number of crowded Questions doubles. Going to 0.7 leaves 27 more Questions with no Topic at all. 29 of the 46 Questions untagged at 0.6 stay untagged at 0.5 too, so the lower value does not rescue most of them.

## Suggested title fixes

I read all 489 proposed titles. 12 are worth changing; the first four are casing only. The suggestions are mine, written from the Question bodies.

| Question | Proposed | Suggested | Why |
| --- | --- | --- | --- |
| [2017-12-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-12-18/) | Print a christmas tree with N rows | Print a Christmas tree with N rows | Lower-case proper noun |
| [2020-09-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-09-14/) | Longest fibonacci-like subsequence in an array | Longest Fibonacci-like subsequence in an array | Lower-case proper noun |
| [2022-08-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-08-22/) | Format a markdown table by column width | Format a Markdown table by column width | Lower-case proper noun |
| [2024-09-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-09-16/) | Count scoring combinations in american football | Count scoring combinations in American football | Lower-case proper noun |
| [2018-09-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-09-06/) | Contributing to open source despite misused projects | Contributing to open source used against your values | "Misused" is not what the question says; it asks about projects that contradict your values |
| [2023-12-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-12-11/) | Majority element or parity | Majority element, or majority odd or even | "Parity" hides the fallback the question asks for |
| [2023-06-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-06-05/) | Pie pieces needed to buy | Number of pies to buy for a hungry group | Reads awkwardly |
| [2022-10-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-10-03/) | Fibonacci-like sequence generator with extra credit | Generate a Fibonacci-like sequence from two integers | "With extra credit" describes the newsletter, not the task |
| [2025-09-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-09-08/) | Neighbor sum array total | Sum of an array's neighbor sums | Hard to parse |
| [2019-08-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-08-28/) | Special bags weight packing problem | Minimum 3 kg bags to carry all weights | "Special bags" says nothing without the body |
| [2023-04-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-04-03/) | Self-describing source length in English words | Program that prints its own length in English words | Hard to parse |
| [2017-11-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-11-06/) | Addg: sum until empty invocation | Add across invocations until an empty call | "Addg" is the function's name, capitalised as if it were a word |

Two titles are fine but sit on Question bodies that look incomplete. That is an extraction problem, out of scope this week, and I will file it for January:

- [2017-09-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-09-10/), "Tasks as [taskName, numHours] pairs". The stored body is a fragment ("tasks which is an array of pairs…"), so the title can only describe the fragment.
- [2019-01-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-01-07/), "Pointers with inherited and abstract classes". The stored body holds the intro and the first of several sub-questions.

6 titles appear twice, each on a Question the newsletter repeated in a later year. I would leave them:

- "Power function for double base and int exponent": [2017-08-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-08-07/), [2018-09-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-09-26/)
- "Digit rearrangement divisibility check": [2018-01-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-01-08/), [2023-04-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-04-24/)
- "Phone keypad letter combinations": [2019-02-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-02-25/), [2021-11-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-11-29/)
- "Last non-repeating character in a string": [2019-05-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-05-21/), [2025-06-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-06-30/)
- "Longest increasing subsequence length": [2019-10-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-10-21/), [2024-07-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-07-15/)
- "Generate well-formed parentheses combinations": [2020-04-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-04-13/), [2021-09-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-09-13/)

## Questions left untagged at 0.6

46 Questions. The last column shows the two highest scores, so you can see which would gain a Topic at 0.5.

| Question | Title | Highest scores |
| --- | --- | --- |
| [2017-05-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-05-29/) | Menu item combinations within a wallet budget | arrays 0.42, math 0.26 |
| [2017-07-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-07-01/) | Design a weather app: endpoints, UI, polling, and tech | geometry 0.09, data-structures 0.09 |
| [2017-08-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-08-11/) | Menu combinations within a budget | math 0.25, searching 0.20 |
| [2017-08-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-08-19/) | Print asterisk exactly 20 times with one character change | parsing 0.12, simulation 0.09 |
| [2017-10-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-10-30/) | Curried multiply function in JavaScript | math 0.39, recursion 0.37 |
| [2017-11-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-11-06/) | Addg: sum until empty invocation | math 0.30, recursion 0.21 |
| [2017-12-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-12-18/) | Print a christmas tree with N rows | strings 0.40, stacks-queues 0.27 |
| [2018-01-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-01-15/) | Rectangle from four given side lengths | geometry 0.54, math 0.37 |
| [2018-03-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-03-06/) | Visualize the ISS's current location | geometry 0.38, dates-times 0.12 |
| [2018-07-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-07-10/) | Print all subsets of a set | strings 0.45, recursion 0.31 |
| [2018-09-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-09-06/) | Contributing to open source despite misused projects | strings 0.05, searching 0.05 |
| [2018-10-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-10-29/) | Find all pairs summing to a target | searching 0.52, arrays 0.51 |
| [2018-12-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-12-03/) | CSS centering and edge-positioning utility classes | parsing 0.10, geometry 0.07 |
| [2019-01-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-01-07/) | Pointers with inherited and abstract classes | linked-lists 0.15, data-structures 0.14 |
| [2019-02-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-02-05/) | Explaining functional vs object-oriented programming | recursion 0.07, data-structures 0.05 |
| [2019-05-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-05-01/) | Click outside detector | geometry 0.35, trees 0.18 |
| [2019-06-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-06-12/) | Convert hex color codes to RGB | parsing 0.58, math 0.55 |
| [2019-06-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-06-25/) | High-level vs low-level programming languages | parsing 0.07, data-structures 0.04 |
| [2019-11-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-11-11/) | Implement basic logic gates in a program | bit-manipulation 0.43, math 0.19 |
| [2019-12-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-12-02/) | Day of week with offset | strings 0.60, dates-times 0.51 |
| [2020-03-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-03-16/) | Build with a free COVID-19 API | parsing 0.14, searching 0.13 |
| [2020-03-31](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-03-31/) | Broken calculator minimum operations | math 0.57, simulation 0.38 |
| [2020-07-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-07-06/) | Draggable button that changes background color with distance | geometry 0.48, math 0.23 |
| [2021-06-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-06-07/) | Product of three numbers with duplicates excluded | math 0.54, numbers 0.16 |
| [2021-06-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-06-14/) | Print an asterisk arrow in a direction | strings 0.42, matrices 0.24 |
| [2021-06-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-06-21/) | Draw an ASCII art cube of height x | strings 0.50, geometry 0.44 |
| [2021-06-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-06-28/) | Design a Pride flag in any medium | geometry 0.16, matrices 0.14 |
| [2021-08-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-08-23/) | Finding top GitHub repos using navigator.sendBeacon | searching 0.54, strings 0.18 |
| [2021-11-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-11-01/) | Finding GitHub repos depending on React ^17.0.2 | searching 0.38, parsing 0.18 |
| [2021-12-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-12-13/) | Generate a Christmas tree from an integer height | strings 0.60, math 0.19 |
| [2022-05-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-05-09/) | Splitting vacation expenses among friends | math 0.32, hash-maps 0.25 |
| [2022-09-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-09-05/) | Generator function for a numeric range | intervals 0.34, math 0.22 |
| [2022-09-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-09-19/) | Calculate GPA from letter grades | math 0.48, arrays 0.47 |
| [2023-02-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-02-13/) | Print 0 to 100 without digits 1-9 | numbers 0.52, math 0.34 |
| [2023-03-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-03-20/) | Convert colors between HEX, RGB, and HSL | math 0.58, parsing 0.54 |
| [2023-06-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-06-19/) | Maximum depth of JSON data | parsing 0.55, arrays 0.46 |
| [2023-09-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-09-25/) | Pokémon type matchup function | strings 0.25, games 0.25 |
| [2024-02-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-02-05/) | ASCII honeycomb shape generator | strings 0.55, geometry 0.52 |
| [2024-02-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-02-12/) | Generator that yields values in a range | intervals 0.29, math 0.17 |
| [2024-04-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-04-22/) | Print an asterisk arrow by direction | strings 0.51, geometry 0.31 |
| [2025-03-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-03-17/) | Cribbage hand scoring function | games 0.52, arrays 0.47 |
| [2025-05-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-05-19/) | Draw an ASCII art cube of height n | strings 0.48, geometry 0.44 |
| [2025-07-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-07-21/) | Minimum keyboard assembly time with arrival delays | arrays 0.59, sorting 0.46 |
| [2026-04-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-04-06/) | Perrin number combinations summing to target | math 0.52, arrays 0.44 |
| [2026-12-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-12-07/) | Seven-segment countdown starting digits | numbers 0.55, strings 0.43 |
| [2026-12-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-12-14/) | Maximum simultaneous lantern lit time | arrays 0.48, searching 0.34 |

## Questions where more than three Topics qualify at 0.6

11 Questions. The three highest scores are kept and the rest dropped.

| Question | Title | Kept | Dropped |
| --- | --- | --- | --- |
| [2017-04-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-04-21/) | Go board data structure and piece placement | data-structures, games, matrices | simulation 0.63 |
| [2017-07-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-07-24/) | Hangman game functions and data structures | games, strings, data-structures | simulation 0.64 |
| [2017-11-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-11-20/) | Split text file into sentences and words 2D array | arrays, strings, parsing | matrices 0.60 |
| [2019-01-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-01-29/) | Boggle word search in a letter grid | matrices, arrays, searching | strings 0.76 |
| [2021-05-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-05-24/) | Two-player Connect Four with win detection | games, matrices, arrays | simulation 0.77 |
| [2022-02-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-02-07/) | Word search in a 2D letter grid | matrices, arrays, searching | strings 0.65 |
| [2022-05-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-05-23/) | Shortest path from start to end in grid with walls | matrices, searching, graphs | arrays 0.65 |
| [2024-12-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-12-16/) | White elephant gift exchange game simulator class | games, simulation, data-structures | probability 0.71 |
| [2025-01-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-01-27/) | Find all anagram start indices in a string | strings, sliding-window, arrays | searching 0.67 |
| [2025-07-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-07-14/) | Vim cursor navigation over multi-line string | simulation, strings, parsing | matrices 0.61 |
| [2026-10-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-10-05/) | Zombie grid infection spread time | matrices, arrays, graphs | simulation 0.61 |

## All titles

Each date links to the live page. Topics are the ones assigned at 0.6. A dagger (†) marks a title with a suggested fix above.

### 2017

| Question | Title | Topics |
| --- | --- | --- |
| [2017-04-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-04-01/) | Convert numbers 1 to 1000 to Roman numerals | math, numbers |
| [2017-04-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-04-07/) | Postfix calculator function | parsing, strings, stacks-queues |
| [2017-04-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-04-15/) | Check if two strings are anagrams | strings |
| [2017-04-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-04-21/) | Go board data structure and piece placement | data-structures, games, matrices |
| [2017-05-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-05-01/) | Queue implemented using two stacks | stacks-queues, data-structures |
| [2017-05-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-05-07/) | Sort a stack: smallest vs largest on top | stacks-queues, sorting |
| [2017-05-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-05-14/) | First duplicate character in a string | strings |
| [2017-05-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-05-20/) | Rotate an array by n places | arrays |
| [2017-05-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-05-29/) | Menu item combinations within a wallet budget |  |
| [2017-06-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-06-05/) | Pattern matching with one-to-one substring mapping | strings |
| [2017-06-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-06-12/) | Implement card and deck classes with shuffle | data-structures, sorting |
| [2017-06-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-06-17/) | Print n rows of Pascal's Triangle | math |
| [2017-06-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-06-24/) | Reverse vowels in a string | strings |
| [2017-07-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-07-01/) | Design a weather app: endpoints, UI, polling, and tech |  |
| [2017-07-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-07-10/) | Fraction of positive, negative, and zero integers | arrays, math |
| [2017-07-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-07-15/) | Print a golden spiral from a Fibonacci number | math |
| [2017-07-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-07-24/) | Hangman game functions and data structures | games, strings, data-structures |
| [2017-07-31](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-07-31/) | Median of multiple sorted integer arrays | arrays, searching |
| [2017-08-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-08-07/) | Power function for double base and int exponent | math |
| [2017-08-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-08-11/) | Menu combinations within a budget |  |
| [2017-08-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-08-19/) | Print asterisk exactly 20 times with one character change |  |
| [2017-08-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-08-28/) | Spiral matrix printing in constant space | matrices |
| [2017-09-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-09-05/) | Word counter without regex or split | strings, parsing |
| [2017-09-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-09-10/) | Tasks as [taskName, numHours] pairs | arrays |
| [2017-09-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-09-18/) | Minimum people bothered leaving a movie theater seat | matrices, math |
| [2017-09-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-09-25/) | Duplicate an array n times | arrays |
| [2017-10-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-10-01/) | Inverse kinematics: reachable arm target | geometry |
| [2017-10-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-10-09/) | Implement a queue with push, pop, and peek | stacks-queues, data-structures |
| [2017-10-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-10-16/) | Majority element in a large sorted list | arrays, searching |
| [2017-10-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-10-23/) | Pick x numbers with pairwise differences divisible by y | arrays, math |
| [2017-10-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-10-30/) | Curried multiply function in JavaScript |  |
| [2017-11-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-11-06/) | Addg: sum until empty invocation † |  |
| [2017-11-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-11-20/) | Split text file into sentences and words 2D array | arrays, strings, parsing |
| [2017-11-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-11-27/) | Find the unique number in a list of duplicates | arrays |
| [2017-12-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-12-04/) | Find all zero-sum pairs in an array | arrays |
| [2017-12-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-12-11/) | Sort a stack of integers using another stack | stacks-queues, sorting |
| [2017-12-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2017-12-18/) | Print a christmas tree with N rows † |  |

### 2018

| Question | Title | Topics |
| --- | --- | --- |
| [2018-01-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-01-02/) | Digits that divide a number | numbers, math |
| [2018-01-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-01-08/) | Digit rearrangement divisibility check | numbers, math, arrays |
| [2018-01-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-01-15/) | Rectangle from four given side lengths |  |
| [2018-01-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-01-22/) | Cut ropes to the shortest length | arrays |
| [2018-01-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-01-30/) | Print a Fibonacci triangle | math |
| [2018-02-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-02-06/) | Reverse a stack using recursion | stacks-queues, recursion |
| [2018-02-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-02-12/) | Max of first array times min of second | arrays, searching |
| [2018-02-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-02-19/) | Minimum pairwise difference in an unsorted array | arrays |
| [2018-02-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-02-26/) | Check two strings for a common substring | strings |
| [2018-03-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-03-06/) | Visualize the ISS's current location |  |
| [2018-03-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-03-12/) | Rectangle overlap area | geometry |
| [2018-03-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-03-19/) | Laundromat washing machine data structure | data-structures |
| [2018-03-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-03-26/) | Reverse the diagonals of a square matrix | matrices, arrays |
| [2018-04-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-04-02/) | Count islands in a grid | matrices, graphs |
| [2018-04-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-04-09/) | Delete array elements greater than n | arrays |
| [2018-04-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-04-17/) | Count palindromes in a sentence | strings |
| [2018-04-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-04-23/) | Even or odd check without modulus operator | numbers, math |
| [2018-05-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-05-01/) | Sort an array using a stack | stacks-queues, sorting, arrays |
| [2018-05-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-05-08/) | Data structures for implementing Monopoly | data-structures, games, simulation |
| [2018-05-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-05-14/) | Implement charAt and contains efficiently | strings, searching |
| [2018-05-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-05-29/) | Sum of k times k factorial | math |
| [2018-06-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-06-04/) | Reverse a queue recursively | recursion, stacks-queues |
| [2018-06-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-06-12/) | Reversing a queue | stacks-queues |
| [2018-06-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-06-25/) | Trapping rain water on an elevation map | arrays |
| [2018-07-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-07-05/) | Longest number in a string | strings, parsing |
| [2018-07-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-07-10/) | Print all subsets of a set |  |
| [2018-07-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-07-16/) | Count squares in a rectangle | math, geometry |
| [2018-07-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-07-24/) | Remove leading zeros from an int array | arrays |
| [2018-07-31](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-07-31/) | Merge n sorted arrays | arrays |
| [2018-08-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-08-07/) | Determine tic-tac-toe winner | games, matrices |
| [2018-08-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-08-27/) | Find a path through a 2D maze with backtracking | matrices, searching, graphs |
| [2018-09-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-09-06/) | Contributing to open source despite misused projects † |  |
| [2018-09-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-09-13/) | Top three highest test scores from a list | arrays, sorting |
| [2018-09-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-09-26/) | Power function for double base and int exponent | math |
| [2018-10-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-10-04/) | Implement a circular linked list | linked-lists, data-structures, arrays |
| [2018-10-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-10-12/) | Remove excess parentheses from a string | strings, stacks-queues, parsing |
| [2018-10-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-10-22/) | Numbers below n that are products of distinct primes | math, numbers, arrays |
| [2018-10-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-10-29/) | Find all pairs summing to a target |  |
| [2018-11-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-11-07/) | Balanced digit frequency in a number | numbers, math |
| [2018-12-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-12-03/) | CSS centering and edge-positioning utility classes |  |
| [2018-12-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-12-11/) | Reverse middle words of a string | strings |
| [2018-12-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-12-18/) | Longest run of 1s with one swap | strings |
| [2018-12-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2018-12-24/) | Compare a^b and b^a without built-in exponentiation | math |

### 2019

| Question | Title | Topics |
| --- | --- | --- |
| [2019-01-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-01-07/) | Pointers with inherited and abstract classes |  |
| [2019-01-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-01-14/) | Numbers below n with digits 1 or 5 | numbers, math |
| [2019-01-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-01-22/) | Repeated string divisibility check | strings |
| [2019-01-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-01-29/) | Boggle word search in a letter grid | matrices, arrays, searching |
| [2019-02-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-02-05/) | Explaining functional vs object-oriented programming |  |
| [2019-02-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-02-13/) | Minimum insertions to make a string a palindrome | strings |
| [2019-02-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-02-20/) | First index to remove for an odd sum | arrays |
| [2019-02-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-02-25/) | Phone keypad letter combinations | strings |
| [2019-03-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-03-12/) | Spiral traversal of a 2D array | matrices, arrays |
| [2019-03-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-03-21/) | Numbers below n that are perfect squares and cubes | math, numbers |
| [2019-03-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-03-28/) | Trailing zeroes in base 16 factorial | math, numbers |
| [2019-04-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-04-02/) | Maximum parenthesis depth or -1 if unbalanced | strings, parsing, stacks-queues |
| [2019-04-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-04-16/) | Sort strings by custom alphabet order | sorting, strings, arrays |
| [2019-04-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-04-24/) | Clock app showing Swatch Internet Time | dates-times |
| [2019-05-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-05-01/) | Click outside detector |  |
| [2019-05-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-05-07/) | Star polygon interior angles by point count | geometry, math |
| [2019-05-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-05-14/) | Pairs with odd sum across two arrays | arrays |
| [2019-05-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-05-21/) | Last non-repeating character in a string | strings |
| [2019-05-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-05-28/) | Integer division without division or modulo operators | math |
| [2019-06-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-06-05/) | Maximum range between two elements in an array | arrays |
| [2019-06-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-06-12/) | Convert hex color codes to RGB |  |
| [2019-06-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-06-25/) | High-level vs low-level programming languages |  |
| [2019-07-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-07-05/) | Number of ways to get a sum with dice | dynamic-programming, math |
| [2019-07-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-07-10/) | Matching strings with dot and star wildcards | strings, regex, parsing |
| [2019-07-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-07-18/) | Palindromes formed by rearranging a string | strings |
| [2019-07-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-07-30/) | Minimum platforms for train arrivals and departures | arrays, intervals |
| [2019-08-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-08-08/) | Validate triangle side lengths | math |
| [2019-08-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-08-15/) | Minimum repeats of string to contain substring | strings |
| [2019-08-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-08-28/) | Special bags weight packing problem † | arrays |
| [2019-09-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-09-05/) | Check if an array follows a given ordering | arrays, sorting |
| [2019-09-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-09-12/) | Minimum jumps to reach the array end | arrays |
| [2019-09-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-09-20/) | Implement square root without exponentiation | math |
| [2019-10-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-10-10/) | Count even-sum sequences of length n | math |
| [2019-10-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-10-21/) | Longest increasing subsequence length | arrays |
| [2019-10-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-10-28/) | Find missing numbers in an ordered integer list | arrays |
| [2019-11-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-11-04/) | Maximum path sum in a binary tree | trees, graphs |
| [2019-11-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-11-11/) | Implement basic logic gates in a program |  |
| [2019-11-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-11-18/) | Implement a substring function | strings |
| [2019-11-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-11-25/) | Implement rock, paper, scissors | games, simulation |
| [2019-12-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-12-02/) | Day of week with offset |  |
| [2019-12-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-12-09/) | Parse a JSON string into an object | parsing, strings |
| [2019-12-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-12-16/) | Generate binary numbers 1 to N with a queue | stacks-queues, bit-manipulation, numbers |
| [2019-12-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-12-23/) | Build the game Snake | games, simulation |
| [2019-12-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2019-12-30/) | Singleton pattern: definition and implementation | data-structures |

### 2020

| Question | Title | Topics |
| --- | --- | --- |
| [2020-01-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-01-06/) | Implement array.filter() by hand | arrays |
| [2020-01-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-01-13/) | Sum of all n-digit palindromes | math, numbers |
| [2020-01-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-01-20/) | Check if a number is a factorial | math, numbers |
| [2020-01-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-01-27/) | Hello world without repeated characters | strings |
| [2020-02-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-02-04/) | Minimum removals to make a string an even word | strings |
| [2020-02-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-02-10/) | Point inside triangle check | geometry, arrays |
| [2020-02-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-02-18/) | Build a typing speed test or game | strings |
| [2020-02-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-02-24/) | Build an event emitter with on, emit, removeListener | data-structures |
| [2020-03-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-03-01/) | Representing integers using a single digit | math, numbers |
| [2020-03-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-03-09/) | Mean, median, and mode of an integer array | arrays, math |
| [2020-03-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-03-16/) | Build with a free COVID-19 API |  |
| [2020-03-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-03-24/) | Compress sorted characters in-place | arrays, strings |
| [2020-03-31](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-03-31/) | Broken calculator minimum operations |  |
| [2020-04-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-04-06/) | Compare strings with backspace characters | strings, parsing, simulation |
| [2020-04-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-04-13/) | Generate well-formed parentheses combinations | strings |
| [2020-04-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-04-20/) | Maximum points on a single straight line | geometry |
| [2020-04-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-04-27/) | Implement a circular queue | data-structures, stacks-queues |
| [2020-05-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-05-04/) | Words typed using one keyboard row | strings, arrays |
| [2020-05-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-05-11/) | Check if two numbers are in golden ratio | math |
| [2020-05-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-05-18/) | Design a simplified Twitter news feed | data-structures |
| [2020-05-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-05-25/) | Simple text editor with append, delete, and undo | strings, data-structures |
| [2020-06-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-06-01/) | Check if a number is a power of two | math, numbers |
| [2020-06-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-06-08/) | Count set bits in binary representation | bit-manipulation, numbers |
| [2020-06-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-06-15/) | Build a fixed list combobox | strings |
| [2020-06-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-06-22/) | Running medians of array prefixes | arrays |
| [2020-06-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-06-29/) | Longest alternating vowel-consonant subsequence | strings |
| [2020-07-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-07-06/) | Draggable button that changes background color with distance |  |
| [2020-07-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-07-13/) | Insert a node into a sorted linked list | linked-lists, arrays, data-structures |
| [2020-07-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-07-20/) | Convert decimal to irreducible fraction | math, numbers |
| [2020-07-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-07-27/) | Generate valid IPv4 addresses from digit string | strings, parsing, numbers |
| [2020-08-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-08-03/) | Sort strings by distinct character count | sorting, strings, arrays |
| [2020-08-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-08-10/) | Arranging lions, tigers, leopards, and panthers | math, dynamic-programming |
| [2020-08-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-08-17/) | Move zeros to the end of an array | arrays |
| [2020-08-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-08-24/) | Count character occurrences in a string | strings, searching |
| [2020-08-31](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-08-31/) | Best day to buy and sell stock | arrays |
| [2020-09-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-09-07/) | Convert a sentence into Pig Latin | strings |
| [2020-09-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-09-14/) | Longest fibonacci-like subsequence in an array † | arrays |
| [2020-09-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-09-21/) | Asteroid collision simulation | arrays, simulation, stacks-queues |
| [2020-09-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-09-28/) | Pizza slices needed for a group | arrays |
| [2020-10-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-10-05/) | Minimum value in a rotated sorted array | arrays, searching |
| [2020-10-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-10-12/) | Parse a basic Lisp-like expression | parsing, strings |
| [2020-10-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-10-19/) | Validate HTML-like tags in a string | parsing, strings, stacks-queues |
| [2020-10-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-10-26/) | Sort integers by count of set bits | arrays, sorting, bit-manipulation |
| [2020-11-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-11-02/) | Jump to the end without hitting obstacles | arrays |
| [2020-11-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-11-09/) | Counting playlists with song repeat constraints | dynamic-programming |
| [2020-11-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-11-16/) | Count special pairs of equal integers in an array | arrays |
| [2020-11-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-11-23/) | Perfect square check without built-in sqrt | searching, math, numbers |
| [2020-11-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-11-30/) | Count pairs with a given difference | arrays |
| [2020-12-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-12-07/) | Multiply two numeric strings | strings, numbers, math |
| [2020-12-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-12-14/) | Remove folder from filesystem list | arrays |
| [2020-12-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-12-21/) | Visible stories within a 24-hour window | dates-times, intervals |
| [2020-12-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2020-12-28/) | Find first occurrence of 2020 in binary-like string | strings, searching |

### 2021

| Question | Title | Topics |
| --- | --- | --- |
| [2021-01-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-01-04/) | IoT mesh network signal toggle check | geometry, graphs |
| [2021-01-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-01-11/) | Largest rectangle of 1s in binary matrix | matrices |
| [2021-01-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-01-18/) | Design a hashmap without built-in libraries | hash-maps, data-structures |
| [2021-01-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-01-25/) | Rotate an n x n array 90 degrees in place | matrices, arrays |
| [2021-02-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-02-01/) | Remove outdated stock entries from queue | stacks-queues, arrays |
| [2021-02-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-02-08/) | ProductList class: add and product of last m | data-structures, arrays |
| [2021-02-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-02-15/) | Word break: all possible sentences from a dictionary | strings |
| [2021-02-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-02-22/) | Minimum deletions to remove adjacent duplicates | strings |
| [2021-03-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-03-01/) | Paint cans needed for a room | geometry, math |
| [2021-03-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-03-08/) | Valid tic-tac-toe board position check | games, matrices, arrays |
| [2021-03-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-03-15/) | Pascal's Triangle row by index | arrays, math |
| [2021-03-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-03-22/) | Largest number from two digit arrays | arrays, numbers |
| [2021-03-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-03-29/) | Validate a numeric string | strings, parsing, numbers |
| [2021-04-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-04-05/) | Nth super ugly number from prime array | math, arrays |
| [2021-04-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-04-12/) | Can n plants fit in a garden without touching | arrays |
| [2021-04-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-04-19/) | Move zeroes to end of array | arrays |
| [2021-04-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-04-26/) | Rotate brackets into a balanced string | strings |
| [2021-05-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-05-03/) | Round real numbers toward zero | math |
| [2021-05-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-05-10/) | Same digits in n and n cubed | numbers, math |
| [2021-05-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-05-17/) | First available meeting slot across people | intervals, arrays, dates-times |
| [2021-05-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-05-24/) | Two-player Connect Four with win detection | games, matrices, arrays |
| [2021-05-31](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-05-31/) | Return all prefixes of a list | arrays |
| [2021-06-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-06-07/) | Product of three numbers with duplicates excluded |  |
| [2021-06-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-06-14/) | Print an asterisk arrow in a direction |  |
| [2021-06-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-06-21/) | Draw an ASCII art cube of height x |  |
| [2021-06-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-06-28/) | Design a Pride flag in any medium |  |
| [2021-07-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-07-05/) | Shifted keyboard input translation | strings |
| [2021-07-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-07-12/) | Check if IPv4 address is in CIDR range | parsing |
| [2021-07-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-07-19/) | Count subarrays with sum equal to n | arrays |
| [2021-07-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-07-26/) | Trailing zeros in factorial | math, numbers |
| [2021-08-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-08-02/) | Minimum 7s to equalize 3x3 row and column sums | matrices, arrays, math |
| [2021-08-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-08-09/) | Minesweeper grid generation from mine positions | matrices, games |
| [2021-08-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-08-16/) | Longest palindromic substring | strings |
| [2021-08-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-08-23/) | Finding top GitHub repos using navigator.sendBeacon |  |
| [2021-08-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-08-30/) | Longest common prefix in an array of strings | strings, arrays |
| [2021-09-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-09-06/) | Multiply two numeric strings without integer conversion | strings, numbers, math |
| [2021-09-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-09-13/) | Generate well-formed parentheses combinations | strings |
| [2021-09-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-09-20/) | Parse HTML tags and attributes from a string | parsing, strings |
| [2021-09-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-09-27/) | Count parenthesizations that evaluate to true | strings, dynamic-programming, parsing |
| [2021-10-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-10-04/) | Distinct combinations with repetition of length x | arrays |
| [2021-10-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-10-11/) | Odious number check in binary | bit-manipulation, numbers, math |
| [2021-10-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-10-18/) | Reorder array objects by index array | arrays, sorting |
| [2021-10-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-10-25/) | Longest palindrome with wildcard characters | strings |
| [2021-11-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-11-01/) | Finding GitHub repos depending on React ^17.0.2 |  |
| [2021-11-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-11-08/) | Find local peak indices in an integer array | arrays, searching |
| [2021-11-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-11-15/) | Regex search for private keys and tokens in JS files | regex, searching, strings |
| [2021-11-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-11-22/) | Group anagrams together in separate arrays | strings, arrays |
| [2021-11-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-11-29/) | Phone keypad letter combinations | strings |
| [2021-12-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-12-06/) | Wrapping paper order for boxes | geometry, math |
| [2021-12-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-12-13/) | Generate a Christmas tree from an integer height |  |
| [2021-12-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-12-20/) | Design a white elephant gift exchange data structure | data-structures, games, simulation |
| [2021-12-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2021-12-27/) | Fireworks firing order with no repeated colors | arrays, sorting |

### 2022

| Question | Title | Topics |
| --- | --- | --- |
| [2022-01-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-01-03/) | Shortest path between connected points | graphs, arrays |
| [2022-01-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-01-10/) | Letter case permutations of a string | strings |
| [2022-01-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-01-17/) | Wordle guess emoji feedback function | strings, games |
| [2022-01-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-01-24/) | Count and locate palindromes across three files | strings, searching |
| [2022-01-31](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-01-31/) | Local time lookup by person and timezone | dates-times, arrays |
| [2022-02-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-02-07/) | Word search in a 2D letter grid | matrices, arrays, searching |
| [2022-02-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-02-14/) | Keyboard remote control word typing function | matrices, strings, simulation |
| [2022-02-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-02-21/) | Longest consecutive integer subsequence | arrays |
| [2022-02-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-02-28/) | Largest rectangle of 1s in a 2D grid | matrices, arrays |
| [2022-03-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-03-07/) | Implement a hashmap from scratch | hash-maps, data-structures |
| [2022-03-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-03-14/) | Rotate a Tetris block in a matrix | matrices |
| [2022-03-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-03-21/) | Smallest interval between times in a list | dates-times, arrays, intervals |
| [2022-03-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-03-28/) | Count items in closed compartments | strings, parsing |
| [2022-04-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-04-04/) | Equal strings with backspace and delete keys | strings, parsing, simulation |
| [2022-04-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-04-11/) | Interior angle size of a regular polygon | geometry, math |
| [2022-04-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-04-18/) | Largest sum subarray of fixed length | arrays, sliding-window |
| [2022-04-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-04-25/) | Merge overlapping intervals | intervals, arrays |
| [2022-05-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-05-02/) | Simple autocomplete for partial word matching | strings, searching |
| [2022-05-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-05-09/) | Splitting vacation expenses among friends |  |
| [2022-05-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-05-16/) | Maximize sum with unique elements from two arrays | arrays |
| [2022-05-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-05-23/) | Shortest path from start to end in grid with walls | matrices, searching, graphs |
| [2022-05-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-05-30/) | Checking all characters are unique in a string | strings |
| [2022-06-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-06-06/) | Coin combination summing to amount | arrays |
| [2022-06-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-06-13/) | Long text generator: repeat vowels by n | strings |
| [2022-06-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-06-20/) | Previous Fibonacci number or -1 | math |
| [2022-06-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-06-27/) | Longest dictionary word as subsequence of a string | strings |
| [2022-07-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-07-04/) | Rummikub tray and valid sets functions | games |
| [2022-07-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-07-11/) | Deep copy of linked list with random pointers | linked-lists, data-structures |
| [2022-07-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-07-18/) | Hide email local part with asterisks | strings, parsing |
| [2022-07-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-07-25/) | Find array intersection indices | arrays, linked-lists, searching |
| [2022-08-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-08-01/) | Count the 1 digits up to n | numbers, math |
| [2022-08-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-08-08/) | Swap every two adjacent nodes | arrays, linked-lists |
| [2022-08-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-08-15/) | Longest valid parentheses substring | strings, stacks-queues, parsing |
| [2022-08-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-08-22/) | Format a markdown table by column width † | strings, parsing |
| [2022-08-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-08-29/) | Testing a curried add function with variable arguments | recursion |
| [2022-09-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-09-05/) | Generator function for a numeric range |  |
| [2022-09-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-09-12/) | Bouncing DVD logo corner hit | geometry, simulation |
| [2022-09-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-09-19/) | Calculate GPA from letter grades |  |
| [2022-09-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-09-26/) | Ordinal suffix concatenation function | numbers, strings, math |
| [2022-10-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-10-03/) | Fibonacci-like sequence generator with extra credit † | arrays, math |
| [2022-10-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-10-10/) | Truncate words in a string to length n | strings |
| [2022-10-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-10-17/) | Toggling doors across multiple passes | simulation, math |
| [2022-10-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-10-24/) | Print balanced binary tree with n leaves | trees, data-structures |
| [2022-10-31](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-10-31/) | Print ASCII printable characters without built-ins | strings |
| [2022-11-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-11-07/) | Find all anti-divisors of a positive integer | math, numbers |
| [2022-11-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-11-14/) | Combine strings within a max length | strings, arrays |
| [2022-11-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-11-21/) | Draw slashes as a vertical connected line | strings |
| [2022-11-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-11-28/) | Validate chess piece moves on an 8x8 board | games, matrices, simulation |
| [2022-12-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-12-05/) | Catan board with no adjacent 6s and 8s | games, probability, graphs |
| [2022-12-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-12-12/) | Sum of integers within a rectangle in a 2D array | matrices, arrays, geometry |
| [2022-12-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-12-19/) | Capitalize consonants after vowels | strings, regex |
| [2022-12-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2022-12-26/) | Replace consecutive zero runs with their length | strings |

### 2023

| Question | Title | Topics |
| --- | --- | --- |
| [2023-01-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-01-02/) | Max-sum subarray of fixed length | arrays, sliding-window |
| [2023-01-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-01-09/) | Sum every second digit | numbers, math |
| [2023-01-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-01-16/) | Spin the wheel betting game | games, simulation, probability |
| [2023-01-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-01-23/) | Fill missing bits in truncated integer ranges | arrays |
| [2023-01-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-01-30/) | Generate nested arrays from 1 to index | arrays |
| [2023-02-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-02-06/) | Excel column name to number | strings, parsing, math |
| [2023-02-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-02-13/) | Print 0 to 100 without digits 1-9 |  |
| [2023-02-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-02-20/) | Minimum parentheses to balance a string | strings, parsing, stacks-queues |
| [2023-02-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-02-27/) | Repeating consecutive number groups | arrays |
| [2023-03-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-03-06/) | Scramble inner letters of words | strings |
| [2023-03-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-03-13/) | Fraction arithmetic with simplified results | math |
| [2023-03-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-03-20/) | Convert colors between HEX, RGB, and HSL |  |
| [2023-03-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-03-27/) | Roll dice from notation string | parsing, probability, strings |
| [2023-04-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-04-03/) | Self-describing source length in English words † | strings |
| [2023-04-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-04-10/) | Star polygon point angles | geometry, math |
| [2023-04-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-04-17/) | Maximum points on a single line | geometry |
| [2023-04-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-04-24/) | Digit rearrangement divisibility check | arrays, numbers, math |
| [2023-05-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-05-01/) | Remove leading and trailing zeroes from array | arrays |
| [2023-05-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-05-08/) | Sum of odd squares below n | math, numbers |
| [2023-05-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-05-15/) | Binary palindrome check for a number | bit-manipulation, numbers |
| [2023-05-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-05-22/) | Scrabble word score calculator | strings, games |
| [2023-05-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-05-29/) | Words typeable on one keyboard row | strings, arrays |
| [2023-06-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-06-05/) | Pie pieces needed to buy † | arrays |
| [2023-06-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-06-12/) | Trim array elements from front and back | arrays |
| [2023-06-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-06-19/) | Maximum depth of JSON data |  |
| [2023-06-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-06-26/) | Find missing letters in an alphabetic sequence | arrays, strings |
| [2023-07-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-07-03/) | Perfect squares whose reversals are also squares | math, numbers |
| [2023-07-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-07-10/) | Fully justify text to max width | strings, arrays |
| [2023-07-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-07-17/) | Group and sort non-space characters | strings, sorting |
| [2023-07-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-07-24/) | Best time to buy and sell stock | arrays |
| [2023-07-31](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-07-31/) | Valid anagram check | strings |
| [2023-08-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-08-07/) | Validate credit card numbers with Luhn algorithm | numbers, math |
| [2023-08-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-08-14/) | Faulty keyboard string reversal | strings, simulation |
| [2023-08-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-08-21/) | Guessing game with higher or lower hints | searching |
| [2023-08-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-08-28/) | Count and say sequence from digits | strings, arrays |
| [2023-09-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-09-04/) | Minimum-sum subarray of length k | arrays, sliding-window |
| [2023-09-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-09-11/) | Separate and sort even and odd integers | arrays, sorting |
| [2023-09-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-09-18/) | Build a staircase with n blocks | math |
| [2023-09-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-09-25/) | Pokémon type matchup function |  |
| [2023-10-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-10-02/) | Insert operators to reach target | numbers, math |
| [2023-10-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-10-09/) | Convert English number words to integer | parsing, strings, numbers |
| [2023-10-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-10-16/) | Determine if two strings are isomorphic | strings |
| [2023-10-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-10-23/) | Palindrome after at most k deletions | strings |
| [2023-10-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-10-30/) | Next greater permutation of digits | numbers, sorting |
| [2023-11-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-11-06/) | Word scoring with length-weighted letter sums | strings, arrays |
| [2023-11-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-11-13/) | Maximize completed tasks within available time | arrays |
| [2023-11-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-11-20/) | Filter odd, even, or prime numbers in a range | math, numbers |
| [2023-11-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-11-27/) | Minimum cost to reach daily calorie goal | arrays |
| [2023-12-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-12-04/) | Count rotations in a rotated sorted array | arrays, searching |
| [2023-12-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-12-11/) | Majority element or parity † | arrays |
| [2023-12-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-12-18/) | Determine if an array is bitonic | arrays |
| [2023-12-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2023-12-25/) | Gift return deadline calculator | dates-times |

### 2024

| Question | Title | Topics |
| --- | --- | --- |
| [2024-01-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-01-01/) | Print a greeting without string literals | strings |
| [2024-01-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-01-08/) | Count possible letter sequences from an array | arrays, strings, math |
| [2024-01-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-01-15/) | Flip a 2D array vertically or horizontally | matrices, arrays |
| [2024-01-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-01-22/) | Binary tree data structure and printing | trees, data-structures |
| [2024-01-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-01-29/) | Days between two dates function | dates-times |
| [2024-02-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-02-05/) | ASCII honeycomb shape generator |  |
| [2024-02-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-02-12/) | Generator that yields values in a range |  |
| [2024-02-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-02-19/) | Maximum product of non-overlapping word lengths | strings, arrays |
| [2024-02-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-02-26/) | Maximize number by removing one digit | numbers, math |
| [2024-03-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-03-04/) | Pomodoro timer with start, pause, and resume | simulation, dates-times |
| [2024-03-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-03-11/) | Maximum gap between sorted elements | arrays, sorting |
| [2024-03-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-03-18/) | Counting hills and valleys in an integer array | arrays |
| [2024-03-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-03-25/) | Largest island in a 2D grid | matrices, arrays, graphs |
| [2024-04-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-04-01/) | Sum numbers without repeated digits | arrays, numbers |
| [2024-04-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-04-08/) | Count dice rolls that sum to a target | math, dynamic-programming |
| [2024-04-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-04-15/) | Longest substring with two unique characters | strings, sliding-window |
| [2024-04-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-04-22/) | Print an asterisk arrow by direction |  |
| [2024-04-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-04-29/) | Shifted keyboard typing translation function | strings |
| [2024-05-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-05-06/) | Word wrapping function with hyphenated breaks | strings |
| [2024-05-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-05-13/) | Maximum product of three numbers | arrays |
| [2024-05-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-05-20/) | Adding Spanish inverted punctuation marks | strings |
| [2024-05-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-05-27/) | Delayed task executor implementation | data-structures |
| [2024-06-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-06-03/) | Filter and sort even integers | arrays, sorting |
| [2024-06-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-06-10/) | Four sum: unique quadruplets with target | arrays, searching |
| [2024-06-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-06-17/) | Sort names by vowel count | arrays, sorting, strings |
| [2024-06-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-06-24/) | Daily temperatures: days until warmer | arrays |
| [2024-07-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-07-01/) | FruitStand class with add, update, and total value | data-structures |
| [2024-07-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-07-08/) | Planting flowers without adjacent neighbors | arrays |
| [2024-07-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-07-15/) | Longest increasing subsequence length | arrays |
| [2024-07-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-07-22/) | Word break segmentation | strings, dynamic-programming |
| [2024-07-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-07-29/) | Convert metric and imperial units | math |
| [2024-08-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-08-05/) | Sum of squares up to n | math |
| [2024-08-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-08-12/) | Find unused variables in assignment logs | arrays, parsing |
| [2024-08-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-08-19/) | Total execution time per function from logs | arrays |
| [2024-08-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-08-26/) | Longest balanced letter-digit substring | strings, sliding-window |
| [2024-09-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-09-02/) | Maximum matching pairs of shoes by size | arrays, strings |
| [2024-09-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-09-09/) | Minimum rows to seat groups without splitting | arrays |
| [2024-09-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-09-16/) | Count scoring combinations in american football † | dynamic-programming, math |
| [2024-09-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-09-23/) | Minimum laundry loads for sorting clothing | arrays |
| [2024-09-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-09-30/) | Implement your own string split function | strings |
| [2024-10-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-10-07/) | Minimum ingredients to buy for a recipe | arrays |
| [2024-10-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-10-14/) | Generate SVG circle string from radius, center, color | strings |
| [2024-10-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-10-21/) | Fetch RSS feed source title and link | parsing |
| [2024-10-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-10-28/) | Yahtzee round scoring options | games, simulation |
| [2024-11-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-11-04/) | Group anagrams in a string array | strings, arrays |
| [2024-11-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-11-11/) | Visible buildings from the left | arrays |
| [2024-11-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-11-18/) | Maximum stock profit from one trade | arrays |
| [2024-11-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-11-25/) | Minimum hours to prepare family meal dishes | arrays |
| [2024-12-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-12-02/) | Reversing and sorting reindeer names | strings, arrays, sorting |
| [2024-12-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-12-09/) | Wrap maximum gifts with a single paper strip | arrays |
| [2024-12-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-12-16/) | White elephant gift exchange game simulator class | games, simulation, data-structures |
| [2024-12-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-12-23/) | Counting trailing zeros in factorials | math, numbers |
| [2024-12-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2024-12-30/) | Day of the week for New Year's Day | dates-times, math |

### 2025

| Question | Title | Topics |
| --- | --- | --- |
| [2025-01-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-01-06/) | Generate all permutations of a string | strings |
| [2025-01-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-01-13/) | NATO phonetic alphabet translation function | strings |
| [2025-01-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-01-20/) | Longest subsequence with consecutive differences of 1 | arrays |
| [2025-01-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-01-27/) | Find all anagram start indices in a string | strings, sliding-window, arrays |
| [2025-02-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-02-03/) | Evaluate a postfix expression | parsing, stacks-queues, strings |
| [2025-02-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-02-10/) | NFL uniform number availability by position | arrays |
| [2025-02-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-02-17/) | Spaceship shield break index | arrays |
| [2025-02-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-02-24/) | Closest musical note from frequency using A440 | arrays, math |
| [2025-03-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-03-03/) | Store closing price discount calculator | dates-times, math |
| [2025-03-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-03-10/) | Largest semitone interval between consecutive piano keys | arrays |
| [2025-03-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-03-17/) | Cribbage hand scoring function |  |
| [2025-03-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-03-24/) | Longest consecutive true streak meeting a goal | arrays |
| [2025-03-31](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-03-31/) | Longest gap between timestamps | dates-times, arrays |
| [2025-04-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-04-07/) | First n Leyland numbers in ascending order | math, numbers |
| [2025-04-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-04-14/) | Largest sum of connected grid path | matrices, graphs |
| [2025-04-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-04-21/) | Scaling recipe ingredients by target servings | arrays |
| [2025-04-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-04-28/) | String compression of consecutive character duplicates | arrays, strings |
| [2025-05-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-05-05/) | Longest prefix shared by two or more strings | strings, arrays |
| [2025-05-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-05-12/) | Insert operators to reach target value | numbers, math |
| [2025-05-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-05-19/) | Draw an ASCII art cube of height n |  |
| [2025-05-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-05-26/) | Find odd-sum pairs across two arrays | arrays |
| [2025-06-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-06-02/) | Nest an array of integers | arrays |
| [2025-06-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-06-09/) | Valid traffic light state sequence check | arrays, simulation |
| [2025-06-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-06-16/) | Sorting monarchs by name and Roman numeral | arrays, sorting, strings |
| [2025-06-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-06-23/) | Minimum sirens to remove for no overlap | intervals, arrays |
| [2025-06-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-06-30/) | Last non-repeating character in a string | strings |
| [2025-07-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-07-07/) | Grand finale subarray start index | arrays |
| [2025-07-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-07-14/) | Vim cursor navigation over multi-line string | simulation, strings, parsing |
| [2025-07-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-07-21/) | Minimum keyboard assembly time with arrival delays |  |
| [2025-07-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-07-28/) | Can an array form a hexagon with three side pairs | arrays |
| [2025-08-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-08-04/) | Minimum monster distance check | arrays |
| [2025-08-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-08-11/) | Group audio files into playlists by max duration | arrays |
| [2025-08-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-08-18/) | Laundry item generator with cycle method | simulation |
| [2025-08-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-08-25/) | Count item orders per restaurant table | arrays |
| [2025-09-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-09-01/) | Count battleships on a 2D grid | matrices, games |
| [2025-09-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-09-08/) | Neighbor sum array total † | arrays |
| [2025-09-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-09-15/) | Baseball game inning analysis function | arrays |
| [2025-09-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-09-22/) | Abundant, deficient, perfect, or amicable number function | math, numbers |
| [2025-09-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-09-29/) | Compute the hyperfactorial of n | math |
| [2025-10-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-10-06/) | Group component edits into changelog entries | arrays, intervals |
| [2025-10-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-10-13/) | Parse CSV rows into formatted name, age, city strings | parsing, strings |
| [2025-10-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-10-20/) | Split string by widths array | strings, arrays |
| [2025-10-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-10-27/) | Minimum scarecrow placement to protect field positions | arrays |
| [2025-11-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-11-03/) | Knight moves on an 8x8 chessboard | matrices, games |
| [2025-11-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-11-10/) | Merge sorted arrays in place | arrays, sorting |
| [2025-11-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-11-17/) | Repeat each integer i times up to n | arrays |
| [2025-11-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-11-24/) | Max non-overlapping Thanksgiving meal prep tasks | arrays, intervals |
| [2025-12-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-12-01/) | Sort 16 HTML colors by hex value | sorting |
| [2025-12-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-12-08/) | Deck of cards with shuffle and draw | data-structures, probability, sorting |
| [2025-12-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-12-15/) | Generate a Latin square of size n | matrices, math |
| [2025-12-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-12-22/) | Alternating array check | arrays |
| [2025-12-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2025-12-29/) | Replace repeated digit runs with their length | strings |

### 2026

| Question | Title | Topics |
| --- | --- | --- |
| [2026-01-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-01-05/) | Max score with one reset | arrays |
| [2026-01-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-01-12/) | Hungry bears above forest average | arrays, sorting |
| [2026-01-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-01-19/) | Konami code substring mapping in strings | strings, sliding-window |
| [2026-01-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-01-26/) | Vowel count and word reversal | strings |
| [2026-02-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-02-02/) | Nearest perfect months around a Gregorian year | dates-times, math |
| [2026-02-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-02-09/) | Move all n values to the end of an array | arrays, sorting |
| [2026-02-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-02-16/) | Zoom a 2D grid by integer factor | matrices, arrays |
| [2026-02-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-02-23/) | Maximum subarray sum | arrays |
| [2026-03-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-03-02/) | Majority element in O(n) time and O(1) space | arrays, searching |
| [2026-03-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-03-09/) | Minimum adjacent swaps to alternate a and b | strings |
| [2026-03-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-03-16/) | Nearest fire station distance grid | matrices |
| [2026-03-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-03-23/) | Fuzzy string search with Bitap algorithm | strings, searching |
| [2026-03-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-03-30/) | Resolve symlinks to real paths with cycle detection | graphs |
| [2026-04-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-04-06/) | Perrin number combinations summing to target |  |
| [2026-04-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-04-13/) | Validate pizza ingredient layering rules | arrays |
| [2026-04-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-04-20/) | Max non-overlapping pattern copies with wildcards | strings |
| [2026-04-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-04-27/) | Minimum repairs to cap broken region size | matrices, graphs |
| [2026-05-04](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-05-04/) | Longest coprime adjacent subsequence | arrays, math |
| [2026-05-11](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-05-11/) | Counting bounces to reach a target on a grid | matrices, simulation, geometry |
| [2026-05-18](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-05-18/) | Toggle letter case with optional alternating mode | strings |
| [2026-05-25](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-05-25/) | Shuffle line: move every nth customer to end | arrays, stacks-queues, sorting |
| [2026-06-01](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-06-01/) | Minimum suitcases to pack all objects | arrays |
| [2026-06-08](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-06-08/) | Mini solitaire card stacking moves | arrays, simulation |
| [2026-06-15](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-06-15/) | Maximum distinct positive integers summing to n | math, numbers |
| [2026-06-22](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-06-22/) | Auto-reply for unavailable date ranges with overrides | intervals, dates-times, arrays |
| [2026-06-29](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-06-29/) | Mean bit length of integers from 0 to n-1 | bit-manipulation, numbers, math |
| [2026-07-06](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-07-06/) | Firework blast impacted grid coordinates | matrices, geometry |
| [2026-07-13](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-07-13/) | Clockwise spiral grid of numbers | matrices |
| [2026-07-20](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-07-20/) | Longest gap between blinks in a string | strings |
| [2026-07-27](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-07-27/) | Fulfilled ice cream orders before first failure | arrays, hash-maps |
| [2026-08-03](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-08-03/) | Reorder array of strings by index array | arrays, sorting |
| [2026-08-10](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-08-10/) | Implement a string trim function with four modes | strings |
| [2026-08-17](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-08-17/) | Maximum rectangles packed without overlap | geometry |
| [2026-08-24](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-08-24/) | Partition array: odd, even, then zeros | arrays |
| [2026-08-31](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-08-31/) | Counting staircase climbs with 1 or 2 steps | dynamic-programming |
| [2026-09-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-09-07/) | Minimum moves to unlock a backpack code | strings, numbers |
| [2026-09-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-09-14/) | Longest alphabetically sorted word in a sentence | strings |
| [2026-09-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-09-21/) | Sunday dates in a given month | dates-times, arrays |
| [2026-09-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-09-28/) | Days until temperature drops by a given amount | arrays |
| [2026-10-05](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-10-05/) | Zombie grid infection spread time | matrices, arrays, graphs |
| [2026-10-12](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-10-12/) | Max candy from non-adjacent houses | arrays |
| [2026-10-19](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-10-19/) | Ghost keyboard: apply # and ~ to typed text | strings, parsing, simulation |
| [2026-10-26](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-10-26/) | Minimum swaps to restore shuffled Halloween costumes | arrays |
| [2026-11-02](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-11-02/) | Elapsed minutes across a DST fallback | dates-times |
| [2026-11-09](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-11-09/) | Earliest round winner leads through end | arrays, matrices |
| [2026-11-16](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-11-16/) | Finding joey synonyms in kangaroo words | strings |
| [2026-11-23](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-11-23/) | Seating guests with conflict pairs | graphs |
| [2026-11-30](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-11-30/) | Cancel opposing hiking route steps | arrays, stacks-queues |
| [2026-12-07](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-12-07/) | Seven-segment countdown starting digits |  |
| [2026-12-14](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-12-14/) | Maximum simultaneous lantern lit time |  |
| [2026-12-21](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-12-21/) | Overloaded tree branches by total load | trees, graphs |
| [2026-12-28](https://cassidoo-interview-archive.nico-baier.workers.dev/questions/2026-12-28/) | Cocoa overflow in stacked mugs | simulation |

## The 26 Topic definitions

Shown with the number of Questions each is assigned to at 0.6. These are for reference; the review does not change them.

| Topic | Questions | Definition |
| --- | ---: | --- |
| arrays | 188 | Arrays, lists, sequences, or subarrays are central to the task. |
| strings | 135 | Processing, transforming, or comparing textual strings is central. |
| math | 83 | Arithmetic, algebra, number theory, combinatorics, or a mathematical relation is central. |
| numbers | 47 | Integer digits, representations, or numeric properties are central; merely using numeric values is insufficient. |
| matrices | 36 | A two-dimensional array, board, or grid and its cell relationships are central. |
| parsing | 31 | Interpreting syntax, commands, encoded notation, or a structured textual format is central. |
| sorting | 26 | Ordering or reordering data is a central requested operation; already sorted input alone is insufficient. |
| data-structures | 25 | Designing or implementing a data structure is explicitly requested; merely receiving an array or string is insufficient. |
| simulation | 23 | Modeling a sequence of state changes under explicit rules is central. |
| searching | 22 | Finding a target, match, path, or boundary in a collection or search space is central. |
| stacks-queues | 21 | Stack or queue semantics, LIFO/FIFO behavior, or implementing these structures is central. |
| games | 20 | Rules or state of an actual game are central; a seasonal story alone is insufficient. |
| geometry | 17 | Shapes, coordinates, distances, spatial relations, or geometric measurement are central. |
| dates-times | 15 | Calendar dates, clocks, durations, or time calculations are central; identifiers containing a date are insufficient. |
| graphs | 14 | Vertices, edges, connectivity, or cycle structure is central, including implicit graphs when intrinsic to the task. |
| intervals | 9 | Ranges, time spans, interval merging, or overlap between intervals is central. |
| dynamic-programming | 8 | Dynamic programming is explicitly requested or central to the Question, rather than merely one possible solution to an optimization task. |
| sliding-window | 7 | Maintaining a contiguous moving window is a defining feature of the task. |
| bit-manipulation | 6 | Binary representations or bit-level operations are central; binary search alone does not qualify. |
| linked-lists | 5 | Linked nodes, list pointers, or linked-list operations are central. |
| probability | 4 | Probability, random sampling, or randomized generation is central; the word random in a pointer or input description alone is insufficient. |
| trees | 4 | A tree data structure or hierarchy of nodes is central; printing a pine-tree shape alone is insufficient. |
| hash-maps | 3 | Maps, dictionaries, keyed lookup, or implementing a hash map are central subjects; a possible frequency-counting solution alone is insufficient. |
| recursion | 3 | Recursion is explicitly requested or fundamental to the task; one possible recursive solution alone is insufficient. |
| regex | 3 | Regular expressions or regex matching are explicitly required or offered as a task variant; a prohibition on regex does not qualify. |
| two-pointers | 0 | Coordinated pointer or index movement is a defining technique for the task, rather than an incidental possible implementation. |
