document.getElementById('multiplication-form').addEventListener('submit', function(event) {
  event.preventDefault();
  const rows = parseInt(document.getElementById('rows').value);
  const cols = parseInt(document.getElementById('cols').value);
  generateMultiplicationTable(rows, cols);
});

function generateMultiplicationTable(rows, cols) {
  const container = document.getElementById('table-container');
  container.innerHTML = '';

  const table = document.createElement('table');

  for (let i = 0; i <= rows; i++) {
      const tr = document.createElement('tr');
      for (let j = 0; j <= cols; j++) {
          const cell = i === 0 || j === 0 ? document.createElement('th') : document.createElement('td');
          cell.textContent = i === 0 ? (j === 0 ? '' : j) : (j === 0 ? i : i * j);
          tr.appendChild(cell);
      }
      table.appendChild(tr);
  }

  container.appendChild(table);
}