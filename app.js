/* EverFrostSMP — Interactive NamelessMC Portal Logic */

const STATE = {
  currentPage: 'home',
  storeCategory: 'all',
  currency: 'USD',
  rates: { USD: { symbol: '$', mult: 1 }, EUR: { symbol: '€', mult: 0.92 }, GBP: { symbol: '£', mult: 0.79 }, INR: { symbol: '₹', mult: 84 } },
  mcUser: 'Steve',
  loggedInUser: null,
  snowEnabled: true,
  cart: [],
  reactions: {},
  votedSites: new Set(),
  activeThreadId: null,
};

const NEWS_POSTS = [
  {
    id: 'season-4',
    title: 'Season 4: The Glacial Citadel is Now Live!',
    author: 'FrostKing',
    rank: 'Owner',
    rankClass: 'rank-owner',
    date: '2 hours ago',
    tags: ['Season 4', 'Major Update'],
    excerpt: 'Welcome to a brand-new 15,000 × 15,000 custom winter world! Explore frozen fjords, conquer the Glacial Citadel dungeon, and claim your land with zero lag.',
    body: `Adventurers of EverFrost,\n\nAfter months of building and balancing, Season 4: The Glacial Citadel is officially open! Every player starts fresh in our custom-generated Arctic Archipelago.\n\nWhat's New in Season 4:\n• Custom Winter Biomes: Frozen Redwood Peaks, Aurora Glaciers, and Thermal Springs.\n• Weekly World Boss: The Frostwarden spawns every Saturday at 18:00 UTC.\n• Updated Land Claims: Earn claim blocks just by playing, voting, or trading in the player market.\n• 25% Winter Launch Sale: All ranks and Frost Keys are discounted in the Store for the next 7 days.\n\nHop on at play.everfrostsmp.net (Java & Bedrock 1.21.4) and claim your starter kit with /kit frost!`,
    likes: 84,
    comments: [
      { user: 'GlacierWolf', text: 'The new spawn citadel looks unreal! Already claimed a mountain peak.' },
      { user: 'AuroraBee', text: 'Hype for the Frostwarden boss this Saturday!' }
    ]
  },
  {
    id: 'winter-fest',
    title: 'Winter Solstice Build Contest — 50,000 Store Credits Pool',
    author: 'CryoVex',
    rank: 'Admin',
    rankClass: 'rank-admin',
    date: '2 days ago',
    tags: ['Event', 'Contest'],
    excerpt: 'Show off your best snowy cabin, ice palace, or cozy village before January 10th to win Everfrost+ ranks and exclusive seasonal cosmetics.',
    body: `Our annual Winter Solstice Build Contest is underway!\n\nHow to Enter:\n1. Build anything winter-themed inside your claimed land.\n2. Run /contest submit while standing at your build.\n3. Voting opens in the Forums on January 11th.\n\nPrizes:\n• 1st Place: Everfrost+ Rank + 3x Mythic Frost Keys\n• 2nd Place: Blizzard Rank + 2x Mythic Frost Keys\n• 3rd Place: Glacier Rank + 5x Frost Keys`,
    likes: 52,
    comments: [
      { user: 'TimberJack', text: 'Working on a Nordic longhouse by the frozen lake!' }
    ]
  },
  {
    id: 'economy-patch',
    title: 'Patch 4.1.2 — Player Warps, Auction House & Balance Tweaks',
    author: 'SnowDrift',
    rank: 'Mod',
    rankClass: 'rank-mod',
    date: '5 days ago',
    tags: ['Changelog', 'Economy'],
    excerpt: 'We tuned villager trading cooldowns, added /pwarp categories for winter shops, and improved Bedrock cross-play inventory rendering.',
    body: `Patch 4.1.2 Changelog:\n• Added category filters to /pwarp (Shops, Farms, Towns, Arenas).\n• Increased Auction House listing slots for all ranks.\n• Fixed an issue where Bedrock players saw invisible frost-walker particles.\n• Buffed Diamond & Netherite ore rates in Deep Ice Caves by 12%.`,
    likes: 39,
    comments: []
  }
];

