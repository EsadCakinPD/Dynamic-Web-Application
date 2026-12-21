// personal-info.js - finds personal information by ID in the JSON or XML file (AC 2.1)

const searchForm = document.getElementById('searchForm');
const message = document.getElementById('message');
const result = document.getElementById('result');

// Reads the JSON file and returns the person with this ID
function findInJson(id) {
  return fetch('data/personal-data.json')
    .then(function (response) { return response.json(); })
    .then(function (people) {
      return people.find(function (person) { return person.id === id; });
    });
}

// Reads the XML file, turns the matching <person> element into an object
function findInXml(id) {
  return fetch('data/personal-data.xml')
    .then(function (response) { return response.text(); })
    .then(function (text) {
      const xml = new DOMParser().parseFromString(text, 'application/xml');
      const node = xml.querySelector('person[id="' + id + '"]');
      if (!node) return undefined;
      return {
        id: id,
        firstName: node.querySelector('firstName').textContent,
        lastName: node.querySelector('lastName').textContent,
        email: node.querySelector('email').textContent,
        phone: node.querySelector('phone').textContent,
        department: node.querySelector('department').textContent
      };
    });
}

function showPerson(person, source) {
  result.innerHTML = '';
  const table = document.createElement('table');
  const rows = [
    ['ID', person.id], ['First name', person.firstName], ['Last name', person.lastName],
    ['Email', person.email], ['Phone', person.phone], ['Department', person.department],
    ['Source', source.toUpperCase() + ' file']
  ];
  rows.forEach(function (row) {
    const tr = table.insertRow();
    tr.insertCell().textContent = row[0];
    tr.insertCell().textContent = row[1];
  });
  result.appendChild(table);
}

searchForm.addEventListener('submit', function (event) {
  event.preventDefault();
  result.innerHTML = '';

  const id = document.getElementById('personId').value.trim();
  const source = document.getElementById('source').value;

  if (!/^\d{4}$/.test(id)) {
    message.textContent = 'Please enter a 4-digit ID number.';
    return;
  }
  message.textContent = '';

  const search = source === 'json' ? findInJson(id) : findInXml(id);
  search
    .then(function (person) {
      if (person) showPerson(person, source);
      else message.textContent = 'No person found with ID ' + id + '.';
    })
    .catch(function () {
      message.textContent = 'The data file could not be loaded.';
    });
});
