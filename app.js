// DSP AI Dashboard Application

// ==================== App State ====================
const state = {
    currentPage: 'dashboard',
    selectedDriver: null,
    selectedVehicle: null,
    filters: {
        drivers: 'all',
        vehicles: 'all',
        operations: 'table'
    }
};

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', () => {
    initRouter();
    initNavigation();
    initModal();
    initSlidePanel();
    initSearch();
    updateDate();

    // Load initial page
    const hash = window.location.hash || '#/dashboard';
    navigateTo(hash.replace('#/', ''));
});

// ==================== Router ====================
function initRouter() {
    window.addEventListener('hashchange', () => {
        const page = window.location.hash.replace('#/', '') || 'dashboard';
        navigateTo(page);
    });
}

function navigateTo(page) {
    state.currentPage = page;

    // Update nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });

    // Update title
    const titles = {
        dashboard: 'Dashboard',
        drivers: 'DA Management',
        operations: 'Operations',
        fleet: 'Fleet Management',
        finance: 'Finance',
        compliance: 'Compliance'
    };
    document.getElementById('pageTitle').textContent = titles[page] || 'Dashboard';

    // Render page
    renderPage(page);

    // Close mobile sidebar
    document.getElementById('sidebar').classList.remove('open');
}

// ==================== Navigation ====================
function initNavigation() {
    // Mobile menu toggle
    document.getElementById('menuToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.add('open');
    });

    document.getElementById('sidebarClose').addEventListener('click', () => {
        document.getElementById('sidebar').classList.remove('open');
    });

    // Notification button
    document.getElementById('notificationBtn').addEventListener('click', () => {
        showModal('Notifications', renderNotificationsModal());
    });
}

function updateDate() {
    const now = new Date();
    const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', options);
}

// ==================== Page Renderer ====================
function renderPage(page) {
    const content = document.getElementById('content');

    switch(page) {
        case 'dashboard':
            content.innerHTML = renderDashboard();
            initDashboardInteractions();
            break;
        case 'drivers':
            content.innerHTML = renderDrivers();
            initDriverInteractions();
            break;
        case 'operations':
            content.innerHTML = renderOperations();
            initOperationsInteractions();
            break;
        case 'fleet':
            content.innerHTML = renderFleet();
            initFleetInteractions();
            break;
        case 'finance':
            content.innerHTML = renderFinance();
            initFinanceInteractions();
            break;
        case 'compliance':
            content.innerHTML = renderCompliance();
            initComplianceInteractions();
            break;
        default:
            content.innerHTML = renderDashboard();
            initDashboardInteractions();
    }
}

