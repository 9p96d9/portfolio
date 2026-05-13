
  // 数値入力フィールドとボタン要素を取得
  let price = document.querySelector('#price');
  let quantity = document.querySelector('#quantity');
  const calcBtn = document.querySelector('#calculate');
  const ans = document.querySelector('#result');

  // 初期値の設定
  const taxRate = 0.1;
  let   totalAmount = 0;


  // クリックイベントが発生したとき処理される関数
  calcBtn.addEventListener('click', () => {
      price = Number(price.value);
      quantity = Number(quantity.value);
      // 消費税を加算した合計金額を計算
      totalAmount = (price * quantity) + (price * quantity * taxRate);
      totalAmount = Math.round(totalAmount);
      ans.textContent = `単価${price}円の商品を${quantity}個買ったときの、消費税合算後の支払金額は「${totalAmount}」円です。`;
    });
