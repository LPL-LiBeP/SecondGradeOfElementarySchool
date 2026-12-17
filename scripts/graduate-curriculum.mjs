// 研究生课程章节级节点规划。由 curriculum.mjs 合并进 CURRICULUM。
// 统一用 order 表示课程内建议顺序；prerequisites 只引用已存在节点。
const n = (id, title, order, difficulty, prerequisites = [], related = [], tags = []) => ({
  id, title, order, difficulty, prerequisites, related, tags,
});

export const GRADUATE_CURRICULUM = [
  // ============ 数学 · 交换代数 ============
  n('math/commutative-algebra/modules', '模与模同态', 1, 4, ['math/abstract-algebra/rings-ideals'], [], ['模', '模同态', '正合列', '自由模']),
  n('math/commutative-algebra/localization', '局部化与局部环', 2, 4, ['math/commutative-algebra/modules'], [], ['局部化', '局部环', '素理想', '概形预备']),
  n('math/commutative-algebra/noetherian-artinian', 'Noetherian 与 Artinian 环', 3, 4, ['math/commutative-algebra/modules'], [], ['Noetherian环', 'Artinian环', '升链条件', 'Noether正规化']),
  n('math/commutative-algebra/integral-dependence', '整扩张与整闭', 4, 4, ['math/commutative-algebra/noetherian-artinian'], [], ['整扩张', '整闭整环', '提升定理', '整闭包']),
  n('math/commutative-algebra/dimension', 'Krull 维数与维数理论', 5, 5, ['math/commutative-algebra/noetherian-artinian'], [], ['Krull维数', '素理想链', '维数定理', '完备化']),
  n('math/commutative-algebra/homological-algebra', '同调代数初步', 6, 5, ['math/commutative-algebra/modules'], [], ['正合函子', '导出函子', 'Ext', 'Tor']),

  // ============ 数学 · 代数几何 ============
  n('math/algebraic-geometry/varieties', '代数簇与 Hilbert 零点定理', 1, 4, ['math/abstract-algebra/rings-ideals'], [], ['代数簇', 'Hilbert零点定理', 'Zariski拓扑', '射影簇']),
  n('math/algebraic-geometry/affine-schemes', '仿射概形', 2, 5, ['math/algebraic-geometry/varieties', 'math/commutative-algebra/localization'], [], ['仿射概形', '结构层', '光谱', '茎']),
  n('math/algebraic-geometry/schemes', '概形与态射', 3, 5, ['math/algebraic-geometry/affine-schemes'], [], ['概形', '粘合', '纤维积', '分离态射']),
  n('math/algebraic-geometry/sheaf-cohomology', '凝聚层与上同调', 4, 5, ['math/algebraic-geometry/schemes'], [], ['层', '上同调', '凝聚层', 'Čech上同调']),
  n('math/algebraic-geometry/divisors', '除子与线丛', 5, 4, ['math/algebraic-geometry/schemes'], [], ['除子', '线丛', 'Picard群', '相交数']),
  n('math/algebraic-geometry/curves-surfaces', '代数曲线与曲面初步', 6, 5, ['math/algebraic-geometry/sheaf-cohomology', 'math/algebraic-geometry/divisors'], [], ['代数曲线', 'Riemann-Roch', '曲面', '相交理论']),

  // ============ 数学 · 黎曼几何 ============
  n('math/riemannian-geometry/metric-connection', '黎曼度量与 Levi-Civita 联络', 1, 4, ['math/manifolds/connections-curvature'], [], ['黎曼度量', 'Levi-Civita联络', '协变导数', '等距']),
  n('math/riemannian-geometry/geodesics', '测地线与指数映射', 2, 4, ['math/riemannian-geometry/metric-connection'], [], ['测地线', '指数映射', '完备性', 'Hopf-Rinow']),
  n('math/riemannian-geometry/curvature-tensor', '曲率张量与截面曲率', 3, 5, ['math/riemannian-geometry/metric-connection'], [], ['曲率张量', '截面曲率', 'Ricci曲率', 'Bianchi恒等式']),
  n('math/riemannian-geometry/jacobi-fields', 'Jacobi 场与共轭点', 4, 5, ['math/riemannian-geometry/geodesics'], [], ['Jacobi场', '共轭点', '指数映射', '割迹']),
  n('math/riemannian-geometry/comparison-theorems', '曲率比较定理', 5, 5, ['math/riemannian-geometry/curvature-tensor', 'math/riemannian-geometry/jacobi-fields'], [], ['Rauch比较', 'Toponogov比较', '球面定理', '割迹']),
  n('math/riemannian-geometry/homogeneous-spaces', '齐性空间与对称空间', 6, 4, ['math/riemannian-geometry/curvature-tensor'], [], ['齐性空间', '对称空间', 'Cartan分解', '非负曲率']),

  // ============ 数学 · 李群与李代数 ============
  n('math/lie-groups/lie-groups', '李群与左不变向量场', 1, 4, ['math/manifolds/smooth-manifolds'], [], ['李群', '左不变向量场', '李群同态', '单位元切空间']),
  n('math/lie-groups/lie-algebras', '李代数及其理想', 2, 4, ['math/lie-groups/lie-groups'], [], ['李代数', '李括号', '理想', '可解与半单']),
  n('math/lie-groups/exponential-map', '指数映射与 BCH 公式', 3, 4, ['math/lie-groups/lie-groups', 'math/lie-groups/lie-algebras'], [], ['指数映射', 'BCH公式', '局部同构', '伴随表示']),
  n('math/lie-groups/representation-basics', '李代数表示论初步', 4, 5, ['math/lie-groups/lie-algebras'], [], ['表示', '不可约表示', '最高权', 'Verma模']),
  n('math/lie-groups/root-systems', '根系与 Cartan 子代数', 5, 5, ['math/lie-groups/representation-basics'], [], ['根空间分解', 'Cartan子代数', '根系', 'Weyl群']),
  n('math/lie-groups/compact-groups', '紧李群及其表示', 6, 5, ['math/lie-groups/representation-basics'], [], ['紧李群', '极大环面', 'Peter-Weyl', 'Weyl特征公式']),

  // ============ 数学 · 随机分析 ============
  n('math/stochastic-calculus/continuous-martingales', '连续时间鞅', 1, 4, ['math/stochastic-processes/brownian-martingale'], [], ['鞅', '停时', '可选停时定理', '一致可积']),
  n('math/stochastic-calculus/ito-integral', 'Itô 积分', 2, 4, ['math/stochastic-calculus/continuous-martingales'], [], ['Itô积分', '预测过程', '等距', '随机积分']),
  n('math/stochastic-calculus/ito-formula', 'Itô 公式与乘积法则', 3, 4, ['math/stochastic-calculus/ito-integral'], [], ['Itô公式', '二次变差', '乘积法则', '随机指数']),
  n('math/stochastic-calculus/sdes', '随机微分方程', 4, 5, ['math/stochastic-calculus/ito-formula'], [], ['随机微分方程', '强解', '弱解', '存在唯一性']),
  n('math/stochastic-calculus/girsanov', 'Girsanov 定理与等价测度', 5, 5, ['math/stochastic-calculus/ito-formula'], [], ['Girsanov定理', '等价测度', '测度变换', 'Radon-Nikodym']),
  n('math/stochastic-calculus/jump-processes', '跳跃过程与 Lévy 过程', 6, 5, ['math/stochastic-calculus/ito-integral', 'math/stochastic-calculus/continuous-martingales'], [], ['Lévy过程', '泊松随机测度', '跳跃', '补偿']),

  // ============ 数学 · 代数数论 ============
  n('math/algebraic-number-theory/number-fields', '数域与代数整数', 1, 4, ['math/abstract-algebra/fields-extensions'], [], ['数域', '代数整数', '整闭包', '迹与范数']),
  n('math/algebraic-number-theory/dedekind-domains', 'Dedekind 整环与理想分解', 2, 4, ['math/algebraic-number-theory/number-fields'], [], ['Dedekind整环', '理想分解', '分式理想', '类群']),
  n('math/algebraic-number-theory/ramification', '判别式与分歧', 3, 5, ['math/algebraic-number-theory/dedekind-domains'], [], ['判别式', '分歧', '惯性群', '分歧指数']),
  n('math/algebraic-number-theory/minkowski-geometry', 'Minkowski 理论、类群与单位群', 4, 5, ['math/algebraic-number-theory/number-fields', 'math/algebraic-number-theory/dedekind-domains'], [], ['Minkowski界', '类数', '单位群', 'Dirichlet单位定理']),
  n('math/algebraic-number-theory/zeta-functions', 'Dedekind ζ 函数', 5, 5, ['math/algebraic-number-theory/dedekind-domains'], [], ['ζ函数', 'Euler积', '解析类数公式', 'L函数']),
  n('math/algebraic-number-theory/local-fields', 'p 进数与局部域', 6, 5, ['math/algebraic-number-theory/dedekind-domains'], [], ['p进数', '局部域', 'Hensel引理', '赋值']),

  // ============ 数学 · 偏微分方程 II ============
  n('math/advanced-pde/sobolev-spaces', 'Sobolev 空间与嵌入定理', 1, 5, ['math/real-analysis/lp-spaces'], [], ['Sobolev空间', '弱导数', 'Sobolev嵌入', '紧嵌入']),
  n('math/advanced-pde/weak-solutions', '弱解与变分形式', 2, 5, ['math/advanced-pde/sobolev-spaces', 'math/pde/laplace-equation'], [], ['弱解', '变分形式', 'Lax-Milgram', '存在唯一性']),
  n('math/advanced-pde/elliptic-regularity', '椭圆方程的正则性', 3, 5, ['math/advanced-pde/weak-solutions'], [], ['椭圆正则性', 'Schauder估计', '能量估计', 'Harnack不等式']),
  n('math/advanced-pde/energy-methods', '能量方法与双曲方程', 4, 5, ['math/advanced-pde/weak-solutions', 'math/pde/wave-equation'], [], ['能量方法', '双曲方程', '波动方程', '有限传播速度']),
  n('math/advanced-pde/semigroup-parabolic', '算子半群与抛物方程', 5, 5, ['math/advanced-pde/weak-solutions', 'math/pde/heat-equation'], [], ['算子半群', '抛物方程', '极大单调', '热核']),
  n('math/advanced-pde/nonlinear-pde', '非线性偏微分方程选讲', 6, 5, ['math/advanced-pde/energy-methods'], [], ['非线性PDE', '不动点法', '爆破', '变分法']),

  // ============ 物理 · 高等量子力学 ============
  n('physics/advanced-quantum-mechanics/symmetry-angular', '量子力学中的对称性与角动量', 1, 4, ['physics/quantum-mechanics/angular-momentum'], [], ['对称性', '角动量', '旋转群', 'Wigner-Eckart']),
  n('physics/advanced-quantum-mechanics/path-integral', '路径积分', 2, 4, ['physics/quantum-mechanics/wave-function'], [], ['路径积分', '传播子', '作用量', '半经典近似']),
  n('physics/advanced-quantum-mechanics/second-quantization', '二次量子化', 3, 5, ['physics/quantum-mechanics/identical-particles'], [], ['二次量子化', '产生湮灭算符', 'Fock空间', '场算符']),
  n('physics/advanced-quantum-mechanics/dirac-equation', 'Dirac 方程与相对论性量子力学', 4, 5, ['physics/quantum-mechanics/operators'], [], ['Dirac方程', '自旋', '相对论量子力学', '正电子']),
  n('physics/advanced-quantum-mechanics/scattering-theory', '形式散射理论', 5, 5, ['physics/quantum-mechanics/scattering'], [], ['S矩阵', 'Lippmann-Schwinger', '分波法', '光学定理']),
  n('physics/advanced-quantum-mechanics/open-quantum', '密度矩阵与开放量子系统', 6, 5, ['physics/quantum-mechanics/perturbation'], [], ['密度矩阵', '开放系统', 'Lindblad方程', '退相干']),

  // ============ 物理 · 量子场论 ============
  n('physics/quantum-field-theory/free-fields', '自由场量子化', 1, 5, ['physics/advanced-quantum-mechanics/second-quantization'], [], ['自由场', '场量子化', '传播子', '正则量子化']),
  n('physics/quantum-field-theory/feynman-rules', '相互作用表象与 Feynman 规则', 2, 5, ['physics/quantum-field-theory/free-fields'], [], ['相互作用表象', 'Feynman规则', 'S矩阵', '散射截面']),
  n('physics/quantum-field-theory/path-integral-qft', '路径积分与生成泛函', 3, 5, ['physics/quantum-field-theory/free-fields'], [], ['路径积分', '生成泛函', 'Wick定理', '连通图']),
  n('physics/quantum-field-theory/qed', '量子电动力学与规范原理', 4, 5, ['physics/quantum-field-theory/feynman-rules', 'physics/electrodynamics/field-lagrangian'], [], ['QED', '规范原理', '局域规范不变性', '费米子']),
  n('physics/quantum-field-theory/renormalization', '正则化与重整化', 5, 5, ['physics/quantum-field-theory/feynman-rules'], [], ['正则化', '重整化', '跑动耦合', '反常维度']),
  n('physics/quantum-field-theory/nonabelian-gauge', '非阿贝尔规范场', 6, 5, ['physics/quantum-field-theory/qed'], [], ['非阿贝尔规范场', 'Yang-Mills', '色荷', '渐近自由']),

  // ============ 物理 · 高等统计物理 ============
  n('physics/advanced-statistical-mechanics/ensembles', '系综理论复习', 1, 4, ['physics/statistical-mechanics/statistical-foundations'], [], ['系综', '微正则系综', '正则系综', '巨正则系综']),
  n('physics/advanced-statistical-mechanics/quantum-ensembles', '量子系综与密度矩阵', 2, 4, ['physics/statistical-mechanics/quantum-statistics'], [], ['量子统计', '密度矩阵', 'Bose-Einstein', 'Fermi-Dirac']),
  n('physics/advanced-statistical-mechanics/mean-field', '平均场与临界现象', 3, 5, ['physics/statistical-mechanics/phase-transitions-critical'], [], ['平均场理论', '临界指数', '标度律', 'Landau理论']),
  n('physics/advanced-statistical-mechanics/renormalization-group', '重整化群', 4, 5, ['physics/advanced-statistical-mechanics/mean-field'], [], ['重整化群', '固定点', '普适类', '标度变换']),
  n('physics/advanced-statistical-mechanics/nonequilibrium', '非平衡统计力学', 5, 5, ['physics/statistical-mechanics/kinetic-non-equilibrium'], [], ['非平衡统计', 'Boltzmann方程', '输运', 'H定理']),
  n('physics/advanced-statistical-mechanics/fluctuation-theorems', '涨落定理与随机热力学', 6, 5, ['physics/advanced-statistical-mechanics/nonequilibrium'], [], ['涨落定理', '随机热力学', '熵产生', 'Jarzynski等式']),

  // ============ 物理 · 凝聚态理论 ============
  n('physics/condensed-matter-theory/electron-gas', '电子气与费米液体', 1, 5, ['physics/solid-state-physics/free-electrons', 'physics/statistical-mechanics/quantum-statistics'], [], ['电子气', '费米液体', '准粒子', 'Landau理论']),
  n('physics/condensed-matter-theory/band-topology', '能带理论与拓扑不变量', 2, 5, ['physics/solid-state-physics/band-theory'], [], ['能带理论', '拓扑不变量', 'Berry相位', '拓扑绝缘体']),
  n('physics/condensed-matter-theory/collective-excitations', '元激发与集体模式', 3, 5, ['physics/solid-state-physics/lattice-vibrations'], [], ['元激发', '声子', '等离激元', '集体模式']),
  n('physics/condensed-matter-theory/magnetism-theory', '磁性理论', 4, 5, ['physics/solid-state-physics/magnetism-superconductivity'], [], ['磁性', '铁磁', '反铁磁', '自旋波']),
  n('physics/condensed-matter-theory/superconductivity-theory', '超导理论', 5, 5, ['physics/solid-state-physics/magnetism-superconductivity'], [], ['超导', 'BCS理论', '能隙', 'Ginzburg-Landau']),
  n('physics/condensed-matter-theory/many-body-methods', '多体理论与方法', 6, 5, ['physics/condensed-matter-theory/electron-gas'], [], ['多体理论', 'Green函数', '微扰论', '有效场论']),

  // ============ 物理 · 宇宙学 ============
  n('physics/cosmology/homogeneous-universe', 'FLRW 度规与宇宙膨胀', 1, 4, ['physics/general-relativity/einstein-equations'], [], ['FLRW度规', '宇宙膨胀', 'Friedmann方程', '哈勃定律']),
  n('physics/cosmology/thermal-history', '宇宙热历史与微波背景', 2, 4, ['physics/cosmology/homogeneous-universe'], [], ['热历史', '微波背景', '大爆炸', '核合成']),
  n('physics/cosmology/inflation', '暴胀模型', 3, 5, ['physics/cosmology/homogeneous-universe'], [], ['暴胀', '慢滚条件', '视界问题', '原初扰动']),
  n('physics/cosmology/cosmological-perturbations', '宇宙学扰动', 4, 5, ['physics/cosmology/homogeneous-universe', 'physics/cosmology/thermal-history'], [], ['宇宙学扰动', '标量扰动', '张量扰动', '功率谱']),
  n('physics/cosmology/dark-sector', '暗物质与暗能量', 5, 5, ['physics/cosmology/homogeneous-universe', 'physics/cosmology/thermal-history'], [], ['暗物质', '暗能量', '宇宙学常数', '状态方程']),
  n('physics/cosmology/structure-formation', '结构形成', 6, 5, ['physics/cosmology/cosmological-perturbations'], [], ['结构形成', '引力坍缩', '线性增长', 'N体模拟']),

  // ============ 物理 · 量子光学 ============
  n('physics/quantum-optics/quantized-field', '光场的量子化', 1, 4, ['physics/optics/laser-quantum-optics'], [], ['光场量子化', '光子', '产生湮灭算符', '电磁场模式']),
  n('physics/quantum-optics/coherent-states', '相干态与压缩态', 2, 4, ['physics/quantum-optics/quantized-field'], [], ['相干态', '压缩态', '不确定关系', '光子统计']),
  n('physics/quantum-optics/cavity-qed', '腔量子电动力学', 3, 5, ['physics/quantum-optics/quantized-field'], [], ['腔QED', 'Jaynes-Cummings', '强耦合', '光子阻塞']),
  n('physics/quantum-optics/photon-entanglement', '光子关联与纠缠', 4, 5, ['physics/quantum-optics/coherent-states'], [], ['光子关联', '纠缠', 'Hong-Ou-Mandel', 'Bell不等式']),
  n('physics/quantum-optics/open-optical-systems', '开放量子光学系统', 5, 5, ['physics/quantum-optics/quantized-field'], [], ['开放系统', '主方程', '耗散', '输入输出理论']),
  n('physics/quantum-optics/quantum-optics-applications', '量子光学应用', 6, 4, ['physics/quantum-optics/coherent-states'], [], ['量子通信', '量子精密测量', '光镊', '量子成像']),

  // ============ 物理 · 粒子物理 ============
  n('physics/particle-physics/particles-symmetries', '粒子与基本对称性', 1, 4, ['physics/quantum-field-theory/feynman-rules'], [], ['粒子物理', '基本相互作用', '对称性', '守恒律']),
  n('physics/particle-physics/standard-model', '标准模型', 2, 5, ['physics/particle-physics/particles-symmetries'], [], ['标准模型', '夸克', '轻子', '规范玻色子']),
  n('physics/particle-physics/electroweak', '电弱理论', 3, 5, ['physics/particle-physics/standard-model'], [], ['电弱统一', 'Higgs机制', '弱相互作用', '规范群']),
  n('physics/particle-physics/qcd', '量子色动力学', 4, 5, ['physics/particle-physics/standard-model'], [], ['QCD', '色禁闭', '渐近自由', '强子']),
  n('physics/particle-physics/beyond-standard-model', '超出标准模型', 5, 5, ['physics/particle-physics/electroweak', 'physics/particle-physics/qcd'], [], ['超出标准模型', '中微子质量', '超对称', '暗物质候选']),
  n('physics/particle-physics/experimental-particles', '粒子物理实验方法', 6, 4, ['physics/particle-physics/particles-symmetries'], [], ['粒子探测器', '对撞机', '数据分析', '信号重建']),

  // ============ 化学 · 高等有机化学 ============
  n('chemistry/advanced-organic-chemistry/orbital-effects', '分子轨道与立体电子效应', 1, 4, ['chemistry/organic/alkanes-stereochemistry'], [], ['分子轨道', '立体电子效应', '异头效应', '超共轭']),
  n('chemistry/advanced-organic-chemistry/reactive-intermediates', '反应中间体与机理', 2, 4, ['chemistry/organic/haloalkanes'], [], ['碳正离子', '碳负离子', '自由基', '反应机理']),
  n('chemistry/advanced-organic-chemistry/pericyclic-mo', '周环反应与分子轨道对称性', 3, 5, ['chemistry/organic/pericyclic-reactions'], [], ['周环反应', 'Woodward-Hoffmann', '轨道对称性', '电环化']),
  n('chemistry/advanced-organic-chemistry/rearrangements', '重排反应', 4, 5, ['chemistry/advanced-organic-chemistry/reactive-intermediates'], [], ['重排反应', '碳正离子重排', 'Beckmann重排', '环收缩']),
  n('chemistry/advanced-organic-chemistry/asymmetric-synthesis', '不对称合成', 5, 5, ['chemistry/organic/carbonyl-compounds'], [], ['不对称合成', '手性催化', '对映选择性', '手性辅基']),
  n('chemistry/advanced-organic-chemistry/physical-organic', '物理有机化学', 6, 5, ['chemistry/physical-chem/kinetics'], [], ['物理有机', '线性自由能关系', 'Hammett方程', '动力学同位素效应']),

  // ============ 化学 · 高等无机化学 ============
  n('chemistry/advanced-inorganic-chemistry/point-groups', '分子对称性与点群', 1, 4, ['chemistry/structural-chemistry/quantum-basics'], [], ['对称性', '点群', '群论', '特征标表']),
  n('chemistry/advanced-inorganic-chemistry/coordination-theory', '配位场理论与电子结构', 2, 4, ['chemistry/inorganic/coordination'], [], ['配位场理论', '晶体场', '分子轨道', '配合物']),
  n('chemistry/advanced-inorganic-chemistry/organometallic', '金属有机化学', 3, 5, ['chemistry/inorganic/transition-metals'], [], ['金属有机', '过渡金属', '配体', '催化循环']),
  n('chemistry/advanced-inorganic-chemistry/cluster-boron', '硼烷与团簇化学', 4, 5, ['chemistry/inorganic/main-group-elements'], [], ['硼烷', '团簇', 'Wade规则', '多面体']),
  n('chemistry/advanced-inorganic-chemistry/bioinorganic', '生物无机化学', 5, 4, ['chemistry/inorganic/nuclear-bioinorganic'], [], ['生物无机', '金属酶', '铁硫簇', '金属离子']),
  n('chemistry/advanced-inorganic-chemistry/solid-inorganic', '固体无机化学', 6, 5, ['chemistry/inorganic/crystal-structure'], [], ['固体无机', '晶体结构', '缺陷化学', '固相反应']),

  // ============ 化学 · 高等分析化学 ============
  n('chemistry/advanced-analytical-chemistry/chemometrics', '化学计量学', 1, 4, ['chemistry/analytical/error-data'], [], ['化学计量学', '多元校正', '主成分分析', '数据处理']),
  n('chemistry/advanced-analytical-chemistry/advanced-separations', '现代分离技术', 2, 4, ['chemistry/analytical/chromatography-mass'], [], ['分离技术', '高效液相色谱', '毛细管电泳', '固相萃取']),
  n('chemistry/advanced-analytical-chemistry/mass-spectrometry', '质谱分析进阶', 3, 5, ['chemistry/instrumental-analysis/ms'], [], ['质谱', '串联质谱', '高分辨质谱', '碎裂规律']),
  n('chemistry/advanced-analytical-chemistry/surface-analysis', '表面与界面分析', 4, 5, ['chemistry/analytical/optical-analysis'], [], ['表面分析', 'XPS', '界面', '吸附']),
  n('chemistry/advanced-analytical-chemistry/trace-analysis', '痕量分析与质量控制', 5, 5, ['chemistry/analytical/sample-prep'], [], ['痕量分析', '检出限', '质量控制', '富集']),
  n('chemistry/advanced-analytical-chemistry/bioanalysis', '生物分析与化学传感', 6, 5, ['chemistry/analytical/sample-prep'], [], ['生物分析', '化学传感器', '生物传感', '免疫分析']),

  // ============ 化学 · 量子化学 ============
  n('chemistry/quantum-chemistry/born-oppenheimer', 'Born-Oppenheimer 近似与势能面', 1, 4, ['chemistry/structural-chemistry/quantum-basics'], [], ['Born-Oppenheimer', '势能面', '电子结构', '分子动力学']),
  n('chemistry/quantum-chemistry/hartree-fock', 'Hartree-Fock 方法', 2, 5, ['chemistry/quantum-chemistry/born-oppenheimer'], [], ['Hartree-Fock', '自洽场', 'Slater行列式', '基组']),
  n('chemistry/quantum-chemistry/ci-mp2', '组态相互作用与微扰理论', 3, 5, ['chemistry/quantum-chemistry/hartree-fock'], [], ['组态相互作用', 'MP2', '电子相关', '激发态']),
  n('chemistry/quantum-chemistry/dft', '密度泛函理论', 4, 5, ['chemistry/quantum-chemistry/hartree-fock'], [], ['密度泛函', 'Kohn-Sham', '交换关联泛函', 'Hohenberg-Kohn']),
  n('chemistry/quantum-chemistry/excited-states', '激发态与响应理论', 5, 5, ['chemistry/quantum-chemistry/ci-mp2'], [], ['激发态', 'TDDFT', '响应理论', '光谱']),
  n('chemistry/quantum-chemistry/ab-initio-md', '从头算分子动力学', 6, 5, ['chemistry/quantum-chemistry/born-oppenheimer', 'chemistry/physical-chem/quantum-statistical-chem'], [], ['从头算动力学', '分子动力学', '势能面', '热力学采样']),

  // ============ 化学 · 化学生物学 ============
  n('chemistry/chemical-biology/biomolecular-structure', '生物大分子结构', 1, 4, ['chemistry/biochemistry/proteins'], [], ['生物大分子', '蛋白质结构', '结构生物学', '相互作用']),
  n('chemistry/chemical-biology/enzyme-mechanisms', '酶催化机理', 2, 4, ['chemistry/biochemistry/enzymes'], [], ['酶催化', '酶动力学', '过渡态', '抑制剂']),
  n('chemistry/chemical-biology/nucleic-acid-chemistry', '核酸化学', 3, 5, ['chemistry/biochemistry/nucleic-acids'], [], ['核酸', 'DNA', 'RNA', '核酸修饰']),
  n('chemistry/chemical-biology/chemical-probes', '化学生物学探针', 4, 5, ['chemistry/biochemistry/biomolecules'], [], ['化学探针', '荧光标记', '生物正交', '靶点识别']),
  n('chemistry/chemical-biology/chemical-genetics', '化学遗传学', 5, 5, ['chemistry/chemical-biology/chemical-probes'], [], ['化学遗传学', '小分子', '筛选', '表型']),
  n('chemistry/chemical-biology/systems-chemical-biology', '系统化学生物学', 6, 5, ['chemistry/chemical-biology/chemical-probes'], [], ['系统化学生物学', '组学', '网络', '高通量']),

  // ============ 化学 · 催化化学 ============
  n('chemistry/catalysis/homogeneous-catalysis', '均相催化', 1, 4, ['chemistry/physical-chem/catalysis'], [], ['均相催化', '有机金属催化', '催化机理', '选择性']),
  n('chemistry/catalysis/heterogeneous-catalysis', '多相催化', 2, 4, ['chemistry/inorganic/transition-metals'], [], ['多相催化', '表面反应', '负载型催化剂', '活性位']),
  n('chemistry/catalysis/enzyme-catalysis', '酶催化', 3, 4, ['chemistry/physical-chem/kinetics'], [], ['酶催化', '米氏方程', '酶动力学', '固定化']),
  n('chemistry/catalysis/photocatalysis', '光催化', 4, 5, ['chemistry/physical-chem/electrochemistry'], [], ['光催化', '半导体', '光生载流子', '光解水']),
  n('chemistry/catalysis/electrocatalysis', '电催化', 5, 5, ['chemistry/physical-chem/electrochemistry'], [], ['电催化', '电极反应', '过电位', '催化活性']),
  n('chemistry/catalysis/catalyst-characterization', '催化剂表征', 6, 5, ['chemistry/analytical/optical-analysis'], [], ['催化剂表征', 'XRD', 'BET', '程序升温']),

  // ============ 计算机 · 高级算法 ============
  n('cs/advanced-algorithms/amortized-randomized', '平摊分析与随机算法', 1, 4, ['cs/algorithm-design/basics'], [], ['平摊分析', '随机算法', '期望复杂度', '概率方法']),
  n('cs/advanced-algorithms/advanced-data-structures', '高级数据结构', 2, 4, ['cs/algorithm-design/basics'], [], ['高级数据结构', '并查集', '可持久化', '动态树']),
  n('cs/advanced-algorithms/network-flows', '网络流与匹配', 3, 5, ['cs/algorithm-design/greedy'], [], ['网络流', '最大流', '匹配', '最小割']),
  n('cs/advanced-algorithms/linear-programming', '线性规划与整数规划', 4, 5, ['cs/algorithm-design/greedy'], [], ['线性规划', '整数规划', '对偶', '单纯形法']),
  n('cs/advanced-algorithms/parameterized-algorithms', '参数化算法', 5, 5, ['cs/algorithm-design/np-completeness'], [], ['参数化复杂度', 'FPT', '核化', '分支算法']),
  n('cs/advanced-algorithms/approximation-online', '近似算法与在线算法', 6, 5, ['cs/algorithm-design/np-completeness'], [], ['近似算法', '在线算法', '竞争比', '近似比']),

  // ============ 计算机 · 计算复杂性 ============
  n('cs/computational-complexity/space-complexity', '空间复杂度与 Savitch 定理', 1, 4, ['cs/theory-of-computation/turing'], [], ['空间复杂度', 'Savitch定理', 'PSPACE', '对数空间']),
  n('cs/computational-complexity/randomized-complexity', '随机化复杂度类', 2, 5, ['cs/theory-of-computation/complexity'], [], ['BPP', 'RP', '随机化复杂度', '去随机化']),
  n('cs/computational-complexity/circuit-complexity', '电路复杂度', 3, 5, ['cs/theory-of-computation/turing'], [], ['电路复杂度', '布尔电路', '下界', 'P/poly']),
  n('cs/computational-complexity/interactive-proofs', '交互式证明与 PCP 定理', 4, 5, ['cs/theory-of-computation/reductions'], [], ['交互式证明', 'PCP定理', '零知识', '概率可检验证明']),
  n('cs/computational-complexity/hardness-of-approximation', '近似困难性', 5, 5, ['cs/theory-of-computation/reductions'], [], ['近似困难性', 'PCP', '不可近似性', 'gap问题']),
  n('cs/computational-complexity/communication-complexity', '通信复杂度', 6, 5, ['cs/theory-of-computation/complexity'], [], ['通信复杂度', '确定性协议', '随机化协议', '下界']),

  // ============ 计算机 · 分布式系统 ============
  n('cs/distributed-systems/system-models', '分布式系统模型与故障', 1, 4, ['cs/operating-systems/processes', 'cs/networks/transport-layer'], [], ['分布式模型', '故障模型', '异步网络', 'CAP']),
  n('cs/distributed-systems/clock-consistency', '时钟、因果性与一致性', 2, 4, ['cs/distributed-systems/system-models'], [], ['逻辑时钟', '因果序', '一致性模型', 'Lamport时间戳']),
  n('cs/distributed-systems/consensus', '共识与复制', 3, 5, ['cs/distributed-systems/clock-consistency'], [], ['共识', 'Paxos', 'Raft', '复制']),
  n('cs/distributed-systems/distributed-transactions', '分布式事务与复制状态机', 4, 5, ['cs/distributed-systems/consensus', 'cs/database-systems/transactions'], [], ['分布式事务', '两阶段提交', '复制状态机', '容错']),
  n('cs/distributed-systems/distributed-storage', '分布式存储', 5, 5, ['cs/distributed-systems/distributed-transactions'], [], ['分布式存储', '分片', '副本', '一致性哈希']),
  n('cs/distributed-systems/cloud-native', '云原生与容错工程', 6, 5, ['cs/distributed-systems/distributed-storage'], [], ['云原生', '容器编排', '容错', '可观测性']),

  // ============ 计算机 · 数据库系统实现 ============
  n('cs/database-system-implementation/storage-layout', '存储布局与缓冲池', 1, 4, ['cs/database-systems/indexing'], [], ['存储布局', '缓冲池', '页管理', 'B+树实现']),
  n('cs/database-system-implementation/query-execution', '查询执行引擎', 2, 4, ['cs/database-systems/sql'], [], ['查询执行', '运算符', '迭代器模型', '执行计划']),
  n('cs/database-system-implementation/query-optimizer', '查询优化器', 3, 5, ['cs/database-systems/design'], [], ['查询优化', '代价模型', '基数估计', '连接顺序']),
  n('cs/database-system-implementation/concurrency-recovery-impl', '并发控制与恢复的实现', 4, 5, ['cs/database-systems/transactions'], [], ['并发控制', '锁管理器', '日志恢复', 'MVCC']),
  n('cs/database-system-implementation/distributed-database', '分布式数据库', 5, 5, ['cs/database-system-implementation/concurrency-recovery-impl'], [], ['分布式数据库', '分片', '两阶段提交', '一致性']),
  n('cs/database-system-implementation/modern-engines', '列式存储与向量化执行', 6, 5, ['cs/database-system-implementation/query-execution'], [], ['列式存储', '向量化执行', '压缩', '分析型数据库']),

  // ============ 计算机 · 机器学习理论 ============
  n('cs/machine-learning-theory/statistical-learning', '统计学习框架', 1, 4, ['cs/machine-learning/basics'], [], ['统计学习', '经验风险', '假设类', 'PAC学习']),
  n('cs/machine-learning-theory/generalization-bounds', '泛化误差界', 2, 5, ['cs/machine-learning-theory/statistical-learning'], [], ['泛化误差', 'VC维', 'Rademacher复杂度', '神经网络泛化']),
  n('cs/machine-learning-theory/kernel-methods', '核方法与凸优化', 3, 5, ['cs/machine-learning/regression-classification'], [], ['核方法', '核技巧', '凸优化', 'SVM对偶']),
  n('cs/machine-learning-theory/optimization-theory', '优化理论', 4, 5, ['cs/machine-learning/regression-classification'], [], ['梯度下降', '凸优化', '非凸优化', '收敛率']),
  n('cs/machine-learning-theory/deep-learning-theory', '深度学习理论初步', 5, 5, ['cs/machine-learning-theory/optimization-theory'], [], ['深度学习理论', '过参数化', '隐式正则化', '表达力']),
  n('cs/machine-learning-theory/representation-learning', '表示学习理论', 6, 5, ['cs/machine-learning-theory/deep-learning-theory'], [], ['表示学习', '对比学习', '流形假设', '信息瓶颈']),

  // ============ 计算机 · 密码学 ============
  n('cs/cryptography/classical-security', '古典密码与信息论安全', 1, 4, ['cs/discrete-math/algebraic-structures'], [], ['古典密码', '信息论安全', '一次一密', '完美保密']),
  n('cs/cryptography/computational-security', '计算安全与单向函数', 2, 4, ['cs/theory-of-computation/turing'], [], ['计算安全', '单向函数', '伪随机', '不可区分性']),
  n('cs/cryptography/block-ciphers', '分组密码与 Hash 函数', 3, 4, ['cs/cryptography/computational-security'], [], ['分组密码', '分组密码模式', 'Hash函数', '碰撞 resistant']),
  n('cs/cryptography/public-key', '公钥密码', 4, 5, ['cs/cryptography/block-ciphers', 'math/number-theory/congruences'], [], ['公钥密码', 'RSA', '离散对数', '安全性证明']),
  n('cs/cryptography/zero-knowledge', '零知识证明', 5, 5, ['cs/cryptography/computational-security'], [], ['零知识证明', '交互式证明', '模拟器', '知识提取']),
  n('cs/cryptography/post-quantum', '后量子密码', 6, 5, ['cs/cryptography/public-key'], [], ['后量子密码', '格密码', '量子威胁', 'Shor算法']),
];
