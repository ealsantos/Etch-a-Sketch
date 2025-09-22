const container = document.querySelector(".container");
const grid = document.createElement("div")
grid.classList.add("grid")
container.appendChild(grid)

for (let i = 0; i < 16*16; i++) {
  const square = document.createElement("div");
  square.classList.add("square");
  square.addEventListener("mouseover", () => {
    square.style.backgroundColor = "black";
  });

  grid.appendChild(square);
}

const resetButton = document.createElement("button");
resetButton.textContent = "Add a new grid";
container.appendChild(resetButton);

function newGrid(size) {
    const removeSquares = document.querySelectorAll(".square");
    removeSquares.forEach(sq => sq.remove());
    grid.style.display = "flex";
    grid.style.flexWrap = "wrap";
    grid.style.width = "640px"; 
    grid.style.height = "640px";

    const squareSize = 640 / size;
  
    for (let i = 0; i < size * size; i++) {
      const newSquare = document.createElement("div");
      newSquare.classList.add("square");
      newSquare.style.width = `${squareSize}px`;
      newSquare.style.height = `${squareSize}px`;
      newSquare.addEventListener("mouseover", () => {
        newSquare.style.backgroundColor = "black";
      });
  
      
      grid.appendChild(newSquare);
    }
  }

resetButton.addEventListener("click", () => {
  let size = Number(prompt("Define the value of your grid. Accepts values between 1 and 100"));

  if (size >= 1 && size <= 100) {
    newGrid(size);
  } else {
    alert("The value must be between 1 and 100");
  }
});