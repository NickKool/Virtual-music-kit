/* eslint-disable comma-dangle */
// style for bode
document.body.style.display = 'flex';
document.body.style.flexDirection = 'column';
document.body.style.alignItems = 'center';
document.body.style.justifyContent = 'center';
document.body.style.height = '100vh';
document.body.style.margin = '0 auto';
document.body.style.background = '#E6E9EF';
document.body.style.fontFamily = 'Roboto, sans-serif';

// title
let h1 = document.createElement('h1');
h1.textContent = 'Virtual piano';
document.body.appendChild(h1);

//container for piano-keys
let pianoKeys = document.createElement('div');
pianoKeys.style.display = 'flex';
pianoKeys.style.gap = '8px';
document.body.appendChild(pianoKeys);

let keys = [
  { name: 'C', key: 'A' },
  { name: 'D', key: 'S' },
  { name: 'E', key: 'D' },
  { name: 'F', key: 'F' },
  { name: 'G', key: 'G' },
  { name: 'A', key: 'H' },
  { name: 'B', key: 'J' },
];

for (let key of keys) {
  let keyPiano = document.createElement('div');
  keyPiano.textContent = key.name;
  keyPiano.style.display = 'flex';
  keyPiano.style.alignItems = 'end';
  keyPiano.style.justifyContent = 'center';
  keyPiano.style.width = '50px';
  keyPiano.style.height = '300px';
  keyPiano.style.background = 'white';
  keyPiano.style.border = ' 2px solid black';
  keyPiano.style.borderRadius = '5px';

  pianoKeys.appendChild(keyPiano);
}
