/* ---------------------------------------------------
  アナログ時計
--------------------------------------------------- */
function getElements() {
  const time = new Date(Date.now() + ((new Date().getTimezoneOffset() + (9 * 60)) * 60 * 1000));
  const hour = time.getHours();
  const min = time.getMinutes();
  const sec = time.getSeconds();

  const hourDeg = (hour * 30) + (min * 0.5);
  const minDeg = (min * 6) + (sec * 0.1);
  const secDeg = sec * 6;

  const hourHand = document.querySelector('.clock-hour');
  const minHand = document.querySelector('.clock-min');
  const secHand = document.querySelector('.clock-sec');

  hourHand.style.transform = `rotate(${hourDeg}deg)`;
  minHand.style.transform = `rotate(${minDeg}deg)`;
  secHand.style.transform = `rotate(${secDeg}deg)`;
}

// 毎秒ごとにrunClock関数を実行
function runClock() {
  getElements();
  setInterval(getElements, 1000);
}

// ページが読み込まれたときに時計を表示するために初期呼び出し
runClock();


/* ---------------------------------------------------
  デジタル時計
--------------------------------------------------- */
function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  document.getElementById('clock').textContent = `${hours} : ${minutes} : ${seconds}`;
}

// 毎秒ごとにupdateClock関数を実行
setInterval(updateClock, 1000);

// ページが読み込まれたときに時計を表示するために初期呼び出し
updateClock();
