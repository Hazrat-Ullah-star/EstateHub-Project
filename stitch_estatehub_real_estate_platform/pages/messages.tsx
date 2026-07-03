import Link from 'next/link';
import { useState } from 'react';
import { properties } from '../data/properties';

export default function Messages() {
  const [selectedAgent, setSelectedAgent] = useState(0);
  const [message, setMessage] = useState('');

  const agents = [
    { id: 1, name: 'Sarah Johnson', avatar: '👩‍💼', lastMessage: 'I can schedule a tour...' },
    { id: 2, name: 'Mike Chen', avatar: '👨‍💼', lastMessage: 'The property is move-in ready...' },
    { id: 3, name: 'Emma Wilson', avatar: '👩‍💼', lastMessage: 'Let me know your availability...' },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Messages</p>
          <h1 className="text-3xl font-bold">Chat with agents</h1>
        </div>

        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          {/* Agent List */}
          <aside className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm h-fit">
            <input type="search" placeholder="Search agents..." className="w-full rounded-lg border border-slate-200 px-4 py-2 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <div className="space-y-2">
              {agents.map((agent, i) => (
                <button
                  key={agent.id}
                  onClick={() => setSelectedAgent(i)}
                  className={`w-full rounded-lg p-3 text-left transition ${
                    selectedAgent === i ? 'bg-blue-50 border border-blue-200' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{agent.avatar}</span>
                    <div>
                      <p className="text-sm font-semibold">{agent.name}</p>
                      <p className="text-xs text-slate-500 truncate">{agent.lastMessage}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </aside>

          {/* Chat Area */}
          <section className="rounded-[2rem] border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col">
            <div className="border-b border-slate-200 p-6">
              <h2 className="text-lg font-semibold">{agents[selectedAgent].name}</h2>
              <p className="text-sm text-slate-500">Online now</p>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="flex gap-3">
                <span className="text-2xl">{agents[selectedAgent].avatar}</span>
                <div className="rounded-2xl bg-slate-100 px-4 py-3 max-w-xs">
                  <p className="text-sm text-slate-900">Hi! I'm interested in the luxury villa. Can we schedule a tour?</p>
                </div>
              </div>

              <div className="flex justify-end">
                <div className="rounded-2xl bg-blue-600 px-4 py-3 max-w-xs">
                  <p className="text-sm text-white">Absolutely! What day works best for you?</p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="text-2xl">{agents[selectedAgent].avatar}</span>
                <div className="rounded-2xl bg-slate-100 px-4 py-3 max-w-xs">
                  <p className="text-sm text-slate-900">How about this Saturday at 2 PM?</p>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 p-6">
              <form onSubmit={(e) => { e.preventDefault(); setMessage(''); }} className="flex gap-3">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">Send</button>
              </form>
            </div>
          </section>
        </div>

        <div className="mt-8">
          <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">← Back to home</Link>
        </div>
      </div>
    </main>
  );
}
