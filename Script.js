const board = document.querySelector(".board");
const blockHeight = 100;
const blockWidth = 100;

const cols = Math.floor(board.clientHeight / blockHeight);
const rows = Math.floor(board.clientWidth / blockWidth);

// for (let i = 0; i < rows * cols; i++)
// {
//     const block = document.createElement('div');
//     block.classList.add("block");
//     board.appendChild(block);
// }

const blocks = [];
const snake = [
  {x : 1, y :2},
  {x : 1, y: 3},
  {x : 1, y: 4}
];
let direction = "down";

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
    snake.forEach(segment =>{
      blocks[ `${segment.x}-${segment.y}` ].classList.add("fill");
    })
}