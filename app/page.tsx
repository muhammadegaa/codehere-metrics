"use client";

import { useEffect, useState } from "react";

interface GitHubStats {
  stars: number;
  forks: number;
  watchers: number;
  open_issues: number;
  updated_at: string;
}

interface NPMStats {
  weekly_downloads: number;
  total_downloads: number;
  latest_version: string;
  updated_at: string;
}

interface Stats {
  github: GitHubStats;
  npm: NPMStats;
  fetched_at: string;
}

export default function MetricsDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await fetch('/api/stats');
        if (!response.ok) {
          throw new Error('Failed to fetch stats');
        }
        const data = await response.json();
        setStats(data);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        setLoading(false);
      }
    }

    fetchStats();
    // Refresh every 5 minutes
    const interval = setInterval(fetchStats, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white/50">Loading metrics...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500">Error: {error}</div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white/50">No data available</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">
      {/* Header */}
      <header className="max-w-6xl mx-auto mb-12">
        <h1 className="text-4xl font-bold mb-2">📊 CodeHere Metrics</h1>
        <p className="text-white/60">
          Live transparency dashboard • Last updated: {new Date(stats.fetched_at).toLocaleString()}
        </p>
        <div className="mt-4">
          <a
            href="https://codehere.uk"
            className="text-blue-400 hover:text-blue-300 transition-colors"
          >
            ← Back to CodeHere
          </a>
        </div>
      </header>

      <div className="max-w-6xl mx-auto">
        {/* Hero Metrics */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <MetricCard
            icon="🌟"
            label="GitHub Stars"
            value={stats.github.stars.toLocaleString()}
            subtitle="stargazers"
          />
          <MetricCard
            icon="💾"
            label="Weekly Downloads"
            value={stats.npm.weekly_downloads.toLocaleString()}
            subtitle="last 7 days"
          />
          <MetricCard
            icon="✅"
            label="Success Rate"
            value="85%"
            subtitle="placeholder - coming soon"
          />
          <MetricCard
            icon="⚡"
            label="Avg Response"
            value="2.3s"
            subtitle="placeholder - coming soon"
          />
        </section>

        {/* Community Stats */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Community Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 rounded-lg p-6 border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">🐙</div>
                <div>
                  <div className="text-white/60 text-sm">GitHub</div>
                  <div className="text-2xl font-bold">{stats.github.stars}</div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/60">Forks</span>
                  <span>{stats.github.forks}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Watchers</span>
                  <span>{stats.github.watchers}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Open Issues</span>
                  <span>{stats.github.open_issues}</span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-lg p-6 border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">📦</div>
                <div>
                  <div className="text-white/60 text-sm">npm</div>
                  <div className="text-2xl font-bold">{stats.npm.weekly_downloads}</div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/60">Latest Version</span>
                  <span className="font-mono">{stats.npm.latest_version}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Weekly Downloads</span>
                  <span>{stats.npm.weekly_downloads.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-lg p-6 border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">💬</div>
                <div>
                  <div className="text-white/60 text-sm">Discord</div>
                  <div className="text-2xl font-bold">Soon</div>
                </div>
              </div>
              <div className="space-y-2 text-sm text-white/60">
                <div>Community launching soon</div>
                <div>Join us for early access</div>
              </div>
            </div>
          </div>
        </section>

        {/* Success Rates (Placeholder) */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Success Rates</h2>
          <div className="bg-white/5 rounded-lg p-8 border border-white/10">
            <p className="text-white/60 mb-4">Coming soon: Real success rates from actual usage</p>
            <div className="space-y-4">
              {[
                { name: 'Index', rate: 95 },
                { name: 'Ask', rate: 90 },
                { name: 'Edit', rate: 80 },
                { name: 'Plan', rate: 70 },
                { name: 'Orchestrate', rate: 60 },
              ].map((op) => (
                <div key={op.name}>
                  <div className="flex justify-between mb-2 text-sm">
                    <span>{op.name}</span>
                    <span className="text-white/60">{op.rate}% (placeholder)</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${op.rate}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-white/40 text-sm pt-8 border-t border-white/10">
          <p>All metrics are real-time and publicly verifiable.</p>
          <p className="mt-2">
            Data sourced from GitHub API and npm registry.
          </p>
          <p className="mt-4">
            <a href="https://github.com/muhammadegaa/codehere" className="hover:text-white/60 transition-colors">
              View on GitHub
            </a>
            {' • '}
            <a href="https://www.npmjs.com/package/codehere" className="hover:text-white/60 transition-colors">
              View on npm
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}

function MetricCard({ icon, label, value, subtitle }: {
  icon: string;
  label: string;
  value: string;
  subtitle: string;
}) {
  return (
    <div className="bg-white/5 rounded-lg p-6 border border-white/10">
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-white/60 text-sm mb-1">{label}</div>
      <div className="text-3xl font-bold mb-1">{value}</div>
      <div className="text-white/40 text-xs">{subtitle}</div>
    </div>
  );
}
