import { showToast } from '../utils/toast.js';
import { setLoading, resetLoading } from '../utils/button-loading.js';

let selectedActivityId = null;
let isDetailPanelOpen = false;

const activityData = {
  'act-001': {
    id: 'act-001',
    title: 'Security Alert - Failed Login Attempts',
    type: 'security',
    user: 'System',
    userEmail: 'system@example.com',
    status: 'error',
    severity: 'critical',
    time: '5 hours ago',
    timestamp: '2024-01-15 14:30:00',
    ip: '192.168.1.100',
    location: 'Unknown',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    description:
      'Multiple failed login attempts detected. Account may be under brute force attack.',
    details: {
      'Failed Attempts': '15 attempts in 10 minutes',
      'Target Account': 'admin@example.com',
      'Source IP': '192.168.1.100',
      'First Attempt': '2024-01-15 14:20:00',
      'Last Attempt': '2024-01-15 14:30:00',
      'Lockout Applied': 'Yes (30 minutes)'
    },
    relatedActivities: [
      { id: 'act-001-a', title: 'Account lockout triggered', time: '5 hours ago' },
      { id: 'act-001-b', title: 'Security notification sent to admin', time: '5 hours ago' }
    ]
  },
  'act-002': {
    id: 'act-002',
    title: 'John Doe - Updated Profile',
    type: 'user',
    user: 'John Doe',
    userEmail: 'john.doe@example.com',
    status: 'success',
    severity: 'low',
    time: '2 hours ago',
    timestamp: '2024-01-15 17:30:00',
    ip: '192.168.1.101',
    location: 'New York, US',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    description: 'Changed profile picture and updated bio information.',
    details: {
      Action: 'Profile Update',
      'Fields Modified': 'Profile Picture, Bio',
      'Previous Bio': 'Software Developer',
      'New Bio': 'Senior Software Developer with 5+ years of experience',
      'Session Duration': '15 minutes'
    },
    changes: [
      { field: 'Profile Picture', old: 'Default Avatar', new: 'Custom Image' },
      {
        field: 'Bio',
        old: 'Software Developer',
        new: 'Senior Software Developer with 5+ years of experience'
      }
    ],
    relatedActivities: []
  },
  'act-003': {
    id: 'act-003',
    title: 'System - Daily Backup Completed',
    type: 'system',
    user: 'System',
    userEmail: 'system@example.com',
    status: 'success',
    severity: 'info',
    time: '3 hours ago',
    timestamp: '2024-01-15 16:30:00',
    ip: 'N/A',
    location: 'N/A',
    userAgent: 'N/A',
    description: 'Daily backup completed successfully.',
    details: {
      'Backup Type': 'Full Backup',
      'Backup Size': '2.4 GB',
      'Files Backed Up': '12,458',
      Duration: '45 minutes',
      'Start Time': '2024-01-15 15:45:00',
      'End Time': '2024-01-15 16:30:00',
      'Storage Location': 'AWS S3 - bucket-backup-prod',
      'Verification Status': 'Verified (MD5 checksum matched)'
    },
    relatedActivities: [
      { id: 'act-003-a', title: 'Backup verification completed', time: '3 hours ago' }
    ]
  },
  'act-004': {
    id: 'act-004',
    title: 'Jane Smith - Completed Purchase',
    type: 'transaction',
    user: 'Jane Smith',
    userEmail: 'jane.smith@example.com',
    status: 'success',
    severity: 'medium',
    time: '6 hours ago',
    timestamp: '2024-01-15 13:30:00',
    ip: '192.168.1.102',
    location: 'Los Angeles, US',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0',
    description: 'Premium Plan Subscription purchase completed.',
    details: {
      'Order ID': '#12345',
      Plan: 'Premium Plan (Annual)',
      Amount: '$299.00',
      'Payment Method': 'Credit Card (Visa ending in 4242)',
      'Billing Address': '123 Main St, Los Angeles, CA 90001',
      'Next Billing Date': '2025-01-15',
      'Invoice ID': 'INV-2024-0156'
    },
    relatedActivities: [
      { id: 'act-004-a', title: 'Invoice generated', time: '6 hours ago' },
      { id: 'act-004-b', title: 'Payment confirmation sent', time: '6 hours ago' }
    ]
  },
  'act-005': {
    id: 'act-005',
    title: 'API Gateway - Rate Limit Warning',
    type: 'system',
    user: 'System',
    userEmail: 'system@example.com',
    status: 'warning',
    severity: 'medium',
    time: '8 hours ago',
    timestamp: '2024-01-15 11:30:00',
    ip: 'N/A',
    location: 'N/A',
    userAgent: 'N/A',
    description: 'API rate limit approaching threshold for client ID: client-789',
    details: {
      'Client ID': 'client-789',
      'Client Name': 'External Integration Partner',
      'Current Requests': '8,500',
      'Rate Limit': '10,000 requests/hour',
      Utilization: '85%',
      'Time Window': 'Current hour',
      'Warning Threshold': '80%',
      'Blocking Threshold': '100%'
    },
    relatedActivities: [
      { id: 'act-005-a', title: 'Warning notification sent to client', time: '8 hours ago' }
    ]
  },
  'act-006': {
    id: 'act-006',
    title: 'Milestone - 1000 Users Registered',
    type: 'milestone',
    user: 'System',
    userEmail: 'system@example.com',
    status: 'success',
    severity: 'info',
    time: 'Yesterday at 3:45 PM',
    timestamp: '2024-01-14 15:45:00',
    ip: 'N/A',
    location: 'N/A',
    userAgent: 'N/A',
    description: 'System milestone achieved - 1000 registered users.',
    details: {
      Milestone: '1,000 Registered Users',
      'Date Achieved': '2024-01-14',
      'Total Users': '1,000',
      'Active Users': '856',
      'New Users This Month': '145',
      'Growth Rate': '+15% vs last month'
    },
    relatedActivities: []
  },
  'act-007': {
    id: 'act-007',
    title: 'Mike Johnson - Commented on Sales Report Q4',
    type: 'user',
    user: 'Mike Johnson',
    userEmail: 'mike.johnson@example.com',
    status: 'success',
    severity: 'low',
    time: 'Yesterday at 2:15 PM',
    timestamp: '2024-01-14 14:15:00',
    ip: '192.168.1.103',
    location: 'Chicago, US',
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
    description: 'Commented on Sales Report Q4 document.',
    details: {
      Document: 'Sales Report Q4',
      'Document ID': 'DOC-2024-001',
      Comment: '"Great work on the Q4 report! The revenue growth is impressive."',
      'Comment Time': '2024-01-14 14:15:00',
      'Mentioned Users': 'None'
    },
    relatedActivities: []
  },
  'act-008': {
    id: 'act-008',
    title: 'Database - Optimization Completed',
    type: 'system',
    user: 'System',
    userEmail: 'system@example.com',
    status: 'success',
    severity: 'info',
    time: 'Yesterday at 11:30 AM',
    timestamp: '2024-01-14 11:30:00',
    ip: 'N/A',
    location: 'N/A',
    userAgent: 'N/A',
    description: 'Database optimization completed successfully.',
    details: {
      'Optimization Type': 'Index Rebuild + Statistics Update',
      'Tables Optimized': '12 tables',
      'Query Time Reduction': '-45%',
      'Performance Improvement': '+30%',
      'Start Time': '2024-01-14 11:00:00',
      'End Time': '2024-01-14 11:30:00',
      'Database Size Before': '15.2 GB',
      'Database Size After': '12.8 GB',
      'Space Reclaimed': '2.4 GB'
    },
    relatedActivities: []
  },
  'act-009': {
    id: 'act-009',
    title: 'John Doe - Modified System Configuration',
    type: 'config',
    user: 'John Doe',
    userEmail: 'john.doe@example.com',
    status: 'success',
    severity: 'high',
    time: 'Yesterday at 9:00 AM',
    timestamp: '2024-01-14 09:00:00',
    ip: '192.168.1.101',
    location: 'New York, US',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    description: 'Changed email server settings and updated rate limits.',
    details: {
      'Admin User': 'John Doe (Admin)',
      Action: 'Configuration Change',
      Module: 'Email Settings',
      'Change Reason': 'Migration to new email service provider',
      'Approval Required': 'No (Admin level)',
      'Rollback Available': 'Yes'
    },
    changes: [
      { field: 'SMTP Server', old: 'smtp.oldserver.com', new: 'smtp.newserver.com' },
      { field: 'SMTP Port', old: '587', new: '587' },
      { field: 'Rate Limit', old: '100/min', new: '500/min' },
      { field: 'TLS Enabled', old: 'Yes', new: 'Yes' }
    ],
    relatedActivities: [
      { id: 'act-009-a', title: 'Configuration change logged', time: 'Yesterday at 9:00 AM' },
      { id: 'act-009-b', title: 'Email service test passed', time: 'Yesterday at 9:05 AM' }
    ]
  },
  'act-010': {
    id: 'act-010',
    title: 'Sarah Wilson - Uploaded Documents',
    type: 'user',
    user: 'Sarah Wilson',
    userEmail: 'sarah.wilson@example.com',
    status: 'success',
    severity: 'low',
    time: '3 days ago',
    timestamp: '2024-01-12 10:00:00',
    ip: '192.168.1.104',
    location: 'Boston, US',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    description: 'Uploaded 5 new documents to the shared folder.',
    details: {
      'Upload Location': 'Shared Documents > Q4 Reports',
      'Number of Files': '5',
      'Total Size': '24.5 MB',
      'Files Uploaded': [
        'Q4_Financial_Report.pdf',
        'Budget_2024.xlsx',
        'Meeting_Notes.docx',
        'Dashboard_Design.png',
        'Project_Files.zip'
      ],
      'Virus Scan': 'Passed (all files clean)',
      'Access Permissions': 'Inherited from folder'
    },
    relatedActivities: []
  },
  'act-011': {
    id: 'act-011',
    title: 'System Update - Version 2.1.0 Installed',
    type: 'system',
    user: 'System',
    userEmail: 'system@example.com',
    status: 'success',
    severity: 'high',
    time: '4 days ago',
    timestamp: '2024-01-11 02:00:00',
    ip: 'N/A',
    location: 'N/A',
    userAgent: 'N/A',
    description: 'Version 2.1.0 has been installed with new features and bug fixes.',
    details: {
      'Update Type': 'Major Update',
      'Previous Version': '2.0.5',
      'New Version': '2.1.0',
      'Maintenance Window': '02:00 - 02:30 AM',
      'Start Time': '2024-01-11 02:00:00',
      'End Time': '2024-01-11 02:25:00',
      Downtime: '25 minutes',
      'Backup Completed': 'Yes (before update)',
      'Rollback Available': 'Yes'
    },
    relatedActivities: [
      { id: 'act-011-a', title: 'Pre-update backup started', time: '4 days ago' },
      { id: 'act-011-b', title: 'Update download completed', time: '4 days ago' },
      { id: 'act-011-c', title: 'Post-update verification passed', time: '4 days ago' }
    ]
  },
  'act-012': {
    id: 'act-012',
    title: 'Payment Received - Invoice #INV-2024-0156',
    type: 'transaction',
    user: 'System',
    userEmail: 'system@example.com',
    status: 'success',
    severity: 'medium',
    time: '5 days ago',
    timestamp: '2024-01-10 08:00:00',
    ip: 'N/A',
    location: 'N/A',
    userAgent: 'N/A',
    description: 'Auto-payment received for Enterprise Plan subscription.',
    details: {
      'Invoice ID': 'INV-2024-0156',
      Customer: 'Acme Corporation',
      'Contact Email': 'billing@acmecorp.com',
      Plan: 'Enterprise Plan - Monthly',
      Amount: '$1,250.00',
      'Payment Method': 'Auto-Pay (Credit Card)',
      'Transaction ID': 'TXN-2024-001456',
      'Payment Gateway': 'Stripe',
      'Next Billing Date': '2024-02-10'
    },
    relatedActivities: [
      { id: 'act-012-a', title: 'Receipt generated', time: '5 days ago' },
      { id: 'act-012-b', title: 'Payment confirmation sent to customer', time: '5 days ago' }
    ]
  }
};

