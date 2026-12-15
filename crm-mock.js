// ===== CRM 端 Mock Data =====
// 当前登录租户：全区CRM

const CRM = {
  // 当前租户信息
  tenant: {
    id: 1,
    name: '全区CRM',
    type: 'CRM',
    admin: { name: '张明', phone: '138****1234', email: 'zhangming@example.com' }
  },

  // 我的信控 - 已授权服务列表（只读）
  myServices: [
    { id: 1, name: '沈阳信控', bindStatus: 'active', bindTime: '2026-09-01 10:30:00', confirmTime: '2026-09-02 14:20:00', expireTime: '2027-09-01', operator: 'admin' },
    { id: 2, name: '丹东信控', bindStatus: 'pending', bindTime: '2026-09-15 09:00:00', confirmTime: null, expireTime: '2027-09-15', operator: 'admin' },
    { id: 3, name: '盘锦信控', bindStatus: 'active', bindTime: '2026-09-01 10:35:00', confirmTime: '2026-09-02 15:00:00', expireTime: '2027-09-01', operator: 'admin' },
    { id: 6, name: '葫芦岛信控', bindStatus: 'expired', bindTime: '2025-09-20 11:00:00', confirmTime: '2025-09-21 09:30:00', expireTime: '2026-09-10', operator: 'admin' }
  ],

  // 风险清单
  riskList: [
    { id: 'R20260001', area: '沈阳', entity: '沈阳信控', custName: '辽宁某某商贸有限公司', custShort: '辽宁商贸', custType: '企业', certType: '营业执照', certNo: '91210100MA1234ABC', legalPerson: '王建国', legalPersonIdCard: '210102197501015678', contacts: [{ name: '张经理', phone: '138****1111', idCard: '210102199001011234' }, { name: '李会计', phone: '139****2222', idCard: '210102199506061234' }], content: '恶意拖欠货款，多次催收未果', amount: '51-100万', riskLevel: '恶劣', remark: '已发律师函', hasAttachment: true, createdAt: '2026-08-15 10:30:00', createdBy: '张明', updatedAt: '2026-09-10 14:00:00', updatedBy: '李娜' },
    { id: 'R20260002', area: '沈阳', entity: '沈阳信控', custName: '沈阳某某生鲜超市', custShort: '沈阳生鲜', custType: '个体工商户', certType: '营业执照', certNo: '92210100MA5678DEF', legalPerson: '李秀兰', legalPersonIdCard: '210103198505055678', contacts: [{ name: '王老板', phone: '139****2222', idCard: '210103198505055678' }], content: '开具空头支票', amount: '11-50万', riskLevel: '恶劣', remark: '', hasAttachment: true, createdAt: '2026-08-20 09:15:00', createdBy: '张明', updatedAt: '2026-09-12 11:20:00', updatedBy: '张明' },
    { id: 'R20260003', area: '丹东', entity: '丹东信控', custName: '丹东某某水产加工厂', custShort: '丹东水产', custType: '企业', certType: '营业执照', certNo: '91210600MA9012GHI', legalPerson: '陈志强', legalPersonIdCard: '210104198003156234', contacts: [{ name: '李厂长', phone: '137****3333', idCard: '210104199002023456' }], content: '合同纠纷，拒不履行付款义务', amount: '10万以内', riskLevel: '普通', remark: '诉讼中', hasAttachment: false, createdAt: '2026-09-01 14:00:00', createdBy: '王强', updatedAt: '2026-09-01 14:00:00', updatedBy: '王强' },
    { id: 'R20260004', area: '盘锦', entity: '盘锦信控', custName: '盘锦某某米业', custShort: '盘锦米业', custType: '企业', certType: '营业执照', certNo: '91211100MA3456JKL', legalPerson: '赵国华', legalPersonIdCard: '210105197811207890', contacts: [{ name: '赵总', phone: '136****4444', idCard: '210105198808087890' }, { name: '钱经理', phone: '138****5678', idCard: '210105199002023456' }], content: '供应商货款逾期3个月', amount: '11-50万', riskLevel: '普通', remark: '已协商还款计划', hasAttachment: true, createdAt: '2026-09-05 11:00:00', createdBy: '张明', updatedAt: '2026-09-15 09:30:00', updatedBy: '李娜' },
    { id: 'R20260005', area: '沈阳', entity: '沈阳信控', custName: '刘某某', custShort: '刘某', custType: '个人', certType: '身份证', certNo: '210102199503031234', legalPerson: '', legalPersonIdCard: '', contacts: [{ name: '刘某某', phone: '135****5555', idCard: '210102199503031234' }], content: '个人借款担保纠纷', amount: '10万以内', riskLevel: '普通', remark: '', hasAttachment: false, createdAt: '2026-09-08 16:30:00', createdBy: '李娜', updatedAt: '2026-09-08 16:30:00', updatedBy: '李娜' },
    { id: 'R20260006', area: '丹东', entity: '丹东信控', custName: '丹东某某物流公司', custShort: '丹东物流', custType: '企业', certType: '营业执照', certNo: '91210600MA7890MNO', legalPerson: '孙伟', legalPersonIdCard: '210106197908014567', contacts: [{ name: '孙经理', phone: '134****6666', idCard: '210106199101014567' }], content: '运输途中货物损毁，拒不赔偿', amount: '51-100万', riskLevel: '恶劣', remark: '已立案', hasAttachment: true, createdAt: '2026-09-10 09:00:00', createdBy: '王强', updatedAt: '2026-09-14 15:00:00', updatedBy: '王强' },
    { id: 'R20260007', area: '盘锦', entity: '盘锦信控', custName: '盘锦某某水产店', custShort: '盘锦水产', custType: '个体工商户', certType: '营业执照', certNo: '92211100MA2345PQR', legalPerson: '周明', legalPersonIdCard: '210107198503035678', contacts: [{ name: '周老板', phone: '133****7777', idCard: '210107199303035678' }], content: '欠款已结清，风险已解除', amount: '无', riskLevel: '无风险', remark: '2026-09-12已解除', hasAttachment: false, createdAt: '2026-08-25 10:00:00', createdBy: '张明', updatedAt: '2026-09-12 10:00:00', updatedBy: '张明' },
    { id: 'R20260008', area: '沈阳', entity: '沈阳信控', custName: '沈阳某某餐饮管理公司', custShort: '沈阳餐饮', custType: '企业', certType: '营业执照', certNo: '91210100MA6789STU', legalPerson: '吴海涛', legalPersonIdCard: '210108198204046789', contacts: [{ name: '吴经理', phone: '132****8888', idCard: '210108199404046789' }], content: '拖欠供应商货款，已失联', amount: '101万以上', riskLevel: '恶劣', remark: '法人失联', hasAttachment: true, createdAt: '2026-09-12 14:30:00', createdBy: '张明', updatedAt: '2026-09-12 14:30:00', updatedBy: '张明' },
    { id: 'R20260009', area: '丹东', entity: '丹东信控', custName: '丹东某某建材店', custShort: '丹东建材', custType: '个体工商户', certType: '营业执照', certNo: '92210600MA0123VWX', legalPerson: '郑丽华', legalPersonIdCard: '210109198606067890', contacts: [{ name: '郑老板', phone: '131****9999', idCard: '210109199606067890' }], content: '小额欠款逾期', amount: '10万以内', riskLevel: '普通', remark: '催收中', hasAttachment: false, createdAt: '2026-09-15 10:00:00', createdBy: '王强', updatedAt: '2026-09-15 10:00:00', updatedBy: '王强' },
    { id: 'R20260010', area: '沈阳', entity: '沈阳信控', custName: '沈阳某某机电设备公司', custShort: '沈阳机电', custType: '企业', certType: '营业执照', certNo: '91210100MA4567YZA', legalPerson: '钱伟', legalPersonIdCard: '210110198707078901', contacts: [{ name: '钱总', phone: '130****0000', idCard: '210110199707078901' }, { name: '孙总监', phone: '131****1234', idCard: '210110199908088901' }], content: '设备质量问题引发合同纠纷', amount: '11-50万', riskLevel: '普通', remark: '仲裁中', hasAttachment: true, createdAt: '2026-09-16 09:00:00', createdBy: '李娜', updatedAt: '2026-09-16 09:00:00', updatedBy: '李娜' }
  ],

  // 客户额度欠款（信控服务同步的数据）
  customerQuota: [
    { id: 'C001', custCode: 'KH20260001', custName: '辽宁某某商贸有限公司', realNameCheck: '信息一致', xinKongFrozen: '否', totalBaseLimit: 500000, totalTempLimit: 100000, totalRemainLimit: 280000, totalDebt: 0, totalLimit: 500000, usedLimit: 320000, usageRate: 64, salesGuarantee: 200000, storeManagerGuarantee: 50000, developDept: '沈阳开拓一部', custChannel: '线下渠道', custCategory: 'A类客户', owner: '张明', phone: '138****1234', createdAt: '2026-01-15 10:30:00', createdBy: '张明', updatedAt: '2026-09-20 14:00:00', updatedBy: '李娜', xinKongService: '沈阳信控', merchant: '沈阳大东生鲜配送中心' },
    { id: 'C002', custCode: 'KH20260002', custName: '沈阳某某生鲜超市', realNameCheck: '信息一致', xinKongFrozen: '否', totalBaseLimit: 200000, totalTempLimit: 0, totalRemainLimit: 20000, totalDebt: 50000, totalLimit: 200000, usedLimit: 180000, usageRate: 90, salesGuarantee: 80000, storeManagerGuarantee: 20000, developDept: '沈阳开拓二部', custChannel: '线下渠道', custCategory: 'B类客户', owner: '李娜', phone: '139****5678', createdAt: '2026-02-10 09:15:00', createdBy: '李娜', updatedAt: '2026-09-22 11:00:00', updatedBy: '张明', xinKongService: '沈阳信控', merchant: '沈阳铁西果蔬批发部' },
    { id: 'C003', custCode: 'KH20260003', custName: '丹东某某水产加工厂', realNameCheck: '信息一致', xinKongFrozen: '否', totalBaseLimit: 800000, totalTempLimit: 100000, totalRemainLimit: 450000, totalDebt: 0, totalLimit: 800000, usedLimit: 450000, usageRate: 56.25, salesGuarantee: 300000, storeManagerGuarantee: 80000, developDept: '丹东开拓一部', custChannel: '线下渠道', custCategory: 'A类客户', owner: '王强', phone: '137****9012', createdAt: '2026-01-20 14:00:00', createdBy: '王强', updatedAt: '2026-09-18 16:30:00', updatedBy: '王强', xinKongService: '丹东信控', merchant: '丹东振兴水产批发部' },
    { id: 'C004', custCode: 'KH20260004', custName: '盘锦某某米业', realNameCheck: '信息不一致', xinKongFrozen: '否', totalBaseLimit: 1000000, totalTempLimit: 200000, totalRemainLimit: -100000, totalDebt: 120000, totalLimit: 1000000, usedLimit: 1100000, usageRate: 110, salesGuarantee: 400000, storeManagerGuarantee: 100000, developDept: '盘锦开拓一部', custChannel: '线上渠道', custCategory: 'A类客户', owner: '赵磊', phone: '136****3456', createdAt: '2026-03-05 11:00:00', createdBy: '赵磊', updatedAt: '2026-09-25 09:30:00', updatedBy: '李娜', xinKongService: '盘锦信控', merchant: '盘锦兴隆台粮油配送站' },
    { id: 'C005', custCode: 'KH20260005', custName: '刘某某', realNameCheck: '信息一致', xinKongFrozen: '否', totalBaseLimit: 50000, totalTempLimit: 0, totalRemainLimit: 20000, totalDebt: 0, totalLimit: 50000, usedLimit: 30000, usageRate: 60, salesGuarantee: 0, storeManagerGuarantee: 0, developDept: '沈阳开拓一部', custChannel: '线上渠道', custCategory: 'C类客户', owner: '张明', phone: '135****5555', createdAt: '2026-04-12 16:30:00', createdBy: '张明', updatedAt: '2026-09-10 10:00:00', updatedBy: '张明', xinKongService: '沈阳信控', merchant: '沈阳沈河社区团购点' },
    { id: 'C006', custCode: 'KH20260006', custName: '丹东某某物流公司', realNameCheck: '信息一致', xinKongFrozen: '是', totalBaseLimit: 600000, totalTempLimit: 0, totalRemainLimit: 600000, totalDebt: 0, totalLimit: 600000, usedLimit: 0, usageRate: 0, salesGuarantee: 0, storeManagerGuarantee: 0, developDept: '丹东开拓二部', custChannel: '线下渠道', custCategory: 'B类客户', owner: '王强', phone: '134****6666', createdAt: '2026-02-28 09:00:00', createdBy: '王强', updatedAt: '2026-09-15 15:00:00', updatedBy: '王强', xinKongService: '丹东信控', merchant: '丹东元宝果蔬配送中心' },
    { id: 'C007', custCode: 'KH20260007', custName: '沈阳某某餐饮管理公司', realNameCheck: '信息不一致', xinKongFrozen: '是', totalBaseLimit: 300000, totalTempLimit: 0, totalRemainLimit: 0, totalDebt: 280000, totalLimit: 300000, usedLimit: 300000, usageRate: 100, salesGuarantee: 150000, storeManagerGuarantee: 60000, developDept: '沈阳开拓二部', custChannel: '线下渠道', custCategory: 'B类客户', owner: '张明', phone: '132****8888', createdAt: '2026-03-18 14:30:00', createdBy: '张明', updatedAt: '2026-09-26 14:30:00', updatedBy: '张明', xinKongService: '沈阳信控', merchant: '沈阳大东生鲜配送中心' },
    { id: 'C008', custCode: 'KH20260008', custName: '丹东某某建材店', realNameCheck: '信息一致', xinKongFrozen: '否', totalBaseLimit: 100000, totalTempLimit: 20000, totalRemainLimit: 18000, totalDebt: 0, totalLimit: 120000, usedLimit: 102000, usageRate: 85, salesGuarantee: 40000, storeManagerGuarantee: 10000, developDept: '丹东开拓一部', custChannel: '线下渠道', custCategory: 'C类客户', owner: '王强', phone: '131****9999', createdAt: '2026-05-08 10:00:00', createdBy: '王强', updatedAt: '2026-09-12 10:00:00', updatedBy: '王强', xinKongService: '丹东信控', merchant: '丹东振兴水产批发部' },
    { id: 'C009', custCode: 'KH20260009', custName: '盘锦某某水产店', realNameCheck: '信息一致', xinKongFrozen: '否', totalBaseLimit: 80000, totalTempLimit: 0, totalRemainLimit: 80000, totalDebt: 0, totalLimit: 80000, usedLimit: 0, usageRate: 0, salesGuarantee: 0, storeManagerGuarantee: 0, developDept: '盘锦开拓一部', custChannel: '线上渠道', custCategory: 'C类客户', owner: '赵磊', phone: '133****7777', createdAt: '2026-06-01 09:00:00', createdBy: '赵磊', updatedAt: '2026-09-08 09:00:00', updatedBy: '赵磊', xinKongService: '盘锦信控', merchant: '盘锦大洼生鲜直供点' },
    { id: 'C010', custCode: 'KH20260010', custName: '沈阳某某机电设备公司', realNameCheck: '信息一致', xinKongFrozen: '否', totalBaseLimit: 400000, totalTempLimit: 50000, totalRemainLimit: 300000, totalDebt: 0, totalLimit: 400000, usedLimit: 150000, usageRate: 37.5, salesGuarantee: 120000, storeManagerGuarantee: 30000, developDept: '沈阳开拓一部', custChannel: '线下渠道', custCategory: 'A类客户', owner: '李娜', phone: '130****0000', createdAt: '2026-02-15 13:00:00', createdBy: '张明', updatedAt: '2026-09-21 14:00:00', updatedBy: '李娜', xinKongService: '沈阳信控', merchant: '沈阳铁西果蔬批发部' }
  ],

  // 信控服务（筛选项下拉用）
  xinKongOptions: ['沈阳信控', '丹东信控', '盘锦信控', '葫芦岛信控'],
  // 各信控下的商户（筛选项联动用）
  merchantByXinKong: {
    '沈阳信控': ['沈阳大东生鲜配送中心', '沈阳铁西果蔬批发部', '沈阳沈河社区团购点'],
    '丹东信控': ['丹东振兴水产批发部', '丹东元宝果蔬配送中心'],
    '盘锦信控': ['盘锦兴隆台粮油配送站', '盘锦大洼生鲜直供点'],
    '葫芦岛信控': ['葫芦岛连山水产商行']
  },

  // 客户详情（查看弹窗 - 4个Tab）
  customerDetails: {
    'C001': {
      realName: { idCode: '210102199001011234', type: '企业', name: '辽宁某某商贸有限公司', legalPerson: '王建国', legalPersonIdCard: '210102197501015678', realNameCheck: '信息一致' },
      basic: { custCode: 'KH20260001', custName: '辽宁某某商贸有限公司', custShort: '辽宁商贸', owner: '张明', phone: '138****1234', email: 'liaoningtrade@example.com', developDept: '沈阳开拓一部', custChannel: '线下渠道', custCategory: 'A类客户', custArea: '沈阳-大东区' },
      receiver: { receiver: '李经理', receiverPhone: '139****1111', receiverArea: '沈阳-大东区', receiverAddr: '沈阳市大东区东北大马路123号' },
      other: { salesman1: '张明', salesman2: '李娜', salesman3: '', remark: '重点客户，定期回访' },
      contactAddr: { area: '沈阳-大东区', address: '沈阳市大东区东北大马路123号' },
      billAddr: { area: '沈阳-大东区', address: '沈阳市大东区东北大马路123号' },
      accounts: [{ bankCard: '6222 0200 1234 5678 901', bankName: '中国工商银行沈阳大东支行', cardHolder: '辽宁某某商贸有限公司', operateTime: '2026-01-15 11:00:00', operator: '张明' }],
      invoice: { invoiceAttr: '增值税专用发票', invoiceType: '公司', invoiceTitle: '辽宁某某商贸有限公司' },
      contracts: [{ contractNo: 'HT20260001', signTime: '2026-01-15', expireTime: '2027-01-14', merchant: '沈阳大东生鲜配送中心', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '是', isSued: '否', status: '生效中', updatedBy: '李娜', updatedTime: '2026-09-20 14:00:00' }]
    },
    'C002': {
      realName: { idCode: '210103198505055678', type: '个体工商户', name: '沈阳某某生鲜超市', legalPerson: '李秀兰', legalPersonIdCard: '210103198505055678', realNameCheck: '信息一致' },
      basic: { custCode: 'KH20260002', custName: '沈阳某某生鲜超市', custShort: '沈阳生鲜', owner: '李娜', phone: '139****5678', email: 'syfresh@example.com', developDept: '沈阳开拓二部', custChannel: '线下渠道', custCategory: 'B类客户', custArea: '沈阳-铁西区' },
      receiver: { receiver: '李秀兰', receiverPhone: '139****5678', receiverArea: '沈阳-铁西区', receiverAddr: '沈阳市铁西区建设西路88号' },
      other: { salesman1: '李娜', salesman2: '张明', salesman3: '', remark: '社区生鲜门店' },
      contactAddr: { area: '沈阳-铁西区', address: '沈阳市铁西区建设西路88号' },
      billAddr: { area: '沈阳-铁西区', address: '沈阳市铁西区建设西路88号' },
      accounts: [{ bankCard: '6228 4800 2345 6789 012', bankName: '中国农业银行沈阳铁西支行', cardHolder: '李秀兰', operateTime: '2026-02-10 09:30:00', operator: '李娜' }],
      invoice: { invoiceAttr: '增值税普通发票', invoiceType: '个人', invoiceTitle: '沈阳某某生鲜超市' },
      contracts: [{ contractNo: 'HT20260002', signTime: '2026-02-10', expireTime: '2027-02-09', merchant: '沈阳铁西果蔬批发部', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '否', isSued: '否', status: '生效中', updatedBy: '张明', updatedTime: '2026-09-22 11:00:00' }]
    },
    'C003': {
      realName: { idCode: '210104198003156234', type: '企业', name: '丹东某某水产加工厂', legalPerson: '陈志强', legalPersonIdCard: '210104198003156234', realNameCheck: '信息一致' },
      basic: { custCode: 'KH20260003', custName: '丹东某某水产加工厂', custShort: '丹东水产', owner: '王强', phone: '137****9012', email: 'ddseafood@example.com', developDept: '丹东开拓一部', custChannel: '线下渠道', custCategory: 'A类客户', custArea: '丹东-振兴区' },
      receiver: { receiver: '陈志强', receiverPhone: '137****9012', receiverArea: '丹东-振兴区', receiverAddr: '丹东市振兴区锦山大街66号' },
      other: { salesman1: '王强', salesman2: '', salesman3: '', remark: '水产加工大户' },
      contactAddr: { area: '丹东-振兴区', address: '丹东市振兴区锦山大街66号' },
      billAddr: { area: '丹东-振兴区', address: '丹东市振兴区锦山大街66号' },
      accounts: [{ bankCard: '6217 0020 3456 7890 123', bankName: '中国建设银行丹东振兴支行', cardHolder: '丹东某某水产加工厂', operateTime: '2026-01-20 14:30:00', operator: '王强' }],
      invoice: { invoiceAttr: '增值税专用发票', invoiceType: '公司', invoiceTitle: '丹东某某水产加工厂' },
      contracts: [{ contractNo: 'HT20260003', signTime: '2026-01-20', expireTime: '2027-01-19', merchant: '丹东振兴水产批发部', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '是', isSued: '否', status: '生效中', updatedBy: '王强', updatedTime: '2026-09-18 16:30:00' }]
    },
    'C004': {
      realName: { idCode: '210105197811207890', type: '企业', name: '盘锦某某米业', legalPerson: '赵国华', legalPersonIdCard: '210105197811207890', realNameCheck: '信息不一致' },
      basic: { custCode: 'KH20260004', custName: '盘锦某某米业', custShort: '盘锦米业', owner: '赵磊', phone: '136****3456', email: 'pjrice@example.com', developDept: '盘锦开拓一部', custChannel: '线上渠道', custCategory: 'A类客户', custArea: '盘锦-兴隆台区' },
      receiver: { receiver: '赵国华', receiverPhone: '136****3456', receiverArea: '盘锦-兴隆台区', receiverAddr: '盘锦市兴隆台区石油大街158号' },
      other: { salesman1: '赵磊', salesman2: '李娜', salesman3: '', remark: '额度占用较高，需关注' },
      contactAddr: { area: '盘锦-兴隆台区', address: '盘锦市兴隆台区石油大街158号' },
      billAddr: { area: '盘锦-兴隆台区', address: '盘锦市兴隆台区石油大街158号' },
      accounts: [{ bankCard: '6225 8800 4567 8901 234', bankName: '招商银行盘锦兴隆台支行', cardHolder: '盘锦某某米业', operateTime: '2026-03-05 11:30:00', operator: '赵磊' }],
      invoice: { invoiceAttr: '增值税专用发票', invoiceType: '公司', invoiceTitle: '盘锦某某米业' },
      contracts: [{ contractNo: 'HT20260004', signTime: '2026-03-05', expireTime: '2027-03-04', merchant: '盘锦兴隆台粮油配送站', hasPurchase: '是', hasPurchaseAuth: '否', hasNewPurchaseAuth: '否', isSued: '否', status: '生效中', updatedBy: '李娜', updatedTime: '2026-09-25 09:30:00' }]
    },
    'C005': {
      realName: { idCode: '210102199503031234', type: '个人', name: '刘某某', legalPerson: '', legalPersonIdCard: '', realNameCheck: '信息一致' },
      basic: { custCode: 'KH20260005', custName: '刘某某', custShort: '刘某', owner: '张明', phone: '135****5555', email: 'liumou@example.com', developDept: '沈阳开拓一部', custChannel: '线上渠道', custCategory: 'C类客户', custArea: '沈阳-沈河区' },
      receiver: { receiver: '刘某某', receiverPhone: '135****5555', receiverArea: '沈阳-沈河区', receiverAddr: '沈阳市沈河区市府大路30号' },
      other: { salesman1: '张明', salesman2: '', salesman3: '', remark: '个人小额客户' },
      contactAddr: { area: '沈阳-沈河区', address: '沈阳市沈河区市府大路30号' },
      billAddr: { area: '沈阳-沈河区', address: '沈阳市沈河区市府大路30号' },
      accounts: [{ bankCard: '6228 4800 5678 9012 345', bankName: '中国农业银行沈阳沈河支行', cardHolder: '刘某某', operateTime: '2026-04-12 16:45:00', operator: '张明' }],
      invoice: { invoiceAttr: '增值税普通发票', invoiceType: '个人', invoiceTitle: '刘某某' },
      contracts: [{ contractNo: 'HT20260005', signTime: '2026-04-12', expireTime: '2027-04-11', merchant: '沈阳沈河社区团购点', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '否', isSued: '否', status: '生效中', updatedBy: '张明', updatedTime: '2026-09-10 10:00:00' }]
    },
    'C006': {
      realName: { idCode: '210106197908014567', type: '企业', name: '丹东某某物流公司', legalPerson: '孙伟', legalPersonIdCard: '210106197908014567', realNameCheck: '信息一致' },
      basic: { custCode: 'KH20260006', custName: '丹东某某物流公司', custShort: '丹东物流', owner: '王强', phone: '134****6666', email: 'ddlogistics@example.com', developDept: '丹东开拓二部', custChannel: '线下渠道', custCategory: 'B类客户', custArea: '丹东-元宝区' },
      receiver: { receiver: '孙伟', receiverPhone: '134****6666', receiverArea: '丹东-元宝区', receiverAddr: '丹东市元宝区金山大街20号' },
      other: { salesman1: '王强', salesman2: '', salesman3: '', remark: '信控冻结，已暂停挂账' },
      contactAddr: { area: '丹东-元宝区', address: '丹东市元宝区金山大街20号' },
      billAddr: { area: '丹东-元宝区', address: '丹东市元宝区金山大街20号' },
      accounts: [{ bankCard: '6217 0020 6789 0123 456', bankName: '中国建设银行丹东元宝支行', cardHolder: '丹东某某物流公司', operateTime: '2026-02-28 09:30:00', operator: '王强' }],
      invoice: { invoiceAttr: '增值税专用发票', invoiceType: '公司', invoiceTitle: '丹东某某物流公司' },
      contracts: [{ contractNo: 'HT20260006', signTime: '2026-02-28', expireTime: '2027-02-27', merchant: '丹东元宝果蔬配送中心', hasPurchase: '否', hasPurchaseAuth: '否', hasNewPurchaseAuth: '否', isSued: '否', status: '未生效', updatedBy: '王强', updatedTime: '2026-09-15 15:00:00' }]
    },
    'C007': {
      realName: { idCode: '210108198204046789', type: '企业', name: '沈阳某某餐饮管理公司', legalPerson: '吴海涛', legalPersonIdCard: '210108198204046789', realNameCheck: '信息不一致' },
      basic: { custCode: 'KH20260007', custName: '沈阳某某餐饮管理公司', custShort: '沈阳餐饮', owner: '张明', phone: '132****8888', email: 'sycatering@example.com', developDept: '沈阳开拓二部', custChannel: '线下渠道', custCategory: 'B类客户', custArea: '沈阳-大东区' },
      receiver: { receiver: '吴海涛', receiverPhone: '132****8888', receiverArea: '沈阳-大东区', receiverAddr: '沈阳市大东区滂江街58号' },
      other: { salesman1: '张明', salesman2: '', salesman3: '', remark: '欠款严重，法人失联风险' },
      contactAddr: { area: '沈阳-大东区', address: '沈阳市大东区滂江街58号' },
      billAddr: { area: '沈阳-大东区', address: '沈阳市大东区滂江街58号' },
      accounts: [{ bankCard: '6225 8800 7890 1234 567', bankName: '招商银行沈阳大东支行', cardHolder: '沈阳某某餐饮管理公司', operateTime: '2026-03-18 15:00:00', operator: '张明' }],
      invoice: { invoiceAttr: '增值税专用发票', invoiceType: '公司', invoiceTitle: '沈阳某某餐饮管理公司' },
      contracts: [{ contractNo: 'HT20260007', signTime: '2026-03-18', expireTime: '2027-03-17', merchant: '沈阳大东生鲜配送中心', hasPurchase: '是', hasPurchaseAuth: '否', hasNewPurchaseAuth: '否', isSued: '是', status: '生效中', updatedBy: '张明', updatedTime: '2026-09-26 14:30:00' }]
    },
    'C008': {
      realName: { idCode: '210109198606067890', type: '个体工商户', name: '丹东某某建材店', legalPerson: '郑丽华', legalPersonIdCard: '210109198606067890', realNameCheck: '信息一致' },
      basic: { custCode: 'KH20260008', custName: '丹东某某建材店', custShort: '丹东建材', owner: '王强', phone: '131****9999', email: 'ddbuilding@example.com', developDept: '丹东开拓一部', custChannel: '线下渠道', custCategory: 'C类客户', custArea: '丹东-振兴区' },
      receiver: { receiver: '郑丽华', receiverPhone: '131****9999', receiverArea: '丹东-振兴区', receiverAddr: '丹东市振兴区振八街12号' },
      other: { salesman1: '王强', salesman2: '', salesman3: '', remark: '小额建材零售' },
      contactAddr: { area: '丹东-振兴区', address: '丹东市振兴区振八街12号' },
      billAddr: { area: '丹东-振兴区', address: '丹东市振兴区振八街12号' },
      accounts: [{ bankCard: '6228 4800 8901 2345 678', bankName: '中国农业银行丹东振兴支行', cardHolder: '郑丽华', operateTime: '2026-05-08 10:30:00', operator: '王强' }],
      invoice: { invoiceAttr: '增值税普通发票', invoiceType: '个体工商户', invoiceTitle: '丹东某某建材店' },
      contracts: [{ contractNo: 'HT20260008', signTime: '2026-05-08', expireTime: '2027-05-07', merchant: '丹东振兴水产批发部', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '否', isSued: '否', status: '生效中', updatedBy: '王强', updatedTime: '2026-09-12 10:00:00' }]
    },
    'C009': {
      realName: { idCode: '210107198503035678', type: '个体工商户', name: '盘锦某某水产店', legalPerson: '周明', legalPersonIdCard: '210107198503035678', realNameCheck: '信息一致' },
      basic: { custCode: 'KH20260009', custName: '盘锦某某水产店', custShort: '盘锦水产', owner: '赵磊', phone: '133****7777', email: 'pjseafood@example.com', developDept: '盘锦开拓一部', custChannel: '线上渠道', custCategory: 'C类客户', custArea: '盘锦-大洼区' },
      receiver: { receiver: '周明', receiverPhone: '133****7777', receiverArea: '盘锦-大洼区', receiverAddr: '盘锦市大洼区向海大道99号' },
      other: { salesman1: '赵磊', salesman2: '', salesman3: '', remark: '新签客户' },
      contactAddr: { area: '盘锦-大洼区', address: '盘锦市大洼区向海大道99号' },
      billAddr: { area: '盘锦-大洼区', address: '盘锦市大洼区向海大道99号' },
      accounts: [{ bankCard: '6222 0200 9012 3456 789', bankName: '中国工商银行盘锦大洼支行', cardHolder: '周明', operateTime: '2026-06-01 09:30:00', operator: '赵磊' }],
      invoice: { invoiceAttr: '增值税普通发票', invoiceType: '个体工商户', invoiceTitle: '盘锦某某水产店' },
      contracts: [{ contractNo: 'HT20260009', signTime: '2026-06-01', expireTime: '2027-05-31', merchant: '盘锦大洼生鲜直供点', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '否', isSued: '否', status: '生效中', updatedBy: '赵磊', updatedTime: '2026-09-08 09:00:00' }]
    },
    'C010': {
      realName: { idCode: '210110198707078901', type: '企业', name: '沈阳某某机电设备公司', legalPerson: '钱伟', legalPersonIdCard: '210110198707078901', realNameCheck: '信息一致' },
      basic: { custCode: 'KH20260010', custName: '沈阳某某机电设备公司', custShort: '沈阳机电', owner: '李娜', phone: '130****0000', email: 'syeme@example.com', developDept: '沈阳开拓一部', custChannel: '线下渠道', custCategory: 'A类客户', custArea: '沈阳-铁西区' },
      receiver: { receiver: '钱伟', receiverPhone: '130****0000', receiverArea: '沈阳-铁西区', receiverAddr: '沈阳市铁西区北二中路42号' },
      other: { salesman1: '李娜', salesman2: '张明', salesman3: '', remark: '机电设备供应' },
      contactAddr: { area: '沈阳-铁西区', address: '沈阳市铁西区北二中路42号' },
      billAddr: { area: '沈阳-铁西区', address: '沈阳市铁西区北二中路42号' },
      accounts: [{ bankCard: '6217 0020 0123 4567 890', bankName: '中国建设银行沈阳铁西支行', cardHolder: '沈阳某某机电设备公司', operateTime: '2026-02-15 13:30:00', operator: '张明' }],
      invoice: { invoiceAttr: '增值税专用发票', invoiceType: '公司', invoiceTitle: '沈阳某某机电设备公司' },
      contracts: [{ contractNo: 'HT20260010', signTime: '2026-02-15', expireTime: '2027-02-14', merchant: '沈阳铁西果蔬批发部', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '是', isSued: '否', status: '生效中', updatedBy: '李娜', updatedTime: '2026-09-21 14:00:00' }]
    }
  },

  // 合同管理（独立数据源，便于列表展示与到期监控）
  // 到期时间基于当前日期 2026-10-08 分层：已过期 / 7天内 / 15天内 / 30天内 / 正常
  contracts: [
    { contractNo: 'HT20260001', custCode: 'KH20260001', custName: '辽宁某某商贸有限公司', custShort: '辽宁商贸', custType: '企业', xinKongService: '沈阳信控', merchant: '沈阳大东生鲜配送中心', signTime: '2026-01-15', expireTime: '2026-10-12', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '是', isSued: '否', status: '生效中', updatedBy: '李娜', updatedTime: '2026-09-20 14:00:00', detail: { signMerchants: '(A) 沈阳大东生鲜配送中心', purchaser: '王晓龙', purchaserId: '210102198501012345', caseAmount: 0, caseRemark: '-', attachments: [{ name: '辽宁商贸采购合同.pdf' }] } },
    { contractNo: 'HT20260002', custCode: 'KH20260002', custName: '沈阳某某生鲜超市', custShort: '沈阳生鲜', custType: '个体工商户', xinKongService: '沈阳信控', merchant: '沈阳铁西果蔬批发部', signTime: '2026-02-10', expireTime: '2026-10-20', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '否', isSued: '否', status: '生效中', updatedBy: '张明', updatedTime: '2026-09-22 11:00:00', detail: { signMerchants: '(A) 沈阳铁西果蔬批发部', purchaser: '李建华', purchaserId: '210103198607083456', caseAmount: 0, caseRemark: '-', attachments: [{ name: '沈阳生鲜采购合同.pdf' }] } },
    { contractNo: 'HT20260003', custCode: 'KH20260003', custName: '丹东某某水产加工厂', custShort: '丹东水产', custType: '企业', xinKongService: '丹东信控', merchant: '丹东振兴水产批发部', signTime: '2026-01-20', expireTime: '2026-10-30', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '是', isSued: '否', status: '生效中', updatedBy: '王强', updatedTime: '2026-09-18 16:30:00', detail: { signMerchants: '(A) 丹东振兴水产批发部', purchaser: '赵强', purchaserId: '210602198902115678', caseAmount: 0, caseRemark: '-', attachments: [{ name: '丹东水产采购合同.pdf' }] } },
    { contractNo: 'HT20260004', custCode: 'KH20260004', custName: '盘锦某某米业', custShort: '盘锦米业', custType: '企业', xinKongService: '盘锦信控', merchant: '盘锦兴隆台粮油配送站', signTime: '2026-03-05', expireTime: '2026-11-05', hasPurchase: '是', hasPurchaseAuth: '否', hasNewPurchaseAuth: '否', isSued: '否', status: '生效中', updatedBy: '李娜', updatedTime: '2026-09-25 09:30:00', detail: { signMerchants: '(A) 盘锦兴隆台粮油配送站', purchaser: '孙伟', purchaserId: '211102199003047890', caseAmount: 0, caseRemark: '-', attachments: [{ name: '盘锦米业采购合同.pdf' }] } },
    { contractNo: 'HT20260005', custCode: 'KH20260005', custName: '刘某某', custShort: '刘某', custType: '个人', xinKongService: '沈阳信控', merchant: '沈阳沈河社区团购点', signTime: '2026-04-12', expireTime: '2027-04-11', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '否', isSued: '否', status: '生效中', updatedBy: '张明', updatedTime: '2026-09-10 10:00:00', detail: { signMerchants: '(A) 沈阳沈河社区团购点', purchaser: '刘某某', purchaserId: '210104199504123456', caseAmount: 0, caseRemark: '-', attachments: [{ name: '刘某采购合同.pdf' }] } },
    { contractNo: 'HT20260006', custCode: 'KH20260006', custName: '丹东某某物流公司', custShort: '丹东物流', custType: '企业', xinKongService: '丹东信控', merchant: '丹东元宝果蔬配送中心', signTime: '2026-02-28', expireTime: '2026-09-15', hasPurchase: '否', hasPurchaseAuth: '否', hasNewPurchaseAuth: '否', isSued: '否', status: '已过期', updatedBy: '王强', updatedTime: '2026-09-15 15:00:00', detail: { signMerchants: '(A) 丹东元宝果蔬配送中心', purchaser: '-', purchaserId: '-', caseAmount: 0, caseRemark: '合同已过期，待续签', attachments: [{ name: '丹东物流采购合同.pdf' }] } },
    { contractNo: 'HT20260007', custCode: 'KH20260007', custName: '沈阳某某餐饮管理公司', custShort: '沈阳餐饮', custType: '企业', xinKongService: '沈阳信控', merchant: '沈阳大东生鲜配送中心', signTime: '2026-03-18', expireTime: '2027-03-17', hasPurchase: '是', hasPurchaseAuth: '否', hasNewPurchaseAuth: '否', isSued: '是', status: '生效中', updatedBy: '张明', updatedTime: '2026-09-26 14:30:00', detail: { signMerchants: '(A) 沈阳大东生鲜配送中心', purchaser: '周涛', purchaserId: '210102199002015678', caseAmount: 280000, caseRemark: '已起诉，案件处理中', attachments: [{ name: '沈阳餐饮采购合同.pdf' }] } },
    { contractNo: 'HT20260008', custCode: 'KH20260008', custName: '丹东某某建材店', custShort: '丹东建材', custType: '个体工商户', xinKongService: '丹东信控', merchant: '丹东振兴水产批发部', signTime: '2026-05-08', expireTime: '2027-05-07', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '否', isSued: '否', status: '生效中', updatedBy: '王强', updatedTime: '2026-09-12 10:00:00', detail: { signMerchants: '(A) 丹东振兴水产批发部', purchaser: '吴明', purchaserId: '210602199106073456', caseAmount: 0, caseRemark: '-', attachments: [{ name: '丹东建材采购合同.pdf' }] } },
    { contractNo: 'HT20260009', custCode: 'KH20260009', custName: '盘锦某某水产店', custShort: '盘锦水产', custType: '个体工商户', xinKongService: '盘锦信控', merchant: '盘锦大洼生鲜直供点', signTime: '2026-06-01', expireTime: '2027-05-31', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '否', isSued: '否', status: '生效中', updatedBy: '赵磊', updatedTime: '2026-09-08 09:00:00', detail: { signMerchants: '(A) 盘锦大洼生鲜直供点', purchaser: '郑丽', purchaserId: '211102199308095678', caseAmount: 0, caseRemark: '-', attachments: [{ name: '盘锦水产采购合同.pdf' }] } },
    { contractNo: 'HT20260010', custCode: 'KH20260010', custName: '沈阳某某机电设备公司', custShort: '沈阳机电', custType: '企业', xinKongService: '沈阳信控', merchant: '沈阳铁西果蔬批发部', signTime: '2026-02-15', expireTime: '2027-02-14', hasPurchase: '是', hasPurchaseAuth: '是', hasNewPurchaseAuth: '是', isSued: '否', status: '生效中', updatedBy: '李娜', updatedTime: '2026-09-21 14:00:00', detail: { signMerchants: '(A) 沈阳铁西果蔬批发部', purchaser: '黄敏', purchaserId: '210103199012147890', caseAmount: 0, caseRemark: '-', attachments: [{ name: '沈阳机电采购合同.pdf' }] } }
  ],

  // 信控详情（信控详情弹窗）- 同一客户可能在多个信控服务下有记录，故为数组
  xinKongDetails: {
    'C001': [
      { serviceId: 'SY001', serviceName: '沈阳信控', custShort: '辽宁商贸', custType: '企业', debtAmount: 0, baseLimit: 500000, salesGuarantee: 200000, storeManagerGuarantee: 50000, usedLimit: 320000, remainLimit: 280000, tempLimit: 100000, accountDays: 30, repayDays: 15, overdueDays: 0, remainDays: 15, currentStatus: '正常', frozenAccount: '否' },
      { serviceId: 'DD001', serviceName: '丹东信控', custShort: '辽宁商贸', custType: '企业', debtAmount: 30000, baseLimit: 300000, salesGuarantee: 100000, storeManagerGuarantee: 30000, usedLimit: 250000, remainLimit: 80000, tempLimit: 50000, accountDays: 45, repayDays: 20, overdueDays: 5, remainDays: 15, currentStatus: '逾期', frozenAccount: '否' }
    ],
    'C002': [
      { serviceId: 'SY002', serviceName: '沈阳信控', custShort: '沈阳生鲜', custType: '个体工商户', debtAmount: 50000, baseLimit: 200000, salesGuarantee: 80000, storeManagerGuarantee: 20000, usedLimit: 180000, remainLimit: 20000, tempLimit: 0, accountDays: 30, repayDays: 20, overdueDays: 10, remainDays: 10, currentStatus: '逾期', frozenAccount: '否' },
      { serviceId: 'PJ003', serviceName: '盘锦信控', custShort: '沈阳生鲜', custType: '个体工商户', debtAmount: 0, baseLimit: 100000, salesGuarantee: 30000, storeManagerGuarantee: 10000, usedLimit: 60000, remainLimit: 40000, tempLimit: 0, accountDays: 20, repayDays: 12, overdueDays: 0, remainDays: 8, currentStatus: '正常', frozenAccount: '否' }
    ],
    'C003': [
      { serviceId: 'DD001', serviceName: '丹东信控', custShort: '丹东水产', custType: '企业', debtAmount: 0, baseLimit: 800000, salesGuarantee: 300000, storeManagerGuarantee: 80000, usedLimit: 450000, remainLimit: 450000, tempLimit: 100000, accountDays: 45, repayDays: 20, overdueDays: 0, remainDays: 25, currentStatus: '正常', frozenAccount: '否' },
      { serviceId: 'SY006', serviceName: '沈阳信控', custShort: '丹东水产', custType: '企业', debtAmount: 0, baseLimit: 400000, salesGuarantee: 150000, storeManagerGuarantee: 40000, usedLimit: 200000, remainLimit: 200000, tempLimit: 50000, accountDays: 30, repayDays: 15, overdueDays: 0, remainDays: 15, currentStatus: '正常', frozenAccount: '否' }
    ],
    'C004': [
      { serviceId: 'PJ001', serviceName: '盘锦信控', custShort: '盘锦米业', custType: '企业', debtAmount: 120000, baseLimit: 1000000, salesGuarantee: 400000, storeManagerGuarantee: 100000, usedLimit: 1300000, remainLimit: -100000, tempLimit: 200000, accountDays: 60, repayDays: 30, overdueDays: 15, remainDays: 15, currentStatus: '逾期', frozenAccount: '否' },
      { serviceId: 'SY007', serviceName: '沈阳信控', custShort: '盘锦米业', custType: '企业', debtAmount: 0, baseLimit: 500000, salesGuarantee: 200000, storeManagerGuarantee: 50000, usedLimit: 180000, remainLimit: 320000, tempLimit: 80000, accountDays: 30, repayDays: 15, overdueDays: 0, remainDays: 15, currentStatus: '正常', frozenAccount: '否' }
    ],
    'C005': [
      { serviceId: 'SY003', serviceName: '沈阳信控', custShort: '刘某', custType: '个人', debtAmount: 0, baseLimit: 50000, salesGuarantee: 0, storeManagerGuarantee: 0, usedLimit: 30000, remainLimit: 20000, tempLimit: 0, accountDays: 15, repayDays: 10, overdueDays: 0, remainDays: 5, currentStatus: '正常', frozenAccount: '否' },
      { serviceId: 'DD004', serviceName: '丹东信控', custShort: '刘某', custType: '个人', debtAmount: 0, baseLimit: 30000, salesGuarantee: 0, storeManagerGuarantee: 0, usedLimit: 10000, remainLimit: 20000, tempLimit: 0, accountDays: 15, repayDays: 10, overdueDays: 0, remainDays: 10, currentStatus: '正常', frozenAccount: '否' }
    ],
    'C006': [
      { serviceId: 'DD002', serviceName: '丹东信控', custShort: '丹东物流', custType: '企业', debtAmount: 0, baseLimit: 600000, salesGuarantee: 0, storeManagerGuarantee: 0, usedLimit: 0, remainLimit: 600000, tempLimit: 0, accountDays: 45, repayDays: 0, overdueDays: 0, remainDays: 45, currentStatus: '冻结', frozenAccount: '是' },
      { serviceId: 'SY008', serviceName: '沈阳信控', custShort: '丹东物流', custType: '企业', debtAmount: 0, baseLimit: 200000, salesGuarantee: 0, storeManagerGuarantee: 0, usedLimit: 0, remainLimit: 200000, tempLimit: 0, accountDays: 30, repayDays: 0, overdueDays: 0, remainDays: 30, currentStatus: '冻结', frozenAccount: '是' }
    ],
    'C007': [
      { serviceId: 'SY004', serviceName: '沈阳信控', custShort: '沈阳餐饮', custType: '企业', debtAmount: 280000, baseLimit: 300000, salesGuarantee: 150000, storeManagerGuarantee: 60000, usedLimit: 300000, remainLimit: 0, tempLimit: 0, accountDays: 30, repayDays: 30, overdueDays: 20, remainDays: 0, currentStatus: '冻结', frozenAccount: '是' },
      { serviceId: 'DD005', serviceName: '丹东信控', custShort: '沈阳餐饮', custType: '企业', debtAmount: 50000, baseLimit: 150000, salesGuarantee: 80000, storeManagerGuarantee: 20000, usedLimit: 150000, remainLimit: 0, tempLimit: 0, accountDays: 30, repayDays: 20, overdueDays: 12, remainDays: 0, currentStatus: '冻结', frozenAccount: '是' }
    ],
    'C008': [
      { serviceId: 'DD003', serviceName: '丹东信控', custShort: '丹东建材', custType: '个体工商户', debtAmount: 0, baseLimit: 100000, salesGuarantee: 40000, storeManagerGuarantee: 10000, usedLimit: 45000, remainLimit: 75000, tempLimit: 20000, accountDays: 20, repayDays: 12, overdueDays: 0, remainDays: 8, currentStatus: '正常', frozenAccount: '否' },
      { serviceId: 'PJ004', serviceName: '盘锦信控', custShort: '丹东建材', custType: '个体工商户', debtAmount: 0, baseLimit: 50000, salesGuarantee: 10000, storeManagerGuarantee: 5000, usedLimit: 20000, remainLimit: 30000, tempLimit: 10000, accountDays: 15, repayDays: 10, overdueDays: 0, remainDays: 10, currentStatus: '正常', frozenAccount: '否' }
    ],
    'C009': [
      { serviceId: 'PJ002', serviceName: '盘锦信控', custShort: '盘锦水产', custType: '个体工商户', debtAmount: 0, baseLimit: 80000, salesGuarantee: 0, storeManagerGuarantee: 0, usedLimit: 0, remainLimit: 80000, tempLimit: 0, accountDays: 15, repayDays: 0, overdueDays: 0, remainDays: 15, currentStatus: '正常', frozenAccount: '否' },
      { serviceId: 'SY009', serviceName: '沈阳信控', custShort: '盘锦水产', custType: '个体工商户', debtAmount: 0, baseLimit: 40000, salesGuarantee: 0, storeManagerGuarantee: 0, usedLimit: 0, remainLimit: 40000, tempLimit: 0, accountDays: 15, repayDays: 0, overdueDays: 0, remainDays: 15, currentStatus: '正常', frozenAccount: '否' }
    ],
    'C010': [
      { serviceId: 'SY005', serviceName: '沈阳信控', custShort: '沈阳机电', custType: '企业', debtAmount: 0, baseLimit: 400000, salesGuarantee: 120000, storeManagerGuarantee: 30000, usedLimit: 150000, remainLimit: 300000, tempLimit: 50000, accountDays: 30, repayDays: 18, overdueDays: 0, remainDays: 12, currentStatus: '正常', frozenAccount: '否' },
      { serviceId: 'DD006', serviceName: '丹东信控', custShort: '沈阳机电', custType: '企业', debtAmount: 0, baseLimit: 200000, salesGuarantee: 60000, storeManagerGuarantee: 20000, usedLimit: 80000, remainLimit: 120000, tempLimit: 30000, accountDays: 30, repayDays: 15, overdueDays: 0, remainDays: 15, currentStatus: '正常', frozenAccount: '否' }
    ]
  },

  // 商户详情（商户详情弹窗）- 同一客户可能关联多个商户，故为数组
  merchantDetails: {
    'C001': [
      { merchantName: '沈阳大东生鲜配送中心', custShort: '辽宁商贸', custType: '企业', bindXinKong: '沈阳信控', orderCount: 12, debtAmount: 0, salesGuarantee: 200000, storeManagerGuarantee: 50000, accountDays: 30, repayDays: 15, overdueDays: 0, remainDays: 15 },
      { merchantName: '沈阳铁西果蔬批发部', custShort: '辽宁商贸', custType: '企业', bindXinKong: '沈阳信控', orderCount: 5, debtAmount: 0, salesGuarantee: 80000, storeManagerGuarantee: 20000, accountDays: 30, repayDays: 15, overdueDays: 0, remainDays: 15 }
    ],
    'C002': [
      { merchantName: '沈阳铁西果蔬批发部', custShort: '沈阳生鲜', custType: '个体工商户', bindXinKong: '沈阳信控', orderCount: 8, debtAmount: 50000, salesGuarantee: 80000, storeManagerGuarantee: 20000, accountDays: 30, repayDays: 20, overdueDays: 10, remainDays: 10 },
      { merchantName: '沈阳沈河社区团购点', custShort: '沈阳生鲜', custType: '个体工商户', bindXinKong: '沈阳信控', orderCount: 3, debtAmount: 0, salesGuarantee: 20000, storeManagerGuarantee: 5000, accountDays: 15, repayDays: 10, overdueDays: 0, remainDays: 10 }
    ],
    'C003': [
      { merchantName: '丹东振兴水产批发部', custShort: '丹东水产', custType: '企业', bindXinKong: '丹东信控', orderCount: 15, debtAmount: 0, salesGuarantee: 300000, storeManagerGuarantee: 80000, accountDays: 45, repayDays: 20, overdueDays: 0, remainDays: 25 },
      { merchantName: '丹东元宝果蔬配送中心', custShort: '丹东水产', custType: '企业', bindXinKong: '丹东信控', orderCount: 6, debtAmount: 0, salesGuarantee: 100000, storeManagerGuarantee: 30000, accountDays: 30, repayDays: 15, overdueDays: 0, remainDays: 15 }
    ],
    'C004': [
      { merchantName: '盘锦兴隆台粮油配送站', custShort: '盘锦米业', custType: '企业', bindXinKong: '盘锦信控', orderCount: 20, debtAmount: 120000, salesGuarantee: 400000, storeManagerGuarantee: 100000, accountDays: 60, repayDays: 30, overdueDays: 15, remainDays: 15 },
      { merchantName: '盘锦大洼生鲜直供点', custShort: '盘锦米业', custType: '企业', bindXinKong: '盘锦信控', orderCount: 8, debtAmount: 0, salesGuarantee: 100000, storeManagerGuarantee: 20000, accountDays: 30, repayDays: 15, overdueDays: 0, remainDays: 15 }
    ],
    'C005': [
      { merchantName: '沈阳沈河社区团购点', custShort: '刘某', custType: '个人', bindXinKong: '沈阳信控', orderCount: 3, debtAmount: 0, salesGuarantee: 0, storeManagerGuarantee: 0, accountDays: 15, repayDays: 10, overdueDays: 0, remainDays: 5 },
      { merchantName: '沈阳铁西果蔬批发部', custShort: '刘某', custType: '个人', bindXinKong: '沈阳信控', orderCount: 1, debtAmount: 0, salesGuarantee: 0, storeManagerGuarantee: 0, accountDays: 15, repayDays: 10, overdueDays: 0, remainDays: 10 }
    ],
    'C006': [
      { merchantName: '丹东元宝果蔬配送中心', custShort: '丹东物流', custType: '企业', bindXinKong: '丹东信控', orderCount: 0, debtAmount: 0, salesGuarantee: 0, storeManagerGuarantee: 0, accountDays: 45, repayDays: 0, overdueDays: 0, remainDays: 45 },
      { merchantName: '丹东振兴水产批发部', custShort: '丹东物流', custType: '企业', bindXinKong: '丹东信控', orderCount: 0, debtAmount: 0, salesGuarantee: 0, storeManagerGuarantee: 0, accountDays: 30, repayDays: 0, overdueDays: 0, remainDays: 30 }
    ],
    'C007': [
      { merchantName: '沈阳大东生鲜配送中心', custShort: '沈阳餐饮', custType: '企业', bindXinKong: '沈阳信控', orderCount: 6, debtAmount: 280000, salesGuarantee: 150000, storeManagerGuarantee: 60000, accountDays: 30, repayDays: 30, overdueDays: 20, remainDays: 0 },
      { merchantName: '沈阳铁西果蔬批发部', custShort: '沈阳餐饮', custType: '企业', bindXinKong: '沈阳信控', orderCount: 2, debtAmount: 30000, salesGuarantee: 50000, storeManagerGuarantee: 10000, accountDays: 30, repayDays: 20, overdueDays: 10, remainDays: 0 }
    ],
    'C008': [
      { merchantName: '丹东振兴水产批发部', custShort: '丹东建材', custType: '个体工商户', bindXinKong: '丹东信控', orderCount: 4, debtAmount: 0, salesGuarantee: 40000, storeManagerGuarantee: 10000, accountDays: 20, repayDays: 12, overdueDays: 0, remainDays: 8 },
      { merchantName: '丹东元宝果蔬配送中心', custShort: '丹东建材', custType: '个体工商户', bindXinKong: '丹东信控', orderCount: 2, debtAmount: 0, salesGuarantee: 10000, storeManagerGuarantee: 5000, accountDays: 15, repayDays: 10, overdueDays: 0, remainDays: 10 }
    ],
    'C009': [
      { merchantName: '盘锦大洼生鲜直供点', custShort: '盘锦水产', custType: '个体工商户', bindXinKong: '盘锦信控', orderCount: 2, debtAmount: 0, salesGuarantee: 0, storeManagerGuarantee: 0, accountDays: 15, repayDays: 0, overdueDays: 0, remainDays: 15 },
      { merchantName: '盘锦兴隆台粮油配送站', custShort: '盘锦水产', custType: '个体工商户', bindXinKong: '盘锦信控', orderCount: 1, debtAmount: 0, salesGuarantee: 0, storeManagerGuarantee: 0, accountDays: 15, repayDays: 0, overdueDays: 0, remainDays: 15 }
    ],
    'C010': [
      { merchantName: '沈阳铁西果蔬批发部', custShort: '沈阳机电', custType: '企业', bindXinKong: '沈阳信控', orderCount: 10, debtAmount: 0, salesGuarantee: 120000, storeManagerGuarantee: 30000, accountDays: 30, repayDays: 18, overdueDays: 0, remainDays: 12 },
      { merchantName: '沈阳大东生鲜配送中心', custShort: '沈阳机电', custType: '企业', bindXinKong: '沈阳信控', orderCount: 4, debtAmount: 0, salesGuarantee: 50000, storeManagerGuarantee: 10000, accountDays: 30, repayDays: 15, overdueDays: 0, remainDays: 15 }
    ]
  },

  // 数据看板 - KPI数据
  dashboard: {
    kpiCards: [
      { title: '今日拦截次数', value: 3, subtitle: '恶劣级 · 实时', trend: '+2' },
      { title: '今日风险提示次数', value: 8, subtitle: '普通级 · 实时', trend: '+5' },
      { title: '恶劣级客户占比', value: '37.5%', subtitle: '存量 + 新增', trend: '+2.1%' },
      { title: '风险客户总量', value: 10, subtitle: '全区共享清单 · 点击查看', trend: '+2', click: 'riskList' },
      { title: '超总额客户数', value: 4, subtitle: '已用 > 总额 · 点击查看', trend: '+1', click: 'overLimitList' }
    ],
    // 风险态势层
    situationLayer: {
      totalByLevel: { severe: 3, normal: 4, noRisk: 3 },
      todayAdded: 2,
      todayReleased: 1,
      severeRatio: '37.5%',
      severeRatioChange: '+2.1%'
    },
    // 管控执行层
    executionLayer: {
      interceptCount7d: [1, 0, 2, 1, 0, 3, 2],
      interceptCount30d: 18,
      interceptByArea: [
        { area: '沈阳', count: 5 },
        { area: '丹东', count: 3 },
        { area: '盘锦', count: 2 }
      ],
      autoDisabledCount: 3,
      alertCount: 45
    },
    // 影响闭环层
    impactLayer: {
      passAfterAlertRate: '62.5%',
      interceptedOrders: 7,
      interceptedAmount: 2300000,
      releaseRate: '15%',
      avgProcessDays: 12
    },
    // 合同到期监控层
    contractLayer: {
      // 到期预警统计
      expiryStats: {
        within7: 1,    // 7天内到期
        within15: 1,   // 8-15天内到期
        within30: 2,   // 16-30天内到期
        expired: 1     // 已过期
      },
      // 按信控分布的到期预警数量
      byXinKong: [
        { service: '沈阳信控', within7: 1, within15: 1, within30: 0, expired: 0 },
        { service: '丹东信控', within7: 0, within15: 0, within30: 1, expired: 1 },
        { service: '盘锦信控', within7: 0, within15: 0, within30: 1, expired: 0 },
        { service: '葫芦岛信控', within7: 0, within15: 0, within30: 0, expired: 0 }
      ],
      // 即将到期明细（按到期时间升序）
      upcoming: [
        { contractNo: 'HT20260006', custName: '丹东某某物流公司', expireTime: '2026-09-15', daysLeft: -23, xinKongService: '丹东信控' },
        { contractNo: 'HT20260001', custName: '辽宁某某商贸有限公司', expireTime: '2026-10-12', daysLeft: 4, xinKongService: '沈阳信控' },
        { contractNo: 'HT20260002', custName: '沈阳某某生鲜超市', expireTime: '2026-10-20', daysLeft: 12, xinKongService: '沈阳信控' },
        { contractNo: 'HT20260003', custName: '丹东某某水产加工厂', expireTime: '2026-10-30', daysLeft: 22, xinKongService: '丹东信控' },
        { contractNo: 'HT20260004', custName: '盘锦某某米业', expireTime: '2026-11-05', daysLeft: 28, xinKongService: '盘锦信控' }
      ]
    }
  },

  // 账号管理
  accounts: [
    { id: 1, name: '张明', role: '主管理员', phone: '138****1234', email: 'zhangming@example.com', status: 'enabled', dataScope: '全部信控区域', createdAt: '2026-09-01 10:30:00', lastLogin: '2026-09-19 08:15:00' },
    { id: 2, name: '李娜', role: '风控专员', phone: '139****5678', email: 'lina@example.com', status: 'enabled', dataScope: '沈阳信控', createdAt: '2026-09-03 14:00:00', lastLogin: '2026-09-18 16:30:00' },
    { id: 3, name: '王强', role: '风控专员', phone: '137****9012', email: 'wangqiang@example.com', status: 'enabled', dataScope: '丹东信控', createdAt: '2026-09-05 09:20:00', lastLogin: '2026-09-17 10:00:00' },
    { id: 4, name: '赵磊', role: '风控专员', phone: '136****3456', email: 'zhaolei@example.com', status: 'disabled', dataScope: '盘锦信控', createdAt: '2026-09-08 11:00:00', lastLogin: '2026-09-12 09:45:00' },
    { id: 5, name: '孙丽', role: '查看员', phone: '135****7890', email: 'sunli@example.com', status: 'enabled', dataScope: '全部信控区域', createdAt: '2026-09-10 13:00:00', lastLogin: '2026-09-16 14:20:00' }
  ],

  // 角色管理
  roles: [
    { id: 1, name: '主管理员', desc: '拥有全部功能权限', userCount: 1, permissions: ['全部功能', '全部数据'], status: 'enabled', createdAt: '2026-09-01 10:30:00' },
    { id: 2, name: '风控专员', desc: '管理风险清单、查看客户数据', userCount: 3, permissions: ['客户管理', '风险清单（增删改查）', '数据看板', '我的信控'], status: 'enabled', createdAt: '2026-09-03 14:00:00' },
    { id: 3, name: '查看员', desc: '只读查看数据看板和客户数据', userCount: 1, permissions: ['数据看板（只读）', '客户额度欠款（只读）', '风险清单（只读）'], status: 'enabled', createdAt: '2026-09-10 13:00:00' }
  ],

  // 登录日志
  loginLogs: [
    { id: 1, user: '张明', role: '主管理员', loginTime: '2026-09-19 08:15:00', ip: '192.168.1.100', location: '沈阳', status: '成功', browser: 'Chrome 128' },
    { id: 2, user: '李娜', role: '风控专员', loginTime: '2026-09-18 16:30:00', ip: '192.168.1.101', location: '沈阳', status: '成功', browser: 'Chrome 128' },
    { id: 3, user: '王强', role: '风控专员', loginTime: '2026-09-17 10:00:00', ip: '10.0.1.50', location: '丹东', status: '成功', browser: 'Edge 128' },
    { id: 4, user: '赵磊', role: '风控专员', loginTime: '2026-09-12 09:45:00', ip: '10.0.2.80', location: '盘锦', status: '失败', browser: 'Chrome 127', failReason: '密码错误' },
    { id: 5, user: '孙丽', role: '查看员', loginTime: '2026-09-16 14:20:00', ip: '192.168.1.105', location: '沈阳', status: '成功', browser: 'Chrome 128' },
    { id: 6, user: '张明', role: '主管理员', loginTime: '2026-09-18 08:10:00', ip: '192.168.1.100', location: '沈阳', status: '成功', browser: 'Chrome 128' },
    { id: 7, user: '李娜', role: '风控专员', loginTime: '2026-09-17 16:00:00', ip: '192.168.1.101', location: '沈阳', status: '成功', browser: 'Chrome 128' },
    { id: 8, user: '王强', role: '风控专员', loginTime: '2026-09-16 09:50:00', ip: '10.0.1.50', location: '丹东', status: '成功', browser: 'Edge 128' }
  ],

  // 操作日志
  operationLogs: [
    { id: 1, user: '张明', role: '主管理员', action: '新增风险客户', target: '沈阳某某餐饮管理公司', detail: '风险分级：恶劣级', operateTime: '2026-09-12 14:30:00', ip: '192.168.1.100' },
    { id: 2, user: '李娜', role: '风控专员', action: '编辑风险客户', target: '辽宁某某商贸有限公司', detail: '更新备注信息', operateTime: '2026-09-10 14:00:00', ip: '192.168.1.101' },
    { id: 3, user: '张明', role: '主管理员', action: '解除风险', target: '盘锦某某水产店', detail: '欠款已结清，风险解除', operateTime: '2026-09-12 10:00:00', ip: '192.168.1.100' },
    { id: 4, user: '王强', role: '风控专员', action: '导入风险客户', target: '批量导入3条', detail: '导入文件：丹东风险客户.xlsx', operateTime: '2026-09-15 10:00:00', ip: '10.0.1.50' },
    { id: 5, user: '张明', role: '主管理员', action: '新增账号', target: '孙丽', detail: '角色：查看员', operateTime: '2026-09-10 13:00:00', ip: '192.168.1.100' },
    { id: 6, user: '李娜', role: '风控专员', action: '编辑风险客户', target: '沈阳某某生鲜超市', detail: '更新涉及金额', operateTime: '2026-09-12 11:20:00', ip: '192.168.1.101' },
    { id: 7, user: '张明', role: '主管理员', action: '编辑账号', target: '赵磊', detail: '停用账号', operateTime: '2026-09-08 11:00:00', ip: '192.168.1.100' },
    { id: 8, user: '王强', role: '风控专员', action: '新增风险客户', target: '丹东某某建材店', detail: '风险分级：普通级', operateTime: '2026-09-15 10:00:00', ip: '10.0.1.50' },
    { id: 9, user: '张明', role: '主管理员', action: '导出风险清单', target: '全部', detail: '导出10条记录', operateTime: '2026-09-16 09:00:00', ip: '192.168.1.100' },
    { id: 10, user: '李娜', role: '风控专员', action: '新增风险客户', target: '沈阳某某机电设备公司', detail: '风险分级：普通级', operateTime: '2026-09-16 09:00:00', ip: '192.168.1.101' }
  ]
};

