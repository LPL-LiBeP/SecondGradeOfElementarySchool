// 课程规划（节点骨架数据）：各学科课程的章节级节点清单、依赖关系与标签；研究生与各新增学科的课程分别由独立文件合并。
// 修改课程/节点规划后运行 node scripts/scaffold.mjs 生成缺失的骨架节点。
import { GRADUATE_CURRICULUM } from './graduate-curriculum.mjs';
import { EE_CURRICULUM } from './ee-curriculum.mjs';
import { MECH_CURRICULUM } from './mech-curriculum.mjs';
import { LANG_CURRICULUM } from './lang-curriculum.mjs';
import { MED_CURRICULUM } from './med-curriculum.mjs';

const n = (id, title, order, difficulty, prerequisites = [], related = [], tags = []) => ({
  id, title, order, difficulty, prerequisites, related, tags,
});

export const CURRICULUM = [
  // ============ 数学 · 数学分析 ============
  n('math/analysis/real-numbers', '实数与确界原理', 1, 2, [], ['math/analysis/sequences'], ['实数', '完备性', '确界', '阿基米德性质']),
  n('math/analysis/sequences', '数列极限与收敛准则', 2, 2, ['math/analysis/real-numbers'], ['math/analysis/limits-continuity'], ['数列极限', 'ε-N', '夹逼定理', '单调有界', 'Cauchy准则']),
  n('math/analysis/limits-continuity', '函数极限与连续', 3, 2, ['math/analysis/sequences'], ['math/real-analysis/measure'], ['函数极限', 'ε-δ', '连续', '间断点', '一致连续']),
  n('math/analysis/derivative', '导数与微分', 4, 2, ['math/analysis/limits-continuity'], ['math/analysis/mean-value-theorem'], ['导数', '微分', '变化率', '求导法则']),
  n('math/analysis/mean-value-theorem', '微分中值定理与 Taylor 公式', 5, 3, ['math/analysis/derivative'], ['math/analysis/antiderivative'], ['中值定理', 'Taylor公式', '未定式', '导数应用']),
  n('math/analysis/antiderivative', '不定积分', 6, 2, ['math/analysis/derivative'], ['math/analysis/definite-integral'], ['不定积分', '换元积分', '分部积分', '有理函数积分']),
  n('math/analysis/definite-integral', '定积分及其应用', 7, 3, ['math/analysis/mean-value-theorem'], ['math/analysis/improper-integral'], ['定积分', '黎曼和', '微积分基本定理', '积分应用']),
  n('math/analysis/improper-integral', '反常积分', 8, 3, ['math/analysis/definite-integral'], [], ['反常积分', '瑕积分', '收敛判别', 'Cauchy准则']),
  n('math/analysis/series', '数项级数', 9, 3, ['math/analysis/sequences'], ['math/analysis/function-series'], ['级数', '正项级数', '交错级数', '收敛判别', '绝对收敛']),
  n('math/analysis/function-series', '函数列、函数项级数与幂级数', 10, 3, ['math/analysis/series'], ['math/analysis/fourier-series'], ['函数列', '一致收敛', '幂级数', 'Taylor级数']),
  n('math/analysis/fourier-series', 'Fourier 级数', 11, 3, ['math/analysis/function-series'], [], ['Fourier级数', '正交函数系', 'Dirichlet条件', 'Parseval等式']),
  n('math/analysis/multivariable-differential', '多元函数微分学', 12, 3, ['math/analysis/derivative'], ['math/analysis/multiple-integral'], ['多元微分', '偏导数', '全微分', '隐函数', '多元极值']),
  n('math/analysis/multiple-integral', '重积分', 13, 3, ['math/analysis/multivariable-differential', 'math/analysis/definite-integral'], ['math/analysis/line-surface-integral'], ['重积分', '二重积分', '三重积分', '变量代换']),
  n('math/analysis/line-surface-integral', '曲线积分与曲面积分', 14, 4, ['math/analysis/multiple-integral'], ['math/analysis/parametric-integral'], ['曲线积分', '曲面积分', 'Green公式', 'Gauss公式', 'Stokes公式']),
  n('math/analysis/parametric-integral', '含参变量积分', 15, 4, ['math/analysis/definite-integral', 'math/analysis/function-series'], [], ['含参积分', '一致收敛', 'Euler积分']),

  // ============ 数学 · 高等代数 ============
  n('math/algebra/polynomials', '多项式', 1, 2, [], ['math/algebra/determinant'], ['多项式', '整除', '最大公因式', '重因式']),
  n('math/algebra/determinant', '行列式', 2, 2, [], ['math/algebra/linear-systems'], ['行列式', '排列', '展开定理', 'Cramer法则']),
  n('math/algebra/linear-systems', '线性方程组与矩阵', 3, 2, ['math/algebra/determinant'], ['math/algebra/linear-space'], ['线性方程组', '矩阵', '初等变换', '矩阵的秩']),
  n('math/algebra/linear-space', '线性空间', 4, 3, ['math/algebra/linear-systems'], ['math/algebra/linear-transformation'], ['线性空间', '基', '维数', '坐标', '子空间']),
  n('math/algebra/linear-transformation', '线性变换', 5, 3, ['math/algebra/linear-space'], ['math/algebra/eigenvalues-jordan'], ['线性变换', '矩阵表示', '特征子空间', '不变子空间']),
  n('math/algebra/eigenvalues-jordan', '特征值、特征向量与 Jordan 标准形', 6, 4, ['math/algebra/linear-transformation'], ['math/algebra/quadratic-forms'], ['特征值', '对角化', 'Jordan标准形', '最小多项式']),
  n('math/algebra/euclidean-space', '欧氏空间与内积', 7, 3, ['math/algebra/linear-transformation'], ['math/algebra/quadratic-forms'], ['欧氏空间', '内积', '正交变换', 'Gram-Schmidt']),
  n('math/algebra/quadratic-forms', '二次型', 8, 3, ['math/algebra/euclidean-space', 'math/algebra/eigenvalues-jordan'], [], ['二次型', '合同变换', '惯性定理', '正定性']),

  // ============ 数学 · 抽象代数 ============
  n('math/abstract-algebra/groups', '群的基本概念', 1, 2, [], ['math/algebra/linear-transformation'], ['群', '群公理', '置换群', '循环群']),
  n('math/abstract-algebra/subgroups-cosets', '子群、陪集与 Lagrange 定理', 2, 2, ['math/abstract-algebra/groups'], [], ['子群', '陪集', 'Lagrange定理', '正规化子']),
  n('math/abstract-algebra/normal-subgroups-quotient', '正规子群与商群', 3, 3, ['math/abstract-algebra/subgroups-cosets'], [], ['正规子群', '商群', '同态基本定理', '单群']),
  n('math/abstract-algebra/group-homomorphisms', '群同态与群作用', 4, 3, ['math/abstract-algebra/normal-subgroups-quotient'], [], ['群同态', '群作用', 'Sylow定理', 'Burnside引理']),
  n('math/abstract-algebra/rings-ideals', '环、理想与商环', 5, 3, ['math/abstract-algebra/groups'], [], ['环', '理想', '商环', '环同态', '多项式环']),
  n('math/abstract-algebra/ufd-pid', '整环、唯一分解整环与主理想整环', 6, 4, ['math/abstract-algebra/rings-ideals'], [], ['整环', 'UFD', 'PID', '欧氏环', '不可约元']),
  n('math/abstract-algebra/fields-extensions', '域扩张', 7, 4, ['math/abstract-algebra/rings-ideals'], [], ['域扩张', '代数扩张', '分裂域', '尺规作图']),
  n('math/abstract-algebra/galois-theory', 'Galois 理论初步', 8, 5, ['math/abstract-algebra/fields-extensions', 'math/abstract-algebra/group-homomorphisms'], [], ['Galois理论', 'Galois群', '可解性', '分圆域']),

  // ============ 数学 · 复变函数 ============
  n('math/complex-analysis/complex-numbers', '复数与复变函数', 1, 2, ['math/analysis/limits-continuity'], [], ['复数', '复平面', '复变函数', '区域']),
  n('math/complex-analysis/analytic-functions', '解析函数与 Cauchy–Riemann 方程', 2, 2, ['math/complex-analysis/complex-numbers', 'math/analysis/derivative'], [], ['解析函数', 'Cauchy-Riemann方程', '调和函数', '初等复函数']),
  n('math/complex-analysis/complex-integration', '复积分与 Cauchy 积分定理', 3, 3, ['math/complex-analysis/analytic-functions', 'math/analysis/definite-integral'], [], ['复积分', 'Cauchy积分定理', 'Cauchy积分公式', '原函数']),
  n('math/complex-analysis/complex-series', '幂级数、Taylor 与 Laurent 展开', 4, 3, ['math/complex-analysis/complex-integration', 'math/analysis/function-series'], [], ['幂级数', 'Taylor展开', 'Laurent展开', '奇点分类']),
  n('math/complex-analysis/residues', '留数及其应用', 5, 3, ['math/complex-analysis/complex-series'], ['math/analysis/improper-integral'], ['留数', '留数定理', '实积分计算', '辐角原理']),
  n('math/complex-analysis/conformal-mapping', '共形映射', 6, 3, ['math/complex-analysis/analytic-functions'], [], ['共形映射', 'Möbius变换', '保角性', '边界对应']),
  n('math/complex-analysis/analytic-continuation', '解析延拓与多值函数', 7, 4, ['math/complex-analysis/complex-series'], [], ['解析延拓', '黎曼面', '多值函数', '支点']),

  // ============ 数学 · 概率论与数理统计 ============
  n('math/probability/probability-space', '概率空间与事件', 1, 2, [], ['math/analysis/sequences'], ['概率', '样本空间', '条件概率', '独立性', '全概率公式']),
  n('math/probability/random-variables', '随机变量与分布函数', 2, 2, ['math/probability/probability-space'], ['math/analysis/improper-integral'], ['随机变量', '分布函数', '概率密度', '常见分布']),
  n('math/probability/expectation-variance', '数学期望与方差', 3, 2, ['math/probability/random-variables'], [], ['期望', '方差', '矩', '协方差', '不等式']),
  n('math/probability/multivariate-random-variables', '多维随机变量与独立性', 4, 3, ['math/probability/expectation-variance'], ['math/analysis/multiple-integral'], ['多维随机变量', '联合分布', '边缘分布', '独立性', '卷积']),
  n('math/probability/limit-theorems', '大数定律与中心极限定理', 5, 4, ['math/probability/multivariate-random-variables'], ['math/real-analysis/convergence-theorems'], ['大数定律', '中心极限定理', '特征函数', '依概率收敛']),
  n('math/probability/sampling-distribution', '样本与抽样分布', 6, 3, ['math/probability/limit-theorems'], [], ['样本', '统计量', '抽样分布', '卡方分布', 't分布']),
  n('math/probability/parameter-estimation', '点估计与区间估计', 7, 4, ['math/probability/sampling-distribution'], [], ['参数估计', '极大似然', '无偏性', '置信区间']),
  n('math/probability/hypothesis-testing', '假设检验', 8, 4, ['math/probability/parameter-estimation'], [], ['假设检验', '显著性水平', '两类错误', 'p值']),
  n('math/probability/regression', '回归分析初步', 9, 3, ['math/probability/parameter-estimation'], [], ['回归分析', '最小二乘', '线性回归', '相关系数']),

  // ============ 数学 · 实变函数 ============
  n('math/real-analysis/sets-cardinality', '集合、映射与基数', 1, 2, [], [], ['集合', '映射', '基数', '可数', '不可数']),
  n('math/real-analysis/measure', 'Lebesgue 测度与外测度', 2, 3, ['math/real-analysis/sets-cardinality', 'math/analysis/real-numbers'], [], ['Lebesgue测度', '外测度', '可测集', '零测集']),
  n('math/real-analysis/measurable-functions', '可测函数', 3, 3, ['math/real-analysis/measure'], [], ['可测函数', '简单函数', '几乎处处', '依测度收敛']),
  n('math/real-analysis/lebesgue-integral', 'Lebesgue 积分', 4, 4, ['math/real-analysis/measurable-functions', 'math/analysis/definite-integral'], [], ['Lebesgue积分', '简单函数积分', '非负函数积分', '可积函数']),
  n('math/real-analysis/convergence-theorems', '收敛定理', 5, 4, ['math/real-analysis/lebesgue-integral'], [], ['单调收敛定理', '控制收敛定理', 'Fatou引理', '几乎处处收敛']),
  n('math/real-analysis/lp-spaces', '$L^p$ 空间', 6, 4, ['math/real-analysis/convergence-theorems'], [], ['Lp空间', 'Hölder不等式', 'Minkowski不等式', '完备性']),
  n('math/real-analysis/differentiation', '微分与 Lebesgue 微分定理', 7, 4, ['math/real-analysis/lebesgue-integral'], [], ['Lebesgue微分定理', '绝对连续', '有界变差', '微分与积分']),
  n('math/real-analysis/product-fubini', '乘积测度与 Fubini 定理', 8, 4, ['math/real-analysis/convergence-theorems'], [], ['乘积测度', 'Fubini定理', 'Tonelli定理']),
  n('math/real-analysis/signed-measure', '符号测度与 Radon–Nikodym 定理', 9, 5, ['math/real-analysis/product-fubini'], [], ['符号测度', 'Hahn分解', 'Radon-Nikodym定理', '测度分解']),

  // ============ 物理 · 力学 ============
  n('physics/mechanics/kinematics', '质点运动学', 1, 2, ['math/analysis/derivative'], ['math/analysis/definite-integral'], ['运动学', '位移', '速度', '加速度', '曲线运动']),
  n('physics/mechanics/newton-laws', '牛顿运动定律', 2, 2, ['physics/mechanics/kinematics'], [], ['牛顿定律', '惯性系', '受力分析', '非惯性系']),
  n('physics/mechanics/momentum', '动量与角动量', 3, 2, ['physics/mechanics/newton-laws'], ['math/analysis/definite-integral'], ['动量', '角动量', '动量定理', '质心']),
  n('physics/mechanics/work-energy', '功、能量与保守力', 4, 2, ['physics/mechanics/newton-laws'], ['math/analysis/definite-integral'], ['功', '动能定理', '势能', '机械能守恒']),
  n('physics/mechanics/rigid-body', '刚体定轴转动', 5, 3, ['physics/mechanics/momentum', 'physics/mechanics/work-energy'], [], ['刚体', '转动惯量', '角动量守恒', '转动动能']),
  n('physics/mechanics/oscillations', '振动与简谐运动', 6, 3, ['physics/mechanics/work-energy'], ['math/analysis/function-series'], ['简谐振动', '阻尼振动', '受迫振动', '共振']),
  n('physics/mechanics/waves', '机械波', 7, 3, ['physics/mechanics/oscillations'], ['physics/optics/interference'], ['机械波', '波的叠加', '驻波', '多普勒效应']),
  n('physics/mechanics/fluids', '流体力学初步', 8, 3, ['physics/mechanics/work-energy'], [], ['流体', '连续性方程', 'Bernoulli方程', '粘滞']),

  // ============ 物理 · 热学 ============
  n('physics/thermology/temperature-state', '温度、状态方程与理想气体', 1, 2, [], ['physics/mechanics/newton-laws'], ['温度', '热力学第零定律', '状态方程', '理想气体']),
  n('physics/thermology/kinetic-theory', '气体分子动理论与压强温度', 2, 3, ['physics/thermology/temperature-state', 'physics/mechanics/momentum'], ['math/probability/random-variables'], ['分子动理论', '压强公式', '能量均分', '麦克斯韦分布']),
  n('physics/thermology/first-law', '热力学第一定律', 3, 2, ['physics/thermology/temperature-state'], [], ['热力学第一定律', '内能', '准静态过程', '热容']),
  n('physics/thermology/second-law', '热力学第二定律与熵', 4, 3, ['physics/thermology/first-law'], [], ['热力学第二定律', '可逆过程', '熵', '卡诺定理']),
  n('physics/thermology/processes', '典型热力学过程与循环', 5, 3, ['physics/thermology/first-law', 'physics/thermology/second-law'], [], ['等温过程', '绝热过程', '卡诺循环', '热机效率']),
  n('physics/thermology/phase-transition', '相变与相平衡', 6, 3, ['physics/thermology/second-law'], [], ['相变', '汽化', '熔解', '克拉珀龙方程']),
  n('physics/thermology/transport', '输运现象', 7, 4, ['physics/thermology/kinetic-theory'], [], ['输运现象', '扩散', '热传导', '粘滞']),

  // ============ 物理 · 电磁学 ============
  n('physics/electromagnetism/electrostatic-field', '静电场与库仑定律', 1, 2, ['math/analysis/definite-integral'], ['physics/mechanics/work-energy', 'math/analysis/multivariable-differential'], ['静电场', '库仑定律', '电场强度', '电势']),
  n('physics/electromagnetism/gauss-law', '高斯定理及其应用', 2, 3, ['physics/electromagnetism/electrostatic-field'], [], ['高斯定理', '电通量', '高斯面']),
  n('physics/electromagnetism/conductors-dielectrics', '导体与电介质中的静电场', 3, 3, ['physics/electromagnetism/gauss-law'], [], ['导体', '静电感应', '电介质', '极化', '电容']),
  n('physics/electromagnetism/current-circuits', '稳恒电流与电路', 4, 3, ['physics/electromagnetism/conductors-dielectrics'], [], ['稳恒电流', '欧姆定律', '基尔霍夫定律', '电路']),
  n('physics/electromagnetism/magnetic-field', '稳恒磁场与安培定律', 5, 3, ['physics/electromagnetism/current-circuits', 'physics/mechanics/momentum'], [], ['磁场', '毕奥-萨伐尔定律', '安培环路定理', '洛伦兹力']),
  n('physics/electromagnetism/magnetic-media', '磁介质与磁场', 6, 3, ['physics/electromagnetism/magnetic-field'], [], ['磁介质', '磁化', '铁磁性', '磁路']),
  n('physics/electromagnetism/electromagnetic-induction', '电磁感应与暂态过程', 7, 3, ['physics/electromagnetism/magnetic-field', 'physics/electromagnetism/current-circuits'], [], ['法拉第定律', '楞次定律', '自感', '互感']),
  n('physics/electromagnetism/maxwell-equations', '麦克斯韦方程组与电磁波', 8, 4, ['physics/electromagnetism/electromagnetic-induction', 'physics/electromagnetism/conductors-dielectrics'], ['math/analysis/line-surface-integral', 'math/analysis/multivariable-differential'], ['麦克斯韦方程组', '位移电流', '电磁波', '坡印廷矢量']),

  // ============ 物理 · 光学 ============
  n('physics/optics/geometric-optics', '几何光学', 1, 2, [], ['physics/electromagnetism/maxwell-equations'], ['几何光学', '反射', '折射', '成像', '透镜']),
  n('physics/optics/interference', '波动光学：干涉', 2, 3, ['physics/optics/geometric-optics'], ['physics/electromagnetism/maxwell-equations'], ['干涉', '双缝干涉', '薄膜干涉', '相干性']),
  n('physics/optics/diffraction', '波动光学：衍射', 3, 3, ['physics/optics/interference'], [], ['衍射', '单缝衍射', '光栅', '圆孔衍射']),
  n('physics/optics/polarization', '偏振与双折射', 4, 3, ['physics/optics/interference'], [], ['偏振', '马吕斯定律', '双折射', '旋光']),
  n('physics/optics/dispersion-absorption', '色散、吸收与散射', 5, 3, ['physics/optics/interference'], [], ['色散', '吸收', '散射']),
  n('physics/optics/laser-quantum-optics', '激光与量子光学初步', 6, 4, ['physics/optics/polarization'], ['physics/quantum-mechanics/operators'], ['激光', '受激辐射', '光子', '量子光学']),

  // ============ 物理 · 理论力学 ============
  n('physics/theoretical-mechanics/lagrangian-mechanics', '拉格朗日力学', 1, 3, ['physics/mechanics/work-energy', 'math/analysis/multivariable-differential'], ['physics/mechanics/newton-laws'], ['拉格朗日量', '广义坐标', '拉格朗日方程', '约束']),
  n('physics/theoretical-mechanics/variational-principles', '变分原理与最小作用量', 2, 4, ['physics/theoretical-mechanics/lagrangian-mechanics'], [], ['变分原理', '最小作用量', 'Euler-Lagrange方程']),
  n('physics/theoretical-mechanics/central-force', '中心力场与开普勒问题', 3, 3, ['physics/theoretical-mechanics/lagrangian-mechanics'], ['physics/mechanics/momentum'], ['中心力场', '开普勒问题', '有效势', '轨道方程']),
  n('physics/theoretical-mechanics/hamilton-equations', '哈密顿正则方程', 4, 3, ['physics/theoretical-mechanics/lagrangian-mechanics'], [], ['哈密顿量', '正则方程', '相空间', '能量守恒']),
  n('physics/theoretical-mechanics/canonical-transformations', '正则变换与泊松括号', 5, 4, ['physics/theoretical-mechanics/hamilton-equations'], [], ['正则变换', '生成函数', '泊松括号', '刘维尔定理']),
  n('physics/theoretical-mechanics/rigid-body-dynamics', '刚体动力学', 6, 4, ['physics/theoretical-mechanics/hamilton-equations', 'physics/mechanics/rigid-body'], [], ['刚体动力学', '欧拉角', '惯量张量', '欧拉方程']),
  n('physics/theoretical-mechanics/small-oscillations', '小振动与简正模', 7, 4, ['physics/theoretical-mechanics/hamilton-equations', 'physics/mechanics/oscillations'], [], ['小振动', '简正模', '简正频率', '耦合振动']),
  n('physics/theoretical-mechanics/hamilton-jacobi', '哈密顿–雅可比方程', 8, 5, ['physics/theoretical-mechanics/canonical-transformations'], [], ['哈密顿-雅可比方程', '作用量', '可积系统']),

  // ============ 物理 · 电动力学 ============
  n('physics/electrodynamics/vector-calculus', '矢量分析与场论基础', 1, 2, ['math/analysis/multivariable-differential'], ['math/analysis/line-surface-integral'], ['矢量分析', '梯度', '散度', '旋度', '场论']),
  n('physics/electrodynamics/electrostatic-bv', '静电边值问题', 2, 4, ['physics/electrodynamics/vector-calculus', 'physics/electromagnetism/gauss-law'], [], ['泊松方程', '拉普拉斯方程', '镜像法', '分离变量']),
  n('physics/electrodynamics/magnetostatic-bv', '静磁边值问题与磁矢势', 3, 4, ['physics/electrodynamics/vector-calculus', 'physics/electromagnetism/magnetic-field'], [], ['磁矢势', '静磁边值', '磁偶极子']),
  n('physics/electrodynamics/electromagnetic-waves', '电磁波的传播', 4, 4, ['physics/electrodynamics/vector-calculus', 'physics/electromagnetism/maxwell-equations'], [], ['电磁波', '波动方程', '色散', '波导']),
  n('physics/electrodynamics/radiation', '电磁辐射', 5, 4, ['physics/electrodynamics/electromagnetic-waves'], [], ['电磁辐射', '推迟势', '偶极辐射', '辐射阻尼']),
  n('physics/electrodynamics/relativity-em', '狭义相对论与相对论电动力学', 6, 5, ['physics/electrodynamics/vector-calculus', 'physics/electromagnetism/maxwell-equations'], [], ['狭义相对论', '洛伦兹变换', '四维矢量', '相对论电磁学']),
  n('physics/electrodynamics/field-lagrangian', '经典场论与电磁场拉格朗日量', 7, 5, ['physics/electrodynamics/relativity-em', 'physics/theoretical-mechanics/lagrangian-mechanics'], [], ['经典场论', '电磁场拉格朗日量', '规范不变性', 'Noether定理']),

  // ============ 物理 · 量子力学 ============
  n('physics/quantum-mechanics/wave-function', '波函数与 Schrödinger 方程', 1, 3, ['math/analysis/function-series', 'math/algebra/eigenvalues-jordan', 'physics/optics/interference'], [], ['波函数', '薛定谔方程', '概率诠释', '不确定性原理']),
  n('physics/quantum-mechanics/operators', '算符、态与表象', 2, 3, ['physics/quantum-mechanics/wave-function', 'math/algebra/linear-transformation'], [], ['算符', '本征值', '表象', 'Dirac记号']),
  n('physics/quantum-mechanics/one-dim-potentials', '一维势问题', 3, 3, ['physics/quantum-mechanics/wave-function'], [], ['无限深势阱', '谐振子', '势垒穿透', '束缚态']),
  n('physics/quantum-mechanics/angular-momentum', '角动量与氢原子', 4, 4, ['physics/quantum-mechanics/operators', 'math/algebra/eigenvalues-jordan'], [], ['角动量', '球谐函数', '氢原子', '简并']),
  n('physics/quantum-mechanics/spin', '自旋与 Pauli 方程', 5, 4, ['physics/quantum-mechanics/angular-momentum'], [], ['自旋', 'Pauli矩阵', '泡利方程', '自旋轨道耦合']),
  n('physics/quantum-mechanics/perturbation', '定态微扰论', 6, 4, ['physics/quantum-mechanics/operators'], [], ['微扰论', '一阶微扰', '简并微扰', '选择定则']),
  n('physics/quantum-mechanics/variational-wkb', '变分法与 WKB 近似', 7, 4, ['physics/quantum-mechanics/operators', 'physics/quantum-mechanics/one-dim-potentials'], [], ['变分法', 'WKB近似', '隧穿']),
  n('physics/quantum-mechanics/scattering', '散射理论初步', 8, 5, ['physics/quantum-mechanics/operators', 'physics/quantum-mechanics/angular-momentum'], [], ['散射', '分波法', '玻恩近似', '截面']),
  n('physics/quantum-mechanics/identical-particles', '全同粒子与多体初步', 9, 4, ['physics/quantum-mechanics/spin'], ['physics/statistical-mechanics/quantum-statistics'], ['全同粒子', '交换对称性', '费米子', '玻色子']),

  // ============ 物理 · 热力学与统计物理 ============
  n('physics/statistical-mechanics/thermo-laws', '热力学定律回顾与基本方程', 1, 3, ['physics/thermology/first-law', 'physics/thermology/second-law'], [], ['热力学基本方程', '内能', '熵', '吉布斯-杜亥姆方程']),
  n('physics/statistical-mechanics/thermo-potentials', '热力学势、平衡判据与稳定性', 2, 4, ['physics/statistical-mechanics/thermo-laws'], [], ['焓', '自由能', '吉布斯函数', '平衡判据']),
  n('physics/statistical-mechanics/phase-equilibrium', '相平衡与临界现象', 3, 4, ['physics/statistical-mechanics/thermo-potentials'], ['chemistry/physical-chem/phase-equilibrium'], ['相平衡', '克劳修斯-克拉珀龙方程', '临界点']),
  n('physics/statistical-mechanics/statistical-foundations', '统计物理基础与微正则系综', 4, 4, ['physics/statistical-mechanics/thermo-potentials', 'math/probability/expectation-variance'], [], ['统计物理', '微正则系综', '等概率原理', '配分函数']),
  n('physics/statistical-mechanics/canonical-grand', '正则系综与巨正则系综', 5, 4, ['physics/statistical-mechanics/statistical-foundations'], [], ['正则系综', '巨正则系综', '配分函数', '涨落']),
  n('physics/statistical-mechanics/quantum-statistics', '量子统计：玻色与费米分布', 6, 4, ['physics/statistical-mechanics/canonical-grand', 'physics/quantum-mechanics/identical-particles'], [], ['Bose-Einstein分布', 'Fermi-Dirac分布', '简并压']),
  n('physics/statistical-mechanics/phase-transitions-critical', '相变与临界现象', 7, 5, ['physics/statistical-mechanics/phase-equilibrium', 'physics/statistical-mechanics/canonical-grand'], [], ['相变', '临界现象', '标度律', 'Ising模型']),
  n('physics/statistical-mechanics/kinetic-non-equilibrium', '非平衡统计初步', 8, 5, ['physics/statistical-mechanics/quantum-statistics'], [], ['输运方程', '玻尔兹曼方程', '细致平衡', '近平衡']),

  // ============ 化学 · 无机化学 ============
  n('chemistry/inorganic/atomic-structure', '原子结构与周期律', 1, 2, [], ['physics/quantum-mechanics/wave-function'], ['原子结构', '量子数', '电子排布', '元素周期律']),
  n('chemistry/inorganic/molecular-structure', '分子结构与化学键', 2, 3, ['chemistry/inorganic/atomic-structure'], ['physics/quantum-mechanics/operators'], ['价键理论', '分子轨道理论', '杂化轨道', '键级']),
  n('chemistry/inorganic/crystal-structure', '晶体结构与固体化学', 3, 3, ['chemistry/inorganic/molecular-structure'], [], ['晶体结构', '点阵', '晶胞', '离子晶体']),
  n('chemistry/inorganic/acids-bases', '酸碱理论与沉淀溶解平衡', 4, 2, ['chemistry/inorganic/atomic-structure'], [], ['酸碱理论', '电离平衡', '溶度积', '缓冲溶液']),
  n('chemistry/inorganic/redox', '氧化还原与电化学基础', 5, 3, ['chemistry/inorganic/acids-bases'], ['chemistry/physical-chem/electrochemistry'], ['氧化还原', '电极电势', '能斯特方程', '原电池']),
  n('chemistry/inorganic/coordination', '配位化学基础', 6, 3, ['chemistry/inorganic/molecular-structure'], [], ['配位化学', '配合物', '晶体场理论', '配体']),
  n('chemistry/inorganic/main-group-elements', '主族元素化学', 7, 3, ['chemistry/inorganic/molecular-structure', 'chemistry/inorganic/redox'], [], ['主族元素', 's区', 'p区', '元素性质递变']),
  n('chemistry/inorganic/transition-metals', '过渡金属元素化学', 8, 3, ['chemistry/inorganic/coordination', 'chemistry/inorganic/redox'], [], ['过渡金属', 'd区', '配位化合物', '颜色与磁性']),
  n('chemistry/inorganic/nuclear-bioinorganic', '核化学与生物无机简介', 9, 3, ['chemistry/inorganic/atomic-structure'], [], ['核化学', '放射性', '生物无机', '微量元素']),

  // ============ 化学 · 有机化学 ============
  n('chemistry/organic/alkanes-stereochemistry', '烷烃与立体化学基础', 1, 2, ['chemistry/inorganic/molecular-structure'], [], ['烷烃', '构象', '手性', '立体化学']),
  n('chemistry/organic/alkenes-alkynes', '烯烃与炔烃', 2, 2, ['chemistry/organic/alkanes-stereochemistry'], [], ['烯烃', '炔烃', '亲电加成', '氧化反应']),
  n('chemistry/organic/aromatic-hydrocarbons', '芳香烃与芳香性', 3, 3, ['chemistry/organic/alkenes-alkynes'], [], ['芳香烃', '芳香性', '亲电取代', 'Hückel规则']),
  n('chemistry/organic/haloalkanes', '卤代烃与亲核取代、消除', 4, 3, ['chemistry/organic/alkanes-stereochemistry'], [], ['卤代烃', 'SN1', 'SN2', '消除反应']),
  n('chemistry/organic/alcohols-phenols-ethers', '醇、酚与醚', 5, 3, ['chemistry/organic/haloalkanes'], [], ['醇', '酚', '醚', '亲核取代']),
  n('chemistry/organic/carbonyl-compounds', '醛、酮与羧酸衍生物', 6, 3, ['chemistry/organic/alcohols-phenols-ethers'], [], ['醛', '酮', '羧酸', '酯', '亲核加成']),
  n('chemistry/organic/amines', '胺与含氮化合物', 7, 3, ['chemistry/organic/carbonyl-compounds'], [], ['胺', '重氮盐', '含氮化合物', '碱性']),
  n('chemistry/organic/spectroscopy', '有机波谱学', 8, 3, ['chemistry/organic/alkenes-alkynes', 'chemistry/organic/alcohols-phenols-ethers'], ['chemistry/analytical/optical-analysis'], ['红外光谱', '核磁共振', '质谱', '结构鉴定']),
  n('chemistry/organic/pericyclic-reactions', '周环反应', 9, 4, ['chemistry/organic/aromatic-hydrocarbons', 'chemistry/organic/alkenes-alkynes'], [], ['周环反应', 'Diels-Alder反应', '电环化', '轨道对称性']),
  n('chemistry/organic/biomolecules', '糖、氨基酸与生物大分子', 10, 3, ['chemistry/organic/carbonyl-compounds', 'chemistry/organic/amines'], [], ['糖', '氨基酸', '蛋白质', '核酸']),

  // ============ 化学 · 分析化学 ============
  n('chemistry/analytical/error-data', '误差分析与数据处理', 1, 2, ['math/probability/expectation-variance'], [], ['误差', '有效数字', '置信区间', '数据处理']),
  n('chemistry/analytical/acid-base-titration', '酸碱滴定', 2, 3, ['chemistry/inorganic/acids-bases'], [], ['酸碱滴定', '指示剂', '滴定曲线', '缓冲溶液']),
  n('chemistry/analytical/complex-redox-precipitation-titration', '配位、氧化还原与沉淀滴定', 3, 3, ['chemistry/analytical/acid-base-titration', 'chemistry/inorganic/redox'], [], ['配位滴定', '氧化还原滴定', '沉淀滴定', 'EDTA']),
  n('chemistry/analytical/gravimetric', '重量分析', 4, 3, ['chemistry/inorganic/acids-bases'], [], ['重量分析', '沉淀', '称量形式', '共沉淀']),
  n('chemistry/analytical/electroanalytical', '电化学分析', 5, 3, ['chemistry/inorganic/redox'], [], ['电位分析', '极谱法', '离子选择性电极', '电导']),
  n('chemistry/analytical/optical-analysis', '光谱分析', 6, 3, ['chemistry/inorganic/atomic-structure'], [], ['紫外吸收', '原子吸收', '荧光', '光谱']),
  n('chemistry/analytical/chromatography-mass', '色谱与质谱', 7, 3, [], ['chemistry/organic/spectroscopy'], ['色谱', '气相色谱', '液相色谱', '质谱']),
  n('chemistry/analytical/sample-prep', '样品前处理与分离富集', 8, 3, ['chemistry/analytical/error-data'], [], ['样品前处理', '萃取', '分离富集', '消解']),

  // ============ 化学 · 物理化学 ============
  n('chemistry/physical-chem/thermo-first', '热力学第一定律与热化学', 1, 2, ['physics/thermology/first-law'], [], ['热力学第一定律', '焓', '热化学', '盖斯定律']),
  n('chemistry/physical-chem/thermo-second', '热力学第二定律与熵', 2, 3, ['chemistry/physical-chem/thermo-first'], [], ['热力学第二定律', '熵变', '吉布斯函数', '热力学第三定律']),
  n('chemistry/physical-chem/solution-thermo', '多组分系统与溶液热力学', 3, 3, ['chemistry/physical-chem/thermo-second'], [], ['偏摩尔量', '化学势', '活度', '稀溶液']),
  n('chemistry/physical-chem/chemical-equilibrium', '化学平衡', 4, 3, ['chemistry/physical-chem/thermo-second'], ['chemistry/physical-chem/solution-thermo'], ['化学平衡', '平衡常数', '范特霍夫方程', '反应进度']),
  n('chemistry/physical-chem/phase-equilibrium', '相平衡与相图', 5, 3, ['chemistry/physical-chem/solution-thermo'], [], ['相律', '相图', '蒸馏', '二元体系']),
  n('chemistry/physical-chem/electrochemistry', '电化学', 6, 3, ['chemistry/physical-chem/thermo-second', 'chemistry/inorganic/redox'], [], ['电化学', '电极电势', '能斯特方程', '电池']),
  n('chemistry/physical-chem/surface-colloid', '界面现象与胶体化学', 7, 3, ['chemistry/physical-chem/thermo-second'], [], ['表面张力', '吸附', '胶体', '胶团']),
  n('chemistry/physical-chem/kinetics', '化学动力学', 8, 3, ['chemistry/physical-chem/thermo-first', 'math/analysis/derivative'], [], ['反应速率', '速率方程', '活化能', 'Arrhenius方程']),
  n('chemistry/physical-chem/catalysis', '催化与动力学理论', 9, 4, ['chemistry/physical-chem/kinetics'], [], ['催化', '催化剂', '过渡态理论', '碰撞理论']),
  n('chemistry/physical-chem/quantum-statistical-chem', '量子化学与统计热力学基础', 10, 4, ['chemistry/physical-chem/thermo-second', 'math/probability/probability-space'], ['chemistry/inorganic/molecular-structure'], ['量子化学', '分子轨道', '配分函数', '统计热力学']),

  // ============ 计算机 · 计算机组成原理 ============
  n('cs/computer-organization/overview', '计算机系统概述与性能指标', 1, 1, [], ['cs/operating-systems/overview'], ['计算机系统', '冯诺依曼结构', '性能指标', 'CPI']),
  n('cs/computer-organization/data-representation', '数据表示与运算', 2, 2, ['cs/computer-organization/overview'], [], ['数制', '补码', '浮点数', '运算器']),
  n('cs/computer-organization/memory-system', '存储系统与 Cache', 3, 3, ['cs/computer-organization/data-representation'], [], ['存储层次', '主存', 'Cache', '映射方式']),
  n('cs/computer-organization/instruction-set', '指令系统', 4, 2, ['cs/computer-organization/data-representation'], [], ['指令系统', '寻址方式', 'RISC', 'CISC']),
  n('cs/computer-organization/cpu-datapath', '数据通路与控制器', 5, 3, ['cs/computer-organization/instruction-set', 'cs/computer-organization/memory-system'], [], ['数据通路', '控制器', '微程序', '时序']),
  n('cs/computer-organization/pipeline', '流水线与指令级并行', 6, 4, ['cs/computer-organization/cpu-datapath'], [], ['流水线', '冒险', '分支预测', 'ILP']),
  n('cs/computer-organization/bus-io', '总线与输入输出系统', 7, 3, ['cs/computer-organization/cpu-datapath', 'cs/computer-organization/memory-system'], [], ['总线', 'I/O接口', '中断', 'DMA']),
  n('cs/computer-organization/multiprocessor', '并行体系结构与多核', 8, 4, ['cs/computer-organization/pipeline', 'cs/computer-organization/bus-io'], [], ['多核', '并行体系结构', '存储一致性', '互连网络']),

  // ============ 计算机 · 数据结构 ============
  n('cs/data-structures/complexity', '算法与复杂度分析', 1, 2, [], [], ['复杂度', '大O', '递归', '主定理', '均摊分析']),
  n('cs/data-structures/linear-lists', '线性表', 2, 1, ['cs/data-structures/complexity'], [], ['顺序表', '链表', '双链表', '线性表']),
  n('cs/data-structures/stacks-queues', '栈与队列', 3, 1, ['cs/data-structures/linear-lists'], [], ['栈', '队列', '循环队列', '表达式求值']),
  n('cs/data-structures/trees', '树与二叉树', 4, 2, ['cs/data-structures/linear-lists'], [], ['树', '二叉树', '遍历', '线索二叉树', '哈夫曼树']),
  n('cs/data-structures/heaps', '堆与优先队列', 5, 2, ['cs/data-structures/trees'], [], ['堆', '优先队列', '堆排序', '二叉堆']),
  n('cs/data-structures/graphs', '图与图算法', 6, 3, ['cs/data-structures/trees', 'cs/data-structures/stacks-queues'], [], ['图', '遍历', '最短路径', '最小生成树', '拓扑排序']),
  n('cs/data-structures/searching', '查找与平衡树', 7, 3, ['cs/data-structures/trees'], [], ['查找', '二叉排序树', 'AVL树', 'B树']),
  n('cs/data-structures/hash', '散列表', 8, 3, ['cs/data-structures/linear-lists'], [], ['散列', '哈希函数', '冲突处理', '负载因子']),
  n('cs/data-structures/sorting', '排序算法', 9, 3, ['cs/data-structures/complexity', 'cs/data-structures/linear-lists'], [], ['排序', '快速排序', '归并排序', '堆排序', '比较次数']),
  n('cs/data-structures/advanced-structures', '高级数据结构', 10, 4, ['cs/data-structures/trees', 'cs/data-structures/graphs'], [], ['并查集', 'Trie', '线段树', '树状数组']),

  // ============ 计算机 · 计算机网络 ============
  n('cs/networks/architecture', '网络体系结构与参考模型', 1, 2, [], ['cs/operating-systems/overview'], ['OSI模型', 'TCP/IP', '协议', '分层']),
  n('cs/networks/physical-layer', '物理层', 2, 2, ['cs/networks/architecture'], [], ['物理层', '编码', '调制', '传输介质', '信道容量']),
  n('cs/networks/data-link-layer', '数据链路层', 3, 3, ['cs/networks/physical-layer'], [], ['数据链路层', '差错检测', '以太网', '交换']),
  n('cs/networks/network-layer', '网络层', 4, 3, ['cs/networks/data-link-layer'], [], ['IP协议', '路由', 'CIDR', '子网', 'ICMP']),
  n('cs/networks/transport-layer', '传输层', 5, 3, ['cs/networks/network-layer'], [], ['TCP', 'UDP', '拥塞控制', '流量控制', '可靠传输']),
  n('cs/networks/application-layer', '应用层', 6, 2, ['cs/networks/transport-layer'], [], ['HTTP', 'DNS', 'SMTP', 'FTP', 'CDN']),
  n('cs/networks/network-security', '网络安全基础', 7, 3, ['cs/networks/application-layer', 'cs/networks/transport-layer'], [], ['网络安全', '加密', 'TLS', '防火墙', '攻击']),

  // ============ 计算机 · 操作系统 ============
  n('cs/operating-systems/overview', '操作系统概述与体系结构', 1, 1, ['cs/computer-organization/overview'], [], ['操作系统', '内核', '系统调用', '体系结构']),
  n('cs/operating-systems/processes', '进程与线程', 2, 2, ['cs/operating-systems/overview'], [], ['进程', '线程', '上下文切换', 'IPC']),
  n('cs/operating-systems/scheduling', '处理机调度', 3, 2, ['cs/operating-systems/processes'], [], ['调度', '时间片', '优先级', '多级反馈队列']),
  n('cs/operating-systems/synchronization', '同步、互斥与死锁', 4, 4, ['cs/operating-systems/processes'], [], ['互斥', '信号量', '管程', '死锁', '银行家算法']),
  n('cs/operating-systems/memory-management', '内存管理', 5, 3, ['cs/operating-systems/overview', 'cs/computer-organization/memory-system'], [], ['分页', '分段', '地址转换', '内存分配']),
  n('cs/operating-systems/virtual-memory', '虚拟内存', 6, 4, ['cs/operating-systems/memory-management'], [], ['虚拟内存', '页面置换', '缺页', '抖动']),
  n('cs/operating-systems/file-system', '文件系统', 7, 3, ['cs/operating-systems/memory-management'], ['cs/computer-organization/bus-io'], ['文件系统', 'inode', '目录', '磁盘调度']),
  n('cs/operating-systems/io-management', 'I/O 管理与设备', 8, 3, ['cs/operating-systems/memory-management', 'cs/computer-organization/bus-io'], [], ['I/O管理', '中断', 'DMA', '设备驱动', '缓冲']),
  n('cs/operating-systems/virtualization-security', '虚拟化与操作系统安全', 9, 4, ['cs/operating-systems/virtual-memory', 'cs/operating-systems/file-system'], [], ['虚拟化', '容器', '权限', '安全']),

  // ============ 数学 · 解析几何 ============
  n('math/analytic-geometry/vectors-coordinates', '向量与坐标系', 1, 2, [], ['math/algebra/linear-space'], ['向量', '坐标系', '点积', '叉积']),
  n('math/analytic-geometry/lines-planes', '平面与空间直线', 2, 2, ['math/analytic-geometry/vectors-coordinates'], [], ['平面方程', '直线方程', '距离', '夹角']),
  n('math/analytic-geometry/conics-quadrics', '二次曲线与二次曲面', 3, 3, ['math/analytic-geometry/vectors-coordinates'], ['math/algebra/quadratic-forms'], ['圆锥曲线', '二次曲面', '标准形', '分类']),
  n('math/analytic-geometry/transformations', '坐标变换与正交变换', 4, 3, ['math/analytic-geometry/vectors-coordinates'], ['math/algebra/eigenvalues-jordan'], ['坐标变换', '正交变换', '不变量']),
  n('math/analytic-geometry/curves-surfaces', '空间曲线与曲面', 5, 3, ['math/analytic-geometry/conics-quadrics'], ['math/differential-geometry/curves'], ['参数方程', '曲面', '切线', '法平面']),

  // ============ 数学 · 常微分方程 ============
  n('math/ode/basic-concepts', '基本概念与一阶方程', 1, 2, ['math/analysis/derivative'], ['math/ode/first-order'], ['微分方程', '初值问题', '可分离变量', '通解']),
  n('math/ode/first-order', '一阶方程初等解法', 2, 3, ['math/ode/basic-concepts'], [], ['齐次方程', '一阶线性方程', '恰当方程', '积分因子']),
  n('math/ode/linear-higher', '高阶线性微分方程', 3, 3, ['math/ode/first-order', 'math/algebra/linear-space'], ['math/ode/constant-coefficient'], ['线性方程', '解的结构', 'Wronskian', '降阶']),
  n('math/ode/constant-coefficient', '常系数线性方程', 4, 3, ['math/ode/linear-higher'], [], ['特征方程', '待定系数法', '共振', '振幅相位']),
  n('math/ode/systems-series', '线性方程组与级数解法', 5, 4, ['math/ode/constant-coefficient', 'math/algebra/eigenvalues-jordan'], [], ['一阶方程组', '矩阵指数', '幂级数解法', '特殊函数']),
  n('math/ode/boundary-value', '边值问题与定性理论初步', 6, 4, ['math/ode/systems-series', 'math/analysis/fourier-series'], [], ['边值问题', '特征值', '相平面', '稳定性']),

  // ============ 数学 · 偏微分方程 ============
  n('math/pde/classification', '方程分类与特征理论', 1, 3, ['math/analysis/multivariable-differential', 'math/ode/basic-concepts'], [], ['二阶方程', '分类', '特征线', '适定性']),
  n('math/pde/wave-equation', '波动方程与 d\'Alembert 公式', 2, 4, ['math/pde/classification'], [], ['波动方程', 'd\'Alembert公式', '行波', '能量法']),
  n('math/pde/heat-equation', '热传导方程', 3, 4, ['math/pde/classification'], [], ['热方程', '最大值原理', '热核', '初值问题']),
  n('math/pde/laplace-equation', '拉普拉斯方程与调和函数', 4, 4, ['math/pde/classification'], ['math/complex-analysis/residues'], ['Laplace方程', '调和函数', '极值原理', 'Dirichlet问题']),
  n('math/pde/separation-variables', '分离变量法', 5, 4, ['math/pde/wave-equation', 'math/pde/heat-equation', 'math/analysis/fourier-series'], [], ['分离变量', '特征函数展开', 'Sturm-Liouville', '边值问题']),
  n('math/pde/green-functions', 'Green 函数与积分变换法', 6, 5, ['math/pde/laplace-equation', 'math/analysis/function-series'], [], ['Green函数', '积分变换', 'Fourier变换', '分布解']),

  // ============ 数学 · 微分几何 ============
  n('math/differential-geometry/curves', '曲线论', 1, 3, ['math/analysis/multivariable-differential', 'math/algebra/linear-space'], [], ['弧长', '曲率', '挠率', 'Frenet标架']),
  n('math/differential-geometry/surfaces', '曲面论与第一、第二基本形式', 2, 4, ['math/differential-geometry/curves'], [], ['曲面', '第一基本形式', '第二基本形式', '法曲率']),
  n('math/differential-geometry/curvature', '曲率与测地线', 3, 4, ['math/differential-geometry/surfaces'], [], ['高斯曲率', '平均曲率', '测地线', 'Christoffel符号']),
  n('math/differential-geometry/intrinsic-geometry', '内蕴几何与 Gauss–Bonnet 定理', 4, 4, ['math/differential-geometry/curvature'], [], ['内蕴几何', 'Gauss绝妙定理', 'Gauss-Bonnet', '全曲率']),
  n('math/differential-geometry/frames', '活动标架与几何应用', 5, 4, ['math/differential-geometry/curvature'], [], ['活动标架', '可展曲面', '极小曲面', '几何应用']),

  // ============ 数学 · 拓扑学 ============
  n('math/topology/topological-spaces', '拓扑空间与连续映射', 1, 3, ['math/analysis/limits-continuity'], [], ['拓扑', '开集', '连续映射', '同胚']),
  n('math/topology/basis-subspace', '基、子空间与积空间', 2, 3, ['math/topology/topological-spaces'], [], ['拓扑基', '子空间拓扑', '积拓扑', '商拓扑']),
  n('math/topology/connectedness', '连通性', 3, 3, ['math/topology/topological-spaces'], [], ['连通空间', '道路连通', '连通分支', '介值性']),
  n('math/topology/compactness', '紧致性', 4, 4, ['math/topology/topological-spaces'], [], ['紧空间', 'Heine-Borel', 'Tychonoff', '序列紧']),
  n('math/topology/separation-axioms', '分离公理与度量空间', 5, 4, ['math/topology/compactness'], [], ['Hausdorff', '正则空间', '正规空间', 'Urysohn引理']),
  n('math/topology/quotient-homotopy', '商空间与基本群初步', 6, 4, ['math/topology/connectedness', 'math/topology/compactness'], [], ['商空间', '基本群', '同伦', '圆周']),

  // ============ 数学 · 泛函分析 ============
  n('math/functional-analysis/metric-spaces', '度量空间与完备性', 1, 3, ['math/analysis/sequences', 'math/topology/topological-spaces'], [], ['度量空间', '完备化', '压缩映射', 'Baire纲']),
  n('math/functional-analysis/normed-spaces', '赋范线性空间', 2, 3, ['math/functional-analysis/metric-spaces', 'math/algebra/linear-space'], [], ['范数', 'Banach空间', '线性算子', '等价范数']),
  n('math/functional-analysis/banach-hilbert', 'Banach 空间与 Hilbert 空间', 3, 4, ['math/functional-analysis/normed-spaces'], [], ['Hilbert空间', '内积', '正交投影', 'Riesz表示']),
  n('math/functional-analysis/bounded-operators', '有界线性算子', 4, 4, ['math/functional-analysis/banach-hilbert'], [], ['有界线性算子', '算子范数', '共轭算子', '紧算子']),
  n('math/functional-analysis/dual-spaces', '对偶空间与 Hahn–Banach 定理', 5, 4, ['math/functional-analysis/bounded-operators'], [], ['对偶空间', 'Hahn-Banach', '弱拓扑', '自反空间']),
  n('math/functional-analysis/spectral-theory', '谱理论与紧算子', 6, 5, ['math/functional-analysis/bounded-operators', 'math/algebra/eigenvalues-jordan'], [], ['谱', '解析泛函演算', '谱定理', '紧自伴算子']),
  n('math/functional-analysis/applications', '泛函分析的应用', 7, 4, ['math/functional-analysis/spectral-theory'], [], ['最佳逼近', 'Lax-Milgram', '弱解', '不变子空间']),

  // ============ 数学 · 数值分析 ============
  n('math/numerical-analysis/errors', '数值误差与稳定性', 1, 2, ['math/analysis/derivative'], [], ['舍入误差', '截断误差', '条件数', '稳定性']),
  n('math/numerical-analysis/interpolation', '插值与逼近', 2, 2, ['math/numerical-analysis/errors', 'math/analysis/derivative'], [], ['Lagrange插值', 'Newton插值', '样条', '最佳逼近']),
  n('math/numerical-analysis/numerical-integration', '数值积分与微分', 3, 3, ['math/numerical-analysis/interpolation'], [], ['求积公式', 'Simpson', 'Gauss求积', '数值微分']),
  n('math/numerical-analysis/linear-systems', '线性方程组数值解法', 4, 3, ['math/algebra/linear-systems', 'math/numerical-analysis/errors'], [], ['LU分解', 'Cholesky', '迭代法', '共轭梯度']),
  n('math/numerical-analysis/nonlinear-equations', '非线性方程求根', 5, 3, ['math/analysis/mean-value-theorem', 'math/numerical-analysis/errors'], [], ['二分法', 'Newton法', '割线法', '收敛阶']),
  n('math/numerical-analysis/ode-numerical', '常微分方程数值解', 6, 3, ['math/numerical-analysis/nonlinear-equations', 'math/ode/basic-concepts'], [], ['Euler法', 'Runge-Kutta', '刚性方程', '稳定性']),
  n('math/numerical-analysis/eigenvalues', '矩阵特征值计算', 7, 4, ['math/numerical-analysis/linear-systems', 'math/algebra/eigenvalues-jordan'], [], ['幂法', 'QR算法', '对称特征值问题', '条件数']),

  // ============ 数学 · 数学建模 ============
  n('math/mathematical-modeling/modeling-process', '建模流程与假设', 1, 2, [], [], ['数学建模', '模型假设', '量纲分析', '模型评价']),
  n('math/mathematical-modeling/differential-models', '连续模型与微分方程建模', 2, 3, ['math/mathematical-modeling/modeling-process', 'math/ode/basic-concepts'], [], ['连续模型', '微分方程模型', '人口模型', '传染病模型']),
  n('math/mathematical-modeling/optimization-models', '优化模型', 3, 3, ['math/mathematical-modeling/modeling-process', 'math/operations-research/linear-programming'], [], ['线性规划模型', '整数规划模型', '非线性优化', '建模案例']),
  n('math/mathematical-modeling/probabilistic-models', '概率统计模型', 4, 3, ['math/mathematical-modeling/modeling-process', 'math/probability/probability-space'], [], ['随机模型', '蒙特卡罗', '统计建模', '随机过程模型']),
  n('math/mathematical-modeling/discrete-models', '离散模型与仿真', 5, 3, ['math/mathematical-modeling/modeling-process', 'math/graph-theory/basic-graphs'], [], ['离散模型', '图模型', '元胞自动机', '仿真']),

  // ============ 数学 · 运筹学与最优化 ============
  n('math/operations-research/linear-programming', '线性规划与单纯形法', 1, 3, ['math/algebra/linear-systems'], [], ['线性规划', '单纯形法', '可行域', '最优性']),
  n('math/operations-research/duality', '对偶理论与灵敏度分析', 2, 3, ['math/operations-research/linear-programming'], [], ['对偶', '影子价格', '灵敏度分析', '互补松弛']),
  n('math/operations-research/integer-programming', '整数规划', 3, 4, ['math/operations-research/linear-programming'], [], ['整数规划', '分支定界', '割平面', '0-1规划']),
  n('math/operations-research/network-flows', '网络流与图优化', 4, 4, ['math/operations-research/linear-programming', 'math/graph-theory/basic-graphs'], [], ['最大流', '最小费用流', '匹配', '网络优化']),
  n('math/operations-research/nonlinear-programming', '非线性规划与 KKT 条件', 5, 4, ['math/operations-research/linear-programming', 'math/analysis/multivariable-differential'], [], ['凸优化', 'KKT条件', '梯度法', '拉格朗日乘子']),
  n('math/operations-research/dynamic-programming', '动态规划', 6, 4, ['math/operations-research/integer-programming'], [], ['动态规划', 'Bellman方程', '最优子结构', '决策过程']),

  // ============ 数学 · 初等数论 ============
  n('math/number-theory/divisibility', '整除与辗转相除法', 1, 2, [], [], ['整除', '最大公因数', '辗转相除', '算术基本定理']),
  n('math/number-theory/congruences', '同余与剩余系', 2, 2, ['math/number-theory/divisibility'], [], ['同余', '中国剩余定理', '完全剩余系', '欧拉函数']),
  n('math/number-theory/quadratic-residues', '二次剩余与 Legendre 符号', 3, 3, ['math/number-theory/congruences'], [], ['二次剩余', 'Legendre符号', '二次互反律', 'Jacobi符号']),
  n('math/number-theory/primitive-roots', '原根与指标', 4, 3, ['math/number-theory/quadratic-residues'], [], ['原根', '离散对数', '指标', '高次同余']),
  n('math/number-theory/diophantine', '不定方程与数论应用', 5, 4, ['math/number-theory/congruences'], ['math/number-theory/primitive-roots'], ['不定方程', 'Pell方程', '费马小定理', '密码学应用']),

  // ============ 数学 · 组合数学 ============
  n('math/combinatorics/counting', '排列组合与容斥原理', 1, 2, [], [], ['排列组合', '容斥原理', '二项式定理', '计数原理']),
  n('math/combinatorics/pigeonhole', '鸽巢原理与存在性论证', 2, 2, ['math/combinatorics/counting'], [], ['鸽巢原理', '存在性', '极端原理', '构造法']),
  n('math/combinatorics/recurrences', '递推关系与生成函数', 3, 3, ['math/combinatorics/counting'], [], ['递推关系', '生成函数', '线性递推', 'Catalan数']),
  n('math/combinatorics/inclusion-polya', '容斥、群作用与 Pólya 计数', 4, 4, ['math/combinatorics/counting', 'math/abstract-algebra/group-homomorphisms'], [], ['群作用', 'Burnside引理', 'Pólya计数', '轨道']),
  n('math/combinatorics/designs', '组合设计与极值组合初步', 5, 4, ['math/combinatorics/counting'], ['math/graph-theory/extremal'], ['组合设计', 'Steiner系', '极值组合', 'Ramsey理论']),

  // ============ 数学 · 图论 ============
  n('math/graph-theory/basic-graphs', '图的基本概念与树', 1, 2, ['math/combinatorics/counting'], [], ['图', '树', '度数', '同构']),
  n('math/graph-theory/connectivity', '连通性与欧拉、哈密顿图', 2, 3, ['math/graph-theory/basic-graphs'], [], ['连通性', '欧拉回路', '哈密顿图', '割集']),
  n('math/graph-theory/matching', '匹配与覆盖', 3, 3, ['math/graph-theory/connectivity'], [], ['匹配', '覆盖', 'Hall定理', 'Kőnig定理']),
  n('math/graph-theory/coloring', '平面图与图着色', 4, 3, ['math/graph-theory/connectivity'], [], ['平面图', '欧拉公式', '四色定理', '着色数']),
  n('math/graph-theory/extremal', '极图与网络流初步', 5, 4, ['math/graph-theory/matching'], [], ['极图', 'Turán定理', '网络流', '最大流最小割']),

  // ============ 数学 · 数理逻辑 ============
  n('math/mathematical-logic/propositional', '命题逻辑', 1, 2, [], [], ['命题逻辑', '真值表', '范式', '可满足性']),
  n('math/mathematical-logic/predicate', '一阶谓词逻辑', 2, 3, ['math/mathematical-logic/propositional'], [], ['谓词', '量词', '解释与满足', '紧致性']),
  n('math/mathematical-logic/formal-systems', '形式系统与完备性', 3, 3, ['math/mathematical-logic/predicate'], [], ['形式证明', '可靠性', '完备性', 'Gödel完备性定理']),
  n('math/mathematical-logic/incompleteness', '可计算性与不完备性', 4, 4, ['math/mathematical-logic/formal-systems'], [], ['可计算性', '递归函数', 'Gödel不完备性', '停机问题']),
  n('math/mathematical-logic/model-theory', '模型论与证明论初步', 5, 4, ['math/mathematical-logic/formal-systems'], [], ['模型论', '证明论', '序数', '公理系统']),

  // ============ 数学 · 随机过程 ============
  n('math/stochastic-processes/stochastic-basics', '随机过程基本概念', 1, 3, ['math/probability/probability-space'], [], ['随机过程', '有限维分布', '平稳性', '独立增量']),
  n('math/stochastic-processes/markov-chains', '马尔可夫链', 2, 3, ['math/stochastic-processes/stochastic-basics'], [], ['马尔可夫链', '转移矩阵', '平稳分布', '首达时间']),
  n('math/stochastic-processes/poisson', '泊松过程', 3, 3, ['math/stochastic-processes/stochastic-basics'], [], ['泊松过程', '到达时间', '复合泊松', '非齐次泊松']),
  n('math/stochastic-processes/renewal', '更新过程', 4, 4, ['math/stochastic-processes/poisson'], [], ['更新过程', '更新方程', '更新报酬定理', '停时']),
  n('math/stochastic-processes/brownian-martingale', '布朗运动与鞅初步', 5, 4, ['math/stochastic-processes/poisson', 'math/real-analysis/measure'], [], ['布朗运动', '鞅', 'Itô积分', '停时定理']),

  // ============ 数学 · 多元统计分析 ============
  n('math/multivariate-statistics/multivariate-distributions', '多元正态分布', 1, 3, ['math/probability/multivariate-random-variables'], [], ['多元正态', '协方差矩阵', '条件分布', '抽样分布']),
  n('math/multivariate-statistics/principal-components', '主成分分析与因子分析', 2, 3, ['math/multivariate-statistics/multivariate-distributions', 'math/algebra/eigenvalues-jordan'], [], ['主成分', '因子分析', '特征值', '降维']),
  n('math/multivariate-statistics/discriminant', '判别分析', 3, 3, ['math/multivariate-statistics/multivariate-distributions'], [], ['判别分析', 'Fisher判别', 'Bayes判别', '分类']),
  n('math/multivariate-statistics/cluster', '聚类分析', 4, 3, ['math/multivariate-statistics/multivariate-distributions'], [], ['聚类', '距离', '层次聚类', 'K-means']),
  n('math/multivariate-statistics/correlation', '典型相关与多元回归', 5, 4, ['math/multivariate-statistics/principal-components'], ['math/probability/regression'], ['典型相关', '多元回归', 'Hotelling T2', 'Wilks lambda']),

  // ============ 数学 · 时间序列分析 ============
  n('math/time-series/stationarity', '平稳序列与自相关', 1, 3, ['math/probability/limit-theorems'], [], ['平稳性', '自协方差', '自相关函数', '白噪声']),
  n('math/time-series/arma', 'ARMA 模型', 2, 3, ['math/time-series/stationarity'], [], ['AR模型', 'MA模型', 'ARMA', '平稳条件']),
  n('math/time-series/estimation', '模型识别与参数估计', 3, 4, ['math/time-series/arma'], [], ['模型识别', '矩估计', '极大似然', 'AIC']),
  n('math/time-series/forecasting', '预测与诊断', 4, 4, ['math/time-series/estimation'], [], ['预测', '最小均方误差', '残差诊断', 'Box-Jenkins']),
  n('math/time-series/spectral', '谱分析与状态空间初步', 5, 4, ['math/time-series/arma'], ['math/analysis/fourier-series'], ['谱密度', '周期图', '状态空间', 'Kalman滤波']),

  // ============ 数学 · 微分流形 ============
  n('math/manifolds/smooth-manifolds', '光滑流形与坐标图', 1, 4, ['math/analysis/multivariable-differential', 'math/topology/basis-subspace'], [], ['流形', '坐标图', '光滑结构', '微分同胚']),
  n('math/manifolds/tangent-bundles', '切空间与向量场', 2, 4, ['math/manifolds/smooth-manifolds'], [], ['切空间', '切丛', '向量场', '流']),
  n('math/manifolds/differential-forms', '微分形式与积分', 3, 4, ['math/manifolds/tangent-bundles'], [], ['微分形式', '外微分', 'Stokes定理', 'de Rham']),
  n('math/manifolds/connections-curvature', '联络、曲率与测地线', 4, 4, ['math/manifolds/differential-forms', 'math/differential-geometry/curvature'], [], ['联络', '曲率', '测地线', 'Riemann曲率']),

  // ============ 数学 · 代数拓扑 ============
  n('math/algebraic-topology/fundamental-group', '基本群', 1, 4, ['math/topology/quotient-homotopy'], [], ['基本群', '同伦', '诱导同态', 'van Kampen']),
  n('math/algebraic-topology/covering-spaces', '覆盖空间', 2, 4, ['math/algebraic-topology/fundamental-group'], [], ['覆盖空间', '提升', '正则覆盖', '分类']),
  n('math/algebraic-topology/homology', '同调群', 3, 4, ['math/algebraic-topology/fundamental-group', 'math/algebra/linear-space'], [], ['单纯复形', '奇异同调', 'Mayer-Vietoris', 'Euler示性数']),
  n('math/algebraic-topology/cohomology', '上同调与同伦初步', 4, 5, ['math/algebraic-topology/homology'], [], ['上同调', '杯积', 'Poincare对偶', '同伦群']),

  // ============ 数学 · 调和分析 ============
  n('math/harmonic-analysis/fourier-transform', 'Fourier 变换', 1, 4, ['math/real-analysis/lebesgue-integral', 'math/analysis/fourier-series'], [], ['Fourier变换', 'Plancherel', '卷积', '不确定性原理']),
  n('math/harmonic-analysis/lp-interpolation', '卷积与 $L^p$ 插值', 2, 4, ['math/harmonic-analysis/fourier-transform', 'math/real-analysis/lp-spaces'], [], ['Young不等式', 'Minkowski', 'Marcinkiewicz插值', 'Hardy-Littlewood']),
  n('math/harmonic-analysis/singular-integrals', '奇异积分与 Hilbert 变换', 3, 5, ['math/harmonic-analysis/lp-interpolation'], [], ['Hilbert变换', 'Calderón-Zygmund', '极大函数', 'Littlewood-Paley']),
  n('math/harmonic-analysis/distributions', '分布与 Sobolev 空间初步', 4, 5, ['math/harmonic-analysis/fourier-transform'], [], ['分布', 'Sobolev空间', '弱导数', 'Fourier乘子']),

  // ============ 数学 · 动力系统 ============
  n('math/dynamical-systems/flows-maps', '连续流与离散映射', 1, 3, ['math/ode/basic-concepts'], [], ['动力系统', '流', '迭代', '轨道']),
  n('math/dynamical-systems/linear-systems', '线性系统与稳定性', 2, 3, ['math/dynamical-systems/flows-maps', 'math/algebra/eigenvalues-jordan'], [], ['线性化', '稳定性', '相图', '双曲性']),
  n('math/dynamical-systems/nonlinear-stability', '非线性系统与 Lyapunov 方法', 3, 4, ['math/dynamical-systems/linear-systems'], [], ['Lyapunov函数', '极限集', 'Poincaré-Bendixson', '结构稳定']),
  n('math/dynamical-systems/chaos-bifurcation', '分岔、混沌与吸引子', 4, 4, ['math/dynamical-systems/nonlinear-stability'], [], ['分岔', '混沌', '吸引子', 'Lyapunov指数']),

  // ============ 物理 · 原子物理学 ============
  n('physics/atomic-physics/early-quantum', '早期量子论与黑体辐射', 1, 2, ['physics/electromagnetism/maxwell-equations', 'math/analysis/derivative'], [], ['黑体辐射', 'Planck假设', '光电效应', '量子']),
  n('physics/atomic-physics/bohr-model', '氢原子与玻尔模型', 2, 2, ['physics/atomic-physics/early-quantum'], [], ['玻尔模型', '氢光谱', '能级', '量子化条件']),
  n('physics/atomic-physics/fine-structure', '原子精细结构与光谱', 3, 3, ['physics/atomic-physics/bohr-model', 'physics/quantum-mechanics/angular-momentum'], [], ['精细结构', '自旋轨道耦合', '选择定则', '光谱项']),
  n('physics/atomic-physics/zeeman', '磁场中的原子与塞曼效应', 4, 3, ['physics/atomic-physics/fine-structure'], [], ['塞曼效应', '磁矩', '反常塞曼', 'g因子']),
  n('physics/atomic-physics/many-electron', '多电子原子与周期律', 5, 3, ['physics/atomic-physics/bohr-model'], [], ['Pauli原理', '电子组态', '周期表', '电子屏蔽']),
  n('physics/atomic-physics/xray-molecular', '分子光谱与 X 射线', 6, 3, ['physics/atomic-physics/many-electron'], [], ['分子光谱', '转动振动', 'X射线', 'Moseley定律']),

  // ============ 物理 · 数学物理方法 ============
  n('physics/mathematical-physics-methods/complex-variable', '复变函数方法概要', 1, 3, ['math/complex-analysis/residues'], [], ['复变函数', '留数', '围道积分', '物理应用']),
  n('physics/mathematical-physics-methods/odes-pdes', '常微分方程与偏微分方程', 2, 3, ['math/ode/basic-concepts', 'math/pde/classification'], [], ['常微分方程', '偏微分方程', '定解问题', '叠加原理']),
  n('physics/mathematical-physics-methods/separation', '分离变量法与特殊函数', 3, 4, ['physics/mathematical-physics-methods/odes-pdes'], [], ['分离变量', '本征值问题', 'Sturm-Liouville', '正交展开']),
  n('physics/mathematical-physics-methods/special-functions', '特殊函数：Legendre 与 Bessel', 4, 4, ['physics/mathematical-physics-methods/separation'], [], ['Legendre多项式', 'Bessel函数', '球谐函数', '生成函数']),
  n('physics/mathematical-physics-methods/integral-transforms', '积分变换法', 5, 4, ['physics/mathematical-physics-methods/odes-pdes'], [], ['Fourier变换', 'Laplace变换', '卷积定理', '初值问题']),
  n('physics/mathematical-physics-methods/green-functions', '格林函数方法', 6, 4, ['physics/mathematical-physics-methods/integral-transforms'], ['math/pde/green-functions'], ['Green函数', '边值问题', '镜像法', '本征展开']),
  n('physics/mathematical-physics-methods/spherical-harmonics', '球谐函数与边值问题', 7, 4, ['physics/mathematical-physics-methods/special-functions'], [], ['球谐函数', '柱坐标', '球坐标', '边值问题']),

  // ============ 物理 · 固体物理 ============
  n('physics/solid-state-physics/crystal-structure', '晶体结构与倒格子', 1, 3, ['physics/quantum-mechanics/wave-function', 'math/analysis/fourier-series'], [], ['晶格', '倒格子', '布里渊区', '对称性']),
  n('physics/solid-state-physics/lattice-vibrations', '晶格振动与声子', 2, 4, ['physics/solid-state-physics/crystal-structure'], [], ['声子', '色散关系', '比热', 'Debye模型']),
  n('physics/solid-state-physics/free-electrons', '自由电子气与费米面', 3, 4, ['physics/statistical-mechanics/quantum-statistics'], [], ['自由电子', '费米能', '费米面', '热容']),
  n('physics/solid-state-physics/band-theory', '能带理论与布洛赫定理', 4, 4, ['physics/solid-state-physics/free-electrons', 'physics/solid-state-physics/crystal-structure'], [], ['Bloch定理', '能带', '带隙', '能带计算']),
  n('physics/solid-state-physics/semiconductors', '半导体物理基础', 5, 4, ['physics/solid-state-physics/band-theory'], [], ['半导体', '载流子', 'PN结', '掺杂']),
  n('physics/solid-state-physics/magnetism-superconductivity', '磁性、超导与关联电子', 6, 4, ['physics/solid-state-physics/band-theory'], [], ['磁性', '超导', 'BCS理论', '强关联']),

  // ============ 物理 · 计算物理 ============
  n('physics/computational-physics/numerical-methods', '数值方法基础', 1, 3, ['math/numerical-analysis/errors'], [], ['数值方法', '误差', '稳定性', '算法']),
  n('physics/computational-physics/root-eigenvalue', '求根与矩阵本征值', 2, 3, ['physics/computational-physics/numerical-methods'], [], ['求根', '本征值', '矩阵对角化', '收敛']),
  n('physics/computational-physics/ode-pde-numerical', '常微分与偏微分方程数值解', 3, 4, ['physics/computational-physics/root-eigenvalue', 'math/numerical-analysis/ode-numerical'], [], ['差分法', '有限元', '稳定性', '边界条件']),
  n('physics/computational-physics/monte-carlo', '蒙特卡罗方法', 4, 4, ['physics/computational-physics/numerical-methods', 'math/probability/probability-space'], [], ['蒙特卡罗', '随机抽样', 'Markov链', '统计误差']),
  n('physics/computational-physics/molecular-dynamics', '分子动力学与模拟', 5, 4, ['physics/computational-physics/monte-carlo'], [], ['分子动力学', '势函数', '系综', '时间积分']),

  // ============ 物理 · 物理实验 ============
  n('physics/physics-experiment/error-analysis', '误差理论与数据处理', 1, 2, [], [], ['测量误差', '不确定度', '有效数字', '数据处理']),
  n('physics/physics-experiment/mechanics-thermo', '力学与热学实验', 2, 2, ['physics/physics-experiment/error-analysis', 'physics/mechanics/newton-laws'], [], ['力学实验', '热学实验', '测量方法', '仪器']),
  n('physics/physics-experiment/electromagnetism', '电磁学实验', 3, 2, ['physics/physics-experiment/error-analysis', 'physics/electromagnetism/current-circuits'], [], ['电学测量', '磁学实验', '示波器', '电路实验']),
  n('physics/physics-experiment/optics', '光学实验', 4, 2, ['physics/physics-experiment/error-analysis', 'physics/optics/geometric-optics'], [], ['光学实验', '分光计', '干涉', '成像']),
  n('physics/physics-experiment/design', '综合与设计性实验', 5, 3, ['physics/physics-experiment/mechanics-thermo', 'physics/physics-experiment/electromagnetism', 'physics/physics-experiment/optics'], [], ['设计性实验', '实验方案', '综合实验', '数据处理']),

  // ============ 物理 · 近代物理实验 ============
  n('physics/modern-physics-experiment/quantum-effects', '量子效应实验', 1, 3, ['physics/physics-experiment/error-analysis', 'physics/quantum-mechanics/wave-function'], [], ['光电效应', '弗兰克-赫兹', '量子效应', '实验原理']),
  n('physics/modern-physics-experiment/atomic-spectroscopy', '原子光谱实验', 2, 3, ['physics/atomic-physics/bohr-model', 'physics/modern-physics-experiment/quantum-effects'], [], ['光谱', '光谱仪', '精细结构', '测量']),
  n('physics/modern-physics-experiment/nuclear-magnetic', '核物理与磁共振实验', 3, 4, ['physics/modern-physics-experiment/quantum-effects'], [], ['核磁共振', '核物理实验', '辐射测量', '磁共振']),
  n('physics/modern-physics-experiment/modern-methods', '近代测量技术', 4, 3, ['physics/modern-physics-experiment/quantum-effects'], [], ['锁相放大', '激光测量', '真空技术', '电子学']),
  n('physics/modern-physics-experiment/data-simulation', '实验数据处理与模拟', 5, 3, ['physics/physics-experiment/error-analysis'], ['physics/computational-physics/numerical-methods'], ['数据处理', '拟合', '误差分析', '模拟']),

  // ============ 物理 · 天体物理 ============
  n('physics/astrophysics/observation', '天文观测与恒星物理量', 1, 3, ['physics/optics/geometric-optics', 'physics/thermology/temperature-state'], [], ['天文观测', '视星等', '距离测量', '恒星参数']),
  n('physics/astrophysics/stellar-structure', '恒星结构与演化', 2, 4, ['physics/astrophysics/observation', 'physics/statistical-mechanics/thermo-laws'], [], ['恒星结构', '核聚变', '赫罗图', '恒星演化']),
  n('physics/astrophysics/compact-objects', '致密星与黑洞', 3, 4, ['physics/astrophysics/stellar-structure'], [], ['白矮星', '中子星', '黑洞', '吸积']),
  n('physics/astrophysics/galaxies', '星系与星系团', 4, 3, ['physics/astrophysics/stellar-structure'], [], ['星系', '银河系', '星系团', '暗物质']),
  n('physics/astrophysics/cosmology', '宇宙学基础', 5, 4, ['physics/astrophysics/observation'], [], ['宇宙学', '大爆炸', '宇宙微波背景', '暗能量']),

  // ============ 物理 · 广义相对论 ============
  n('physics/general-relativity/equivalence-principle', '等效原理与时空几何', 1, 4, ['physics/mechanics/newton-laws', 'math/analysis/multivariable-differential'], [], ['等效原理', '时空', '测地线', '引力红移']),
  n('physics/general-relativity/tensor-calculus', '张量与黎曼几何基础', 2, 4, ['physics/general-relativity/equivalence-principle', 'math/differential-geometry/curvature'], [], ['张量', '度规', 'Christoffel符号', '曲率张量']),
  n('physics/general-relativity/einstein-equations', 'Einstein 场方程', 3, 4, ['physics/general-relativity/tensor-calculus'], [], ['爱因斯坦方程', '能量动量张量', '宇宙学常数', '近似解']),
  n('physics/general-relativity/schwarzschild', '施瓦西解与黑洞', 4, 4, ['physics/general-relativity/einstein-equations'], [], ['史瓦西解', '事件视界', '引力时间延迟', '黑洞']),
  n('physics/general-relativity/waves-cosmology', '引力波与相对论宇宙学', 5, 4, ['physics/general-relativity/schwarzschild'], [], ['引力波', 'FRW度规', '宇宙学', '引力透镜']),

  // ============ 物理 · 粒子物理与核物理 ============
  n('physics/particle-nuclear-physics/nuclear-structure', '原子核结构与衰变', 1, 3, ['physics/quantum-mechanics/wave-function', 'physics/atomic-physics/many-electron'], [], ['原子核', '结合能', '放射性衰变', '核模型']),
  n('physics/particle-nuclear-physics/nuclear-reactions', '核反应与核能', 2, 3, ['physics/particle-nuclear-physics/nuclear-structure'], [], ['核反应', '裂变', '聚变', '截面']),
  n('physics/particle-nuclear-physics/standard-model', '基本粒子与标准模型', 3, 4, ['physics/quantum-mechanics/operators', 'physics/electrodynamics/electromagnetic-waves'], [], ['基本粒子', '标准模型', '夸克', '规范场']),
  n('physics/particle-nuclear-physics/accelerators-detectors', '加速器与探测器', 4, 3, ['physics/particle-nuclear-physics/standard-model'], [], ['加速器', '探测器', '对撞机', '数据分析']),
  n('physics/particle-nuclear-physics/neutrino-dark', '中微子、暗物质与前沿', 5, 4, ['physics/particle-nuclear-physics/standard-model'], [], ['中微子', '暗物质', '宇宙线', '前沿']),

  // ============ 物理 · 量子信息与量子计算 ============
  n('physics/quantum-information/qubits', '量子比特与叠加纠缠', 1, 3, ['physics/quantum-mechanics/operators'], [], ['量子比特', '叠加', '纠缠', '密度矩阵']),
  n('physics/quantum-information/gates', '量子门与量子电路', 2, 3, ['physics/quantum-information/qubits'], [], ['量子门', '量子电路', '通用门', '测量']),
  n('physics/quantum-information/algorithms', '量子算法', 3, 4, ['physics/quantum-information/gates'], [], ['Deutsch-Jozsa', 'Shor算法', 'Grover算法', '量子加速']),
  n('physics/quantum-information/error-correction', '量子纠错与噪声', 4, 4, ['physics/quantum-information/gates'], [], ['量子纠错', '表面码', '退相干', '容错']),

  // ============ 物理 · 等离子体物理 ============
  n('physics/plasma-physics/basics', '等离子体基本性质', 1, 3, ['physics/electromagnetism/maxwell-equations'], [], ['等离子体', '德拜长度', '等离子体频率', '准电中性']),
  n('physics/plasma-physics/single-particle', '单粒子运动与磁镜', 2, 4, ['physics/plasma-physics/basics'], [], ['回旋运动', '磁镜', '漂移', '绝热不变量']),
  n('physics/plasma-physics/fluid-mhd', '等离子体流体与 MHD', 3, 4, ['physics/plasma-physics/single-particle'], [], ['磁流体力学', '磁压', '磁张力', '平衡']),
  n('physics/plasma-physics/waves-instabilities', '等离子体波与不稳定性', 4, 4, ['physics/plasma-physics/fluid-mhd'], [], ['等离子体波', '朗缪尔波', '不稳定性', '加热']),

  // ============ 物理 · 半导体物理 ============
  n('physics/semiconductor-physics/band-structure', '半导体能带结构', 1, 3, ['physics/solid-state-physics/band-theory'], [], ['能带', '直接带隙', '有效质量', '态密度']),
  n('physics/semiconductor-physics/carriers', '载流子统计与输运', 2, 4, ['physics/semiconductor-physics/band-structure', 'physics/statistical-mechanics/quantum-statistics'], [], ['载流子', '掺杂', '漂移', '扩散']),
  n('physics/semiconductor-physics/junctions', 'PN 结与异质结', 3, 4, ['physics/semiconductor-physics/carriers'], [], ['PN结', '耗尽层', '内建电场', '异质结']),
  n('physics/semiconductor-physics/devices', '半导体器件原理', 4, 4, ['physics/semiconductor-physics/junctions'], [], ['二极管', 'MOSFET', 'BJT', '光电器件']),

  // ============ 化学 · 普通化学 ============
  n('chemistry/general-chemistry/matter-measurement', '物质的分类与化学计量', 1, 1, [], [], ['物质的分类', '化学计量', '摩尔', '溶液浓度']),
  n('chemistry/general-chemistry/gases-solutions', '气体与溶液', 2, 2, ['chemistry/general-chemistry/matter-measurement'], [], ['理想气体', '溶液', '依数性', '相平衡']),
  n('chemistry/general-chemistry/thermo-equilibrium', '化学热力学与平衡初步', 3, 2, ['chemistry/general-chemistry/gases-solutions'], [], ['焓', '熵', 'Gibbs自由能', '化学平衡']),
  n('chemistry/general-chemistry/atomic-molecular', '原子结构与化学键初步', 4, 2, ['chemistry/general-chemistry/matter-measurement'], [], ['原子结构', '电子排布', '化学键', '分子构型']),
  n('chemistry/general-chemistry/electrochemistry-basics', '电化学与反应动力学初步', 5, 2, ['chemistry/general-chemistry/thermo-equilibrium'], [], ['电化学', '原电池', '反应速率', '活化能']),

  // ============ 化学 · 结构化学 ============
  n('chemistry/structural-chemistry/quantum-basics', '结构化学中的量子力学基础', 1, 3, ['physics/quantum-mechanics/wave-function'], [], ['波函数', 'Schrödinger方程', '算符', '量子化学']),
  n('chemistry/structural-chemistry/atomic-structure', '原子结构与光谱', 2, 3, ['chemistry/structural-chemistry/quantum-basics'], [], ['原子结构', '原子光谱', '量子数', '电子云']),
  n('chemistry/structural-chemistry/molecular-orbital', '分子轨道理论与分子对称性', 3, 3, ['chemistry/structural-chemistry/atomic-structure'], [], ['分子轨道', '对称性', '群论', '成键']),
  n('chemistry/structural-chemistry/crystal-structure', '晶体结构基础', 4, 3, ['chemistry/structural-chemistry/molecular-orbital'], [], ['晶体', '点阵', '空间群', 'X射线衍射']),
  n('chemistry/structural-chemistry/spectroscopy', '现代波谱与结构解析', 5, 3, ['chemistry/structural-chemistry/molecular-orbital'], [], ['波谱', '结构解析', '选择定则', '谱图']),
  n('chemistry/structural-chemistry/solid-state', '固体化学基础', 6, 3, ['chemistry/structural-chemistry/crystal-structure'], [], ['固体化学', '能带', '缺陷', '材料结构']),

  // ============ 化学 · 仪器分析 ============
  n('chemistry/instrumental-analysis/spectroscopy-intro', '光谱分析法概论', 1, 2, ['chemistry/analytical/optical-analysis'], [], ['光谱分析', '电磁辐射', '吸收发射', '仪器组成']),
  n('chemistry/instrumental-analysis/uv-vis', 'UV-Vis 与荧光光谱', 2, 3, ['chemistry/instrumental-analysis/spectroscopy-intro'], [], ['紫外可见', '荧光', '吸收光谱', '定量分析']),
  n('chemistry/instrumental-analysis/ir-raman', '红外与 Raman 光谱', 3, 3, ['chemistry/instrumental-analysis/spectroscopy-intro'], [], ['红外光谱', 'Raman光谱', '振动光谱', '官能团']),
  n('chemistry/instrumental-analysis/nmr', '核磁共振波谱', 4, 3, ['chemistry/instrumental-analysis/spectroscopy-intro'], [], ['NMR', '化学位移', '耦合常数', '结构解析']),
  n('chemistry/instrumental-analysis/ms', '质谱分析', 5, 3, ['chemistry/instrumental-analysis/spectroscopy-intro'], [], ['质谱', '离子化', '质荷比', '碎裂模式']),
  n('chemistry/instrumental-analysis/chromatography', '色谱分析法', 6, 3, ['chemistry/analytical/chromatography-mass'], [], ['色谱', '保留时间', '分离', '定量']),

  // ============ 化学 · 高分子化学 ============
  n('chemistry/polymer-chemistry/basics', '高分子基本概念与聚合反应', 1, 2, ['chemistry/organic/carbonyl-compounds'], [], ['高分子', '聚合反应', '分子量', '聚合度']),
  n('chemistry/polymer-chemistry/step-growth', '逐步聚合', 2, 3, ['chemistry/polymer-chemistry/basics'], [], ['逐步聚合', '缩聚', 'Carothers方程', '凝胶点']),
  n('chemistry/polymer-chemistry/radical', '自由基聚合', 3, 3, ['chemistry/polymer-chemistry/basics'], [], ['自由基聚合', '引发', '链增长', '链终止']),
  n('chemistry/polymer-chemistry/ionic-coordination', '离子聚合与配位聚合', 4, 3, ['chemistry/polymer-chemistry/basics'], [], ['阴离子聚合', '阳离子聚合', '配位聚合', 'Ziegler-Natta']),
  n('chemistry/polymer-chemistry/copolymerization', '共聚与聚合方法', 5, 3, ['chemistry/polymer-chemistry/radical'], [], ['共聚', '竞聚率', '本体聚合', '乳液聚合']),

  // ============ 化学 · 高分子物理 ============
  n('chemistry/polymer-physics/chain-conformation', '高分子链结构与构象', 1, 3, ['chemistry/polymer-chemistry/basics'], [], ['链结构', '构象', '无规线团', '均方末端距']),
  n('chemistry/polymer-physics/solution', '聚合物溶液与热力学', 2, 3, ['chemistry/polymer-physics/chain-conformation'], [], ['聚合物溶液', 'Flory-Huggins', '良溶剂', 'theta条件']),
  n('chemistry/polymer-physics/phase-transitions', '高分子相转变与玻璃化', 3, 3, ['chemistry/polymer-physics/chain-conformation'], [], ['玻璃化转变', '结晶', '熔融', '相分离']),
  n('chemistry/polymer-physics/mechanics', '高分子力学性能', 4, 3, ['chemistry/polymer-physics/phase-transitions'], [], ['力学性能', '粘弹性', '应力松弛', '断裂']),
  n('chemistry/polymer-physics/rheology', '流变学与加工', 5, 3, ['chemistry/polymer-physics/mechanics'], [], ['流变学', '剪切粘度', '加工', '取向']),

  // ============ 化学 · 生物化学 ============
  n('chemistry/biochemistry/biomolecules', '生物大分子与氨基酸', 1, 2, ['chemistry/organic/biomolecules'], [], ['生物大分子', '氨基酸', '肽键', '糖类']),
  n('chemistry/biochemistry/proteins', '蛋白质结构与功能', 2, 3, ['chemistry/biochemistry/biomolecules'], [], ['蛋白质结构', '折叠', '变性', '功能']),
  n('chemistry/biochemistry/enzymes', '酶与催化', 3, 3, ['chemistry/biochemistry/proteins'], [], ['酶', '酶动力学', '抑制', '催化机制']),
  n('chemistry/biochemistry/nucleic-acids', '核酸与基因表达', 4, 3, ['chemistry/biochemistry/biomolecules'], [], ['核酸', 'DNA复制', '转录翻译', '基因技术']),
  n('chemistry/biochemistry/metabolism', '糖脂与能量代谢', 5, 3, ['chemistry/biochemistry/enzymes'], [], ['糖代谢', '脂代谢', 'ATP', '代谢调控']),
  n('chemistry/biochemistry/membranes-signaling', '生物膜与信号转导', 6, 3, ['chemistry/biochemistry/proteins'], [], ['生物膜', '膜转运', '信号转导', '受体']),

  // ============ 化学 · 化工基础 ============
  n('chemistry/chemical-engineering-basics/fluid-flow', '流体流动', 1, 3, ['physics/mechanics/fluids'], [], ['流体', '连续性方程', 'Bernoulli', '阻力']),
  n('chemistry/chemical-engineering-basics/heat-transfer', '传热', 2, 3, ['chemistry/chemical-engineering-basics/fluid-flow', 'physics/thermology/second-law'], [], ['导热', '对流', '辐射', '换热器']),
  n('chemistry/chemical-engineering-basics/mass-transfer', '传质', 3, 3, ['chemistry/chemical-engineering-basics/fluid-flow'], [], ['扩散', '对流传质', '吸收', '精馏']),
  n('chemistry/chemical-engineering-basics/reactors', '化学反应工程', 4, 3, ['chemistry/physical-chem/kinetics', 'chemistry/chemical-engineering-basics/mass-transfer'], [], ['反应器', '停留时间', '转化率', '选择性']),
  n('chemistry/chemical-engineering-basics/separation', '化工分离过程', 5, 3, ['chemistry/chemical-engineering-basics/mass-transfer'], [], ['分离', '蒸馏', '萃取', '膜分离']),

  // ============ 化学 · 计算化学 ============
  n('chemistry/computational-chemistry/quantum-chemistry', '量子化学方法', 1, 3, ['chemistry/structural-chemistry/quantum-basics'], [], ['量子化学', 'Hartree-Fock', '电子相关', '精度']),
  n('chemistry/computational-chemistry/molecular-mechanics', '分子力学与力场', 2, 3, ['chemistry/computational-chemistry/quantum-chemistry'], [], ['分子力学', '力场', '势能面', '构象搜索']),
  n('chemistry/computational-chemistry/dft-basis', '密度泛函与基组', 3, 4, ['chemistry/computational-chemistry/quantum-chemistry'], [], ['密度泛函', '基组', '交换相关泛函', '计算化学']),
  n('chemistry/computational-chemistry/molecular-simulation', '分子模拟与计算化学应用', 4, 3, ['chemistry/computational-chemistry/molecular-mechanics'], [], ['分子动力学', '蒙特卡罗', 'QSAR', '计算应用']),

  // ============ 化学 · 材料化学 ============
  n('chemistry/materials-chemistry/material-structures', '材料结构与分类', 1, 2, ['chemistry/structural-chemistry/crystal-structure'], [], ['材料', '晶体结构', '非晶', '复合材料']),
  n('chemistry/materials-chemistry/synthesis', '材料合成方法', 2, 3, ['chemistry/materials-chemistry/material-structures'], [], ['固相合成', '溶胶凝胶', '气相沉积', '纳米材料']),
  n('chemistry/materials-chemistry/characterization', '材料表征技术', 3, 3, ['chemistry/materials-chemistry/material-structures'], ['chemistry/structural-chemistry/spectroscopy'], ['XRD', 'SEM', 'TEM', '表征']),
  n('chemistry/materials-chemistry/functional-materials', '功能材料与能源材料', 4, 3, ['chemistry/materials-chemistry/synthesis'], [], ['功能材料', '能源材料', '电池', '催化材料']),

  // ============ 化学 · 环境化学 ============
  n('chemistry/environmental-chemistry/atmosphere', '大气环境化学', 1, 2, ['chemistry/general-chemistry/gases-solutions'], [], ['大气', '光化学烟雾', '臭氧', '温室气体']),
  n('chemistry/environmental-chemistry/water-soil', '水与土壤环境化学', 2, 2, ['chemistry/general-chemistry/gases-solutions'], [], ['水环境', '土壤', '重金属', '污染物迁移']),
  n('chemistry/environmental-chemistry/pollutants', '环境污染物与迁移转化', 3, 3, ['chemistry/environmental-chemistry/atmosphere'], [], ['污染物', '持久性有机物', '迁移转化', '环境监测']),
  n('chemistry/environmental-chemistry/green-chemistry', '绿色化学与污染控制', 4, 3, ['chemistry/environmental-chemistry/pollutants'], [], ['绿色化学', '污染控制', '可持续发展', '废物处理']),

  // ============ 化学 · 化学实验 ============
  n('chemistry/chemical-experiments/lab-safety', '化学实验安全与基本操作', 1, 1, [], [], ['实验安全', '基本操作', '仪器使用', '实验记录']),
  n('chemistry/chemical-experiments/inorganic-analytical', '无机与分析化学实验', 2, 2, ['chemistry/chemical-experiments/lab-safety', 'chemistry/inorganic/atomic-structure'], [], ['无机实验', '分析实验', '滴定', '分离提纯']),
  n('chemistry/chemical-experiments/organic', '有机化学实验', 3, 2, ['chemistry/chemical-experiments/lab-safety', 'chemistry/organic/alkanes-stereochemistry'], [], ['有机实验', '合成', '纯化', '表征']),
  n('chemistry/chemical-experiments/physical-comprehensive', '物理化学与综合实验', 4, 3, ['chemistry/chemical-experiments/inorganic-analytical', 'chemistry/chemical-experiments/organic'], [], ['物理化学实验', '综合实验', '设计实验', '数据处理']),

  // ============ 计算机 · 离散数学 ============
  n('cs/discrete-math/logic-proofs', '命题逻辑与证明方法', 1, 2, [], [], ['命题逻辑', '证明方法', '反证法', '数学归纳法']),
  n('cs/discrete-math/sets-relations', '集合、关系与函数', 2, 2, ['cs/discrete-math/logic-proofs'], [], ['集合', '关系', '等价关系', '函数']),
  n('cs/discrete-math/combinatorics', '计数与组合', 3, 2, ['cs/discrete-math/sets-relations'], ['math/combinatorics/counting'], ['计数', '排列组合', '容斥', '递推']),
  n('cs/discrete-math/graphs', '图论基础', 4, 2, ['cs/discrete-math/sets-relations'], ['math/graph-theory/basic-graphs'], ['图', '树', '路径', '图算法基础']),
  n('cs/discrete-math/algebraic-structures', '代数结构', 5, 3, ['cs/discrete-math/sets-relations'], ['math/abstract-algebra/groups'], ['群', '环', '格', '布尔代数']),

  // ============ 计算机 · 算法设计与分析 ============
  n('cs/algorithm-design/basics', '算法与复杂度基础', 1, 2, ['cs/data-structures/complexity'], [], ['算法', '复杂度', '渐近分析', '递归方程']),
  n('cs/algorithm-design/divide-conquer', '分治与递归', 2, 3, ['cs/algorithm-design/basics'], [], ['分治', '递归', '归并排序', '快速幂']),
  n('cs/algorithm-design/greedy', '贪心算法', 3, 3, ['cs/algorithm-design/basics'], [], ['贪心策略', '最优子结构', '拟阵', '区间调度']),
  n('cs/algorithm-design/dynamic-programming', '动态规划', 4, 3, ['cs/algorithm-design/divide-conquer'], [], ['动态规划', '状态转移', '背包问题', '最长公共子序列']),
  n('cs/algorithm-design/np-completeness', 'NP 完全性与近似算法', 5, 4, ['cs/algorithm-design/dynamic-programming'], ['cs/theory-of-computation/complexity'], ['NP完全', '归约', '近似算法', '随机化算法']),

  // ============ 计算机 · 数字逻辑 ============
  n('cs/digital-logic/boolean-logic', '布尔代数与逻辑门', 1, 2, ['cs/discrete-math/algebraic-structures'], [], ['布尔代数', '逻辑门', '真值表', '逻辑化简']),
  n('cs/digital-logic/combinational', '组合逻辑电路', 2, 2, ['cs/digital-logic/boolean-logic'], [], ['组合电路', '加法器', '译码器', '多路选择器']),
  n('cs/digital-logic/sequential', '时序逻辑与触发器', 3, 3, ['cs/digital-logic/combinational'], [], ['触发器', '时序逻辑', '寄存器', '计数器']),
  n('cs/digital-logic/state-machines', '状态机与硬件描述语言', 4, 3, ['cs/digital-logic/sequential'], [], ['有限状态机', 'HDL', 'Verilog', '时序分析']),

  // ============ 计算机 · 数据库系统 ============
  n('cs/database-systems/overview', '数据库系统概述与关系模型', 1, 2, [], [], ['数据库', '关系模型', '关系代数', '数据库系统结构']),
  n('cs/database-systems/sql', 'SQL 与关系代数', 2, 2, ['cs/database-systems/overview'], [], ['SQL', '查询', '关系代数', '连接']),
  n('cs/database-systems/design', '数据库设计与范式', 3, 3, ['cs/database-systems/sql'], [], ['ER模型', '函数依赖', '范式', '数据库设计']),
  n('cs/database-systems/transactions', '事务、并发控制与恢复', 4, 4, ['cs/database-systems/sql'], [], ['事务', 'ACID', '并发控制', '恢复']),
  n('cs/database-systems/indexing', '存储、索引与查询优化', 5, 3, ['cs/database-systems/design'], ['cs/data-structures/hash'], ['索引', 'B+树', '查询优化', '存储结构']),

  // ============ 计算机 · 编译原理 ============
  n('cs/compilers/overview-lexing', '编译概述与词法分析', 1, 2, ['cs/data-structures/advanced-structures'], [], ['编译过程', '词法分析', '正则表达式', '有限自动机']),
  n('cs/compilers/parsing', '语法分析', 2, 3, ['cs/compilers/overview-lexing'], [], ['上下文无关文法', 'LL分析', 'LR分析', '语法树']),
  n('cs/compilers/semantic', '语义分析与属性文法', 3, 3, ['cs/compilers/parsing'], [], ['语义分析', '符号表', '类型检查', '属性文法']),
  n('cs/compilers/intermediate', '中间代码与运行时环境', 4, 3, ['cs/compilers/semantic'], [], ['中间表示', '三地址码', '运行时环境', '栈帧']),
  n('cs/compilers/optimization', '代码优化与目标代码生成', 5, 4, ['cs/compilers/intermediate'], [], ['代码优化', '数据流分析', '寄存器分配', '目标代码']),

  // ============ 计算机 · 软件工程 ============
  n('cs/software-engineering/process', '软件过程与生命周期', 1, 2, [], [], ['软件工程', '软件生命周期', '瀑布模型', '敏捷开发']),
  n('cs/software-engineering/requirements', '需求工程', 2, 2, ['cs/software-engineering/process'], [], ['需求获取', '需求分析', '需求规格说明', '用例']),
  n('cs/software-engineering/design', '软件设计', 3, 3, ['cs/software-engineering/requirements'], [], ['软件架构', '设计模式', '模块化', 'UML']),
  n('cs/software-engineering/testing', '软件测试与质量保证', 4, 3, ['cs/software-engineering/design'], [], ['软件测试', '单元测试', '集成测试', '质量保证']),
  n('cs/software-engineering/management', '项目管理与维护', 5, 3, ['cs/software-engineering/process'], [], ['项目管理', '版本控制', '软件维护', '风险管理']),

  // ============ 计算机 · 计算机图形学 ============
  n('cs/computer-graphics/basics', '图形学基础与光栅化', 1, 2, ['cs/data-structures/linear-lists'], [], ['图形学', '光栅化', '像素', '坐标系']),
  n('cs/computer-graphics/transformations', '几何变换与观察', 2, 3, ['cs/computer-graphics/basics', 'math/algebra/linear-transformation'], [], ['几何变换', '观察变换', '投影', '裁剪']),
  n('cs/computer-graphics/modeling', '曲线曲面与建模', 3, 3, ['cs/computer-graphics/transformations'], [], ['曲线曲面', 'Bezier曲线', 'B样条', '网格建模']),
  n('cs/computer-graphics/rendering', '光照、着色与渲染', 4, 3, ['cs/computer-graphics/transformations'], [], ['光照模型', '着色', '光线追踪', '渲染管线']),
  n('cs/computer-graphics/animation', '动画与高级渲染', 5, 4, ['cs/computer-graphics/rendering'], [], ['计算机动画', '运动学', '全局光照', '实时渲染']),

  // ============ 计算机 · 人工智能导论 ============
  n('cs/artificial-intelligence/overview', '人工智能概述与搜索', 1, 2, [], [], ['人工智能', '状态空间搜索', '盲目搜索', '启发式搜索']),
  n('cs/artificial-intelligence/search-planning', '启发式搜索与规划', 2, 3, ['cs/artificial-intelligence/overview'], [], ['A*算法', '博弈搜索', '规划', '约束满足']),
  n('cs/artificial-intelligence/knowledge', '知识表示与推理', 3, 3, ['cs/artificial-intelligence/overview'], ['math/mathematical-logic/predicate'], ['知识表示', '谓词逻辑', '推理', '不确定性推理']),
  n('cs/artificial-intelligence/ml-basics', '机器学习基础', 4, 3, ['cs/artificial-intelligence/overview', 'math/probability/probability-space'], [], ['机器学习', '监督学习', '模型评估', '过拟合']),
  n('cs/artificial-intelligence/nlp-agents', '自然语言处理与智能体', 5, 3, ['cs/artificial-intelligence/ml-basics'], [], ['自然语言处理', '大语言模型', '智能体', '强化学习']),

  // ============ 计算机 · 机器学习 ============
  n('cs/machine-learning/basics', '机器学习基本概念与评估', 1, 2, ['math/probability/probability-space', 'math/algebra/linear-space'], [], ['监督学习', '无监督学习', '交叉验证', '偏差方差']),
  n('cs/machine-learning/regression-classification', '回归与分类', 2, 3, ['cs/machine-learning/basics', 'math/analysis/multivariable-differential'], [], ['线性回归', '逻辑回归', 'SVM', '梯度下降']),
  n('cs/machine-learning/trees-ensembles', '决策树与集成学习', 3, 3, ['cs/machine-learning/regression-classification'], ['cs/data-structures/trees'], ['决策树', '随机森林', 'Boosting', '特征选择']),
  n('cs/machine-learning/neural-networks', '神经网络与深度学习', 4, 4, ['cs/machine-learning/regression-classification'], [], ['神经网络', '反向传播', 'CNN', 'RNN']),
  n('cs/machine-learning/unsupervised-reinforcement', '无监督学习与强化学习', 5, 4, ['cs/machine-learning/basics'], ['math/multivariate-statistics/cluster'], ['聚类', '降维', '强化学习', '马尔可夫决策过程']),

  // ============ 计算机 · 计算理论 ============
  n('cs/theory-of-computation/automata', '自动机与形式语言', 1, 2, ['cs/discrete-math/sets-relations'], [], ['有限自动机', '正则语言', '闭包性质', '泵引理']),
  n('cs/theory-of-computation/turing', '图灵机与可判定性', 2, 3, ['cs/theory-of-computation/automata'], [], ['图灵机', '可判定性', '停机问题', '不可判定语言']),
  n('cs/theory-of-computation/complexity', '计算复杂度', 3, 3, ['cs/theory-of-computation/turing'], [], ['复杂度类', 'P与NP', '空间复杂度', '时间层级定理']),
  n('cs/theory-of-computation/reductions', '归约与 NP 完全性', 4, 4, ['cs/theory-of-computation/complexity'], [], ['归约', 'NP完全', 'SAT问题', '多项式层级']),

  // ============ 研究生课程 ============
  // 电子电气课程（定义在 ee-curriculum.mjs）
  ...EE_CURRICULUM,

  ...MECH_CURRICULUM,

  ...LANG_CURRICULUM,

  ...MED_CURRICULUM,

  ...GRADUATE_CURRICULUM,
];

