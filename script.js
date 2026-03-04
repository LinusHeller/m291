const mexican = document.getElementById("mexican")
const trump = document.getElementById("trump")
const score = document.getElementById("score")

function jump() {
  mexican.classList.add("jump-animation")
  setTimeout(() => mexican.classList.remove("jump-animation"), 750)
}

document.addEventListener("keypress", (event) => {
  if (!mexican.classList.contains("jump-animation")) {
    jump()
  }
})

setInterval(() => {
  const mexicanTop = parseInt(
    window.getComputedStyle(mexican).getPropertyValue("top"),
  )
  const trumpLeft = parseInt(
    window.getComputedStyle(trump).getPropertyValue("left"),
  )
  score.innerText++

  if (trumpLeft < 0) {
    trump.style.display = "none"
  } else {
    trump.style.display = ""
  }

  if (trumpLeft < 50 && trumpLeft > 0 && mexicanTop > 150)
  score.innerText = 0; {
  }
}, 25)
