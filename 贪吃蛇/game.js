// 游戏配置
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const gridSize = 20;
const tileCount = canvas.width / gridSize;

// 游戏状态
let snake = [{ x: 10, y: 10 }];
let food = {};
let dx = 0;
let dy = 0;
let score = 0;
let highScore = localStorage.getItem('snakeHighScore') || 0;
let gameRunning = false;
let gameLoop;

// DOM 元素
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('high-score');
const gameOverScreen = document.getElementById('gameOver');
const startScreen = document.getElementById('startScreen');
const finalScoreElement = document.getElementById('finalScore');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');

// 方向按钮
const upBtn = document.getElementById('upBtn');
const downBtn = document.getElementById('downBtn');
const leftBtn = document.getElementById('leftBtn');
const rightBtn = document.getElementById('rightBtn');

// 初始化
if (highScoreElement) {
    highScoreElement.textContent = highScore;
}
generateFood();

// 生成食物
function generateFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
    
    // 确保食物不会生成在蛇身上
    for (let segment of snake) {
        if (segment.x === food.x && segment.y === food.y) {
            generateFood();
            return;
        }
    }
}

// 绘制游戏
function drawGame() {
    clearCanvas();
    drawSnake();
    drawFood();
}

// 清空画布
function clearCanvas() {
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// 绘制蛇
function drawSnake() {
    ctx.fillStyle = '#667eea';
    for (let segment of snake) {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
    }
    
    // 蛇头用不同颜色
    ctx.fillStyle = '#764ba2';
    ctx.fillRect(snake[0].x * gridSize, snake[0].y * gridSize, gridSize - 2, gridSize - 2);
}

// 绘制食物
function drawFood() {
    ctx.fillStyle = '#ff6b6b';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
}

// 移动蛇
function moveSnake() {
    // 如果还没有设置方向，不移动
    if (dx === 0 && dy === 0) {
        return;
    }
    
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    
    // 检查墙壁碰撞
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
        gameOver();
        return;
    }
    
    // 检查自身碰撞
    for (let segment of snake) {
        if (head.x === segment.x && head.y === segment.y) {
            gameOver();
            return;
        }
    }
    
    snake.unshift(head);
    
    // 检查是否吃到食物
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.textContent = score;
        generateFood();
        
        // 更新最高分
        if (score > highScore) {
            highScore = score;
            highScoreElement.textContent = highScore;
            localStorage.setItem('snakeHighScore', highScore);
        }
    } else {
        snake.pop();
    }
}

// 游戏循环
function gameStep() {
    if (!gameRunning) return;
    
    moveSnake();
    drawGame();
}

// 开始游戏
function startGame() {
    // 重置游戏状态
    snake = [{ x: 10, y: 10 }];
    dx = 0;
    dy = 0;
    score = 0;
    scoreElement.textContent = score;
    gameRunning = true;
    
    // 隐藏开始界面
    startScreen.classList.add('hidden');
    gameOverScreen.classList.add('hidden');
    
    // 生成新食物
    generateFood();
    
    // 开始游戏循环
    gameLoop = setInterval(gameStep, 150);
}

// 游戏结束
function gameOver() {
    gameRunning = false;
    clearInterval(gameLoop);
    finalScoreElement.textContent = score;
    gameOverScreen.classList.remove('hidden');
}

// 改变方向
function changeDirection(newDx, newDy) {
    // 防止反向移动
    if ((dx === -newDx && dy === -newDy) || (dx === newDx && dy === newDy)) {
        return;
    }
    dx = newDx;
    dy = newDy;
}

// 键盘控制
document.addEventListener('keydown', (e) => {
    if (!gameRunning && e.key !== 'Enter') return;
    
    switch(e.key) {
        case 'ArrowUp':
            e.preventDefault();
            changeDirection(0, -1);
            break;
        case 'ArrowDown':
            e.preventDefault();
            changeDirection(0, 1);
            break;
        case 'ArrowLeft':
            e.preventDefault();
            changeDirection(-1, 0);
            break;
        case 'ArrowRight':
            e.preventDefault();
            changeDirection(1, 0);
            break;
        case 'Enter':
            if (!gameRunning) {
                startGame();
            }
            break;
    }
});

// 按钮控制
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', startGame);

upBtn.addEventListener('click', () => {
    if (gameRunning) changeDirection(0, -1);
});
downBtn.addEventListener('click', () => {
    if (gameRunning) changeDirection(0, 1);
});
leftBtn.addEventListener('click', () => {
    if (gameRunning) changeDirection(-1, 0);
});
rightBtn.addEventListener('click', () => {
    if (gameRunning) changeDirection(1, 0);
});

// 初始绘制
drawGame();

