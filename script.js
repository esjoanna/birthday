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
