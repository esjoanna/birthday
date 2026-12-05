document.addEventListener("DOMContentLoaded", () => {
  const envelopeWrap = document.getElementById("envelopeWrap");
  const sealBtn = document.getElementById("sealBtn");
  const flap = document.getElementById("flap");
  const letter = document.getElementById("letter");
  const openBtn = document.getElementById("openBtn");
  const mainContent = document.getElementById("mainContent");
  const invitationPage = document.getElementById("invitationPage");
  const chapterTwo = document.getElementById("chapterTwo");

  let isOpening = false;

  // 滑鼠移動視差效果
  if (window.matchMedia("(pointer: fine)").matches) {
    envelopeWrap.addEventListener("mousemove", (e) => {
      if (isOpening) return;
      const rect = envelopeWrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateY = (x / rect.width - 0.5) * 8;
      const rotateX = (y / rect.height - 0.5) * -6;

      envelopeWrap.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      envelopeWrap.style.transition = "transform 0.1s ease-out";
    });

    envelopeWrap.addEventListener("mouseleave", () => {
      if (isOpening) return;
      envelopeWrap.style.transform = `rotateX(0deg) rotateY(0deg)`;
      envelopeWrap.style.transition = "transform 0.5s ease-out";
    });
  }

  // 點擊開啟信封
  function startOpening() {
    if (isOpening) return;
    isOpening = true;

    envelopeWrap.style.transform = `rotateX(0deg) rotateY(0deg)`;

    sealBtn.classList.add("hide");
    flap.classList.add("open");
    letter.classList.add("show");
    openBtn.textContent = "正在打開這份禮物…";
    openBtn.disabled = true;

    setTimeout(() => {
      mainContent.classList.add("fade-out");
    }, 2200);

    setTimeout(() => {
      invitationPage.style.display = "none";
      chapterTwo.style.display = "flex";
    }, 3100);
  }

  sealBtn.addEventListener("click", startOpening);
  openBtn.addEventListener("click", startOpening);

  // 手機觸控視差
  if (window.matchMedia("(pointer: coarse)").matches) {
    document.addEventListener("touchmove", (e) => {
      if (isOpening) return;
      const touch = e.touches[0];
      const rect = envelopeWrap.getBoundingClientRect();
      
      if (
        touch.clientX >= rect.left && touch.clientX <= rect.right &&
        touch.clientY >= rect.top && touch.clientY <= rect.bottom
      ) {
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;

        const rotateY = (x / rect.width - 0.5) * 10;
        const rotateX = (y / rect.height - 0.5) * -8;

        envelopeWrap.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        envelopeWrap.style.transition = "transform 0.1s ease-out";
      }
    }, { passive: true });

    document.addEventListener("touchend", () => {
      if (isOpening) return;
      envelopeWrap.style.transform = `rotateX(0deg) rotateY(0deg)`;
      envelopeWrap.style.transition = "transform 0.5s ease-out";
    });
  }
});