// ==================== Dashboard Page ====================
function renderDashboard() {
    const { kpis, alerts } = mockData;

    return `
        <div class="kpi-grid">
            ${renderKPICard('routes', 'Today\'s Routes', kpis.routes.current, kpis.routes.total, 'On Track', 'success', kpis.routes.trend)}
            ${renderKPICard('drivers', 'Driver Availability', kpis.drivers.available, kpis.drivers.total, `${kpis.drivers.calloffs} Call-offs`, 'warning', kpis.drivers.trend)}
            ${renderKPICard('fleet', 'Fleet Health', kpis.fleet.healthy, kpis.fleet.total, 'Good', 'success', kpis.fleet.trend)}
            ${renderKPICard('revenue', 'Weekly Revenue', formatCurrency(kpis.revenue.current), formatCurrency(kpis.revenue.target), `${kpis.revenue.margin}% Margin`, 'success', kpis.revenue.trend)}
        </div>

        <div class="grid-2">
            <div class="alerts-section">
                <div class="alerts-header">
                    <h3 class="alerts-title">Active Alerts</h3>
                    <span class="alerts-count" id="alertCount">${alerts.length}</span>
                </div>
                <div class="alerts-list" id="alertsList">
                    ${alerts.map(alert => renderAlertItem(alert)).join('')}
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Quick Actions</h3>
                </div>
                <div class="grid-2" style="gap: 0.75rem;">
                    <button class="btn btn-secondary" onclick="navigateTo('operations')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                        View Schedule
                    </button>
                    <button class="btn btn-secondary" onclick="navigateTo('drivers')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                        Manage Drivers
                    </button>
                    <button class="btn btn-secondary" onclick="navigateTo('fleet')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5a1 1 0 0 1-1 1h-1"/></svg>
                        Fleet Status
                    </button>
                    <button class="btn btn-secondary" onclick="navigateTo('finance')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                        Finance
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderKPICard(id, label, value, total, badge, badgeType, trend) {
    const isRevenue = id === 'revenue';
    return `
        <div class="kpi-card" data-kpi="${id}">
            <div class="kpi-header">
                <span class="kpi-label">${label}</span>
                <span class="kpi-badge ${badgeType}">${badge}</span>
            </div>
            <div class="kpi-value">${value}${!isRevenue ? `<span>/${total}</span>` : ''}</div>
            <div class="kpi-trend">
                ${trend.map((v, i) => `<div class="bar" style="height: ${v}%"></div>`).join('')}
            </div>
        </div>
    `;
}

function renderAlertItem(alert) {
    const icons = {
        truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 3v5a1 1 0 0 1-1 1h-1"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
        user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>',
        dollar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
        shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
        chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>'
    };

    return `
        <div class="alert-item ${alert.type}" data-alert-id="${alert.id}">
            <div class="alert-icon">${icons[alert.icon] || icons.chart}</div>
            <div class="alert-content">
                <div class="alert-title">${alert.title}</div>
                <div class="alert-time">${alert.time}</div>
            </div>
            <button class="alert-action" onclick="handleAlertAction(${alert.id}, '${alert.action}')">${alert.action}</button>
            <button class="alert-dismiss" onclick="dismissAlert(${alert.id})">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
        </div>
    `;
}

function initDashboardInteractions() {
    // KPI card click
    document.querySelectorAll('.kpi-card').forEach(card => {
        card.addEventListener('click', () => {
            const kpi = card.dataset.kpi;
            const routes = { routes: 'operations', drivers: 'drivers', fleet: 'fleet', revenue: 'finance' };
            navigateTo(routes[kpi]);
        });
    });
}

function dismissAlert(id) {
    const alertEl = document.querySelector(`[data-alert-id="${id}"]`);
    if (alertEl) {
        alertEl.style.opacity = '0';
        alertEl.style.transform = 'translateX(-20px)';
        setTimeout(() => {
            alertEl.remove();
            const count = document.querySelectorAll('.alert-item').length;
            document.getElementById('alertCount').textContent = count;
            document.getElementById('notificationCount').textContent = count;
        }, 200);
    }
}

function handleAlertAction(id, action) {
    const alert = mockData.alerts.find(a => a.id === id);
    if (!alert) return;

    showToast('success', `${action} action initiated for: ${alert.title}`);

    // Navigate based on alert type
    if (alert.icon === 'truck') navigateTo('fleet');
    else if (alert.icon === 'user') navigateTo('drivers');
    else if (alert.icon === 'dollar') navigateTo('finance');
    else if (alert.icon === 'shield') navigateTo('compliance');
}

// ==================== Drivers Page ====================
function renderDrivers() {
    const { drivers, interventions, pipeline } = mockData;

    return `
        <div class="page-header">
            <div class="page-header-row">
                <div>
                    <p class="page-subtitle">Manage driver lifecycle from hiring to retention</p>
                </div>
                <div class="filters">
                    <button class="filter-btn active" data-filter="all">All</button>
                    <button class="filter-btn" data-filter="high">High Risk</button>
                    <button class="filter-btn" data-filter="medium">Medium Risk</button>
                    <button class="filter-btn" data-filter="low">Low Risk</button>
                </div>
            </div>
        </div>

        <div class="pipeline">
            <div class="pipeline-stage">
                <div class="pipeline-count">${pipeline.screening.count}</div>
                <div class="pipeline-label">Screening</div>
            </div>
            <div class="pipeline-stage">
                <div class="pipeline-count">${pipeline.interview.count}</div>
                <div class="pipeline-label">Interview</div>
            </div>
            <div class="pipeline-stage">
                <div class="pipeline-count">${pipeline.onboarding.count}</div>
                <div class="pipeline-label">Onboarding</div>
            </div>
            <div class="pipeline-stage">
                <div class="pipeline-count">${pipeline.active.count}</div>
                <div class="pipeline-label">Active</div>
            </div>
        </div>

        <div class="grid-2">
            <div>
                <div class="card-header" style="margin-bottom: 1rem;">
                    <h3 class="card-title">Driver Risk Assessment</h3>
                </div>
                <div class="driver-list" id="driverList">
                    ${drivers.map(driver => renderDriverCard(driver)).join('')}
                </div>
            </div>

            <div class="intervention-panel">
                <h3>Recommended Interventions</h3>
                <p class="page-subtitle" style="margin-bottom: 1rem;">For high-risk drivers</p>
                <div class="intervention-list">
                    ${interventions.map(int => renderInterventionItem(int)).join('')}
                </div>
            </div>
        </div>
    `;
}

function renderDriverCard(driver) {
    return `
        <div class="driver-card ${driver.riskLevel}-risk" data-driver-id="${driver.id}">
            <div class="driver-avatar">${driver.initials}</div>
            <div class="driver-info">
                <div class="driver-name">${driver.name}</div>
                <div class="driver-meta">${driver.tenure} | ${driver.routes} routes</div>
            </div>
            <div class="risk-meter">
                <svg viewBox="0 0 36 36" class="risk-ring">
                    <path class="bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                    <path class="fill ${driver.riskLevel}" stroke-dasharray="${driver.risk}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                </svg>
                <span class="risk-value ${driver.riskLevel}">${driver.risk}%</span>
            </div>
        </div>
    `;
}

function renderInterventionItem(intervention) {
    const icons = {
        message: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
        route: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8l4 4-4 4M8 12h8"/></svg>',
        award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"/><path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12"/></svg>',
        calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>'
    };

    return `
        <div class="intervention-item" onclick="handleIntervention('${intervention.title}')">
            <div class="intervention-icon">${icons[intervention.icon] || icons.message}</div>
            <div class="intervention-content">
                <div class="intervention-title">${intervention.title}</div>
                <div class="intervention-desc">${intervention.desc}</div>
            </div>
        </div>
    `;
}

function initDriverInteractions() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterDrivers(btn.dataset.filter);
        });
    });

    // Driver card click
    document.querySelectorAll('.driver-card').forEach(card => {
        card.addEventListener('click', () => {
            const driverId = parseInt(card.dataset.driverId);
            showDriverPanel(driverId);
        });
    });
}

function filterDrivers(filter) {
    const cards = document.querySelectorAll('.driver-card');
    cards.forEach(card => {
        if (filter === 'all') {
            card.style.display = 'flex';
        } else {
            const hasRisk = card.classList.contains(`${filter}-risk`);
            card.style.display = hasRisk ? 'flex' : 'none';
        }
    });
}

function showDriverPanel(driverId) {
    const driver = mockData.drivers.find(d => d.id === driverId);
    if (!driver) return;

    const content = `
        <div style="text-align: center; margin-bottom: 1.5rem;">
            <div class="driver-avatar" style="width: 80px; height: 80px; font-size: 1.5rem; margin: 0 auto 1rem;">${driver.initials}</div>
            <h3 style="margin-bottom: 0.25rem;">${driver.name}</h3>
            <p style="color: var(--muted); font-size: 0.875rem;">${driver.tenure} tenure</p>
        </div>

        <div class="risk-meter" style="width: 100px; height: 100px; margin: 0 auto 1.5rem;">
            <svg viewBox="0 0 36 36" class="risk-ring">
                <path class="bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                <path class="fill ${driver.riskLevel}" stroke-dasharray="${driver.risk}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
            </svg>
            <span class="risk-value ${driver.riskLevel}" style="font-size: 1.25rem;">${driver.risk}%</span>
        </div>

        <div class="card" style="margin-bottom: 1rem;">
            <h4 style="margin-bottom: 0.75rem;">Contact Info</h4>
            <div class="stat-row"><span>Phone</span><span>${driver.phone}</span></div>
            <div class="stat-row"><span>Email</span><span style="font-size: 0.75rem;">${driver.email}</span></div>
            <div class="stat-row"><span>Preferred Area</span><span>${driver.preferredArea}</span></div>
        </div>

        <div class="card" style="margin-bottom: 1rem;">
            <h4 style="margin-bottom: 0.75rem;">Performance</h4>
            <div class="stat-row"><span>Performance Score</span><span>${driver.performance}%</span></div>
            <div class="stat-row"><span>Total Routes</span><span>${driver.routes}</span></div>
            <div class="stat-row"><span>Hire Date</span><span>${driver.hireDate}</span></div>
        </div>

        <button class="btn btn-primary" style="width: 100%;" onclick="handleIntervention('Schedule 1:1 with ${driver.name}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            Schedule Check-in
        </button>
    `;

    showSlidePanel(`Driver Details`, content);
}

function handleIntervention(title) {
    showToast('success', `Intervention initiated: ${title}`);
    closeSlidePanel();
}

// ==================== Operations Page ====================
function renderOperations() {
    const { schedules, opsStats, routeMarkers } = mockData;

    return `
        <div class="page-header">
            <div class="page-header-row">
                <p class="page-subtitle">Intelligent scheduling and real-time monitoring</p>
                <div class="view-toggle">
                    <button class="view-toggle-btn active" data-view="table">Table</button>
                    <button class="view-toggle-btn" data-view="map">Map</button>
                </div>
            </div>
        </div>

        <div class="grid-2">
            <div id="opsMainView">
                ${renderScheduleTable(schedules)}
            </div>

            <div>
                <div class="stats-sidebar">
                    <div class="stat-card">
                        <span class="stat-label">Active Routes</span>
                        <span class="stat-value">${opsStats.activeRoutes.current}<span style="font-size: 0.875rem; color: var(--muted);">/${opsStats.activeRoutes.total}</span></span>
                    </div>
                    <div class="stat-card">
                        <span class="stat-label">On Pace</span>
                        <span class="stat-value success">${opsStats.onPace}</span>
                    </div>
                    <div class="stat-card">
                        <span class="stat-label">At Risk</span>
                        <span class="stat-value warning">${opsStats.atRisk}</span>
                    </div>
                    <div class="stat-card">
                        <span class="stat-label">Needs Rescue</span>
                        <span class="stat-value danger">${opsStats.needsRescue}</span>
                    </div>
                </div>

                <div class="rescue-panel" style="margin-top: 1rem;">
                    <div class="rescue-title">Rescue Recommended</div>
                    <div class="rescue-info">RT-055 behind by 23 stops</div>
                    <button class="btn btn-danger" style="width: 100%;" onclick="handleRescue()">Dispatch Rescue</button>
                </div>
            </div>
        </div>
    `;
}

function renderScheduleTable(schedules) {
    return `
        <div class="schedule-container">
            <div class="schedule-header">
                <span>Today's Schedule</span>
                <button class="ai-btn" onclick="generateSchedule()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                    AI Generate
                </button>
            </div>
            <div class="table-container">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Driver</th>
                            <th>Route</th>
                            <th>Packages</th>
                            <th>Match</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody id="scheduleBody">
                        ${schedules.map(s => `
                            <tr class="${s.status === 'pending' ? 'highlight' : ''}">
                                <td><span class="cell-with-avatar"><span class="mini-avatar">${s.initials}</span>${s.driver}</span></td>
                                <td>${s.route}</td>
                                <td>${s.packages}</td>
                                <td><span class="match ${s.match >= 90 ? 'high' : s.match >= 80 ? 'medium' : 'low'}">${s.match}%</span></td>
                                <td><span class="status ${s.status}">${s.status === 'confirmed' ? 'Confirmed' : 'Pending'}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            <div class="schedule-footer">
                <div class="check-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M20 6L9 17l-5-5"/></svg> Optimized for commute</div>
                <div class="check-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M20 6L9 17l-5-5"/></svg> Route familiarity</div>
                <div class="check-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M20 6L9 17l-5-5"/></svg> Labor compliance</div>
            </div>
        </div>
    `;
}

function renderMapView() {
    const { routeMarkers } = mockData;

    return `
        <div class="map-container">
            <div class="map-grid"></div>
            ${routeMarkers.map(m => `
                <div class="route-marker" style="left: ${m.x}%; top: ${m.y}%;">
                    <div class="marker-dot ${m.status}"></div>
                    <div class="marker-popup">
                        <strong>${m.driver}</strong><br>
                        Progress: ${m.progress}%
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function initOperationsInteractions() {
    // View toggle
    document.querySelectorAll('.view-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.view-toggle-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const view = btn.dataset.view;
            const mainView = document.getElementById('opsMainView');

            if (view === 'map') {
                mainView.innerHTML = renderMapView();
            } else {
                mainView.innerHTML = renderScheduleTable(mockData.schedules);
            }
        });
    });
}

