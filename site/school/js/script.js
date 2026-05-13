$(function() {

  /* =================================================
    トグルメニュー（共通処理：関数）
  ================================================= */
  // ハンバーガーメニューをクリックした時
  $('#toggle_btn').on('click', function() {
    // ハンバーガーメニューの共通処理を呼び出す
    hamburger();
  });
  // メニューのリンクをクリックした時
  $('.gnav a').on('click', function() {
    // ハンバーガーメニューの共通処理を呼び出す
    hamburger();
  });
  // 実行する関数
  function hamburger() {
    $('#toggle_btn').toggleClass('active');
    if ($('#toggle_btn').hasClass('active')) {
      $('.gnav').addClass('active');
    } else {
      $('.gnav').removeClass('active');
    }
  }

  /* =================================================
    Inview（画面に表示されたタイミングで処理を実行）
  ================================================= */
  // BBBが選ばれる理由（スライド左）
  $('.slide-left').on('inview', function(event, isInView, visiblePartX, visiblePartY) {
    if(isInView){
      // 要素が表示されたらslide-leftクラスを追加
      $(this).stop().addClass('slide-left');
    }
  });
  // BBBが選ばれる理由（スライド右）
  $('.slide-right').on('inview', function(event, isInView, visiblePartX, visiblePartY) {
    if(isInView){
      // 要素が表示されたらslide-rightクラスを追加
      $(this).stop().addClass('slide-right');
    }
  });
  // 受講生の声（ふきだし）
  $('.voice_balloon').on('inview', function(event, isInView, visiblePartX, visiblePartY) {
    if(isInView){
      // 要素が表示されたらballoonクラスを追加
      $(this).stop().addClass('balloon');
    }
  });
  
});
