const boardElement = document.getElementById("board");

const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
const ranks = [8, 7, 6, 5, 4, 3, 2, 1];

const pieces = {
    a1: "♖", b1: "♘", c1: "♗", d1: "♕", e1: "♔", f1: "♗", g1: "♘", h1: "♖",
    a2: "♙", b2: "♙", c2: "♙", d2: "♙", e2: "♙", f2: "♙", g2: "♙", h2: "♙",

    a8: "♜", b8: "♞", c8: "♝", d8: "♛", e8: "♚", f8: "♝", g8: "♞", h8: "♜",
    a7: "♟", b7: "♟", c7: "♟", d7: "♟", e7: "♟", f7: "♟", g7: "♟", h7: "♟"
};

// 1️⃣ BUAT PAPAN DULU
for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {

        const cell = document.createElement("div");
        cell.classList.add("cell");

        const isWhite = (row + col) % 2 === 0;
        cell.classList.add(isWhite ? "white" : "black");

        const pos = files[col] + ranks[row];
        cell.dataset.pos = pos;

        boardElement.appendChild(cell);
    }
}

// 2️⃣ BARU ISI BIDAK
document.querySelectorAll(".cell").forEach(cell => {
    const pos = cell.dataset.pos;
    if (pieces[pos]) {
        cell.textContent = pieces[pos];
    }
});

let selectedCell = null;

boardElement.addEventListener("click", function (e) {
    const cell = e.target;

    if (!cell.classList.contains("cell")) return;

    // hapus seleksi lama
    if (selectedCell) {
        selectedCell.classList.remove("selected");
    }

    // pilih jika ada bidak
    if (cell.textContent.trim() !== "") {
        cell.classList.add("selected");
        selectedCell = cell;
    } else {
        selectedCell = null;
    }
});