function generateSchedule() {
    const btn = document.querySelector('.ai-btn');
    btn.innerHTML = '<span class="spinner" style="width: 14px; height: 14px; border-width: 2px;"></span> Generating...';
    btn.disabled = true;

    setTimeout(() => {
        btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M20 6L9 17l-5-5"/></svg> Generated!';
        showToast('success', 'AI schedule generated successfully!');

        setTimeout(() => {
            btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg> AI Generate';
            btn.disabled = false;
        }, 2000);
    }, 1500);
}

function handleRescue() {
    showToast('success', 'Rescue dispatched for RT-055');
}

// ==================== Fleet Page ====================
function renderFleet() {
    const { vehicles, maintenance } = mockData;

    return `
        <div class="page-header">
            <div class="page-header-row">
                <p class="page-subtitle">Predictive maintenance and vehicle health monitoring</p>
                <div class="filters">
                    <button class="filter-btn active" data-filter="all">All</button>
                    <button class="filter-btn" data-filter="healthy">Healthy</button>
                    <button class="filter-btn" data-filter="warning">Attention</button>
                    <button class="filter-btn" data-filter="critical">Critical</button>
                </div>
            </div>
        </div>

        <div class="vehicle-grid" id="vehicleGrid">
            ${vehicles.map(v => renderVehicleCard(v)).join('')}
        </div>

        <div class="card" style="margin-top: 1.5rem;">
            <div class="card-header">
                <h3 class="card-title">Scheduled Maintenance</h3>
            </div>
            <div class="table-container">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Vehicle</th>
                            <th>Type</th>
                            <th>Scheduled</th>
                            <th>Status</th>
                            <th>Priority</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${maintenance.map(m => `
                            <tr>
                                <td><strong>${m.vehicle}</strong></td>
                                <td>${m.type}</td>
                                <td>${m.scheduled}</td>
                                <td><span class="status ${m.status === 'Scheduled' ? 'confirmed' : m.status === 'In Progress' ? 'in-progress' : 'pending'}">${m.status}</span></td>
                                <td><span class="kpi-badge ${m.priority === 'critical' ? 'danger' : m.priority === 'high' ? 'warning' : 'success'}">${m.priority}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderVehicleCard(vehicle) {
    const statusClass = vehicle.status === 'healthy' ? '' : vehicle.status;
    return `
        <div class="vehicle-card ${statusClass}" data-vehicle-id="${vehicle.id}">
            <div class="vehicle-header">
                <span class="vehicle-id">${vehicle.id}</span>
                <span class="health-badge ${vehicle.status}">${vehicle.status === 'healthy' ? 'Healthy' : vehicle.status === 'warning' ? 'Attention' : 'Critical'}</span>
            </div>
            <div class="health-ring-container">
                <svg viewBox="0 0 36 36" class="health-ring">
                    <path class="bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                    <path class="fill ${vehicle.status}" stroke-dasharray="${vehicle.health}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                </svg>
                <span class="health-value">${vehicle.health}</span>
            </div>
            <div class="vehicle-stats">
                <div class="stat-row"><span>Miles</span><span>${vehicle.miles.toLocaleString()}</span></div>
                <div class="stat-row ${vehicle.issues.length ? 'warning' : ''}"><span>Next Service</span><span>${vehicle.nextService}</span></div>
                ${vehicle.issues.map(issue => `<div class="stat-row ${vehicle.status}">${issue}</div>`).join('')}
            </div>
        </div>
    `;
}

function initFleetInteractions() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterVehicles(btn.dataset.filter);
        });
    });

    // Vehicle card click
    document.querySelectorAll('.vehicle-card').forEach(card => {
        card.addEventListener('click', () => {
            const vehicleId = card.dataset.vehicleId;
            showVehicleModal(vehicleId);
        });
    });
}