const FORUM_CATEGORIES = [
  {
    name: 'Official Server Hub',
    boards: [
      { id: 'b-ann', title: 'Announcements & Changelogs', desc: 'Season resets, patch notes, and official network updates.', threads: 24, posts: 318, latest: { title: 'Season 4: The Glacial Citadel', user: 'FrostKing', time: '2h ago' } },
      { id: 'b-events', title: 'Events & Tournaments', desc: 'Build contests, PvP brackets, and weekend boss schedules.', threads: 15, posts: 142, latest: { title: 'Winter Solstice Build Contest', user: 'CryoVex', time: '2d ago' } }
    ]
  },
  {
    name: 'Community & Gameplay',
    boards: [
      { id: 'b-gen', title: 'General Discussion', desc: 'Chat about anything EverFrostSMP, share screenshots, and meet players.', threads: 192, posts: 1420, latest: { title: 'Best biome to build a base?', user: 'GlacierWolf', time: '18m ago' } },
      { id: 'b-towns', title: 'Towns & Guild Recruitment', desc: 'Recruit builders, miners, and allies for your winter settlement.', threads: 47, posts: 389, latest: { title: '[Recruiting] Northwatch Keep', user: 'IcyRune', time: '1h ago' } },
      { id: 'b-sug', title: 'Suggestions & Feedback', desc: 'Pitch new plugins, QoL tweaks, and custom enchantments.', threads: 83, posts: 511, latest: { title: 'Add snowball fight minigame!', user: 'AuroraBee', time: '4h ago' } }
    ]
  },
  {
    name: 'Support Desk',
    boards: [
      { id: 'b-help', title: 'Help & Bug Reports', desc: 'Report glitches or ask staff for assistance.', threads: 64, posts: 215, latest: { title: 'Bedrock skin sync tip', user: 'SnowDrift', time: '6h ago' } }
    ]
  }
];

const FORUM_THREADS = [
  { id: 't1', boardId: 'b-gen', title: 'Best biome to build a base in Season 4?', author: 'GlacierWolf', rank: 'Everfrost+', rankClass: 'rank-ice', time: '18m ago', replies: [
    { user: 'GlacierWolf', rank: 'Everfrost+', text: 'I found a massive Frozen Redwood valley around X: 2400, Z: -1800. Anyone else love the new spruce villages?' },
    { user: 'AuroraBee', rank: 'Glacier', text: 'Aurora Glaciers are gorgeous at night, especially with shaders!' }
  ]},
  { id: 't2', boardId: 'b-towns', title: '[Recruiting] Northwatch Keep — Looking for Builders & Redstoners', author: 'IcyRune', rank: 'Blizzard', rankClass: 'rank-ice', time: '1h ago', replies: [
    { user: 'IcyRune', rank: 'Blizzard', text: 'We are building a fortress town at the northern sea. Free gear & shared XP farm for active members!' }
  ]},
  { id: 't3', boardId: 'b-sug', title: 'Add a seasonal Snowball Fight arena minigame!', author: 'AuroraBee', rank: 'Glacier', rankClass: 'rank-ice', time: '4h ago', replies: [
    { user: 'AuroraBee', rank: 'Glacier', text: 'Would be super fun to have a 4v4 snowball dodgeball arena at spawn with small cosmetic rewards.' },
    { user: 'CryoVex', rank: 'Admin', text: 'Love this idea — passing it to our dev team for the mid-season patch!' }
  ]}
];

