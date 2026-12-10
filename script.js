document.addEventListener('DOMContentLoaded', function () {
  const envelopeWrap = document.getElementById('envelopeWrap');
  const envelopeFlap = document.getElementById('envelopeFlap');
  const waxSeal = document.getElementById('waxSeal');
  const openGiftButton = document.getElementById('openGiftButton');
  const magazineModal = document.getElementById('magazineModal');
  const closeMagazine = document.getElementById('closeMagazine');
  const magazineBackdrop = document.querySelector('.magazine-modal .modal-backdrop');
  const birthdayCandle = document.getElementById('birthdayCandle');
  const wishText = document.getElementById('wishText');
  let isOpening = false;
  if (envelopeWrap) {
    envelopeWrap.addEventListener('pointermove', function (e) {
      if (isOpening || e.pointerType === 'touch') return;
      const rect = envelopeWrap.getBoundingClientRect();
      const x = e.clientX - rect.left; const y = e.clientY - rect.top;
      envelopeWrap.style.transform = `rotateX(${((y/rect.height)-0.5)*-6}deg) rotateY(${((x/rect.width)-0.5)*8}deg)`;
    });
    envelopeWrap.addEventListener('pointerleave', function(){ if(!isOpening) envelopeWrap.style.transform='rotateX(0) rotateY(0)'; });
  }
  function openInvitation(){ if(isOpening) return; isOpening=true; if(envelopeWrap) envelopeWrap.style.transform='none'; if(waxSeal) waxSeal.classList.add('is-hidden'); if(envelopeFlap) envelopeFlap.classList.add('is-open'); if(openGiftButton){ openGiftButton.disabled=true; openGiftButton.textContent='正在打開這份禮物…'; } setTimeout(function(){ if(magazineModal){ magazineModal.classList.add('is-visible'); magazineModal.setAttribute('aria-hidden','false'); } document.body.style.overflow='hidden'; },1050); }
  function closeInvitation(){ if(!magazineModal) return; magazineModal.classList.remove('is-visible'); magazineModal.setAttribute('aria-hidden','true'); document.body.style.overflow=''; setTimeout(function(){ if(waxSeal) waxSeal.classList.remove('is-hidden'); if(envelopeFlap) envelopeFlap.classList.remove('is-open'); if(openGiftButton){ openGiftButton.disabled=false; openGiftButton.textContent='拆開這份禮物 →'; } isOpening=false; },650); }
  if(waxSeal) waxSeal.addEventListener('click', openInvitation);
  if(openGiftButton) openGiftButton.addEventListener('click', openInvitation);
  if(closeMagazine) closeMagazine.addEventListener('click', closeInvitation);
  if(magazineBackdrop) magazineBackdrop.addEventListener('click', closeInvitation);
  if(birthdayCandle) birthdayCandle.addEventListener('click', function(){ const isOff=birthdayCandle.classList.toggle('is-off'); if(wishText){ wishText.textContent=isOff?'WISH SEALED':'MAKE A WISH'; wishText.classList.toggle('is-off', isOff); } });

  const memoryData = [
    { title: '第一次一起出門', date: '2025.09.28', text: '那時候還不太熟，一開始都還放不太開，但是邊吃飯邊聊天的時候漸漸就開始放鬆下來了。還去了化妝快閃店一起試色跟瘋狂購物。', image: 'memory-1.jpg', color: '#e78ca9' },
    { title: '第一張拍貼', date: '2025.09.28', text: '就是很可愛的照片！然後你快點跟我去拍更多更多拍貼！', image: 'memory-2.jpg', color: '#e7bb55' },
    { title: '第一張 DAZZ 拍立得', date: '2026.09.04', text: '在無聊的選修課開始了一個不成文的拍拍立得傳統，到現在也還在繼續呢 ㅎㅎ！', image: 'memory-3.jpg', color: '#9b79c7' },
    { title: '第一次一起跨年', date: '2025.12.31', text: '還記得那天我們一起化妝拍照，聊了一堆八卦跟心裡話。在只開著一個小夜燈的房間，兩個人躺在一起胡亂地說著、笑著，但是感覺兩顆心如同共振一般。', image: 'memory-4.jpg', color: '#e78ca9' },
    { title: '帶著王彥吉出門', date: '2026.11.02', text: '王彥吉還沒組裝出生的兩個人，別人來比賽，我們來當網美。', image: 'memory-5.jpg', color: '#dd817c' },
    { title: '王彥吉拿第一！', date: '2026.11.02', text: '兩個人超有自信，聽到結果還一起跳起來尖叫，超級好笑！', image: 'memory-6.jpg', color: '#c85680' }
  ];
  const nextChapterButton=document.getElementById('nextChapterButton'), chapterTwo=document.getElementById('chapterTwo'), machineHandle=document.getElementById('machineHandle'), capsuleMachine=document.querySelector('.capsule-machine'), openedCount=document.getElementById('openedCount'), emptyBoardMessage=document.getElementById('emptyBoardMessage'), memorySlots=document.querySelectorAll('.memory-slot'), memoryLetterModal=document.getElementById('memoryLetterModal'), memoryLetterClose=document.getElementById('memoryLetterClose'), memoryLetterBackdrop=document.querySelector('.memory-letter-modal .memory-letter-backdrop'), memoryLetterImage=document.getElementById('memoryLetterImage'), memoryLetterTitle=document.getElementById('memoryLetterTitle'), memoryLetterDate=document.getElementById('memoryLetterDate'), memoryLetterText=document.getElementById('memoryLetterText'), memoryLetterKicker=document.getElementById('memoryLetterKicker');
  let openedMemories=[], isCapsuleOpening=false;
  function updateMemoryBoard(){ if(openedCount) openedCount.textContent=String(openedMemories.length).padStart(2,'0'); memorySlots.forEach(function(s,i){ const m=memoryData[i], isOpened=openedMemories.includes(i); s.classList.toggle('is-opened', isOpened); const n=s.querySelector('span'), sm=s.querySelector('small'); if(isOpened){ if(n){ n.textContent=String(i+1); n.style.background=m.color;} if(sm) sm.textContent='OPENED'; } else { if(n){ n.textContent='?'; n.style.background=''; } if(sm) sm.textContent='LOCKED'; } }); if(emptyBoardMessage) emptyBoardMessage.textContent=openedMemories.length===0?'轉動扭蛋機，開始收藏我們的回憶。':'點擊已解鎖的回憶，可以再次閱讀。'; }
  function showMemory(idx){ const m=memoryData[idx]; if(!m) return; if(!openedMemories.includes(idx)) openedMemories.push(idx); updateMemoryBoard(); if(memoryLetterImage){ memoryLetterImage.src=m.image; memoryLetterImage.alt=m.title; } if(memoryLetterTitle) memoryLetterTitle.textContent=m.title; if(memoryLetterDate) memoryLetterDate.textContent=m.date; if(memoryLetterText) memoryLetterText.textContent=m.text; if(memoryLetterKicker) memoryLetterKicker.textContent=`MEMORY ${String(idx+1).padStart(2,'0')}`; if(memoryLetterModal){ memoryLetterModal.classList.add('is-visible'); memoryLetterModal.setAttribute('aria-hidden','false'); } }
  function closeMemoryLetter(){ if(memoryLetterModal){ memoryLetterModal.classList.remove('is-visible'); memoryLetterModal.setAttribute('aria-hidden','true'); } }
  function openCapsule(){ if(!capsuleMachine||isCapsuleOpening) return; isCapsuleOpening=true; let t; if(openedMemories.length>=memoryData.length) t=Math.floor(Math.random()*memoryData.length); else { const u=memoryData.map((_,i)=>i).filter(i=>!openedMemories.includes(i)); t=u[Math.floor(Math.random()*u.length)]; } capsuleMachine.classList.remove('is-spinning'); void capsuleMachine.offsetWidth; capsuleMachine.classList.add('is-spinning'); setTimeout(function(){ capsuleMachine.classList.remove('is-spinning'); isCapsuleOpening=false; showMemory(t); },850); }
  if(nextChapterButton) nextChapterButton.addEventListener('click', function(){ closeInvitation(); if(chapterTwo){ chapterTwo.style.display='block'; setTimeout(()=>chapterTwo.scrollIntoView({behavior:'smooth'}),120); } });
  if(machineHandle) machineHandle.addEventListener('click', openCapsule);
  memorySlots.forEach(s=>s.addEventListener('click', function(){ const idx=Number(s.dataset.memoryId); if(openedMemories.includes(idx)) showMemory(idx); else openCapsule(); }));
  if(memoryLetterClose) memoryLetterClose.addEventListener('click', closeMemoryLetter);
  if(memoryLetterBackdrop) memoryLetterBackdrop.addEventListener('click', closeMemoryLetter);

  const goWishButton=document.getElementById('goWishButton'), wishChapter=document.getElementById('wishChapter'), wishInput=document.getElementById('wishInput'), wishCounter=document.getElementById('wishCounter'), wishBalloonPreview=document.getElementById('wishBalloonPreview'), previewWish=document.getElementById('previewWish'), releaseWishButton=document.getElementById('releaseWishButton'), wishResult=document.getElementById('wishResult'), wishNote=document.getElementById('wishNote'), writeAnotherWish=document.getElementById('writeAnotherWish'), wishStyles=document.querySelectorAll('.wish-style');
  let selectedWishStyle='heart', selectedWishSymbol='♥', isWishLaunching=false;
  if(goWishButton&&wishChapter) goWishButton.addEventListener('click', function(){ wishChapter.style.display='block'; setTimeout(()=>wishChapter.scrollIntoView({behavior:'smooth'}),100); });
  wishStyles.forEach(b=>b.addEventListener('click', function(){ if(isWishLaunching) return; wishStyles.forEach(x=>x.classList.remove('is-selected')); b.classList.add('is-selected'); selectedWishStyle=b.dataset.style||'heart'; selectedWishSymbol=b.dataset.symbol||'♥'; if(wishBalloonPreview){ wishBalloonPreview.className=`wish-balloon-preview balloon-${selectedWishStyle}`; const s=wishBalloonPreview.querySelector('.preview-symbol'); if(s) s.textContent=selectedWishSymbol; } }));
  if(wishInput) wishInput.addEventListener('input', function(){ const v=wishInput.value.trim(); if(wishCounter) wishCounter.textContent=String(wishInput.value.length); if(previewWish) previewWish.textContent=v||'你的願望'; if(releaseWishButton) releaseWishButton.disabled=v.length===0||isWishLaunching; });
  if(releaseWishButton&&wishInput&&wishBalloonPreview) releaseWishButton.addEventListener('click', function(){ const w=wishInput.value.trim(); if(!w||isWishLaunching) return; isWishLaunching=true; releaseWishButton.disabled=true; wishInput.disabled=true; wishBalloonPreview.classList.remove('is-launching'); void wishBalloonPreview.offsetWidth; wishBalloonPreview.classList.add('is-launching'); if(wishNote) wishNote.textContent='願望正在飛往 18 歲的星空……'; setTimeout(function(){ if(wishResult) wishResult.classList.add('is-visible'); if(wishNote) wishNote.textContent='你的願望已經被好好收藏。'; },1900); });
  if(writeAnotherWish) writeAnotherWish.addEventListener('click', function(){ if(wishResult) wishResult.classList.remove('is-visible'); if(wishInput){ wishInput.value=''; wishInput.disabled=false; } if(wishCounter) wishCounter.textContent='0'; if(previewWish) previewWish.textContent='你的願望'; if(wishBalloonPreview) wishBalloonPreview.className=`wish-balloon-preview balloon-${selectedWishStyle}`; if(releaseWishButton) releaseWishButton.disabled=true; if(wishNote) wishNote.textContent='願望會被好好收藏在這片天空裡。'; isWishLaunching=false; });

  const goFortuneButton=document.getElementById('goFortuneButton'), fortuneChapter=document.getElementById('fortuneChapter'), drawFortuneButton=document.getElementById('drawFortuneButton'), sticksContainer=document.getElementById('sticksContainer'), fortuneCard=document.getElementById('fortuneCard'), fortuneCardTitle=document.getElementById('fortuneCardTitle'), fortuneCardText=document.getElementById('fortuneCardText'), drawnCountText=document.getElementById('drawnCount'), historySlots=[document.getElementById('history-0'),document.getElementById('history-1'),document.getElementById('history-2')];
  const fortuneData=[{title:'籤號一', text:'願每一份認真複習都有回報，成績一路 up up！'},{title:'籤號二', text:'一年比一年自由開心，遇到一個對你好的人，臭魚爛蝦統統滾開，18歲以幸福開始！'},{title:'籤號三', text:'祝你在成為一個井井有條的大人之前，多擁有一些勇敢！'}];
  let drawnFortunes=[], isDrawingFortune=false;
  if(drawFortuneButton) drawFortuneButton.addEventListener('click', function(){ if(isDrawingFortune||drawnFortunes.length>=3) return; isDrawingFortune=true; drawFortuneButton.disabled=true; sticksContainer.classList.add('is-shaking'); setTimeout(function(){ sticksContainer.classList.remove('is-shaking'); const avail=fortuneData.map((_,i)=>i).filter(i=>!drawnFortunes.includes(i)); const r=avail[Math.floor(Math.random()*avail.length)]; drawnFortunes.push(r); const f=fortuneData[r]; fortuneCardTitle.innerHTML=f.title; fortuneCardText.textContent=f.text; drawnCountText.textContent=String(drawnFortunes.length).padStart(2,'0'); const slot=historySlots[drawnFortunes.length-1]; if(slot){ slot.classList.add('is-filled'); slot.textContent=f.title.replace(/<[^>]+>/g,''); } if(drawnFortunes.length>=3) drawFortuneButton.textContent='已抽完所有幸運籤'; else { drawFortuneButton.textContent=`正在抽第 ${drawnFortunes.length+1} 支`; drawFortuneButton.disabled=false; } isDrawingFortune=false; },800); });

  const optionBtns=document.querySelectorAll('.option-btn'), previewBox=document.getElementById('previewBox'), previewRibbonV=document.getElementById('previewRibbonV'), previewRibbonH=document.getElementById('previewRibbonH'), previewSticker=document.getElementById('previewSticker');
  if(optionBtns.length>0){
    optionBtns.forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const type=btn.dataset.type, value=btn.dataset.value;
        document.querySelectorAll(`.option-btn[data-type="${type}"]`).forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        if(type==='paper') previewBox.style.setProperty('--box-color', value);
        else if(type==='ribbon'){ previewRibbonV.style.setProperty('--ribbon-color', value); previewRibbonH.style.setProperty('--ribbon-color', value); }
        else if(type==='sticker') previewSticker.textContent=value;
      });
    });
  }
  const letterChapter=document.getElementById('letterChapter'), finalEnvelopeWrapper=document.getElementById('finalEnvelopeWrapper');
  if(finalEnvelopeWrapper&&letterChapter){ finalEnvelopeWrapper.addEventListener('click', ()=>{ letterChapter.classList.add('is-open'); }); }

  document.addEventListener('keydown', function(e){ if(e.key!=='Escape') return; if(magazineModal&&magazineModal.classList.contains('is-visible')) closeInvitation(); if(memoryLetterModal&&memoryLetterModal.classList.contains('is-visible')) closeMemoryLetter(); });
  if(chapterTwo) chapterTwo.style.display='none';
  if(wishChapter) wishChapter.style.display='none';
  if(fortuneChapter) fortuneChapter.style.display='none';
  updateMemoryBoard();
});
