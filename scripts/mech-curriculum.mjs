// 机械与能源（mech）学科节点规划：6 门课程、36 个章节级节点。
// 只描述骨架与依赖；正文与习题由 knowledge/mech、exercises/mech 提供。

const n = (id, title, order, difficulty, prerequisites = [], related = [], tags = []) => ({
  id, title, order, difficulty, prerequisites, related, tags,
});

export const MECH_CURRICULUM = [
  // ============ 机械与能源 · 工程力学 ============
  n('mech/engineering-mechanics/statics-equilibrium', '静力学基础与力系平衡', 1, 2, [], ['physics/mechanics/newton-laws'], ['静力学', '约束', '受力分析', '力系简化', '平衡方程']),
  n('mech/engineering-mechanics/axial-tension-compression', '轴向拉压与材料性能', 2, 2, ['mech/engineering-mechanics/statics-equilibrium'], [], ['应力', '应变', '胡克定律', '许用应力', '刚度']),
  n('mech/engineering-mechanics/shear-torsion', '剪切、挤压与圆轴扭转', 3, 3, ['mech/engineering-mechanics/axial-tension-compression'], ['mech/engineering-mechanics/bending'], ['剪切应力', '挤压强度', '扭矩', '扭转切应力', '极惯性矩']),
  n('mech/engineering-mechanics/bending', '梁的弯曲内力与应力', 4, 3, ['mech/engineering-mechanics/statics-equilibrium', 'mech/engineering-mechanics/axial-tension-compression'], ['mech/engineering-mechanics/shear-torsion'], ['剪力图', '弯矩图', '正应力', '挠度', '截面几何性质']),
  n('mech/engineering-mechanics/combined-loading', '组合变形与强度理论', 5, 4, ['mech/engineering-mechanics/shear-torsion', 'mech/engineering-mechanics/bending'], ['mech/machine-design/design-strength'], ['组合变形', '应力状态', '强度理论', '主应力', '弯扭组合']),
  n('mech/engineering-mechanics/stability-fatigue', '压杆稳定与疲劳基础', 6, 4, ['mech/engineering-mechanics/combined-loading'], ['mech/machine-design/design-strength'], ['压杆稳定', '欧拉公式', '疲劳', '应力集中', '安全设计']),

  // ============ 机械与能源 · 流体力学 ============
  n('mech/fluid-mechanics/fluid-properties-statics', '流体性质与静力学', 1, 2, ['physics/mechanics/fluids'], ['physics/mechanics/work-energy'], ['连续介质', '黏度', '静水压强', '浮力', '压力体']),
  n('mech/fluid-mechanics/kinematics-continuity', '流体运动学与连续性方程', 2, 3, ['mech/fluid-mechanics/fluid-properties-statics', 'math/analysis/multiple-integral'], [], ['流线', '迹线', '连续性方程', '流函数', '雷诺输运']),
  n('mech/fluid-mechanics/bernoulli-momentum', '伯努利方程与动量方程', 3, 3, ['mech/fluid-mechanics/kinematics-continuity'], [], ['伯努利方程', '文丘里', '动量方程', '控制体', '水头损失']),
  n('mech/fluid-mechanics/pipe-flow', '管内流动与沿程/局部损失', 4, 3, ['mech/fluid-mechanics/bernoulli-momentum'], ['mech/heat-transfer/convection'], ['层流', '湍流', '雷诺数', '沿程阻力', '穆迪图']),
  n('mech/fluid-mechanics/boundary-layer-drag', '边界层与绕流阻力', 5, 4, ['mech/fluid-mechanics/pipe-flow'], [], ['边界层', '分离', '阻力系数', '升力', '相似准则']),
  n('mech/fluid-mechanics/compressible-turbomachines', '可压缩流与流体机械', 6, 4, ['mech/fluid-mechanics/bernoulli-momentum', 'mech/fluid-mechanics/boundary-layer-drag'], ['mech/engineering-thermodynamics/ideal-gas-processes'], ['马赫数', '激波', '喷管', '泵', '水轮机']),

  // ============ 机械与能源 · 工程热力学 ============
  n('mech/engineering-thermodynamics/thermodynamic-laws', '基本概念与热力学定律', 1, 2, ['physics/thermology/first-law', 'physics/thermology/second-law'], [], ['热力系统', '状态参量', '热力学第一定律', '热力学第二定律', '熵']),
  n('mech/engineering-thermodynamics/ideal-gas-processes', '理想气体性质与过程', 2, 3, ['mech/engineering-thermodynamics/thermodynamic-laws'], ['physics/thermology/processes'], ['理想气体', '定容过程', '定压过程', '绝热过程', '多变过程']),
  n('mech/engineering-thermodynamics/steam-moist-air', '水蒸气与湿空气', 3, 3, ['mech/engineering-thermodynamics/ideal-gas-processes'], ['physics/thermology/phase-transition'], ['水蒸气', '相变', '焓湿图', '湿空气', '相对湿度']),
  n('mech/engineering-thermodynamics/power-cycles', '气体动力循环与蒸汽动力循环', 4, 4, ['mech/engineering-thermodynamics/steam-moist-air'], [], ['朗肯循环', '奥托循环', '布雷顿循环', '热效率', '回热']),
  n('mech/engineering-thermodynamics/refrigeration-cycles', '制冷循环与热泵', 5, 4, ['mech/engineering-thermodynamics/power-cycles'], ['mech/heat-transfer/heat-exchangers'], ['逆卡诺循环', '蒸气压缩制冷', 'COP', '吸收式制冷', '热泵']),
  n('mech/engineering-thermodynamics/combustion-exergy', '燃烧与㶲分析', 6, 4, ['mech/engineering-thermodynamics/refrigeration-cycles'], ['chemistry/physical-chem/thermo-second'], ['燃烧', '理论空气量', '㶲', '节能', '㶲效率']),

  // ============ 机械与能源 · 传热学 ============
  n('mech/heat-transfer/heat-conduction', '导热理论基础', 1, 2, ['mech/engineering-thermodynamics/thermodynamic-laws'], [], ['傅里叶定律', '导热微分方程', '热扩散率', '导热系数', '稳态导热']),
  n('mech/heat-transfer/steady-conduction', '稳态导热与肋片', 2, 3, ['mech/heat-transfer/heat-conduction'], [], ['一维导热', '热阻', '肋片效率', '接触热阻', '临界绝热层']),
  n('mech/heat-transfer/transient-conduction', '非稳态导热', 3, 3, ['mech/heat-transfer/steady-conduction'], [], ['集总参数', '毕渥数', '傅里叶数', '半无限大物体', '周期性导热']),
  n('mech/heat-transfer/convection', '对流换热', 4, 3, ['mech/heat-transfer/heat-conduction', 'mech/fluid-mechanics/pipe-flow'], ['mech/fluid-mechanics/boundary-layer-drag'], ['边界层', '相似准则', '努塞尔数', '强迫对流', '自然对流']),
  n('mech/heat-transfer/radiation', '热辐射与辐射换热', 5, 3, ['mech/heat-transfer/heat-conduction'], ['physics/optics/laser-quantum-optics'], ['黑体', '普朗克定律', '斯蒂芬-玻尔兹曼', '角系数', '辐射屏蔽']),
  n('mech/heat-transfer/heat-exchangers', '换热器与传质基础', 6, 4, ['mech/heat-transfer/convection', 'mech/heat-transfer/radiation'], [], ['换热器', '对数平均温差', '效能-传热单元数', '沸腾', '凝结']),

  // ============ 机械与能源 · 机械原理 ============
  n('mech/theory-of-machines/mechanism-structure', '机构组成与自由度', 1, 2, ['physics/mechanics/rigid-body'], [], ['构件', '运动副', '机构自由度', '虚约束', '机构运动简图']),
  n('mech/theory-of-machines/linkage-analyze', '平面连杆机构与运动分析', 2, 3, ['mech/theory-of-machines/mechanism-structure', 'math/analysis/multivariable-differential'], [], ['铰链四杆', '曲柄存在条件', '急回特性', '机构运动分析', '传动角']),
  n('mech/theory-of-machines/cam-design', '凸轮机构设计', 3, 3, ['mech/theory-of-machines/linkage-analyze'], ['mech/theory-of-machines/friction-mechanisms'], ['从动件运动规律', '凸轮轮廓', '压力角', '滚子半径', '基圆']),
  n('mech/theory-of-machines/gear-transmission', '齿轮传动与轮系', 4, 4, ['mech/theory-of-machines/linkage-analyze'], ['mech/machine-design/gears-drives'], ['渐开线', '分度圆', '重合度', '行星轮系', '传动比']),
  n('mech/theory-of-machines/friction-mechanisms', '间歇运动与摩擦机构', 5, 3, ['mech/theory-of-machines/cam-design', 'mech/theory-of-machines/gear-transmission'], ['mech/machine-design/belts-chains'], ['棘轮', '槽轮', '不完全齿轮', '带传动', '链传动']),
  n('mech/theory-of-machines/mechanism-balancing', '机构动力学与平衡', 6, 4, ['mech/theory-of-machines/gear-transmission', 'mech/theory-of-machines/friction-mechanisms'], ['physics/mechanics/rigid-body'], ['惯性力', '飞轮', '平衡', '机械效率', '速度波动']),

  // ============ 机械与能源 · 机械设计基础 ============
  n('mech/machine-design/design-strength', '机械设计基础与强度计算', 1, 2, ['mech/engineering-mechanics/combined-loading'], ['mech/engineering-mechanics/stability-fatigue'], ['设计准则', '许用应力', '疲劳强度', '接触强度', '安全系数']),
  n('mech/machine-design/connections', '连接件设计', 2, 3, ['mech/machine-design/design-strength'], ['mech/engineering-mechanics/shear-torsion'], ['螺纹连接', '键连接', '销连接', '焊接', '过盈配合']),
  n('mech/machine-design/shafts-bearings', '轴与轴承', 3, 3, ['mech/machine-design/design-strength'], ['mech/engineering-mechanics/bending'], ['轴', '滚动轴承', '滑动轴承', '轴的强度', '寿命计算']),
  n('mech/machine-design/gears-drives', '齿轮与蜗杆传动设计', 4, 4, ['mech/machine-design/connections', 'mech/machine-design/shafts-bearings', 'mech/theory-of-machines/gear-transmission'], [], ['齿轮设计', '模数', '齿面接触疲劳', '齿根弯曲疲劳', '蜗杆传动']),
  n('mech/machine-design/belts-chains', '带传动、链传动与联轴器', 5, 3, ['mech/machine-design/gears-drives'], ['mech/theory-of-machines/friction-mechanisms'], ['V带', '链传动', '弹性滑动', '联轴器', '离合器']),
  n('mech/machine-design/design-systems', '机械系统设计与现代设计方法', 6, 4, ['mech/machine-design/gears-drives', 'mech/machine-design/belts-chains'], [], ['传动方案', '结构设计', '可靠性', '有限元', '优化设计']),
];
