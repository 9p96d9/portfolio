  // 文字列入力フィールドと表示要素を取得
  const txtInp = document.querySelector('#inputText');
  const checkBtn = document.querySelector('#clickBtn');
  const ans = document.querySelector('#result');

  // ボタンクリックイベントのリスナー設定
  checkBtn.addEventListener('click', () => {
    // 入力フォームの内容を取得
    const inputContent = document.querySelector('#inputText').value;
    // 入力内容を画面に出力
    ans.textContent = `入力された内容は「${inputContent}」です。`;
  });