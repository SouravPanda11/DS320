'use strict';

window.PresentationSlides.condition = {
  html: `
    <section class="slide content-slide condition-slide" aria-labelledby="slide-title">
      <header class="slide-heading"><h1 id="slide-title">Plot Twist Condition</h1></header>
      <div class="condition-columns">
        <div class="condition-copy">
          <h2>The team bonus needs everyone.</h2>
          <p>If <strong>one team member</strong> does not complete all eight reviews, <strong>the entire team loses its team bonus.</strong></p>
          <div class="condition-rule"><span>Every member</span><strong>8 / 8 reviews</strong><span>for the team to qualify</span></div>
          <figure class="condition-meme">
            <img src="assets/pikachu-what.gif" width="640" height="350" decoding="async" alt="Pikachu throws its arms up and screams in shock.">
            <figcaption>WHAT?!!!</figcaption>
          </figure>
          <a class="condition-meme-source" href="https://tenor.com/view/pikachu-screaming-shocked-face-gif-22673779" target="_blank" rel="noopener noreferrer">GIF source · Tenor</a>
        </div>
        <section class="condition-demo" aria-labelledby="condition-demo-title">
          <div class="condition-demo-heading"><h2 id="condition-demo-title">One team, one shared outcome</h2><span>Example · 4 members</span></div>
          <div class="condition-members">
            ${Array.from({ length: 4 }, (_, index) => `<div class="condition-member" data-condition-member="${index}">
              <svg class="condition-member-icon" viewBox="0 0 32 36" aria-hidden="true"><circle cx="16" cy="10" r="6"/><path d="M5 32v-4a11 11 0 0 1 22 0v4"/></svg>
              <label for="condition-member-${index}">Member ${index + 1}</label>
              <output data-condition-count="${index}" for="condition-member-${index}">8 / 8</output>
              <div class="condition-review-dots" aria-hidden="true">${Array.from({ length: 8 }, (_, review) => `<i data-condition-dot="${index}-${review}"></i>`).join('')}</div>
              <input id="condition-member-${index}" type="range" min="0" max="8" step="1" value="8" data-condition-input="${index}" aria-label="Reviews completed by Member ${index + 1}">
              <span class="member-bonus-state" data-condition-member-result="${index}"></span>
            </div>`).join('')}
          </div>
          <div class="condition-connector" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
          <div class="condition-outcome" data-condition-outcome>
            <span class="condition-outcome-label">TEAM BONUS</span>
            <strong data-condition-result></strong>
            <p data-condition-explanation></p>
          </div>
          <div class="condition-demo-controls"><button data-condition-incomplete>One incomplete</button><button data-condition-complete>Everyone complete</button><button data-condition-replay>Replay demo</button></div>
          <p class="sr-only" data-condition-announcement aria-live="polite"></p>
        </section>
      </div>
    </section>
  `,
  mount(root) {
    const find = selector => root.querySelector(selector);
    const all = selector => [...root.querySelectorAll(selector)];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let counts = [8, 8, 8, 7], timer = null, autoplay = !reducedMotion;
    function stop() { clearTimeout(timer); timer = null; }
    function render(announce = false) {
      const missing = counts.map((count, index) => ({ count, index })).filter(member => member.count < 8);
      const eligible = missing.length === 0;
      all('[data-condition-input]').forEach((input, index) => {
        input.value = counts[index];
        input.setAttribute('aria-valuetext', `${counts[index]} of 8 reviews completed`);
      });
      all('[data-condition-count]').forEach((output, index) => { output.textContent = `${counts[index]} / 8`; });
      all('[data-condition-member]').forEach((member, index) => {
        member.classList.toggle('member-incomplete', counts[index] < 8);
      });
      all('[data-condition-dot]').forEach(dot => {
        const [member, review] = dot.dataset.conditionDot.split('-').map(Number);
        dot.classList.toggle('review-completed', review < counts[member]);
      });
      all('[data-condition-member-result]').forEach(label => { label.textContent = eligible ? 'Team bonus eligible' : 'No team bonus'; });
      find('[data-condition-outcome]').classList.toggle('team-eligible', eligible);
      find('[data-condition-result]').textContent = eligible ? 'Eligible for every member' : 'No team bonus for anyone';
      const explanation = eligible
        ? 'Everyone has completed all eight reviews. The team qualifies for its team bonus.'
        : missing.length === 1
          ? `Member ${missing[0].index + 1} still has ${8 - missing[0].count} ${missing[0].count === 7 ? 'review' : 'reviews'} to complete. That affects the entire team.`
          : `${missing.length} members have incomplete reviews. The team bonus remains unavailable to everyone.`;
      find('[data-condition-explanation]').textContent = explanation;
      if (announce) find('[data-condition-announcement]').textContent = `${find('[data-condition-result]').textContent}. ${explanation}`;
    }
    function schedule() {
      stop();
      if (!autoplay || reducedMotion || document.hidden) return;
      timer = setTimeout(() => {
        counts = counts.every(count => count === 8) ? [8, 8, 8, 7] : [8, 8, 8, 8];
        render(); schedule();
      }, 3200);
    }
    function show(values) { autoplay = false; stop(); counts = values; render(true); }
    all('[data-condition-input]').forEach(input => input.addEventListener('input', () => {
      const value = Number(input.value);
      if (!Number.isInteger(value) || value < 0 || value > 8) return;
      autoplay = false; stop(); counts[Number(input.dataset.conditionInput)] = value; render(true);
    }));
    find('[data-condition-incomplete]').addEventListener('click', () => show([8, 8, 8, 7]));
    find('[data-condition-complete]').addEventListener('click', () => show([8, 8, 8, 8]));
    function reset() { counts = [8, 8, 8, 7]; autoplay = !reducedMotion; render(); schedule(); }
    find('[data-condition-replay]').addEventListener('click', reset);
    reset();
    return { reset, destroy: stop, visibilityChanged: schedule };
  },
};
