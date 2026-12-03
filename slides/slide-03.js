'use strict';

(() => {
  const human = (x, y, label, extra = '') => `
    <g class="incentive-person ${extra}" transform="translate(${x} ${y})">
      <circle class="person-backdrop" r="19"/>
      <circle class="human-outline" cy="-6" r="5"/>
      <path class="human-outline" d="M-9 12V8a9 9 0 0 1 18 0v4"/>
      <text x="28" y="5">${label}</text>
    </g>`;
  const marker = (id, color) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10Z" fill="${color}"/></marker></defs>`;
  const authorFigure = `
    <svg class="incentive-diagram" viewBox="0 0 440 160" role="img" aria-label="Three peers send feedback toward one author, shown by incoming green arrows.">
      ${marker('author-incoming', '#b0efd9')}
      ${[30, 80, 130].map((y, i) => `<path class="incentive-flow incoming-flow" style="--flow-delay:${i * -0.4}s" d="M125 ${y} Q215 ${y} 311 80" marker-end="url(#author-incoming)"/>${human(42, y, `Peer ${i + 1}`)}`).join('')}
      ${human(335, 80, 'Author', 'feedback-recipient')}
    </svg>`;
  const reviewerFigure = `
    <svg class="incentive-diagram" viewBox="0 0 440 160" role="img" aria-label="One reviewer sends reviews outward to three peers, shown by outgoing purple arrows.">
      ${marker('reviewer-outgoing', '#b8b2ff')}
      ${[30, 80, 130].map((y, i) => `<path class="incentive-flow outgoing-flow" style="--flow-delay:${i * -0.4}s" d="M140 80 Q225 ${y} 311 ${y}" marker-end="url(#reviewer-outgoing)"/>${human(335, y, `Peer ${i + 1}`)}`).join('')}
      ${human(42, 80, 'Reviewer', 'review-source')}
    </svg>`;
  const problemFigure = `
    <svg class="incentive-diagram problem-diagram" viewBox="0 0 440 210" role="img" aria-label="Five-person example: Persons 1 to 4 send feedback to Person 5. Person 5 sends no reviews but still receives four pieces of feedback.">
      ${marker('problem-incoming', '#b0efd9')}
      ${[25, 70, 115, 160].map((y, i) => `<path class="incentive-flow incoming-flow" style="--flow-delay:${i * -0.35}s" d="M135 ${y} Q225 ${y} 311 80" marker-end="url(#problem-incoming)"/>${human(42, y, `Person ${i + 1}`)}`).join('')}
      ${human(335, 80, 'Person 5', 'nonparticipant feedback-recipient')}
      <text class="incoming-label" x="280" y="25">4 received</text>
      <path class="missing-review" d="M335 108V180H180"/>
      <path class="missing-cross" d="m173 173 14 14m0-14-14 14"/>
      <text class="missing-label" x="220" y="202">No reviews sent</text>
    </svg>`;

  const rewardFigure = `
    <svg class="incentive-diagram reward-diagram" viewBox="0 0 440 160" role="img" aria-label="Illustrative incentive: each of three completed reviews earns a reward token. No point value is assigned.">
      ${marker('review-reward-arrow', '#e6c398')}
      ${[30, 80, 130].map((y, index) => `
        <g class="reward-row" style="--reward-delay:${index * 1.4}s">
          <g transform="translate(42 ${y})"><path class="reward-paper" d="M-10-15H3l8 8v23h-22v-31h1ZM3-15v9h8M-6 0H6M-6 6H3"/></g>
          <text x="70" y="${y + 5}">Review ${index + 1}</text>
          <g transform="translate(165 ${y})"><path class="review-complete" d="m-7 0 5 5 10-11"/></g>
          <path class="reward-link" d="M200 ${y}H275" marker-end="url(#review-reward-arrow)"/>
          <g transform="translate(305 ${y})"><g class="reward-token"><circle r="15"/><path d="m0-8 2.5 5 5.5.8-4 4 .9 5.5L0 4.7l-4.9 2.6.9-5.5-4-4 5.5-.8Z"/><text x="28" y="5">Reward</text></g></g>
        </g>`).join('')}
    </svg>`;

window.PresentationSlides.incentives = {
  html: `
    <section class="slide content-slide incentives-slide" aria-labelledby="slide-title">
      <header class="slide-heading"><h1 id="slide-title">Peer review incentives</h1></header>
      <div class="slide-columns incentive-columns">
        <section class="incentive-column" aria-labelledby="benefits-title">
          <h2 id="benefits-title">What participants gain</h2>
          <ul class="incentive-points">
            <li>
              <h3>As an author</h3>
              <p>Receive feedback from peers on your work.</p>
              ${authorFigure}
            </li>
            <li>
              <h3>As a reviewer</h3>
              <p>Gain experience reviewing and evaluating other people’s work.</p>
              ${reviewerFigure}
            </li>
          </ul>
        </section>
        <section class="incentive-column problem-column" aria-labelledby="problems-title">
          <h2 id="problems-title">Problems and incentives</h2>
          <ul class="incentive-points">
            <li class="participation-problem">
              <h3>Why might someone skip a review?</h3>
              <p>They can still receive feedback from others, even if they do not review anyone else’s work.</p>
              ${problemFigure}
            </li>
            <li class="reviewer-incentive">
              <h3>Give reviewers an incentive</h3>
              <p>Reward participation in reviewing—for example, with points for completing peer reviews.</p>
              ${rewardFigure}
            </li>
          </ul>
        </section>
      </div>
    </section>
  `,
};
})();
