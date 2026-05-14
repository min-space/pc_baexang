$(document).ready(function(){ //실행틀 시작


  const visual_list = new Swiper('.visual-list', {
    // 옵션(parameter) 추가
    // effect: "fade",
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      type: "fraction",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });


  const insight_list = new Swiper('.insight-list', {
    // 옵션(parameter) 추가
    centeredSlides: true,
    slidesPerView: 5,
    spaceBetween: 20,
    loop: true,
    speed: 1000,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
  });
});// 실행틀 끝