
const board = document.querySelector(".board");

const blockHeight = 100;
const blockWidth = 100;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

const blocks = [];

const snake = [
  { x: 1, y: 2 }
];

let direction = "down";
let intervalId = null;

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols)
};

// Create board blocks
for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    block.innerText = `${row}-${col}`;

    board.appendChild(block);
    blocks.push(block);
  }
}

// Convert row-column position into array index
function getIndex(x, y) {
  return x * cols + y;
}

// Render snake and food
function render() {
  // Clear previous snake and food visuals
  blocks.forEach(block => {
    block.classList.remove("fill", "food");
  });

  // Render snake
  snake.forEach(segment => {
    const index = getIndex(segment.x, segment.y);
    blocks[index].classList.add("fill");
  });

  // Render food
  const foodIndex = getIndex(food.x, food.y);
  blocks[foodIndex].classList.add("food");
}

// Generate new food
function generateFood() {
  let newFood;

  do {
    newFood = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols)
    };
  } while (
    snake.some(segment =>
      segment.x === newFood.x && segment.y === newFood.y
    )
  );

  return newFood;
}

// Move snake
function move() {
  let head = null;

  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } 
  else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } 
  else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  } 
  else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  }

  // Wall collision
  if (
    head.x < 0 || head.x >= rows ||
    head.y < 0 || head.y >= cols
  ) {
    clearInterval(intervalId);
    alert("Game Over!");
    return;
  }

  // Check if snake eats food
  const ateFood = head.x === food.x && head.y === food.y;

  // Self collision
  const bodyToCheck = ateFood ? snake : snake.slice(0, -1);

  if (bodyToCheck.some(segment =>
    segment.x === head.x && segment.y === head.y
  )) {
    clearInterval(intervalId);
    alert("Game Over!");
    return;
  }

  // Add new head
  snake.unshift(head);

  // Remove tail only if food was not eaten
  if (ateFood) {
    food = generateFood();
  } else {
    snake.pop();
  }

  // Update screen
  render();
}

// Keyboard controls
addEventListener("keydown", (event) => {
  const keyDirections = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right"
  };

  const newDirection = keyDirections[event.key];

  if (!newDirection) return;

  event.preventDefault();

  // Prevent 180-degree turns
  if (
    (direction === "up" && newDirection === "down") ||
    (direction === "down" && newDirection === "up") ||
    (direction === "left" && newDirection === "right") ||
    (direction === "right" && newDirection === "left")
  ) {
    return;
  }

  direction = newDirection;
});

// Initial render
render();

// Start game
intervalId = setInterval(move, 400);
