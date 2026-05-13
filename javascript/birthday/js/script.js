

for (let i = 1; i <= 12; i++) {
  let html = '<option value="' + (i-1) + '">' + i + '</optin>';
  document.getElementById('month').insertAdjacentHTML('beforeend', html);
}
for (let i = 1; i <= 31; i++) {
  let html = '<option value="' + i + '">' + i + '</optin>';
  document.getElementById('date').insertAdjacentHTML('beforeend', html);
}

document.getElementById('btn').addEventListener('click', showDays);
function showDays() {
  let today = new Date();
  let birthday = new Date();
  let mm = document.getElementById('month').value;
  let dd = document.getElementById('date').value;
  birthday.setMonth(mm);
  birthday.setDate(dd);
  if (birthday <= today) {
    yy = birthday.getFullYear();
    birthday.setFullYear(yy + 1);
  }
  let ms = birthday.getTime() - today.getTime();
  let days =  ms / (24 * 60 * 60 * 1000);
  days = Math.ceil(days);
  let text = '次の誕生日まで、あと' + days + '日です。'
  document.getElementById('result').textContent = text;
}