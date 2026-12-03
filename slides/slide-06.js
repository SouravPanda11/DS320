'use strict';

(() => {
  const peers = Array.from({ length: 8 }, (_, index) => ({ x: 260 + index % 4 * 125, y: index < 4 ? 95 : 220 }));
  window.PresentationSlides['why-mock'] = {
    html: `
      <section class="slide content-slide why-mock-slide" aria-labelledby="slide-title">
        <header class="slide-heading"><h1 id="slide-title">Bonus Points for Group Project</h1></header>
        <div class="project-review-columns">
          <div class="project-review-copy">
            <p><strong>9 teams · 2 days of presentations.</strong><br>4 or 5 teams per day.</p>
            <p>Complete the peer review to earn <strong>bonus points.</strong></p>
            <div class="project-condition-teaser" role="note">
              <span class="project-teaser-tag">plot twist <span aria-hidden="true">👀</span></span>
              <div class="project-teaser-content">
                <p>There’s a <em>tiny</em><br>addition to this…</p>
                <figure class="project-teaser-figure">
                  <img src="assets/plot-twist-dog.gif" width="630" height="640" decoding="async" alt="Animated reaction GIF of a dog staring at the camera.">
                  <figcaption><a href="https://tenor.com/view/bellebows-tiktok-dog-funny-silly-gif-26293491" target="_blank" rel="noopener noreferrer">GIF source · Tenor</a></figcaption>
                </figure>
              </div>
            </div>
          </div>
          <section class="project-review-demo" aria-labelledby="project-review-demo-title">
            <div class="project-review-demo-heading"><h2 id="project-review-demo-title">One student. Eight peer teams.</h2><button data-project-replay>Replay</button></div>
            <svg class="project-review-scene" viewBox="0 0 760 320" role="img" aria-labelledby="project-review-scene-title">
              <title id="project-review-scene-title">A student reviews eight other teams, then receives peer feedback. Each component is worth five bonus points.</title>
              <defs>
                <marker id="project-outgoing-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#b0efd9"/></marker>
                <marker id="project-incoming-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#c3bdff"/></marker>
              </defs>
              <g class="project-review-links">
                ${peers.map((peer, index) => `<path class="project-review-outgoing" data-project-outgoing="${index}" d="M140 157Q180 ${peer.y} ${peer.x - 43} ${peer.y}" marker-end="url(#project-outgoing-arrow)"/><path class="project-review-incoming" data-project-incoming="${index}" d="M${peer.x - 43} ${peer.y + 12}Q180 ${peer.y + 12} 140 169" marker-end="url(#project-incoming-arrow)"/>`).join('')}
              </g>
              <g class="project-student">
                <rect x="22" y="104" width="118" height="115" rx="16"/>
                <circle cx="81" cy="138" r="12"/><path d="M58 181v-8a23 23 0 0 1 46 0v8"/>
                <text x="81" y="202" text-anchor="middle">You</text>
                <text class="project-own-team-label" x="81" y="246" text-anchor="middle">Your team</text>
              </g>
              ${peers.map((peer, index) => `<g class="project-peer-team" data-project-team="${index}" transform="translate(${peer.x} ${peer.y})"><rect x="-43" y="-40" width="86" height="80" rx="10"/><path class="peer-screen" d="M-15-22h30v20h-30ZM0-2v8m-10 0h20"/><path class="peer-reviewed-check" d="m-7-13 5 5 11-12"/><text x="0" y="27" text-anchor="middle">Team ${index + 1}</text></g>`).join('')}
              <text class="project-peers-label" x="450" y="298" text-anchor="middle">8 other teams · your own team is excluded</text>
            </svg>
            <div class="project-flow-legend"><span><i></i>Reviews you give</span><span><i></i>Feedback you receive</span></div>
            <p class="project-review-status" data-project-status></p>
            <div class="project-bonus-scores">
              <div><strong>Review 8 teams</strong><span data-project-review-score>0 / 5</span></div>
              <div><strong>Receive peer reviews</strong><span data-project-feedback-score>0 / 5</span></div>
              <div><strong>Bonus total</strong><span data-project-total>0 / 10</span></div>
            </div>
          </section>
        </div>
      </section>
    `,
    mount(root) {
      const find = selector => root.querySelector(selector);
      const all = selector => [...root.querySelectorAll(selector)];
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const scene = find('.project-review-scene');
      let completed = 0, phase = 'reviewing', hold = 0, timer = null;

      function render() {
        const received = phase === 'complete';
        all('[data-project-team]').forEach((team, index) => { team.classList.toggle('review-done', index < completed); });
        all('[data-project-outgoing]').forEach((path, index) => {
          path.classList.toggle('review-link-done', index < completed);
          path.classList.toggle('review-link-active', phase === 'reviewing' && index === completed);
        });
        all('[data-project-incoming]').forEach(path => {
          path.classList.toggle('feedback-link-active', phase === 'feedback');
          path.classList.toggle('feedback-link-done', received);
        });
        find('[data-project-review-score]').textContent = `${completed === 8 ? 5 : 0} / 5`;
        find('[data-project-feedback-score]').textContent = `${received ? 5 : 0} / 5`;
        find('[data-project-total]').textContent = `${(completed === 8 ? 5 : 0) + (received ? 5 : 0)} / 10`;
        find('[data-project-status]').textContent = phase === 'reviewing'
          ? completed === 8 ? '8 of 8 teams reviewed · 5 bonus points' : `${completed} of 8 teams reviewed`
          : received ? 'Give reviews and receive feedback · up to 10 bonus points' : 'Now feedback comes back from your peers.';
      }
      function stop() { clearTimeout(timer); timer = null; }
      function schedule() {
        stop();
        scene.classList.toggle('project-motion-paused', document.hidden);
        if (document.hidden || reducedMotion) return;
        timer = setTimeout(() => {
          if (phase === 'reviewing') {
            if (completed < 8) completed++;
            else { phase = 'feedback'; hold = 0; }
          } else if (phase === 'feedback') {
            if (++hold >= 3) { phase = 'complete'; hold = 0; }
          } else if (++hold >= 3) { completed = 0; phase = 'reviewing'; hold = 0; }
          render(); schedule();
        }, phase === 'reviewing' ? 750 : 1000);
      }
      function reset() {
        completed = reducedMotion ? 8 : 0; phase = reducedMotion ? 'complete' : 'reviewing'; hold = 0;
        render(); schedule();
      }
      find('[data-project-replay]').addEventListener('click', reset);
      reset();
      return { reset, destroy: stop, visibilityChanged: schedule };
    },
  };
})();
