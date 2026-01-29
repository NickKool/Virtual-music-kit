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
h1.style.marginBottom = '24px';

//container for piano-keys
let pianoKeys = document.createElement('div');
pianoKeys.style.display = 'flex';
pianoKeys.style.gap = '8px';

//write music

let writeMusic = document.createElement('div');
writeMusic.style.display = 'flex';
writeMusic.style.flexDirection = 'column';
writeMusic.style.alignItems = 'center';

let titleWriteMusic = document.createElement('h2');
titleWriteMusic.textContent = 'Write your own music';
titleWriteMusic.style.marginTop = '36px';

let inputWriteMusic = document.createElement('input');
inputWriteMusic.type = 'text';
inputWriteMusic.value = 'ASDFG';
inputWriteMusic.style.borderRadius = '5px';

let inputHepl = document.createElement('span');
inputHepl.textContent = 'only the keys from a piano keyboard';
inputHepl.style.fontSize = '8px';
inputHepl.style.marginTop = '4px';

let buttonWrite = document.createElement('button');
buttonWrite.textContent = 'Play';
buttonWrite.style.fontSize = '12px';
buttonWrite.style.marginTop = '4px';
buttonWrite.style.background = 'black';
buttonWrite.style.color = 'white';
buttonWrite.style.borderRadius = '5px';
buttonWrite.style.cursor = 'pointer';
buttonWrite.style.border = '0px';

buttonWrite.addEventListener('mouseover', () => {
  if (buttonWrite.disabled) {
    return;
  }
  buttonWrite.style.background = 'grey';
  buttonWrite.style.color = 'black';
});
buttonWrite.addEventListener('mouseout', () => {
  if (buttonWrite.disabled) {
    return;
  }
  buttonWrite.style.background = 'black';
  buttonWrite.style.color = 'white';
});

let playMusic = false;

buttonWrite.addEventListener('click', () => {
  if (playMusic) {
    return;
  }

  playMusic = true;
  inputWriteMusic.disabled = true;
  buttonWrite.disabled = true;
  buttonWrite.style.background = 'grey';
  buttonWrite.style.cursor = 'not-allowed';

  let writeMusicArray = inputWriteMusic.value.split('');
  let start = 0;
  const interval = 400;
  writeMusicArray.forEach((music, index) => {
    let keyKey = keys.find((k) => k.key === music);
    if (keyKey) {
      let musicId = document.getElementById(keyKey.key);
      if (musicId) {
        setTimeout(() => {
          musicId.style.background = '#5b627e';
          musicId.style.boxShadow = '';
          sound(keyKey.soundKey);

          setTimeout(() => {
            musicId.style.background = 'white';
            musicId.style.boxShadow = '0 10px 10px grey';

            if (index === writeMusicArray.length - 1) {
              playMusic = false;
              inputWriteMusic.disabled = false;
              buttonWrite.disabled = false;
              buttonWrite.style.background = 'black';
              buttonWrite.style.color = 'white';
              buttonWrite.style.cursor = 'pointer';
            }
          }, 200);
        }, start);
        start += interval;
      }
    }
  });
});

inputWriteMusic.addEventListener('keydown', (e) => {
  let keyKey = keys.find((k) => k.key === e.key.toUpperCase());
  const maxLength = keys.length * 2;
  if (
    e.key === 'Backspace' ||
    e.key === 'Delete' ||
    e.key === 'ArrowLeft' ||
    e.key === 'ArrowRight'
  ) {
    return;
  }
  if (!keyKey) {
    e.preventDefault();
    return;
  }

  if (inputWriteMusic.value.length >= maxLength) {
    e.preventDefault();
    return;
  }
  inputWriteMusic.value += keyKey.key;
  e.preventDefault();
});

//keys-notes
let keys = [
  { key: 'A', code: 'KeyA', soundKey: '261.63' },
  { key: 'S', code: 'KeyS', soundKey: '293.66' },
  { key: 'D', code: 'KeyD', soundKey: '329.63' },
  { key: 'F', code: 'KeyF', soundKey: '349.23' },
  { key: 'G', code: 'KeyG', soundKey: '392.00' },
  { key: 'H', code: 'KeyH', soundKey: '440.00' },
  { key: 'J', code: 'KeyJ', soundKey: '493.88' },
];

