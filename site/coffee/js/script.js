$(function(){
  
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
