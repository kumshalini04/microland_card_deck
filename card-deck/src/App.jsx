import { useEffect, useState } from 'react';
import { loadRecords, saveRecords } from './lib/storage';
import ChatSummary from './modules/ChatSummary';

export default function App() {
  const [records, setRecords] = useState(() => loadRecords());
  const [tab, setTab] = useState('chat');

  useEffect(() => {
    saveRecords(records);
  }, [records]);

  return (
    <main style={{ maxWidth: 920, margin: '24px auto', padding: '0 16px', fontFamily: 'sans-serif' }}>
      <h1>Card-Deck Workspace</h1>

      <nav style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button type="button" onClick={() => setTab('overview')}>Overview</button>
        <button type="button" onClick={() => setTab('data')}>Data</button>
        <button type="button" onClick={() => setTab('chat')}>AI Chat</button>
        <button type="button" onClick={() => setTab('rules')}>Rules</button>
      </nav>

      {tab === 'chat' && <ChatSummary records={records} />}
      {tab !== 'chat' && <p>Module placeholder ({tab}) — wire your teammate's component here.</p>}
    </main>
  );
}