import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  GitFork,
  Github,
  Star,
  Users,
} from 'lucide-react';
import './github.css';

interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
  login: string;
  avatar_url: string;
  html_url: string;
}

interface Repository {
  id: number;
  name: string;
  html_url: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  updated_at: string;
}

interface LanguageStat {
  name: string;
  count: number;
  percent: number;
  color: string;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  HTML: '#e34f26',
  CSS: '#38bdf8',
  PHP: '#777bb4',
  Java: '#ea580c',
  Python: '#3572a5',
  C: '#2563eb',
  'C++': '#00599c',
};

function getLanguageColor(language: string): string {
  return LANGUAGE_COLORS[language] || '#3b82f6';
}

export default function GitHubSection() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [languages, setLanguages] = useState<LanguageStat[]>([]);

  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setLoading(true);
        const username = 'maheshmochi';

        let userData: GitHubUser | null = null;
        let reposData: Repository[] = [];

        try {
          const userRes = await fetch(
            `https://api.github.com/users/${username}`
          );
          if (userRes.ok) {
            userData = await userRes.json();
          }

          const reposRes = await fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`
          );
          if (reposRes.ok) {
            reposData = await reposRes.json();
          }
        } catch (error) {
          console.warn('Network error while fetching GitHub data.', error);
        }

        if (!userData) {
          userData = {
            login: 'maheshmochi',
            avatar_url: 'https://github.com/maheshmochi.png',
            public_repos: 0,
            followers: 0,
            following: 0,
            html_url: 'https://github.com/maheshmochi',
          };
        }

        setUser(userData);
        setRepos(reposData.slice(0, 4));

        const langCounts: Record<string, number> = {};
        let total = 0;

        reposData.forEach((repo) => {
          if (repo.language) {
            langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
            total++;
          }
        });

        const langArray =
          total > 0
            ? Object.entries(langCounts)
                .map(([name, count]) => ({
                  name,
                  count,
                  percent: Math.round((count / total) * 100),
                  color: getLanguageColor(name),
                }))
                .sort((a, b) => b.count - a.count)
                .slice(0, 5)
            : [];

        setLanguages(langArray);
      } finally {
        setLoading(false);
      }
    };

    void fetchGitHubData();
  }, []);

  return (
    <section id="github" className="gh-section">
      <div className="gh-glow" aria-hidden="true" />

      <div className="gh-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="gh-heading"
        >
          <span className="gh-eyebrow">
            <Github size={14} aria-hidden="true" />
            <span>Open Source &amp; Code</span>
          </span>

          <h2 className="gh-title">
            GitHub <span>Activity</span>
          </h2>

          <p className="gh-subtitle">
            Live statistics, primary languages, and recent repository updates
            from my GitHub profile.
          </p>
        </motion.div>

        {loading ? (
          <div className="gh-grid" aria-label="Loading GitHub activity">
            <div className="gh-skeleton" />
            <div className="gh-skeleton" />
            <div className="gh-skeleton gh-card-repos" />
          </div>
        ) : (
          <div className="gh-grid">
            {/* Profile & Stats Card */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="gh-card"
            >
              <div className="gh-card-inner">
                <div className="gh-card-head">
                  <h3>Developer Profile</h3>
                  <span className="gh-card-badge">LIVE</span>
                </div>

                {user && (
                  <div className="gh-profile-body">
                    <a
                      href={user.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gh-avatar-wrap"
                      aria-label={`Visit ${user.login} GitHub profile`}
                    >
                      <img
                        src={user.avatar_url}
                        alt={`${user.login} GitHub profile`}
                        className="gh-avatar"
                      />
                      <span className="gh-avatar-dot" aria-hidden="true" />
                    </a>

                    <h4 className="gh-handle">@{user.login}</h4>
                    <p className="gh-profile-sub">GitHub Profile Stats</p>

                    <a
                      href={user.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gh-profile-link"
                    >
                      <span>Open GitHub</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>

                    <div className="gh-stats-grid">
                      <div className="gh-stat-tile">
                        <div className="gh-stat-icon">
                          <BookOpen size={16} aria-hidden="true" />
                        </div>
                        <div className="gh-stat-value">{user.public_repos}</div>
                        <div className="gh-stat-label">Repos</div>
                      </div>

                      <div className="gh-stat-tile">
                        <div className="gh-stat-icon">
                          <Users size={16} aria-hidden="true" />
                        </div>
                        <div className="gh-stat-value">{user.followers}</div>
                        <div className="gh-stat-label">Followers</div>
                      </div>

                      <div className="gh-stat-tile">
                        <div className="gh-stat-icon">
                          <Activity size={16} aria-hidden="true" />
                        </div>
                        <div className="gh-stat-value">{user.following}</div>
                        <div className="gh-stat-label">Following</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.article>

            {/* Top Languages Card */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="gh-card"
            >
              <div className="gh-card-inner">
                <div className="gh-card-head">
                  <h3>Top Languages</h3>
                  <span className="gh-card-badge">
                    {String(languages.length).padStart(2, '0')}
                  </span>
                </div>

                {languages.length > 0 ? (
                  <>
                    <div className="gh-lang-stacked" aria-hidden="true">
                      {languages.map((lang) => (
                        <div
                          key={lang.name}
                          style={{
                            width: `${lang.percent}%`,
                            backgroundColor: lang.color,
                          }}
                        />
                      ))}
                    </div>

                    <div className="gh-lang-list">
                      {languages.map((lang, idx) => (
                        <div key={lang.name}>
                          <div className="gh-lang-row">
                            <span className="gh-lang-name">
                              <span
                                className="gh-lang-dot"
                                style={{ backgroundColor: lang.color }}
                                aria-hidden="true"
                              />
                              {lang.name}
                            </span>

                            <span className="gh-lang-meta">
                              {lang.percent}%
                            </span>
                          </div>

                          <div className="gh-lang-track">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${lang.percent}%` }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 0.65,
                                delay: 0.1 + idx * 0.06,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="gh-lang-fill"
                              style={{ backgroundColor: lang.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="gh-empty">
                    <p>
                      Language statistics will appear when your repositories are
                      available.
                    </p>
                  </div>
                )}
              </div>
            </motion.article>

            {/* Recent Repositories Card */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="gh-card gh-card-repos"
            >
              <div className="gh-card-inner">
                <div className="gh-card-head">
                  <h3>Recent Activity</h3>
                  <span className="gh-card-badge">
                    {String(repos.length).padStart(2, '0')} REPOS
                  </span>
                </div>

                {repos.length > 0 ? (
                  <div className="gh-repos-list">
                    {repos.map((repo) => (
                      <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gh-repo-item"
                      >
                        <div className="gh-repo-top">
                          <span className="gh-repo-name">
                            <span>{repo.name}</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </span>

                          <span className="gh-repo-date">
                            {new Date(repo.updated_at).toLocaleDateString()}
                          </span>
                        </div>

                        {repo.description && (
                          <p className="gh-repo-desc">{repo.description}</p>
                        )}

                        <div className="gh-repo-meta">
                          {repo.language && (
                            <span className="gh-repo-meta-item">
                              <span
                                className="gh-lang-dot"
                                style={{
                                  backgroundColor: getLanguageColor(
                                    repo.language
                                  ),
                                }}
                                aria-hidden="true"
                              />
                              {repo.language}
                            </span>
                          )}

                          <span className="gh-repo-meta-item">
                            <Star size={12} aria-hidden="true" />
                            {repo.stargazers_count}
                          </span>

                          <span className="gh-repo-meta-item">
                            <GitFork size={12} aria-hidden="true" />
                            {repo.forks_count}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="gh-empty">
                    <Github size={30} aria-hidden="true" />
                    <p>No public repositories found yet.</p>
                    <a
                      href="https://github.com/maheshmochi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gh-profile-link"
                    >
                      <span>View GitHub Profile</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          </div>
        )}
      </div>
    </section>
  );
}
