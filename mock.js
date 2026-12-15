// ===== Mock Data =====
// Centralized mock data shared across all pages

const DB = {
  // XRM 租户列表
  tenants: [
    {
      id: 1,
      name: '全区CRM',
      type: 'CRM',
      status: 'enabled',
      admin: { name: '张明', phone: '138****1234' },
      serviceCount: 4,
      services: [
        { id: 1, name: '沈阳信控', bindStatus: 'active', bindTime: '2026-09-01 10:30:00', confirmTime: '2026-09-02 14:20:00', expireTime: '2027-09-01', operator: 'admin' },
        { id: 2, name: '丹东信控', bindStatus: 'pending', bindTime: '2026-09-15 09:00:00', confirmTime: null, expireTime: '2027-09-15', operator: 'admin' },
        { id: 3, name: '盘锦信控', bindStatus: 'active', bindTime: '2026-09-01 10:35:00', confirmTime: '2026-09-02 15:00:00', expireTime: '2027-09-01', operator: 'admin' },
        { id: 6, name: '葫芦岛信控', bindStatus: 'expired', bindTime: '2025-09-20 11:00:00', confirmTime: '2025-09-21 09:30:00', expireTime: '2026-09-10', operator: 'admin' }
      ],
      createdAt: '2026-09-01',
      createdBy: '系统管理员',
      updatedAt: '2026-09-15',
      updatedBy: '系统管理员',
      admins: [
        { id: 1, name: '张明', role: '主管理员', phone: '138****1234', status: 'enabled', createdAt: '2026-09-01 10:30:00', lastLogin: '2026-09-18 08:15:00', email: 'zhangming@example.com', desc: '租户创建时由平台端分配的主管理员' },
        { id: 2, name: '李娜', role: '子账号', phone: '139****5678', status: 'enabled', createdAt: '2026-09-03 14:00:00', lastLogin: '2026-09-17 16:30:00', email: 'lina@example.com', desc: '由主管理员创建，负责沈阳信控区域数据' },
        { id: 3, name: '王强', role: '子账号', phone: '137****9012', status: 'enabled', createdAt: '2026-09-05 09:20:00', lastLogin: '2026-09-16 10:00:00', email: 'wangqiang@example.com', desc: '由主管理员创建，负责丹东信控区域数据' },
        { id: 4, name: '赵磊', role: '子账号', phone: '136****3456', status: 'disabled', createdAt: '2026-09-08 11:00:00', lastLogin: '2026-09-12 09:45:00', email: 'zhaolei@example.com', desc: '已停用，原负责盘锦信控区域数据' }
      ]
    },
    {
      id: 2,
      name: '华北区CRM',
      type: 'CRM',
      status: 'enabled',
      admin: { name: '李伟', phone: '139****5678' },
      serviceCount: 2,
      services: [
        { id: 4, name: '北京信控', bindStatus: 'active', bindTime: '2026-09-05 11:00:00', confirmTime: '2026-09-06 09:30:00', expireTime: '2027-09-05', operator: 'admin' },
        { id: 5, name: '天津信控', bindStatus: 'active', bindTime: '2026-09-05 11:10:00', confirmTime: '2026-09-06 10:00:00', expireTime: '2027-09-05', operator: 'admin' }
      ],
      createdAt: '2026-09-05',
      createdBy: '系统管理员',
      updatedAt: '2026-09-06',
      updatedBy: '系统管理员'
    },
    {
      id: 3,
      name: '华南区CRM',
      type: 'CRM',
      status: 'enabled',
      admin: { name: '王芳', phone: '137****9012' },
      serviceCount: 0,
      services: [],
      createdAt: '2026-09-10',
      createdBy: '系统管理员',
      updatedAt: '2026-09-10',
      updatedBy: '系统管理员'
    },
    {
      id: 4,
      name: '测试租户',
      type: 'CRM',
      status: 'disabled',
      admin: { name: '赵磊', phone: '136****3456' },
      serviceCount: 0,
      services: [],
      createdAt: '2026-09-12',
      createdBy: '测试员',
      updatedAt: '2026-09-14',
      updatedBy: '测试员'
    }
  ],

  // 全部信控服务列表（用于授权时选择）
  allServices: [
    { id: 1, name: '沈阳信控', xrmLinked: true, xrmTenantId: 1, xrmTenantName: '全区CRM' },
    { id: 2, name: '丹东信控', xrmLinked: true, xrmTenantId: 1, xrmTenantName: '全区CRM' },
    { id: 3, name: '盘锦信控', xrmLinked: true, xrmTenantId: 1, xrmTenantName: '全区CRM' },
    { id: 4, name: '北京信控', xrmLinked: true, xrmTenantId: 2, xrmTenantName: '华北区CRM' },
    { id: 5, name: '天津信控', xrmLinked: true, xrmTenantId: 2, xrmTenantName: '华北区CRM' },
    { id: 6, name: '葫芦岛信控', xrmLinked: true, xrmTenantId: 1, xrmTenantName: '全区CRM' },
    { id: 7, name: '大连信控', xrmLinked: false, xrmTenantId: null, xrmTenantName: null },
    { id: 8, name: '营口信控', xrmLinked: false, xrmTenantId: null, xrmTenantName: null },
    { id: 9, name: '锦州信控', xrmLinked: false, xrmTenantId: null, xrmTenantName: null }
  ],

  // 信控服务端 - "我的租户"数据（以沈阳信控视角）
  myTenants: [
    {
      id: 1, tenantName: '全区CRM', tenantType: 'CRM',
      bindTime: '2026-09-01 10:30:00', bindStatus: 'bound',
      confirmTime: '2026-09-02 14:20:00', authStatus: 'authorized',
      expireTime: '2027-09-01', authorizer: '信控测试3'
    },
    {
      id: 2, tenantName: '华北区CRM', tenantType: 'CRM',
      bindTime: '2026-09-15 09:00:00', bindStatus: 'bound',
      confirmTime: null, authStatus: 'unauthorized',
      expireTime: '2027-09-15', authorizer: null
    },
    {
      id: 3, tenantName: '测试租户', tenantType: 'CRM',
      bindTime: '2026-08-20 16:00:00', bindStatus: 'released',
      confirmTime: '2026-08-21 10:00:00', authStatus: 'authExpired',
      expireTime: '2026-09-20', authorizer: '信控测试3'
    }
  ],

  // 信控服务端 - "我的客户"数据（现有页面数据，参考用）
  myCustomers: [
    { id: 1, name: '信控信控', subTime: '2021-03-03 10:30:00', subStatus: 'ordered', expireTime: '2027-12-26', authTime: '2022-06-29 12:00:00', authStatus: 'authorized', authorizer: '信控测试3' },
    { id: 2, name: '交个朋友', subTime: '2021-03-05 14:00:00', subStatus: 'ordered', expireTime: '2053-12-31', authTime: '2025-11-17 10:00:00', authStatus: 'authorized', authorizer: '门店经理41' },
    { id: 3, name: '北京大区一部', subTime: '2021-06-15 09:00:00', subStatus: 'expired', expireTime: '2021-06-30', authTime: '2021-06-15 09:30:00', authStatus: 'authExpired', authorizer: 'zhangyale' },
    { id: 4, name: '北京AAA', subTime: '2024-05-22 11:00:00', subStatus: 'ordered', expireTime: '2028-12-31', authTime: null, authStatus: 'unauthorized', authorizer: null },
    { id: 5, name: '五福', subTime: '2024-07-04 10:00:00', subStatus: 'ordered', expireTime: '2074-07-04', authTime: null, authStatus: 'unauthorized', authorizer: null },
    { id: 6, name: '蓝莓产品部', subTime: '2024-07-04 10:30:00', subStatus: 'expired', expireTime: '2024-07-28', authTime: null, authStatus: 'unauthorized', authorizer: null },
    { id: 7, name: '信控木木', subTime: '2024-07-04 11:00:00', subStatus: 'expired', expireTime: '2025-05-01', authTime: '2024-07-04 12:00:00', authStatus: 'authExpired', authorizer: '信控木木' },
    { id: 8, name: '商户BB', subTime: '2026-01-30 09:00:00', subStatus: 'ordered', expireTime: '2030-12-31', authTime: '2026-09-14 10:00:00', authStatus: 'authorized', authorizer: 'liang' },
    { id: 9, name: 'btl123', subTime: '2026-09-14 08:30:00', subStatus: 'ordered', expireTime: '2031-09-14', authTime: '2026-09-14 09:00:00', authStatus: 'authorized', authorizer: 'liang' },
    { id: 10, name: '商户CC', subTime: '2026-09-14 09:00:00', subStatus: 'ordered', expireTime: '2034-12-31', authTime: '2026-09-14 10:30:00', authStatus: 'authorized', authorizer: 'liang' }
  ]
};