const STORE_ITEMS = [
  { id: 'rank-frostbite', cat: 'ranks', name: 'Frostbite Rank', price: 4.99, oldPrice: 6.99, badge: '28% OFF', featured: false, perks: ['[Frostbite] Chat & Tab Prefix', '3 /sethome slots', 'Access to /hat & /craft', '1,500 Claim Blocks'] },
  { id: 'rank-glacier', cat: 'ranks', name: 'Glacier Rank', price: 11.99, oldPrice: 15.99, badge: '25% OFF', featured: false, perks: ['[Glacier] Cyan Prefix', '6 /sethome slots', 'Access to /enderchest & /nick', '4,000 Claim Blocks'] },
  { id: 'rank-blizzard', cat: 'ranks', name: 'Blizzard Rank', price: 22.99, oldPrice: 29.99, badge: 'POPULAR', featured: false, perks: ['[Blizzard] Gradient Prefix', '12 /sethome slots', 'Keep XP on Death (PvE)', '8,500 Claim Blocks'] },
  { id: 'rank-everfrost', cat: 'ranks', name: 'Everfrost+ Rank', price: 37.99, oldPrice: 49.99, badge: 'BEST VALUE', featured: true, perks: ['[Everfrost+] Animated Frost Tag', 'Unlimited /sethome slots', 'Flight in Claimed Land (/fly)', '20,000 Claim Blocks + Weekly Key'] },
  { id: 'key-frost-5', cat: 'keys', name: '5x Frost Crate Keys', price: 4.99, oldPrice: 6.50, badge: 'SALE', featured: false, perks: ['Open at /warp crates', 'Guaranteed rare winter gear', 'Chance for Custom Enchantments'] },
  { id: 'key-mythic-3', cat: 'keys', name: '3x Glacial Mythic Keys', price: 9.99, oldPrice: 12.99, badge: 'HOT', featured: true, perks: ['Highest tier crate rewards', 'Exclusive Arctic Armor sets', 'Server-wide broadcast on open'] },
  { id: 'cos-aurora', cat: 'cosmetics', name: 'Aurora Trail Pack', price: 5.99, oldPrice: null, badge: 'COSMETIC', featured: false, perks: ['4 animated particle trails', 'Snowflake & Ice Shard wings', 'Works in Lobby & SMP'] },
  { id: 'boost-xp', cat: 'boosters', name: 'Global 2x McMMO Booster (2h)', price: 6.49, oldPrice: null, badge: 'GLOBAL', featured: false, perks: ['Doubles XP for ALL online players', 'Credits your name in bossbar', 'Stackable during weekends'] }
];

const VOTE_SITES = [
  { id: 'v1', name: 'Minecraft-MP', reward: '1x Frost Key + $500', cooldown: '24h' },
  { id: 'v2', name: 'PlanetMinecraft', reward: '1x Frost Key + $500', cooldown: '24h' },
  { id: 'v3', name: 'TopG Servers', reward: '1x Frost Key + 15m /fly', cooldown: '24h' },
  { id: 'v4', name: 'MinecraftServers.org', reward: '1x Frost Key + $500', cooldown: '24h' },
  { id: 'v5', name: 'NameMC', reward: '2x Frost Keys (One-Time)', cooldown: 'Once' }
];

const TOP_VOTERS = [
  { user: 'GlacierWolf', votes: 142 },
  { user: 'AuroraBee', votes: 138 },
  { user: 'IcyRune', votes: 124 },
  { user: 'TimberJack', votes: 109 },
  { user: 'PolarKnight', votes: 94 }
];

const STAFF_GROUPS = [
  {
    group: 'Leadership',
    members: [
      { user: 'FrostKing', role: 'Owner & Lead Dev', badge: 'rank-owner', bio: 'Architect of EverFrostSMP. Coffee, Kotlin, and winter builds.' },
      { user: 'CryoVex', role: 'Co-Owner & Operations', badge: 'rank-owner', bio: 'Community events, economy balance, and server infrastructure.' }
    ]
  },
  {
    group: 'Administrators & Moderators',
    members: [
      { user: 'SnowDrift', role: 'Head Moderator', badge: 'rank-mod', bio: 'Keeping chat friendly and handling player appeals.' },
      { user: 'Permafrost', role: 'Senior Builder', badge: 'rank-admin', bio: 'Designed the Season 4 Glacial Citadel and spawn valley.' },
      { user: 'Icicle', role: 'Moderator', badge: 'rank-mod', bio: 'EU timezone coverage & anti-cheat reviews.' },
      { user: 'WinterSong', role: 'Helper', badge: 'rank-ice', bio: 'Always happy to help new players with claims and warps!' }
    ]
  }
];

