import {
  campaigns,
  orderedQuestIds,
  completeQuest,
  calculateLevel,
  defaultProgress,
  findQuest,
  nextQuest,
} from './course.js';
import { loadProgress, saveProgress } from './progress.js';

const $ = (selector) => document.querySelector(selector);
const storage = window.localStorage;
let progress = loadProgress(storage);
let activeQuestId = nextQuest(progress) ?? orderedQuestIds.at(-1);

const rankFor = (level) => ['Trailhand', 'Scout', 'Builder', 'Pathfinder', 'Keeper', 'Systems Smith', 'Wayfinder', 'Forge Master'][level - 1];
const isUnlocked = (id) => orderedQuestIds.indexOf(id) <= progress.completed.length;

function persist() {
  saveProgress(storage, progress);
  $('#save-status').textContent = 'Saved on this device';
}

function updateStatus() {
  const level = calculateLevel(progress.xp);
  const completedCount = progress.completed.length;
  const upcoming = nextQuest(progress);
  $('#rank').textContent = rankFor(level);
  $('#level-detail').textContent = `Level ${level}`;
  $('#xp').textContent = `${progress.xp.toLocaleString()} XP`;
  $('#xp-detail').textContent = `${progress.xp.toLocaleString()} / 2,000 collected`;
  $('#marks').textContent = `${completedCount} / ${orderedQuestIds.length}`;
  $('#marks-detail').textContent = upcoming ? `Next: ${findQuest(upcoming).title}` : 'Every route complete';
}

function renderQuest() {
  const quest = findQuest(activeQuestId);
  if (!quest) return;
  const completed = progress.completed.includes(quest.id);
  $('#realm-label').textContent = `${quest.campaign.icon} ${quest.campaign.name} · quest ${orderedQuestIds.indexOf(quest.id) + 1} of ${orderedQuestIds.length}`;
  $('#lesson-title').textContent = quest.title;
  $('#mission').textContent = quest.mission;
  $('#code').textContent = quest.code;
  $('#question').textContent = quest.quiz.prompt;
  $('#options').replaceChildren(...quest.quiz.options.map((option, index) => {
    const label = document.createElement('label');
    label.className = 'option';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'answer';
    input.value = String(index);
    input.disabled = completed;
    const text = document.createElement('span');
    text.textContent = option;
    label.append(input, text);
    return label;
  }));
  const milestonePanel = $('#milestone');
  const button = $('#quiz button[type="submit"]');
  if (quest.milestone) {
    milestonePanel.hidden = false;
    $('#milestone-title').textContent = `Build: ${quest.title}`;
    $('#milestone-deliverable').textContent = quest.milestone.deliverable;
    $('#milestone-rubric').replaceChildren(...quest.milestone.evidence.map(({ label }) => {
      const item = document.createElement('li');
      item.textContent = label;
      return item;
    }));
    $('#project-source').value = '';
    $('#project-source').disabled = completed;
    button.textContent = completed ? 'Milestone claimed' : 'Grade milestone (+40 XP)';
  } else {
    milestonePanel.hidden = true;
    button.textContent = completed ? 'Quest mark claimed' : 'Claim quest mark';
  }
  button.disabled = completed;
  $('#feedback').textContent = completed ? 'Complete. Revisit the example anytime, then continue when you are ready.' : '';
}

function renderCampaigns() {
  const fragment = document.createDocumentFragment();
  campaigns.forEach((campaign) => {
    const card = document.createElement('article');
    card.className = 'campaign-card';
    card.style.setProperty('--realm', campaign.color);
    const title = document.createElement('h3');
    title.textContent = `${campaign.icon} ${campaign.name}`;
    const summary = document.createElement('p');
    summary.textContent = campaign.summary;
    const list = document.createElement('ol');
    campaign.quests.forEach((quest) => {
      const item = document.createElement('li');
      const button = document.createElement('button');
      const complete = progress.completed.includes(quest.id);
      const unlocked = isUnlocked(quest.id);
      button.type = 'button';
      button.className = `map-quest ${complete ? 'complete' : ''} ${quest.id === activeQuestId ? 'selected' : ''}`;
      button.disabled = !unlocked;
      button.setAttribute('aria-label', `${quest.title}: ${complete ? 'complete' : unlocked ? 'ready' : 'locked'}`);
      button.innerHTML = `<span class="map-mark" aria-hidden="true">${complete ? '✓' : unlocked ? '•' : '·'}</span><span>${quest.title}</span>`;
      button.addEventListener('click', () => {
        activeQuestId = quest.id;
        render();
        $('#lesson').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      item.append(button);
      list.append(item);
    });
    card.append(title, summary, list);
    fragment.append(card);
  });
  $('#campaigns').replaceChildren(fragment);
}

function render() {
  updateStatus();
  renderQuest();
  renderCampaigns();
}

$('#quiz').addEventListener('submit', (event) => {
  event.preventDefault();
  const quest = findQuest(activeQuestId);
  const answer = new FormData(event.currentTarget).get('answer');
  const feedback = $('#feedback');
  if (answer === null) {
    feedback.textContent = 'Choose an answer before claiming this mark.';
    feedback.className = 'feedback warn';
    return;
  }
  if (Number(answer) !== quest.quiz.answer) {
    feedback.textContent = 'Not yet. Re-read the mission and the local example, then try again.';
    feedback.className = 'feedback warn';
    return;
  }
  if (quest.milestone) {
    const source = $('#project-source').value;
    const missing = quest.milestone.evidence.filter(({ pattern }) => !pattern.test(source));
    const rubricItems = [...$('#milestone-rubric').children];
    rubricItems.forEach((item, index) => item.classList.toggle('met', !missing.includes(quest.milestone.evidence[index])));
    if (missing.length) {
      feedback.textContent = `Evidence gate found ${quest.milestone.evidence.length - missing.length} of ${quest.milestone.evidence.length} required concepts. Add the missing pieces, run the project locally, then grade it again.`;
      feedback.className = 'feedback warn';
      return;
    }
  }
  progress = completeQuest(progress, quest.id);
  persist();
  feedback.textContent = 'Quest complete. The next route is ready.';
  feedback.className = 'feedback success';
  const upcoming = nextQuest(progress);
  if (upcoming) activeQuestId = upcoming;
  window.setTimeout(render, 550);
});

$('#copy-code').addEventListener('click', async () => {
  const quest = findQuest(activeQuestId);
  const button = $('#copy-code');
  try {
    await navigator.clipboard.writeText(quest.code);
    button.textContent = 'Copied';
  } catch {
    button.textContent = 'Copy unavailable';
  }
  window.setTimeout(() => { button.textContent = 'Copy example'; }, 1500);
});

$('#reset-progress').addEventListener('click', () => {
  if (!window.confirm('Reset every quest mark stored in this browser? This cannot be undone.')) return;
  progress = defaultProgress();
  activeQuestId = nextQuest(progress);
  persist();
  render();
});

render();
