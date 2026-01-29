function generateRandomContributionStats() {
  const contributions = [];
  const levels = [0, 0, 0, 3, 5, 10];

  // for each week of the year
  for (let i = 0; i < 52; ++i) {
    const week = [];

    // make 7 squares randomly
    for (let i = 0; i < 7; ++i) {
      // Pick a random level from the predefined set
      week.push(levels[Math.floor(Math.random() * levels.length)]);
    }
    contributions.push(week);
  }

  return contributions;
}

function makeGraph() {
  // Select the graph container in the DOM
  const graph = document.querySelector(".graph");
  const contributions = generateRandomContributionStats();

  for (let i = 0; i < contributions.length; ++i) {
    // Create an li for each week and add to graph ul
    let graphWeek = document.createElement('ul');
    graphWeek.classList.add(`week-${i + 1}`);

    // Create a square for each contribution array, and assign a level
    contributions[i].forEach(level => {
      let square = document.createElement('li');
      square.classList.add('square');
      square.dataset.value = level;
      graphWeek.appendChild(square);
    });

    // Append the week’s list of squares to the graph
    graph.appendChild(graphWeek);
  }
}

//Run it once the DOM is ready
document.addEventListener("DOMContentLoaded", makeGraph);
