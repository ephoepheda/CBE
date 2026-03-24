import { createIcons, icons } from 'lucide';

// ─── State ────────────────────────────────────────────────────────────────
const state = {
    currentView: 'home',
    isBalanceVisible: true,
    balance: 45620.50,
    historyFilter: 'all',   // 'all' | 'sent' | 'received'
    notifications: [
        { id: 1, title: 'Bill Reminder', body: 'Your electricity bill is due tomorrow', icon: 'zap', time: '2h ago' },
        { id: 2, title: 'Money Received', body: 'Abebe sent you ETB 1,200', icon: 'arrow-down-left', time: '5h ago' },
        { id: 3, title: 'Security Alert', body: 'New login from Addis Ababa, Ethiopia', icon: 'shield', time: '1d ago' }
    ],
    transactions: [
        { id: 1, name: 'Transfer to Abebe', date: '20 Mar, 02:30 PM', amount: -650.00, type: 'sent', icon: 'arrow-up-right' },
        { id: 2, name: 'Salary Deposit', date: '15 Mar, 09:15 AM', amount: +28000.00, type: 'received', icon: 'arrow-down-left' },
        { id: 3, name: 'Internet Bill', date: '10 Mar, 11:00 AM', amount: -450.00, type: 'sent', icon: 'wifi' },
        { id: 4, name: 'Airtime Top Up', date: '05 Mar, 06:45 PM', amount: -100.00, type: 'sent', icon: 'smartphone' }
    ],
    language: 'EN',
    user: {
        name: "Ephrem T.",
        accountNo: "1000123456789"
    }
};

// ─── Translations ─────────────────────────────────────────────────────────
const t = {
    EN: {
        welcome: "Welcome!",
        bankName: "Commercial Bank of Ethiopia",
        slogan: "The Bank You Can Always Rely On!",
        balance: "Total Balance",
        send: "Send",
        receive: "Receive",
        services: "Quick Services",
        topup: "Airtime",
        transfer: "Transfer",
        banking: "Banking",
        utility: "Utility",
        gov: "Gov Services",
        travel: "Travel",
        history: "History",
        pay: "Pay",
        profile: "Profile",
        logout: "Logout",
        security: "Security & PIN",
        lang: "Language (English)",
        langSwitch: "Switch to Amharic",
    },
    AM: {
        welcome: "እንኳን ደህና መጡ!",
        bankName: "የኢትዮጵያ ንግድ ባንክ",
        slogan: "ሁልጊዜ የሚታመኑበት ባንክ!",
        balance: "ቀሪ ሂሳብ",
        send: "አስተላልፍ",
        receive: "ተቀበል",
        services: "ፈጣን አገልግሎቶች",
        topup: "ሞላ",
        transfer: "አስተላልፍ",
        banking: "ባንኪንግ",
        utility: "ክፍያ",
        gov: "መንግስታዊ",
        travel: "ጉዞ",
        history: "ታሪክ",
        pay: "ክፈል",
        profile: "መገለጫ",
        logout: "ውጣ",
        security: "ደህንነት እና ፒን",
        lang: "ቋንቋ (አማርኛ)",
        langSwitch: "ወደ እንግሊዝኛ ቀይር",
    }
};

