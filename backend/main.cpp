/*
 * main.cpp - Recursive Max-Min Finder (C++ Backend)
 *
 * Entry point: reads an array from the user, calls the
 * recursive findMaxMin function, and prints the result.
 *
 * Compile:  g++ -o maxmin main.cpp minmax.cpp
 * Run:      ./maxmin
 */

#include <iostream>
#include <vector>
#include <sstream>
#include <string>
#include "minmax.h"

int main() {

    std::cout << "===========================================\n";
    std::cout << "  Recursive Max-Min Finder (Divide & Conquer)\n";
    std::cout << "===========================================\n\n";

    // Read the array from user input
    std::cout << "Enter numbers separated by spaces: ";
    std::string line;
    std::getline(std::cin, line);

    // Parse the space-separated numbers into a vector
    std::vector<int> arr;
    std::istringstream stream(line);
    int num;
    while (stream >> num) {
        arr.push_back(num);
    }

    // Validate: at least 2 elements are required
    if (arr.size() < 2) {
        std::cerr << "Error: Please enter at least 2 numbers.\n";
        return 1;
    }

    std::cout << "\nArray: [";
    for (int i = 0; i < (int)arr.size(); i++) {
        std::cout << arr[i];
        if (i < (int)arr.size() - 1) std::cout << ", ";
    }
    std::cout << "]\n\n";

    std::cout << "--- Recursive Trace ---\n";

    // Call the recursive divide-and-conquer function
    // The function prints each recursive call as it runs
    Result result = findMaxMin(arr, 0, (int)arr.size() - 1, 0);

    // Print the final result
    std::cout << "\n===========================================\n";
    std::cout << "  Final Result\n";
    std::cout << "===========================================\n";
    std::cout << "  Minimum: " << result.min << "\n";
    std::cout << "  Maximum: " << result.max << "\n";

    // Display number of comparisons (D&C achieves 3n/2 - 2)
    int n = (int)arr.size();
    int comparisons = (3 * n / 2) - 2;
    std::cout << "  Comparisons used: ~" << comparisons
              << " (optimal: 3n/2 - 2 for n=" << n << ")\n";
    std::cout << "===========================================\n";

    return 0;
}