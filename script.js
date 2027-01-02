// HW3: interactive quiz and live headlines. Vanilla JavaScript only.
const quiz = document.getElementById('partner-quiz');
if (quiz) {
  const feedback = document.getElementById('quiz-feedback');
  quiz.addEventListener('submit', function (event) {
    event.preventDefault();
    const answer = document.getElementById('guess').value.trim().toLowerCase();
    const correct = /\bhackathons?\b/.test(answer);
    feedback.textContent = correct
      ? 'Correct! Weekly hackathons helped Aima build real projects.'
      : 'Try again! Hint: Aima built something new every week.';
    feedback.className = correct ? 'quiz-correct' : 'quiz-try-again';
  });
}

// The Daily provides recent stories through its public WordPress API.
const list = document.getElementById('headlines');
const status = document.getElementById('headline-status');
const refresh = document.getElementById('refresh-headlines');
const dailyAPI = 'https://stanforddaily.com/wp-json/wp/v2/posts?per_page=5&_fields=title,link';

async function loadHeadlines() {
  if (!list || !status || !refresh) return;
  refresh.disabled = true;
  status.textContent = 'Loading the five newest headlines…';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(dailyAPI, { signal: controller.signal });
    if (!response.ok) throw new Error('Headlines unavailable');
    const posts = await response.json();
    if (!Array.isArray(posts)) throw new Error('Unexpected response');
    const items = [];
    for (const post of posts.slice(0, 5)) {
      // Parse HTML entities, then add the headline as plain text, never raw HTML.
      const title = new DOMParser().parseFromString(post.title.rendered, 'text/html').body.textContent;
      const url = new URL(post.link);
      if (url.protocol !== 'https:') continue;
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = url.href;
      link.textContent = title;
      li.appendChild(link);
      items.push(li);
    }
    if (!items.length) throw new Error('No headlines available');
    list.replaceChildren(...items);
    status.textContent = 'Showing ' + items.length + ' latest headlines from The Daily.';
  } catch (error) {
    status.textContent = list.children.length
      ? 'Could not refresh. Showing the previously loaded headlines.'
      : 'Live headlines are temporarily unavailable. Please try again or visit The Daily directly.';
  } finally {
    clearTimeout(timer);
    refresh.disabled = false;
  }
}
if (refresh) {
  refresh.addEventListener('click', loadHeadlines);
  loadHeadlines();
}

// The personal-site draft has its own optional interaction.
const learningButton = document.getElementById('toggle-learning');
const learning = document.getElementById('learning-details');
if (learningButton && learning) {
  learningButton.addEventListener('click', function () {
    learning.hidden = !learning.hidden;
    learningButton.setAttribute('aria-expanded', String(!learning.hidden));
    learningButton.textContent = learning.hidden ? 'Show what I am learning' : 'Hide learning details';
  });
}
