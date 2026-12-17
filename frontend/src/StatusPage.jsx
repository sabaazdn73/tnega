// StatusPage.jsx
//
// /status: how fresh the cost measurements are, read now from the API's own
// GET /api/te/status (backend/core/te/cost_status.py). One row per chain with
// the time and block of its last cost run and its error if it had one, the
// counts the summary serves, and which build is answering. A snapshot taken on
// every visit, never an uptime history.
import React, { useEffect, useState, useCallback } from 'react';
import StandaloneBar from './shell/StandaloneBar';
import { CheckCircle2, XCircle, RefreshCw, Loader2, AlertTriangle } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

function useStatus() {
  const [state, setState] = useState({ loading: true, error: null, data: null });

  const load = useCallback(() => {
    setState((s) => ({ ...s, loading: true }));
    fetch(`${API_BASE_URL}/api/te/status`)
      .then(async (res) => {
        const body = await res.json().catch(() => null);
        if (!res.ok && !body) throw new Error(`The API answered ${res.status}`);
        return { status: res.status, body };
      })
      .then(({ status, body }) => setState({ loading: false, error: null, data: { ...body, http: status } }))
      .catch((err) => setState({ loading: false, error: err.message, data: null }));
  }, []);

  useEffect(() => { load(); }, [load]);
  return { ...state, reload: load };
}

/** "3 min ago" from an ISO time or epoch seconds. */
function ago(t) {
  const ms = typeof t === 'number' ? t * 1000 : Date.parse(t || '');
  if (!Number.isFinite(ms)) return null;
  const s = Math.max(0, Math.round((Date.now() - ms) / 1000));
  if (s < 90) return `${s} s ago`;
  if (s < 5400) return `${Math.round(s / 60)} min ago`;
  if (s < 172800) return `${Math.round(s / 3600)} h ago`;
  return `${Math.round(s / 86400)} days ago`;
}

function Row({ ok, warn, title, children }) {
  const Icon = ok ? CheckCircle2 : warn ? AlertTriangle : XCircle;
  const tone = ok ? 'text-pos' : warn ? 'text-warn' : 'text-neg';
  return (
    <li className="flex items-start gap-3 py-3 border-b border-line last:border-0">
      <Icon size={18} className={`${tone} shrink-0 mt-0.5`} aria-hidden="true" />
      <div className="min-w-0">
        <div className="text-[14px] font-semibold text-fg">{title}</div>
        <div className="text-[13px] text-muted">{children}</div>
      </div>
    </li>
  );
}

export default function StatusPage({ onBack }) {
  const { loading, error, data, reload } = useStatus();
  const chains = data?.chains || [];
  const counts = data?.counts || null;

  return (
    <div className="min-h-screen bg-page text-fg">
      <div className="max-w-[960px] mx-auto px-6 py-10">
        <StandaloneBar onBack={onBack} />

        <h1 className="text-2xl font-bold mb-1">Status</h1>
        <p className="text-sm text-muted mb-8">
          How fresh the cost measurements are, chain by chain, read from the API now. Not an uptime
          history: a snapshot of this moment.
        </p>

        <div className="flex items-center gap-3 mb-6">
          <button
            type="button"
            onClick={reload}
            disabled={loading}
            className="h-9 px-3 rounded-md border border-line-strong text-[13px] font-semibold text-fg hover:bg-inset inline-flex items-center gap-1.5 disabled:opacity-50"
          >
            {loading ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : <RefreshCw size={14} aria-hidden="true" />}
            Check again
          </button>
          {data?.checked_at && <span className="text-[12px] text-muted">Checked {ago(data.checked_at)}</span>}
        </div>

        {error && (
          <p className="card p-4 text-[14px] text-fg" role="status">
            The API did not answer ({error}). The site&apos;s lists and costs cannot load until it does.
          </p>
        )}

        {data && (
          <>
            <section className="card p-4 mb-6" aria-label="The cost store">
              <h2 className="text-[15px] font-semibold mb-2">The cost store</h2>
              <ul>
                <Row ok={!data.store_error && data.list?.exists} title="Stored costs">
                  {data.store_error
                    ? `The store could not be read (${data.store_error}).`
                    : data.list?.exists
                      ? `${data.list.rows} rows in the list, written ${ago(data.list.written_at) || 'at an unknown time'}.`
                      : 'No cost list has been written yet.'}
                </Row>
                {counts && (
                  <Row ok title="What the summary counts">
                    {`${counts.versions_with_cost ?? 0} versions with a measured cost, of ${counts.versions_read ?? 0} read; computed ${ago(counts.computed_at) || 'at an unknown time'}.`}
                  </Row>
                )}
              </ul>
            </section>

            {chains.length > 0 && (
              <section className="card p-4 mb-6" aria-label="Chains">
                <h2 className="text-[15px] font-semibold mb-2">Last cost run on each chain</h2>
                <ul>
                  {chains.map((c) => (
                    <Row key={c.chain_id} ok={c.has_run && !c.error} warn={c.has_run && Boolean(c.error)} title={c.chain}>
                      {!c.has_run
                        ? 'No run recorded.'
                        : `${ago(c.started) || 'Time unknown'}${c.block ? `, block ${Number(c.block).toLocaleString('en-US')}` : ''}${Number.isFinite(c.seconds) ? `, ${Math.round(c.seconds)} s` : ''}${c.error ? `. Error: ${c.error}` : ''}`}
                    </Row>
                  ))}
                </ul>
              </section>
            )}

            <p className="text-[12px] text-muted">
              Build answering: {data.web_commit || 'not reported'}.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