// ===== Helpers =====
function getStatusTag(status) {
  const map = {
    'enabled': '<span class="tag tag--success">启用</span>',
    'disabled': '<span class="tag tag--warning">停用</span>',
    'canceled': '<span class="tag tag--danger">注销</span>',
    'pending': '<span class="tag tag--warning">待确认</span>',
    'active': '<span class="tag tag--success">已生效</span>',
    'released': '<span class="tag tag--neutral">已解除</span>',
    'expired': '<span class="tag tag--danger">已过期</span>',
    'ordered': '<span class="tag tag--success">已订购</span>',
    'bound': '<span class="tag tag--primary">已绑定</span>',
    'authorized': '<span class="tag tag--success">已授权</span>',
    'unauthorized': '<span class="tag tag--warning">未授权</span>',
    'authExpired': '<span class="tag tag--danger">授权已过期</span>'
  };
  return map[status] || status;
}

function getBindStatusText(status) {
  const map = { 'pending': '待确认', 'active': '已生效', 'released': '已解除', 'expired': '已过期' };
  return map[status] || status;
}

function showToast(msg, type) {
  type = type || 'success';
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.className = 'toast toast--' + type + ' show';
  toast.innerHTML = msg;
  setTimeout(function() { toast.className = 'toast toast--' + type; }, 2500);
}

function delay(ms) { return new Promise(function(r) { setTimeout(r, ms); }); }
