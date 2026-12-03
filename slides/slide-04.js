'use strict';

(() => {
  const teams = [
    { name: 'Google', color: '#b0efd9' },
    { name: 'Amazon', color: '#e6c398' },
    { name: 'Palantir', color: '#b8b2ff' },
  ];
  const seatedStudent = (x, y, index) => `
    <g class="seated-student" transform="translate(${x} ${y})" style="--student-delay:${index * -0.55}s">
      <ellipse class="furniture-shadow" cx="0" cy="56" rx="66" ry="14"/>
      <path class="desk-legs" d="M-65 6v53m117-53v53"/>
      <path class="desk-edge" d="M-75-12 40-25 67 5-51 21Z"/>
      <path class="desk-surface" d="M-75-17 40-30 67 0-51 16Z"/>
      <g class="student-laptop"><path d="M17-25 48-28 51-7 20-4Z"/><path d="m20-4 31-3 9 7-32 4Z"/><path class="laptop-review" d="m28-16 4 3 7-8M28-9l13-2"/></g>
      <path class="student-notes" d="m-59-12 26-3 12 16-27 4Z"/>
      <path class="student-shirt" d="M-23 13q0-22 23-22t24 22l7 23h-62Z"/>
      <path class="student-arm" d="M17 5q15 7 22-5"/>
      <path class="student-pen" d="m36 0 7-9"/>
      <rect class="chair-back" x="-25" y="20" width="50" height="34" rx="10"/>
      <path class="chair-legs" d="m-17 53-4 15m38-15 4 15"/>
      <ellipse class="student-head" cx="0" cy="-27" rx="15" ry="18"/>
      <path class="student-hair" d="M-15-27q-1-22 16-21 17 1 14 25l-6-13q-11 9-24 9"/>
      <g class="classroom-feedback-note"><path d="M47-68h44v28H66l-9 9v-9H47Z"/><path d="M56-58h26m-26 9h17"/></g>
    </g>`;
  const audience = (index, seats) => `
    <g class="classroom-audience audience-${index}">
      <text class="audience-team-name" x="${index === 0 ? 380 : 1020}" y="405" text-anchor="middle" data-audience-name="${index}"></text>
      ${seats.map(([x, y], seat) => seatedStudent(x, y, index * 4 + seat)).join('')}
    </g>`;
  const presenter = (x, y, index) => `
    <g class="standing-presenter" transform="translate(${x} ${y})" style="--speaker-delay:${index * -1.2}s">
      <ellipse class="furniture-shadow" cy="57" rx="29" ry="8"/>
      <path class="presenter-trousers" d="M-16 9h32l3 47H3L0 23-4 56h-16Z"/>
      <path class="presenter-shirt" d="M-21-26q21-17 42 0l-5 41h-32Z"/>
      <path class="presenter-arm" d="M17-20 34-10 48-30"/>
      <path class="presenter-other-arm" d="m-19-19-7 32"/>
      <ellipse class="presenter-head" cy="-51" rx="14" ry="17"/>
      <path class="presenter-hair" d="M-14-53q-3-22 15-19 17 2 13 21l-7-10-21 8Z"/>
    </g>`;

  window.PresentationSlides['case-study'] = {
    html: `
      <section class="slide content-slide case-study-slide" aria-labelledby="slide-title">
        <header class="slide-heading"><h1 id="slide-title">Mock Peer Review for Case Study</h1></header>
        <div class="classroom-stage" aria-label="Animated classroom presentation and peer feedback">
          <div class="classroom-toolbar">
            <span class="small-label">PRESENTING</span>
            <div class="classroom-team-controls" aria-label="Choose the presenting team">
              ${teams.map((team, index) => `<button data-presenter="${index}" aria-pressed="false" style="--team-color:${team.color}">${team.name}</button>`).join('')}
            </div>
          </div>
          <svg class="classroom-scene" viewBox="0 0 1400 700" preserveAspectRatio="xMidYMid slice" role="img" aria-labelledby="classroom-description">
            <title id="classroom-description" data-scene-description></title>
            <defs>
              <linearGradient id="classroom-wall" x2="0" y2="1"><stop stop-color="#29404d"/><stop offset="1" stop-color="#1c2f3c"/></linearGradient>
              <linearGradient id="classroom-floor" x2="0" y2="1"><stop stop-color="#26343d"/><stop offset="1" stop-color="#17222e"/></linearGradient>
              <linearGradient id="classroom-daylight" x2="1" y2="1"><stop stop-color="#94c3d1"/><stop offset="1" stop-color="#426c81"/></linearGradient>
              <marker id="class-feedback-one" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10Z" class="feedback-marker-one"/></marker>
              <marker id="class-feedback-two" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10Z" class="feedback-marker-two"/></marker>
            </defs>
            <path class="room-back-wall" d="M170 0h1060v315H170Z"/>
            <path class="room-left-wall" d="M0 0h170v315L0 700Z"/>
            <path class="room-right-wall" d="M1230 0h170v700l-170-385Z"/>
            <path class="room-floor" d="M170 315h1060l170 385H0Z"/>
            <path class="room-trim" d="M0 700 170 315h1060l170 385M170 0v315m1060-315v315"/>
            <g class="floor-grid"><path d="M240 700 350 315M490 700 525 315M700 700V315M910 700 875 315M1160 700 1050 315M88 500h1224M135 395h1130M45 600h1310"/></g>
            <path class="center-aisle" d="M650 344h100l61 356H589Z"/>
            <g class="classroom-windows"><path d="M20 80 130 112v157L20 301Z"/><path class="window-dividers" d="m75 96 0 189M20 188l110 2"/><path d="m1262 112 110-32v221l-110-32Z"/><path class="window-dividers" d="M1317 96v189m-55-95 110-2"/></g>
            <g class="ceiling-lights"><path d="M285 22h180l-8 9H293ZM935 22h180l-8 9H943Z"/></g>
            <g class="classroom-clock"><circle cx="1140" cy="115" r="25"/><path d="M1140 98v18l12 8"/></g>
            <g class="projection-screen">
              <rect class="screen-frame" x="465" y="68" width="470" height="211" rx="6"/>
              <rect class="screen-canvas" x="477" y="80" width="446" height="187" rx="2"/>
              <text class="screen-team-name" x="700" y="137" text-anchor="middle" data-presenting-name></text>
              <text class="screen-subtitle" x="700" y="170" text-anchor="middle">Case study presentation</text>
              <g class="screen-illustration"><path d="M555 225v-26m25 26v-17m25 17v-36m25 36v-24"/><path class="screen-lines" d="M682 197h157m-157 16h115m-115 16h140"/></g>
            </g>
            <path class="platform-front" d="M412 337h576l24 19H389Z"/>
            <path class="platform-top" d="M460 299h480l48 38H412Z"/>
            <g class="presenting-team">${presenter(649, 280, 0)}${presenter(747, 280, 1)}</g>
            <g class="lectern"><path class="lectern-top" d="m866 272 62-6 17 12-63 7Z"/><path class="lectern-front" d="m882 285 63-7v60h-63Z"/><path class="lectern-laptop" d="m879 269 39-4-5-21-38 4Z"/></g>
            <g class="classroom-feedback-receiver"><rect x="625" y="337" width="150" height="34" rx="9"/><path d="M639 346h19v12h-9l-5 4v-4h-5Z"/><text x="667" y="360">Peer feedback</text></g>
            <path class="classroom-return feedback-one" d="M561 496C624 465 605 409 649 378" marker-end="url(#class-feedback-one)"/>
            <path class="classroom-return feedback-two" d="M839 496C776 465 795 409 751 378" marker-end="url(#class-feedback-two)"/>
            ${audience(0, [[340, 468], [520, 468], [285, 600], [490, 600]])}
            ${audience(1, [[880, 468], [1060, 468], [910, 600], [1115, 600]])}
          </svg>
          <p class="classroom-caption" data-classroom-caption></p>
        </div>
      </section>
    `,
    mount(root) {
      const find = selector => root.querySelector(selector);
      const all = selector => [...root.querySelectorAll(selector)];
      const scene = find('.classroom-scene');
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let presenter = 0, timer = null;
      function render() {
        const active = teams[presenter];
        const reviewers = teams.filter((_, index) => index !== presenter);
        scene.style.setProperty('--presenting-color', active.color);
        scene.style.setProperty('--audience-one-color', reviewers[0].color);
        scene.style.setProperty('--audience-two-color', reviewers[1].color);
        find('[data-presenting-name]').textContent = active.name;
        all('[data-audience-name]').forEach((label, index) => { label.textContent = reviewers[index].name; });
        const description = `${active.name} presents. Members of ${reviewers[0].name} and ${reviewers[1].name} provide feedback to the presenting team.`;
        find('[data-classroom-caption]').textContent = description;
        find('[data-scene-description]').textContent = description;
        all('[data-presenter]').forEach((button, index) => { button.setAttribute('aria-pressed', String(index === presenter)); });
      }
      function stop() { clearTimeout(timer); timer = null; }
      function schedule() {
        stop();
        scene.classList.toggle('classroom-motion-paused', document.hidden);
        if (document.hidden || reducedMotion) return;
        timer = setTimeout(() => { presenter = (presenter + 1) % teams.length; render(); schedule(); }, 4800);
      }
      all('[data-presenter]').forEach(button => button.addEventListener('click', () => {
        presenter = Number(button.dataset.presenter); render(); schedule();
      }));
      render(); schedule();
      return { destroy: stop, visibilityChanged: schedule, reset() { presenter = 0; render(); schedule(); } };
    },
  };
})();
