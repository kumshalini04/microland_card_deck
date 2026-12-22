const RECORDS_KEY = 'microland_records_v1';
const CHAT_KEY = 'microland_chat_v1';

export function loadRecords() {
  try {
    return JSON.parse(localStorage.getItem(RECORDS_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveRecords(rows) {
  localStorage.setItem(RECORDS_KEY, JSON.stringify(rows));
}

export function loadChat() {
  try {
    return JSON.parse(localStorage.getItem(CHAT_KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveChat(msgs) {
  localStorage.setItem(CHAT_KEY, JSON.stringify(msgs));
}