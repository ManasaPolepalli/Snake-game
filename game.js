
    const canvas = document.getElementById("game");
    const ctx = canvas.getContext("2d");
    const gridSize = 20;
    const tileCount = canvas.width / gridSize;

    let snake = [{ x: 10, y: 10 }];
    let food = { x: 15, y: 15 };
    let dx = 0, dy = 0;
    let score = 0;
    let frame = 0;
    let speed = 8;
    let playing = false;
    let loopRunning = false;
    let countdownInterval;

    function gameLoop() {
      if (!playing) {
        loopRunning = false;
        return;
      }

      if (!loopRunning) {
        loopRunning = true;
        requestAnimationFrame(gameLoop);
        return;
      }

      requestAnimationFrame(gameLoop);

      if (++frame % speed !== 0) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const head = { x: snake[0].x + dx, y: snake[0].y + dy };
      snake.unshift(head);

      if (head.x === food.x && head.y === food.y) {
        score++;
        speed = Math.max(2, 8 - Math.floor(score / 5));
        food = {
          x: Math.floor(Math.random() * tileCount),
          y: Math.floor(Math.random() * tileCount),
        };
      } else {
        snake.pop();
      }

      if (
        head.x < 0 || head.x >= tileCount ||
        head.y < 0 || head.y >= tileCount ||
        snake.slice(1).some(s => s.x === head.x && s.y === head.y)
      ) {
        alert("💀 Game Over! Your score: " + score);
        resetGame();
        return;
      }

      // Draw food
      ctx.fillStyle = "red";
      drawCircle(food.x * gridSize + gridSize / 2, food.y * gridSize + gridSize / 2, gridSize / 2);

      // Draw snake
      snake.forEach((part, index) => {
        if (index === 0) {
          drawSnakeHead(part.x * gridSize, part.y * gridSize);
        } else {
          ctx.fillStyle = "#6f9";
          drawCircle(part.x * gridSize + gridSize / 2, part.y * gridSize + gridSize / 2, gridSize / 2 - 2);
        }
      });
    }

    function drawCircle(x, y, radius) {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawSnakeHead(x, y) {
      const size = gridSize;
      const centerX = x + size / 2;
      const centerY = y + size / 2;

      ctx.fillStyle = "#0f0";
      ctx.beginPath();
      ctx.arc(centerX, centerY, size / 2 - 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "black";
      const eyeRadius = 2;
      const eyeOffsetX = size / 6;
      const eyeOffsetY = size / 6;

      ctx.beginPath();
      ctx.arc(centerX - eyeOffsetX, centerY - eyeOffsetY, eyeRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(centerX + eyeOffsetX, centerY - eyeOffsetY, eyeRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "red";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY + size / 4);
      ctx.lineTo(centerX - 4, centerY + size / 2);
      ctx.moveTo(centerX, centerY + size / 4);
      ctx.lineTo(centerX + 4, centerY + size / 2);
      ctx.stroke();
    }

    function showCountdown(callback) {
      let count = 3;
      playing = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      function drawCountdown() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "white";
        ctx.font = "bold 80px Arial";
        ctx.textAlign = "center";
        ctx.fillText(count > 0 ? count : "GO!", canvas.width / 2, canvas.height / 2);
      }

      drawCountdown();
      countdownInterval = setInterval(() => {
        count--;
        drawCountdown();

        if (count < 0) {
          clearInterval(countdownInterval);
          playing = true;
          gameLoop();
          if (callback) callback();
        }
      }, 1000);
    }

    function resetGame() {
      snake = [{ x: 10, y: 10 }];
      dx = dy = 0;
      score = 0;
      speed = 8;
      playing = false;
      loopRunning = false;
    }

    // Button Handlers
    document.getElementById("startBtn").onclick = () => {
      if (!playing) {
        dx = 1;
        dy = 0;
        showCountdown();
      }
    };

    document.getElementById("quitBtn").onclick = () => {
      resetGame();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    // Controls
    document.addEventListener("keydown", e => {
      switch (e.key) {
        case "ArrowUp":
          if (dy === 0) { dx = 0; dy = -1; }
          break;
        case "ArrowDown":
          if (dy === 0) { dx = 0; dy = 1; }
          break;
        case "ArrowLeft":
          if (dx === 0) { dx = -1; dy = 0; }
          break;
        case "ArrowRight":
          if (dx === 0) { dx = 1; dy = 0; }
          break;
      }
    });
 
