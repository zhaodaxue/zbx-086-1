export interface Exhibit {
  id: string;
  name: string;
  era: string;
  usage: string;
  icon: string;
  angle: number;
  color: string;
  description: string;
}

export const exhibits: Exhibit[] = [
  {
    id: 'plow',
    name: '木犁',
    era: '清末民初',
    usage: '耕翻土地，播种前的主要农具',
    icon: '⛏️',
    angle: 0,
    color: '#8B4513',
    description: '传统木制犁具，由犁辕、犁铧、犁箭等部件组成，以畜力牵引，用于深耕翻土，是农业生产中最重要的耕地工具。',
  },
  {
    id: 'sickle',
    name: '镰刀',
    era: '二十世纪中期',
    usage: '收割稻麦等谷物',
    icon: '🌾',
    angle: 60,
    color: '#B8860B',
    description: '弯月形铁刃镶木柄，用于收割谷物和牧草。刃口呈锯齿状，可快速切断秸秆，是秋收时节最常用的农具之一。',
  },
  {
    id: 'winnowing-fan',
    name: '风车（扇车）',
    era: '民国时期',
    usage: '分离谷粒与糠秕',
    icon: '🌀',
    angle: 120,
    color: '#CD853F',
    description: '木制风选农具，内置风扇叶轮。将谷物从顶部倒入，转动风扇产生气流，轻的糠秕被吹走，饱满的谷粒从下方流出。',
  },
  {
    id: 'grinding-stone',
    name: '石磨',
    era: '清代',
    usage: '将谷物磨成粉浆',
    icon: '⚙️',
    angle: 180,
    color: '#696969',
    description: '上下两扇圆形青石，接触面刻有磨齿。上扇有投料孔，转动时谷物从孔中落入，在两扇磨盘间被研碎成粉。',
  },
  {
    id: 'bamboo-basket',
    name: '竹编箩筐',
    era: '二十世纪中期',
    usage: '盛装、搬运粮食和物品',
    icon: '🧺',
    angle: 240,
    color: '#6B8E23',
    description: '以毛竹篾片编织而成，呈圆形或方形，有提梁。编织工艺精巧，结实耐用，是农家日常盛物、运输的必备器具。',
  },
  {
    id: 'water-wheel',
    name: '龙骨水车',
    era: '清末',
    usage: '提水灌溉农田',
    icon: '💧',
    angle: 300,
    color: '#556B2F',
    description: '木制链式提水机具，以人力或畜力驱动，通过刮板链带将水从低处提升到高处，是古代农田灌溉的重要发明。',
  },
];
