function growTree() {
  document.getElementById("giftBox").style.display = "none";
  document.getElementById("tree").style.display = "block";

  let lines = document.querySelectorAll(".line");
  lines.forEach((line, i) => {
    setTimeout(() => {
      line.style.display = "block";
    }, i * 1800);
  });
}
