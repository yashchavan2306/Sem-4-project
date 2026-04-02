// visualizer.js - Recursive Max-Min Visualizer (Tree Style)
// Algorithm: Divide and Conquer - Recursive Max-Min Finder

let treeData = [];
let animDelay = 1000;
let speed = 3;

document.addEventListener('DOMContentLoaded', () => {
    const btnVisualize = document.getElementById('btnVisualize');
    const btnRandom = document.getElementById('btnRandom');
    const btnReset = document.getElementById('btnReset');
    const arrayInput = document.getElementById('arrayInput');
    const speedSlider = document.getElementById('speedSlider');
    const treeVizSection = document.getElementById('treeVizSection');
    const treeLevels = document.getElementById('treeLevels');
    const treeSvg = document.getElementById('treeSvg');
    const resultStats = document.getElementById('resultStats');
    const comparisonSummary = document.getElementById('comparisonSummary');

    btnVisualize.addEventListener('click', () => {
        const input = arrayInput.value.trim();
        if (!input) {
            alert("Please enter some numbers.");
            return;
        }
        const arr = input.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
        if (arr.length < 2) {
            alert("Please enter at least 2 numbers.");
            return;
        }
        startVisualization(arr);
    });

    btnRandom.addEventListener('click', () => {
        const len = Math.floor(Math.random() * 5) + 4; // 4 to 8 elements for better view
        const arr = Array.from({ length: len }, () => Math.floor(Math.random() * 90) + 10);
        arrayInput.value = arr.join(', ');
    });

    btnReset.addEventListener('click', reset);

    speedSlider.addEventListener('input', () => {
        speed = parseInt(speedSlider.value);
        animDelay = 2000 / speed;
    });

    function reset() {
        treeLevels.innerHTML = '';
        treeSvg.innerHTML = '';
        treeVizSection.style.display = 'none';
        resultStats.style.display = 'none';
        treeData = [];
    }

    async function startVisualization(arr) {
        reset();
        treeVizSection.style.display = 'block';
        
        // Build the structure
        const root = buildTreeData(arr, 0, arr.length - 1, 0);
        
        // Render levels (initially empty or hidden)
        renderTreeSkeleton();
        
        // Animate Divide Phase
        await animateDivide(root);
        
        // Animate Conquer Phase
        await animateConquer(root);
        
        // Final Results
        showFinalStats(arr);
    }

    function buildTreeData(arr, left, right, level) {
        const node = {
            id: treeData.length,
            level,
            subarray: arr.slice(left, right + 1),
            left,
            right,
            children: [],
            min: null,
            max: null,
            domDivide: null,
            domConquer: null
        };
        treeData.push(node);

        if (left === right) {
            node.min = arr[left];
            node.max = arr[left];
            node.isBase = true;
        } else if (right - left === 1) {
            node.min = Math.min(arr[left], arr[right]);
            node.max = Math.max(arr[left], arr[right]);
            node.isBase = true;
        } else {
            const mid = Math.floor((left + right) / 2);
            const leftChild = buildTreeData(arr, left, mid, level + 1);
            const rightChild = buildTreeData(arr, mid + 1, right, level + 1);
            node.children = [leftChild, rightChild];
            node.min = Math.min(leftChild.min, rightChild.min);
            node.max = Math.max(leftChild.max, rightChild.max);
            node.isBase = false;
        }
        return node;
    }

    function renderTreeSkeleton() {
        const maxLevel = Math.max(...treeData.map(n => n.level));
        
        // Create levels for Divide
        for (let l = 0; l <= maxLevel; l++) {
            const levelDiv = document.createElement('div');
            levelDiv.className = 'tree-level divide-level';
            levelDiv.id = `level-divide-${l}`;
            treeLevels.appendChild(levelDiv);
        }
        
        // Create levels for Conquer (in reverse order for bottom-up)
        // Level discovery starts from base cases down to root
        // Actually, let's just create them as needed or put them in containers
        const conquerContainer = document.createElement('div');
        conquerContainer.className = 'conquer-container';
        conquerContainer.id = 'conquerContainer';
        treeLevels.appendChild(conquerContainer);

        // Populate Divide levels with hidden nodes
        treeData.forEach(node => {
            const nodeDiv = document.createElement('div');
            nodeDiv.className = 'tree-node divide-node';
            nodeDiv.id = `node-divide-${node.id}`;
            nodeDiv.style.opacity = '0';
            nodeDiv.style.transform = 'translateY(-20px)';
            nodeDiv.style.transition = `all ${animDelay / 1000}s ease`;

            const group = document.createElement('div');
            group.className = 'node-group';
            node.subarray.forEach(val => {
                const box = document.createElement('div');
                box.className = 'node-box';
                box.textContent = val;
                group.appendChild(box);
            });
            nodeDiv.appendChild(group);
            
            document.getElementById(`level-divide-${node.level}`).appendChild(nodeDiv);
            node.domDivide = nodeDiv;
        });
    }

    async function animateDivide(node) {
        node.domDivide.style.opacity = '1';
        node.domDivide.style.transform = 'translateY(0)';
        
        if (node.children.length > 0) {
            await sleep(animDelay);
            drawArrow(node.domDivide, node.children[0].domDivide);
            drawArrow(node.domDivide, node.children[1].domDivide);
            await Promise.all([
                animateDivide(node.children[0]),
                animateDivide(node.children[1])
            ]);
        } else {
            await sleep(animDelay);
        }
    }

    async function animateConquer(node) {
        if (node.children.length > 0) {
            await Promise.all([
                animateConquer(node.children[0]),
                animateConquer(node.children[1])
            ]);
        }

        // Create conquer node
        const conquerNode = document.createElement('div');
        conquerNode.className = 'tree-node conquer-node';
        conquerNode.style.opacity = '0';
        conquerNode.style.transition = `all ${animDelay / 1000}s ease`;

        const group = document.createElement('div');
        group.className = 'node-group';

        const minBox = document.createElement('div');
        minBox.className = 'node-box min';
        minBox.textContent = node.min;
        
        const maxBox = document.createElement('div');
        maxBox.className = 'node-box max';
        maxBox.textContent = node.max;

        group.appendChild(minBox);
        group.appendChild(maxBox);
        conquerNode.appendChild(group);

        const labels = document.createElement('div');
        labels.className = 'node-labels';
        labels.innerHTML = '<span class="node-label">min</span><span class="node-label">max</span>';
        conquerNode.appendChild(labels);

        // Add to a conquer level
        // We need a way to position these bottom-up
        // For simplicity, let's append them to a new level structure below divide
        let levelIdx = node.level + (Math.max(...treeData.map(n => n.level)) - node.level) + 1;
        // Wait, that's not right. Conquer levels should be below all divide levels.
        // Let's just create Conquer levels 0, 1, 2... where 0 is base results.
        const revLevel = Math.max(...treeData.map(n => n.level)) - node.level;
        let cLevelDiv = document.getElementById(`level-conquer-${revLevel}`);
        if (!cLevelDiv) {
            cLevelDiv = document.createElement('div');
            cLevelDiv.className = 'tree-level conquer-level';
            cLevelDiv.id = `level-conquer-${revLevel}`;
            treeLevels.appendChild(cLevelDiv);
        }
        cLevelDiv.appendChild(conquerNode);
        node.domConquer = conquerNode;

        await sleep(animDelay / 2);
        conquerNode.style.opacity = '1';
        
        // Draw arrow from divide case or from children conquer results
        if (node.isBase) {
            drawArrow(node.domDivide, node.domConquer);
        } else {
            drawArrow(node.children[0].domConquer, node.domConquer);
            drawArrow(node.children[1].domConquer, node.domConquer);
        }
        
        await sleep(animDelay);
    }

    function drawArrow(fromEl, toEl) {
        const svgRect = treeSvg.getBoundingClientRect();
        const fromRect = fromEl.getBoundingClientRect();
        const toRect = toEl.getBoundingClientRect();

        const x1 = fromRect.left + fromRect.width / 2 - svgRect.left;
        const y1 = fromRect.bottom - svgRect.top;
        const x2 = toRect.left + toRect.width / 2 - svgRect.left;
        const y2 = toRect.top - svgRect.top;

        // Create path
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        const midY = (y1 + y2) / 2;
        
        // Elbow path
        path.setAttribute("d", `M ${x1} ${y1} L ${x1} ${midY} L ${x2} ${midY} L ${x2} ${y2}`);
        path.setAttribute("class", "tree-line");
        path.setAttribute("marker-end", "url(#arrowhead)");
        
        // Ensure arrowhead marker exists
        if (!document.getElementById('arrowhead')) {
            const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
            const marker = document.createElementNS("http://www.w3.org/2000/svg", "marker");
            marker.setAttribute("id", "arrowhead");
            marker.setAttribute("markerWidth", "10");
            marker.setAttribute("markerHeight", "7");
            marker.setAttribute("refX", "10");
            marker.setAttribute("refY", "3.5");
            marker.setAttribute("orient", "auto");
            
            const polygon = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
            polygon.setAttribute("points", "0 0, 10 3.5, 0 7");
            polygon.setAttribute("class", "arrowhead");
            
            marker.appendChild(polygon);
            defs.appendChild(marker);
            treeSvg.appendChild(defs);
        }

        treeSvg.appendChild(path);
    }

    function showFinalStats(arr) {
        resultStats.style.display = 'block';
        const n = arr.length;
        const comps = Math.ceil(3 * n / 2) - 2;
        comparisonSummary.innerHTML = `
            <div class="stat-card">
                <strong>Array Size:</strong> ${n}
            </div>
            <div class="stat-card">
                <strong>Optimal Comparisons:</strong> ${comps}
            </div>
            <div class="stat-card">
                <strong>Algorithm:</strong> Divide & Conquer (RecMaxMin)
            </div>
        `;
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
});