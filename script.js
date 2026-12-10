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

  const magazineBackdrop = document.querySelector(
    '.magazine-modal .modal-backdrop'
  );

  const birthdayCandle = document.getElementById('birthdayCandle');
  const wishText = document.getElementById('wishText');

  let isOpening = false;

  if (envelopeWrap) {
    envelopeWrap.addEventListener('pointermove', function (event) {
      if (isOpening || event.pointerType === 'touch') return;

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

  if (waxSeal) {
    waxSeal.addEventListener('click', openInvitation);
  }

  if (openGiftButton) {
    openGiftButton.addEventListener('click', openInvitation);
  }

  if (closeMagazine) {
    closeMagazine.addEventListener('click', closeInvitation);
  }

  if (magazineBackdrop) {
    magazineBackdrop.addEventListener('click', closeInvitation);
  }

  if (birthdayCandle) {
    birthdayCandle.addEventListener('click', function () {
      const isOff =
        birthdayCandle.classList.toggle('is-off');

      if (!wishText) return;

      wishText.textContent =
        isOff ? 'WISH SEALED' : 'MAKE A WISH';

      wishText.classList.toggle('is-off', isOff);
    });
  }


  /* =====================================================
     第二章：回憶扭蛋機
  ===================================================== */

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

  const memoryLetterBackdrop =
    document.querySelector(
      '.memory-letter-modal .memory-letter-backdrop'
    );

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
  let isCapsuleOpening = false;

  function updateMemoryBoard() {
    if (openedCount) {
      openedCount.textContent =
        String(openedMemories.length).padStart(2, '0');
    }

    memorySlots.forEach(function (slot, index) {
      const memory = memoryData[index];
      const isOpened = openedMemories.includes(index);

      const numberElement = slot.querySelector('span');
      const statusElement = slot.querySelector('small');

      slot.classList.toggle('is-opened', isOpened);

      if (isOpened) {
        if (numberElement) {
          numberElement.textContent = String(index + 1);
          numberElement.style.background = memory.color;
        }

        if (statusElement) {
          statusElement.textContent = 'OPENED';
        }
      } else {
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
      emptyBoardMessage.textContent =
        openedMemories.length === 0
          ? '轉動扭蛋機，開始收藏我們的回憶。'
          : '點擊已解鎖的回憶，可以再次閱讀。';
    }
  }

  function showMemory(memoryIndex) {
    const memory = memoryData[memoryIndex];

    if (!memory) return;

    if (!openedMemories.includes(memoryIndex)) {
      openedMemories.push(memoryIndex);
    }

    updateMemoryBoard();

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

  function closeMemoryLetter() {
    if (!memoryLetterModal) return;

    memoryLetterModal.classList.remove('is-visible');
    memoryLetterModal.setAttribute('aria-hidden', 'true');
  }

  function openCapsule() {
    if (
      !capsuleMachine ||
      isCapsuleOpening ||
      memoryData.length === 0
    ) {
      return;
    }

    isCapsuleOpening = true;

    let targetIndex;

    if (openedMemories.length >= memoryData.length) {
      targetIndex =
        Math.floor(Math.random() * memoryData.length);
    } else {
      const unopenedIndexes = memoryData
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
    void capsuleMachine.offsetWidth;
    capsuleMachine.classList.add('is-spinning');

    setTimeout(function () {
      capsuleMachine.classList.remove('is-spinning');
      isCapsuleOpening = false;
      showMemory(targetIndex);
    }, 850);
  }

  if (nextChapterButton) {
    nextChapterButton.addEventListener('click', function () {
      closeInvitation();

      if (!chapterTwo) return;

      chapterTwo.style.display = 'block';

      setTimeout(function () {
        chapterTwo.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 120);
    });
  }

  if (machineHandle) {
    machineHandle.addEventListener('click', openCapsule);
  }

  memorySlots.forEach(function (slot) {
    slot.addEventListener('click', function () {
      const memoryIndex = Number(slot.dataset.memoryId);

      if (openedMemories.includes(memoryIndex)) {
        showMemory(memoryIndex);
      } else {
        openCapsule();
      }
    });
  }

  if (memoryLetterClose) {
    memoryLetterClose.addEventListener(
      'click',
      closeMemoryLetter
    );
  }

  if (memoryLetterBackdrop) {
    memoryLetterBackdrop.addEventListener(
      'click',
      closeMemoryLetter
    );
  }


  /* =====================================================
     第三章：18 歲生日願望
  ===================================================== */

  const goWishButton =
    document.getElementById('goWishButton');

  const wishChapter =
    document.getElementById('wishChapter');

  const wishInput =
    document.getElementById('wishInput');

  const wishCounter =
    document.getElementById('wishCounter');

  const wishBalloonPreview =
    document.getElementById('wishBalloonPreview');

  const previewWish =
    document.getElementById('previewWish');

  const releaseWishButton =
    document.getElementById('releaseWishButton');

  const wishResult =
    document.getElementById('wishResult');

  const wishNote =
    document.getElementById('wishNote');

  const writeAnotherWish =
    document.getElementById('writeAnotherWish');

  const wishStyles =
    document.querySelectorAll('.wish-style');

  let selectedWishStyle = 'heart';
  let selectedWishSymbol = '♥';
  let isWishLaunching = false;

  if (goWishButton && wishChapter) {
    goWishButton.addEventListener('click', function () {
      wishChapter.style.display = 'block';

      setTimeout(function () {
        wishChapter.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    });
  }

  wishStyles.forEach(function (styleButton) {
    styleButton.addEventListener('click', function () {
      wishStyles.forEach(function (button) {
        button.classList.remove('is-selected');
      });

      styleButton.classList.add('is-selected');

      selectedWishStyle =
        styleButton.dataset.style || 'heart';

      selectedWishSymbol =
        styleButton.dataset.symbol || '♥';

      if (wishBalloonPreview) {
        wishBalloonPreview.className =
          `wish-balloon-preview balloon-${selectedWishStyle}`;

        const symbol =
          wishBalloonPreview.querySelector('.preview-symbol');

        if (symbol) {
          symbol.textContent = selectedWishSymbol;
        }
      }
    });
  });

  if (wishInput) {
    wishInput.addEventListener('input', function () {
      const value = wishInput.value.trim();

      if (wishCounter) {
        wishCounter.textContent =
          String(wishInput.value.length);
      }

      if (previewWish) {
        previewWish.textContent =
          value || '你的願望';
      }

      if (releaseWishButton) {
        releaseWishButton.disabled =
          value.length === 0 || isWishLaunching;
      }
    });
  }

  if (
    releaseWishButton &&
    wishInput &&
    wishBalloonPreview
  ) {
    releaseWishButton.addEventListener('click', function () {
      const wish = wishInput.value.trim();

      if (!wish || isWishLaunching) {
        wishInput.focus();
        return;
      }

      isWishLaunching = true;
      releaseWishButton.disabled = true;
      wishInput.disabled = true;

      wishBalloonPreview.classList.remove('is-launching');
      void wishBalloonPreview.offsetWidth;
      wishBalloonPreview.classList.add('is-launching');

      if (wishNote) {
        wishNote.textContent =
          '願望正在飛往 18 歲的星空……';
      }

      try {
        localStorage.setItem('birthday-wish-18', wish);
      } catch (error) {
        console.warn('目前無法儲存生日願望。', error);
      }

      setTimeout(function () {
        if (wishResult) {
          wishResult.classList.add('is-visible');
        }

        if (wishNote) {
          wishNote.textContent =
            '你的願望已經被好好收藏。';
        }
      }, 1900);
    });
  }

  if (writeAnotherWish) {
    writeAnotherWish.addEventListener('click', function () {
      if (wishResult) {
        wishResult.classList.remove('is-visible');
      }

      if (wishInput) {
        wishInput.value = '';
        wishInput.disabled = false;
      }

      if (wishCounter) {
        wishCounter.textContent = '0';
      }

      if (previewWish) {
        previewWish.textContent = '你的願望';
      }

      if (wishBalloonPreview) {
        wishBalloonPreview.className =
          `wish-balloon-preview balloon-${selectedWishStyle}`;
      }

      if (releaseWishButton) {
        releaseWishButton.disabled = true;
      }

      if (wishNote) {
        wishNote.textContent =
          '願望會被好好收藏在這片天空裡。';
      }

      isWishLaunching = false;

      if (wishInput) {
        wishInput.focus();
      }
    });
  }


  /* =====================================================
     共用功能與初始化
  ===================================================== */

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;

    if (
      magazineModal &&
      magazineModal.classList.contains('is-visible')
    ) {
      closeInvitation();
    }

    if (
      memoryLetterModal &&
      memoryLetterModal.classList.contains('is-visible')
    ) {
      closeMemoryLetter();
    }
  });

  if (chapterTwo) {
    chapterTwo.style.display = 'none';
  }

  if (wishChapter) {
    wishChapter.style.display = 'none';
  }

  if (releaseWishButton) {
    releaseWishButton.disabled = true;
  }

  updateMemoryBoard();
  /* =====================================================
     第三章：18 歲願望氣球
  ===================================================== */

  (function initWishChapter() {
    const goWishButton =
      document.getElementById('goWishButton');

    const wishChapter =
      document.getElementById('wishChapter');

    const wishInput =
      document.getElementById('wishInput');

    const wishCounter =
      document.getElementById('wishCounter');

    const wishBalloon =
      document.getElementById('wishBalloonPreview');

    const previewWish =
      document.getElementById('previewWish');

    const releaseButton =
      document.getElementById('releaseWishButton');

    const wishResult =
      document.getElementById('wishResult');

    const wishNote =
      document.getElementById('wishNote');

    const writeAnotherWish =
      document.getElementById('writeAnotherWish');

    const styleButtons =
      document.querySelectorAll('.wish-style');

    if (!wishChapter || !wishInput || !wishBalloon) {
      return;
    }

    let selectedStyle = 'heart';
    let selectedSymbol = '♥';
    let isLaunching = false;

    /* 從扭蛋機前往願望氣球 */
    if (goWishButton) {
      goWishButton.addEventListener('click', function () {
        wishChapter.style.display = 'block';

        setTimeout(function () {
          wishChapter.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }, 100);
      });
    }

    /* 選擇氣球 */
    styleButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        if (isLaunching) return;

        styleButtons.forEach(function (item) {
          item.classList.remove('is-selected');
        });

        button.classList.add('is-selected');

        selectedStyle =
          button.dataset.style || 'heart';

        selectedSymbol =
          button.dataset.symbol || '♥';

        wishBalloon.className =
          `wish-balloon balloon-${selectedStyle}`;

        const symbol =
          wishBalloon.querySelector('.preview-symbol');

        if (symbol) {
          symbol.textContent = selectedSymbol;
        }
      });
    });

    /* 願望即時預覽 */
    wishInput.addEventListener('input', function () {
      const value = wishInput.value.trim();

      if (wishCounter) {
        wishCounter.textContent =
          String(wishInput.value.length);
      }

      if (previewWish) {
        previewWish.textContent =
          value || '你的願望';
      }

      if (releaseButton) {
        releaseButton.disabled =
          value.length === 0 || isLaunching;
      }
    });

    /* 放飛願望 */
    if (releaseButton) {
      releaseButton.addEventListener('click', function () {
        const wish = wishInput.value.trim();

        if (!wish || isLaunching) {
          wishInput.focus();
          return;
        }

        isLaunching = true;

        releaseButton.disabled = true;
        wishInput.disabled = true;

        wishBalloon.classList.remove('is-launching');

        /* 重新播放動畫 */
        void wishBalloon.offsetWidth;

        wishBalloon.classList.add('is-launching');

        if (wishNote) {
          wishNote.textContent =
            '願望正在飛往 18 歲的星空……';
        }

        try {
          localStorage.setItem(
            'birthday-wish-18',
            wish
          );
        } catch (error) {
          console.warn('目前無法儲存願望。', error);
        }

        setTimeout(function () {
          if (wishResult) {
            wishResult.classList.add('is-visible');
          }

          if (wishNote) {
            wishNote.textContent =
              '你的願望已經被好好收藏。';
          }
        }, 1850);
      });
    }

    /* 再寫一個願望 */
    if (writeAnotherWish) {
      writeAnotherWish.addEventListener('click', function () {
        if (wishResult) {
          wishResult.classList.remove('is-visible');
        }

        wishInput.value = '';
        wishInput.disabled = false;

        if (wishCounter) {
          wishCounter.textContent = '0';
        }

        if (previewWish) {
          previewWish.textContent = '你的願望';
        }

        wishBalloon.className =
          `wish-balloon balloon-${selectedStyle}`;

        if (releaseButton) {
          releaseButton.disabled = true;
        }

        if (wishNote) {
          wishNote.textContent =
            '願望會被好好收藏在這片天空裡。';
        }

        isLaunching = false;
        wishInput.focus();
      });
    }
  })();
});
