const board = document.querySelector(".board");
const blockHeight = 100;
const blockWidth = 100;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

// for (let i = 0; i < rows * cols; i++)
// {
//     const block = document.createElement('div');
//     block.classList.add("block");
//     board.appendChild(block);
// }

const blocks = [];
const snake = [
  {x : 1, y :2},
];
let direction = "down";
let IntervalId = null;

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    block.innerText = `${row}-${col}`;

    blocks.push(block);
  }
}


function render() {
    snake.forEach(segment => {
        const index = segment.x * cols + segment.y;
        blocks[index].classList.add("fill");
    });
}

IntervalId = setInterval(() => {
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

    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
      alert("Game Over");
      clearInterval(IntervalId);
    }

    // Remove the previous tail
    const tail = snake[snake.length - 1];
    const tailIndex = tail.x * cols + tail.y;
    blocks[tailIndex].classList.remove("fill");

    // Add the new head
    snake.unshift(head);

    // Remove the old tail from the array
    snake.pop();

    render();

}, 400);

addEventListener("keydown", (event) => {
  if(event.key ==="ArrowUp") {
    direction = "up";
  }
  else if(event.key === "ArrowDown") {
    direction = "down";
  }
  else if (event.key === "ArrowLeft") {
    direction = "left";
  }
  else if (event.key === "ArrowRight") {
    direction = "right";
  }
})