// ===== CRM 端 Helpers =====
function getRiskTag(level) {
  const map = {
    '恶劣': '<span class="tag tag--danger">恶劣</span>',
    '普通': '<span class="tag tag--warning">普通</span>',
    '无风险': '<span class="tag tag--success">无风险</span>'
  };
  return map[level] || level;
}

function getCustomerStatusTag(status) {
  const map = {
    '正常': '<span class="tag tag--success">正常</span>',
    '逾期': '<span class="tag tag--danger">逾期</span>',
    '冻结': '<span class="tag tag--neutral">冻结</span>'
  };
  return map[status] || status;
}

function getBindStatusTag(status) {
  const map = {
    'pending': '<span class="tag tag--warning">待确认</span>',
    'active': '<span class="tag tag--success">已生效</span>',
    'expired': '<span class="tag tag--danger">已过期</span>'
  };
  return map[status] || status;
}

function getAccountStatusTag(status) {
  const map = {
    'enabled': '<span class="tag tag--success">启用</span>',
    'disabled': '<span class="tag tag--warning">停用</span>'
  };
  return map[status] || status;
}

function getLoginStatusTag(status) {
  const map = {
    '成功': '<span class="tag tag--success">成功</span>',
    '失败': '<span class="tag tag--danger">失败</span>'
  };
  return map[status] || status;
}

function formatMoney(num) {
  return '¥' + num.toLocaleString('zh-CN');
}

function crmShowToast(msg, type) {
  type = type || 'success';
  const toast = document.getElementById('crmToast');
  if (!toast) return;
  toast.className = 'toast toast--' + type + ' show';
  toast.innerHTML = msg;
  setTimeout(function() { toast.className = 'toast toast--' + type; }, 2500);
}

function crmEscapeHtml(s) {
  if (!s) return '';
  return String(s).replace(/[&<>"']/g, function(c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
