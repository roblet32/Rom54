export class SnakeGameSystem {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.snake = [];
        this.food = {};
        this.direction = 'right';
        this.nextDirection = 'right';
        this.gameRunning = false;
        this.gameOver = false;
        this.score = 0;
        this.highScore = localStorage.getItem('snakeHighScore') || 0;
        this.gameSpeed = 150;
        this.gameLoop = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.createCanvas();
        this.resetGame();
    }

    setupEventListeners() {
        // Botones del juego
        const startBtn = document.getElementById('snake-start-btn');
        const resetBtn = document.getElementById('snake-reset-btn');

        if (startBtn) {
            startBtn.addEventListener('click', () => this.startGame());
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetGame());
        }

        // Controles de teclado
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
    }

    createCanvas() {
        const gameContainer = document.getElementById('snake-game-container');
        if (!gameContainer) return;

        // Limpiar contenedor
        gameContainer.innerHTML = '';

        // Crear canvas
        this.canvas = document.createElement('canvas');
        this.canvas.width = 400;
        this.canvas.height = 400;
        this.canvas.style.border = '2px solid #333';
        this.canvas.style.borderRadius = '8px';
        this.canvas.style.backgroundColor = '#1a1a1a';

        this.ctx = this.canvas.getContext('2d');
        gameContainer.appendChild(this.canvas);
    }

    resetGame() {
        this.snake = [
            { x: 10, y: 10 },
            { x: 9, y: 10 },
            { x: 8, y: 10 }
        ];
        this.direction = 'right';
        this.nextDirection = 'right';
        this.score = 0;
        this.gameRunning = false;
        this.gameOver = false;
        this.generateFood();
        this.updateDisplay();
        this.draw();
    }

    startGame() {
        if (this.gameRunning) return;

        this.gameRunning = true;
        this.gameOver = false;
        this.startGameLoop();

        // Cambiar texto del botón
        const startBtn = document.getElementById('snake-start-btn');
        if (startBtn) {
            startBtn.textContent = '🎮 Jugando...';
            startBtn.disabled = true;
        }
    }



    startGameLoop() {
        this.gameLoop = setInterval(() => {
            this.update();
            this.draw();
        }, this.gameSpeed);
    }

    handleKeyPress(e) {
        if (!this.gameRunning) return;

        switch (e.key) {
            case 'ArrowUp':
                if (this.direction !== 'down') {
                    this.nextDirection = 'up';
                }
                break;
            case 'ArrowDown':
                if (this.direction !== 'up') {
                    this.nextDirection = 'down';
                }
                break;
            case 'ArrowLeft':
                if (this.direction !== 'right') {
                    this.nextDirection = 'left';
                }
                break;
            case 'ArrowRight':
                if (this.direction !== 'left') {
                    this.nextDirection = 'right';
                }
                break;
        }
    }

    update() {
        // Actualizar dirección
        this.direction = this.nextDirection;

        // Mover la serpiente
        const head = { ...this.snake[0] };

        switch (this.direction) {
            case 'up':
                head.y--;
                break;
            case 'down':
                head.y++;
                break;
            case 'left':
                head.x--;
                break;
            case 'right':
                head.x++;
                break;
        }

        // Verificar colisiones con bordes
        if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20) {
            this.gameOver = true;
            this.endGame();
            return;
        }

        // Verificar colisión con la serpiente
        if (this.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            this.gameOver = true;
            this.endGame();
            return;
        }

        // Agregar nueva cabeza
        this.snake.unshift(head);

        // Verificar si come la comida
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score += 10;
            this.generateFood();
            this.increaseSpeed();
        } else {
            // Remover cola si no comió
            this.snake.pop();
        }
    }

    generateFood() {
        do {
            this.food = {
                x: Math.floor(Math.random() * 20),
                y: Math.floor(Math.random() * 20)
            };
        } while (this.snake.some(segment => segment.x === this.food.x && segment.y === this.food.y));
    }

    increaseSpeed() {
        if (this.gameSpeed > 50) {
            this.gameSpeed -= 2;
            if (this.gameLoop) {
                clearInterval(this.gameLoop);
                this.startGameLoop();
            }
        }
    }

    draw() {
        if (!this.ctx) return;

        // Limpiar canvas
        this.ctx.fillStyle = '#1a1a1a';
        this.ctx.fillRect(0, 0, 400, 400);

        // Dibujar grid
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 1;
        for (let i = 0; i <= 20; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * 20, 0);
            this.ctx.lineTo(i * 20, 400);
            this.ctx.stroke();

            this.ctx.beginPath();
            this.ctx.moveTo(0, i * 20);
            this.ctx.lineTo(400, i * 20);
            this.ctx.stroke();
        }

        // Dibujar serpiente
        this.snake.forEach((segment, index) => {
            if (index === 0) {
                // Cabeza
                this.ctx.fillStyle = '#4CAF50';
            } else {
                // Cuerpo
                this.ctx.fillStyle = '#45a049';
            }

            this.ctx.fillRect(segment.x * 20 + 1, segment.y * 20 + 1, 18, 18);

            // Ojos en la cabeza
            if (index === 0) {
                this.ctx.fillStyle = '#000';
                this.ctx.fillRect(segment.x * 20 + 4, segment.y * 20 + 4, 3, 3);
                this.ctx.fillRect(segment.x * 20 + 13, segment.y * 20 + 4, 3, 3);
            }
        });

        // Dibujar comida
        this.ctx.fillStyle = '#ff6b6b';
        this.ctx.fillRect(this.food.x * 20 + 2, this.food.y * 20 + 2, 16, 16);

        // Brillo en la comida
        this.ctx.fillStyle = '#ff8e8e';
        this.ctx.fillRect(this.food.x * 20 + 4, this.food.y * 20 + 4, 4, 4);
    }

    endGame() {
        this.gameRunning = false;
        clearInterval(this.gameLoop);
        this.gameLoop = null;

        // Actualizar high score
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('snakeHighScore', this.highScore);
        }

        // Mostrar mensaje de game over
        this.showGameOver();

        // Restaurar botón de inicio
        const startBtn = document.getElementById('snake-start-btn');
        if (startBtn) {
            startBtn.textContent = '🎮 Jugar de Nuevo';
            startBtn.disabled = false;
        }
    }

    showGameOver() {
        if (!this.ctx) return;

        // Overlay semi-transparente
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        this.ctx.fillRect(0, 0, 400, 400);

        // Mensaje de game over
        this.ctx.fillStyle = '#ff6b6b';
        this.ctx.font = 'bold 24px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('GAME OVER', 200, 150);

        this.ctx.fillStyle = '#ffffff';
        this.ctx.font = '18px Arial';
        this.ctx.fillText(`Puntuación: ${this.score}`, 200, 180);
        this.ctx.fillText(`Mejor: ${this.highScore}`, 200, 200);
        this.ctx.fillText('Presiona "Jugar de Nuevo"', 200, 230);
    }

    updateDisplay() {
        const scoreElement = document.getElementById('snake-score');
        const highScoreElement = document.getElementById('snake-high-score');
        const speedElement = document.getElementById('snake-speed');

        if (scoreElement) scoreElement.textContent = this.score;
        if (highScoreElement) highScoreElement.textContent = this.highScore;
        if (speedElement) speedElement.textContent = Math.round((150 - this.gameSpeed) / 2);
    }
}
