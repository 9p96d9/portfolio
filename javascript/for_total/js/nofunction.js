// イベントリスナーを設定
document.querySelector('#calcbtn').addEventListener('click', () => {

  // 入力フィールドから値を取得
    const numberInput = document.querySelector('#numberInput').value;

    // 整数化
    const num = parseInt(numberInput);
  
    // 入力が有効な整数かどうかをチェック
    if (isNaN(num) || num < 0) {
        alert('有効な正の整数を入力してください。');
        return;
    }
  
    // 合計を計算
    let sum = 0;
    for (let i = 0; i <= num; i++) {
        sum += i;
    }
  
    // 結果を表示
    document.querySelector('#result').textContent = `0から${num}までの合計は: ${sum}`;

});