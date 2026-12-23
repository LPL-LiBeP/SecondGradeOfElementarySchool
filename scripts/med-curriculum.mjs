// 医学（med）学科节点规划：15 门课程、90 个章节级节点。
// 只描述骨架与依赖；正文与习题由 knowledge/med、exercises/med 提供。

const n = (id, title, order, difficulty, prerequisites = [], related = [], tags = []) => ({
  id, title, order, difficulty, prerequisites, related, tags,
});

export const MED_CURRICULUM = [
  // ============ 医学 · 系统解剖学 ============
  n('med/anatomy/overview-terminology', '人体概览与解剖学方位术语', 1, 1, [], ['med/histology-embryology/epithelial-connective'], ['解剖姿势', '方位术语', '切面', '体腔', '骨骼标志']),
  n('med/anatomy/locomotor-system', '运动系统：骨、关节与肌', 2, 2, ['med/anatomy/overview-terminology'], [], ['骨学', '关节学', '肌学', '颅骨', '椎骨']),
  n('med/anatomy/splanchnology', '内脏学：消化、呼吸、泌尿与生殖', 3, 2, ['med/anatomy/overview-terminology'], ['med/physiology/respiration-digestion'], ['消化管', '呼吸系统', '泌尿系统', '生殖系统', '腹膜']),
  n('med/anatomy/angiovascular-system', '脉管系统：心血管与淋巴', 4, 2, ['med/anatomy/splanchnology'], ['med/physiology/blood-circulation'], ['心脏', '动脉', '静脉', '淋巴', '侧支循环']),
  n('med/anatomy/nervous-system', '神经系统与感觉器官', 5, 3, ['med/anatomy/overview-terminology', 'med/anatomy/angiovascular-system'], ['med/neurology/localization'], ['中枢神经', '周围神经', '脑神经', '脊神经', '感觉器']),
  n('med/anatomy/endocrine-local-topography', '内分泌与局部解剖', 6, 3, ['med/anatomy/nervous-system'], ['med/medical-imaging/chest-cardiovascular'], ['内分泌腺', '局部解剖', '颈部', '腹股沟', '断层解剖']),

  // ============ 医学 · 组织学与胚胎学 ============
  n('med/histology-embryology/epithelial-connective', '上皮组织与结缔组织', 1, 2, [], ['med/anatomy/overview-terminology'], ['上皮', '结缔组织', '固有层', '细胞外基质', '组织制片']),
  n('med/histology-embryology/muscle-nerve', '肌组织与神经组织', 2, 3, ['med/histology-embryology/epithelial-connective'], [], ['骨骼肌', '心肌', '神经元', '突触', '神经胶质']),
  n('med/histology-embryology/circulatory-respiratory-digestive', '循环、呼吸与消化系统微细结构', 3, 3, ['med/histology-embryology/epithelial-connective'], [], ['微循环', '肺泡', '肝小叶', '胃肠腺', '血脑屏障']),
  n('med/histology-embryology/urinary-reproductive-endocrine', '泌尿、生殖与内分泌系统微细结构', 4, 3, ['med/histology-embryology/muscle-nerve'], ['med/physiology/renal-excretion'], ['肾单位', '睾丸', '卵巢', '子宫内膜', '内分泌腺']),
  n('med/histology-embryology/early-development', '胚胎早期发育与胎膜胎盘', 5, 3, ['med/histology-embryology/epithelial-connective'], ['med/obstetrics-gynecology/normal-pregnancy'], ['受精', '卵裂', '原肠胚', '三胚层', '胎盘']),
  n('med/histology-embryology/organogenesis-birth-defects', '器官发生与先天畸形', 6, 3, ['med/histology-embryology/early-development'], ['med/pediatrics/cardio-renal'], ['器官发生', '致畸', '神经管缺陷', '先天畸形', '发育异常']),

  // ============ 医学 · 生理学 ============
  n('med/physiology/cell-membrane', '细胞膜与跨膜转运', 1, 2, [], ['chemistry/biochemistry/membranes-signaling'], ['膜电位', '离子通道', '主动转运', '静息电位', '受体']),
  n('med/physiology/nerve-muscle', '神经与肌肉生理', 2, 3, ['med/physiology/cell-membrane'], [], ['动作电位', '突触传递', '兴奋性', '肌收缩', '神经递质']),
  n('med/physiology/blood-circulation', '血液与循环生理', 3, 3, ['med/physiology/cell-membrane'], ['med/anatomy/angiovascular-system'], ['血液凝固', '血压', '心泵血', '微循环', '心血管调节']),
  n('med/physiology/respiration-digestion', '呼吸与消化生理', 4, 3, ['med/physiology/nerve-muscle'], [], ['肺通气', '气体交换', '胃肠运动', '消化液', '吸收']),
  n('med/physiology/renal-excretion', '泌尿与水盐平衡', 5, 3, ['med/physiology/cell-membrane'], [], ['肾小球滤过', '肾小管重吸收', '尿液浓缩', '酸碱平衡', '利尿']),
  n('med/physiology/endocrine-reproduction', '内分泌与生殖生理', 6, 3, ['med/physiology/cell-membrane'], ['med/obstetrics-gynecology/female-anatomy-physiology'], ['激素作用', '下丘脑-垂体轴', '甲状腺', '血糖调节', '月经周期']),

  // ============ 医学 · 医学免疫学 ============
  n('med/medical-immunology/innate-immunity', '免疫器官与固有免疫', 1, 2, [], ['med/histology-embryology/epithelial-connective'], ['免疫系统', '屏障', '吞噬细胞', '补体', '炎症']),
  n('med/medical-immunology/antigen-antibody-bcell', '抗原、抗体与 B 细胞', 2, 3, ['med/medical-immunology/innate-immunity'], [], ['抗原提呈', '抗体结构', 'B细胞受体', '亲和力成熟', '免疫球蛋白']),
  n('med/medical-immunology/t-cell-adaptive', 'T 细胞与细胞免疫', 3, 3, ['med/medical-immunology/antigen-antibody-bcell'], [], ['MHC', 'T细胞活化', '细胞因子', '细胞毒性T细胞', '调节性T细胞']),
  n('med/medical-immunology/tolerance-autoimmunity', '免疫耐受与超敏反应', 4, 3, ['med/medical-immunology/t-cell-adaptive'], [], ['中枢耐受', '自身免疫', '超敏反应', '移植排斥', '免疫缺陷']),
  n('med/medical-immunology/tumor-transplant', '肿瘤免疫与移植免疫', 5, 3, ['med/medical-immunology/t-cell-adaptive'], [], ['肿瘤抗原', '免疫监视', '免疫逃逸', '移植抗原', 'GVHD']),
  n('med/medical-immunology/immunodiagnosis-therapy', '免疫学诊断与治疗', 6, 3, ['med/medical-immunology/tolerance-autoimmunity'], ['med/medical-microbiology/viral-hepatitis-hiv'], ['ELISA', '流式细胞术', '单克隆抗体', '疫苗接种', '免疫治疗']),

  // ============ 医学 · 医学微生物学 ============
  n('med/medical-microbiology/bacteriology-basics', '细菌形态生理与消毒灭菌', 1, 2, [], [], ['革兰染色', '培养基', '生长曲线', '消毒', '灭菌']),
  n('med/medical-microbiology/gram-positive', '革兰阳性球菌与杆菌', 2, 3, ['med/medical-microbiology/bacteriology-basics'], [], ['葡萄球菌', '链球菌', '肺炎链球菌', '破伤风梭菌', '白喉棒状杆菌']),
  n('med/medical-microbiology/gram-negative', '肠杆菌与革兰阴性病原体', 3, 3, ['med/medical-microbiology/bacteriology-basics'], [], ['大肠埃希菌', '沙门菌', '铜绿假单胞菌', '霍乱弧菌', '百日咳鲍特菌']),
  n('med/medical-microbiology/special-pathogens', '分枝杆菌、螺旋体与立克次体', 4, 3, ['med/medical-microbiology/bacteriology-basics'], [], ['结核分枝杆菌', '麻风分枝杆菌', '梅毒螺旋体', '钩端螺旋体', '立克次体']),
  n('med/medical-microbiology/viral-hepatitis-hiv', '病毒学与肝炎、HIV', 5, 3, ['med/medical-microbiology/bacteriology-basics'], ['med/medical-immunology/tolerance-autoimmunity'], ['病毒复制', '流感病毒', '乙型肝炎', 'HIV', '抗病毒']),
  n('med/medical-microbiology/fungi-virology', '真菌、寄生虫与感染防治', 6, 3, ['med/medical-microbiology/viral-hepatitis-hiv'], [], ['白色念珠菌', '隐球菌', '抗真菌药', '疟疾', '寄生虫']),

  // ============ 医学 · 病理学 ============
  n('med/pathology/cell-injury-adaptation', '细胞损伤与适应', 1, 2, [], [], ['变性', '坏死', '凋亡', '化生', '萎缩']),
  n('med/pathology/inflammation-repair', '炎症与修复', 2, 3, ['med/pathology/cell-injury-adaptation'], [], ['急性炎症', '慢性炎症', '肉芽组织', '伤口愈合', '炎性介质']),
  n('med/pathology/hemodynamic-disorders', '局部血液循环障碍', 3, 3, ['med/pathology/cell-injury-adaptation'], [], ['充血', '出血', '血栓形成', '栓塞', '梗死']),
  n('med/pathology/neoplasia', '肿瘤病理学', 4, 3, ['med/pathology/cell-injury-adaptation'], ['med/pharmacology/anticancer-toxicology'], ['肿瘤命名', '异型性', '转移', '癌前病变', '分期分级']),
  n('med/pathology/immunological-infections', '免疫病理与感染性疾病', 5, 3, ['med/pathology/inflammation-repair'], ['med/medical-immunology/tolerance-autoimmunity'], ['超敏反应', '自身免疫病', '免疫缺陷', '结核病', '感染性心内膜炎']),
  n('med/pathology/system-pathology', '各系统常见病理', 6, 3, ['med/pathology/neoplasia', 'med/pathology/inflammation-repair'], ['med/diagnostics/clinical-reasoning'], ['心血管病理', '呼吸病理', '肝肾病理', '肿瘤病理', '尸检']),

  // ============ 医学 · 病理生理学 ============
  n('med/pathophysiology/fluid-electrolyte-acidbase', '水、电解质与酸碱平衡紊乱', 1, 3, [], [], ['脱水', '低钾血症', '代谢性酸中毒', '呼吸性碱中毒', '阴离子间隙']),
  n('med/pathophysiology/hypoxia-stress-fever', '缺氧、应激与发热', 2, 3, ['med/pathophysiology/fluid-electrolyte-acidbase'], [], ['缺氧类型', '应激反应', '发热机制', '炎症', '细胞适应']),
  n('med/pathophysiology/shock-dic', '休克与弥散性血管内凝血', 3, 3, ['med/pathophysiology/fluid-electrolyte-acidbase'], ['med/surgery/general-principles'], ['休克分期', '微循环', 'DIC', '凝血障碍', '液体复苏']),
  n('med/pathophysiology/heart-failure', '心功能不全', 4, 3, ['med/pathophysiology/shock-dic'], ['med/internal-medicine/cardiovascular'], ['心肌重构', '射血分数', '前负荷', '后负荷', '心力衰竭']),
  n('med/pathophysiology/respiratory-renal-hepatic-failure', '呼吸、肝与肾功能不全', 5, 3, ['med/pathophysiology/hypoxia-stress-fever'], ['med/internal-medicine/renal-endocrine'], ['呼吸衰竭', '肝性脑病', '急性肾损伤', '慢性肾衰竭', '多器官衰竭']),
  n('med/pathophysiology/ischemia-reperfusion-tumor', '缺血再灌注与肿瘤机制', 6, 3, ['med/pathophysiology/hypoxia-stress-fever'], ['med/pathology/neoplasia'], ['缺血再灌注', '自由基', '细胞死亡', '肿瘤代谢', '恶病质']),

  // ============ 医学 · 药理学 ============
  n('med/pharmacology/pk-pd', '药动学与药效学', 1, 2, [], [], ['吸收分布', '生物利用度', '半衰期', '量效关系', '受体']),
  n('med/pharmacology/cardiovascular-autonomic', '自主神经与心血管药理', 2, 3, ['med/pharmacology/pk-pd'], [], ['肾上腺素受体', '降压药', '抗心律失常', '强心苷', '抗心绞痛']),
  n('med/pharmacology/cns-analgesics', '中枢神经与镇痛药理', 3, 3, ['med/pharmacology/pk-pd'], [], ['镇静催眠', '抗癫痫', '抗精神病', '阿片类', '镇痛药']),
  n('med/pharmacology/anti-inflammatory-endocrine', '抗炎、免疫与内分泌药理', 4, 3, ['med/pharmacology/pk-pd'], [], ['糖皮质激素', 'NSAIDs', '免疫抑制剂', '胰岛素', '甲状腺药']),
  n('med/pharmacology/anti-infective', '抗感染药理', 5, 3, ['med/pharmacology/pk-pd'], ['med/medical-microbiology/gram-positive'], ['β-内酰胺类', '抗菌机制', '耐药', '抗结核药', '抗病毒药']),
  n('med/pharmacology/anticancer-toxicology', '抗肿瘤药理与毒理', 6, 3, ['med/pharmacology/anti-infective'], ['med/pathology/neoplasia'], ['化疗药', '靶向治疗', '耐药', '药物不良反应', '特殊人群用药']),

  // ============ 医学 · 诊断学 ============
  n('med/diagnostics/symptoms-history', '问诊与常见症状', 1, 2, [], [], ['主诉', '现病史', '发热', '疼痛', '水肿']),
  n('med/diagnostics/physical-exam', '体格检查', 2, 2, ['med/diagnostics/symptoms-history'], ['med/anatomy/overview-terminology'], ['视触叩听', '生命体征', '心脏听诊', '肺部听诊', '腹部检查']),
  n('med/diagnostics/lab-tests', '实验室检查', 3, 3, ['med/diagnostics/physical-exam'], [], ['血常规', '尿常规', '生化', '凝血功能', '肿瘤标志物']),
  n('med/diagnostics/ecg', '心电图', 4, 3, ['med/diagnostics/physical-exam'], ['med/internal-medicine/cardiovascular'], ['导联', '心律失常', '心肌梗死', '传导阻滞', '心电图分析']),
  n('med/diagnostics/imaging-endoscopy', '影像与内镜诊断', 5, 3, ['med/diagnostics/physical-exam'], ['med/medical-imaging/xray-ct'], ['X线', 'CT', 'MRI', '超声', '内镜']),
  n('med/diagnostics/clinical-reasoning', '病历书写与临床思维', 6, 3, ['med/diagnostics/lab-tests', 'med/diagnostics/ecg', 'med/diagnostics/imaging-endoscopy'], [], ['病历', '鉴别诊断', '诊断流程', '循证医学', '医患沟通']),

  // ============ 医学 · 医学影像学 ============
  n('med/medical-imaging/xray-ct', 'X 线与 CT 成像基础', 1, 2, [], ['physics/electromagnetism/maxwell-equations'], ['X线衰减', 'CT值', '窗宽窗位', '伪影', '电离辐射']),
  n('med/medical-imaging/mri', 'MRI 原理与序列', 2, 3, ['med/medical-imaging/xray-ct'], [], ['核磁共振', 'T1T2', '弛豫', '对比剂', '功能成像']),
  n('med/medical-imaging/ultrasound-nuclear', '超声与核医学', 3, 3, ['med/medical-imaging/xray-ct'], [], ['超声成像', '多普勒', '核素显像', 'PET', 'SPECT']),
  n('med/medical-imaging/chest-cardiovascular', '胸部与心血管影像', 4, 3, ['med/medical-imaging/xray-ct', 'med/medical-imaging/mri'], ['med/internal-medicine/respiratory'], ['胸片', '肺结节', '肺炎', '心脏大血管', '急诊影像']),
  n('med/medical-imaging/neuro-abdominal', '神经与腹部影像', 5, 3, ['med/medical-imaging/mri'], ['med/neurology/cerebrovascular'], ['脑卒中', '脑肿瘤', '急腹症', '肝胆胰脾', '影像鉴别']),
  n('med/medical-imaging/interventional-radiotherapy', '介入放射与放疗基础', 6, 3, ['med/medical-imaging/chest-cardiovascular'], [], ['血管造影', '介入治疗', '放疗计划', '射线剂量', '放射防护']),

  // ============ 医学 · 内科学 ============
  n('med/internal-medicine/respiratory', '呼吸系统疾病', 1, 3, [], ['med/physiology/respiration-digestion'], ['COPD', '哮喘', '肺炎', '肺结核', '呼吸衰竭']),
  n('med/internal-medicine/cardiovascular', '循环系统疾病', 2, 3, ['med/internal-medicine/respiratory'], ['med/physiology/blood-circulation'], ['高血压', '冠心病', '心力衰竭', '心律失常', '瓣膜病']),
  n('med/internal-medicine/digestive', '消化系统疾病', 3, 3, ['med/internal-medicine/respiratory'], ['med/physiology/respiration-digestion'], ['消化性溃疡', '肝硬化', '胰腺炎', '炎症性肠病', '消化道出血']),
  n('med/internal-medicine/renal-endocrine', '肾脏与内分泌疾病', 4, 3, ['med/internal-medicine/cardiovascular'], ['med/physiology/renal-excretion'], ['肾病综合征', '慢性肾脏病', '糖尿病', '甲状腺疾病', '水电解质']),
  n('med/internal-medicine/hematology-rheumatology', '血液与风湿性疾病', 5, 3, ['med/internal-medicine/respiratory'], ['med/medical-immunology/tolerance-autoimmunity'], ['贫血', '白血病', '淋巴瘤', '系统性红斑狼疮', '类风湿关节炎']),
  n('med/internal-medicine/infectious-emergency', '感染、中毒与危重症', 6, 3, ['med/internal-medicine/cardiovascular', 'med/internal-medicine/renal-endocrine'], ['med/pathophysiology/shock-dic'], ['脓毒症', '感染性休克', '传染病', '急性中毒', '危重症监护']),

  // ============ 医学 · 外科学 ============
  n('med/surgery/general-principles', '外科总论：休克、感染与营养', 1, 3, [], ['med/physiology/blood-circulation'], ['无菌术', '外科感染', '液体治疗', '营养支持', '休克']),
  n('med/surgery/anesthesia-perioperative', '麻醉与围术期管理', 2, 3, ['med/surgery/general-principles'], [], ['麻醉方式', '气道管理', '围术期', '术后镇痛', '输血']),
  n('med/surgery/general-surgery', '普通外科疾病', 3, 3, ['med/surgery/general-principles'], ['med/internal-medicine/digestive'], ['阑尾炎', '疝', '甲状腺', '乳腺', '肝胆胰']),
  n('med/surgery/orthopedics-trauma', '骨科与创伤', 4, 3, ['med/surgery/general-principles'], ['med/medical-imaging/xray-ct'], ['骨折', '脱位', '关节损伤', '脊柱', '创伤急救']),
  n('med/surgery/urology-thoracic', '泌尿与胸心外科', 5, 3, ['med/surgery/general-principles'], ['med/internal-medicine/cardiovascular'], ['肾结石', '前列腺增生', '泌尿肿瘤', '肺肿瘤', '食管肿瘤']),
  n('med/surgery/neurosurgery-postop', '神经外科与术后并发症', 6, 3, ['med/surgery/anesthesia-perioperative'], ['med/neurology/cerebrovascular'], ['颅脑损伤', '颅内压', '脑肿瘤', '术后并发症', '伤口处理']),

  // ============ 医学 · 妇产科学 ============
  n('med/obstetrics-gynecology/female-anatomy-physiology', '女性生殖系统解剖与生理', 1, 2, [], ['med/physiology/endocrine-reproduction'], ['子宫', '卵巢', '月经周期', '下丘脑-垂体-卵巢轴', '妊娠生理']),
  n('med/obstetrics-gynecology/normal-pregnancy', '正常妊娠与产前保健', 2, 2, ['med/obstetrics-gynecology/female-anatomy-physiology'], ['med/histology-embryology/early-development'], ['早期妊娠诊断', '产前检查', '胎儿监测', '分娩期', '产褥期']),
  n('med/obstetrics-gynecology/abnormal-pregnancy', '异常妊娠与分娩并发症', 3, 3, ['med/obstetrics-gynecology/normal-pregnancy'], [], ['流产', '异位妊娠', '妊娠期高血压', '产后出血', '难产']),
  n('med/obstetrics-gynecology/gynecologic-inflammation-tumors', '妇科炎症与肿瘤', 4, 3, ['med/obstetrics-gynecology/female-anatomy-physiology'], ['med/pathology/neoplasia'], ['阴道炎', '盆腔炎', '子宫肌瘤', '宫颈癌', '卵巢肿瘤']),
  n('med/obstetrics-gynecology/endocrine-infertility', '生殖内分泌与不孕症', 5, 3, ['med/obstetrics-gynecology/female-anatomy-physiology'], [], ['多囊卵巢综合征', '闭经', '不孕', '辅助生殖', '更年期']),
  n('med/obstetrics-gynecology/family-planning', '计划生育与妇女保健', 6, 3, ['med/obstetrics-gynecology/gynecologic-inflammation-tumors'], [], ['避孕', '人工流产', '围产保健', '宫颈筛查', '妇女保健']),

  // ============ 医学 · 儿科学 ============
  n('med/pediatrics/growth-development', '儿童生长发育与喂养', 1, 1, [], ['med/physiology/cell-membrane'], ['生长发育', '生长曲线', '母乳喂养', '营养需求', '预防接种']),
  n('med/pediatrics/neonatal', '新生儿疾病', 2, 2, ['med/pediatrics/growth-development'], ['med/obstetrics-gynecology/normal-pregnancy'], ['新生儿窒息', '黄疸', '早产儿', '新生儿感染', '呼吸窘迫']),
  n('med/pediatrics/respiratory-digestive', '儿童呼吸与消化疾病', 3, 2, ['med/pediatrics/growth-development'], ['med/internal-medicine/respiratory'], ['肺炎', '支气管哮喘', '腹泻', '液体疗法', '营养障碍']),
  n('med/pediatrics/cardio-renal', '儿童循环与肾脏疾病', 4, 3, ['med/pediatrics/respiratory-digestive'], ['med/physiology/blood-circulation'], ['先天性心脏病', '川崎病', '心肌炎', '急性肾小球肾炎', '肾病综合征']),
  n('med/pediatrics/hematology-immunity', '儿童血液、免疫与感染', 5, 3, ['med/pediatrics/growth-development'], ['med/internal-medicine/hematology-rheumatology'], ['小儿贫血', '白血病', '原发性免疫缺陷', '出疹性疾病', '结核']),
  n('med/pediatrics/emergency-nutrition', '儿科急救与营养缺乏病', 6, 3, ['med/pediatrics/neonatal', 'med/pediatrics/cardio-renal'], [], ['惊厥', '休克', '营养性维生素D缺乏', '危重症', '儿童安全']),

  // ============ 医学 · 神经病学 ============
  n('med/neurology/localization', '神经系统定位诊断', 1, 3, [], ['med/anatomy/nervous-system'], ['运动通路', '感觉通路', '脑神经定位', '反射', '意识障碍']),
  n('med/neurology/cerebrovascular', '脑血管疾病', 2, 3, ['med/neurology/localization'], ['med/internal-medicine/cardiovascular'], ['脑梗死', '脑出血', '短暂性脑缺血', '溶栓', '卒中']),
  n('med/neurology/infectious-demyelinating', '中枢感染与脱髓鞘疾病', 3, 3, ['med/neurology/localization'], ['med/medical-immunology/tolerance-autoimmunity'], ['脑炎', '脑膜炎', '吉兰-巴雷', '多发性硬化', '自身免疫性脑炎']),
  n('med/neurology/epilepsy-emergency', '癫痫与神经系统急症', 4, 3, ['med/neurology/localization'], ['med/pharmacology/cns-analgesics'], ['癫痫发作', '癫痫持续状态', '颅内高压', '昏迷', '重症肌无力']),
  n('med/neurology/movement-degenerative', '运动障碍与变性疾病', 5, 3, ['med/neurology/localization'], [], ['帕金森病', '阿尔茨海默病', '肌萎缩侧索硬化', '运动障碍', '共济失调']),
  n('med/neurology/neuromuscular-headache', '神经肌肉病与头痛', 6, 3, ['med/neurology/epilepsy-emergency'], ['med/physiology/nerve-muscle'], ['周围神经病', '肌病', '偏头痛', '头痛鉴别', '神经康复']),
];
