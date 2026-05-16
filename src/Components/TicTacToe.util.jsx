export default function checkWinner(board, size) {
  for (let i = 0; i < size; i++) {
    const winner = board[i][0];
    if (!winner) continue;
    let isWinnerFound = true;
    for (let j = 1; j < size; j++) {
      if (board[i][j] != winner) {
        isWinnerFound = false;
        break;
      }
    }

    if (isWinnerFound) {
      return winner;
    }
  }

  for (let i = 0; i < size; i++) {
    const winner = board[0][i];
    if (!winner) continue;
    let isWinnerFound = true;
    for (let j = 1; j < size; j++) {
      if (board[j][i] != winner) {
        isWinnerFound = false;
        break;
      }
    }

    if (isWinnerFound) {
      return winner;
    }
  }

  let i = 1,
    j = 1;
  let winner = board[0][0];
  if (winner) {
    let isWinnerFound = true;
    while (i < size && j < size) {
      if (board[i][j] != winner) {
        isWinnerFound = false;
        break;
      }
      i++;
      j++;
    }
    if (isWinnerFound) {
      return winner;
    }
  }

  i = 1;
  j = size - 2;
  winner = board[0][size - 1];

  if (winner) {
    let isWinnerFound = true;
    while (i < size && j >= 0) {
      if (board[i][j] != winner) {
        isWinnerFound = false;
        break;
      }
      i++;
      j--;
    }

    if (isWinnerFound) {
      return winner;
    }
  }
}
