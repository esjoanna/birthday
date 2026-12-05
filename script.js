document.addEventListener('DOMContentLoaded', function () {
  const envelopeWrap = document.getElementById('envelopeWrap');
  const envelopeFlap = document.getElementById('envelopeFlap');
  const waxSeal = document.getElementById('waxSeal');
  const openGiftButton = document.getElementById('openGiftButton');

  const magazineModal = document.getElementById('magazineModal');
  const closeMagazine = document.getElementById('closeMagazine');

  const birthdayCandle = document.getElementById('birthdayCandle');
  const wishText = document.getElementById('wishText');

  let isOpening = false;

  /* 滑鼠視差 */
  envelopeWrap.addEventListener('pointermove', function (event) {
    if (isOpening) return;

    if (event.pointerType === 'touch') return;

    const rect = envelopeWrap.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 8;
    const rotateX = ((y / rect.height) - 0.5) * -6;

    envelopeWrap.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  envelopeWrap.addEventListener('pointerleave', function () {
    if (isOpening) return;

    envelopeWrap.style.transform =
      'rotateX(0deg) rotateY(0deg)';
  });

  /* 開啟信封 */
  function openInvitation() {
    if (isOpening) return;

    isOpening = true;

    envelopeWrap.style.transform = 'none';

    waxSeal.classList.add('is-hidden');
    envelopeFlap.classList.add('is-open');

    openGiftButton.disabled = true;
    openGiftButton.textContent = '正在打開這份禮物…';

    /*
      先讓信封翻開，
      再顯示獨立的生日特刊。
    */
    setTimeout(function () {
      magazineModal.classList.add('is-visible');
      magazineModal.setAttribute('aria-hidden', 'false');

      document.body.style.overflow = 'hidden';
    }, 1050);
  }

  waxSeal.addEventListener('click', openInvitation);
  openGiftButton.addEventListener('click', openInvitation);

  /* 關閉生日特刊 */
  function closeInvitation() {
    magazineModal.classList.remove('is-visible');
    magazineModal.setAttribute('aria-hidden', 'true');

    document.body.style.overflow = '';

    setTimeout(function () {
      waxSeal.classList.remove('is-hidden');
      envelopeFlap.classList.remove('is-open');

      openGiftButton.disabled = false;
      openGiftButton.textContent = '拆開這份禮物 →';

      isOpening = false;
    }, 650);
  }

  closeMagazine.addEventListener('click', closeInvitation);

  /* 點擊背景也可以關閉 */
  magazineModal
    .querySelector('.modal-backdrop')
    .addEventListener('click', closeInvitation);

  /* ESC 關閉 */
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (magazineModal.classList.contains('is-visible')) {
        closeInvitation();
      }
    }
  });

  /* 點擊蠟燭熄滅 */
  birthdayCandle.addEventListener('click', function () {
    const isOff = birthdayCandle.classList.toggle('is-off');

    if (isOff) {
      wishText.textContent = 'WISH SEALED';
      wishText.classList.add('is-off');
    } else {
      wishText.textContent = 'MAKE A WISH';
      wishText.classList.remove('is-off');
    }
  });
});
