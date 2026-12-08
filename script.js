
const card = document.getElementById("card");

// 點擊名片翻面
card.addEventListener("click", function() {
  card.classList.toggle("flipped");
});

// 鍵盤也能翻面
card.addEventListener("keydown", function(e) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    card.classList.toggle("flipped");
  }
});

// 點擊 Instagram 不要觸發翻面
document.querySelector(".ig-search")
  .addEventListener("click", function(e) {
    e.stopPropagation();
  });


const jumpPhoto = document.getElementById("jumpPhoto");

jumpPhoto.addEventListener("click", function(event) {

  // 防止整張名片一起翻面
  event.stopPropagation();

  // 重新啟動跳躍動畫
  jumpPhoto.classList.remove("jump");

  void jumpPhoto.offsetWidth;

  jumpPhoto.classList.add("jump");
});

// 動畫結束後恢復原狀
jumpPhoto.addEventListener("animationend", function() {
  jumpPhoto.classList.remove("jump");
});

