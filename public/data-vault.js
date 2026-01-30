const testCases = [
    { id: 'TC-001', title: 'User Authentication Flow', description: 'Verify login with valid credentials', internalId: 'INT-A1B2C3', priority: 'high' },
    { id: 'TC-002', title: 'Password Reset Functionality', description: 'Test email-based password recovery', internalId: 'INT-D4E5F6', priority: 'medium' },
    { id: 'TC-003', title: 'Form Validation Rules', description: 'Check all input field constraints', internalId: 'INT-G7H8I9', priority: 'high' },
    { id: 'TC-004', title: 'API Rate Limiting', description: 'Verify throttling mechanisms', internalId: 'INT-J1K2L3', priority: 'critical' },
    { id: 'TC-005', title: 'File Upload Security', description: 'Test malicious file rejection', internalId: 'INT-M4N5O6', priority: 'critical' },
    { id: 'TC-006', title: 'Session Timeout', description: 'Verify auto-logout after inactivity', internalId: 'INT-P7Q8R9', priority: 'medium' },
    { id: 'TC-007', title: 'Cross-Site Scripting Prevention', description: 'Test XSS attack mitigation', internalId: 'INT-S1T2U3', priority: 'critical' },
    { id: 'TC-008', title: 'Mobile Responsiveness', description: 'Check layout on various devices', internalId: 'INT-V4W5X6', priority: 'low' },
    { id: 'TC-009', title: 'Database Connection Pooling', description: 'Verify connection reuse', internalId: 'INT-Y7Z8A9', priority: 'medium' },
    { id: 'TC-010', title: 'Error Message Consistency', description: 'Check error handling patterns', internalId: 'INT-B1C2D3', priority: 'low' },
    { id: 'TC-011', title: 'Payment Gateway Integration', description: 'Test transaction processing', internalId: 'INT-E4F5G6', priority: 'critical' },
    { id: 'TC-012', title: 'Email Notification System', description: 'Verify delivery and formatting', internalId: 'INT-H7I8J9', priority: 'medium' },
    { id: 'TC-013', title: 'Search Functionality', description: 'Test query accuracy and speed', internalId: 'INT-K1L2M3', priority: 'high' },
    { id: 'TC-014', title: 'Data Export Features', description: 'Verify CSV/PDF generation', internalId: 'INT-N4O5P6', priority: 'low' },
    { id: 'TC-015', title: 'User Role Permissions', description: 'Check access control rules', internalId: 'INT-Q7R8S9', priority: 'critical' },
    { id: 'TC-016', title: 'Browser Compatibility', description: 'Test on multiple browsers', internalId: 'INT-T1U2V3', priority: 'medium' },
    { id: 'TC-017', title: 'API Response Time', description: 'Measure endpoint performance', internalId: 'INT-W4X5Y6', priority: 'high' },
    { id: 'TC-018', title: 'Internationalization', description: 'Verify multi-language support', internalId: 'INT-Z7A8B9', priority: 'low' },
    { id: 'TC-019', title: 'Backup and Recovery', description: 'Test data restoration process', internalId: 'INT-C1D2E3', priority: 'critical' },
    { id: 'TC-020', title: 'Analytics Dashboard', description: 'Check data visualization accuracy', internalId: 'INT-F4G5H6', priority: 'medium' }
];

let currentPage = 1;
const itemsPerPage = 5;
const totalPages = Math.ceil(testCases.length / itemsPerPage);

let logEntryCount = 0;
let isLoadingLogs = false;

function renderTestCases() {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const casesToDisplay = testCases.slice(startIndex, endIndex);

    const listElement = document.getElementById('test-cases-list');
    listElement.innerHTML = '';

    casesToDisplay.forEach((testCase, index) => {
        const globalIndex = startIndex + index + 1;
        const li = document.createElement('li');
        li.className = 'test-case-item';
        li.id = `test-case-${globalIndex}`;
        li.setAttribute('data-testid', `test-case-${globalIndex}`);
        li.setAttribute('data-internal-id', testCase.internalId);
        li.setAttribute('data-priority', testCase.priority);

        li.innerHTML = `
            <div class="test-case-title" id="tc-title-${globalIndex}" data-testid="tc-title-${globalIndex}">
                ${testCase.id}: ${testCase.title}
            </div>
            <div class="test-case-description" id="tc-desc-${globalIndex}" data-testid="tc-desc-${globalIndex}">
                ${testCase.description}
            </div>
        `;

        listElement.appendChild(li);
    });

    updatePaginationControls();
}

function updatePaginationControls() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const currentPageSpan = document.getElementById('current-page');

    currentPageSpan.textContent = currentPage;

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
}

function goToNextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        renderTestCases();
    }
}

function goToPreviousPage() {
    if (currentPage > 1) {
        currentPage--;
        renderTestCases();
    }
}

function generateLogEntry() {
    logEntryCount++;
    const timestamp = new Date().toISOString();
    const logTypes = ['INFO', 'WARNING', 'ERROR', 'DEBUG', 'SUCCESS'];
    const logType = logTypes[Math.floor(Math.random() * logTypes.length)];
    const messages = [
        'Database connection established',
        'Cache invalidation completed',
        'Authentication token refreshed',
        'Background job processed',
        'API request completed successfully',
        'Configuration loaded from environment',
        'Memory usage within acceptable limits',
        'Scheduled task executed',
        'User session created',
        'File system check completed'
    ];
    const message = messages[Math.floor(Math.random() * messages.length)];

    const logEntry = document.createElement('div');
    logEntry.className = 'log-entry';
    logEntry.id = `log-entry-${logEntryCount}`;
    logEntry.setAttribute('data-testid', `log-entry-${logEntryCount}`);
    logEntry.setAttribute('data-log-id', `LOG-${logEntryCount.toString().padStart(5, '0')}`);
    logEntry.setAttribute('data-log-type', logType);

    logEntry.innerHTML = `
        <div class="log-timestamp" id="log-time-${logEntryCount}" data-testid="log-time-${logEntryCount}">
            [${timestamp}] ${logType}
        </div>
        <div class="log-message" id="log-msg-${logEntryCount}" data-testid="log-msg-${logEntryCount}">
            ${message}
        </div>
    `;

    return logEntry;
}

function loadInitialLogs() {
    const container = document.getElementById('log-entries');
    for (let i = 0; i < 5; i++) {
        container.appendChild(generateLogEntry());
    }
}

function loadMoreLogs() {
    if (isLoadingLogs) return;

    isLoadingLogs = true;
    const loadingIndicator = document.getElementById('loading-indicator');
    const container = document.getElementById('log-entries');

    loadingIndicator.classList.remove('hidden');

    setTimeout(() => {
        for (let i = 0; i < 5; i++) {
            container.appendChild(generateLogEntry());
        }

        loadingIndicator.classList.add('hidden');
        isLoadingLogs = false;
    }, 800);
}

function handleScroll() {
    const scrollContainer = document.getElementById('scroll-container');
    const scrollPosition = scrollContainer.scrollTop + scrollContainer.clientHeight;
    const scrollHeight = scrollContainer.scrollHeight;

    if (scrollPosition >= scrollHeight - 10 && !isLoadingLogs) {
        loadMoreLogs();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderTestCases();

    document.getElementById('next-btn').addEventListener('click', goToNextPage);
    document.getElementById('prev-btn').addEventListener('click', goToPreviousPage);

    loadInitialLogs();

    const scrollContainer = document.getElementById('scroll-container');
    scrollContainer.addEventListener('scroll', handleScroll);
});
