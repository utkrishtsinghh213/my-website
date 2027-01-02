// Homework 3: progressively enhance the profile and About page with vanilla JS.
const quiz = document.getElementById('partner-quiz');
if (quiz) {
  const input = document.getElementById('guess');
  const feedback = document.getElementById('quiz-feedback');
  const label = quiz.querySelector('label');
  const check = quiz.querySelector('button[type="submit"]') || quiz.querySelector('button');
  const questions = [
    { prompt: label.textContent, answer: /\bhackathons?\b/i, hint: 'Aima built something new every week.', detail: 'Weekly hackathons helped Aima build real projects.' },
    { prompt: 'Which country did Aima grow up in?', answer: /^(the )?(u\.?a\.?e\.?|united arab emirates)$/i, hint: 'Its initials are UAE.', detail: 'She grew up in the United Arab Emirates.' },
    { prompt: 'Which health-monitoring device does Aima want to make more affordable?', answer: /\b(glucose monitors?|glucometers?|blood sugar monitors?)\b/i, hint: 'It measures blood sugar.', detail: 'She hopes to make glucose monitors more affordable.' }
  ];
  const progress = document.createElement('p');
  progress.className = 'quiz-progress';
  progress.setAttribute('aria-live', 'polite');
  quiz.prepend(progress);
  const actions = document.createElement('div');
  actions.className = 'quiz-actions';
  const next = document.createElement('button');
  next.type = 'button';
  next.textContent = 'Next question';
  next.hidden = true;
  const restart = document.createElement('button');
  restart.type = 'button';
  restart.textContent = 'Restart quiz';
  actions.append(next, restart);
  quiz.append(actions);
  let position = 0;
  let solved = 0;

  function showQuestion(focus = false) {
    label.textContent = questions[position].prompt;
    input.value = '';
    input.disabled = false;
    check.disabled = false;
    feedback.textContent = '';
    feedback.className = '';
    next.hidden = true;
    progress.textContent = 'Question ' + (position + 1) + ' of ' + questions.length + ' · ' + solved + ' solved';
    if (focus) input.focus();
  }
  quiz.addEventListener('submit', function (event) {
    event.preventDefault();
    if (check.disabled) return;
    const question = questions[position];
    if (!question.answer.test(input.value.trim())) {
      feedback.textContent = 'Try again! Hint: ' + question.hint;
      feedback.className = 'quiz-try-again';
      input.focus();
      return;
    }
    solved++;
    feedback.className = 'quiz-correct';
    feedback.textContent = 'Correct! ' + question.detail;
    progress.textContent = 'Question ' + (position + 1) + ' of ' + questions.length + ' · ' + solved + ' solved';
    input.disabled = true;
    check.disabled = true;
    if (solved === questions.length) {
      feedback.textContent += ' Quiz complete — 3 out of 3 solved!';
      restart.focus();
    } else {
      next.hidden = false;
      next.focus();
    }
  });
  next.addEventListener('click', function () {
    if (position + 1 < questions.length) {
      position++;
      showQuestion(true);
    }
  });
  restart.addEventListener('click', function () {
    position = 0;
    solved = 0;
    showQuestion(true);
  });
  showQuestion();

  // Quick navigation to the additional Homework 3 sections.
  const navigation = document.querySelector('nav[aria-label="Page navigation"]');
  if (navigation) {
    const destinations = [['Quiz', '#quiz-title'], ['Headlines', '#daily-title'], ['Chart', '#chart-title'], ['About', 'about.html']];
    for (const [name, href] of destinations) {
      if (href.startsWith('#') && !document.getElementById(href.slice(1))) continue;
      const anchor = document.createElement('a');
      anchor.href = href;
      anchor.textContent = name;
      navigation.append(anchor);
    }
  }
}

// Load headlines only, never full article content; keep links to the original stories.
const list = document.getElementById('headlines');
const status = document.getElementById('headline-status');
const refresh = document.getElementById('refresh-headlines');
const dailyAPI = 'https://stanforddaily.com/wp-json/wp/v2/posts?per_page=5&_fields=title,link';
async function loadHeadlines() {
  if (!list || !status || !refresh || refresh.disabled) return;
  refresh.disabled = true;
  list.setAttribute('aria-busy', 'true');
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
      if (!post.title?.rendered || !post.link) continue;
      const title = new DOMParser().parseFromString(post.title.rendered, 'text/html').body.textContent.trim();
      let url;
      try { url = new URL(post.link); } catch { continue; }
      if (!title || url.protocol !== 'https:' || !['stanforddaily.com', 'www.stanforddaily.com'].includes(url.hostname)) continue;
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = url.href;
      link.textContent = title;
      li.append(link);
      items.push(li);
    }
    if (!items.length) throw new Error('No headlines available');
    list.replaceChildren(...items);
    status.textContent = 'Showing ' + items.length + ' latest headlines from The Daily. Refreshed ' + new Date().toLocaleTimeString([], {hour: 'numeric', minute: '2-digit'}) + ' (local time).';
  } catch (error) {
    status.textContent = list.children.length ? 'Could not refresh. Showing the previously loaded headlines.' : 'Live headlines are temporarily unavailable. Please try again or visit The Daily directly.';
  } finally {
    clearTimeout(timer);
    list.removeAttribute('aria-busy');
    refresh.disabled = false;
  }
}
if (refresh) {
  refresh.addEventListener('click', loadHeadlines);
  loadHeadlines();
}

// About-page disclosure is keyboard-friendly and announces its expanded state.
const learningButton = document.getElementById('toggle-learning');
const learning = document.getElementById('learning-details');
if (learningButton && learning) {
  learningButton.addEventListener('click', function () {
    learning.hidden = !learning.hidden;
    learningButton.setAttribute('aria-expanded', String(!learning.hidden));
    learningButton.textContent = learning.hidden ? 'Show what I am learning' : 'Hide learning details';
  });
}
