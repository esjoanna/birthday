document.addEventListener('DOMContentLoaded', function () {
  /* =====================================================
     第一章：生日邀請函
  ===================================================== */

  const envelopeWrap = document.getElementById('envelopeWrap');
  const envelopeFlap = document.getElementById('envelopeFlap');
  const waxSeal = document.getElementById('waxSeal');
  const openGiftButton = document.getElementById('openGiftButton');

  const magazineModal = document.getElementById('magazineModal');
  const closeMagazine = document.getElementById('closeMagazine');

  const birthdayCandle = document.getElementById('birthdayCandle');
  const wishText = document.getElementById('wishText');

  let isOpening = false;

  /* 信封滑鼠視差 */
  if (envelopeWrap) {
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
  }

  /* 開啟生日特刊 */
  function openInvitation() {
    if (isOpening) return;

    isOpening = true;

    if (envelopeWrap) {
      envelopeWrap.style.transform = 'none';
    }

    if (waxSeal) {
      waxSeal.classList.add('is-hidden');
    }

    if (envelopeFlap) {
      envelopeFlap.classList.add('is-open');
    }

    if (openGiftButton) {
      openGiftButton.disabled = true;
      openGiftButton.textContent = '正在打開這份禮物…';
    }

    setTimeout(function () {
      if (magazineModal) {
        magazineModal.classList.add('is-visible');
        magazineModal.setAttribute('aria-hidden', 'false');
      }

      document.body.style.overflow = 'hidden';
    }, 1050);
  }

  if (waxSeal) {
    waxSeal.addEventListener('click', openInvitation);
  }

  if (openGiftButton) {
    openGiftButton.addEventListener('click', openInvitation);
  }

  /* 關閉生日特刊 */
  function closeInvitation() {
    if (!magazineModal) return;

    magazineModal.classList.remove('is-visible');
    magazineModal.setAttribute('aria-hidden', 'true');

    document.body.style.overflow = '';

    setTimeout(function () {
      if (waxSeal) {
        waxSeal.classList.remove('is-hidden');
      }

      if (envelopeFlap) {
        envelopeFlap.classList.remove('is-open');
      }

      if (openGiftButton) {
        openGiftButton.disabled = false;
        openGiftButton.textContent = '拆開這份禮物 →';
      }

      isOpening = false;
    }, 650);
  }

  if (closeMagazine) {
    closeMagazine.addEventListener('click', closeInvitation);
  }

  const magazineBackdrop = document.querySelector(
    '.magazine-modal .modal-backdrop'
  );

  if (magazineBackdrop) {
    magazineBackdrop.addEventListener(
      'click',
      closeInvitation
    );
  }

  /* ESC 關閉生日特刊 */
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (
        magazineModal &&
        magazineModal.classList.contains('is-visible')
      ) {
        closeInvitation();
      }

      closeMemoryLetter();
    }
  });

  /* 蠟燭熄滅 */
  if (birthdayCandle) {
    birthdayCandle.addEventListener('click', function () {
      const isOff =
        birthdayCandle.classList.toggle('is-off');

      if (!wishText) return;

      if (isOff) {
        wishText.textContent = 'WISH SEALED';
        wishText.classList.add('is-off');
      } else {
        wishText.textContent = 'MAKE A WISH';
        wishText.classList.remove('is-off');
      }
    });
  }


  /* =====================================================
     第二章：回憶扭蛋機
  ===================================================== */

  /*
    你只需要修改這裡的內容：

    title ＝ 回憶標題
    date   ＝ 日期
    text   ＝ 信裡的文字
    image  ＝ 照片檔名
    color  ＝ 扭蛋顏色
  */

  const memoryData = [
    {
      title: '第一次一起出門',
      date: '2025.09.28',
      text: '那時候還不太熟，一開始都還放不太開，但是邊吃飯邊聊天的時候漸漸就開始放鬆下來了。還去了化妝快閃店一起試色跟瘋狂購物。',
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
      title: '第一張 DAZZ 拍立得',
      date: '2026.09.04',
      text: '在無聊的選修課開始了一個不成文的拍拍立得傳統，到現在也還在繼續呢 ㅎㅎ！',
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
      text: '王彥吉還沒組裝出生的兩個人，別人來比賽，我們來當網美。',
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


  /* 更新右側收藏冊 */
  function updateMemoryBoard() {
    if (openedCount) {
      openedCount.textContent =
        String(openedMemories.length).padStart(2, '0');
    }

    memorySlots.forEach(function (slot, index) {
      const isOpened =
        openedMemories.includes(index);

      const memory =
        memoryData[index];

      const numberElement =
        slot.querySelector('span');

      const statusElement =
        slot.querySelector('small');

      if (isOpened) {
        slot.classList.add('is-opened');

        if (numberElement) {
          numberElement.textContent = index + 1;
          numberElement.style.background = memory.color;
        }

        if (statusElement) {
          statusElement.textContent = 'OPENED';
        }
      } else {
        slot.classList.remove('is-opened');

        if (numberElement) {
          numberElement.textContent = '?';
          numberElement.style.background = '';
        }

        if (statusElement) {
          statusElement.textContent = 'LOCKED';
        }
      }
    });

    if (emptyBoardMessage) {
      if (openedMemories.length === 0) {
        emptyBoardMessage.textContent =
          '轉動扭蛋機，開始收藏我們的回憶。';
      } else {
        emptyBoardMessage.textContent =
          '點擊已解鎖的回憶，可以再次閱讀。';
      }
    }
  }


  /* 顯示某一封回憶信 */
  function showMemory(memoryIndex) {
    const memory =
      memoryData[memoryIndex];

    if (!memory) return;

    if (!openedMemories.includes(memoryIndex)) {
      openedMemories.push(memoryIndex);
    }

    updateMemoryBoard();

    /*
      這裡使用 textContent，
      所以你在 memoryData 裡修改文字後，
      信件內容會立即更新。
    */

    if (memoryLetterImage) {
      memoryLetterImage.src = memory.image;
      memoryLetterImage.alt = memory.title;
    }

    if (memoryLetterTitle) {
      memoryLetterTitle.textContent = memory.title;
    }

    if (memoryLetterDate) {
      memoryLetterDate.textContent = memory.date;
    }

    if (memoryLetterText) {
      memoryLetterText.textContent = memory.text;
    }

    if (memoryLetterKicker) {
      memoryLetterKicker.textContent =
        `MEMORY ${String(memoryIndex + 1).padStart(2, '0')}`;
    }

    if (memoryLetterModal) {
      memoryLetterModal.classList.add('is-visible');
      memoryLetterModal.setAttribute('aria-hidden', 'false');
    }
  }


  /* 關閉回憶信 */
  function closeMemoryLetter() {
    if (!memoryLetterModal) return;

    memoryLetterModal.classList.remove('is-visible');
    memoryLetterModal.setAttribute('aria-hidden', 'true');
  }


  /* 隨機抽取一顆尚未開啟的扭蛋 */
  function openCapsule() {
    if (!capsuleMachine) return;

    let targetIndex;

    if (openedMemories.length >= memoryData.length) {
      targetIndex =
        Math.floor(Math.random() * memoryData.length);
    } else {
      const unopenedIndexes =
        memoryData
          .map(function (_, index) {
            return index;
          })
          .filter(function (index) {
            return !openedMemories.includes(index);
          });

      targetIndex =
        unopenedIndexes[
          Math.floor(Math.random() * unopenedIndexes.length)
        ];
    }

    capsuleMachine.classList.remove('is-spinning');

    /*
      強制重播動畫
    */
    void capsuleMachine.offsetWidth;

    capsuleMachine.classList.add('is-spinning');

    setTimeout(function () {
      capsuleMachine.classList.remove('is-spinning');
      showMemory(targetIndex);
    }, 850);
  }


  /* 從第一章進入第二章 */
  if (nextChapterButton) {
    nextChapterButton.addEventListener('click', function () {
      if (magazineModal) {
        magazineModal.classList.remove('is-visible');
        magazineModal.setAttribute('aria-hidden', 'true');
      }

      document.body.style.overflow = '';

      if (chapterTwo) {
        chapterTwo.style.display = 'block';

        setTimeout(function () {
          chapterTwo.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }, 100);
      }
    });
  }


  /* 扭蛋機拉桿 */
  if (machineHandle) {
    machineHandle.addEventListener('click', openCapsule);
  }


  /* 六格回憶收藏 */
  memorySlots.forEach(function (slot) {
    slot.addEventListener('click', function () {
      const memoryIndex =
        Number(slot.dataset.memoryId);

      if (openedMemories.includes(memoryIndex)) {
        showMemory(memoryIndex);
      } else {
        openCapsule();
      }
    });
  });


  /* 回憶信關閉 */
  if (memoryLetterClose) {
    memoryLetterClose.addEventListener(
      'click',
      closeMemoryLetter
    );
  }

  const memoryBackdrop =
    document.querySelector(
      '.memory-letter-modal .memory-letter-backdrop'
    );

  if (memoryBackdrop) {
    memoryBackdrop.addEventListener(
      'click',
      closeMemoryLetter
    );
  }


  /* 初始化 */
  updateMemoryBoard();
});
const goWishButton =
  document.getElementById('goWishButton');

const wishChapter =
  document.getElementById('wishChapter');

if (goWishButton && wishChapter) {
  goWishButton.addEventListener('click', function () {
    wishChapter.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
}

