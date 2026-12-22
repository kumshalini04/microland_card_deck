import { useEffect, useRef, useState } from 'react';
import { askLLM } from '../lib/llmClient';
import { loadChat, saveChat } from '../lib/storage';

export default function ChatSummary({ records = [] }) {
  const [messages, setMessages] = useState(() => loadChat());
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastProvider, setLastProvider] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    saveChat(messages);
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function buildSystemPrompt() {
    const sample = records.slice(0, 40);
    return [
      'You are a concise assistant inside a web app.',
      'Use the provided dataset JSON when answering questions about records.',
      `Dataset (${records.length} total, showing up to 40): ${JSON.stringify(sample)}`,
    ].join('\n');
  }

  async function sendTurn(nextMessages) {
    setError('');
    setLoading(true);
    try {
      const { text, provider } = await askLLM({
        systemPrompt: buildSystemPrompt(),
        messages: nextMessages,
      });
      setLastProvider(provider);
      setMessages([...nextMessages, { role: 'assistant', content: text }]);
    } catch (err) {
      setError(err.message || 'LLM request failed.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const nextMessages = [...messages, { role: 'user', content: text }];
    setMessages(nextMessages);
    setInput('');
    await sendTurn(nextMessages);
  }

  async function handleSummarize() {
    if (loading) return;
    const prompt =
      records.length > 0
        ? 'Summarize this dataset in 3 short bullet points and call out any anomalies.'
        : 'The dataset is currently empty. Give a 1-line status note.';
    const nextMessages = [...messages, { role: 'user', content: prompt }];
    setMessages(nextMessages);
    await sendTurn(nextMessages);
  }

  function handleClear() {
    setMessages([]);
    setError('');
    setLastProvider('');
    saveChat([]);
  }

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <div>
          <h2 style={{ margin: 0 }}>AI Chat & Summary</h2>
          <small style={{ color: '#555' }}>
            {lastProvider ? `Last response: ${lastProvider}` : 'Primary: Gemini · Fallback: Groq'}
          </small>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" onClick={handleSummarize} disabled={loading}>
            Summarize Dataset
          </button>
          <button type="button" onClick={handleClear} disabled={loading || messages.length === 0}>
            Clear
          </button>
        </div>
      </div>

      <div
        style={{
          border: '1px solid #d1d5db',
          borderRadius: 8,
          padding: 12,
          height: 340,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          background: '#fafafa',
        }}
      >
        {messages.length === 0 && (
          <p style={{ color: '#6b7280', margin: 0 }}>
            Ask a question about your records or click <strong>Summarize Dataset</strong>.
          </p>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '82%',
              padding: '8px 12px',
              borderRadius: 8,
              whiteSpace: 'pre-wrap',
              background: m.role === 'user' ? '#dbeafe' : '#ffffff',
              border: '1px solid #e5e7eb',
            }}
          >
            <strong>{m.role === 'user' ? 'You' : 'Assistant'}: </strong>
            {m.content}
          </div>
        ))}

        {loading && <div style={{ color: '#4b5563' }}>Thinking...</div>}
        <div ref={bottomRef} />
      </div>

      {error && (
        <div
          role="alert"
          style={{
            background: '#fef2f2',
            color: '#991b1b',
            border: '1px solid #fecaca',
            padding: 10,
            borderRadius: 6,
            fontSize: 14,
          }}
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about your records..."
          disabled={loading}
          style={{ flex: 1, padding: 10, borderRadius: 6, border: '1px solid #cbd5e1' }}
        />
        <button type="submit" disabled={loading || !input.trim()}>
          Send
        </button>
      </form>
    </section>
  );
}