function filterVehicles(filter) {
    const cards = document.querySelectorAll('.vehicle-card');
    cards.forEach(card => {
        if (filter === 'all') {
            card.style.display = 'block';
        } else {
            const vehicle = mockData.vehicles.find(v => v.id === card.dataset.vehicleId);
            card.style.display = vehicle.status === filter ? 'block' : 'none';
        }
    });
}

function showVehicleModal(vehicleId) {
    const vehicle = mockData.vehicles.find(v => v.id === vehicleId);
    if (!vehicle) return;

    const content = `
        <div style="text-align: center; margin-bottom: 1.5rem;">
            <div class="health-ring-container" style="width: 100px; height: 100px; margin: 0 auto 1rem;">
                <svg viewBox="0 0 36 36" class="health-ring">
                    <path class="bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                    <path class="fill ${vehicle.status}" stroke-dasharray="${vehicle.health}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                </svg>
                <span class="health-value" style="font-size: 1.5rem;">${vehicle.health}</span>
            </div>
            <h3>${vehicle.id}</h3>
            <span class="health-badge ${vehicle.status}">${vehicle.status === 'healthy' ? 'Healthy' : vehicle.status === 'warning' ? 'Attention Required' : 'Critical'}</span>
        </div>

        <div class="card" style="margin-bottom: 1rem;">
            <div class="stat-row"><span>Total Miles</span><span>${vehicle.miles.toLocaleString()}</span></div>
            <div class="stat-row"><span>Next Service</span><span>${vehicle.nextService}</span></div>
            <div class="stat-row"><span>Assigned Driver</span><span>${vehicle.driver}</span></div>
        </div>

        ${vehicle.issues.length ? `
            <div class="card" style="margin-bottom: 1rem; border-left: 3px solid var(--${vehicle.status === 'critical' ? 'danger' : 'warning'});">
                <h4 style="color: var(--${vehicle.status === 'critical' ? 'danger' : 'warning'}); margin-bottom: 0.75rem;">Issues Detected</h4>
                ${vehicle.issues.map(issue => `<div class="stat-row ${vehicle.status}">${issue}</div>`).join('')}
            </div>
        ` : ''}

        <button class="btn btn-primary" style="width: 100%;" onclick="scheduleMaintenance('${vehicle.id}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
            Schedule Maintenance
        </button>
    `;

    showModal(`Vehicle Details`, content);
}

