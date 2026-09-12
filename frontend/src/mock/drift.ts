import type { DriftEntry, DriftType } from '../types'

/** 语义演变类型元信息（配色与现有界面的暗色系保持一致） */
export const DRIFT_TYPES: { id: DriftType; label: string; color: string }[] = [
  { id: 'stable',       label: '语义稳定', color: '#64748b' },
  { id: 'broadening',   label: '语义扩大', color: '#22c55e' },
  { id: 'narrowing',    label: '语义缩小', color: '#f59e0b' },
  { id: 'shift',        label: '语义转移', color: '#ef4444' },
  { id: 'metaphor',     label: '隐喻延伸', color: '#8b5cf6' },
  { id: 'pejoration',   label: '语义贬降', color: '#ec4899' },
  { id: 'amelioration', label: '语义扬升', color: '#06b6d4' },
]

export const DRIFT_TYPE_MAP: Record<DriftType, { label: string; color: string }> =
  Object.fromEntries(DRIFT_TYPES.map(t => [t.id, { label: t.label, color: t.color }])) as any

export const DRIFT_ENTRIES: DriftEntry[] = [
  // ──────────────── 印欧语系 ────────────────
  {
    id: 'ie-pods', root: '*pṓds', protoLanguage: '原始印欧语', protoMeaning: '脚、足',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '英语', word: 'foot', sense: '脚', type: 'stable', degree: 1 },
      { language: '英语', word: 'pedal / pedestrian', sense: '脚踏的、步行的（构词成分）', type: 'narrowing', degree: 2, note: '经拉丁语借词，仅用于复合词' },
      { language: '拉丁语', word: 'pēs / pedis', sense: '脚；步兵；诗的音步', type: 'broadening', degree: 2 },
      { language: '法语', word: 'pied', sense: '脚；（器物的）支架', type: 'broadening', degree: 2 },
      { language: '西班牙语', word: 'pie', sense: '脚；底座', type: 'broadening', degree: 2 },
      { language: '德语', word: 'Fuß', sense: '脚；英尺', type: 'broadening', degree: 2 },
      { language: '俄语', word: 'ступня', sense: '脚掌', type: 'narrowing', degree: 2, note: '同源词，仅指脚底部分' },
    ],
  },
  {
    id: 'ie-h2epo', root: '*h₂épo / *akʷā-', protoLanguage: '原始印欧语', protoMeaning: '水、水体',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '拉丁语', word: 'aqua', sense: '水', type: 'stable', degree: 1 },
      { language: '英语', word: 'aqua-', sense: '液体（构词前缀）', type: 'narrowing', degree: 2, note: '借自拉丁语，aquatic/aquarium' },
      { language: '法语', word: 'eau', sense: '水', type: 'stable', degree: 1 },
      { language: '西班牙语', word: 'agua', sense: '水', type: 'stable', degree: 1 },
      { language: '英语', word: 'island', sense: '岛屿', type: 'shift', degree: 3, note: '与水同源的日耳曼分支 *awjō「水泽之地」' },
    ],
  },
  {
    id: 'ie-dhomos', root: '*dʰómos', protoLanguage: '原始印欧语', protoMeaning: '房屋、家屋',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '拉丁语', word: 'domus', sense: '家宅、住所', type: 'stable', degree: 1 },
      { language: '英语', word: 'dome', sense: '穹顶', type: 'shift', degree: 3, note: '由「房屋」经意大利语 duomo 转为屋顶造型' },
      { language: '英语', word: 'domestic', sense: '家庭的、家养的', type: 'narrowing', degree: 2 },
      { language: '德语', word: 'Dom', sense: '大教堂', type: 'shift', degree: 3, note: '「宏伟房屋」专指主教座堂' },
      { language: '俄语', word: 'дом', sense: '房屋；家', type: 'stable', degree: 1 },
      { language: '西班牙语', word: 'domo', sense: '穹顶、圆屋顶', type: 'shift', degree: 3 },
    ],
  },
  {
    id: 'ie-ed', root: '*ed-', protoLanguage: '原始印欧语', protoMeaning: '吃、进食',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '英语', word: 'eat', sense: '吃', type: 'stable', degree: 1 },
      { language: '德语', word: 'essen', sense: '吃', type: 'stable', degree: 1 },
      { language: '俄语', word: 'есть', sense: '吃（古旧/口语）', type: 'stable', degree: 1 },
      { language: '拉丁语', word: 'edere', sense: '吃', type: 'stable', degree: 1 },
      { language: '拉丁语', word: 'edere', sense: '发布、颁布（法令）', type: 'shift', degree: 3, note: '同形异义，「道出」义，实为另一词根的合流' },
      { language: '英语', word: 'edible', sense: '可食用的', type: 'narrowing', degree: 2, note: '经拉丁语借词，仅作形容词' },
    ],
  },
  {
    id: 'ie-gneh3', root: '*ǵneh₃-', protoLanguage: '原始印欧语', protoMeaning: '知道、认识',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '英语', word: 'know', sense: '知道', type: 'stable', degree: 1 },
      { language: '德语', word: 'kennen', sense: '认识、熟悉', type: 'narrowing', degree: 2 },
      { language: '俄语', word: 'знать', sense: '知道；贵族（旧称）', type: 'broadening', degree: 2, note: '名词化指「有知识的阶层」' },
      { language: '拉丁语', word: 'gnoscere → nōscere', sense: '认识', type: 'stable', degree: 1 },
      { language: '英语', word: 'noble', sense: '高贵的、贵族', type: 'amelioration', degree: 3, note: 'nobilis「知名的」→ 出身高贵' },
      { language: '西班牙语', word: 'conocer', sense: '认识；通晓', type: 'stable', degree: 1 },
    ],
  },
  {
    id: 'ie-gwen', root: '*gʷen-', protoLanguage: '原始印欧语', protoMeaning: '女人、妻子',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '英语', word: 'queen', sense: '王后、女王', type: 'amelioration', degree: 3, note: '「女人」升格为君主配偶' },
      { language: '德语', word: 'Frau', sense: '女人；夫人；妻子', type: 'stable', degree: 1 },
      { language: '俄语', word: 'жена', sense: '妻子', type: 'narrowing', degree: 2, note: '泛称「女人」缩小为「妻子」' },
      { language: '希腊语', word: 'γυνή (gyne)', sense: '女人', type: 'stable', degree: 1 },
      { language: '英语', word: 'gynecology', sense: '妇科学', type: 'narrowing', degree: 2, note: '经希腊语借词，专指医学分科' },
    ],
  },
  {
    id: 'ie-h3ero', root: '*h₃érō', protoLanguage: '原始印欧语', protoMeaning: '大鸟、鹰',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '拉丁语', word: 'aquila', sense: '鹰', type: 'stable', degree: 1 },
      { language: '英语', word: 'eagle', sense: '鹰', type: 'stable', degree: 1 },
      { language: '法语', word: 'aigle', sense: '鹰', type: 'stable', degree: 1 },
      { language: '西班牙语', word: 'águila', sense: '鹰', type: 'stable', degree: 1 },
      { language: '德语', word: 'Adler', sense: '鹰', type: 'metaphor', degree: 2, note: 'Aar「鹰」+ Linde？俗解为「高贵之鸟」的意合重构' },
    ],
  },
  {
    id: 'ie-okw', root: '*okʷ-', protoLanguage: '原始印欧语', protoMeaning: '眼睛、看',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '拉丁语', word: 'oculus', sense: '眼睛', type: 'stable', degree: 1 },
      { language: '英语', word: 'eye', sense: '眼睛', type: 'stable', degree: 1 },
      { language: '德语', word: 'Auge', sense: '眼睛', type: 'stable', degree: 1 },
      { language: '法语', word: 'œil', sense: '眼睛', type: 'stable', degree: 1 },
      { language: '西班牙语', word: 'ojo', sense: '眼睛；注意（dar un ojo）', type: 'metaphor', degree: 2 },
      { language: '俄语', word: 'око → окно', sense: '眼睛 → 窗户', type: 'metaphor', degree: 3, note: 'окно 被俗解为「房屋之眼」' },
      { language: '英语', word: 'inoculate', sense: '接种（疫苗）', type: 'metaphor', degree: 3, note: 'in-oculus「插入芽眼」→ 嫁接 → 接种' },
    ],
  },
  {
    id: 'ie-sker', root: '*sker-', protoLanguage: '原始印欧语', protoMeaning: '切割、削剪',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '英语', word: 'shear', sense: '剪（羊毛）', type: 'narrowing', degree: 2 },
      { language: '英语', word: 'short', sense: '短的', type: 'shift', degree: 3, note: '「被剪过的」→ 短' },
      { language: '德语', word: 'scheren', sense: '剪；（使）担忧', type: 'metaphor', degree: 3, note: 'sich scheren「操心」为引申习语义' },
      { language: '拉丁语', word: 'scindere', sense: '撕开、分裂', type: 'shift', degree: 2 },
      { language: '俄语', word: 'резать', sense: '切、割', type: 'stable', degree: 1 },
      { language: '英语', word: 'scar', sense: '伤疤', type: 'shift', degree: 3, note: '希腊语源 eschara「切割后的结痂」' },
    ],
  },
  {
    id: 'ie-mater', root: '*mātér', protoLanguage: '原始印欧语', protoMeaning: '母亲',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '英语', word: 'mother', sense: '母亲', type: 'stable', degree: 1 },
      { language: '拉丁语', word: 'māter', sense: '母亲；（母神）信仰', type: 'broadening', degree: 1 },
      { language: '法语', word: 'mère', sense: '母亲', type: 'stable', degree: 1 },
      { language: '德语', word: 'Mutter', sense: '母亲；螺母', type: 'metaphor', degree: 2 },
      { language: '俄语', word: 'мать', sense: '母亲；发源地', type: 'metaphor', degree: 2 },
      { language: '英语', word: 'matter', sense: '物质；事情', type: 'shift', degree: 3, note: 'māteria「树木的母体/髓质」→ 材料' },
    ],
  },
  {
    id: 'ie-sol', root: '*sol- / *sāwel-', protoLanguage: '原始印欧语', protoMeaning: '太阳',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '英语', word: 'sun', sense: '太阳', type: 'stable', degree: 1 },
      { language: '拉丁语', word: 'sol', sense: '太阳', type: 'stable', degree: 1 },
      { language: '法语', word: 'soleil', sense: '太阳', type: 'stable', degree: 1 },
      { language: '西班牙语', word: 'sol', sense: '太阳；阳光', type: 'broadening', degree: 1 },
      { language: '德语', word: 'Sonne', sense: '太阳', type: 'stable', degree: 1 },
      { language: '俄语', word: 'солнце', sense: '太阳', type: 'stable', degree: 1 },
      { language: '英语', word: 'solar', sense: '太阳的、太阳能的', type: 'narrowing', degree: 2, note: '经拉丁语借词，多用于科技语境' },
    ],
  },
  {
    id: 'ie-weyk', root: '*weyḱ-', protoLanguage: '原始印欧语', protoMeaning: '聚落、氏族',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '拉丁语', word: 'vīcus', sense: '村庄、街区', type: 'stable', degree: 1 },
      { language: '英语', word: 'vicinity', sense: '附近、邻近', type: 'shift', degree: 3, note: '「同村的范围」→ 邻近' },
      { language: '英语', word: 'vicious', sense: '邪恶的、凶恶的', type: 'pejoration', degree: 3, note: 'vītium「缺陷」与聚落词根的俗词源合流后贬降' },
      { language: '梵语', word: 'विश् (viś)', sense: '氏族、民众', type: 'stable', degree: 1 },
      { language: '希腊语', word: 'οἶκος (oîkos)', sense: '家户、家庭', type: 'narrowing', degree: 2, note: '同根 *weḱ- 指共同居住单位' },
    ],
  },
  {
    id: 'ie-nokwt', root: '*nokʷt-', protoLanguage: '原始印欧语', protoMeaning: '夜晚',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '英语', word: 'night', sense: '夜晚', type: 'stable', degree: 1 },
      { language: '法语', word: 'nuit', sense: '夜晚', type: 'stable', degree: 1 },
      { language: '德语', word: 'Nacht', sense: '夜晚', type: 'stable', degree: 1 },
      { language: '西班牙语', word: 'noche', sense: '夜晚', type: 'stable', degree: 1 },
      { language: '俄语', word: 'ночь', sense: '夜晚', type: 'stable', degree: 1 },
      { language: '拉丁语', word: 'nox', sense: '夜晚；黑夜女神', type: 'broadening', degree: 1 },
    ],
  },
  {
    id: 'ie-kwon', root: '*kwṓn', protoLanguage: '原始印欧语', protoMeaning: '狗',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '英语', word: 'hound', sense: '猎犬', type: 'narrowing', degree: 3, note: '泛指「狗」缩小为特定猎犬品种' },
      { language: '德语', word: 'Hund', sense: '狗', type: 'stable', degree: 1 },
      { language: '希腊语', word: 'κύων (kyōn)', sense: '狗；犬儒派哲人', type: 'metaphor', degree: 3 },
      { language: '拉丁语', word: 'canis', sense: '狗', type: 'stable', degree: 1 },
      { language: '法语', word: 'chien', sense: '狗；走狗、爪牙', type: 'pejoration', degree: 2, note: '引申指帮凶' },
    ],
  },
  {
    id: 'ie-leuk', root: '*leuk-', protoLanguage: '原始印欧语', protoMeaning: '光亮、轻盈',
    family: 'ie', period: 'PIE',
    senses: [
      { language: '英语', word: 'light (光)', sense: '光线、光亮', type: 'stable', degree: 1 },
      { language: '英语', word: 'light (轻的)', sense: '不重的、轻松的', type: 'metaphor', degree: 3, note: '两个同根义项在英语中合为同形词' },
      { language: '拉丁语', word: 'lux / lūcēre', sense: '光、照耀', type: 'stable', degree: 1 },
      { language: '法语', word: 'lumière', sense: '光；启蒙时代', type: 'metaphor', degree: 3, note: '复数 lumières 指理性启蒙' },
      { language: '俄语', word: 'луч', sense: '光线、射线', type: 'narrowing', degree: 2 },
    ],
  },

  // ──────────────── 汉藏语系 ────────────────
  {
    id: 'st-nyit', root: '*n-yit', protoLanguage: '原始汉藏语', protoMeaning: '太阳、白昼',
    family: 'st', period: 'PST',
    senses: [
      { language: '汉语', word: '日', sense: '太阳；日子、一昼夜', type: 'broadening', degree: 2 },
      { language: '藏语', word: 'ཉི་མ (nyi ma)', sense: '太阳；日子', type: 'broadening', degree: 2 },
      { language: '缅甸语', word: 'နေ (ne)', sense: '太阳；停留、居住', type: 'shift', degree: 3, note: '由「太阳运行/驻留」引申为停留' },
    ],
  },
  {
    id: 'st-mjul', root: '*s-mjul', protoLanguage: '原始汉藏语', protoMeaning: '眼睛',
    family: 'st', period: 'PST',
    senses: [
      { language: '汉语', word: '目', sense: '眼睛；条目、目录', type: 'metaphor', degree: 3 },
      { language: '汉语', word: '眼', sense: '眼睛；孔洞、关节', type: 'metaphor', degree: 2, note: '针眼、节骨眼' },
      { language: '藏语', word: 'མིག (mig)', sense: '眼睛；网格、孔', type: 'metaphor', degree: 2 },
      { language: '缅甸语', word: 'မျက်လုံး (myak lōn)', sense: '眼睛；眼球', type: 'stable', degree: 1 },
    ],
  },
  {
    id: 'st-rjing', root: '*rjing', protoLanguage: '原始汉藏语', protoMeaning: '心脏、心智',
    family: 'st', period: 'PST',
    senses: [
      { language: '汉语', word: '心', sense: '心脏；思想、情感、中心', type: 'broadening', degree: 2 },
      { language: '藏语', word: 'སྙིང (snying)', sense: '心脏；核心、精华', type: 'metaphor', degree: 2 },
      { language: '缅甸语', word: 'နှလုံး (hna lōn)', sense: '心脏；勇气', type: 'metaphor', degree: 2 },
    ],
  },
  {
    id: 'st-sqhut', root: '*s-qhuʔ', protoLanguage: '原始汉藏语', protoMeaning: '嗅闻、气味',
    family: 'st', period: 'PST',
    senses: [
      { language: '汉语', word: '臭（xiù / chòu）', sense: '气味 → 难闻的气味', type: 'pejoration', degree: 3, note: '上古泛指一切气味（如「无声无臭」），后专指恶臭' },
      { language: '汉语', word: '嗅', sense: '用鼻子闻（动作）', type: 'shift', degree: 2 },
      { language: '藏语', word: 'དྲི (dri)', sense: '气味；香味', type: 'amelioration', degree: 2 },
    ],
  },

  // ──────────────── 亚非语系 ────────────────
  {
    id: 'aa-ktb', root: '√k-t-b', protoLanguage: '原始闪米特语', protoMeaning: '刻写、书写',
    family: 'aa', period: 'PS',
    senses: [
      { language: '阿拉伯语', word: 'كتب (kataba)', sense: '写；写作', type: 'stable', degree: 1 },
      { language: '阿拉伯语', word: 'كتاب (kitāb)', sense: '书；《古兰经》', type: 'broadening', degree: 2 },
      { language: '希伯来语', word: 'כתב (katav)', sense: '写', type: 'stable', degree: 1 },
      { language: '希伯来语', word: 'כתיבה (ktivá)', sense: '写作、文字', type: 'narrowing', degree: 2 },
      { language: '阿拉伯语', word: 'مكتب (maktab)', sense: '办公室；学校', type: 'shift', degree: 3, note: '「书写之处」→ 办公场所' },
    ],
  },
  {
    id: 'aa-slm', root: '√š-l-m', protoLanguage: '原始闪米特语', protoMeaning: '完整、安好',
    family: 'aa', period: 'PS',
    senses: [
      { language: '阿拉伯语', word: 'سلام (salām)', sense: '和平；平安', type: 'metaphor', degree: 2 },
      { language: '阿拉伯语', word: 'إسلام (islām)', sense: '顺从；伊斯兰教', type: 'shift', degree: 3, note: '「归顺神而获得完好」' },
      { language: '希伯来语', word: 'שלום (shalom)', sense: '和平；你好/再见', type: 'broadening', degree: 2 },
      { language: '希伯来语', word: 'שלם (shilem)', sense: '支付、付清', type: 'shift', degree: 3, note: '「使完整」→ 结清款项' },
    ],
  },

  // ──────────────── 乌拉尔语系 ────────────────
  {
    id: 'ural-kala', root: '*kala', protoLanguage: '原始乌拉尔语', protoMeaning: '鱼',
    family: 'ural', period: 'PU',
    senses: [
      { language: '芬兰语', word: 'kala', sense: '鱼', type: 'stable', degree: 1 },
      { language: '匈牙利语', word: 'hal', sense: '鱼', type: 'stable', degree: 1 },
      { language: '匈牙利语', word: 'hal-', sense: '死、死亡（同形）', type: 'shift', degree: 3, note: '偶然同音异义，常被用作双关' },
    ],
  },
  {
    id: 'ural-wete', root: '*wete', protoLanguage: '原始乌拉尔语', protoMeaning: '水',
    family: 'ural', period: 'PU',
    senses: [
      { language: '芬兰语', word: 'vesi', sense: '水', type: 'stable', degree: 1 },
      { language: '芬兰语', word: 'vesi (复合词)', sense: '体液、汁液', type: 'broadening', degree: 2 },
      { language: '匈牙利语', word: 'víz', sense: '水', type: 'stable', degree: 1 },
      { language: '匈牙利语', word: 'víz', sense: '学位、文凭（口语复合）', type: 'metaphor', degree: 3, note: 'nyelvvizsga「语言水」= 语言证书' },
    ],
  },
  {
    id: 'ural-nake', root: '*näke-', protoLanguage: '原始乌拉尔语', protoMeaning: '看、看见',
    family: 'ural', period: 'PU',
    senses: [
      { language: '芬兰语', word: 'nähdä', sense: '看见', type: 'stable', degree: 1 },
      { language: '芬兰语', word: 'näkemys', sense: '观点、见解', type: 'metaphor', degree: 2 },
      { language: '匈牙利语', word: 'néz', sense: '看、注视', type: 'stable', degree: 1 },
      { language: '匈牙利语', word: 'nézet', sense: '视图；意见', type: 'metaphor', degree: 2 },
    ],
  },
]
