/*
 * minmax.h - Header for Recursive Max-Min Functions
 *
 * Declares the Result struct and findMaxMin function
 * used by both main.cpp and any future integrations.
 */

#ifndef MINMAX_H
#define MINMAX_H

#include <vector>

// Result struct: holds the minimum and maximum values
// returned by each recursive call
struct Result {
    int min;  // Minimum value in the sub-array
    int max;  // Maximum value in the sub-array
};

/*
 * findMaxMin: Recursively finds the min and max in arr[left..right]
 * using Divide and Conquer strategy.
 *
 * Parameters:
 *   arr   - the full input array (passed by reference)
 *   left  - starting index of the sub-array
 *   right - ending index of the sub-array
 *   depth - recursion depth (used for indentation in trace output)
 *
 * Returns: Result with min and max of the sub-array
 */
Result findMaxMin(const std::vector<int>& arr, int left, int right, int depth);

#endif