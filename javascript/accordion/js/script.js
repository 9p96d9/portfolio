$(function(){

  // 開いている要素（detailクラス）を非表示にする
  $('.detail').hide();

  // アコーディオンメニューのラベルがクリックされた場合
  $('#accordion_menu .label').on('click', function() {
    // クリックされた次の要素（detailクラス）の表示・非表示を切り替える
    $(this).next().slideToggle();
    // labelクラスにopenクラスを追加したり削除したりする
    $(this).toggleClass('open');
  });

});