export function initializeTimeline() {
  initQuickFilters();
  initAdvancedFilters();
  initGroupToggles();
  initActivityCards();
  initDetailPanel();
  initButtons();
}

function initQuickFilters() {
  const quickFilterBtns = document.querySelectorAll('.quick-filter-btn');

  quickFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      quickFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      applyQuickFilter(filter);
    });
  });
}

function applyQuickFilter(filter) {
  const cards = document.querySelectorAll('.timeline-card');

  cards.forEach((card) => {
    let shouldShow = false;
    const status = card.dataset.status;
    const type = card.dataset.type;
    const severity = card.dataset.severity;

    switch (filter) {
      case 'all':
        shouldShow = true;
        break;
      case 'critical':
        shouldShow = severity === 'critical';
        break;
      case 'warnings':
        shouldShow = status === 'warning' || severity === 'high';
        break;
      case 'success':
        shouldShow = status === 'success';
        break;
      case 'user':
        shouldShow = type === 'user';
        break;
      case 'system':
        shouldShow = type === 'system' || type === 'config';
        break;
    }

    if (shouldShow) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });

  updateResultCount();
}

function initAdvancedFilters() {
  const dateFilter = document.getElementById('dateFilter');
  const customDateRange = document.getElementById('customDateRange');
  const toggleFilters = document.getElementById('toggleFilters');
  const filterSection = document.getElementById('filterSection');
  const applyFiltersBtn = document.getElementById('applyFilters');
  const resetFiltersBtn = document.getElementById('resetFilters');
  const clearSearchBtn = document.getElementById('clearSearch');
  const keywordSearch = document.getElementById('keywordSearch');

  if (dateFilter) {
    dateFilter.addEventListener('change', () => {
      if (dateFilter.value === 'custom') {
        customDateRange.classList.remove('d-none');
      } else {
        customDateRange.classList.add('d-none');
      }
    });
  }

  if (toggleFilters) {
    toggleFilters.addEventListener('click', () => {
      filterSection.classList.toggle('collapsed');
      const icon = toggleFilters.querySelector('i');
      if (filterSection.classList.contains('collapsed')) {
        icon.classList.remove('fa-chevron-up');
        icon.classList.add('fa-chevron-down');
        toggleFilters.innerHTML = '<i class="fas fa-chevron-down me-1"></i>Show More';
      } else {
        icon.classList.remove('fa-chevron-down');
        icon.classList.add('fa-chevron-up');
        toggleFilters.innerHTML = '<i class="fas fa-chevron-up me-1"></i>Show Less';
      }
    });
  }

  if (applyFiltersBtn) {
    applyFiltersBtn.addEventListener('click', function () {
      setLoading(this, 'Applying...');

      setTimeout(() => {
        applyAdvancedFilters();
        showToast('Filters applied successfully!', 'success');
        resetLoading(this);
      }, 500);
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      resetAllFilters();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      if (keywordSearch) {
        keywordSearch.value = '';
      }
    });
  }

  if (keywordSearch) {
    keywordSearch.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') {
        applyAdvancedFilters();
      }
    });
  }
}

