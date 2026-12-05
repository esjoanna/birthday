document.addEventListener("DOMContentLoaded", function () {
  const page = document.getElementById("invitationPage");
  const envelope = document.querySelector(".envelope");
  const envelopeWrap = document.getElementById("envelopeWrap");
  const seal = document.getElementById("sealBtn");
  const flap = document.getElementById("flap");
  const letter = document.getElementById("letter");
  const openButton = document.getElementById("openBtn");

  const candle = document.getElementById("birthdayCandle");
  const candleMessage = document.getElementById("candleMessage");

  let opening = false;
  let reading = false;

  if (!page || !envelope || !letter || !seal || !flap || !openButton) {
    console.error("找不到必要的 HTML 元素，請確認 index.html 的 id 是否正確。");
    return;
  }

  /* 滑鼠視差 */
  envelopeWrap.addEventListener("mousemove", function (event) {
    if (opening || reading) return;

    const rect = envelopeWrap.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 7;
    const rotateX = ((y / rect.height) - 0.5) * -5;

    envelopeWrap.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  envelopeWrap.addEventListener("mouseleave", function () {
    if (opening || reading) return;

    envelopeWrap.style.transform =
      "rotateX(0deg) rotateY(0deg)";
  });

  /* 開啟信封 */
  function openEnvelope() {
    if (opening || reading) return;

    opening = true;

    envelopeWrap.style.transform = "none";
    seal.classList.add("hide");
    flap.classList.add("open");
    letter.classList.add("show");

    openButton.disabled = true;
    openButton.textContent = "正在打開這份禮物…";

    /*
      等信紙滑出信封後，
      將信紙移到 body 最外層，
      避免被原本的內容或遮罩蓋住。
    */
    setTimeout(function () {
      reading = true;

      document.body.appendChild(letter);
      document.body.classList.add("letter-open");
      letter.classList.add("focus");

      openButton.style.visibility = "hidden";
    }, 1350);
  }

  seal.addEventListener("click", openEnvelope);
  openButton.addEventListener("click", openEnvelope);

  /* 關閉信件 */
  const closeButton = document.getElementById("letterClose");

  if (closeButton) {
    closeButton.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();

      letter.classList.remove("focus");
      document.body.classList.remove("letter-open");

      setTimeout(function () {
        envelope.appendChild(letter);

        letter.classList.remove("show");
        flap.classList.remove("open");
        seal.classList.remove("hide");

        openButton.disabled = false;
        openButton.style.visibility = "visible";
        openButton.textContent = "拆開這份禮物 →";

        envelopeWrap.style.transform =
          "rotateX(0deg) rotateY(0deg)";

        opening = false;
        reading = false;
      }, 450);
    });
  }

  /* 蠟燭熄滅 */
  if (candle) {
    candle.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();

      const turnedOff = candle.classList.toggle("off");

      if (candleMessage) {
        if (turnedOff) {
          candleMessage.textContent = "WISH SEALED";
          candleMessage.classList.add("off");
        } else {
          candleMessage.textContent = "MAKE A WISH";
          candleMessage.classList.remove("off");
        }
      }
    });
  }

  /* 手機觸控時移除視差 */
  envelopeWrap.addEventListener(
    "touchstart",
    function () {
      if (!opening && !reading) {
        envelopeWrap.style.transform =
          "rotateX(0deg) rotateY(0deg)";
      }
    },
    { passive: true }
  );
});
/* =================================
   最終版：獨立閱讀模式
================================= */

/* 暗色背景遮罩 */
body.letter-open::before {
  position: fixed;
  inset: 0;
  z-index: 9000;
  display: block;
  background: rgba(5, 15, 24, 0.88);
  content: '';
}

/* 確保被移到 body 的信紙可以顯示 */
body > .letter.focus {
  position: fixed !important;
  top: 50% !important;
  left: 50% !important;
  z-index: 9001 !important;
  display: block !important;
  width: min(760px, 90vw) !important;
  height: min(850px, 84vh) !important;
  margin: 0 !important;
  overflow: visible !important;
  border: 9px solid #f5eddd !important;
  background: #fffaf0 !important;
  opacity: 1 !important;
  visibility: visible !important;
  transform: translate(-50%, -50%) !important;
  transition: none !important;
  animation: letter-reading-in 0.7s ease both !important;
}

/* 信紙內容必須正常填滿 */
body > .letter.focus > .magazine-cover {
  position: relative !important;
  display: block !important;
  width: 100% !important;
  height: 100% !important;
  opacity: 1 !important;
  visibility: visible !important;
}

/* 關閉按鈕 */
body > .letter.focus .letter-close {
  position: absolute !important;
  right: 0 !important;
  bottom: -48px !important;
  z-index: 9999 !important;
  display: block !important;
  opacity: 1 !important;
  visibility: visible !important;
  pointer-events: auto !important;
}

/* 放大閱讀時隱藏原本的封面內容 */
body.letter-open .invitation-page {
  overflow: visible !important;
}

/* 手機版 */
@media (max-width: 600px) {
  body > .letter.focus {
    width: 92vw !important;
    height: 70vh !important;
    border-width: 6px !important;
  }

  body > .letter.focus .letter-close {
    bottom: -43px !important;
  }
}

@keyframes letter-reading-in {
  from {
    opacity: 0;
    transform: translate(-50%, -46%) scale(0.88) !important;
  }

  to {
    opacity: 1;
    transform: translate(-50%, -50%) scale(1) !important;
  }
}
