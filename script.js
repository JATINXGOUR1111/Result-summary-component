const summaryItems = document.querySelectorAll(".summary-item");
const scoreElement = document.querySelector(".score");
const scoreCircle = document.querySelector(".score-circle");

function setSummaryItem(item, result) {
  const category = result.category.toLowerCase();
  item.className = `summary-item ${category}`;
  item.querySelector("img").src = result.icon;
  item.querySelector("img").alt = "";
  item.querySelector("dt span").textContent = result.category;
  item.querySelector("dd strong").textContent = result.score;
}

async function loadResults() {
  try {
    const response = await fetch("./data.json");
    if (!response.ok) {
      throw new Error(`Could not load results: ${response.status}`);
    }

    const results = await response.json();
    results.forEach((result, index) => {
      if (summaryItems[index]) {
        setSummaryItem(summaryItems[index], result);
      }
    });

    const average = Math.round(
      results.reduce((total, result) => total + result.score, 0) / results.length
    );
    scoreElement.textContent = average;
    scoreCircle.setAttribute("aria-label", `Overall score: ${average} out of 100`);
  } catch (error) {
    console.error(error);
  }
}

loadResults();