function applyAdvancedFilters() {
  const actionType = document.getElementById('actionType')?.value || '';
  const userSelector = document.getElementById('userSelector')?.value || '';
  const statusFilter = document.getElementById('statusFilter')?.value || '';
  const severityFilter = document.getElementById('severityFilter')?.value || '';
  const resourceType = document.getElementById('resourceType')?.value || '';
  const keywordSearch = document.getElementById('keywordSearch')?.value || '';

  const cards = document.querySelectorAll('.timeline-card');

  cards.forEach((card) => {
    let shouldShow = true;

    if (actionType) {
      shouldShow = shouldShow && matchesActionType(card, actionType);
    }

    if (userSelector) {
      shouldShow = shouldShow && card.dataset.user === userSelector;
    }

    if (statusFilter) {
      shouldShow = shouldShow && card.dataset.status === statusFilter;
    }

    if (severityFilter) {
      shouldShow = shouldShow && card.dataset.severity === severityFilter;
    }

    if (keywordSearch) {
      shouldShow = shouldShow && matchesKeyword(card, keywordSearch.toLowerCase());
    }

    if (shouldShow) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });

  updateResultCount();
  showToast('Filters applied', 'info');
}

function matchesActionType(card, actionType) {
  const type = card.dataset.type;
  const actionMap = {
    login: ['security'],
    create: ['user', 'transaction'],
    update: ['user', 'config'],
    delete: ['user'],
    read: ['user'],
    export: ['user'],
    import: ['user'],
    approve: ['transaction'],
    config: ['config']
  };

  if (actionMap[actionType]) {
    return actionMap[actionType].includes(type);
  }
  return true;
}

