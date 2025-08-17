/*
 * Course Code and Name: SYST 10199 Web Programming
 * Course Section: 36219
 * Instructor: Sonia Gupta
 * Assignment Name and Number: TIC TAC TOE Game, 1
 * Student Name: Stephen Brimer
 * Student Number: 991014908
 * 
 * Note: Comments are made above their respective code.
 */

/* 
 * Creates a 2-d array with each element containing a string of an empty space
*/
var board = [[" ", " ", " "], [" ", " ", " "], [" ", " ", " "]];

/* 
 * intializes value of the marker when the first cell is clicked
*/
var player = 'X';

/* 
 * A counter for how many empty cells are in the table. After each turn this 
 * is decreased by 1. When this reaches 0, the game is over
*/
var empty = 9;

/* 
 * A boolean conditional which marks the end of the game
*/
var gameOver = false;

/* 
 * This function is called when the user presses the reset button. It resets all
 * values to thei default values
*/
function reset() {
    board = [[" ", " ", " "], [" ", " ", " "], [" ", " ", " "]];
    player = 'X';
    empty = 9;
    gameOver = false;
    drawBoard(-1, -1);
}

/* 
 * This function draws and updates the board after each time a cell is clicked.
 * This function is called from within the place function, passing the values
 * of the cell (row and column) as an argument. The function also changes the 
 * background of the cell from white to light blue.
*/
function drawBoard(prow, pcol) {
    for (var row = 0; row < 3; row++)
        for (var col = 0; col < 3; col++) {
            var cell = document.getElementById("cell" + row + col);
            cell.innerHTML = board[row][col];
            cell.style["color"] = "black";
            if (row == prow && col == pcol)
                cell.style["backgroundColor"] = "lightBlue";
            else
                cell.style["backgroundColor"] = "";
        }
    document.getElementById("player").innerHTML = player;
    document.getElementById("message").style["visibility"] = "visible";
}

/* 
 * This function is called once the player clicks on one of the cells. It first
 * checks to see that the game hasnt concluded and the cell is empty before
 * placing the current value of player (either X or O) into the cell. It then 
 * decriments the value of empty(how many empty cells are present), redraws the 
 * board, and then checks to see if a winning condition has been found by
 * calling the checkWin function.
*/
function place(row, col) {
    if (!gameOver && board[row][col] == " ") {
        board[row][col] = player;
        if (player == "X")
            player = "O";
        else
            player = "X";
        empty--;
        drawBoard(row, col);
        checkWin();
    }
}

/* 
 * This function checks to see if the current state of the board results. 
*/
function checkWin() {
    /* 
     * This loop checks from the first element of a row in the array is occupied
     * by a value (or not a string of " ") and that the rest of that row is
     * also of the same character. If it returns true, it calls the
     * highlightWinRow and endgame functions (described below) and returns 
     * these values to the place function.
    */
    for (var row = 0; row < 3; row++)
        if (board[row][0] != " " && board[row][0] == board[row][1] && board[row][0] == board[row][2]) {
            highlightWinRow(row);
            endGame();
            return;
        }
    /* 
     * This loop checks from the first element of a column in the array is 
     * occupied by a value (or not a string of " ") and that the rest of that 
     * column is also of the same character. If it returns true, it calls the
     * highlightWinCol and endgame functions (described below) and returns 
     * these values to the place function.
    */
    for (var col = 0; col < 3; col++)
        if (board[0][col] != " " && board[0][col] == board[1][col] && board[0][col] == board[2][col]) {
            highlightWinCol(col);
            endGame();
            return;
        }
    
    /* 
     * This is-statement checks from the top-left element in the array is occupied
     * by a value (or not a string of " ") and that center and bottom-right
     * element are also of the same character. If it returns true, it calls the
     * highlightWinDiag and endgame functions (described below) and returns 
     * these values to the place function.
    */
    if (board[0][0] != " " && board[0][0] == board[1][1] && board[0][0] == board[2][2]) {
        highlightWinDiag(1);
        endGame();
        return;
    }
    
    /* 
     * This if-statement checks from the top-right element in the array is occupied
     * by a value (or not a string of " ") and that center and bottom-left
     * element are also of the same character. If it returns true, it calls the
     * highlightWinDiag and endgame functions (described below) and returns 
     * these values to the place function.
    */
    if (board[0][2] != " " && board[0][2] == board[1][1] && board[0][2] == board[2][0]) {
        highlightWinDiag(-1);
        endGame();
        return;
    }
    /* 
     * This if-statement checks to see if all cells have been filled. If it
     * returns true, the endgame function is called.
    */
    if (empty == 0) {
        endGame();
    }
}
/* 
 * This function is called when once either player has won the game or if
 * all the cells have been filled (no one has won). It changes the value of the 
 * gameOver boolean and hides the player-turn message.
*/
function endGame() {
    gameOver = true;
    document.getElementById("message").style["visibility"] = "hidden";
}

/*
 * This function is called when when the game is won with a row of the same 
 * value. It changes the text colour from black to red and the background to 
 * white.
 */
function highlightWinRow(row) {
    for (var col = 0; col < 3; col++) {
        var cell = document.getElementById("cell" + row + col);
        cell.style["color"] = "red";
        cell.style["backgroundColor"] = "";
    }
}

/*
 * This function is called when when the game is won with a column of the same 
 * value. It changes the text colour from black to red and the background to 
 * white.
 */
function highlightWinCol(col) {
    for (var row = 0; row < 3; row++) {
        var cell = document.getElementById("cell" + row + col);
        cell.style["color"] = "red";
        cell.style["backgroundColor"] = "";
    }
}

/*
 * This function is called when when the game is won with a diagonal of the same 
 * value. It changes the text colour from black to red and the background to 
 * white. If the argument passed is 1, the winning pattern starts at the top
 * left and goes to the bottom right. If the argument passed is -1 then the
 * winning pattern starts at the top right and goes to the bottom left. Again,
 * changing the text from black to red and the background colour of the cell
 * to white.
 */
function highlightWinDiag(diag) {
    var col = 0;
    if (diag == -1)
        col = 2;
    for (var row = 0; row < 3; row++, col += diag) {
        var cell = document.getElementById("cell" + row + col);
        cell.style["color"] = "red";
        cell.style["backgroundColor"] = "";
    }
}