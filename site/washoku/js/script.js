$(function(){

  /* =====================================================
    bxSlider
  ===================================================== */
  const slider = $('.bxslider').bxSlider({
    mode: 'fade',
    auto: true,
    speed: 2000,
    pause: 6000,
    pager: false
  });


  /* =====================================================
    AOS
  ===================================================== */
  AOS.init({
    duration: 1000
  });

  slider.on('load', function(){
    AOS.refresh();
  });


  /* =====================================================
    アコーディオンパネル
  ===================================================== */
    // 開いている要素（detailクラス）を非表示にする
    $('.detail').hide();

    // アコーディオンメニューのラベルがクリックされた場合
    $('#accordion_menu .label').on('click', function() {
  
      // クリックされたラベルの次の要素（detailクラス）を取得
      let $detail = $(this).next();
  
      // 他の開いているdetailを閉じる
      $('.detail').not($detail).slideUp();
      $('#accordion_menu .label').not(this).removeClass('open');
  
      // クリックされた要素の表示・非表示を切り替える
      $detail.slideToggle();
      $(this).toggleClass('open');
    });


  /* =====================================================
    carousel
  ===================================================== */
    $('.carousel_list').bxSlider({
      ticker: true,
      shrinkItems: false,
      speed: 30000,
      minSlides: 4,
      maxSlides: 6,
      slideWidth: 240,
    });


  /* =====================================================
    toTop（ページトップへ）
  ===================================================== */
  let toTop = $('#toTop');
  toTop.on('click', function(){
  $('html,body').animate({ scrollTop: 0 }, 200);
  });
  $(window).on('scroll', function(){
    let scl = $(this).scrollTop();
      if(scl > 500){
            toTop.fadeIn();
      }else{
            toTop.fadeOut();
      }
  });
  
});