function scheduleMaintenance(vehicleId) {
    showToast('success', `Maintenance scheduled for ${vehicleId}`);
    closeModal();
}

// ==================== Finance Page ====================
function renderFinance() {
    const { finance } = mockData;
    const { reconciliation, discrepancies, pl } = finance;

    return `
        <div class="page-header">
            <p class="page-subtitle">Automated reconciliation and real-time P&L visibility</p>
        </div>

        <div class="grid-2">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Payment Reconciliation</h3>
                    <span class="status ${reconciliation.discrepancy > 0 ? 'pending' : 'confirmed'}">${reconciliation.discrepancy > 0 ? 'Discrepancy Found' : 'Matched'}</span>
                </div>

                <div class="recon-summary">
                    <div class="recon-row">
                        <span>Statement Total</span>
                        <span class="recon-amount">${formatCurrency(reconciliation.statementTotal)}</span>
                    </div>
                    <div class="recon-row">
                        <span>Calculated Total</span>
                        <span class="recon-amount">${formatCurrency(reconciliation.calculatedTotal)}</span>
                    </div>
                    <div class="recon-row discrepancy">
                        <span>Discrepancy</span>
                        <span class="recon-amount warning">${formatCurrency(reconciliation.discrepancy)}</span>
                    </div>
                </div>

                ${reconciliation.discrepancy > 0 ? `
                    <div class="discrepancy-box">
                        <div class="disc-header">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                            Discrepancy Found - Week ${reconciliation.week}
                        </div>
                        <div class="disc-items">
                            ${discrepancies.map(d => `
                                <div class="disc-item">
                                    <span>${d.desc}</span>
                                    <span class="positive">+${formatCurrency(d.amount)}</span>
                                </div>
                            `).join('')}
                        </div>
                        <button class="btn btn-primary" style="width: 100%;" onclick="generateDispute()">Generate Dispute</button>
                    </div>
                ` : ''}
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Real-Time P&L</h3>
                </div>

                <div class="pl-bars">
                    <div class="pl-row">
                        <span class="pl-label">Revenue</span>
                        <div class="pl-bar"><div class="inner revenue" style="width: 100%"></div></div>
                        <span class="pl-value">${formatCurrency(pl.revenue)}</span>
                    </div>
                    <div class="pl-row">
                        <span class="pl-label">Labor</span>
                        <div class="pl-bar"><div class="inner expense" style="width: ${(pl.labor / pl.revenue) * 100}%"></div></div>
                        <span class="pl-value">${formatCurrency(pl.labor)}</span>
                    </div>
                    <div class="pl-row">
                        <span class="pl-label">Fleet</span>
                        <div class="pl-bar"><div class="inner expense" style="width: ${(pl.fleet / pl.revenue) * 100}%"></div></div>
                        <span class="pl-value">${formatCurrency(pl.fleet)}</span>
                    </div>
                    <div class="pl-row">
                        <span class="pl-label">Other</span>
                        <div class="pl-bar"><div class="inner expense" style="width: ${(pl.other / pl.revenue) * 100}%"></div></div>
                        <span class="pl-value">${formatCurrency(pl.other)}</span>
                    </div>
                    <div class="pl-row">
                        <span class="pl-label">Profit</span>
                        <div class="pl-bar"><div class="inner profit" style="width: ${(pl.profit / pl.revenue) * 100}%"></div></div>
                        <span class="pl-value">${formatCurrency(pl.profit)}</span>
                    </div>
                </div>

                <div class="margin-display">
                    <span>Net Margin</span>
                    <span class="margin-value">${pl.margin}%</span>
                </div>
            </div>
        </div>
    `;
}

