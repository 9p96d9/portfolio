
// 数値入力フィールドとボタン要素を取得
const numInp = document.querySelector('#num');
const checkBtn = document.querySelector('#distinction');
const ans = document.querySelector('#result');

// ボタンクリックイベントのリスナー設定
checkBtn.addEventListener('click', () => {
  
  const num = Number(numInp.value); // 入力値を数値に変換
  const isEven = num % 2 === 0; // 偶数かどうかを判定

    if (isEven) {
      ans.textContent = `${num} は偶数です`;
    } else {
      ans.textContent = `${num} は奇数です`;
    }

});