const RULES_LIST = [
  { cat: 'General', title: '1. Respect Everyone', desc: 'Zero tolerance for harassment, hate speech, doxxing, or toxic behavior in game, Discord, or forums.' },
  { cat: 'General', title: '2. No Spam or Advertising', desc: 'Do not spam chat, abuse caps, or advertise other Minecraft servers or Discord links.' },
  { cat: 'SMP', title: '3. No Griefing Claimed Land', desc: 'Griefing, stealing, or bypassing land claims (including cobble-monstering nearby) is strictly prohibited.' },
  { cat: 'SMP', title: '4. Fair PvP & Consent', desc: 'PvP is opt-in outside designated Arena zones. Trap-killing via /tpa is bannable.' },
  { cat: 'Mods', title: '5. Allowed Client Modifications', desc: 'OptiFine, Sodium, Iris Shaders, MiniMaps (without entity/cave radar), and Litematica (no printer) are allowed. Hacked clients & X-Ray result in an immediate ban.' },
  { cat: 'Economy', title: '6. No IRL Trading or Duping', desc: 'Exploiting bugs, duping items, or selling in-game items for real money results in a permanent ban.' }
];

/* Utilities */
function mcHead(username, size = 64) {
  const clean = encodeURIComponent((username || 'Steve').trim() || 'Steve');
  return `https://mc-heads.net/avatar/${clean}/${size}`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('show'), 2800);
}

function copyText(text, label) {
  navigator.clipboard?.writeText(text).catch(() => {});
  showToast(`Copied ${label}: ${text}`);
}

function formatPrice(usd) {
  const r = STATE.rates[STATE.currency];
  const val = usd * r.mult;
  return `${r.symbol}${STATE.currency === 'INR' ? Math.round(val) : val.toFixed(2)}`;
}

/* Navigation */
function navigate(page) {
  STATE.currentPage = page;
  document.querySelectorAll('.nav-link').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });
  document.querySelectorAll('.page-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === `page-${page}`);
  });
  window.scrollTo({ top: document.querySelector('.navbar-wrap').offsetTop - 16, behavior: 'smooth' });
}

