'use strict';

const bank = window.SMALL_HOURS_SOUNDBANK;
const byId = id => document.getElementById(id);
const categoryNav = byId('banks');
const tracks = byId('tracks');
const filter = byId('filter');
const play = byId('play');
const wave = byId('wave');
const draw = wave.getContext('2d');
const level = byId('level');
const player = new Audio();
const suffix = player.canPlayType('audio/ogg; codecs="vorbis"') ? 'ogg' : 'wav';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let categoryId = 'all';
let selected = null;
let frame = 0;
let lastPlayed = 0;

byId('edition').textContent = `${bank.tracks.length} sounds · WAV + OGG · 48 kHz`;
player.preload = 'none';
player.volume = Number(level.value);

function buildCategories() {
  const all = { id: 'all', name: `All ${bank.tracks.length} sounds` };
  for (const category of [all, ...bank.categories]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.id = category.id;
    button.textContent = category.name;
    button.setAttribute('aria-pressed', String(categoryId === category.id));
    button.addEventListener('click', () => {
      categoryId = category.id;
      for (const other of categoryNav.children) other.setAttribute('aria-pressed', String(other === button));
      renderLibrary();
    });
    categoryNav.append(button);
  }
}

function renderLibrary() {
  const query = filter.value.trim().toLowerCase();
  const visible = bank.tracks.filter(track => (categoryId === 'all' || track.category === categoryId)
    && track.name.toLowerCase().includes(query));
  const buttons = [];
  for (const track of visible) {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.track = track.id;
    button.textContent = track.name;
    button.setAttribute('aria-pressed', String(selected?.id === track.id));
    const details = document.createElement('small');
    details.textContent = `${track.format} · ${Math.round(track.duration_ms)} ms`;
    button.append(details);
    button.addEventListener('click', () => audition(track));
    row.append(button);
    buttons.push(row);
  }
  tracks.replaceChildren(...buttons);
  byId('results').textContent = visible.length ? `${visible.length} ${visible.length === 1 ? 'sound' : 'sounds'}` : 'No matching sounds.';
}

function updateSelection(track) {
  selected = track;
  const category = bank.categories.find(row => row.id === track.category);
  byId('category').textContent = category.name;
  byId('track').textContent = track.name;
  byId('meta').textContent = `${Math.round(track.duration_ms)} ms · ${track.format} · ${category.description}`;
  wave.setAttribute('aria-label', `Waveform of ${track.name}`);
  play.disabled = false;
  for (const button of tracks.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.track === track.id));
  }
}

async function audition(track) {
  const index = ++lastPlayed;
  const path = document.documentElement.dataset.audioRoot;
  player.pause();
  cancelAnimationFrame(frame);
  updateSelection(track);
  player.src = path + track[suffix];
  paint(0);
  try {
    await player.play();
    if (index !== lastPlayed) return;
    play.textContent = 'Stop';
    wave.dataset.state = 'playing';
    if (!reducedMotion.matches) frame = requestAnimationFrame(updateWaveform);
  } catch (error) {
    if (index !== lastPlayed || error.name === 'AbortError') return;
    finish();
    byId('meta').textContent = 'Playback could not start. Choose Play to retry this sound.';
  }
}

function paint(progress) {
  const { width, height } = wave;
  draw.fillStyle = '#101a16';
  draw.fillRect(0, 0, width, height);
  draw.fillStyle = '#3b594a';
  draw.fillRect(18, height/2, width - 36, 1);
  if (!selected) return;
  const step = (width - 36) / selected.wave.length;
  for (const [i, amplitude] of selected.wave.entries()) {
    const bar = Math.max(2, amplitude / 100 * (height - 22));
    draw.fillStyle = i / selected.wave.length <= progress ? '#f7ce87' : '#75ad91';
    draw.fillRect(18+i*step, (height-bar)/2, Math.max(1,step-3), bar);
  }
}

function updateWaveform() {
  if (player.paused || player.ended) return;
  paint(player.currentTime / player.duration);
  frame = requestAnimationFrame(updateWaveform);
}

function finish() {
  cancelAnimationFrame(frame);
  play.textContent = 'Play';
  wave.dataset.state = 'idle';
  paint(0);
}

play.addEventListener('click', () => {
  if (!selected) return;
  if (player.paused) audition(selected);
  else {
    lastPlayed++;
    player.pause();
    player.currentTime = 0;
    finish();
  }
});
player.addEventListener('ended', finish);
level.addEventListener('input', () => {
  player.volume = Number(level.value);
  byId('volume-readout').value = `${Math.round(player.volume * 100)}%`;
});
filter.addEventListener('input', renderLibrary);
buildCategories();
renderLibrary();
paint(0);
