(function () {
  'use strict';

  var COLS = 10;
  var ROWS = 20;
  var CELL = 30;
  var PREVIEW_CELL = 26;
  var PREVIEW_SIZE = 104;
  var LOCK_DELAY = 500;
  var MAX_LOCK_RESETS = 15;

  var COLORS = {
    I: '#4dd0e1', O: '#ffd54f', T: '#ba68c8', S: '#81c784',
    Z: '#e57373', J: '#64b5f6', L: '#ffb74d'
  };

  var SHAPES = {
    I: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
    O: [[1, 1], [1, 1]],
    T: [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
    S: [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
    Z: [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
    J: [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
    L: [[0, 0, 1], [1, 1, 1], [0, 0, 0]]
  };

  var KICKS = [
    { x: 0, y: 0 }, { x: -1, y: 0 }, { x: 1, y: 0 },
    { x: -2, y: 0 }, { x: 2, y: 0 }, { x: 0, y: -1 },
    { x: -1, y: -1 }, { x: 1, y: -1 }
  ];

  var boardEl = document.getElementById('board');
  var nextEl = document.getElementById('next');
  var holdEl = document.getElementById('hold');
  var overlay = document.getElementById('overlay');
  var overlayKicker = document.getElementById('overlay-kicker');
  var overlayTitle = document.getElementById('overlay-title');
  var overlayText = document.getElementById('overlay-text');
  var overlayBtn = document.getElementById('overlay-btn');
  var restartBtn = document.getElementById('restart');
  var scoreEl = document.getElementById('score');
  var bestEl = document.getElementById('best');
  var linesEl = document.getElementById('lines');
  var levelEl = document.getElementById('level');

  function prepareCanvas(canvas, width, height) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  var boardCtx = prepareCanvas(boardEl, COLS * CELL, ROWS * CELL);
  var nextCtx = prepareCanvas(nextEl, PREVIEW_SIZE, PREVIEW_SIZE);
  var holdCtx = prepareCanvas(holdEl, PREVIEW_SIZE, PREVIEW_SIZE);

  var board = [];
  for (var y = 0; y < ROWS; y++) board.push(new Array(COLS).fill(null));

  var current = null;
  var nextType = null;
  var holdType = null;
  var canHold = true;
  var bag = [];
  var state = 'ready';
  var score = 0;
  var lines = 0;
  var level = 1;
  var best = loadBest();
  var dropAccumulator = 0;
  var lockElapsed = 0;
  var lockResets = 0;
  var lastTime = 0;
  var heldKeys = {};

  function loadBest() {
    try { return Number(localStorage.getItem('tetris-best')) || 0; }
    catch (e) { return 0; }
  }

  function saveBest() {
    try { localStorage.setItem('tetris-best', String(best)); }
    catch (e) { /* storage unavailable */ }
  }

  function drawType() {
    if (!bag.length) {
      bag = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
      for (var i = bag.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = bag[i]; bag[i] = bag[j]; bag[j] = tmp;
      }
    }
    return bag.pop();
  }

  function collision(matrix, px, py) {
    for (var y = 0; y < matrix.length; y++) {
      for (var x = 0; x < matrix[y].length; x++) {
        if (!matrix[y][x]) continue;
        var bx = px + x;
        var by = py + y;
        if (bx < 0 || bx >= COLS || by >= ROWS) return true;
        if (by >= 0 && board[by][bx]) return true;
      }
    }
    return false;
  }

  function rotateMatrix(matrix, dir) {
    var n = matrix.length;
    var out = [];
    for (var i = 0; i < n; i++) out.push(new Array(n).fill(0));
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n; x++) {
        if (dir > 0) out[x][n - 1 - y] = matrix[y][x];
        else out[n - 1 - x][y] = matrix[y][x];
      }
    }
    return out;
  }

  function roundRect(ctx, x, y, w, h, r) {
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function drawCell(ctx, px, py, size, type, ghost) {
    if (py + size <= 0 || py >= (ctx === boardCtx ? ROWS * CELL : PREVIEW_SIZE)) return;
    var color = COLORS[type];
    ctx.save();
    if (ghost) {
      ctx.globalAlpha = 0.32;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      roundRect(ctx, px + 1.5, py + 1.5, size - 3, size - 3, 4);
      ctx.stroke();
      ctx.globalAlpha = 0.08;
      ctx.fillStyle = color;
      ctx.fill();
    } else {
      ctx.fillStyle = color;
      roundRect(ctx, px + 1, py + 1, size - 2, size - 2, 4);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      roundRect(ctx, px + 4, py + 4, size - 8, Math.max(3, (size - 8) * 0.32), 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawMatrix(ctx, matrix, ox, oy, size, type, ghost) {
    for (var y = 0; y < matrix.length; y++) {
      for (var x = 0; x < matrix[y].length; x++) {
        if (matrix[y][x]) drawCell(ctx, ox + x * size, oy + y * size, size, type, ghost);
      }
    }
  }

  function drawPreview(ctx, type) {
    ctx.clearRect(0, 0, PREVIEW_SIZE, PREVIEW_SIZE);
    if (!type) return;
    var matrix = SHAPES[type];
    var minX = 99, maxX = -1, minY = 99, maxY = -1;
    for (var y = 0; y < matrix.length; y++) {
      for (var x = 0; x < matrix[y].length; x++) {
        if (!matrix[y][x]) continue;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
    var w = (maxX - minX + 1) * PREVIEW_CELL;
    var h = (maxY - minY + 1) * PREVIEW_CELL;
    var ox = (PREVIEW_SIZE - w) / 2 - minX * PREVIEW_CELL;
    var oy = (PREVIEW_SIZE - h) / 2 - minY * PREVIEW_CELL;
    drawMatrix(ctx, matrix, ox, oy, PREVIEW_CELL, type, false);
  }

  function draw() {
    boardCtx.clearRect(0, 0, COLS * CELL, ROWS * CELL);
    boardCtx.fillStyle = '#090c12';
    boardCtx.fillRect(0, 0, COLS * CELL, ROWS * CELL);

    boardCtx.strokeStyle = 'rgba(255,255,255,0.035)';
    boardCtx.lineWidth = 1;
    boardCtx.beginPath();
    for (var gx = 1; gx < COLS; gx++) {
      boardCtx.moveTo(gx * CELL + 0.5, 0);
      boardCtx.lineTo(gx * CELL + 0.5, ROWS * CELL);
    }
    for (var gy = 1; gy < ROWS; gy++) {
      boardCtx.moveTo(0, gy * CELL + 0.5);
      boardCtx.lineTo(COLS * CELL, gy * CELL + 0.5);
    }
    boardCtx.stroke();

    for (var y = 0; y < ROWS; y++) {
      for (var x = 0; x < COLS; x++) {
        if (board[y][x]) drawCell(boardCtx, x * CELL, y * CELL, CELL, board[y][x], false);
      }
    }

    if (current) {
      var ghostY = current.y;
      while (!collision(current.matrix, current.x, ghostY + 1)) ghostY++;
      if (ghostY !== current.y) {
        drawMatrix(boardCtx, current.matrix, current.x * CELL, ghostY * CELL, CELL, current.type, true);
      }
      drawMatrix(boardCtx, current.matrix, current.x * CELL, current.y * CELL, CELL, current.type, false);
    }
  }

  function updateStats() {
    if (score > best) { best = score; saveBest(); }
    scoreEl.textContent = score.toLocaleString();
    bestEl.textContent = best.toLocaleString();
    linesEl.textContent = String(lines);
    levelEl.textContent = String(level);
  }

  function showOverlay(kicker, title, text, button) {
    overlayKicker.textContent = kicker;
    overlayTitle.textContent = title;
    overlayText.textContent = text;
    overlayBtn.textContent = button;
    overlay.hidden = false;
  }

  function hideOverlay() { overlay.hidden = true; }

  function gravityInterval() {
    var n = level - 1;
    return Math.max(70, Math.pow(0.8 - n * 0.007, n) * 1000);
  }

  function resetLock() {
    if (lockElapsed > 0 && lockResets < MAX_LOCK_RESETS) {
      lockElapsed = 0;
      lockResets++;
    }
  }

  function spawn(type) {
    var matrix = SHAPES[type].map(function (row) { return row.slice(); });
    var piece = { type: type, matrix: matrix, x: Math.floor((COLS - matrix.length) / 2), y: 0 };
    current = piece;
    canHold = true;
    lockElapsed = 0;
    lockResets = 0;
    dropAccumulator = 0;
    if (collision(matrix, piece.x, piece.y)) gameOver();
  }

  function clearLines() {
    var cleared = 0;
    for (var y = ROWS - 1; y >= 0; y--) {
      var full = true;
      for (var x = 0; x < COLS; x++) {
        if (!board[y][x]) { full = false; break; }
      }
      if (full) {
        board.splice(y, 1);
        board.unshift(new Array(COLS).fill(null));
        cleared++;
        y++;
      }
    }
    if (cleared) {
      score += [0, 100, 300, 500, 800][cleared] * level;
      lines += cleared;
      level = Math.floor(lines / 10) + 1;
      updateStats();
    }
  }

  function lockPiece() {
    if (!current) return;
    var matrix = current.matrix;
    var px = current.x;
    var py = current.y;
    var type = current.type;
    for (var y = 0; y < matrix.length; y++) {
      for (var x = 0; x < matrix[y].length; x++) {
        if (!matrix[y][x]) continue;
        var by = py + y;
        var bx = px + x;
        if (by >= 0 && by < ROWS && bx >= 0 && bx < COLS) board[by][bx] = type;
      }
    }
    current = null;
    clearLines();
    spawn(nextType);
    nextType = drawType();
    drawPreview(nextCtx, nextType);
  }

  function gameOver() {
    state = 'gameover';
    updateStats();
    showOverlay('No more room', 'Game over', 'Score ' + score.toLocaleString() + ' · ' + lines + ' lines cleared', 'Play again');
  }

  function startGame() {
    for (var y = 0; y < ROWS; y++) board[y].fill(null);
    score = 0; lines = 0; level = 1;
    holdType = null; bag = [];
    dropAccumulator = 0; lockElapsed = 0; lockResets = 0;
    nextType = drawType();
    current = null;
    spawn(nextType);
    nextType = drawType();
    state = 'playing';
    hideOverlay();
    updateStats();
    drawPreview(nextCtx, nextType);
    drawPreview(holdCtx, null);
    draw();
    lastTime = performance.now();
  }

  function togglePause() {
    if (state === 'playing') {
      state = 'paused';
      showOverlay('Take a breath', 'Paused', 'Press P or the button to resume.', 'Resume game');
      stopAllRepeats();
    } else if (state === 'paused') {
      state = 'playing';
      hideOverlay();
      lastTime = performance.now();
    }
  }

  function move(dx) {
    if (state !== 'playing' || !current) return;
    if (!collision(current.matrix, current.x + dx, current.y)) {
      current.x += dx;
      resetLock();
    }
  }

  function stepDown(soft) {
    if (state !== 'playing' || !current) return false;
    if (!collision(current.matrix, current.x, current.y + 1)) {
      current.y++;
      lockElapsed = 0;
      lockResets = 0;
      if (soft) { score += 1; updateStats(); }
      return true;
    }
    return false;
  }

  function hardDrop() {
    if (state !== 'playing' || !current) return;
    var dropped = 0;
    while (!collision(current.matrix, current.x, current.y + 1)) {
      current.y++;
      dropped++;
    }
    score += dropped * 2;
    updateStats();
    lockPiece();
  }

  function rotate(dir) {
    if (state !== 'playing' || !current) return;
    var rotated = rotateMatrix(current.matrix, dir);
    for (var i = 0; i < KICKS.length; i++) {
      var kick = KICKS[i];
      if (!collision(rotated, current.x + kick.x, current.y + kick.y)) {
        current.matrix = rotated;
        current.x += kick.x;
        current.y += kick.y;
        resetLock();
        return;
      }
    }
  }

  function hold() {
    if (state !== 'playing' || !current || !canHold) return;
    var type = current.type;
    if (holdType) {
      var previous = holdType;
      holdType = type;
      spawn(previous);
    } else {
      holdType = type;
      spawn(nextType);
      nextType = drawType();
      drawPreview(nextCtx, nextType);
    }
    canHold = false;
    drawPreview(holdCtx, holdType);
  }

  function startRepeat(key, action, delay, rate) {
    if (state !== 'playing' || heldKeys[key]) return;
    action();
    var handle = { timeout: null, interval: null };
    handle.timeout = setTimeout(function () {
      handle.interval = setInterval(function () {
        if (state !== 'playing') { stopRepeat(key); return; }
        action();
      }, rate || 50);
    }, delay || 165);
    heldKeys[key] = handle;
  }

  function stopRepeat(key) {
    var handle = heldKeys[key];
    if (!handle) return;
    clearTimeout(handle.timeout);
    clearInterval(handle.interval);
    delete heldKeys[key];
  }

  function stopAllRepeats() {
    Object.keys(heldKeys).forEach(stopRepeat);
  }

  function onKeyDown(e) {
    var key = e.key;
    var handled = ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', ' ', 'x', 'X', 'z', 'Z', 'c', 'C', 'p', 'P', 'r', 'R', 'Enter'];
    if (handled.indexOf(key) !== -1) e.preventDefault();

    if (key === 'Enter') {
      if (state === 'paused') togglePause();
      else if (state === 'ready' || state === 'gameover') startGame();
      return;
    }
    if (key === 'p' || key === 'P') { togglePause(); return; }
    if (key === 'r' || key === 'R') { startGame(); return; }
    if (state !== 'playing') return;

    if (key === 'ArrowLeft') startRepeat('left', function () { move(-1); });
    else if (key === 'ArrowRight') startRepeat('right', function () { move(1); });
    else if (key === 'ArrowDown') startRepeat('down', function () { stepDown(true); }, 150, 45);
    else if (key === 'ArrowUp' || key === 'x' || key === 'X') rotate(1);
    else if (key === 'z' || key === 'Z') rotate(-1);
    else if (key === 'c' || key === 'C') hold();
    else if (key === ' ') hardDrop();
  }

  function onKeyUp(e) { stopRepeat(e.key); }

  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', stopAllRepeats);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && state === 'playing') togglePause();
  });

  overlayBtn.addEventListener('click', function () {
    if (state === 'paused') togglePause();
    else startGame();
  });
  restartBtn.addEventListener('click', startGame);

  document.querySelectorAll('[data-action]').forEach(function (btn) {
    var action = btn.getAttribute('data-action');
    if (action === 'left' || action === 'right' || action === 'down') {
      var key = 'btn-' + action;
      var fn = action === 'left' ? function () { move(-1); }
        : action === 'right' ? function () { move(1); }
        : function () { stepDown(true); };
      btn.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        startRepeat(key, fn, 160, 50);
      });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) {
        btn.addEventListener(ev, function () { stopRepeat(key); });
      });
    } else {
      btn.addEventListener('click', function () {
        if (action === 'rotate') rotate(1);
        else if (action === 'rotateBack') rotate(-1);
        else if (action === 'drop') hardDrop();
        else if (action === 'hold') hold();
        else if (action === 'pause') togglePause();
      });
    }
  });

  function tick(time) {
    var dt = Math.min(time - lastTime, 100);
    lastTime = time;
    if (state === 'playing') {
      dropAccumulator += dt;
      var interval = gravityInterval();
      while (dropAccumulator >= interval) {
        dropAccumulator -= interval;
        stepDown(false);
      }
      if (current && collision(current.matrix, current.x, current.y + 1)) {
        lockElapsed += dt;
        if (lockElapsed >= LOCK_DELAY) lockPiece();
      } else if (current) {
        lockElapsed = 0;
      }
    }
    draw();
    requestAnimationFrame(tick);
  }

  updateStats();
  drawPreview(nextCtx, null);
  drawPreview(holdCtx, null);
  draw();
  requestAnimationFrame(function (time) { lastTime = time; tick(time); });
})();
