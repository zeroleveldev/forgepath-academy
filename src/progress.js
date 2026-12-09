const key = 'forgepath.progress.v1';
const fresh = () => ({ completed: [], xp: 0, lastQuest: null });

const isValid = (value) => value
  && Array.isArray(value.completed)
  && value.completed.every((id) => typeof id === 'string')
  && Number.isInteger(value.xp)
  && value.xp >= 0
  && (value.lastQuest === null || typeof value.lastQuest === 'string');

export const loadProgress = (storage) => {
  try {
    const raw = storage.getItem(key);
    if (!raw) return fresh();
    const parsed = JSON.parse(raw);
    return isValid(parsed) ? parsed : fresh();
  } catch {
    return fresh();
  }
};

export const saveProgress = (storage, progress) => {
  if (!isValid(progress)) throw new TypeError('Cannot save invalid progress');
  storage.setItem(key, JSON.stringify(progress));
};
