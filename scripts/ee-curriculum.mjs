// 电子电气（ee）学科节点规划：9 门课程、54 个章节级节点。
// 只描述骨架与依赖；正文与习题由 knowledge/ee、exercises/ee 提供。

const n = (id, title, order, difficulty, prerequisites = [], related = [], tags = []) => ({
  id, title, order, difficulty, prerequisites, related, tags,
});

export const EE_CURRICULUM = [
  // ============ 电子电气 · 电路分析 ============
  n('ee/circuit-analysis/circuit-laws', '电路模型与基尔霍夫定律', 1, 2, [], ['ee/circuit-analysis/resistive-networks', 'ee/circuit-analysis/dynamic-circuits'], ['电路模型', '基尔霍夫定律', '参考方向', '功率', '独立变量']),
  n('ee/circuit-analysis/resistive-networks', '电阻电路与等效变换', 2, 2, ['ee/circuit-analysis/circuit-laws'], ['ee/analog-electronics/amplifier-basics'], ['节点电压法', '网孔电流法', '叠加定理', '戴维南', '诺顿']),
  n('ee/circuit-analysis/dynamic-circuits', '动态电路与暂态分析', 3, 3, ['ee/circuit-analysis/resistive-networks'], ['ee/signals-systems/lti-convolution'], ['电容', '电感', '一阶电路', '二阶电路', '暂态响应']),
  n('ee/circuit-analysis/sinusoidal-steady-state', '正弦稳态与相量法', 4, 3, ['ee/circuit-analysis/dynamic-circuits'], ['ee/signals-systems/fourier-analysis'], ['相量', '阻抗', '正弦稳态', '功率', '三相电路']),
  n('ee/circuit-analysis/frequency-response', '频率响应与谐振', 5, 3, ['ee/circuit-analysis/sinusoidal-steady-state'], ['ee/signals-systems/laplace-z-transform'], ['频率响应', '谐振', '滤波器', '传递函数', '品质因数']),
  n('ee/circuit-analysis/network-methods', '网络方程与二端口网络', 6, 4, ['ee/circuit-analysis/resistive-networks', 'ee/circuit-analysis/frequency-response'], ['ee/electromagnetic-fields/transmission-lines-guides'], ['二端口网络', '互感', '理想变压器', '网络函数', '约束关系']),

  // ============ 电子电气 · 模拟电子技术 ============
  n('ee/analog-electronics/semiconductor-devices', '半导体器件与模型', 1, 3, ['ee/circuit-analysis/circuit-laws'], ['physics/semiconductor-physics/junctions'], ['PN结', '二极管', 'BJT', 'MOSFET', '小信号模型']),
  n('ee/analog-electronics/amplifier-basics', '基本放大电路与频率响应', 2, 3, ['ee/analog-electronics/semiconductor-devices', 'ee/circuit-analysis/resistive-networks'], ['ee/circuit-analysis/frequency-response'], ['静态工作点', '共射放大', '共源放大', '频率响应', '多级放大']),
  n('ee/analog-electronics/feedback-amplifiers', '负反馈放大电路', 3, 4, ['ee/analog-electronics/amplifier-basics', 'ee/circuit-analysis/network-methods'], ['ee/control-theory/stability-compensation'], ['负反馈', '反馈组态', '深度负反馈', '增益稳定', '自激振荡']),
  n('ee/analog-electronics/differential-opamp', '差分放大器与集成运算放大器', 4, 4, ['ee/analog-electronics/feedback-amplifiers'], ['ee/analog-electronics/opamp-applications'], ['差分放大', '电流镜', '共模抑制', '集成运放', '失调']),
  n('ee/analog-electronics/opamp-applications', '运算放大器应用电路', 5, 3, ['ee/analog-electronics/differential-opamp'], ['ee/signals-systems/filter-designing'], ['虚短', '虚断', '有源滤波', '比较器', '波形发生']),
  n('ee/analog-electronics/power-supply-amplifiers', '功率放大与直流电源', 6, 4, ['ee/analog-electronics/feedback-amplifiers', 'ee/analog-electronics/opamp-applications'], ['ee/power-electronics/power-semiconductor-devices'], ['功率放大', '乙类', '甲乙类', '线性稳压', '开关电源基础']),

  // ============ 电子电气 · 数字电子技术 ============
  n('ee/digital-electronics/digital-number-logic', '数制、码制与逻辑代数', 1, 2, [], ['cs/digital-logic/boolean-logic'], ['数制', '码制', '布尔代数', '卡诺图', '最小项']),
  n('ee/digital-electronics/logic-gates', '逻辑门电路与电气特性', 2, 3, ['ee/digital-electronics/digital-number-logic', 'ee/circuit-analysis/circuit-laws'], ['cs/digital-logic/boolean-logic'], ['TTL', 'CMOS', '扇出', '三态门', '传输特性']),
  n('ee/digital-electronics/combinational-design', '组合逻辑电路设计', 3, 3, ['ee/digital-electronics/logic-gates'], ['cs/digital-logic/combinational'], ['编码器', '译码器', '加法器', '竞争冒险', 'Verilog']),
  n('ee/digital-electronics/latches-flipflops', '锁存器、触发器与时序基础', 4, 3, ['ee/digital-electronics/logic-gates'], ['cs/digital-logic/sequential'], ['SR锁存器', 'D触发器', 'JK触发器', '建立时间', '保持时间']),
  n('ee/digital-electronics/counters-registers', '计数器、寄存器与有限状态机', 5, 3, ['ee/digital-electronics/latches-flipflops'], ['cs/digital-logic/state-machines'], ['计数器', '移位寄存器', '状态机', '时序分析', '555定时器']),
  n('ee/digital-electronics/adc-dac-pld', '数模/模数转换与可编程逻辑', 6, 4, ['ee/digital-electronics/combinational-design', 'ee/digital-electronics/latches-flipflops'], ['physics/semiconductor-physics/devices'], ['ADC', 'DAC', '采样保持', '可编程逻辑', 'CPLD']),

  // ============ 电子电气 · 信号与系统 ============
  n('ee/signals-systems/signals-systems-basics', '信号与系统的基本概念', 1, 2, ['math/analysis/improper-integral'], ['ee/circuit-analysis/dynamic-circuits'], ['信号分类', '冲激信号', '系统性质', '因果性', '稳定性']),
  n('ee/signals-systems/lti-convolution', 'LTI 系统与卷积', 2, 3, ['ee/signals-systems/signals-systems-basics'], ['ee/circuit-analysis/dynamic-circuits'], ['冲激响应', '卷积积分', '卷积和', 'LTI系统', '阶跃响应']),
  n('ee/signals-systems/fourier-analysis', '傅里叶级数与傅里叶变换', 3, 3, ['ee/signals-systems/lti-convolution', 'math/analysis/fourier-series'], ['ee/circuit-analysis/frequency-response'], ['傅里叶级数', '傅里叶变换', '频谱', '帕塞瓦尔定理', '调制']),
  n('ee/signals-systems/laplace-z-transform', '拉普拉斯变换与 Z 变换', 4, 4, ['ee/signals-systems/lti-convolution', 'math/ode/constant-coefficient'], ['ee/control-theory/models-block-diagrams'], ['拉普拉斯变换', '收敛域', 'Z变换', '系统函数', '零极点']),
  n('ee/signals-systems/sampling-modulation', '采样、调制与信号重建', 5, 3, ['ee/signals-systems/fourier-analysis'], ['ee/communication-principles/analog-modulation'], ['奈奎斯特', '混叠', 'PCM', 'PAM', '复用']),
  n('ee/signals-systems/filter-designing', '滤波器设计与实现', 6, 4, ['ee/signals-systems/fourier-analysis', 'ee/signals-systems/laplace-z-transform'], ['ee/analog-electronics/opamp-applications'], ['FIR', 'IIR', '滤波器结构', '双线性变换', '窗函数']),

  // ============ 电子电气 · 自动控制原理 ============
  n('ee/control-theory/models-block-diagrams', '控制系统建模与传递函数', 1, 2, ['ee/signals-systems/laplace-z-transform', 'math/ode/constant-coefficient'], ['ee/signals-systems/lti-convolution'], ['反馈控制', '传递函数', '方框图', '梅森公式', '建模']),
  n('ee/control-theory/time-domain-analysis', '时域分析与系统性能', 2, 3, ['ee/control-theory/models-block-diagrams'], ['math/ode/linear-higher'], ['一阶系统', '二阶系统', '超调量', '稳态误差', '主导极点']),
  n('ee/control-theory/root-locus', '根轨迹法', 3, 3, ['ee/control-theory/time-domain-analysis'], ['ee/control-theory/stability-compensation'], ['根轨迹', '闭环极点', '参数整定', '广义根轨迹']),
  n('ee/control-theory/frequency-domain-analysis', '频率特性与频域分析', 4, 3, ['ee/control-theory/time-domain-analysis'], ['ee/signals-systems/fourier-analysis'], ['频率特性', 'Bode图', 'Nyquist图', '稳定裕度', '频域指标']),
  n('ee/control-theory/stability-compensation', '稳定性分析与校正', 5, 4, ['ee/control-theory/root-locus', 'ee/control-theory/frequency-domain-analysis'], ['ee/analog-electronics/feedback-amplifiers'], ['劳斯判据', '奈奎斯特判据', '串联校正', 'PID', '滞后超前校正']),
  n('ee/control-theory/state-space-control', '状态空间分析与反馈控制', 6, 4, ['ee/control-theory/stability-compensation'], ['math/algebra/eigenvalues-jordan'], ['状态方程', '能控性', '能观性', '极点配置', '状态观测器']),

  // ============ 电子电气 · 电磁场与电磁波 ============
  n('ee/electromagnetic-fields/vector-field-theory', '矢量分析与场论基础', 1, 2, ['math/analysis/multiple-integral'], ['physics/electrodynamics/vector-calculus'], ['梯度', '散度', '旋度', '高斯定理', '斯托克斯定理']),
  n('ee/electromagnetic-fields/electrostatic-fields', '静电场与边值问题', 2, 3, ['ee/electromagnetic-fields/vector-field-theory', 'physics/electromagnetism/gauss-law'], ['ee/circuit-analysis/circuit-laws'], ['库仑定律', '高斯定律', '泊松方程', '边界条件', '电容']),
  n('ee/electromagnetic-fields/steady-magnetic-fields', '恒定磁场与磁路', 3, 3, ['ee/electromagnetic-fields/vector-field-theory', 'physics/electromagnetism/magnetic-field'], ['ee/electric-machinery/magnetic-circuits-windings'], ['安培环路定律', '毕奥-萨伐尔定律', '磁矢势', '电感', '磁路']),
  n('ee/electromagnetic-fields/time-varying-fields', '时变电磁场与麦克斯韦方程组', 4, 4, ['ee/electromagnetic-fields/electrostatic-fields', 'ee/electromagnetic-fields/steady-magnetic-fields', 'physics/electromagnetism/electromagnetic-induction'], ['physics/electrodynamics/electromagnetic-waves'], ['法拉第定律', '位移电流', '麦克斯韦方程', '坡印廷矢量', '波动方程']),
  n('ee/electromagnetic-fields/plane-waves', '平面电磁波与介质界面', 5, 4, ['ee/electromagnetic-fields/time-varying-fields'], ['physics/optics/polarization'], ['平面波', '极化', '反射', '折射', '趋肤深度']),
  n('ee/electromagnetic-fields/transmission-lines-guides', '传输线、波导与天线基础', 6, 4, ['ee/electromagnetic-fields/plane-waves'], ['ee/circuit-analysis/network-methods'], ['传输线', '史密斯圆图', '波导', '天线', '驻波']),

  // ============ 电子电气 · 通信原理 ============
  n('ee/communication-principles/systems-information', '通信系统与信息论基础', 1, 2, ['ee/signals-systems/sampling-modulation', 'math/probability/random-variables'], ['math/probability/limit-theorems'], ['通信系统', '信源编码', '信息熵', '信道容量', '香农公式']),
  n('ee/communication-principles/analog-modulation', '模拟调制与解调', 2, 3, ['ee/signals-systems/fourier-analysis'], ['ee/signals-systems/sampling-modulation'], ['AM', 'DSB', 'FM', '调制解调', '噪声性能']),
  n('ee/communication-principles/baseband-transmission', '数字基带传输', 3, 4, ['ee/communication-principles/systems-information', 'ee/signals-systems/sampling-modulation'], ['ee/digital-electronics/adc-dac-pld'], ['基带码', '码间串扰', '奈奎斯特准则', '眼图', '均衡']),
  n('ee/communication-principles/digital-modulation', '数字带通调制', 4, 4, ['ee/communication-principles/baseband-transmission'], ['ee/signals-systems/fourier-analysis'], ['ASK', 'FSK', 'PSK', 'QAM', '误码率']),
  n('ee/communication-principles/channel-coding', '信道编码与差错控制', 5, 4, ['ee/communication-principles/systems-information'], ['cs/discrete-math/algebraic-structures'], ['线性分组码', '循环码', '卷积码', '维特比译码', 'CRC']),
  n('ee/communication-principles/multiplexing-synchronization', '多路复用与同步', 6, 4, ['ee/communication-principles/digital-modulation', 'ee/communication-principles/channel-coding'], ['ee/signals-systems/sampling-modulation'], ['频分复用', '时分复用', 'OFDM', '扩频', '载波同步']),

  // ============ 电子电气 · 电力电子技术 ============
  n('ee/power-electronics/power-semiconductor-devices', '功率半导体器件', 1, 3, ['ee/analog-electronics/semiconductor-devices'], ['physics/semiconductor-physics/devices'], ['功率二极管', '晶闸管', 'IGBT', 'MOSFET', '驱动保护']),
  n('ee/power-electronics/rectifier-circuits', '整流电路', 2, 3, ['ee/power-electronics/power-semiconductor-devices', 'ee/circuit-analysis/sinusoidal-steady-state'], ['ee/analog-electronics/power-supply-amplifiers'], ['单相整流', '三相整流', '可控整流', '谐波', '功率因数']),
  n('ee/power-electronics/dc-dc-converters', '直流-直流变换电路', 3, 4, ['ee/power-electronics/rectifier-circuits'], ['ee/analog-electronics/power-supply-amplifiers'], ['Buck', 'Boost', 'Buck-Boost', 'PWM', '断续模式']),
  n('ee/power-electronics/inverter-circuits', '逆变电路', 4, 4, ['ee/power-electronics/dc-dc-converters'], ['ee/electric-machinery/motor-drives-control'], ['逆变器', 'SPWM', '多电平', '谐波', '并网逆变']),
  n('ee/power-electronics/ac-ac-converters', '交流-交流变换与软开关', 5, 4, ['ee/power-electronics/rectifier-circuits', 'ee/power-electronics/dc-dc-converters'], ['ee/electric-machinery/induction-machines'], ['交流调压', '交交变频', '矩阵变换', '软开关', '谐振变换']),
  n('ee/power-electronics/power-electronics-control', '电力电子控制与应用', 6, 4, ['ee/power-electronics/inverter-circuits', 'ee/power-electronics/ac-ac-converters'], ['ee/control-theory/stability-compensation'], ['闭环控制', 'PFC', 'UPS', '变频调速', '新能源变换']),

  // ============ 电子电气 · 电机学 ============
  n('ee/electric-machinery/magnetic-circuits-windings', '磁路、绕组与电磁能量转换', 1, 3, ['ee/electromagnetic-fields/steady-magnetic-fields', 'ee/circuit-analysis/sinusoidal-steady-state'], ['physics/electromagnetism/magnetic-media'], ['磁路', '绕组', '感应电动势', '电磁转矩', '损耗']),
  n('ee/electric-machinery/transformers', '变压器', 2, 3, ['ee/electric-machinery/magnetic-circuits-windings'], ['ee/circuit-analysis/network-methods'], ['理想变压器', '等效电路', '空载试验', '短路试验', '三相变压器']),
  n('ee/electric-machinery/dc-machines', '直流电机', 3, 3, ['ee/electric-machinery/magnetic-circuits-windings'], ['ee/power-electronics/dc-dc-converters'], ['直流电机', '电枢反应', '转矩特性', '调速', '换向']),
  n('ee/electric-machinery/induction-machines', '异步电机', 4, 4, ['ee/electric-machinery/transformers', 'ee/electric-machinery/magnetic-circuits-windings'], ['ee/control-theory/models-block-diagrams'], ['旋转磁场', '转差率', '等效电路', '启动', '变频调速']),
  n('ee/electric-machinery/synchronous-machines', '同步电机', 5, 4, ['ee/electric-machinery/transformers', 'ee/electric-machinery/induction-machines'], ['ee/power-electronics/inverter-circuits'], ['同步电机', '电枢反应', '功角特性', '并网', '励磁调节']),
  n('ee/electric-machinery/motor-drives-control', '电机控制与选型', 6, 4, ['ee/electric-machinery/dc-machines', 'ee/electric-machinery/induction-machines', 'ee/electric-machinery/synchronous-machines'], ['ee/power-electronics/power-electronics-control'], ['V/f控制', '矢量控制', '直接转矩', '步进电机', '伺服电机']),
];
