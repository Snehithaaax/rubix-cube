class Cube {
  constructor() {
    
    this.state = {
      U: Array(9).fill().map((_, i) => ({ color: 'w', num: i })),
      D: Array(9).fill().map((_, i) => ({ color: 'y', num: i })),
      L: Array(9).fill().map((_, i) => ({ color: 'o', num: i })),
      R: Array(9).fill().map((_, i) => ({ color: 'r', num: i })),
      F: Array(9).fill().map((_, i) => ({ color: 'g', num: i })),
      B: Array(9).fill().map((_, i) => ({ color: 'b', num: i })),
    };
    this.render();
  }

  rotateFace(face) {
    const s = this.state[face];
    this.state[face] = [
      s[6], s[3], s[0],
      s[7], s[4], s[1],
      s[8], s[5], s[2],
    ];
  }


  rotateFront() {
    this.rotateFace('F');
    const U = [...this.state.U], R = [...this.state.R], D = [...this.state.D], L = [...this.state.L];

    this.state.U[6] = L[8]; this.state.U[7] = L[5]; this.state.U[8] = L[2];
    this.state.R[0] = U[6]; this.state.R[3] = U[7]; this.state.R[6] = U[8];
    this.state.D[2] = R[0]; this.state.D[1] = R[3]; this.state.D[0] = R[6];
    this.state.L[8] = D[2]; this.state.L[5] = D[1]; this.state.L[2] = D[0];

    this.render();
  }

  rotateBack() {
    this.rotateFace('B');
    const U = [...this.state.U], R = [...this.state.R], D = [...this.state.D], L = [...this.state.L];

    this.state.U[0] = R[2]; this.state.U[1] = R[5]; this.state.U[2] = R[8];
    this.state.R[2] = D[8]; this.state.R[5] = D[7]; this.state.R[8] = D[6];
    this.state.D[6] = L[0]; this.state.D[7] = L[3]; this.state.D[8] = L[6];
    this.state.L[0] = U[2]; this.state.L[3] = U[1]; this.state.L[6] = U[0];

    this.render();
  }

  rotateRight() {
    this.rotateFace('R');
    const U = [...this.state.U], F = [...this.state.F], D = [...this.state.D], B = [...this.state.B];

    this.state.U[2] = F[2]; this.state.U[5] = F[5]; this.state.U[8] = F[8];
    this.state.F[2] = D[2]; this.state.F[5] = D[5]; this.state.F[8] = D[8];
    this.state.D[2] = B[6]; this.state.D[5] = B[3]; this.state.D[8] = B[0];
    this.state.B[6] = U[2]; this.state.B[3] = U[5]; this.state.B[0] = U[8];

    this.render();
  }

  rotateLeft() {
    this.rotateFace('L');
    const U = [...this.state.U], F = [...this.state.F], D = [...this.state.D], B = [...this.state.B];

    this.state.U[0] = B[8]; this.state.U[3] = B[5]; this.state.U[6] = B[2];
    this.state.F[0] = U[0]; this.state.F[3] = U[3]; this.state.F[6] = U[6];
    this.state.D[0] = F[0]; this.state.D[3] = F[3]; this.state.D[6] = F[6];
    this.state.B[2] = D[6]; this.state.B[5] = D[3]; this.state.B[8] = D[0];

    this.render();
  }

  rotateUp() {
    this.rotateFace('U');
    const F = [...this.state.F], R = [...this.state.R], B = [...this.state.B], L = [...this.state.L];

    this.state.F[0] = R[0]; this.state.F[1] = R[1]; this.state.F[2] = R[2];
    this.state.R[0] = B[0]; this.state.R[1] = B[1]; this.state.R[2] = B[2];
    this.state.B[0] = L[0]; this.state.B[1] = L[1]; this.state.B[2] = L[2];
    this.state.L[0] = F[0]; this.state.L[1] = F[1]; this.state.L[2] = F[2];

    this.render();
  }

  rotateDown() {
    this.rotateFace('D');
    const F = [...this.state.F], R = [...this.state.R], B = [...this.state.B], L = [...this.state.L];

    this.state.F[6] = L[6]; this.state.F[7] = L[7]; this.state.F[8] = L[8];
    this.state.R[6] = F[6]; this.state.R[7] = F[7]; this.state.R[8] = F[8];
    this.state.B[6] = R[6]; this.state.B[7] = R[7]; this.state.B[8] = R[8];
    this.state.L[6] = B[6]; this.state.L[7] = B[7]; this.state.L[8] = B[8];

    this.render();
  }

  mix() {
    const moves = [
      this.rotateFront.bind(this),
      this.rotateBack.bind(this),
      this.rotateRight.bind(this),
      this.rotateLeft.bind(this),
      this.rotateUp.bind(this),
      this.rotateDown.bind(this)
    ];

    for (let i = 0; i < 20; i++) {
      moves[Math.floor(Math.random() * moves.length)]();
    }
  }


  solve() {
    this.state = {
      U: Array(9).fill().map((_, i) => ({ color: 'w', num: i })),
      D: Array(9).fill().map((_, i) => ({ color: 'y', num: i })),
      L: Array(9).fill().map((_, i) => ({ color: 'o', num: i })),
      R: Array(9).fill().map((_, i) => ({ color: 'r', num: i })),
      F: Array(9).fill().map((_, i) => ({ color: 'g', num: i })),
      B: Array(9).fill().map((_, i) => ({ color: 'b', num: i })),
    };
    this.render();
  }


  render() {
    document.getElementById("container").innerHTML = getCubeSvg(this.state);
  }
}


function getCubeSvg(state) {
  const colors = { r: "red", g: "green", b: "blue", y: "yellow", o: "orange", w: "white" };

  const faces = { U: state.U, R: state.R, F: state.F, D: state.D, L: state.L, B: state.B };

  function renderFace(faceStickers) {
    return `<div class="face">
      ${faceStickers.map(smallsq => `
        <div class="smallsq" style="
          background: ${colors[smallsq.color]};
          color: black;
          display: flex;
          justify-content: center;
          align-items: center;
          font-weight: bold;
          font-size: 14px;
        ">
          ${smallsq.num}
        </div>
      `).join('')}
    </div>`;
  }

  return `
    <div class="cube-net">
      <div class="row"><div class="empty"></div>${renderFace(faces.U)}<div class="empty"></div><div class="empty"></div></div>
      <div class="row">${renderFace(faces.L)}${renderFace(faces.F)}${renderFace(faces.R)}${renderFace(faces.B)}</div>
      <div class="row"><div class="empty"></div>${renderFace(faces.D)}<div class="empty"></div><div class="empty"></div></div>
    </div>
  `;
}

// Create cube instance
const cube = new Cube();
