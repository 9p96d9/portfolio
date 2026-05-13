$(function(){

  /* --------------------------------------
    アコーディオンパネルの開閉
  -------------------------------------- */
  $(".faq dt").on("click", function() {
    $(this).next().slideToggle();
  });

  /* --------------------------------------
    ハンバーガーメニューの開閉
  -------------------------------------- */
  // ハンバーガーメニューをクリックしたとき
  $('#hmb').on('click', function() {
    if ($('#top').hasClass('active')) {
      $('#top').removeClass('active');
    } else {
      $('#top').addClass('active');
    }
  });

  // #maskのエリアをクリックした時にメニューを閉じる
  $('#mask').on('click', function() {
    $('#top').removeClass('active');
  });

  // リンクをクリックした時にメニューを閉じる
  $('.gnav a').on('click', function() {
    $('#top').removeClass('active');
  });
  
});
