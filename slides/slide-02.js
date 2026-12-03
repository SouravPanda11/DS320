'use strict';

window.PresentationSlides['peer-review'] = {
  html: `
    <section class="slide content-slide peer-review-slide" aria-labelledby="slide-title">
      <header class="slide-heading"><h1 id="slide-title">How peer review works</h1></header>
      <div class="review-panel">
        <div class="workflow-scroll" tabindex="0" role="region" aria-label="Four-column peer review workflow; scroll horizontally on smaller screens">
          <div class="workflow" role="table" aria-label="Five artifacts progressing through submission, distribution, review, and feedback">
            <div class="workflow-head" role="row">
              <div role="columnheader" data-stage-heading="0"><span class="stage-number">01</span><strong>Submission</strong><small>5 people, 1 artifact each</small></div>
              <div role="columnheader" data-stage-heading="1"><span class="stage-number">02</span><strong>Peer distribution</strong><small>Everyone except the owner</small></div>
              <div role="columnheader" data-stage-heading="2"><span class="stage-number">03</span><strong>Reviews completed</strong><small>4 peer reviews per artifact</small></div>
              <div role="columnheader" data-stage-heading="3"><span class="stage-number">04</span><strong>Feedback provided</strong><small>Returned to the artifact’s owner</small></div>
            </div>
            <div data-artifacts role="rowgroup"></div>
          </div>
        </div>
        <div class="workflow-footer">
          <div class="phase-description"><span class="phase-badge" data-phase-badge>1 / 4</span><p data-caption></p></div>
          <div class="simulation-controls"><button data-play>Pause</button><button data-step>Next step</button><button data-reset>Replay</button></div>
        </div>
        <p class="sr-only" data-announcement aria-live="polite"></p>
      </div>
    </section>
  `,
  mount(root) {
    const find = (selector) => root.querySelector(selector);
    const all = (selector) => [...root.querySelectorAll(selector)];
    const personCount = 5;
    const colors = ['#b0efd9', '#e6c398', '#a8bbed', '#d2b5df', '#9dc9df'];
    const personIcon = '<svg class="person-icon" viewBox="0 0 32 36" aria-hidden="true"><circle cx="16" cy="10" r="6"/><path d="M5 32v-4a11 11 0 0 1 22 0v4"/></svg>';
    const documentIcon = '<svg class="artifact-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h8l5 5v15H5V2h1Zm8 0v6h5M9 12h6m-6 4h6"/></svg>';
    const arrow = '<svg class="stage-arrow" viewBox="0 0 80 24" aria-hidden="true"><path class="arrow-line" d="M2 12H75"/><path d="m66 4 9 8-9 8"/></svg>';
    find('[data-artifacts]').innerHTML = Array.from({ length: personCount }, (_, index) => {
      const author = index + 1;
      const peers = Array.from({ length: personCount }, (_, peer) => peer + 1).filter(peer => peer !== author);
      return `
        <div class="artifact-row" role="row" aria-label="Artifact ${author} by Person ${author}" style="--row-delay:${index * 70}ms;--person-color:${colors[index]}">
          <div class="stage-cell" data-stage="0" data-index="${index}" role="cell"><div class="cell-content submitted-artifact"><div class="person-unit">${personIcon}<strong>Person ${author}</strong></div><span class="submission-link" aria-hidden="true"></span><div class="artifact-unit">${documentIcon}<strong>Artifact ${author}</strong></div></div>${arrow}</div>
          <div class="stage-cell" data-stage="1" data-index="${index}" role="cell"><div class="cell-content"><div class="peer-recipients" aria-label="Sent to ${peers.map(peer => `Person ${peer}`).join(', ')}">${peers.map(peer => `<span style="--person-color:${colors[peer - 1]}" aria-label="Person ${peer}" title="Person ${peer}">${peer}</span>`).join('')}</div></div>${arrow}</div>
          <div class="stage-cell" data-stage="2" data-index="${index}" role="cell"><div class="cell-content review-result"><span class="review-symbol" aria-hidden="true">✓</span><div><strong data-review-label>Reviewed</strong><small>4 peer reviews</small></div></div>${arrow}</div>
          <div class="stage-cell feedback-cell" data-stage="3" data-index="${index}" role="cell"><div class="cell-content feedback-result"><svg class="feedback-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18v12H9l-6 5V4Zm5 5h8m-8 3h5"/></svg><span class="return-link" aria-hidden="true"></span><div class="person-unit">${personIcon}<strong>Person ${author}</strong></div></div></div>
        </div>`;
    }).join('');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let phase = 0, playing = !reducedMotion.matches, timer = null;

    function render(announce = false) {
      const captions = [
        'All five people submit one artifact each.',
        'All five artifacts are distributed together. Each goes to the other four peers.',
        'All five artifacts have been reviewed by their four assigned peers.',
        'Feedback is shared with each original author. The demonstration will replay.',
      ];
      find('[data-caption]').textContent = captions[phase];
      find('[data-phase-badge]').textContent = `${phase + 1} / 4`;
      find('[data-play]').textContent = playing ? 'Pause' : 'Play';
      find('.workflow').classList.toggle('is-paused', !playing);
      all('[data-stage-heading]').forEach((element, index) => {
        element.classList.toggle('active', index === phase);
        element.classList.toggle('done', index < phase);
      });
      all('[data-stage]').forEach((cell) => {
        const stage = Number(cell.dataset.stage), index = Number(cell.dataset.index);
        const visible = stage <= phase;
        cell.classList.toggle('is-visible', visible);
        cell.classList.toggle('has-flow', stage < phase);
        cell.setAttribute('aria-label', visible
          ? `Artifact ${index + 1}: ${['submitted', 'distributed to four peers', 'reviewed by four peers', `feedback shared with Person ${index + 1}`][stage]}`
          : `Artifact ${index + 1}: pending`);
      });
      if (announce) find('[data-announcement]').textContent = captions[phase];
    }

    function stopTimer() { clearTimeout(timer); timer = null; }
    function schedule() {
      stopTimer();
      if (!playing || document.hidden) return;
      timer = setTimeout(() => {
        phase = (phase + 1) % 4;
        render();
        schedule();
      }, phase === 3 ? 2200 : 1800);
    }
    function reset() {
      phase = 0; playing = !reducedMotion.matches;
      render(true); schedule();
    }
    find('[data-play]').addEventListener('click', () => {
      playing = !playing; render(); schedule();
    });
    find('[data-step]').addEventListener('click', () => {
      playing = false; stopTimer();
      phase = (phase + 1) % 4;
      render(true);
    });
    find('[data-reset]').addEventListener('click', reset);
    render(); schedule();
    return { reset, destroy: stopTimer, visibilityChanged: schedule };
  },
};
