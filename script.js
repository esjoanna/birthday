document.addEventListener("DOMContentLoaded", () => {
  const invitationPage = document.getElementById("invitationPage");
  const envelopeWrap = document.getElementById("envelopeWrap");
  const sealBtn = document.getElementById("sealBtn");
  const flap = document.getElementById("flap");
  const letter = document.getElementById("letter");
  const openBtn = document.getElementById("openBtn");
  const mainContent = document.getElementById("mainContent");
  const letterClose = document.getElementById("letterClose");

  const birthdayCandle = document.getElementById("birthdayCandle");
  const candleMessage = document.getElementById("candleMessage");

  let isOpening = false;
  let isLetterFocused = false;

  /* 滑鼠視差 */
  if (window.matchMedia("(pointer: fine)").matches) {
    envelopeWrap.addEventListener("mousemove", (event) => {
      if (isOpening || isLetterFocused) return;

      const rect = envelopeWrap.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const rotateY = (x / rect.width - 0.5) * 8;
      const rotateX = (y / rect.height - 0.5) * -6;

      envelopeWrap.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    envelopeWrap.addEventListener("mouseleave", () => {
      if (isOpening || isLetterFocused) return;

      envelopeWrap.style.transform =
        "rotateX(0deg) rotateY(0deg)";
    });
  }

  /* 開啟信封 */
  function startOpening() {
    if (isOpening) return;

    isOpening = true;

    // 取消視差
    envelopeWrap.style.transform = "none";

    sealBtn.classList.add("hide");
    flap.classList.add("open");
    letter.classList.add("show");

    openBtn.textContent = "正在打開這份禮物…";
    openBtn.disabled = true;

    /*
      等信紙滑出後，
      進入獨立閱讀模式。
    */
      setTimeout(() => {
        isLetterFocused = true;
      
        document.body.appendChild(letter);
        document.body.classList.add("letter-open");
        letter.classList.add("focus");
      }, 1450);


  sealBtn.addEventListener("click", startOpening);
  openBtn.addEventListener("click", startOpening);

  /* 關閉獨立閱讀模式 */
  letterClose.addEventListener("click", (event) => {
    event.stopPropagation();

    isLetterFocused = false;

        letter.classList.remove("focus");
      document.body.classList.remove("letter-open");
      
      document.querySelector(".envelope").appendChild(letter);

      
      setTimeout(() => {
        isLetterFocused = true;
      
        document.body.appendChild(letter);
      
        invitationPage.classList.add("letter-mode");
        letter.classList.add("focus");
      }, 1450);
    
  /* 點擊生日蠟燭熄滅 */
  birthdayCandle.addEventListener("click", (event) => {
    event.stopPropagation();

    const isOff = birthdayCandle.classList.toggle("off");

    if (isOff) {
      candleMessage.textContent = "WISH SEALED";
      candleMessage.classList.add("off");
    } else {
      candleMessage.textContent = "MAKE A WISH";
      candleMessage.classList.remove("off");
    }
  });

  /* 手機觸控視差 */
  if (window.matchMedia("(pointer: coarse)").matches) {
    envelopeWrap.addEventListener(
      "touchmove",
      (event) => {
        if (isOpening || isLetterFocused) return;

        const touch = event.touches[0];
        const rect = envelopeWrap.getBoundingClientRect();

        if (
          touch.clientX >= rect.left &&
          touch.clientX <= rect.right &&
          touch.clientY >= rect.top &&
          touch.clientY <= rect.bottom
        ) {
          const x = touch.clientX - rect.left;
          const y = touch.clientY - rect.top;

          const rotateY = (x / rect.width - 0.5) * 8;
          const rotateX = (y / rect.height - 0.5) * -6;

          envelopeWrap.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }
      },
      { passive: true }
    );

    envelopeWrap.addEventListener("touchend", () => {
      if (isOpening || isLetterFocused) return;

      envelopeWrap.style.transform =
        "rotateX(0deg) rotateY(0deg)";
    });
  }
});
