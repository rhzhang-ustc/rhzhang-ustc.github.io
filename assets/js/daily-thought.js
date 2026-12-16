---
layout: null
sitemap: false
---
// Jekyll bundles the folder once. The calendar runs in the browser so the
// published site doesn't need a daily rebuild.
const files = {{ site.data.thoughts | jsonify }} || {};
const thoughts = Object.keys(files).sort()
  .map(key => files[key])
  .filter(entry => entry && (entry.en || entry.zh));

const widget = document.querySelector('.daily-thought');
const note = widget.querySelector('.daily-thought__note');
const time = note.querySelector('time');
const text = note.querySelector('.daily-thought__text');
const imageButton = note.querySelector('.daily-thought__image');
const thumbnail = imageButton.querySelector('img');
const viewer = note.querySelector('.daily-thought__viewer');
const fullImage = viewer.querySelector('img');
const imageFolder = {{ '/images/thoughts/' | relative_url | jsonify }};
const byline = note.querySelector('.daily-thought__byline');
const authorLink = byline.querySelector('a');
const locale = document.documentElement.lang;
const language = locale.split('-')[0];
const timeZone = 'America/Chicago';
const calendar = new Intl.DateTimeFormat('en-US', { timeZone });
const label = new Intl.DateTimeFormat(locale, { timeZone, month: 'short', day: 'numeric' });
let refresh;

imageButton.addEventListener('click', () => {
  fullImage.src = thumbnail.src;
  fullImage.alt = text.textContent;
  viewer.showModal();
});
viewer.addEventListener('click', () => viewer.close());
thumbnail.addEventListener('error', () => { imageButton.hidden = true; });

function showToday() {
  const now = new Date();
  const parts = Object.fromEntries(calendar.formatToParts(now).map(part => [part.type, part.value]));
  // Count calendar days, unaffected by the switch to or from daylight saving.
  const date = Date.UTC(parts.year, parts.month - 1, parts.day);
  const thought = thoughts[(date / 86400000) % thoughts.length];
  time.dateTime = new Date(date).toISOString().slice(0, 10);
  time.textContent = label.format(now);
  text.lang = thought[language] ? locale : (thought.en ? 'en' : 'zh-Hans');
  const message = thought[language] || thought.en || thought.zh;
  if (/^https?:\/\//i.test(thought.url)) {
    const link = document.createElement('a');
    link.href = thought.url;
    link.textContent = message;
    text.replaceChildren(link);
  } else {
    text.textContent = message;
  }

  const author = thought.author || {};
  authorLink.textContent = author[language] || author.en || author.zh || '';
  byline.hidden = !authorLink.textContent;
  if (/^https?:\/\//i.test(author.url)) {
    authorLink.href = author.url;
  } else {
    authorLink.removeAttribute('href');
  }
  imageButton.hidden = !thought.image;
  if (thought.image) {
    thumbnail.src = imageFolder + encodeURIComponent(thought.image);
  } else {
    thumbnail.removeAttribute('src');
  }

  // Chicago midnight always falls on a UTC hour boundary.
  refresh = setTimeout(showToday, 3600000 - now.getTime() % 3600000);
}

if (thoughts.length && 'showPopover' in note) {
  note.addEventListener('beforetoggle', event => {
    clearTimeout(refresh);
    if (event.newState === 'open') showToday();
  });
  widget.hidden = false;
}
