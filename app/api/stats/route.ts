import { NextResponse } from 'next/server';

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

async function fetchGitHubStats(repo: string): Promise<GitHubStats> {
  const url = `https://api.github.com/repos/${repo}`;

  try {
    const response = await fetch(url, {
      next: { revalidate: 300 }, // Cache for 5 minutes
    });

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.statusText}`);
    }

    const data = await response.json();

    return {
      stars: data.stargazers_count || 0,
      forks: data.forks_count || 0,
      watchers: data.subscribers_count || 0,
      open_issues: data.open_issues_count || 0,
      updated_at: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Failed to fetch GitHub stats:', error);
    return {
      stars: 0,
      forks: 0,
      watchers: 0,
      open_issues: 0,
      updated_at: new Date().toISOString(),
    };
  }
}

async function fetchNPMStats(packageName: string): Promise<NPMStats> {
  try {
    // Fetch weekly downloads
    const downloadsUrl = `https://api.npmjs.org/downloads/point/last-week/${packageName}`;
    const downloadsResponse = await fetch(downloadsUrl, {
      next: { revalidate: 300 }, // Cache for 5 minutes
    });
    const downloadsData = await downloadsResponse.json();

    // Fetch package info
    const packageUrl = `https://registry.npmjs.org/${packageName}`;
    const packageResponse = await fetch(packageUrl, {
      next: { revalidate: 300 }, // Cache for 5 minutes
    });
    const packageData = await packageResponse.json();

    return {
      weekly_downloads: downloadsData.downloads || 0,
      total_downloads: 0, // NPM doesn't provide total, only ranges
      latest_version: packageData['dist-tags']?.latest || '0.0.0',
      updated_at: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Failed to fetch NPM stats:', error);
    return {
      weekly_downloads: 0,
      total_downloads: 0,
      latest_version: '0.0.0',
      updated_at: new Date().toISOString(),
    };
  }
}

export async function GET() {
  try {
    const [github, npm] = await Promise.all([
      fetchGitHubStats('muhammadegaa/codehere'),
      fetchNPMStats('codehere'),
    ]);

    return NextResponse.json({
      github,
      npm,
      fetched_at: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
