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
    /* ===================================
   第二章：回憶扭蛋機
=================================== */

const memoryData = [
  {
    title: '第一次一起出門',
    date: '2025.09.28',
    text: '那時候還不太熟，一開始都還放不太開，但是邊吃飯邊聊天的時候漸漸就開始放鬆下來了。還去了化妝快閃店一起試色跟瘋狂購物',
    image: 'memory-1.jpg',
    color: '#e78ca9'
  },
  {
    title: '第一張拍貼',
    date: '2025.09.28',
    text: '就是很可愛的照片！然後你快點跟我去拍更多更多拍貼！',
    image: 'memory-2.jpg',
    color: '#e7bb55'
  },
  {
    title: '第一張DAZZ拍立得',
    date: '2026.09.04',
    text: '在無聊的選修課開始了一個不成文？的拍拍裡得的傳統，到現在也在繼續呢ㅎㅎ!',
    image: 'memory-3.jpg',
    color: '#9b79c7'
  },
  {
    title: '第一次一起跨年',
    date: '2025.12.31',
    text: '還記得那天我們一起化妝拍照，聊了一堆八卦跟心裡話。在只開著一個小夜燈的房間，兩個人躺在一起胡亂地說著、笑著，但是感覺兩顆心如同共振一般。',
    image: 'memory-4.jpg',
    color: '#e78ca9'
  },
  {
    title: '帶著王彥吉出門',
    date: '2026.11.02',
    text: '王彥吉還沒組裝出生的兩個人，別人來比賽我們來當網美',
    image: 'memory-5.jpg',
    color: '#dd817c'
  },
  {
    title: '王彥吉拿第一！',
    date: '2026.11.02',
    text: '兩個人超有自信，聽到結果還一起跳起來尖叫，超級好笑！',
    image: 'memory-6.jpg',
    color: '#c85680'
  }
];

const nextChapterButton =
  document.getElementById('nextChapterButton');

const magazineModal =
  document.getElementById('magazineModal');

const chapterTwo =
  document.getElementById('chapterTwo');

const machineHandle =
  document.getElementById('machineHandle');

const capsuleMachine =
  document.querySelector('.capsule-machine');

const openedCount =
  document.getElementById('openedCount');

const emptyBoardMessage =
  document.getElementById('emptyBoardMessage');

const memorySlots =
  document.querySelectorAll('.memory-slot');

const memoryLetterModal =
  document.getElementById('memoryLetterModal');

const memoryLetterClose =
  document.getElementById('memoryLetterClose');

const memoryLetterImage =
  document.getElementById('memoryLetterImage');

const memoryLetterTitle =
  document.getElementById('memoryLetterTitle');

const memoryLetterDate =
  document.getElementById('memoryLetterDate');

const memoryLetterText =
  document.getElementById('memoryLetterText');

const memoryLetterKicker =
  document.getElementById('memoryLetterKicker');

let openedMemories = [];

function updateMemoryBoard() {
  openedCount.textContent =
    String(openedMemories.length).padStart(2, '0');

  memorySlots.forEach((slot, index) => {
    const isOpened = openedMemories.includes(index);
    const memory = memoryData[index];

    if (isOpened) {
      slot.classList.add('is-opened');
      slot.querySelector('span').textContent = index + 1;
      slot.querySelector('small').textContent = 'OPENED';

      slot.style.setProperty('--slot-color', memory.color);
      slot.querySelector('span').style.background = memory.color;
    } else {
      slot.classList.remove('is-opened');
      slot.querySelector('span').textContent = '?';
      slot.querySelector('small').textContent = 'LOCKED';
    }
  });

  if (openedMemories.length > 0) {
    emptyBoardMessage.textContent =
      '點擊已解鎖的回憶，可以再次閱讀。';
  }
}

function showMemory(memoryIndex) {
  const memory = memoryData[memoryIndex];

  if (!memory) return;

  if (!openedMemories.includes(memoryIndex)) {
    openedMemories.push(memoryIndex);
  }

  updateMemoryBoard();

  memoryLetterImage.src = memory.image;
  memoryLetterImage.alt = memory.title;
  memoryLetterTitle.textContent = memory.title;
  memoryLetterDate.textContent = memory.date;
  memoryLetterText.textContent = memory.text;
  memoryLetterKicker.textContent =
    `MEMORY ${String(memoryIndex + 1).padStart(2, '0')}`;

  memoryLetterModal.classList.add('is-visible');
  memoryLetterModal.setAttribute('aria-hidden', 'false');
}

function closeMemoryLetter() {
  memoryLetterModal.classList.remove('is-visible');
  memoryLetterModal.setAttribute('aria-hidden', 'true');
}

function openCapsule() {
  if (openedMemories.length >= memoryData.length) {
    const randomIndex =
      Math.floor(Math.random() * memoryData.length);

    showMemory(randomIndex);
    return;
  }

  const unopened = memoryData
    .map((_, index) => index)
    .filter(index => !openedMemories.includes(index));

  const randomIndex =
    unopened[Math.floor(Math.random() * unopened.length)];

  capsuleMachine.classList.add('is-spinning');

  setTimeout(() => {
    capsuleMachine.classList.remove('is-spinning');
    showMemory(randomIndex);
  }, 850);
}

if (nextChapterButton) {
  nextChapterButton.addEventListener('click', () => {
    magazineModal.classList.remove('is-visible');
    magazineModal.setAttribute('aria-hidden', 'true');

    document.body.style.overflow = '';
    chapterTwo.style.display = 'block';

    setTimeout(() => {
      chapterTwo.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 100);
  });
}

if (machineHandle) {
  machineHandle.addEventListener('click', openCapsule);
}

memorySlots.forEach(slot => {
  slot.addEventListener('click', () => {
    const memoryIndex =
      Number(slot.dataset.memoryId);

    if (openedMemories.includes(memoryIndex)) {
      showMemory(memoryIndex);
    } else {
      openCapsule();
    }
  });
});

memoryLetterClose.addEventListener(
  'click',
  closeMemoryLetter
);

memoryLetterModal
  .querySelector('.memory-letter-backdrop')
  .addEventListener(
    'click',
    closeMemoryLetter
  );

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeMemoryLetter();
  }
});

updateMemoryBoard();

  });
});