function initFinanceInteractions() {
    // No special interactions needed for now
}

function generateDispute() {
    showToast('success', 'Dispute document generated and ready for review');
}

// ==================== Compliance Page ====================
function renderCompliance() {
    const { compliance } = mockData;
    const { dot, insurance, scorecard, actions } = compliance;

    return `
        <div class="page-header">
            <p class="page-subtitle">Proactive compliance monitoring and risk prevention</p>
        </div>

        <div class="compliance-grid">
            <div class="compliance-card">
                <div class="compliance-header">
                    <div class="compliance-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    </div>
                    <span class="compliance-title">DOT Compliance</span>
                </div>
                <div class="compliance-status compliant">100% Current</div>
                <div class="compliance-items">
                    <div class="compliance-item"><span>Driver Licenses</span><span class="check-mark">&#10003;</span></div>
                    <div class="compliance-item"><span>Medical Certs</span><span>${dot.medical.expiring} expiring</span></div>
                    <div class="compliance-item ${dot.mvr.due > 0 ? 'warning' : ''}"><span>MVR Updates</span><span>${dot.mvr.due} due</span></div>
                </div>
            </div>

            <div class="compliance-card">
                <div class="compliance-header">
                    <div class="compliance-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    </div>
                    <span class="compliance-title">Insurance</span>
                </div>
                <div class="compliance-status compliant">Active</div>
                <div class="compliance-items">
                    <div class="compliance-item"><span>Auto Policy</span><span>Exp: ${insurance.auto.expiry}</span></div>
                    <div class="compliance-item"><span>Workers Comp</span><span>Exp: ${insurance.workers.expiry}</span></div>
                </div>
            </div>

            <div class="compliance-card">
                <div class="compliance-header">
                    <div class="compliance-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
                    </div>
                    <span class="compliance-title">Amazon Scorecard</span>
                </div>
                <div class="compliance-status at-risk">At Risk</div>
                <div class="scorecard-metrics">
                    <div class="metric-row">
                        <span>Delivered</span>
                        <div class="metric-bar"><div class="fill good" style="width: ${scorecard.delivered}%"></div></div>
                        <span>${scorecard.delivered}%</span>
                    </div>
                    <div class="metric-row">
                        <span>POD</span>
                        <div class="metric-bar"><div class="fill warning" style="width: ${scorecard.pod}%"></div></div>
                        <span style="color: var(--warning); font-weight: 600;">${scorecard.pod}%</span>
                    </div>
                    <div class="metric-row">
                        <span>DCR</span>
                        <div class="metric-bar"><div class="fill good" style="width: ${scorecard.dcr}%"></div></div>
                        <span>${scorecard.dcr}%</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="card" style="margin-top: 1.5rem;">
            <div class="card-header">
                <h3 class="card-title">Action Items</h3>
                <span class="alerts-count">${actions.filter(a => a.status === 'pending').length}</span>
            </div>
            <div class="action-list">
                ${actions.map(action => `
                    <div class="action-item" data-action-id="${action.id}">
                        <div class="action-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                        </div>
                        <div class="action-content">
                            <div class="action-title">${action.title}</div>
                            <div class="action-desc">${action.desc}</div>
                        </div>
                        <button class="btn btn-primary" onclick="handleComplianceAction(${action.id})">
                            ${action.status === 'pending' ? 'View Plan' : 'In Progress'}
                        </button>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function initComplianceInteractions() {
    // Click on action items
}

function handleComplianceAction(actionId) {
    const action = mockData.compliance.actions.find(a => a.id === actionId);
    if (action) {
        showToast('success', `Action plan opened: ${action.title}`);
    }
}

// ==================== Modal ====================
function initModal() {
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
    });
}

