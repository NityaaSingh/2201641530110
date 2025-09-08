import dayjs from 'dayjs';
import { v4 as uuid } from 'uuid';

const KEY = '__urls__';

function load() {
  return JSON.parse(localStorage.getItem(KEY) || '[]');
}
function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

const urlService = {
  shorten(original, validity, custom) {
    const all = load();
    if (custom && all.find((u) => u.shortcode === custom)) {
      throw new Error('Custom shortcode already exists');
    }
    const code = custom || uuid().slice(0, 6);
    const createdAt = dayjs().toISOString();
    const expiresAt = dayjs()
      .add(validity ? parseInt(validity) : 30, 'minute')
      .toISOString();
    const entry = { original, shortcode: code, createdAt, expiresAt, clicks: [] };
    all.push(entry);
    save(all);
    return entry;
  },
  getAll() {
    return load();
  },
  click(code) {
    const all = load();
    const idx = all.findIndex((u) => u.shortcode === code);
    if (idx < 0) return null;

    const now = dayjs();
    if (now.isAfter(dayjs(all[idx].expiresAt))) {
      throw new Error('Link expired');
    }

    all[idx].clicks.push({
      ts: now.toISOString(),
      ref: document.referrer || 'direct',
      geo: 'unknown',
    });
    save(all);
    return all[idx].original;
  },
};

export default urlService;
