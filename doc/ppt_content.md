# Semester Project 2: Recursive Max-Min Visualizer
## PPT Content Document (Monitoring-2)

This document provides the necessary content for your presentation, structured according to the monitoring-2 outline.

---

### 1. Project Architecture / Block Diagram
**High-Level Overview:**
The system is built as a web-based educational tool. It consists of three primary layers:
*   **User Interface (UI) Layer**: Built with Semantic HTML5 and Vanilla CSS3. Responsible for capturing user input and displaying the step-by-step recursive tree.
*   **Logic Engine (Algorithm)**: A JavaScript-based recursive engine that implements the Divide & Conquer search for the minimum and maximum elements.
*   **Visualization Layer (SVG/DOM)**: Dynamically maps the recursive call stack to a tree structure using SVG connectors (elbow-shaped arrows) and flexbox-based layouts.

**Block Diagram Components:**
- [Input Array Component] --(passes data)--> [Recursive Engine]
- [Recursive Engine] --(records metadata)--> [Step Controller]
- [Step Controller] --(triggers)--> [Tree View Renderer]
- [Tree View Renderer] --(draws)--> [DOM Levels + SVG Lines]

---

### 2. Detailed Design
#### Flowcharts
*   **Recursive Logic**: Initial split -> Mid-point calculation -> Recursive call (Left) -> Recursive call (Right) -> Merge (Compare Min/Max) -> Return results.

#### UML Diagrams
*   **Use Case Diagram**:
    *   **Actors**: Student/User.
    *   **Use Cases**: Input Array, Generate Random Array, Adjust Animation Speed, View Recursive Tree, Analyze Comparisons.
*   **Class Diagram**:
    *   `VisualizerApp`: Main controller.
    *   `RecursiveEngine`: Core logic.
    *   `TreeRenderer`: Handles DOM/SVG injection.
    *   `NodeData`: Object structure for tree nodes.
*   **Sequence Diagram**:
    1. User clicks "Visualize".
    2. App calls `buildTreeData()`.
    3. `buildTreeData` calls itself recursively.
    4. Data returned to `animateDivide`.
    5. `animateConquer` starts after divide completes.
*   **Activity Diagram**: Shows the split phase (top-down) and merge phase (bottom-up) transition.

---

### 3. Task Allocation Update (Weekly Progress)
*   **Week 1**: Problem statement identification and literature survey on Divide & Conquer algorithms.
*   **Week 2**: UI/UX design and boilerplate setup (style.css/index.html).
*   **Week 3**: Core Recursive algorithm implementation in JavaScript.
*   **Week 4**: Advanced Tree Visualization logic (SVG connectors and level-based layouts) - **CURRENT STATUS: Done.**
*   **Week 5**: Debugging and responsive design adjustments.

---

### 4. Module-wise Implementation
*   **UI Module**: Navbar, Control Panel (Input/Speed), and Results Section.
*   **Animation Module**: asynchronous `sleep` functions and sequence controllers to ensure the tree grows naturally.
*   **Visualization Module**: SVG coordinate mapping to draw elbow arrows between parent and child elements.
*   **Algorithm Snippet**:
    ```javascript
    function findMinMax(arr, low, high) {
        if (low === high) return { min: arr[low], max: arr[low] };
        // Split and Conquer logic...
    }
    ```

---

### 5. Challenges Encountered
1.  **Coordinate Mapping**: Calculating the exact source and target positions for SVG arrows when the DOM is dynamic and responsive.
    - *Resolution*: Used `getBoundingClientRect()` relative to the parent SVG container.
2.  **Recursive Visualization Syncing**: Ensuring the "Conquer" phase doesn't start until all child nodes in the "Divide" phase are rendered.
    - *Resolution*: Implemented `async/await` with `Promise.all` to manage the recursive animation flow.

---

### 6. Simulation Results / Proof of Concept
*   **Status**: Working Prototype (Visualizer 1.0).
*   **Proof of Concept**: Successfully visualizes arrays up to 20 elements.
*   **Optimal Performance**: Confirmed the algorithm uses ~3n/2 - 2 comparisons, matching theoretical Divide & Conquer efficiency.

---

### 7. Plan for Final Integration
*   Implement additional algorithms (Merge Sort, Binary search) using the same visualization architecture.
*   Add a "Step-by-Step" debugger mode where users click to move to the next frame.
*   Host the project on a sub-domain for remote testing.

---

### 8. References
*   *Introduction to Algorithms (CLRS)*: For the theoretical Divide & Conquer base.
*   *MDN Web Docs*: For SVG and CSS Flexbox layout techniques.
*   *Google Fonts / FontAwesome*: For typography and UI icons.
