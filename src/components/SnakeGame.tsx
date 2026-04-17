import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

type Point = { x: number; y: number };

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  
  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      isOccupied = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setHasStarted(true);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling when playing
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) {
        if (e.key === ' ') resetGame();
        return;
      }

      const currDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currDir.y === 0) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currDir.y === 0) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currDir.x === 0) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currDir.x === 0) directionRef.current = { x: 1, y: 0 };
          break;
        case ' ':
          if (!hasStarted) {
            resetGame();
          } else {
            setIsPaused((p) => !p);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, hasStarted]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const curDir = directionRef.current;
        const newHead = { x: head.x + curDir.x, y: head.y + curDir.y };

        // Check Wall Collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check Self Collision
        if (
          prevSnake.some(
            (segment) => segment.x === newHead.x && segment.y === newHead.y
          )
        ) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check Food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10 * (newSnake.length / 2));
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        setDirection(curDir);
        return newSnake;
      });
    };

    const speed = Math.max(50, BASE_SPEED - score / 5);
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [food, gameOver, isPaused, generateFood, score]);

  return (
    <div className="flex flex-col items-center justify-center p-4 border-4 border-cyan-400 glow-border-cyan bg-black/60 relative backdrop-blur-sm z-10">
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-fuchsia-500 -ml-2 -mt-2"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-fuchsia-500 -mr-2 -mt-2"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-fuchsia-500 -ml-2 -mb-2"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-fuchsia-500 -mr-2 -mb-2"></div>

      <div className="w-full flex justify-between items-center mb-4 px-2 border-b-2 border-cyan-900 pb-2">
        <h1 className="text-2xl font-display text-cyan-400 glow-text-cyan glitch-text" data-text="Ouroboros.exe">Ouroboros.exe</h1>
        <div className="text-fuchsia-500 text-xl font-bold glow-text-magenta">
          SCORE: <span className="text-white">{Math.floor(score)}</span>
        </div>
      </div>

      <div 
        className="relative bg-zinc-950 border border-cyan-900/50"
        style={{
          width: `${GRID_SIZE * 20}px`,
          height: `${GRID_SIZE * 20}px`,
          backgroundImage: 'linear-gradient(#0a192f 1px, transparent 1px), linear-gradient(90deg, #0a192f 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      >
        {snake.map((segment, index) => (
          <div
            key={index}
            className={`absolute ${index === 0 ? 'bg-cyan-300 z-10' : 'bg-cyan-500/80'} shadow-[0_0_8px_#00ffff]`}
            style={{
              width: '18px',
              height: '18px',
              left: `${segment.x * 20 + 1}px`,
              top: `${segment.y * 20 + 1}px`,
              // Add a bit of visual instability to the snake body
              transform: `translate(${Math.random() > 0.8 && !isPaused ? Math.random() * 2 - 1 : 0}px, 0)`
            }}
          />
        ))}

        <div
          className="absolute bg-fuchsia-500 animate-pulse shadow-[0_0_12px_#ff00ff]"
          style={{
            width: '16px',
            height: '16px',
            left: `${food.x * 20 + 2}px`,
            top: `${food.y * 20 + 2}px`,
            clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' // Diamond shape for data packet
          }}
        />

        {(!hasStarted || gameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-20 backdrop-blur-sm">
            {gameOver ? (
              <>
                <div className="text-4xl font-display text-red-500 mb-2 glow-text-magenta glitch-text text-center leading-tight" data-text="SYSTEM_FAILURE">SYSTEM_FAILURE</div>
                <div className="text-cyan-400 mb-6 font-mono">FINAL_SCORE_HASH: {Math.floor(score)}</div>
                <p className="text-gray-400 animate-pulse font-mono text-sm tracking-widest text-center">PRESS [SPACE] TO REBOOT SEQUENCE</p>
              </>
            ) : !hasStarted ? (
              <>
                <div className="text-cyan-400 font-display text-xl mb-6 text-center leading-tight">INITIALIZE_ROUTINE?</div>
                <p className="text-fuchsia-500 animate-pulse text-lg font-mono">PRESS [SPACE] TO EXECUTE</p>
              </>
            ) : (
              <div className="text-cyan-400 font-display text-2xl animate-pulse tracking-widest">PAUSED</div>
            )}
            <div className="mt-8 text-xs text-zinc-600 font-mono">
              CONTROLS: W/A/S/D or ARROWS | PAUSE: SPACE
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
