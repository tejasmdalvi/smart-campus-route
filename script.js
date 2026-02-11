// Location names
const locations = {
    A: "Main Gate",
    B: "Library",
    C: "Computer Department",
    D: "Canteen",
    E: "Hostel",
    F: "Mechanical Department",
    G: "Civil Department",
    H: "IT Department",
    I: "EXTC Department",
    J: "Chemical Department"
};

// Graph
const graph = {
    A: { B: 4, C: 2 },
    B: { A: 4, C: 1, D: 3 },
    C: { A: 2, B: 1, F: 4, H: 2 },
    D: { B: 3, E: 6 },
    E: { D: 6, J: 3 },
    F: { C: 4, G: 2 },
    G: { F: 2, I: 3 },
    H: { C: 2 },
    I: { G: 3 },
    J: { E: 3 }
};

function dijkstra(start, end) {
    let distances = {};
    let previous = {};
    let visited = new Set();

    for (let node in graph) {
        distances[node] = Infinity;
        previous[node] = null;
    }

    distances[start] = 0;

    while (true) {
        let closestNode = null;

        for (let node in distances) {
            if (!visited.has(node) &&
                (closestNode === null || distances[node] < distances[closestNode])) {
                closestNode = node;
            }
        }

        if (closestNode === null || closestNode === end) break;

        visited.add(closestNode);

        for (let neighbor in graph[closestNode]) {
            let newDist = distances[closestNode] + graph[closestNode][neighbor];
            if (newDist < distances[neighbor]) {
                distances[neighbor] = newDist;
                previous[neighbor] = closestNode;
            }
        }
    }

    let path = [];
    let current = end;

    while (current) {
        path.unshift(current);
        current = previous[current];
    }

    return {
        distance: distances[end],
        path: path
    };
}

function swapLocations() {
    const source = document.getElementById("source");
    const destination = document.getElementById("destination");

    let temp = source.value;
    source.value = destination.value;
    destination.value = temp;
}

function findRoute() {
    const source = document.getElementById("source").value;
    const destination = document.getElementById("destination").value;

    if (source === destination) {
        document.getElementById("result").innerHTML =
            "You are already at the destination!";
        return;
    }

    const result = dijkstra(source, destination);

    const routeNames = result.path.map(node => locations[node]);

    document.getElementById("result").innerHTML =
        "Shortest Path:<br>" +
        routeNames.join(" → ") +
        "<br><br>Total Distance: " + result.distance + " units";

    drawGraph(result.path);
}

function startRoute() {
    const button = document.getElementById("routeBtn");
    const progressBar = document.getElementById("progressBar");

    button.innerHTML = "Calculating...";
    button.disabled = true;
    progressBar.style.width = "0%";

    setTimeout(() => {
        findRoute();
        animateProgress();
        button.innerHTML = "Find Optimal Route";
        button.disabled = false;
    }, 800);
}

function animateProgress() {
    const progressBar = document.getElementById("progressBar");
    let width = 0;

    let interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
        } else {
            width += 4;
            progressBar.style.width = width + "%";
        }
    }, 30);
}

function drawGraph(path) {
    const svg = document.getElementById("graphSVG");
    svg.innerHTML = "";

    const positions = {
        A: [50, 50],
        B: [150, 30],
        C: [120, 120],
        D: [250, 60],
        E: [300, 140],
        F: [200, 180],
        G: [300, 220],
        H: [70, 200],
        I: [380, 220],
        J: [380, 120]
    };

    for (let node in graph) {
        for (let neighbor in graph[node]) {
            if (node < neighbor) {
                const [x1, y1] = positions[node];
                const [x2, y2] = positions[neighbor];

                const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
                line.setAttribute("x1", x1);
                line.setAttribute("y1", y1);
                line.setAttribute("x2", x2);
                line.setAttribute("y2", y2);
                line.setAttribute("stroke", "#999");
                line.setAttribute("stroke-width", "2");
                svg.appendChild(line);
            }
        }
    }

    for (let i = 0; i < path.length - 1; i++) {
        const [x1, y1] = positions[path[i]];
        const [x2, y2] = positions[path[i + 1]];

        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", x1);
        line.setAttribute("y1", y1);
        line.setAttribute("x2", x2);
        line.setAttribute("y2", y2);
        line.setAttribute("stroke", "#2563eb");
        line.setAttribute("stroke-width", "4");
        svg.appendChild(line);
    }

    for (let node in positions) {
        const [x, y] = positions[node];

        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", x);
        circle.setAttribute("cy", y);
        circle.setAttribute("r", 14);
        circle.setAttribute("fill", path.includes(node) ? "#2563eb" : "#ffffff");
        circle.setAttribute("stroke", "#000");
        svg.appendChild(circle);

        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", x);
        text.setAttribute("y", y + 4);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("font-size", "11");
        text.setAttribute("fill", path.includes(node) ? "#fff" : "#000");
        text.textContent = node;
        svg.appendChild(text);
    }
}

// SAFE EVENT BINDING
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("routeBtn")
        .addEventListener("click", startRoute);

    document.getElementById("swapBtn")
        .addEventListener("click", swapLocations);
});
