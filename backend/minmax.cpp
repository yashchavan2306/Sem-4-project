/*
 * minmax.cpp - Core Recursive Max-Min Algorithm
 *
 * Implements the Divide and Conquer strategy to find
 * the minimum and maximum values in an integer array.
 *
 * Algorithm Idea:
 *   - Split the array into two halves at the midpoint
 *   - Recursively solve each half
 *   - Combine: overall min = min(leftMin, rightMin)
 *              overall max = max(leftMax, rightMax)
 *
 * Time Complexity : O(n)  - visits each element once
 * Space Complexity: O(log n) - recursion stack depth
 * Comparisons     : 3n/2 - 2 (optimal for any algorithm)
 */

#include <iostream>
#include <algorithm>
#include "minmax.h"

// indent: Helper to print spaces for visual recursion trace
// depth controls how many spaces are printed
static void indent(int depth) {
    for (int i = 0; i < depth * 4; i++) std::cout << ' ';
}

/*
 * findMaxMin: Divide and Conquer recursive function
 *
 * Base Case 1 - Single element (left == right):
 *   The element is both min and max.
 *
 * Base Case 2 - Two elements (right - left == 1):
 *   Compare directly with one comparison.
 *
 * Recursive Case:
 *   Split at mid, solve both halves, merge results.
 */
Result findMaxMin(const std::vector<int>& arr, int left, int right, int depth) {

    Result result;

    // ---- BASE CASE 1: Only one element ----
    if (left == right) {
        result.min = arr[left];
        result.max = arr[left];

        // Print trace with indentation to show recursion depth
        indent(depth);
        std::cout << "Base [" << arr[left] << "] -> min=" << result.min
                  << " max=" << result.max << "\n";

        return result;
    }

    // ---- BASE CASE 2: Exactly two elements ----
    if (right - left == 1) {
        // One comparison determines min and max directly
        if (arr[left] < arr[right]) {
            result.min = arr[left];
            result.max = arr[right];
        } else {
            result.min = arr[right];
            result.max = arr[left];
        }

        indent(depth);
        std::cout << "Base [" << arr[left] << "," << arr[right]
                  << "] -> min=" << result.min << " max=" << result.max << "\n";

        return result;
    }

    // ---- DIVIDE: Find the midpoint of the current range ----
    int mid = (left + right) / 2;

    indent(depth);
    std::cout << "Split [" << left << ".." << right
              << "] at mid=" << mid << "\n";

    // ---- CONQUER: Recursively solve the LEFT half [left..mid] ----
    Result leftResult  = findMaxMin(arr, left,    mid,   depth + 1);

    // ---- CONQUER: Recursively solve the RIGHT half [mid+1..right] ----
    Result rightResult = findMaxMin(arr, mid + 1, right, depth + 1);

    // ---- MERGE: Combine results from both halves ----
    // Overall min is the smaller of the two halves' minimums
    result.min = std::min(leftResult.min, rightResult.min);

    // Overall max is the larger of the two halves' maximums
    result.max = std::max(leftResult.max, rightResult.max);

    indent(depth);
    std::cout << "Merge [" << left << ".." << right << "]"
              << " left(min=" << leftResult.min << ",max=" << leftResult.max << ")"
              << " right(min=" << rightResult.min << ",max=" << rightResult.max << ")"
              << " -> min=" << result.min << " max=" << result.max << "\n";

    return result;
}