//key
// eslint-disable-next-line no-unused-vars
let pressKey = false;
let isEditing = false;
for (let key of keys) {
  let keyPiano = document.createElement('div');
  keyPiano.id = key.key;
  keyPiano.style.display = 'flex';
  keyPiano.style.flexDirection = 'column';
  keyPiano.style.alignItems = 'center';
  keyPiano.style.justifyContent = 'flex-end';
  keyPiano.style.width = '50px';
  keyPiano.style.height = '300px';
  keyPiano.style.background = 'white';
  keyPiano.style.border = ' 2px solid black';
  keyPiano.style.borderRadius = '5px';
  keyPiano.style.boxShadow = '0 10px 10px grey';
  keyPiano.style.cursor = 'pointer';

  let keyPianoEdit = document.createElement('span');
  keyPianoEdit.textContent = '✎';
  keyPianoEdit.fontSize = '12px';

  let keyPianoNote = document.createElement('div');
  keyPianoNote.textContent = key.key;

  //edit block

  let editBlockNote = document.createElement('div');
  editBlockNote.style.display = 'none';
  editBlockNote.style.position = 'fixed';
  editBlockNote.style.top = '0';
  editBlockNote.style.left = '0';
  editBlockNote.style.width = '100vw';
  editBlockNote.style.height = '100vh';
  editBlockNote.style.justifyContent = 'center';
  editBlockNote.style.alignItems = 'center';
  editBlockNote.style.backgroundColor = '#22222299';
  editBlockNote.style.zIndex = '9999';

  let editBlock = document.createElement('div');
  editBlock.style.display = 'flex';
  editBlock.style.alignItems = 'center';
  editBlock.style.flexDirection = 'column';
  editBlock.style.padding = '60px';
  editBlock.style.backgroundColor = 'white';
  editBlock.style.borderRadius = '5px';

  keyPianoEdit.addEventListener('click', () => {
    isEditing = true;
    editBlockNote.style.display = 'flex';
    inputEdit.focus();
  });

  let h3Edit = document.createElement('h3');
  h3Edit.textContent = 'Note key editor';
  h3Edit.style.margin = '16px 0 16px 0';

  let inputEdit = document.createElement('input');
  inputEdit.type = 'text';
  inputEdit.style.borderRadius = '5px';
  inputEdit.value = key.key.toUpperCase();

  //event editBlock

  inputEdit.addEventListener('input', () => {
    inputEdit.value = inputEdit.value.replace(/[^A-Za-z]/g, '');
  });

  inputEdit.addEventListener('keydown', (e) => {
    eventEditBlock(e, inputEdit, key, keys, editBlockNote, keyPianoNote);
  });

  document.addEventListener('keydown', (e) => {
    eventEditBlock(e, inputEdit, key, keys, editBlockNote, keyPianoNote);
  });

  let saveHepl = document.createElement('span');
  saveHepl.textContent = 'for save press Enter';
  saveHepl.style.fontSize = '8px';
  saveHepl.style.marginTop = '4px';

  //hover effect

  keyPiano.addEventListener('mouseover', () => {
    keyPiano.style.background = '#919db7';
  });
  keyPiano.addEventListener('mouseout', () => {
    keyPiano.style.background = 'white';
  });

  // hover and play sound

  keyPiano.addEventListener('mousedown', () => {
    if (isEditing || playMusic) {
      return;
    }
    keyPiano.style.background = '#5b627e';
    keyPiano.style.boxShadow = '';
    sound(key.soundKey);
  });

  keyPiano.addEventListener('mouseup', () => {
    keyPiano.style.background = 'white';
    keyPiano.style.boxShadow = '0 10px 10px grey';
  });

  let pressKey = false;

  document.addEventListener('keydown', (e) => {
    if (pressKey || isEditing || playMusic) {
      return;
    }
    pressKey = true;
    if (e.code === key.code && !e.repeat) {
      keyPiano.style.background = '#5b627e';
      keyPiano.style.boxShadow = '';
      sound(key.soundKey);
    }
  });
  document.addEventListener('keyup', (e) => {
    pressKey = false;
    if (e.code === key.code) {
      keyPiano.style.background = 'white';
      keyPiano.style.boxShadow = '0 10px 10px grey';
    }
  });

  //add in html base block
  document.body.appendChild(h1);
  document.body.appendChild(pianoKeys);
  document.body.appendChild(writeMusic);

  //html div Keys
  pianoKeys.appendChild(keyPiano);
  keyPiano.appendChild(keyPianoNote);

  //html div keys
  keyPiano.appendChild(keyPianoEdit);

  keyPiano.appendChild(editBlockNote);
  editBlockNote.appendChild(editBlock);
  editBlock.appendChild(h3Edit);
  editBlock.appendChild(inputEdit);
  editBlock.appendChild(saveHepl);

  //html div write music
  writeMusic.appendChild(titleWriteMusic);
  writeMusic.appendChild(inputWriteMusic);
  writeMusic.appendChild(inputHepl);
  writeMusic.appendChild(buttonWrite);
}

//Function

//edit block
function eventEditBlock(e, inputEdit, key, keys, editBlockNote, keyPianoNote) {
  if (e.key !== 'Enter') {
    inputEdit.dataset.lastCode = e.code;
    return;
  }
  if (e.key === 'Enter') {
    const newKey = inputEdit.value.toUpperCase();

    if (newKey === key.key.toUpperCase() || newKey === '') {
      inputEdit.value = key.key.toUpperCase();
      editBlockNote.style.display = 'none';
      isEditing = false;
      return;
    }

    if (newKey.length > 1) {
      return;
    }

    for (let k of keys) {
      if (k.key.toUpperCase() === newKey) {
        inputEdit.value = 'This key already exists!';
        sound(550);
        return;
      }
    }
    key.code = inputEdit.dataset.lastCode || key.code;
    key.key = newKey;
    inputEdit.value = key.key;
    keyPianoNote.textContent = key.key;
    editBlockNote.style.display = 'none';
    isEditing = false;
  }
}

//play sound
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function sound(s) {
  const oscillator = audioCtx.createOscillator();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(s, audioCtx.currentTime);

  const gainNode = audioCtx.createGain();
  gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.2);
}

//adaptive for keys
function sizeKeys() {
  const keyWidth = window.innerWidth < 442 ? 20 : 50;
  keys.forEach((key) => {
    const keyDiv = document.getElementById(key.key);
    if (keyDiv) {
      keyDiv.style.width = `${keyWidth}px`;
      keyDiv.style.height = `${keyWidth * 6}px`;
    }
  });
}

sizeKeys();
window.addEventListener('resize', sizeKeys);
