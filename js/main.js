// js/main.js — checks for the delivery form, route search and accepted total
const member  = document.getElementById('member');
const litres  = document.getElementById('litres');
const memberMessage = document.getElementById('member-message');
const litresMessage = document.getElementById('litres-message');
const deliveryForm  = document.getElementById('delivery-form');

function checkMember() {
  if (!member) { return; }
  const value = member.value.trim().toUpperCase();
  if (/^ER-[0-9]{4}$/.test(value)) {
    member.classList.remove('invalid');
    memberMessage.textContent = '';
  } else {
    member.classList.add('invalid');
    memberMessage.textContent = 'A member number looks like ER-0001.';
  }
}

function checkLitres() {
  if (!litres || !litresMessage) { return; }
  const value = parseFloat(litres.value);
  if (!isNaN(value) && value > 0 && value <= 60) {
    litres.classList.remove('invalid');
    litresMessage.textContent = '';
  } else {
    litres.classList.add('invalid');
    litresMessage.textContent = 'Litres must be more than 0 and at most 60.';
  }
}

function recordDelivery(event) {
  checkMember();
  checkLitres();
  if (member.classList.contains('invalid')) {
    event.preventDefault(); // stop: the member number is wrong
    member.focus();
  } else if (litres.classList.contains('invalid')) {
    event.preventDefault(); // stop: the litres are wrong
    litres.focus();
  }
  // nothing wrong: the form goes on to process-delivery.php
}

if (deliveryForm) {
  member.addEventListener('blur', checkMember);
  litres.addEventListener('blur', checkLitres);
  deliveryForm.addEventListener('submit', recordDelivery);
}

// Edit page: check the litres before saving
const editForm = document.querySelector('form[action="edit-delivery.php"]');
if (editForm && litres) {
  editForm.addEventListener('submit', function (event) {
    checkLitres();
    if (litres.classList.contains('invalid')) { event.preventDefault(); litres.focus(); }
  });
}

// Routes page: filter the sections as the visitor types
const routeSearch = document.getElementById('route-search');
if (routeSearch) {
  const routeCount = document.getElementById('route-count');
  const sections = document.querySelectorAll('main section');
  routeSearch.addEventListener('input', function () {
    const term = routeSearch.value.trim().toLowerCase();
    let shown = 0;
    sections.forEach(function (section) {
      const match = section.textContent.toLowerCase().includes(term);
      section.hidden = !match;
      if (match) { shown++; }
    });
    routeCount.textContent = term === '' ? '' : shown + ' route(s) found.';
  });
}

// Deliveries page: total the litres of accepted rows
const totalCell = document.getElementById('accepted-total');
if (totalCell) {
  const rows = document.querySelectorAll('tbody tr');
  let total = 0;
  let dataRows = 0;
  rows.forEach(function (row) {
    const cells = row.querySelectorAll('td');
    if (cells.length > 4) {
      dataRows++;
      if (cells[4].textContent === 'Yes') {
        total += parseFloat(cells[3].textContent);
      }
    }
  });
  if (dataRows > 0) { totalCell.textContent = total.toFixed(2); }
}
