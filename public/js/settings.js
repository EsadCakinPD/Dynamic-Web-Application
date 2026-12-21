// settings.js - lets the user hide or show menu items (AC 2.5)

const checkboxes = document.querySelectorAll('.check input');
const hiddenItems = JSON.parse(localStorage.getItem('hiddenMenuItems')) || [];

checkboxes.forEach(function (checkbox) {
  // Tick the boxes according to the saved preference
  checkbox.checked = !hiddenItems.includes(checkbox.value);

  checkbox.addEventListener('change', function () {
    const hidden = [];
    checkboxes.forEach(function (box) {
      if (!box.checked) hidden.push(box.value);
    });
    localStorage.setItem('hiddenMenuItems', JSON.stringify(hidden));
    updateMenu(); // from menu.js - the menu changes immediately
  });
});
