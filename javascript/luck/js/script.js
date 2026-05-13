// /ボタン要素と表示要素を取得
const btn = document.querySelector('#btn');
const ans = document.querySelector('#ans');

// おみくじの値を配列で設定
const luck = ['大吉', '吉', '中吉', '小吉', '凶'];

// クリックイベントが発生したとき処理される関数
btn.addEventListener('click', () => {
  // 配列の値をランダムに取得
  const rnd = Math.floor(Math.random() * luck.length);

  ans.textContent = luck[rnd];
  if (rnd == 0) {
    ans.classList.add('good');
  } else {
    ans.classList.remove('good');
  }
});




