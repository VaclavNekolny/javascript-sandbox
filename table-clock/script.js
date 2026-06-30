const container = document.getElementById('container');
const runBtn = document.getElementById('run-clock');
const clearBtn = document.getElementById('clear');

let squaresArray = [];
let runId;

function drawGrid(x, y) {
  for (let i = 0; i < 60; i++) {
    const div = document.createElement('div');
    div.classList.add('square');
    div.id = i + 1;
    container.appendChild(div);
    squaresArray.push(div);
  }
}
drawGrid();

runBtn.addEventListener('click', handleRun);

function handleRun() {
  if (runId) {
    stopClock();
  } else {
    runClock();
  }
}

function drawCurrentSecond() {
  let date = new Date();
  let curSecond = date.getSeconds();
  if (curSecond == 0) {
    clearGrid();
  }

  squaresArray[curSecond].classList.add('filled');
}

clearBtn.addEventListener('click', clearGrid);

function clearGrid() {
  squaresArray.forEach((a) => {
    a.classList.remove('filled');
  });
}

function runClock() {
  runId = setInterval(drawCurrentSecond, 1000);
  console.log('runID set' + runId);
}

function stopClock() {
  clearInterval(runId);
  console.log('runId cleared ' + runId);
  runId = null;
}