// ─── Smart QR Code SVG ─────────────────────────────────────────────────────
function generateQRSVG() {
    // A decorative QR-style pattern (purely visual, not scannable)
    const blocks = [
        [0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
        [1, 0], [1, 6],
        [2, 0], [2, 2], [2, 3], [2, 4], [2, 6],
        [3, 0], [3, 2], [3, 4], [3, 6],
        [4, 0], [4, 2], [4, 3], [4, 4], [4, 6],
        [5, 0], [5, 6],
        [6, 0], [6, 1], [6, 2], [6, 3], [6, 4], [6, 5], [6, 6],
        [2, 8], [2, 9], [3, 8], [4, 9], [5, 8], [5, 9],
        [8, 0], [8, 1], [9, 0], [9, 2], [10, 0], [10, 1],
        [8, 4], [8, 5], [8, 6], [9, 4], [9, 6], [10, 5], [10, 6],
        [8, 8], [8, 9], [8, 10], [9, 10], [10, 8], [10, 9],
        [3, 3], [4, 3], [5, 3], [6, 3],
        [7, 7], [7, 8], [7, 9]
    ];
    const rects = blocks.map(([r, c]) => `<rect x="${c * 8}" y="${r * 8}" width="7" height="7" rx="1"/>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 90 90" width="150" height="150" fill="#004b92">${rects}</svg>`;
}

// ─── View Templates ───────────────────────────────────────────────────────
const views = {

    home: () => {
        const tr = t[state.language];
        const recentTxs = state.transactions.slice(0, 3);
        return `
        <div class="view-enter">
            <!-- Balance Card -->
            <div class="card-balance">
                <div style="font-size:0.72rem;opacity:0.8;margin-bottom:0.3rem;">${tr.bankName}</div>
                <div style="font-size:0.68rem;opacity:0.65;margin-bottom:1rem;">${tr.slogan}</div>
                <div style="font-size:0.8rem;opacity:0.85;">${tr.balance}</div>
                <div class="balance-amount">
                    ${state.isBalanceVisible
                ? `ETB ${state.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                : '•••••••••'}
                    <span id="toggle-balance" style="cursor:pointer;line-height:0;">
                        <i data-lucide="${state.isBalanceVisible ? 'eye-off' : 'eye'}" style="width:20px;height:20px;opacity:0.8;"></i>
                    </span>
                </div>
                <div class="account-number">Savings · ${state.user.accountNo.slice(0, 4)} **** ${state.user.accountNo.slice(-4)}</div>
                <div style="font-size:0.68rem;opacity:0.5;margin-top:0.3rem;">${new Date().toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })}</div>
                <div class="balance-actions">
                    <button class="balance-btn" onclick="app.openModal('send')">
                        <i data-lucide="arrow-up-right"></i> ${tr.send}
                    </button>
                    <button class="balance-btn" onclick="app.openModal('receive')">
                        <i data-lucide="arrow-down-left"></i> ${tr.receive}
                    </button>
                </div>
            </div>

            <!-- Quick Services -->
            <div class="services-title">${tr.services}</div>
            <div class="actions-grid">
                <div class="action-item" onclick="app.openModal('airtime')">
                    <div class="action-icon"><i data-lucide="smartphone"></i></div>
                    <span class="action-label">${tr.topup}</span>
                </div>
                <div class="action-item" onclick="app.openModal('send')">
                    <div class="action-icon"><i data-lucide="repeat"></i></div>
                    <span class="action-label">${tr.transfer}</span>
                </div>
                <div class="action-item" onclick="app.navigateTo('history')">
                    <div class="action-icon"><i data-lucide="landmark"></i></div>
                    <span class="action-label">${tr.banking}</span>
                </div>
                <div class="action-item" onclick="app.navigateTo('payments')">
                    <div class="action-icon"><i data-lucide="zap"></i></div>
                    <span class="action-label">${tr.utility}</span>
                </div>
                <div class="action-item" onclick="app.toast('${tr.gov} coming soon!')">
                    <div class="action-icon"><i data-lucide="building-2"></i></div>
                    <span class="action-label">${tr.gov}</span>
                </div>
                <div class="action-item" onclick="app.toast('${tr.travel} coming soon!')">
                    <div class="action-icon"><i data-lucide="plane"></i></div>
                    <span class="action-label">${tr.travel}</span>
                </div>
            </div>

            <!-- Recent Transactions -->
            <div class="recent-section">
                <div class="section-header">
                    <span class="section-title">Recent Transactions</span>
                    <span class="view-all" onclick="app.navigateTo('history')">See All</span>
                </div>
                <div class="transaction-list">
                    ${recentTxs.length === 0
                ? `<div style="text-align:center;padding:2rem;color:var(--text-secondary);">No transactions yet</div>`
                : recentTxs.map(tx => txRow(tx)).join('')}
                </div>
            </div>
        </div>`;
    },

    history: () => {
        const filtered = state.historyFilter === 'all'
            ? state.transactions
            : state.transactions.filter(tx => tx.type === state.historyFilter);
        return `
        <div class="view-enter">
            <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:1rem;">History</h2>
            <div class="filter-tabs">
                <button class="chip ${state.historyFilter === 'all' ? 'active' : ''}"
                    onclick="app.setFilter('all')">All</button>
                <button class="chip ${state.historyFilter === 'sent' ? 'active' : ''}"
                    onclick="app.setFilter('sent')">Sent</button>
                <button class="chip ${state.historyFilter === 'received' ? 'active' : ''}"
                    onclick="app.setFilter('received')">Received</button>
            </div>
            <div class="history-list">
                <div class="transaction-list" style="padding:0.5rem 0;">
                ${filtered.length === 0
                ? `<div style="text-align:center;padding:2rem;color:var(--text-secondary);">No transactions</div>`
                : filtered.map(tx => txRow(tx)).join('')}
                </div>
            </div>
        </div>`;
    },

    payments: () => `
        <div class="view-enter">
            <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:1rem;">Bill Payments</h2>
            <div class="payments-grid">
                <div class="action-item" onclick="app.openModal('bill', {type:'Electricity'})">
                    <div class="action-icon"><i data-lucide="zap"></i></div>
                    <span class="action-label">Electricity</span>
                </div>
                <div class="action-item" onclick="app.openModal('bill', {type:'Water'})">
                    <div class="action-icon"><i data-lucide="droplets"></i></div>
                    <span class="action-label">Water</span>
                </div>
                <div class="action-item" onclick="app.openModal('bill', {type:'Internet'})">
                    <div class="action-icon"><i data-lucide="wifi"></i></div>
                    <span class="action-label">Internet</span>
                </div>
                <div class="action-item" onclick="app.openModal('bill', {type:'TV'})">
                    <div class="action-icon"><i data-lucide="tv-2"></i></div>
                    <span class="action-label">DSTV / TV</span>
                </div>
                <div class="action-item" onclick="app.openModal('bill', {type:'Telephone'})">
                    <div class="action-icon"><i data-lucide="phone"></i></div>
                    <span class="action-label">Telephone</span>
                </div>
                <div class="action-item" onclick="app.openModal('bill', {type:'Tax'})">
                    <div class="action-icon"><i data-lucide="receipt"></i></div>
                    <span class="action-label">Tax</span>
                </div>
            </div>
        </div>`,

    notifications: () => `
        <div class="view-enter">
            <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:1rem;">Notifications</h2>
            ${state.notifications.map(n => `
                <div class="notification-card">
                    <div style="width:42px;height:42px;background:linear-gradient(135deg,#e0f2fe,#dbeafe);border-radius:50%;display:flex;align-items:center;justify-content:center;color:var(--cbe-blue);flex-shrink:0;">
                        <i data-lucide="${n.icon}" style="width:20px;height:20px;"></i>
                    </div>
                    <div style="flex:1;min-width:0;">
                        <div style="font-weight:700;font-size:0.92rem;">${n.title}</div>
                        <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:2px;">${n.body}</div>
                    </div>
                    <div style="font-size:0.72rem;color:var(--text-secondary);white-space:nowrap;">${n.time}</div>
                </div>
            `).join('')}
        </div>`,

    profile: () => {
        const tr = t[state.language];
        return `
        <div class="view-enter">
            <div class="profile-header">
                <div style="width:80px;height:80px;background:rgba(255,255,255,0.2);border-radius:50%;margin:0 auto 1rem;display:flex;align-items:center;justify-content:center;border:3px solid rgba(255,255,255,0.4);">
                    <i data-lucide="user" style="width:40px;height:40px;color:white;"></i>
                </div>
                <h2 style="color:white;font-size:1.25rem;">${state.user.name}</h2>
                <p style="color:rgba(255,255,255,0.7);font-size:0.85rem;margin-top:4px;">${state.user.accountNo}</p>
            </div>
            <div class="menu-list">
                <div class="menu-item" onclick="app.openModal('security')">
                    <i data-lucide="shield-check"></i>
                    <span>${tr.security}</span>
                    <i data-lucide="chevron-right" class="ml-auto" style="color:var(--text-secondary);"></i>
                </div>
                <div class="menu-item" onclick="app.toggleLanguage()">
                    <i data-lucide="languages"></i>
                    <span>${tr.lang}</span>
                    <i data-lucide="chevron-right" class="ml-auto" style="color:var(--text-secondary);"></i>
                </div>
                <div class="menu-item" onclick="app.openModal('receive')">
                    <i data-lucide="qr-code"></i>
                    <span>My QR Code</span>
                    <i data-lucide="chevron-right" class="ml-auto" style="color:var(--text-secondary);"></i>
                </div>
                <div class="menu-item" onclick="app.toast('Logged out')" style="color:var(--error);">
                    <i data-lucide="log-out" style="color:var(--error);"></i>
                    <span>${tr.logout}</span>
                </div>
            </div>
        </div>`;
    }
};

// ─── Transaction Row Helper ────────────────────────────────────────────────
function txRow(tx) {
    return `
    <div class="transaction-item">
        <div class="tx-icon" style="background:${tx.type === 'sent' ? '#fef2f2' : '#f0fdf4'};color:${tx.type === 'sent' ? 'var(--error)' : 'var(--success)'};">
            <i data-lucide="${tx.icon}"></i>
        </div>
        <div class="tx-details">
            <div class="tx-name">${tx.name}</div>
            <div class="tx-date">${tx.date}</div>
        </div>
        <div class="tx-amount ${tx.type}">${tx.amount > 0 ? '+' : ''}ETB ${Math.abs(tx.amount).toFixed(2)}</div>
    </div>`;
}

// ─── Modal Templates ──────────────────────────────────────────────────────
const modals = {

    send: () => `
        <div class="modal-content">
            <button class="btn-close" onclick="app.closeModal()"><i data-lucide="x"></i></button>
            <h2 style="font-size:1.2rem;font-weight:700;margin-bottom:1.5rem;">Send Money</h2>
            <div class="form-group">
                <label class="form-label">Recipient Phone / Account No.</label>
                <input type="text" class="form-input" id="send-to-input" placeholder="0911... or 1000..." autocomplete="off">
            </div>
            <div class="form-group">
                <label class="form-label">Amount (ETB)</label>
                <input type="number" class="form-input" id="tx-amount-input" placeholder="0.00" min="1">
            </div>
            <div class="form-group">
                <label class="form-label">Note (Optional)</label>
                <input type="text" class="form-input" placeholder="e.g. For lunch...">
            </div>
            <button class="btn-primary" id="send-btn" onclick="app.handleTransaction('send')">
                <i data-lucide="send"></i> Confirm Transfer
            </button>
        </div>`,

    receive: () => `
        <div class="modal-content" style="text-align:center;">
            <button class="btn-close" style="background:#f1f5f9;color:var(--text-primary);" onclick="app.closeModal()">
                <i data-lucide="x"></i>
            </button>
            <h2 style="font-size:1.2rem;font-weight:700;margin-bottom:0.5rem;">Receive Money</h2>
            <p style="font-size:0.82rem;color:var(--text-secondary);margin-bottom:1rem;">Scan to send money to this account</p>
            <div class="qr-box">
                ${generateQRSVG()}
            </div>
            <p style="font-weight:700;font-family:monospace;font-size:1.05rem;letter-spacing:1px;margin:0.75rem 0;">
                ${state.user.accountNo}
            </p>
            <p style="font-size:0.82rem;color:var(--text-secondary);">${state.user.name}</p>
            <div style="display:flex;gap:12px;margin-top:1.25rem;">
                <button class="btn-primary" style="flex:1;background:#f1f5f9;color:var(--text-primary);" onclick="app.copyAccount()">
                    <i data-lucide="copy"></i> Copy Number
                </button>
                <button class="btn-primary" style="flex:1;" onclick="app.toast('Share coming soon!')">
                    <i data-lucide="share-2"></i> Share
                </button>
            </div>
        </div>`,

    bill: (data) => `
        <div class="modal-content">
            <button class="btn-close" style="background:#f1f5f9;color:var(--text-primary);" onclick="app.closeModal()">
                <i data-lucide="x"></i>
            </button>
            <h2 style="font-size:1.2rem;font-weight:700;margin-bottom:1.25rem;">Pay ${data.type}</h2>
            <div class="form-group">
                <label class="form-label">Customer Number</label>
                <input type="text" class="form-input" id="bill-id-input" placeholder="e.g. 12345678" autocomplete="off">
            </div>
            <div id="bill-details" class="bill-details-card hidden">
                <div class="bill-row">
                    <span style="color:var(--text-secondary);">Customer</span>
                    <span style="font-weight:600;">Ephrem T.</span>
                </div>
                <div class="bill-row">
                    <span style="color:var(--text-secondary);">Service</span>
                    <span style="font-weight:600;">${data.type}</span>
                </div>
                <div class="bill-row" style="border-top:1px solid #e2e8f0;margin-top:0.5rem;padding-top:0.5rem;">
                    <span style="color:var(--text-secondary);">Amount Due</span>
                    <span style="font-weight:700;color:var(--cbe-blue);font-size:1rem;">ETB 450.00</span>
                </div>
            </div>
            <button class="btn-primary" id="bill-action-btn" onclick="app.fetchBill()">
                <i data-lucide="search"></i> Fetch Bill
            </button>
        </div>`,

    airtime: () => `
        <div class="modal-content">
            <button class="btn-close" style="background:#f1f5f9;color:var(--text-primary);" onclick="app.closeModal()">
                <i data-lucide="x"></i>
            </button>
            <h2 style="font-size:1.2rem;font-weight:700;margin-bottom:1.25rem;">Buy Airtime</h2>
            <div class="form-group">
                <label class="form-label">Phone Number</label>
                <input type="text" class="form-input" placeholder="09..." autocomplete="off">
            </div>
            <div class="form-group">
                <label class="form-label">Amount (ETB)</label>
                <input type="number" class="form-input" id="airtime-amount" placeholder="25, 50, 100...">
            </div>
            <div style="display:flex;gap:8px;margin-bottom:1.25rem;">
                ${[25, 50, 100, 200].map(a => `
                    <button onclick="document.getElementById('airtime-amount').value='${a}'" 
                        style="flex:1;padding:8px;border-radius:10px;border:1.5px solid #e2e8f0;background:white;font-weight:600;cursor:pointer;font-size:0.85rem;">
                        ${a}
                    </button>`).join('')}
            </div>
            <button class="btn-primary" id="airtime-btn" onclick="app.handleTransaction('airtime')">
                <i data-lucide="smartphone"></i> Buy Now
            </button>
        </div>`,

    security: () => `
        <div class="modal-content" style="text-align:center;">
            <button class="btn-close" style="background:#f1f5f9;color:var(--text-primary);" onclick="app.closeModal()">
                <i data-lucide="x"></i>
            </button>
            <div style="width:64px;height:64px;background:linear-gradient(135deg,var(--cbe-blue),var(--cbe-purple));border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;">
                <i data-lucide="shield-check" style="width:32px;height:32px;color:white;"></i>
            </div>
            <h2 style="font-size:1.15rem;font-weight:700;margin-bottom:0.3rem;">Security & PIN</h2>
            <p style="font-size:0.82rem;color:var(--text-secondary);margin-bottom:0.5rem;">Enter your 4-digit PIN</p>
            <div class="pin-dots">
                <div class="pin-dot" id="pin-0"></div>
                <div class="pin-dot" id="pin-1"></div>
                <div class="pin-dot" id="pin-2"></div>
                <div class="pin-dot" id="pin-3"></div>
            </div>
            <p id="pin-hint" style="font-size:0.78rem;color:var(--text-secondary);min-height:18px;margin-bottom:0.5rem;"></p>
            <div class="pin-keypad">
                ${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', '0', '⌫'].map(k => `
                    <button class="pin-key" onclick="app.pinKey('${k}')">${k}</button>
                `).join('')}
            </div>
        </div>`,

    success: (type) => `
        <div class="modal-content" style="padding:0;overflow:hidden;">
            <div class="success-modal-header">
                <div style="background:white;color:#5cb85c;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                    <i data-lucide="check" style="width:24px;height:24px;"></i>
                </div>
                <div>
                    <h2 style="font-size:1.1rem;font-weight:700;">Transaction Successful!</h2>
                    <p style="font-size:0.78rem;opacity:0.9;">Your payment has been processed</p>
                </div>
                <button class="btn-close" onclick="app.closeModal()"><i data-lucide="x"></i></button>
            </div>
            <div style="padding:1.5rem;">
                <div style="background:#f8fafc;border-radius:14px;padding:1.25rem;margin-bottom:1rem;font-size:0.88rem;line-height:1.7;color:var(--text-primary);">
                    <strong>ETB ${window.lastAmount || '0.00'}</strong> debited from 
                    <strong>${state.user.name.toUpperCase()}</strong> for 
                    <strong>${String(type).toUpperCase()}</strong> via Mobile Banking on 
                    ${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}.
                    <br>Ref: <strong>FT${Date.now().toString().slice(-10)}</strong>
                </div>
                <div class="cbe-brand-footer">
                    <img src="/assets/logo.png" style="height:40px;width:40px;object-fit:contain;">
                    <div>
                        <div style="font-weight:700;font-size:0.82rem;color:var(--cbe-blue);">Commercial Bank of Ethiopia</div>
                        <div style="font-size:0.72rem;color:var(--text-secondary);">The Bank You Can Always Rely On!</div>
                    </div>
                </div>
                <button class="btn-primary" onclick="app.closeModal()" style="margin-top:1.25rem;">Done</button>
            </div>
        </div>`
};

// ─── Toast ────────────────────────────────────────────────────────────────
function showToast(msg) {
    let existing = document.getElementById('toast-msg');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'toast-msg';
    toast.textContent = msg;
    Object.assign(toast.style, {
        position: 'fixed', bottom: '80px', left: '50%', transform: 'translateX(-50%)',
        background: '#1e293b', color: 'white', padding: '10px 20px', borderRadius: '24px',
        fontSize: '0.85rem', fontWeight: '600', zIndex: '9999', boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        animation: 'fadeIn 0.2s ease'
    });
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

// ─── PIN State ────────────────────────────────────────────────────────────
let pinBuffer = '';

// ─── App Controller ───────────────────────────────────────────────────────
const app = {
    init() {
        // Splash screen fade
        setTimeout(() => {
            const splash = document.getElementById('splash');
            if (splash) {
                splash.style.opacity = '0';
                setTimeout(() => splash.style.display = 'none', 500);
            }
        }, 2200);

        this.render();
        this.setupEventListeners();
    },

    render() {
        const container = document.getElementById('view-container');
        if (!views[state.currentView]) return;
        container.innerHTML = views[state.currentView]();

        document.querySelectorAll('.nav-item').forEach(nav => {
            nav.classList.toggle('active', nav.dataset.view === state.currentView);
        });

        createIcons({ icons });
        this.attachViewListeners();
    },

    attachViewListeners() {
        if (state.currentView === 'home') {
            document.getElementById('toggle-balance')?.addEventListener('click', () => {
                state.isBalanceVisible = !state.isBalanceVisible;
                this.render();
            });
        }
    },

    navigateTo(view) {
        state.currentView = view;
        this.render();
    },

    setFilter(filter) {
        state.historyFilter = filter;
        this.render();
    },

    openModal(type, data = {}) {
        const modal = document.getElementById('modal-container');
        if (!modals[type]) return;
        modal.innerHTML = modals[type](data);
        modal.classList.remove('hidden');
        createIcons({ icons });
        // init pin buffer if security modal
        if (type === 'security') { pinBuffer = ''; }
    },

    closeModal() {
        const modal = document.getElementById('modal-container');
        modal.innerHTML = '';
        modal.classList.add('hidden');
        pinBuffer = '';
    },

    fetchBill() {
        const btn = document.getElementById('bill-action-btn');
        const details = document.getElementById('bill-details');
        const input = document.getElementById('bill-id-input');
        if (!input.value.trim()) { showToast('Please enter a customer number'); return; }
        btn.innerHTML = '<span class="spinner"></span> Searching...';
        btn.disabled = true;
        setTimeout(() => {
            details.classList.remove('hidden');
            btn.innerHTML = '<i data-lucide="credit-card"></i> Pay ETB 450.00';
            btn.disabled = false;
            btn.onclick = () => this.handleTransaction('bill');
            createIcons({ icons });
        }, 1300);
    },

    handleTransaction(type) {
        const amountInput = document.getElementById('tx-amount-input')
            || document.getElementById('airtime-amount')
            || { value: '450.00' };
        const amount = parseFloat(amountInput.value) || 450.00;
        if (amount <= 0) { showToast('Please enter a valid amount'); return; }
        if (amount > state.balance) { showToast('Insufficient balance'); return; }

        window.lastAmount = amount.toFixed(2);

        const btn = document.querySelector('.modal-content .btn-primary');
        if (btn) {
            btn.innerHTML = '<span class="spinner"></span> Processing...';
            btn.disabled = true;
        }

        setTimeout(() => {
            // Add to transaction history
            state.transactions.unshift({
                id: Date.now(),
                name: type === 'airtime' ? 'Airtime Purchase'
                    : type === 'bill' ? 'Bill Payment'
                        : 'Money Transfer',
                date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
                    + ', ' + new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
                amount: -amount,
                type: 'sent',
                icon: type === 'airtime' ? 'smartphone' : type === 'bill' ? 'zap' : 'repeat'
            });
            state.balance -= amount;

            this.openModal('success', type);
            // Re-render bg to update balance
            this.render();
        }, 1500);
    },

    toggleLanguage() {
        state.language = state.language === 'EN' ? 'AM' : 'EN';
        this.render();
    },

    copyAccount() {
        navigator.clipboard?.writeText(state.user.accountNo)
            .then(() => showToast('Account number copied!'))
            .catch(() => showToast('Copy not supported'));
    },

    toast(msg) {
        showToast(msg);
    },

    pinKey(key) {
        if (key === '⌫') {
            pinBuffer = pinBuffer.slice(0, -1);
        } else if (key === '') {
            return;
        } else if (pinBuffer.length < 4) {
            pinBuffer += key;
        }
        // Update dots
        for (let i = 0; i < 4; i++) {
            const dot = document.getElementById(`pin-${i}`);
            if (dot) dot.classList.toggle('filled', i < pinBuffer.length);
        }
        // Check PIN on 4 digits
        if (pinBuffer.length === 4) {
            setTimeout(() => {
                const hint = document.getElementById('pin-hint');
                if (pinBuffer === '1234') { // demo PIN
                    if (hint) { hint.textContent = '✅ PIN Verified!'; hint.style.color = 'var(--success)'; }
                    setTimeout(() => { showToast('PIN verified successfully'); this.closeModal(); }, 700);
                } else {
                    if (hint) { hint.textContent = '❌ Incorrect PIN. Try again.'; hint.style.color = 'var(--error)'; }
                    setTimeout(() => {
                        pinBuffer = '';
                        for (let i = 0; i < 4; i++) {
                            const dot = document.getElementById(`pin-${i}`);
                            if (dot) dot.classList.remove('filled');
                        }
                        if (hint) { hint.textContent = ''; }
                    }, 1000);
                }
            }, 200);
        }
    },

    setupEventListeners() {
        document.getElementById('notification-btn').onclick = () => {
            const badge = document.querySelector('.badge');
            if (badge) badge.style.display = 'none';
            this.navigateTo('notifications');
        };

        document.querySelectorAll('.nav-item').forEach(nav => {
            nav.addEventListener('click', (e) => {
                e.preventDefault();
                this.navigateTo(nav.dataset.view);
            });
        });

        document.getElementById('modal-container').addEventListener('click', (e) => {
            if (e.target.id === 'modal-container') this.closeModal();
        });
    }
};

window.app = app;
document.addEventListener('DOMContentLoaded', () => app.init());
