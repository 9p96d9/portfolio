$(function(){

  /* ======================================
    ハンバーガーメニューの開閉
  ====================================== */
  // ハンバーガーメニューのクリックイベント
  $('#toggle_btn').on('click', function() {
    if ($('#header').hasClass('active')) {
      $('#header').removeClass('active');
    } else {
      $('#header').addClass('active');
    }
  });

  // #maskのエリアをクリックした時にメニューを閉じる
  $('#mask').on('click', function() {
    $('#header').removeClass('active');
  });

  // リンクをクリックした時にメニューを閉じる
  $('#gnav a').on('click', function() {
    $('#header').removeClass('active');
  });


  /* ======================================
    PICK UP スライダー
  ====================================== */
  // カルーセル用「slick」の設定
  $('.slick-area').slick({
    arrows: false,
    centerMode: true,
    centerPadding: '100px',
    slidesToShow: 3,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 2000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          centerPadding: '50px',
          slidesToShow: 1
        }
      }
    ]
  });


  /* ======================================
    スクロール時の画像フェード表示
  ====================================== */
  // スクロール時のイベント
  $(window).scroll(function() {

    // fadeinクラスに対して順に処理を行う
    $('.fadein').each(function() {
      // スクロールした距離
      let scroll = $(window).scrollTop();
      // fadeinクラスの要素までの距離
      let target = $(this).offset().top;
      // 画面の高さ
      let windowHeight = $(window).height();
      // fadeinクラスの要素が画面下にきてから200px通過した
      // したタイミングで要素を表示
      if (scroll > target - windowHeight + 200) {
        $(this).css('opacity','1');
        $(this).css('transform','translateY(0)');
      }
    });

  });

});