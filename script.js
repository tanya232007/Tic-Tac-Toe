const cells = document.getElementsByClassName("box");
let player = "X";
let gameOver = false;
function restart() {
    for (let i = 0; i < cells.length; i++) {
        cells[i].innerHTML = "";
        cells[i].style.backgroundColor = "white";
    }
    player = "X";
    gameOver = false;
}
function playerClick(index) {
    if (gameOver) {
        return;
    }
    if (cells[index].innerHTML != "") {
        return;
    }
    cells[index].innerHTML = player;
    checkWinner();
    if (!gameOver) {
        if (player == "X") {
            player = "O";
        } else {
            player = "X";
        }
    }
}
function winner(a, b, c) {
    cells[a].style.backgroundColor = "lightgreen";
    cells[b].style.backgroundColor = "lightgreen";
    cells[c].style.backgroundColor = "lightgreen";
    gameOver = true;
    setTimeout(() => {
        alert(player + " Won The Match");
        restart();
    }, 100);
}
function checkWinner(){
    if (player == cells[0].innerHTML &&
        player == cells[1].innerHTML &&
        player == cells[2].innerHTML) {
        winner(0, 1, 2);
    }
    else if (player == cells[3].innerHTML &&
        player == cells[4].innerHTML &&
        player == cells[5].innerHTML) {
        winner(3, 4, 5);
    }
    else if (player == cells[6].innerHTML &&
        player == cells[7].innerHTML &&
        player == cells[8].innerHTML) {
        winner(6, 7, 8);
    }
    else if (player == cells[0].innerHTML &&
        player == cells[3].innerHTML &&
        player == cells[6].innerHTML) {
        winner(0, 3, 6);
    }
    else if (player == cells[1].innerHTML &&
        player == cells[4].innerHTML &&
        player == cells[7].innerHTML) {
        winner(1, 4, 7);
    }
    else if (player == cells[2].innerHTML &&
        player == cells[5].innerHTML &&
        player == cells[8].innerHTML) {
        winner(2, 5, 8);
    }
    else if (player == cells[0].innerHTML &&
        player == cells[4].innerHTML &&
        player == cells[8].innerHTML) {
        winner(0, 4, 8);
    }
    else if (player == cells[2].innerHTML &&
        player == cells[4].innerHTML &&
        player == cells[6].innerHTML) {
        winner(2, 4, 6);
    }
    let count = 0;

    for (let i = 0; i < cells.length; i++) {
        if (cells[i].innerHTML != "") {
            count++;
        }
    }
    if (count == 9 && !gameOver) {
        setTimeout(() => {
            alert("Match Draw");
            restart();
        }, 100);
    }
}