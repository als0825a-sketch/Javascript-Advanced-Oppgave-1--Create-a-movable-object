const box = document.getElementById("box")

let x = 100;
let y = 500;



document.addEventListener("click", function(e) {
  console.log("X:", e.clientX, "Y:", e.clientY)
})
document.addEventListener("click", function(e) {
  x = e.clientX
  y = e.clientY
})


const boxWidth = 50
const boxHeight = 50



const keyboard = new Keyboard()
function loop() {
  // console.log(keyboard.up)
 
  if (keyboard.up) {
    y -= 4
  } 
  if (keyboard.down) {
    y += 4
  }
  if (keyboard.right) {
    x += 4
  }
  if (keyboard.left) {
    x -= 4
  }

  if (x < 0) x = 0
  if (y < 0) y = 0
  if (x > window.innerWidth - boxWidth) x = window.innerWidth - boxWidth
  if (y > window.innerHeight - boxHeight) y = window.innerHeight - boxHeight

  
  box.style.left = `${x}px`;
  box.style.top = `${y}px`;
  requestAnimationFrame(loop)
}



loop()