// 跨学科/跨课程的相关边（双向，仅用于"相关"展示，不强制先修）
export const CROSS_RELATIONS = [
  ['math/analysis/derivative', 'physics/mechanics/kinematics'],
  ['math/analysis/definite-integral', 'physics/mechanics/work-energy'],
  ['math/analysis/function-series', 'physics/mechanics/oscillations'],
  ['math/analysis/multivariable-differential', 'physics/electromagnetism/electrostatic-field'],
  ['math/analysis/line-surface-integral', 'physics/electromagnetism/maxwell-equations'],
  ['math/analysis/improper-integral', 'math/probability/random-variables'],
  ['math/algebra/linear-space', 'physics/quantum-mechanics/wave-function'],
  ['math/algebra/eigenvalues-jordan', 'physics/quantum-mechanics/operators'],
  ['math/probability/expectation-variance', 'physics/statistical-mechanics/statistical-foundations'],
  ['math/probability/probability-space', 'physics/statistical-mechanics/canonical-grand'],
  ['math/real-analysis/convergence-theorems', 'math/probability/limit-theorems'],
  ['math/abstract-algebra/groups', 'math/algebra/linear-space'],
  ['math/complex-analysis/residues', 'physics/electrodynamics/electromagnetic-waves'],
  ['chemistry/inorganic/atomic-structure', 'physics/quantum-mechanics/wave-function'],
  ['chemistry/inorganic/molecular-structure', 'physics/quantum-mechanics/operators'],
  ['chemistry/physical-chem/thermo-second', 'physics/thermology/second-law'],
  ['chemistry/analytical/chromatography-mass', 'chemistry/organic/spectroscopy'],
  ['chemistry/analytical/complex-redox-precipitation-titration', 'chemistry/inorganic/coordination'],
  ['cs/computer-organization/pipeline', 'cs/operating-systems/scheduling'],
  ['cs/networks/architecture', 'cs/computer-organization/bus-io'],
  ['cs/data-structures/graphs', 'cs/networks/network-layer'],
  ['cs/data-structures/complexity', 'math/analysis/sequences'],
  ['physics/optics/interference', 'physics/quantum-mechanics/wave-function'],
  ['physics/electrodynamics/electromagnetic-waves', 'physics/optics/interference'],
  ['chemistry/physical-chem/kinetics', 'math/analysis/derivative'],
];

export function nodeById() {
  const map = new Map();
  for (const x of CURRICULUM) map.set(x.id, x);
  return map;
}
