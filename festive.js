// New Year party hat on the home page logo.
// To remove it, delete the <script src="festive.js"> line in index.html,
// plus images/party-hat.svg and the "Party hat" block in styles.css.
(() => {
  // The hat takes itself down after this date. Change it to keep it up
  // for longer or shorter.
  const FESTIVE_UNTIL = new Date('2027-01-07T00:00:00');
  if (new Date() >= FESTIVE_UNTIL) return;

  const wrap = document.querySelector('.hero-logo-wrap');
  if (!wrap) return;

  // Laid over the logo so the original logo file stays untouched
  const hat = document.createElement('img');
  hat.src = 'images/party-hat.svg';
  hat.alt = ''; // decoration only, so screen readers skip it
  hat.className = 'hero-party-hat';
  wrap.append(hat);
})();
