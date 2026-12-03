'use strict';

// Navigation belongs to the shell. Content and animations belong to each slide.
const $ = (selector) => document.querySelector(selector);
const manifest = window.slideManifest;
window.PresentationSlides = window.PresentationSlides || {};
const loaded = new Map();
let currentIndex = -1, requestedIndex = 0, requestVersion = 0, controller = null;

function loadSlide(entry) {
  if (loaded.has(entry.id)) return loaded.get(entry.id);
  const promise = new Promise((resolve, reject) => {
    if (entry.stylesheet) {
      const link = document.createElement('link');
      link.rel = 'stylesheet'; link.href = entry.stylesheet;
      document.head.append(link);
    }
    const script = document.createElement('script');
    script.src = entry.script;
    script.onload = () => {
      const slide = window.PresentationSlides[entry.id];
      if (slide) resolve(slide);
      else reject(new Error(`Slide ${entry.id} did not register.`));
    };
    script.onerror = () => { script.remove(); reject(new Error(`Could not load ${entry.script}`)); };
    document.head.append(script);
  });
  loaded.set(entry.id, promise);
  promise.catch(() => loaded.delete(entry.id));
  return promise;
}

function closeMenu() {
  $('#section-menu').hidden = true;
  $('#section-toggle').setAttribute('aria-expanded', 'false');
}

async function goToSlide(index, updateHash = true) {
  if (index < 0 || index >= manifest.length) return;
  requestedIndex = index;
  const version = ++requestVersion;
  const entry = manifest[index];
  $('#slide-stage').setAttribute('aria-busy', 'true');
  closeMenu();
  try {
    const slide = await loadSlide(entry);
    if (version !== requestVersion) return;
    controller?.destroy?.();
    currentIndex = index;
    $('#slide-stage').innerHTML = slide.html;
    controller = slide.mount?.($('#slide-stage')) || null;
    $('#notice').hidden = true;
    $('#previous').disabled = index === 0;
    $('#next').disabled = index === manifest.length - 1;
    $('#slide-number').textContent = String(index + 1).padStart(2, '0');
    $('#section-label').textContent = entry.title;
    $('#progress-fill').style.width = `${(index + 1) / manifest.length * 100}%`;
    $('.progress-track').setAttribute('aria-valuenow', String(index + 1));
    document.querySelectorAll('[data-slide]').forEach((button, i) => {
      if (i === index) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    $('#slide-announcement').textContent = `Slide ${index + 1} of ${manifest.length}: ${entry.title}`;
    document.title = `${entry.title} · DS 320`;
    if (updateHash && location.hash !== `#slide-${index + 1}`) location.hash = `#slide-${index + 1}`;
  } catch (error) {
    if (version !== requestVersion) return;
    $('#notice').textContent = `${error.message}. Use the slide menu to try again.`;
    $('#notice').hidden = false;
    requestedIndex = Math.max(0, currentIndex);
  } finally {
    if (version === requestVersion) $('#slide-stage').setAttribute('aria-busy', 'false');
  }
}

function slideFromHash() {
  const match = location.hash.match(/^#slide-(\d+)$/);
  const parsed = match ? Number(match[1]) - 1 : 0;
  const index = parsed >= 0 && parsed < manifest.length ? parsed : 0;
  if (index !== currentIndex) goToSlide(index, false);
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    $('#notice').textContent = 'Fullscreen is unavailable here. Try your browser’s fullscreen control.';
    $('#notice').hidden = false;
    setTimeout(() => { $('#notice').hidden = true; }, 4500);
  }
}

manifest.forEach((entry, index) => {
  const button = document.createElement('button');
  button.dataset.slide = index;
  const number = document.createElement('span');
  number.textContent = String(index + 1).padStart(2, '0');
  const title = document.createElement('span');
  title.textContent = entry.title;
  button.append(number, title);
  $('#section-menu').append(button);
});
$('#slide-total').textContent = `/ ${String(manifest.length).padStart(2, '0')}`;
$('.progress-track').setAttribute('aria-valuemax', String(manifest.length));
$('#previous').addEventListener('click', () => goToSlide(requestedIndex - 1));
$('#next').addEventListener('click', () => goToSlide(requestedIndex + 1));
$('#fullscreen').addEventListener('click', toggleFullscreen);
$('#section-toggle').addEventListener('click', () => {
  const open = $('#section-menu').hidden;
  $('#section-menu').hidden = !open;
  $('#section-toggle').setAttribute('aria-expanded', String(open));
});
$('#section-menu').addEventListener('click', (event) => {
  const target = event.target.closest('[data-slide]');
  if (target) { goToSlide(Number(target.dataset.slide)); $('#section-toggle').focus(); }
});
document.addEventListener('click', (event) => { if (!event.target.closest('.slide-menu-wrap')) closeMenu(); });
document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
  if (event.key === 'ArrowRight' || event.key === 'PageDown') { event.preventDefault(); goToSlide(requestedIndex + 1); }
  if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); goToSlide(requestedIndex - 1); }
  if (event.key.toLowerCase() === 'f') { event.preventDefault(); toggleFullscreen(); }
  if (event.key.toLowerCase() === 'r') controller?.reset?.();
  if (event.key === 'Escape') closeMenu();
});
document.addEventListener('fullscreenchange', () => {
  $('#fullscreen').setAttribute('aria-label', document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen');
});
document.addEventListener('visibilitychange', () => controller?.visibilityChanged?.());
window.addEventListener('hashchange', slideFromHash);
slideFromHash();