function showModal(title, content) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalContent').innerHTML = content;
    document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
}

function renderNotificationsModal() {
    const { alerts } = mockData;
    return `
        <div class="alerts-list">
            ${alerts.map(alert => renderAlertItem(alert)).join('')}
        </div>
    `;
}

// ==================== Slide Panel ====================
function initSlidePanel() {
    document.getElementById('slidePanelClose').addEventListener('click', closeSlidePanel);
    document.getElementById('slidePanelOverlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeSlidePanel();
    });
}

function showSlidePanel(title, content) {
    document.getElementById('slidePanelTitle').textContent = title;
    document.getElementById('slidePanelContent').innerHTML = content;
    document.getElementById('slidePanelOverlay').classList.add('active');
}

function closeSlidePanel() {
    document.getElementById('slidePanelOverlay').classList.remove('active');
}

// ==================== Toast ====================
function showToast(type, message) {
    const container = document.getElementById('toastContainer');
    const icons = {
        success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>',
        warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/></svg>'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
    `;

    container.appendChild(toast);

    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(20px)';
        setTimeout(() => toast.remove(), 200);
    }, 4000);
}

// ==================== Search ====================
function initSearch() {
    const searchInput = document.getElementById('globalSearch');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length > 2) {
            // Simple search - in a real app this would search across all data
            console.log('Searching for:', query);
        }
    });
}
