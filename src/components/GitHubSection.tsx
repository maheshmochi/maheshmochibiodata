import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Github,
  Star,
  GitFork,
  Users,
  BookOpen,
  Activity,
} from 'lucide-react';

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

export default function GitHubSection() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [languages, setLanguages] = useState<
    { name: string; count: number; percent: number }[]
  >([]);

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
    <section
      id="github"
      className="py-24 relative px-6 z-10 border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white flex items-center justify-center gap-3.5">
            <Github size={36} className="text-[#60a5fa] [.light_&]:text-[#2563eb]" />
            GitHub <span className="text-gradient">Activity</span>
          </h2>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-10 h-10 rounded-full border-2 border-white/15 border-t-[#2563eb] animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="glass-panel p-8 rounded-2xl flex flex-col items-center justify-center hover:-translate-y-1 hover:border-white/20"
            >
              {user && (
                <>
                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="block relative group"
                  >
                    <img
                      src={user.avatar_url}
                      alt={`${user.login} GitHub profile`}
                      className="w-24 h-24 rounded-full border-2 border-white/15 mb-4 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </a>

                  <h3 className="text-xl font-bold text-white mb-1">
                    @{user.login}
                  </h3>

                  <p className="text-white/55 mb-8 text-sm">
                    GitHub Profile Stats
                  </p>

                  <div className="grid grid-cols-3 gap-6 w-full text-center">
                    <div>
                      <div className="flex items-center justify-center mb-2 text-[#60a5fa] [.light_&]:text-[#2563eb]">
                        <BookOpen size={18} />
                      </div>
                      <div className="text-2xl font-mono font-bold text-white">
                        {user.public_repos}
                      </div>
                      <div className="text-[11px] text-white/50 uppercase tracking-wider mt-1">
                        Repos
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-center mb-2 text-[#60a5fa] [.light_&]:text-[#2563eb]">
                        <Users size={18} />
                      </div>
                      <div className="text-2xl font-mono font-bold text-white">
                        {user.followers}
                      </div>
                      <div className="text-[11px] text-white/50 uppercase tracking-wider mt-1">
                        Followers
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-center mb-2 text-[#60a5fa] [.light_&]:text-[#2563eb]">
                        <Activity size={18} />
                      </div>
                      <div className="text-2xl font-mono font-bold text-white">
                        {user.following}
                      </div>
                      <div className="text-[11px] text-white/50 uppercase tracking-wider mt-1">
                        Following
                      </div>
                    </div>
                  </div>
                </>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="glass-panel p-8 rounded-2xl hover:-translate-y-1 hover:border-white/20"
            >
              <h3 className="text-lg font-bold text-white mb-6 border-b border-white/10 pb-4">
                Top Languages
              </h3>

              {languages.length > 0 ? (
                <div className="space-y-5">
                  {languages.map((lang, idx) => (
                    <div key={lang.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white/90 text-sm font-medium">
                          {lang.name}
                        </span>
                        <span className="text-white/55 font-mono text-xs">
                          {lang.percent}%
                        </span>
                      </div>

                      <div className="w-full bg-white/[0.08] h-2 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${lang.percent}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.65, delay: 0.1 + idx * 0.06 }}
                          className="h-full rounded-full bg-[#2563eb]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-full min-h-[200px] flex items-center justify-center text-center">
                  <p className="text-white/45 text-sm">
                    Language statistics will appear when your repositories are
                    available.
                  </p>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="glass-panel p-8 rounded-2xl flex flex-col hover:-translate-y-1 hover:border-white/20"
            >
              <h3 className="text-lg font-bold text-white mb-6 border-b border-white/10 pb-4">
                Recent Activity
              </h3>

              {repos.length > 0 ? (
                <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  {repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="block p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-white/20 transition-all group"
                    >
                      <div className="flex justify-between items-start mb-1.5">
                        <h4 className="text-[#60a5fa] [.light_&]:text-[#2563eb] text-sm font-semibold group-hover:underline truncate pr-4">
                          {repo.name}
                        </h4>

                        <span className="text-xs text-white/45 font-mono whitespace-nowrap">
                          {new Date(repo.updated_at).toLocaleDateString()}
                        </span>
                      </div>

                      {repo.description && (
                        <p className="text-xs text-white/60 line-clamp-2 mb-3">
                          {repo.description}
                        </p>
                      )}

                      <div className="flex items-center gap-4 mt-auto">
                        {repo.language && (
                          <div className="flex items-center gap-1.5 text-xs text-white/55">
                            <div className="w-2 h-2 rounded-full bg-[#2563eb]" />
                            {repo.language}
                          </div>
                        )}

                        <div className="flex items-center gap-1 text-xs text-white/55">
                          <Star size={12} />
                          {repo.stargazers_count}
                        </div>

                        <div className="flex items-center gap-1 text-xs text-white/55">
                          <GitFork size={12} />
                          {repo.forks_count}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center text-center">
                  <div>
                    <Github size={32} className="mx-auto mb-3 text-white/25" />
                    <p className="text-white/45 text-sm">
                      No public repositories found yet.
                    </p>
                    <a
                      href="https://github.com/maheshmochi"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block mt-4 text-[#60a5fa] [.light_&]:text-[#2563eb] hover:underline text-sm"
                    >
                      View GitHub Profile →
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