/* Render News */
function renderNews() {
  const container = document.getElementById('news-feed');
  container.innerHTML = NEWS_POSTS.map(post => {
    const liked = !!STATE.reactions[post.id];
    const likeCount = post.likes + (liked ? 1 : 0);
    return `
      <article class="card news-card">
        <div class="card-body">
          <div class="news-meta">
            <div class="author-row">
              <img class="mc-head" src="${mcHead(post.author)}" alt="${post.author}" />
              <div>
                <div style="display:flex;align-items:center;gap:0.45rem;">
                  <strong style="font-size:0.92rem;">${post.author}</strong>
                  <span class="rank-badge ${post.rankClass}">${post.rank}</span>
                </div>
                <span style="font-size:0.78rem;color:var(--text-muted);">${post.date}</span>
              </div>
            </div>
            <div style="display:flex;gap:0.4rem;">
              ${post.tags.map(t => `<span class="rank-badge rank-ice">${t}</span>`).join('')}
            </div>
          </div>
          <h2 class="news-title">${post.title}</h2>
          <p class="news-excerpt">${post.excerpt}</p>
          <div class="news-footer">
            <div class="reaction-group">
              <button class="react-btn ${liked ? 'active' : ''}" onclick="toggleLike('${post.id}')">
                ❄️ <span>${likeCount}</span>
              </button>
              <button class="react-btn" onclick="openNewsModal('${post.id}')">
                💬 <span>${post.comments.length} Comments</span>
              </button>
            </div>
            <button class="btn btn-ghost" onclick="openNewsModal('${post.id}')">Read Full Post →</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function toggleLike(id) {
  STATE.reactions[id] = !STATE.reactions[id];
  renderNews();
}

function openNewsModal(id) {
  const post = NEWS_POSTS.find(p => p.id === id);
  if (!post) return;
  document.getElementById('news-modal-title').textContent = post.title;
  document.getElementById('news-modal-meta').innerHTML = `Posted by <strong>${post.author}</strong> • ${post.date}`;
  document.getElementById('news-modal-body').innerHTML = post.body.replace(/\n/g, '<br/>');
  document.getElementById('news-modal-comments').innerHTML = post.comments.length
    ? post.comments.map(c => `
      <div style="display:flex;gap:0.65rem;padding:0.65rem;border-radius:10px;background:rgba(5,11,18,0.55);border:1px solid var(--border-frost);">
        <img class="mc-head mc-head-sm" src="${mcHead(c.user)}" alt="${c.user}" />
        <div>
          <strong style="font-size:0.85rem;color:var(--ice-bright);">${c.user}</strong>
          <p style="font-size:0.86rem;color:var(--text-secondary);">${c.text}</p>
        </div>
      </div>
    `).join('')
    : `<p style="font-size:0.85rem;color:var(--text-muted);">No comments yet. Be the first to reply!</p>`;
  document.getElementById('news-comment-form').onsubmit = (e) => {
    e.preventDefault();
    const input = document.getElementById('news-comment-input');
    const txt = input.value.trim();
    if (!txt) return;
    post.comments.push({ user: STATE.loggedInUser || STATE.mcUser, text: txt });
    input.value = '';
    openNewsModal(id);
    renderNews();
    showToast('Comment posted!');
  };
  document.getElementById('news-modal').classList.add('open');
}

/* Render Sidebar Widgets */
function renderSidebar() {
  document.getElementById('top-voters-list').innerHTML = TOP_VOTERS.map((v, i) => `
    <div class="voter-row">
      <div style="display:flex;align-items:center;gap:0.6rem;">
        <span class="voter-rank ${i < 3 ? 'top-' + (i + 1) : ''}">#${i + 1}</span>
        <img class="mc-head mc-head-sm" src="${mcHead(v.user)}" alt="${v.user}" />
        <span style="font-size:0.88rem;font-weight:600;">${v.user}</span>
      </div>
      <span class="font-mono" style="font-size:0.82rem;color:var(--ice-bright);">${v.votes} votes</span>
    </div>
  `).join('');

  const recentBuyers = [
    { user: 'GlacierWolf', item: 'Everfrost+ Rank', time: '12m ago' },
    { user: 'PolarKnight', item: '3x Glacial Mythic Keys', time: '41m ago' },
    { user: 'AuroraBee', item: 'Aurora Trail Pack', time: '2h ago' }
  ];
  document.getElementById('recent-purchases-list').innerHTML = recentBuyers.map(b => `
    <div class="kv-row">
      <div style="display:flex;align-items:center;gap:0.55rem;">
        <img class="mc-head mc-head-sm" src="${mcHead(b.user)}" alt="${b.user}" />
        <div>
          <div style="font-weight:600;font-size:0.85rem;">${b.user}</div>
          <div style="font-size:0.75rem;color:var(--ice-bright);">${b.item}</div>
        </div>
      </div>
      <span style="font-size:0.75rem;color:var(--text-muted);">${b.time}</span>
    </div>
  `).join('');
}

/* Render Forums */
function renderForums() {
  const indexEl = document.getElementById('forums-index-view');
  const threadEl = document.getElementById('forums-thread-view');

  if (STATE.activeThreadId) {
    const t = FORUM_THREADS.find(x => x.id === STATE.activeThreadId);
    if (!t) { STATE.activeThreadId = null; renderForums(); return; }
    indexEl.style.display = 'none';
    threadEl.style.display = 'block';
    threadEl.innerHTML = `
      <div style="margin-bottom:1rem;display:flex;justify-content:space-between;align-items:center;">
        <button class="btn btn-ghost" onclick="STATE.activeThreadId=null;renderForums();">← Back to Forums</button>
      </div>
      <div class="card">
        <div class="card-header">
          <div>
            <h2 style="font-size:1.2rem;">${t.title}</h2>
            <span style="font-size:0.8rem;color:var(--text-muted);">Started by ${t.author} • ${t.time}</span>
          </div>
          <span class="rank-badge ${t.rankClass}">${t.rank}</span>
        </div>
        <div class="card-body stack-lg">
          ${t.replies.map(r => `
            <div style="display:flex;gap:0.9rem;padding-bottom:1rem;border-bottom:1px solid var(--border-frost);">
              <img class="mc-head" src="${mcHead(r.user)}" alt="${r.user}" />
              <div style="flex:1;">
                <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.3rem;">
                  <strong>${r.user}</strong>
                  <span class="rank-badge rank-ice">${r.rank}</span>
                </div>
                <p style="color:var(--text-secondary);font-size:0.92rem;">${r.text}</p>
              </div>
            </div>
          `).join('')}
          <form onsubmit="submitThreadReply(event, '${t.id}')" style="display:flex;gap:0.65rem;">
            <input id="thread-reply-input" class="input" placeholder="Write a reply to this thread..." required />
            <button type="submit" class="btn btn-primary">Post Reply</button>
          </form>
        </div>
      </div>
    `;
    return;
  }

  indexEl.style.display = 'block';
  threadEl.style.display = 'none';

  indexEl.innerHTML = FORUM_CATEGORIES.map(cat => `
    <div class="card forum-category">
      <div class="card-header">
        <span class="card-title">❄️ ${cat.name}</span>
      </div>
      ${cat.boards.map(b => `
        <div class="forum-row" onclick="openBoardFirstThread('${b.id}')">
          <div style="display:flex;align-items:center;gap:0.9rem;">
            <div class="forum-icon">💬</div>
            <div>
              <div style="font-weight:700;font-size:0.96rem;">${b.title}</div>
              <div style="font-size:0.82rem;color:var(--text-secondary);">${b.desc}</div>
            </div>
          </div>
          <div style="font-size:0.82rem;color:var(--text-secondary);">
            <div><strong style="color:var(--text-primary);">${b.threads}</strong> Threads</div>
            <div><strong style="color:var(--text-primary);">${b.posts}</strong> Posts</div>
          </div>
          <div style="display:flex;align-items:center;gap:0.6rem;">
            <img class="mc-head mc-head-sm" src="${mcHead(b.latest.user)}" alt="${b.latest.user}" />
            <div style="min-width:0;">
              <div style="font-size:0.82rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${b.latest.title}</div>
              <div style="font-size:0.75rem;color:var(--text-muted);">${b.latest.user} • ${b.latest.time}</div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `).join('') + `
    <div class="card" style="margin-top:1.25rem;">
      <div class="card-header">
        <span class="card-title">Recent Discussions</span>
        <button class="btn btn-primary" onclick="document.getElementById('new-thread-modal').classList.add('open')">+ New Thread</button>
      </div>
      ${FORUM_THREADS.map(t => `
        <div class="forum-row" onclick="STATE.activeThreadId='${t.id}';renderForums();">
          <div style="display:flex;align-items:center;gap:0.85rem;">
            <img class="mc-head mc-head-sm" src="${mcHead(t.author)}" alt="${t.author}" />
            <div>
              <div style="font-weight:600;">${t.title}</div>
              <div style="font-size:0.78rem;color:var(--text-muted);">by ${t.author} • ${t.time}</div>
            </div>
          </div>
          <div style="font-size:0.82rem;color:var(--text-secondary);">${t.replies.length} replies</div>
          <div style="text-align:right;"><span class="btn btn-ghost" style="padding:0.35rem 0.75rem;font-size:0.8rem;">Open →</span></div>
        </div>
      `).join('')}
    </div>
  `;
}

function openBoardFirstThread(boardId) {
  const match = FORUM_THREADS.find(t => t.boardId === boardId) || FORUM_THREADS[0];
  STATE.activeThreadId = match.id;
  renderForums();
}

function submitThreadReply(e, threadId) {
  e.preventDefault();
  const input = document.getElementById('thread-reply-input');
  const txt = input.value.trim();
  if (!txt) return;
  const t = FORUM_THREADS.find(x => x.id === threadId);
  t.replies.push({ user: STATE.loggedInUser || STATE.mcUser, rank: 'Member', text: txt });
  renderForums();
  showToast('Reply posted!');
}

function createNewThread(e) {
  e.preventDefault();
  const title = document.getElementById('new-thread-title').value.trim();
  const body = document.getElementById('new-thread-body').value.trim();
  if (!title || !body) return;
  const newId = 't-' + Date.now();
  FORUM_THREADS.unshift({
    id: newId,
    boardId: 'b-gen',
    title,
    author: STATE.loggedInUser || STATE.mcUser,
    rank: 'Member',
    rankClass: 'rank-ice',
    time: 'Just now',
    replies: [{ user: STATE.loggedInUser || STATE.mcUser, rank: 'Member', text: body }]
  });
  document.getElementById('new-thread-modal').classList.remove('open');
  document.getElementById('new-thread-title').value = '';
  document.getElementById('new-thread-body').value = '';
  STATE.activeThreadId = newId;
  renderForums();
  showToast('Thread created!');
}

/* Render Store */
function renderStore() {
  const grid = document.getElementById('store-grid');
  const filtered = STATE.storeCategory === 'all'
    ? STORE_ITEMS
    : STORE_ITEMS.filter(i => i.cat === STATE.storeCategory);

  grid.innerHTML = filtered.map(item => `
    <div class="card product-card ${item.featured ? 'featured' : ''}">
      <span class="sale-tag">${item.badge}</span>
      <div>
        <div style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--ice-bright);font-weight:700;">${item.cat}</div>
        <h3 style="font-size:1.18rem;margin:0.25rem 0;">${item.name}</h3>
        <div style="display:flex;align-items:baseline;gap:0.5rem;margin-top:0.35rem;">
          <span class="font-mono" style="font-size:1.45rem;font-weight:800;color:var(--text-primary);">${formatPrice(item.price)}</span>
          ${item.oldPrice ? `<span class="font-mono" style="font-size:0.85rem;color:var(--text-muted);text-decoration:line-through;">${formatPrice(item.oldPrice)}</span>` : ''}
        </div>
        <ul class="perk-list">
          ${item.perks.map(p => `<li>${p}</li>`).join('')}
        </ul>
      </div>
      <button class="btn ${item.featured ? 'btn-amber' : 'btn-primary'}" style="width:100%;" onclick="addToCart('${item.id}')">
        Add to Cart
      </button>
    </div>
  `).join('');
}

function setStoreCategory(cat, btn) {
  STATE.storeCategory = cat;
  document.querySelectorAll('#store-cat-tabs .pill-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderStore();
}

function setCurrency(curr) {
  STATE.currency = curr;
  renderStore();
  renderCart();
}

function updateMcUser(val) {
  STATE.mcUser = val.trim() || 'Steve';
  document.getElementById('store-user-head').src = mcHead(STATE.mcUser);
}

/* Cart Logic */
function addToCart(id) {
  const existing = STATE.cart.find(c => c.id === id);
  if (existing) existing.qty += 1;
  else STATE.cart.push({ id, qty: 1 });
  renderCart();
  showToast('Added item to your cart!');
}

function updateCartQty(id, delta) {
  const idx = STATE.cart.findIndex(c => c.id === id);
  if (idx === -1) return;
  STATE.cart[idx].qty += delta;
  if (STATE.cart[idx].qty <= 0) STATE.cart.splice(idx, 1);
  renderCart();
}

function renderCart() {
  const totalCount = STATE.cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('nav-cart-count').textContent = totalCount;

  const list = document.getElementById('cart-items-list');
  if (!STATE.cart.length) {
    list.innerHTML = `<div style="text-align:center;padding:3rem 1rem;color:var(--text-muted);">Your frost cart is empty.</div>`;
    document.getElementById('cart-subtotal').textContent = formatPrice(0);
    return;
  }

  let subtotal = 0;
  list.innerHTML = STATE.cart.map(c => {
    const item = STORE_ITEMS.find(i => i.id === c.id);
    subtotal += item.price * c.qty;
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;padding:0.85rem;border-radius:12px;background:rgba(5,11,18,0.6);border:1px solid var(--border-frost);">
        <div>
          <div style="font-weight:700;font-size:0.92rem;">${item.name}</div>
          <div class="font-mono" style="font-size:0.82rem;color:var(--ice-bright);">${formatPrice(item.price)} each</div>
        </div>
        <div style="display:flex;align-items:center;gap:0.45rem;">
          <button class="icon-toggle" onclick="updateCartQty('${c.id}', -1)">−</button>
          <span class="font-mono" style="min-width:20px;text-align:center;">${c.qty}</span>
          <button class="icon-toggle" onclick="updateCartQty('${c.id}', 1)">+</button>
        </div>
      </div>
    `;
  }).join('');
  document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);
}

function toggleCart(open) {
  document.getElementById('cart-drawer').classList.toggle('open', open);
}

function checkoutCart() {
  if (!STATE.cart.length) return showToast('Your cart is empty!');
  const target = STATE.mcUser || 'Steve';
  STATE.cart = [];
  renderCart();
  toggleCart(false);
  showToast(`Order queued for ${target}! Check in-game within 60s.`);
}

/* Vote, Staff, Rules */
function renderVote() {
  document.getElementById('vote-grid').innerHTML = VOTE_SITES.map(v => {
    const voted = STATE.votedSites.has(v.id);
    return `
      <div class="card">
        <div class="card-body" style="display:flex;flex-direction:column;gap:0.75rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:1.05rem;">${v.name}</strong>
            <span class="rank-badge rank-ice">${v.cooldown}</span>
          </div>
          <div style="font-size:0.85rem;color:var(--text-secondary);">Reward: <strong style="color:var(--aurora-teal);">${v.reward}</strong></div>
          <button class="btn ${voted ? 'btn-ghost' : 'btn-primary'}" onclick="castVote('${v.id}', '${v.name}')">
            ${voted ? '✓ Voted (Cooldown)' : 'Vote Now ↗'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function castVote(id, name) {
  STATE.votedSites.add(id);
  renderVote();
  showToast(`Vote recorded on ${name}! Rewards sent to ${STATE.mcUser}.`);
}

function renderStaff() {
  document.getElementById('staff-sections').innerHTML = STAFF_GROUPS.map(g => `
    <div style="margin-bottom:2rem;">
      <h2 style="font-size:1.25rem;margin-bottom:1rem;color:var(--ice-bright);">❄ ${g.group}</h2>
      <div class="staff-grid">
        ${g.members.map(m => `
          <div class="card staff-card">
            <img class="staff-avatar" src="${mcHead(m.user, 128)}" alt="${m.user}" />
            <div style="font-weight:700;font-size:1.05rem;">${m.user}</div>
            <span class="rank-badge ${m.badge}">${m.role}</span>
            <p style="font-size:0.83rem;color:var(--text-secondary);">${m.bio}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function renderRules(query = '') {
  const q = query.toLowerCase();
  const filtered = RULES_LIST.filter(r =>
    r.title.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q) || r.cat.toLowerCase().includes(q)
  );
  document.getElementById('rules-list').innerHTML = filtered.map(r => `
    <div class="card">
      <div class="card-body">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.35rem;">
          <h3 style="font-size:1.02rem;">${r.title}</h3>
          <span class="rank-badge rank-ice">${r.cat}</span>
        </div>
        <p style="font-size:0.9rem;color:var(--text-secondary);">${r.desc}</p>
      </div>
    </div>
  `).join('');
}

/* Auth Modal */
function openAuthModal() {
  document.getElementById('auth-modal').classList.add('open');
}

function handleLogin(e) {
  e.preventDefault();
  const user = document.getElementById('auth-username').value.trim();
  if (!user) return;
  STATE.loggedInUser = user;
  STATE.mcUser = user;
  document.getElementById('store-mc-input').value = user;
  updateMcUser(user);
  document.getElementById('nav-auth-btn').innerHTML = `
    <img class="mc-head mc-head-sm" style="width:20px;height:20px;border-radius:4px;" src="${mcHead(user)}" alt="${user}" />
    <span>${user}</span>
  `;
  document.getElementById('auth-modal').classList.remove('open');
  showToast(`Welcome back to EverFrostSMP, ${user}!`);
}

/* Snowfall Canvas Animation */
function initSnowfall() {
  const canvas = document.getElementById('snow-canvas');
  const ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const flakes = Array.from({ length: 65 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2.2 + 0.8,
    vy: Math.random() * 0.75 + 0.35,
    vx: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.55 + 0.25
  }));

  function tick() {
    ctx.clearRect(0, 0, w, h);
    if (STATE.snowEnabled) {
      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.y * 0.01) * 0.25;
        if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
        if (f.x > w) f.x = 0;
        if (f.x < 0) f.x = w;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 242, 254, ${f.alpha})`;
        ctx.fill();
      }
    }
    requestAnimationFrame(tick);
  }
  tick();
}

function toggleSnow() {
  STATE.snowEnabled = !STATE.snowEnabled;
  document.body.classList.toggle('snow-off', !STATE.snowEnabled);
  document.getElementById('snow-toggle-btn').textContent = STATE.snowEnabled ? '❄ Snow: ON' : '❄ Snow: OFF';
}

/* Init */
document.addEventListener('DOMContentLoaded', () => {
  initSnowfall();
  renderNews();
  renderSidebar();
  renderForums();
  renderStore();
  renderVote();
  renderStaff();
  renderRules();
  renderCart();
});
