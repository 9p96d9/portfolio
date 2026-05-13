   // ダブルアロー演算子を使った四則演算関数
   const add = (a, b) => a + b;
   const subtract = (a, b) => a - b;
   const multiply = (a, b) => a * b;
   const divide = (a, b) => a / b;
   const remaind = (a, b) => a % b;

   // 各ボタンにイベントリスナーを設定
   document.querySelector('#add').addEventListener('click', () => {
     const num1 = Number(document.querySelector('#num1').value);
     const num2 = Number(document.querySelector('#num2').value);
     document.querySelector('#result').textContent = `結果: ${add(num1, num2)}`;
   });

   document.querySelector('#subtract').addEventListener('click', () => {
     const num1 = Number(document.querySelector('#num1').value);
     const num2 = Number(document.querySelector('#num2').value);
     document.querySelector('#result').textContent = `結果: ${subtract(num1, num2)}`;
   });

   document.querySelector('#multiply').addEventListener('click', () => {
     const num1 = Number(document.querySelector('#num1').value);
     const num2 = Number(document.querySelector('#num2').value);
     document.querySelector('#result').textContent = `結果: ${multiply(num1, num2)}`;
   });

   document.querySelector('#divide').addEventListener('click', () => {
     const num1 = Number(document.querySelector('#num1').value);
     const num2 = Number(document.querySelector('#num2').value);
     document.querySelector('#result').textContent = `結果: ${divide(num1, num2)}`;
   });

   document.querySelector('#remaind').addEventListener('click', () => {
    const num3 = Number(document.querySelector('#num3').value);
    const num4 = Number(document.querySelector('#num4').value);
    document.querySelector('#result2').textContent = `結果: ${num3}を${num4}で割った余りは、${remaind(num3, num4)}`;
    });