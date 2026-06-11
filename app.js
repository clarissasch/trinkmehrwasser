let count = localStorage.getItem('water') 
  ? parseInt(localStorage.getItem('water')) 
  : 0;

const goal = 8;

function updateUI() {
  document.getElementById('count').innerText = count + ' Gläser';

  let percent = (count / goal) * 100;
  if (percent > 100) percent = 100;

  document.getElementById('bar').style.width = percent + '%';

  localStorage.setItem('water', count);
}

function addWater() {
  count++;
  updateUI();
}

function removeWater() {
  if (count > 0) count--;
  updateUI();
}

function reset() {
  count = 0;
  updateUI();
}

updateUI();
