'use strict';

window.PresentationSlides.requirements = {
  html: `
    <section class="slide content-slide requirements-slide" aria-labelledby="slide-title">
      <header class="slide-heading"><h1 id="slide-title">Mock peer review requirements</h1></header>
      <div class="requirements-top">
        <section aria-labelledby="review-structure-title">
          <h2 id="review-structure-title">Structure of the review</h2>
          <ol class="review-requirements">
            <li><strong>Strengths</strong><span>What worked well in the presentation?</span></li>
            <li><strong>Weaknesses</strong><span>What was unclear or could be better?</span></li>
            <li><strong>Suggestions for improvement</strong><span>What specific changes would help?</span></li>
            <li><strong>Overall rating</strong><span>Rate the presentation from <b>1 to 5.</b></span></li>
          </ol>
        </section>
        <section aria-labelledby="review-incentives-title">
          <h2 id="review-incentives-title">Two parts of your points</h2>
          <div class="requirements-incentives">
            <div><h3>1. Individual points</h3><p>Submit a complete review and rating to earn <strong>2.5 points per review</strong>. Two reviews earn <strong>5 individual points</strong>.</p></div>
            <div><h3>2. Group points</h3><p>Average <strong>all ratings your team receives</strong> from members of the other groups. That average is added to <strong>every member of your team</strong>.</p></div>
          </div>
        </section>
      </div>
      <section class="requirements-simulation" aria-labelledby="requirements-simulation-title">
        <div class="requirements-simulation-heading"><h2 id="requirements-simulation-title">How it adds up</h2><span>Interactive example · a Google team member</span><button data-requirements-reset>Reset</button></div>
        <div class="requirements-simulation-grid">
          <section class="individual-example" aria-labelledby="individual-example-title">
            <h3 id="individual-example-title">Individual points</h3>
            <div class="example-review-list">
              <div class="example-review"><strong>Amazon</strong><label>Rating <select data-review-rating="Amazon" aria-label="Your overall rating for Amazon"><option>1</option><option>2</option><option>3</option><option selected>4</option><option>5</option></select></label><button data-complete-review="Amazon" aria-pressed="false">Submit review</button></div>
              <div class="example-review"><strong>Palantir</strong><label>Rating <select data-review-rating="Palantir" aria-label="Your overall rating for Palantir"><option>1</option><option>2</option><option>3</option><option>4</option><option selected>5</option></select></label><button data-complete-review="Palantir" aria-pressed="false">Submit review</button></div>
            </div>
          </section>
          <section class="group-example" aria-labelledby="group-example-title">
            <div class="group-example-heading"><h3 id="group-example-title">Group points · ratings of Google</h3><button data-shuffle-ratings>Shuffle ratings</button></div>
            <div class="peer-team-columns">
              ${['Amazon', 'Palantir'].map((team, teamIndex) => `<section class="peer-team-scores" aria-label="Example ratings from ${team}"><h4>${team}</h4><div class="example-rating-inputs">${Array.from({ length: 5 }, (_, index) => `<input type="number" min="1" max="5" step="1" data-peer-rating="${teamIndex * 5 + index}" aria-label="Rating of Google from ${team} reviewer ${index + 1}">`).join('')}</div></section>`).join('')}
            </div>
            <p class="rating-error" data-rating-error role="status" hidden>Enter whole-number ratings from 1 to 5.</p>
          </section>
          <svg class="score-connectors" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
            <defs><marker id="individual-score-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#b0efd9"/></marker><marker id="group-score-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10Z" fill="#c3bdff"/></marker></defs>
            <path class="individual-score-flow" d="M230 2C230 46 390 20 390 73" marker-end="url(#individual-score-arrow)"/>
            <path class="group-score-flow" d="M770 2C770 46 610 20 610 73" marker-end="url(#group-score-arrow)"/>
          </svg>
          <aside class="requirements-takeaway individual-takeaway"><p><strong>Individual:</strong> Complete your reviews to earn your points.</p></aside>
          <section class="group-result" aria-labelledby="group-result-title">
            <h3 id="group-result-title">This Google member’s total</h3>
            <div class="score-components">
              <div class="individual-component"><strong>Individual</strong><span data-individual-points>0.00</span></div>
              <div class="group-component"><strong>Group average</strong><span data-group-average>—</span></div>
            </div>
            <div class="member-total"><strong>Total</strong><span data-total-points>—</span></div>
          </section>
          <aside class="requirements-takeaway group-takeaway"><p><strong>Group:</strong> Present well together—the team’s rating benefits every member.</p></aside>
        </div>
        <p class="sr-only" data-requirements-announcement aria-live="polite"></p>
      </section>
    </section>
  `,
  mount(root) {
    const find = selector => root.querySelector(selector);
    const all = selector => [...root.querySelectorAll(selector)];
    const pointsPerReview = 2.5;
    let ratings, reviews;
    const validRating = value => Number.isInteger(value) && value >= 1 && value <= 5;
    function randomRatings() {
      return Array.from({ length: 2 }, () => {
        const values = Array.from({ length: 5 }, () => Math.floor(Math.random() * 5) + 1);
        if (values.every(value => value === values[0])) values[4] = values[0] % 5 + 1;
        return values;
      }).flat();
    }

    function render() {
      const completed = Object.values(reviews).filter(review => review.complete).length;
      const individualPoints = completed * pointsPerReview;
      find('[data-individual-points]').textContent = individualPoints.toFixed(2);
      all('[data-complete-review]').forEach(button => {
        const done = reviews[button.dataset.completeReview].complete;
        button.textContent = done ? 'Submitted · undo' : 'Submit review';
        button.setAttribute('aria-pressed', String(done));
      });
      all('[data-peer-rating]').forEach((input, index) => {
        input.value = ratings[index] ?? '';
        input.setAttribute('aria-invalid', String(!validRating(ratings[index])));
      });
      const valid = ratings.every(validRating);
      find('[data-rating-error]').hidden = valid;
      // Group points come only from ratings received by the student's own team.
      // Ratings this student gives other teams never enter this average.
      const sum = ratings.reduce((total, rating) => total + rating, 0);
      const average = sum / ratings.length;
      find('[data-group-average]').textContent = valid ? average.toFixed(2) : '—';
      find('[data-total-points]').textContent = valid ? (individualPoints + average).toFixed(2) : '—';
    }

    function reset() {
      ratings = randomRatings();
      reviews = { Amazon: { rating: 4, complete: false }, Palantir: { rating: 5, complete: false } };
      all('[data-review-rating]').forEach(input => { input.value = String(reviews[input.dataset.reviewRating].rating); });
      render();
    }
    all('[data-complete-review]').forEach(button => button.addEventListener('click', () => {
      const team = button.dataset.completeReview;
      reviews[team].complete = !reviews[team].complete;
      render();
      find('[data-requirements-announcement]').textContent = `${team} review ${reviews[team].complete ? 'submitted' : 'removed'}. Individual points: ${find('[data-individual-points]').textContent}.`;
    }));
    all('[data-review-rating]').forEach(input => input.addEventListener('change', () => {
      const value = Number(input.value);
      if (!validRating(value)) return;
      reviews[input.dataset.reviewRating].rating = value;
      render();
    }));
    all('[data-peer-rating]').forEach(input => input.addEventListener('input', () => {
      const value = input.value === '' ? null : Number(input.value);
      ratings[Number(input.dataset.peerRating)] = value;
      // Preserve the edited field/caret while updating the result.
      const selection = input.value;
      render();
      input.value = selection;
    }));
    find('[data-requirements-reset]').addEventListener('click', reset);
    find('[data-shuffle-ratings]').addEventListener('click', () => { ratings = randomRatings(); render(); });
    reset();
    return { reset };
  },
};
