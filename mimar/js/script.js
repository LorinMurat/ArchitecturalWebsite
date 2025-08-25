const lightbox = new PhotoSwipeLightbox({
  gallery: '.galleryBox',   // galeriyi kapsayan div
  children: 'a',            // her fotograf <a> etiketi olacak imgden degistirdim
  pswpModule: PhotoSwipe
});

lightbox.on('uiRegister', () => {
  lightbox.pswp.on('afterInit', () => { 
    const leftButton = document.querySelector('.pswp__button--arrow--prev');
    if (leftButton) {
      leftButton.style.position = 'absolute';
      leftButton.style.top = '50%';  
      leftButton.style.left = '20px';
      leftButton.style.transform = 'translateY(-50%)'; //dikey ortalama
      leftButton.style.zIndex = '1001';
    }

    const rightButton = document.querySelector('.pswp__button--arrow--next'); 
    if (rightButton) {
      rightButton.style.position = 'absolute';
      rightButton.style.top = '50%';
      rightButton.style.right = '20px';
      rightButton.style.transform = 'translateY(-50%)';
      rightButton.style.zIndex = '1001';
    }
  });
});

lightbox.init();