function matchesKeyword(card, keyword) {
  const cardText = card.textContent.toLowerCase();
  const cardId = card.dataset.id;
  const data = activityData[cardId];

  if (cardText.includes(keyword)) {
    return true;
  }

  if (data) {
    if (data.ip?.toLowerCase().includes(keyword)) return true;
    if (data.user?.toLowerCase().includes(keyword)) return true;
    if (data.userEmail?.toLowerCase().includes(keyword)) return true;
    if (data.id?.toLowerCase().includes(keyword)) return true;
    if (data.description?.toLowerCase().includes(keyword)) return true;
  }

  return false;
}

function resetAllFilters() {
  document.getElementById('dateFilter').value = 'week';
  document.getElementById('customDateRange').classList.add('d-none');
  document.getElementById('actionType').value = '';
  document.getElementById('userSelector').value = '';
  document.getElementById('statusFilter').value = '';
  document.getElementById('severityFilter').value = '';
  document.getElementById('resourceType').value = '';
  document.getElementById('keywordSearch').value = '';
  document.getElementById('includeArchived').checked = false;

  const quickFilterBtns = document.querySelectorAll('.quick-filter-btn');
  quickFilterBtns.forEach((btn) => {
    btn.classList.remove('active');
    if (btn.dataset.filter === 'all') {
      btn.classList.add('active');
    }
  });

  const cards = document.querySelectorAll('.timeline-card');
  cards.forEach((card) => {
    card.style.display = '';
  });

  updateResultCount();
  showToast('Filters reset', 'info');
}

