import { useState } from "react";
import "./TicTacToe.css";
import checkWinner from "./TicTacToe.util";

export default function TicTacToe({ size }) {
  const [grid, setGrid] = useState(
    Array.from({ length: size }, () => Array.from({ length: size }).fill(""))
  );

  const [xTurn, setXTurn] = useState(true);
  const [winner, setWinner] = useState(null);

  const handleClick = (rowIdx, colIdx) => {
    setGrid((prevGrid) => {
      if (prevGrid[rowIdx][colIdx]) return prevGrid;
      const copyGrid = prevGrid.map((row) => [...row]);
      copyGrid[rowIdx][colIdx] = xTurn ? "X" : "O";
      let winner = checkWinner(copyGrid, size);
      if (winner) {
        setWinner(winner);
        return Array.from({ length: size }, () =>
          Array.from({ length: size }).fill("")
        );
      }
      return copyGrid;
    });
    setXTurn((prev) => !prev);
  };

  return (
    <div
      className="container"
      style={{ gridTemplateColumns: `repeat(${size}, 80px)` }}
    >
      {grid.map((row, rowIdx) =>
        row.map((col, colIdx) => (
          <div
            onClick={() => handleClick(rowIdx, colIdx)}
            className="square"
            key={`${rowIdx}_${colIdx}`}
          >
            {grid[rowIdx][colIdx]}
          </div>
        ))
      )}

      <div>Winner : {winner}</div>
    </div>
  );
}
