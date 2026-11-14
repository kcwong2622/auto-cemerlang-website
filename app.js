const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('.primary-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  primaryNav?.classList.toggle('is-open', !isOpen);
});

primaryNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false');
    primaryNav.classList.remove('is-open');
  });
});

const tabs = [...document.querySelectorAll('.journey-tab')];
const newView = document.querySelector('#new-view');
const usedView = document.querySelector('#used-view');
const searchInput = document.querySelector('#brand-search');
const emptySearch = document.querySelector('#empty-search');

function selectJourney(view) {
  const showNew = view === 'new';
  newView.hidden = !showNew;
  usedView.hidden = showNew;
  searchInput.closest('.search-field').hidden = !showNew;
  tabs.forEach((tab) => {
    const selected = tab.dataset.view === view;
    tab.classList.toggle('is-active', selected);
    tab.setAttribute('aria-pressed', String(selected));
  });
}

tabs.forEach((tab) => tab.addEventListener('click', () => selectJourney(tab.dataset.view)));

searchInput?.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  const cards = [...document.querySelectorAll('.brand-tile')];
  let visibleCount = 0;
  cards.forEach((card) => {
    const matches = `${card.dataset.brand} ${card.textContent}`.toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });
  emptySearch.hidden = visibleCount > 0;
});

document.querySelectorAll('.journey[data-interest]').forEach((journey) => {
  journey.addEventListener('click', () => {
    const interest = document.querySelector('#interest');
    const desired = journey.dataset.interest;
    const option = [...interest.options].find((item) => item.value === desired || item.text === desired);
    if (option) interest.value = option.value;
  });
});

const enquiryForm = document.querySelector('#enquiry-form');
const messageDraft = document.querySelector('#message-draft');
const draftText = document.querySelector('#draft-text');
const copyStatus = document.querySelector('#copy-status');

enquiryForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const interest = document.querySelector('#interest').value;
  const brand = document.querySelector('#brand-select').value;
  const note = document.querySelector('#enquiry-note').value.trim();
  const lines = [
    'Hello AUTO CEMERLANG,',
    '',
    `I would like to enquire about: ${interest}.`,
    brand ? `Brand: ${brand}.` : '',
    note ? `My question: ${note}` : 'Please share current availability and relevant details.',
    '',
    'Please let me know the best way to continue this conversation.'
  ].filter(Boolean);
  draftText.value = lines.join('\n');
  messageDraft.hidden = false;
  copyStatus.textContent = 'This draft stays in your browser. It has not been sent or saved.';
});

document.querySelector('#copy-draft')?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(draftText.value);
    copyStatus.textContent = 'Copied. The message has not been sent.';
  } catch {
    draftText.focus();
    draftText.select();
    copyStatus.textContent = 'Select and copy the highlighted message. It has not been sent.';
  }
});