function initGroupToggles() {
  const toggleBtns = document.querySelectorAll('.group-toggle');

  toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.group;
      const items = document.querySelector(`.timeline-items[data-group="${group}"]`);

      if (items) {
        items.classList.toggle('collapsed');
        const icon = btn.querySelector('i');

        if (items.classList.contains('collapsed')) {
          icon.classList.remove('fa-chevron-up');
          icon.classList.add('fa-chevron-down');
        } else {
          icon.classList.remove('fa-chevron-down');
          icon.classList.add('fa-chevron-up');
        }
      }
    });
  });
}

function initActivityCards() {
  const cards = document.querySelectorAll('.timeline-card');

  cards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('.action-btn')) {
        return;
      }

      const activityId = card.dataset.id;
      selectActivity(card, activityId);
    });
  });
}

function selectActivity(card, activityId) {
  const allCards = document.querySelectorAll('.timeline-card');
  allCards.forEach((c) => {
    c.classList.remove('selected');
  });

  if (card) {
    card.classList.add('selected');
  }

  selectedActivityId = activityId;
  isDetailPanelOpen = true;

  const detailPanel = document.getElementById('detailPanel');
  if (detailPanel) {
    detailPanel.classList.add('open');
  }

  showActivityDetail(activityId);
}

function showActivityDetail(activityId) {
  const detailContent = document.getElementById('detailContent');
  const data = activityData[activityId];

  if (!detailContent) return;

  if (!data) {
    detailContent.innerHTML = `
      <div class="text-center py-5 text-muted">
        <i class="fas fa-exclamation-circle fa-3x mb-3"></i>
        <p class="mb-0">Activity details not found</p>
      </div>
    `;
    return;
  }

  const statusBadgeClass =
    {
      success: 'bg-success',
      warning: 'bg-warning',
      error: 'bg-danger',
      info: 'bg-info'
    }[data.status] || 'bg-secondary';

  const severityBadgeClass =
    {
      critical: 'bg-danger',
      high: 'bg-warning',
      medium: 'bg-primary',
      low: 'bg-success',
      info: 'bg-info'
    }[data.severity] || 'bg-secondary';

  const statusText =
    {
      success: 'Success',
      warning: 'Warning',
      error: 'Failed',
      info: 'Info'
    }[data.status] || 'Unknown';

  const severityText =
    {
      critical: 'Critical',
      high: 'High',
      medium: 'Medium',
      low: 'Low',
      info: 'Info'
    }[data.severity] || 'Unknown';

  let detailsHtml = '';
  for (const [key, value] of Object.entries(data.details)) {
    if (Array.isArray(value)) {
      detailsHtml += `
        <div class="mb-2">
          <small class="text-muted fw-medium">${key}:</small>
          <div class="mt-1">
            ${value.map((v) => `<div class="small text-secondary">- ${v}</div>`).join('')}
          </div>
        </div>
      `;
    } else {
      detailsHtml += `
        <div class="mb-2">
          <small class="text-muted fw-medium">${key}:</small>
          <div class="fw-medium small">${value}</div>
        </div>
      `;
    }
  }

  let changesHtml = '';
  if (data.changes && data.changes.length > 0) {
    changesHtml = `
      <div class="mt-4 pt-3 border-top">
        <h6 class="mb-3">
          <i class="fas fa-edit text-primary me-2"></i>Changes
        </h6>
        ${data.changes
          .map(
            (change) => `
          <div class="bg-light rounded p-2 mb-2">
            <small class="text-muted fw-medium">${change.field}</small>
            <div class="mt-1 small">
              <div class="text-danger text-decoration-line-through">${change.old}</div>
              <i class="fas fa-arrow-right text-muted mx-2"></i>
              <span class="text-success">${change.new}</span>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  let relatedHtml = '';
  if (data.relatedActivities && data.relatedActivities.length > 0) {
    relatedHtml = `
      <div class="mt-4 pt-3 border-top">
        <h6 class="mb-3">
          <i class="fas fa-link text-info me-2"></i>Related Activities
        </h6>
        ${data.relatedActivities
          .map(
            (activity) => `
          <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
            <div class="flex-grow-1">
              <small class="fw-medium">${activity.title}</small>
              <div class="text-muted small">${activity.time}</div>
            </div>
            <i class="fas fa-chevron-right text-muted"></i>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  detailContent.innerHTML = `
    <div>
      <div class="mb-3">
        <div class="d-flex gap-2 mb-2">
          <span class="badge ${statusBadgeClass}">${statusText}</span>
          <span class="badge ${severityBadgeClass}">${severityText}</span>
        </div>
        <h5 class="mb-1">${data.title}</h5>
        <small class="text-muted">${data.time}</small>
      </div>

      <div class="mt-3 pt-3 border-top">
        <h6 class="mb-3">
          <i class="fas fa-info-circle text-secondary me-2"></i>Overview
        </h6>
        <div class="mb-2">
          <small class="text-muted fw-medium">Performed By:</small>
          <div class="fw-medium small">${data.user}${data.userEmail ? ` (${data.userEmail})` : ''}</div>
        </div>
        ${data.ip !== 'N/A' ? `<div class="mb-2"><small class="text-muted fw-medium">IP Address:</small><div class="fw-medium small"><code>${data.ip}</code></div></div>` : ''}
        ${data.location !== 'N/A' ? `<div class="mb-2"><small class="text-muted fw-medium">Location:</small><div class="fw-medium small">${data.location}</div></div>` : ''}
        <div class="mb-2">
          <small class="text-muted fw-medium">Timestamp:</small>
          <div class="fw-medium small">${data.timestamp}</div>
        </div>
        <div class="mb-2">
          <small class="text-muted fw-medium">Activity ID:</small>
          <div class="fw-medium small"><code>${data.id}</code></div>
        </div>
      </div>

      <div class="mt-4 pt-3 border-top">
        <h6 class="mb-3">
          <i class="fas fa-file-alt text-primary me-2"></i>Description
        </h6>
        <p class="small mb-0">${data.description}</p>
      </div>

      <div class="mt-4 pt-3 border-top">
        <h6 class="mb-3">
          <i class="fas fa-list text-secondary me-2"></i>Details
        </h6>
        ${detailsHtml}
      </div>

      ${changesHtml}
      ${relatedHtml}

      <div class="mt-4 pt-3 border-top">
        <div class="d-flex gap-2">
          <button class="btn btn-sm btn-primary flex-grow-1">
            <i class="fas fa-share me-1"></i>Share
          </button>
          <button class="btn btn-sm btn-outline-secondary flex-grow-1">
            <i class="fas fa-download me-1"></i>Export
          </button>
        </div>
      </div>
    </div>
  `;
}

function initDetailPanel() {
  const closePanel = document.getElementById('closeDetailPanel');

  if (closePanel) {
    closePanel.addEventListener('click', () => {
      clearSelectedState();
    });
  }
}

function clearSelectedState() {
  const allCards = document.querySelectorAll('.timeline-card');
  allCards.forEach((c) => {
    c.classList.remove('selected');
  });

  selectedActivityId = null;
  isDetailPanelOpen = false;

  const detailPanel = document.getElementById('detailPanel');
  if (detailPanel) {
    detailPanel.classList.remove('open');
  }

  const detailContent = document.getElementById('detailContent');
  if (detailContent) {
    detailContent.innerHTML = `
      <div class="text-center py-5 text-muted">
        <i class="fas fa-mouse-pointer fa-3x mb-3"></i>
        <p class="mb-0">Click on any activity to view details</p>
      </div>
    `;
  }
}

function updateResultCount() {
  const resultCount = document.getElementById('resultCount');
  const visibleCards = document.querySelectorAll('.timeline-card:not([style*="display: none"])');

  if (resultCount) {
    resultCount.textContent = `Showing ${visibleCards.length} of 12 records`;
  }
}

function initButtons() {
  const refreshBtn = document.getElementById('refreshTimeline');
  const exportBtn = document.getElementById('exportTimeline');
  const loadMoreBtn = document.getElementById('loadMore');

  if (refreshBtn) {
    refreshBtn.addEventListener('click', function () {
      setLoading(this, 'Refreshing...');

      setTimeout(() => {
        showToast('Timeline refreshed!', 'info');
        resetLoading(this);
      }, 1000);
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener('click', function () {
      const btn = this;
      
      setLoading(btn, 'Exporting...');
      btn.classList.add('btn-primary');
      btn.classList.remove('btn-outline-secondary');

      setTimeout(() => {
        const exportCount = exportTimelineData();
        
        resetLoading(btn, '<i class="fas fa-check me-1"></i>Exported!');
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-success');
        
        showToast(`Successfully exported ${exportCount} activity records`, 'success');

        setTimeout(() => {
          btn.classList.remove('btn-success');
          btn.classList.add('btn-outline-secondary');
          btn.innerHTML = '<i class="fas fa-download me-1"></i>Export';
        }, 3000);
      }, 1500);
    });
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function () {
      setLoading(this, 'Loading...');

      setTimeout(() => {
        showToast('No more activities to load', 'info');
        resetLoading(this);
      }, 1000);
    });
  }

  document.addEventListener('click', (e) => {
    const blockIpBtn = e.target.closest('[data-action="block-ip"]');
    if (blockIpBtn) {
      const btn = blockIpBtn;
      setLoading(btn, 'Blocking...');

      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check me-2"></i>Blocked';
        btn.classList.remove('btn-danger');
        btn.classList.add('btn-success');
        btn.disabled = true;

        showToast('IP address has been blocked!', 'success');
      }, 1000);
    }
  });
}

function exportTimelineData() {
  const visibleCards = document.querySelectorAll('.timeline-card:not([style*="display: none"])');
  const data = [];

  visibleCards.forEach((card) => {
    const cardId = card.dataset.id;
    const cardData = activityData[cardId];

    if (cardData) {
      data.push({
        ID: cardData.id,
        Title: cardData.title,
        User: cardData.user,
        Status: cardData.status,
        Severity: cardData.severity,
        Time: cardData.time,
        Timestamp: cardData.timestamp,
        IP: cardData.ip,
        Type: cardData.type
      });
    }
  });

  if (data.length === 0) {
    showToast('No data to export', 'warning');
    return 0;
  }

  const headers = Object.keys(data[0]);
  const csv = [
    headers.join(','),
    ...data.map((row) => headers.map((h) => `"${row[h]}"`).join(','))
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `activity_audit_${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  window.URL.revokeObjectURL(url);

  return data.length;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeTimeline);
} else {
  initializeTimeline();
}
