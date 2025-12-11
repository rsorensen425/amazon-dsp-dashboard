// Mock Data for DSP AI Dashboard
const mockData = {
    // KPIs
    kpis: {
        routes: { current: 47, total: 52, trend: [42, 45, 48, 46, 49, 47, 47] },
        drivers: { available: 49, total: 52, calloffs: 2, trend: [50, 51, 49, 52, 50, 48, 49] },
        fleet: { healthy: 48, total: 50, attention: 1, critical: 1, trend: [48, 49, 48, 50, 49, 48, 48] },
        revenue: { current: 127450, target: 130000, margin: 13.4, trend: [118, 122, 125, 121, 128, 124, 127] }
    },

    // Alerts
    alerts: [
        { id: 1, type: 'warning', icon: 'truck', title: 'Vehicle VAN-023 due for brake inspection', action: 'Schedule', time: '2h ago' },
        { id: 2, type: 'danger', icon: 'user', title: '3 drivers approaching churn risk threshold', action: 'View', time: '4h ago' },
        { id: 3, type: 'info', icon: 'dollar', title: 'Payment discrepancy detected: $442.50', action: 'Review', time: '1d ago' },
        { id: 4, type: 'warning', icon: 'shield', title: '2 MVR updates due this week', action: 'Update', time: '1d ago' },
        { id: 5, type: 'success', icon: 'chart', title: 'Scorecard improved 2.3% this week', action: 'Details', time: '2d ago' }
    ],

    // Drivers
    drivers: [
        { id: 1, name: 'Marcus Johnson', initials: 'MJ', tenure: '4 months', risk: 78, riskLevel: 'high', performance: 92, routes: 156, status: 'active', phone: '555-0101', email: 'marcus.j@email.com', preferredArea: 'Downtown', hireDate: '2025-08-10' },
        { id: 2, name: 'Sarah Kim', initials: 'SK', tenure: '2 months', risk: 52, riskLevel: 'medium', performance: 88, routes: 78, status: 'active', phone: '555-0102', email: 'sarah.k@email.com', preferredArea: 'Suburbs', hireDate: '2025-10-05' },
        { id: 3, name: 'Tom Bradley', initials: 'TB', tenure: '8 months', risk: 15, riskLevel: 'low', performance: 96, routes: 312, status: 'active', phone: '555-0103', email: 'tom.b@email.com', preferredArea: 'Industrial', hireDate: '2025-04-15' },
        { id: 4, name: 'Lisa Chen', initials: 'LC', tenure: '11 months', risk: 12, riskLevel: 'low', performance: 94, routes: 402, status: 'active', phone: '555-0104', email: 'lisa.c@email.com', preferredArea: 'Downtown', hireDate: '2025-01-20' },
        { id: 5, name: 'James Wilson', initials: 'JW', tenure: '3 months', risk: 45, riskLevel: 'medium', performance: 85, routes: 98, status: 'active', phone: '555-0105', email: 'james.w@email.com', preferredArea: 'Suburbs', hireDate: '2025-09-12' },
        { id: 6, name: 'Ana Rodriguez', initials: 'AR', tenure: '6 months', risk: 22, riskLevel: 'low', performance: 91, routes: 234, status: 'active', phone: '555-0106', email: 'ana.r@email.com', preferredArea: 'Downtown', hireDate: '2025-06-01' },
        { id: 7, name: 'David Park', initials: 'DP', tenure: '1 month', risk: 65, riskLevel: 'high', performance: 79, routes: 32, status: 'active', phone: '555-0107', email: 'david.p@email.com', preferredArea: 'Industrial', hireDate: '2025-11-08' },
        { id: 8, name: 'Michelle Taylor', initials: 'MT', tenure: '14 months', risk: 8, riskLevel: 'low', performance: 98, routes: 521, status: 'active', phone: '555-0108', email: 'michelle.t@email.com', preferredArea: 'Suburbs', hireDate: '2024-10-03' }
    ],

    // Interventions
    interventions: [
        { icon: 'message', title: 'Schedule 1:1 Check-in', desc: 'Discuss schedule preferences and concerns' },
        { icon: 'route', title: 'Adjust Route Assignment', desc: 'Move to preferred area (requested 3x)' },
        { icon: 'award', title: 'Recognition Opportunity', desc: 'Top 10% delivery speed last week' },
        { icon: 'calendar', title: 'Flexible Scheduling', desc: 'Offer preferred shift times' }
    ],

    // Pipeline (hiring)
    pipeline: {
        screening: { count: 12, items: ['John Doe', 'Jane Smith', 'Mike Brown'] },
        interview: { count: 5, items: ['Alex Turner', 'Sam Green'] },
        onboarding: { count: 3, items: ['Chris Lee'] },
        active: { count: 52, items: [] }
    },

    // Schedules
    schedules: [
        { id: 1, driver: 'James Davis', initials: 'JD', route: 'RT-042', packages: 187, match: 94, status: 'confirmed', progress: 78 },
        { id: 2, driver: 'Ana Lopez', initials: 'AL', route: 'RT-018', packages: 203, match: 91, status: 'confirmed', progress: 82 },
        { id: 3, driver: 'Robert Wilson', initials: 'RW', route: 'RT-055', packages: 156, match: 76, status: 'pending', progress: 45 },
        { id: 4, driver: 'Emily Chen', initials: 'EC', route: 'RT-031', packages: 178, match: 88, status: 'confirmed', progress: 91 },
        { id: 5, driver: 'Michael Brown', initials: 'MB', route: 'RT-027', packages: 195, match: 92, status: 'confirmed', progress: 67 },
        { id: 6, driver: 'Sarah Martinez', initials: 'SM', route: 'RT-044', packages: 168, match: 85, status: 'confirmed', progress: 73 }
    ],

    // Route markers for map
    routeMarkers: [
        { id: 1, x: 20, y: 30, status: 'success', driver: 'James Davis', progress: 78 },
        { id: 2, x: 45, y: 50, status: 'success', driver: 'Ana Lopez', progress: 82 },
        { id: 3, x: 70, y: 25, status: 'warning', driver: 'Robert Wilson', progress: 45 },
        { id: 4, x: 35, y: 70, status: 'success', driver: 'Emily Chen', progress: 91 },
        { id: 5, x: 80, y: 60, status: 'danger', driver: 'Michael Brown', progress: 23 },
        { id: 6, x: 55, y: 40, status: 'success', driver: 'Sarah Martinez', progress: 73 }
    ],

    // Operations stats
    opsStats: {
        activeRoutes: { current: 47, total: 52 },
        onPace: 44,
        atRisk: 2,
        needsRescue: 1
    },

    // Vehicles
    vehicles: [
        { id: 'VAN-001', health: 95, status: 'healthy', miles: 45230, nextService: 'Dec 28', issues: [], driver: 'James Davis' },
        { id: 'VAN-007', health: 92, status: 'healthy', miles: 38450, nextService: 'Jan 5', issues: [], driver: 'Ana Lopez' },
        { id: 'VAN-012', health: 88, status: 'healthy', miles: 52100, nextService: 'Dec 22', issues: [], driver: 'Emily Chen' },
        { id: 'VAN-023', health: 68, status: 'warning', miles: 67890, nextService: 'Overdue', issues: ['Brake wear high', 'Est. failure ~5 days'], driver: 'Robert Wilson' },
        { id: 'VAN-031', health: 91, status: 'healthy', miles: 41200, nextService: 'Jan 12', issues: [], driver: 'Michael Brown' },
        { id: 'VAN-047', health: 32, status: 'critical', miles: 89450, nextService: 'Immediate', issues: ['Engine issue detected', 'Pulled from service'], driver: 'Unassigned' }
    ],

    // Maintenance
    maintenance: [
        { vehicle: 'VAN-023', type: 'Brake Service', scheduled: 'Dec 12', status: 'Scheduled', priority: 'high' },
        { vehicle: 'VAN-047', type: 'Engine Diagnostic', scheduled: 'Dec 11', status: 'In Progress', priority: 'critical' },
        { vehicle: 'VAN-012', type: 'Oil Change', scheduled: 'Dec 22', status: 'Upcoming', priority: 'normal' }
    ],

    // Finance
    finance: {
        reconciliation: {
            statementTotal: 127450.00,
            calculatedTotal: 127892.50,
            discrepancy: 442.50,
            status: 'Discrepancy Found',
            week: 49
        },
        discrepancies: [
            { desc: 'Missing surge pay (Dec 7)', amount: 285.00 },
            { desc: 'Incorrect damage deduction', amount: 157.50 }
        ],
        pl: {
            revenue: 127000,
            labor: 70000,
            fleet: 25000,
            other: 15000,
            profit: 17000,
            margin: 13.4
        },
        cashFlow: {
            current: 45000,
            forecast30: 52000,
            forecast60: 48000,
            forecast90: 55000
        }
    },

    // Compliance
    compliance: {
        dot: {
            status: 'compliant',
            licenses: { valid: 52, expiring: 0 },
            medical: { valid: 50, expiring: 2 },
            mvr: { current: 50, due: 2 }
        },
        insurance: {
            status: 'active',
            auto: { expiry: 'Mar 2026', status: 'active' },
            workers: { expiry: 'Jun 2026', status: 'active' }
        },
        scorecard: {
            status: 'at-risk',
            delivered: 98.2,
            pod: 94.1,
            dcr: 99.1,
            trend: 'down'
        },
        actions: [
            { id: 1, title: 'POD score trending down', desc: '3 drivers contributing - coaching recommended', priority: 'high', status: 'pending' },
            { id: 2, title: 'MVR updates due', desc: '2 drivers need updated records', priority: 'medium', status: 'pending' },
            { id: 3, title: 'Medical cert expiring', desc: '2 certifications expire in 30 days', priority: 'medium', status: 'in-progress' }
        ]
    }
};

// Helper functions
function formatCurrency(num) {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(num);
}

function formatPercent(num) {
    return num.toFixed(1) + '%';
}

function getRiskColor(level) {
    switch(level) {
        case 'high': return 'var(--danger)';
        case 'medium': return 'var(--warning)';
        case 'low': return 'var(--success)';
        default: return 'var(--muted)';
    }
}

function getStatusColor(status) {
    switch(status) {
        case 'healthy': case 'success': case 'active': case 'confirmed': case 'compliant': return 'var(--success)';
        case 'warning': case 'attention': case 'pending': case 'at-risk': return 'var(--warning)';
        case 'critical': case 'danger': return 'var(--danger)';
        default: return 'var(--muted)';
    }
}
