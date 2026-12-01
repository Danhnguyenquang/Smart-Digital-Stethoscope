const canvas = document.querySelector('#waveform');
const context = canvas.getContext('2d');
const caption = document.querySelector('#caption');
const toggle = document.querySelector('#toggle');
const colors = getComputedStyle(document.documentElement);
const modes = {
  heart: { label: 'Dạng sóng tim giả lập', color: '--shcare-color-primary' },
  lung: { label: 'Dạng sóng phổi giả lập', color: '--shcare-color-accent' },
};

let mode = 'heart';
let running = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let phase = 0;
let lastFrame;
let frameId;

// Adapted from the synthetic waveform in the Shcare UI prototype.
function heartSample(time) {
  const cycle = time % 150;
  if (cycle > 10 && cycle < 25) {
    return Math.sin(time * 4) * 45 * Math.exp(-((cycle - 17.5) ** 2) / 20);
  }
  if (cycle > 60 && cycle < 75) {
    return Math.sin(time * 5) * 35 * Math.exp(-((cycle - 67.5) ** 2) / 15);
  }
  return 0;
}

function lungSample(time) {
  const cycle = time % 250;
  const texture = Math.sin(time * 5.2) * Math.sin(time * 8.3);
  if (cycle > 20 && cycle < 100) {
    return texture * 35 * Math.sin(Math.PI * (cycle - 20) / 80);
  }
  if (cycle > 120 && cycle < 180) {
    return texture * 25 * Math.sin(Math.PI * (cycle - 120) / 60);
  }
  return 0;
}

function draw() {
  const { width, height } = canvas;
  context.fillStyle = '#fff';
  context.fillRect(0, 0, width, height);
  context.strokeStyle = '#e4edf3';
  context.lineWidth = 1;
  context.beginPath();
  for (let x = 0; x < width; x += 25) {
    context.moveTo(x, 0);
    context.lineTo(x, height);
  }
  for (let y = height / 2 % 24; y < height; y += 24) {
    context.moveTo(0, y);
    context.lineTo(width, y);
  }
  context.stroke();

  const sample = mode === 'heart' ? heartSample : lungSample;
  context.strokeStyle = colors.getPropertyValue(modes[mode].color).trim();
  context.lineWidth = 2;
  context.beginPath();
  for (let x = 0; x < width; x++) {
    const value = sample(phase + x * 0.53);
    const y = height / 2 - value * 1.55;
    if (x === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.stroke();
}

function animate(time) {
  phase += Math.min(time - (lastFrame ?? time), 32) * 0.085;
  lastFrame = time;
  draw();
  frameId = requestAnimationFrame(animate);
}

function setRunning(next) {
  running = next;
  toggle.textContent = next ? 'Tạm dừng' : 'Phát tiếp';
  if (next) {
    lastFrame = undefined;
    frameId = requestAnimationFrame(animate);
  } else {
    cancelAnimationFrame(frameId);
  }
}

for (const input of document.querySelectorAll('input[name="mode"]')) {
  input.addEventListener('change', () => {
    mode = input.value;
    caption.textContent = modes[mode].label;
    canvas.setAttribute('aria-label', modes[mode].label);
    draw();
  });
}

toggle.addEventListener('click', () => setRunning(!running));
draw();
setRunning(running);
