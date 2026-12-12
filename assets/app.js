
/* =========================================================
   1. 城市与口岸词库（三语）
   ========================================================= */
const CITY = {
  HKG:{zh:'香港国际机场',en:'Hong Kong Airport (HKG)',ru:'Аэропорт Гонконга (HKG)'},
  HK_CITY:{zh:'香港市区（港岛 / 九龙）',en:'Hong Kong city (Island / Kowloon)',ru:'Гонконг, центр (остров / Коулун)'},
  HK_ISLAND:{zh:'香港岛',en:'Hong Kong Island',ru:'Гонконг, остров'},
  KLN:{zh:'九龙',en:'Kowloon',ru:'Коулун'},
  WKL:{zh:'西九龙高铁站',en:'West Kowloon HSR',ru:'Западный Коулун, вокзал'},
  SZ_CBD:{zh:'深圳南山 / 福田 / 罗湖',en:'Shenzhen Nanshan / Futian / Luohu',ru:'Шэньчжэнь: Наньшань / Футянь / Лоху'},
  SZ_WEST:{zh:'深圳宝安 / 龙华 / 龙岗',en:'Shenzhen Bao’an / Longhua / Longgang',ru:'Шэньчжэнь: Баоань / Лунхуа / Лунган'},
  SZ_EAST:{zh:'深圳盐田 / 大鹏 / 坪山',en:'Shenzhen Yantian / Dapeng / Pingshan',ru:'Шэньчжэнь: Яньтянь / Дапэн / Пиншань'},
  SZX:{zh:'深圳宝安机场',en:'Shenzhen Bao’an Airport (SZX)',ru:'Аэропорт Шэньчжэня (SZX)'},
  SZB:{zh:'深圳湾口岸',en:'Shenzhen Bay Port',ru:'Порт Шэньчжэньвань'},
  HKG_PORT:{zh:'皇岗口岸',en:'Huanggang Port',ru:'Порт Хуанган'},
  SZ:{zh:'深圳市区',en:'Shenzhen city',ru:'Шэньчжэнь'},
  MO:{zh:'澳门半岛',en:'Macau peninsula',ru:'Макао, полуостров'},
  COTAI:{zh:'澳门路氹（威尼斯人 / 银河）',en:'Macau Cotai (Venetian / Galaxy)',ru:'Макао, Котай (Venetian / Galaxy)'},
  MO_ANY:{zh:'澳门',en:'Macau',ru:'Макао'},
  ZH:{zh:'珠海拱北 / 横琴',en:'Zhuhai Gongbei / Hengqin',ru:'Чжухай: Гунбэй / Хэнцинь'},
  ZH_WEST:{zh:'珠海金湾 / 斗门 / 珠海机场',en:'Zhuhai Jinwan / Doumen / Zhuhai Airport',ru:'Чжухай: Цзиньвань / Доумэнь / аэропорт'},
  GZ:{zh:'广州天河 / 越秀',en:'Guangzhou Tianhe / Yuexiu',ru:'Гуанчжоу: Тяньхэ / Юэсю'},
  GZ_PY:{zh:'广州番禺 / 南沙',en:'Guangzhou Panyu / Nansha',ru:'Гуанчжоу: Паньюй / Наньша'},
  CAN:{zh:'广州白云机场',en:'Guangzhou Baiyun Airport (CAN)',ru:'Аэропорт Гуанчжоу (CAN)'},
  FS:{zh:'佛山禅城 / 南海',en:'Foshan Chancheng / Nanhai',ru:'Фошань: Чаньчэн / Наньхай'},
  SD:{zh:'佛山顺德',en:'Foshan Shunde',ru:'Фошань, Шуньдэ'},
  DG:{zh:'东莞塘厦 / 凤岗 / 长安',en:'Dongguan Tangxia / Fenggang / Chang’an',ru:'Дунгуань: Танся / Фэнган / Чанъань'},
  DG_CITY:{zh:'东莞城区 / 虎门 / 常平',en:'Dongguan city / Humen / Changping',ru:'Дунгуань: центр / Хумэнь / Чанпин'},
  ZS:{zh:'中山坦洲 / 三乡',en:'Zhongshan Tanzhou / Sanxiang',ru:'Чжуншань: Таньчжоу / Саньсян'},
  JM:{zh:'江门蓬江 / 新会',en:'Jiangmen Pengjiang / Xinhui',ru:'Цзянмэнь: Пэнцзян / Синьхуэй'},
  JM_W:{zh:'江门台山 / 开平',en:'Jiangmen Taishan / Kaiping',ru:'Цзянмэнь: Тайшань / Кайпин'},
  HZ_HY:{zh:'惠州惠阳 / 大亚湾',en:'Huizhou Huiyang / Daya Bay',ru:'Хуэйчжоу: Хуэйян / залив Дая'},
  HZ:{zh:'惠州惠城 / 博罗',en:'Huizhou Huicheng / Boluo',ru:'Хуэйчжоу: Хуэйчэн / Боло'},
  HKD:{zh:'香港迪士尼',en:'Hong Kong Disneyland',ru:'Диснейленд Гонконга'},
  OP:{zh:'香港海洋公园',en:'Ocean Park Hong Kong',ru:'Океан-парк Гонконга'},
  CT:{zh:'珠海长隆',en:'Zhuhai Chimelong',ru:'Чжухай, Чимэлонг'},
  GZ_CT:{zh:'广州长隆',en:'Guangzhou Chimelong',ru:'Гуанчжоу, Чимэлонг'},
  SZ_ANY:{zh:'深圳',en:'Shenzhen',ru:'Шэньчжэнь'},
  HK_ANY:{zh:'香港',en:'Hong Kong',ru:'Гонконг'},
  GZ_ANY:{zh:'广州',en:'Guangzhou',ru:'Гуанчжоу'}
};

const PORT = {
  SZ_BAY:{zh:'深圳湾',en:'Shenzhen Bay',ru:'Шэньчжэньвань'},
  HUANGGANG:{zh:'皇岗',en:'Huanggang',ru:'Хуанган'},
  HZMB:{zh:'港珠澳大桥',en:'HZMB bridge',ru:'Мост ХМЗ'},
  LIANTANG:{zh:'莲塘',en:'Liantang',ru:'Ляньтан'},
  LOCAL:{zh:'本地行驶',en:'Local only',ru:'Без границы'},
  SZMID:{zh:'深中通道',en:'Shenzhen–Zhongshan link',ru:'Тоннель Шэньчжэнь–Чжуншань'}
};

/* =========================================================
   2. 路线数据（RMB 为基准，HKD / USD 由汇率换算）
   ========================================================= */
const ROUTES = [
  {id:'hkg-sz-cbd',from:'HKG',to:'SZ_CBD',rmb:800,dur:80,ports:['SZ_BAY','HUANGGANG'],g:'hkg',tiers:[['SZ_CBD',800],['SZ_WEST',900],['SZ_EAST',1100],['SZX',900]]},
  {id:'hkg-sz-west',from:'HKG',to:'SZ_WEST',rmb:900,dur:100,ports:['SZ_BAY','LIANTANG'],g:'hkg'},
  {id:'hkg-sz-east',from:'HKG',to:'SZ_EAST',rmb:1100,dur:120,ports:['LIANTANG','HUANGGANG'],g:'hkg'},
  {id:'hkg-szx',from:'HKG',to:'SZX',rmb:900,dur:95,ports:['SZ_BAY'],g:'hkg'},
  {id:'hkg-hk-city',from:'HKG',to:'HK_CITY',rmb:750,dur:40,ports:['LOCAL'],g:'hkg'},
  {id:'hkg-cotai',from:'HKG',to:'COTAI',rmb:1500,dur:60,ports:['HZMB'],g:'hkg'},
  {id:'hkg-zh',from:'HKG',to:'ZH',rmb:1300,dur:70,ports:['HZMB'],g:'hkg'},
  {id:'hkg-gz',from:'HKG',to:'GZ',rmb:2000,dur:200,ports:['SZ_BAY'],g:'hkg'},
  {id:'hkg-can',from:'HKG',to:'CAN',rmb:2100,dur:210,ports:['SZ_BAY'],g:'hkg'},
  {id:'hkg-dg',from:'HKG',to:'DG',rmb:1300,dur:120,ports:['SZ_BAY'],g:'hkg'},
  {id:'hkisland-sz',from:'HK_ISLAND',to:'SZ_ANY',rmb:850,dur:85,ports:['SZ_BAY','HUANGGANG'],g:'sz'},
  {id:'kln-sz',from:'KLN',to:'SZ_ANY',rmb:800,dur:75,ports:['SZ_BAY','HUANGGANG'],g:'sz'},
  {id:'wkl-sz',from:'WKL',to:'SZ_ANY',rmb:800,dur:80,ports:['SZ_BAY','HUANGGANG'],g:'sz'},
  {id:'sz-disney',from:'SZ_ANY',to:'HKD',rmb:900,dur:90,ports:['SZ_BAY'],g:'sz'},
  {id:'sz-oceanpark',from:'SZ_ANY',to:'OP',rmb:900,dur:90,ports:['SZ_BAY'],g:'sz'},
  {id:'szb-hkg',from:'SZB',to:'HKG',rmb:800,dur:60,ports:['SZ_BAY'],g:'sz'},
  {id:'huanggang-hkg',from:'HKG_PORT',to:'HKG',rmb:800,dur:75,ports:['HUANGGANG'],g:'sz'},
  {id:'hk-gz',from:'HK_ANY',to:'GZ_ANY',rmb:1900,dur:170,ports:['SZ_BAY'],g:'gd'},
  {id:'hk-gz-py',from:'HK_ANY',to:'GZ_PY',rmb:2000,dur:170,ports:['SZ_BAY'],g:'gd'},
  {id:'hk-fs',from:'HK_ANY',to:'FS',rmb:2300,dur:200,ports:['SZ_BAY'],g:'gd'},
  {id:'hk-sd',from:'HK_ANY',to:'SD',rmb:2100,dur:180,ports:['SZ_BAY'],g:'gd'},
  {id:'hk-dg-city',from:'HK_ANY',to:'DG_CITY',rmb:1400,dur:140,ports:['SZ_BAY'],g:'gd'},
  {id:'hk-zs',from:'HK_ANY',to:'ZS',rmb:1100,dur:95,ports:['HZMB','SZMID'],g:'gd'},
  {id:'hk-zh',from:'HK_ANY',to:'ZH',rmb:1000,dur:80,ports:['HZMB'],g:'gd'},
  {id:'hk-zh-west',from:'HK_ANY',to:'ZH_WEST',rmb:1500,dur:110,ports:['HZMB'],g:'gd'},
  {id:'hk-jm',from:'HK_ANY',to:'JM',rmb:1600,dur:160,ports:['HZMB'],g:'gd'},
  {id:'hk-hz-hy',from:'HK_ANY',to:'HZ_HY',rmb:1400,dur:140,ports:['LIANTANG','SZ_BAY'],g:'gd'},
  {id:'hk-hz',from:'HK_ANY',to:'HZ',rmb:1600,dur:170,ports:['LIANTANG','SZ_BAY'],g:'gd'},
  {id:'hk-mo',from:'HK_CITY',to:'MO',rmb:1500,dur:60,ports:['HZMB'],g:'mo'},
  {id:'hk-cotai',from:'HK_CITY',to:'COTAI',rmb:1500,dur:60,ports:['HZMB'],g:'mo'},
  {id:'hk-mo-direct',from:'HK_CITY',to:'MO_ANY',rmb:1700,dur:60,ports:['HZMB'],g:'mo'},
  {id:'szx-hk',from:'SZX',to:'HK_CITY',rmb:900,dur:95,ports:['SZ_BAY'],g:'sz'},
  {id:'can-hk',from:'CAN',to:'HK_CITY',rmb:2000,dur:205,ports:['SZ_BAY'],g:'gd'},
  {id:'can-mo',from:'CAN',to:'MO_ANY',rmb:1800,dur:165,ports:['HZMB'],g:'gd'},
  {id:'sz-mo',from:'SZ_ANY',to:'MO_ANY',rmb:1900,dur:120,ports:['SZMID'],g:'mo'},
  {id:'gz-mo',from:'GZ_ANY',to:'MO_ANY',rmb:1600,dur:135,ports:['HZMB','SZMID'],g:'mo'},
  {id:'sz-gz',from:'SZ_ANY',to:'GZ_ANY',rmb:1300,dur:105,ports:['LOCAL'],g:'gd'},
  {id:'sz-zh',from:'SZ_ANY',to:'ZH',rmb:1400,dur:90,ports:['SZMID'],g:'gd'}
];

const SERVICES = ['dental','medical','shopping','family','spa','sourcing','cantonfair','hkpark','chimelong','racecourse','gbaDay','multiDay'];

/* 包车 / 时租产品（RMB 为基准，HKD 与 USD 换算） */
const CHARTER = [
  {id:'hk4',  rmb:1390, h:4,  km:100},
  {id:'hk8',  rmb:2510, h:8,  km:200},
  {id:'gd8',  rmb:3030, h:8,  km:200},
  {id:'xb8',  rmb:3400, h:8,  km:200},
  {id:'xb12', rmb:4215, h:12, km:300},
  {id:'d2',   rmb:6055, h:16, km:400}
];

/* =========================================================
   3. 三语文案
   ========================================================= */
const T = {
zh:{
  metaTitle:'粤港澳跨境包车 · 香港机场 ⇄ 深圳 / 广州 / 澳门 | China Wonder Cars',
  metaDesc:'粤港澳大湾区跨境专车，香港机场、深圳、广州、澳门点对点接送。两地牌车辆，粤语普通话英语司机，一口价含燃油、路桥与保险。',
  nav:{routes:'路线与价格',services:'服务',pricing:'费用规则',charter:'包天',fleet:'车队',about:'关于',contact:'联系'},
  legal:{more:'其他合规文件',updated:'最后更新：2026 年 12 月 · China Wonder Cars'},
  cat:{title:'全部线路一览',sub:'38 条点对点线路 + 6 档包天，按城市、口岸或场景查询。看到的就是整包价与双币折算，选好直接下单。',
    search:'搜索城市、口岸与场景，如「深圳湾」「香港机场」「澳门」',sort:'排序',sortRec:'推荐排序',sortLow:'价格从低到高',sortHigh:'价格从高到低',sortDur:'车程最短',
    all:'全部',charterT:'包天 / 时租',count:'条可订线路',point:'点对点',tier:'包天',b1:'含跨境保险',b2:'免费等候 120 分钟',
    from:'起价',book:'预订',min:'分钟',empty:'没有匹配的线路。换个城市或口岸关键词，或直接 WhatsApp 问价。',note:'整包价，非人均'},
  book:{kicker:'预订',s1:'行程',s2:'联系',s3:'支付',date:'出发日期',time:'上车时间',pax:'乘车人数',bags:'行李件数',pick:'上车地点',drop:'下车地点',
    pickPh:'如：香港机场 T1 到达层',dropPh:'如：深圳福田香格里拉',name:'联系人',contact:'WhatsApp / 微信 / 电话',req:'请填写联系人与联系方式',
    mail:'邮箱（可选）',noteL:'备注',notePh:'航班号、儿童座椅、举牌要求',next:'下一步',back:'上一步',submit:'生成订单并获取支付链接',
    sumRoute:'线路',sumDate:'时间',sumPick:'行程',sumName:'客人',channel:'支付方式',pay1:'PayPal',pay2:'微信支付',pay3:'支付宝',
    total:'应付总额',prepaid:'100% 线上预付',
    paynote:'提交后生成订单号，我们通过 WhatsApp 回传所选渠道的收款链接。付款完成即锁定车辆，出发前一天告知车牌与司机。',
    done:'订单已生成',orderNo:'订单号',copy:'复制订单号',copied:'已复制',wa:'发送到 WhatsApp 确认',mailBtn:'改用邮件发送',
    paynote2:'订单已就绪。点按钮把订单发给我们，5 分钟内回传付款链接；也可先复制订单号，通过其他渠道联系。'},
  charter:{kicker:'07 — 包车与时租',title:'按小时还是按天，看你当天要去几处',
   sub:'点对点适合一次到位；包天适合购物、看牙、验厂、乐园这些要停好几处、时间说不准的行程。价格按整包报，含司机、燃油、路桥与保险。',
   th1:'产品',th2:'时长',th3:'含里程',th4:'价格',
   rows:[['香港本地 · 半日','4 小时','100 km'],['香港本地 · 全日','8 小时','200 km'],['内地单城市 · 全日','8 小时','200 km'],['香港 ⇄ 深圳 · 全日','8 小时','200 km'],['港深澳一日联程','12 小时','300 km'],['大湾区两日 · 每天 8 小时','16 小时','400 km']],
   hourlyT:'时租：HKD 450–650 / 小时，最低 3 小时',
   hourly:'三小时内能结束的事用时租更划算：机场到酒店办完事、市区几个点、临时改行程。超过 4 小时按半日包车算更便宜。',
   extra:'超出含里程部分：RMB 5 / 公里。超时：每 30 分钟 RMB 220（8 座商务车），中巴与大巴另计。',
   incl:['专属司机与车辆，全程听你安排','含里程内的燃油、路桥与跨境保险','含 1 次口岸查验等候 60 分钟','行程内加停靠点不再单收费'],
   excl:['夜间 22:00–07:00 附加（+100 / +200 / +100）','第二个口岸另加 RMB 200','跨市过夜司机住宿 RMB 300 / 晚','停车费、景点门票与司机餐补'],
   fit:'这些行程用包天更合适',
   faq:[['包天可以跨城吗？','可以。香港到深圳、深圳到广州都按包天报，跨一个口岸已含 60 分钟等候；一天走两个口岸另加 RMB 200。'],
        ['超时怎么算？','每 30 分钟 RMB 220，8 座商务车；中巴按 300、大巴按 400。司机在行程结束前会提前告知。'],
        ['能不能只包半天？','4 小时半日包车就是为这个准备的，含 100 公里。'],
        ['司机食宿要另付吗？','当天往返不用。跨市过夜按 RMB 300 / 晚计，写在报价单里，不现场加。']]},
  cta:'立即询价',
  hero:{eyebrow:'粤港澳大湾区 · 跨境专车',h1:'一车直达，跨境不换乘',sub:'香港机场、深圳、广州、澳门之间门到门接送。两地牌车辆，粤语、普通话、英语司机，一口价包含燃油、路桥费与跨境保险。',from:'香港机场 → 深圳市区',label:'参考起价',note:'价格为参考起价，不含夜间附加与超时等候，最终以书面报价为准。',b1:'立即询价',b2:'查看全部路线'},
  trust:[['38 + 12','条固定路线与场景，覆盖港深澳穗莞佛中珠'],['24h','全年派车，红眼航班照常接'],['3','语司机，粤语 · 普通话 · 英语'],['前一天','出发前一天确认口岸与证件']],
  routes:{kicker:'01 — 路线与价格',title:'按区域报价，不按里程猜价',sub:'每个目的地区域一个固定价，含燃油、路桥与保险。夜间附加与超时等候单独列明，不加在暗处。',all:'全部',hkg:'香港机场',sz:'深港之间',mo:'澳门线',gd:'广东城市',viewAll:'查看全部 38 条路线',from:'起'},
  services:{kicker:'02 — 服务场景',title:'不只是机场接送',sub:'港人北上、外籍商旅、展会验厂、主题乐园，同一套车队和同一套价格规则。'},
  clearance:{kicker:'03 — 通关说明',title:'哪些口岸可以不下车',sub:'“免下车通关”不是所有口岸、所有方向都成立。下表按方向写清，出发前一天我们会再确认一次。',th1:'口岸',th2:'深圳 → 香港',th3:'香港 → 深圳',th4:'备注',yes:'可留车上',no:'需下车',mid:'视车道',notes:['具体查验方式以出行当日的口岸安排为准，客服会在出发前一天书面确认。','证件要求：港澳通行证 / 护照及有效签注或签证；儿童需单独证件。','深圳湾方向差异最容易被销售话术模糊，我们按方向分列。'],portNotes:{SZ_BAY:'旅客下车查验，行李通常可随车',HUANGGANG:'24 小时通关，旅客下车查验',HZMB:'两地牌部分车道可车上查验，按现场指引',LIANTANG:'旅客下车查验'}},
  rules:{kicker:'04 — 费用与规则',title:'一口价里有什么，没有什么',sub:'价格是整包价：车、司机、燃油、路桥、保险一起报，单项不单独出售。'},
  fleet:{kicker:'05 — 车队',title:'按车身选车，不按人数凑车',sub:'客人订几座就派几座，不把 15 座的客人塞进 7 座车，也不把 6 个人安排到 30 座大巴。',cap:'可乘',bags:'行李',onreq:'英文司机应要求安排，另计费用',photo:'两地牌豪华七座商务车（实车）'},
  faq:{kicker:'06 — 常见问题',title:'客户最常问的六件事'},
  ctaBand:{title:'把行程发给我们，五分钟内回一口价',sub:'WhatsApp、微信或 Telegram 都可以。写明日期、人数、上下车地点即可。'},
  detail:{view:'查看详情',crumbRoutes:'路线',price:'起价',per:'每车 / 单程',fx:'含燃油、路桥、跨境保险与司机。夜间与超时另计。',book:'按此路线询价',fine:'价格按目的地区域分档，最终以书面报价为准。',about:'这条路线的实际情况',dist:'里程',zones:'区域分档价格',zone:'区域',duration:'预计车程',ports:'常用口岸',included:'费用包含',excluded:'费用不含',flow:'接送流程',faqTitle:'关于这条线路',other:'其他路线'},
  form:{name:'称呼',contact:'WhatsApp / 微信 / 邮箱',date:'用车日期',pax:'人数',route:'路线',pick:'上车地点',drop:'下车地点',note:'备注（航班号、行李、儿童座椅等）',submit:'提交询价',okTitle:'已收到你的行程',okBody:'我们会在 5 分钟内通过你留下的联系方式回复一口价。如果没有收到，请直接拨打下面的电话。',wa:'用 WhatsApp 发送'},
  contact:{kicker:'询价',title:'写明行程，我们回一口价',sub:'不需要填表打二十个字段。日期、人数、上下车地点三样就够。'},
  about:{kicker:'关于我们',title:'一家做跨境车队的公司',sub:'China Wonder Cars 长期经营中国境内用车与接送服务，粤港澳大湾区是我们的跨境业务线，自有及合约两地牌车队调度。'},
  footer:{tag:'粤港澳大湾区跨境专车。香港、深圳、澳门、广州及珠三角城市的点对点接送与包车。',nav:'导航',routes:'热门路线',contact:'联系',legal:'价格均为参考起价，最终以书面报价为准。车辆许可与保险范围按订单确认。',rights:'版权所有'}
},
en:{
  metaTitle:'Greater Bay Area Cross-Border Transfers — Hong Kong Airport to Shenzhen, Guangzhou, Macau | China Wonder Cars',
  metaDesc:'Private cross-border transfers between Hong Kong International Airport, Shenzhen, Guangzhou and Macau. Dual-plate vehicles, English, Cantonese and Mandarin chauffeurs, one inclusive price.',
  nav:{routes:'Routes & rates',services:'Services',pricing:'What’s included',charter:'Charter',fleet:'Fleet',about:'About',contact:'Contact'},
  legal:{more:'Other legal pages',updated:'Last updated December 2026 · China Wonder Cars'},
  cat:{title:'Every route, one list',sub:'38 point-to-point routes and 6 charter tiers. Search by city, port or scene; every price shown is the whole-service rate in RMB and HKD. Book straight from the card.',
    search:'Search city, port or scene — Shenzhen Bay, HK Airport, Macau',sort:'Sort',sortRec:'Recommended',sortLow:'Price: low to high',sortHigh:'Price: high to low',sortDur:'Shortest drive',
    all:'All',charterT:'Charter / hourly',count:'bookable services',point:'Point-to-point',tier:'Charter day',b1:'Cross-border insurance',b2:'120 min free waiting',
    from:'from',book:'Book',min:'min',empty:'Nothing matches. Try another city or port, or just message us on WhatsApp.',note:'whole-service price, not per person'},
  book:{kicker:'Booking',s1:'Trip',s2:'Contact',s3:'Payment',date:'Departure date',time:'Pickup time',pax:'Passengers',bags:'Luggage',pick:'Pick-up',drop:'Drop-off',
    pickPh:'e.g. HK Airport Terminal 1, arrivals',dropPh:'e.g. Futian Shangri-La, Shenzhen',name:'Lead passenger',contact:'WhatsApp / WeChat / phone',req:'Name and contact are required',
    mail:'Email (optional)',noteL:'Notes',notePh:'Flight number, child seat, name board',next:'Continue',back:'Back',submit:'Create order and get the payment link',
    sumRoute:'Route',sumDate:'When',sumPick:'Itinerary',sumName:'Passenger',channel:'Payment method',pay1:'PayPal',pay2:'WeChat Pay',pay3:'Alipay',
    total:'Total due',prepaid:'100% prepaid online',
    paynote:'Submitting creates an order number. We send the payment link for the chosen channel on WhatsApp. Once paid, the vehicle is locked in; plate and chauffeur are confirmed the day before.',
    done:'Order created',orderNo:'Order number',copy:'Copy order number',copied:'Copied',wa:'Send to WhatsApp',mailBtn:'Send by email instead',
    paynote2:'Your order is ready. Send it to us and the payment link comes back within five minutes — or copy the order number and reach us another way.'},
  charter:{kicker:'07 — Charter & hourly',title:'By the hour or by the day, depending on how many stops',
   sub:'Point-to-point suits a single run. A day charter suits shopping, dental work, factory visits and theme parks, where the stops and the timing are not fixed. One whole-service price including chauffeur, fuel, tolls and insurance.',
   th1:'Product',th2:'Duration',th3:'Distance included',th4:'Price',
   rows:[['Hong Kong local · half day','4 hours','100 km'],['Hong Kong local · full day','8 hours','200 km'],['Mainland single city · full day','8 hours','200 km'],['Hong Kong ⇄ Shenzhen · full day','8 hours','200 km'],['Hong Kong–Shenzhen–Macau in a day','12 hours','300 km'],['Greater Bay two days · 8 hours daily','16 hours','400 km']],
   hourlyT:'Hourly hire: HKD 450–650 per hour, three-hour minimum',
   hourly:'Hourly hire is cheaper when the job is short: airport to hotel and done, two or three city stops, a schedule that keeps moving. Past four hours, a half-day charter works out cheaper.',
   extra:'Beyond the included distance: RMB 5 per km. Overtime: RMB 220 per 30 minutes for an eight-seat MPV; minibus and coach quoted separately.',
   incl:['Dedicated chauffeur and vehicle for the whole booking','Fuel, tolls and cross-border insurance within the included distance','60 minutes of border waiting at one port','Extra stops inside the itinerary at no additional charge'],
   excl:['Night surcharge 22:00–07:00 (+100 / +200 / +100)','A second port in one day: +RMB 200','Chauffeur accommodation on overnight trips: RMB 300 per night','Parking, attraction tickets and chauffeur meals'],
   fit:'Trips that work better as a day charter',
   faq:[['Can a day charter cross the border?','Yes. Hong Kong to Shenzhen and Shenzhen to Guangzhou are quoted as day charters. One port crossing includes 60 minutes of waiting; two ports in one day add RMB 200.'],
        ['How is overtime charged?','RMB 220 per 30 minutes for an eight-seat MPV, RMB 300 for a minibus and RMB 400 for a coach. The chauffeur flags it before the booking ends.'],
        ['Can I book half a day only?','That is exactly what the four-hour half-day charter is for, with 100 km included.'],
        ['Is the chauffeur’s accommodation extra?','Not on a same-day return. Overnight trips carry RMB 300 per night, stated on the quote rather than added on the day.']]},
  cta:'Get a quote',
  hero:{eyebrow:'Greater Bay Area · Cross-border chauffeur',h1:'One car, door to door. No changing vehicles at the border.',sub:'Private transfers between Hong Kong International Airport, Shenzhen, Guangzhou and Macau. Dual-plate vehicles, Cantonese, Mandarin and English-speaking chauffeurs, and one inclusive price covering fuel, tolls and cross-border insurance.',from:'Hong Kong Airport → Shenzhen city',label:'Rates from',note:'Reference starting rates. Night surcharge and extra waiting are billed separately and always quoted in writing.',b1:'Get a quote',b2:'See all routes'},
  trust:[['38 + 12','fixed routes and service scenarios across Hong Kong, Shenzhen, Macau and the Pearl River Delta'],['24h','dispatch, including red-eye arrivals'],['3','languages spoken by our chauffeurs'],['Day before','port and document check before departure']],
  routes:{kicker:'01 — Routes & rates',title:'Priced by district, not by guesswork',sub:'One fixed price per destination area, inclusive of fuel, tolls and insurance. Night surcharge and extra waiting are stated separately, never buried.',all:'All',hkg:'From HK Airport',sz:'Hong Kong ⇄ Shenzhen',mo:'Macau',gd:'Guangdong cities',viewAll:'See all 38 routes',from:'from'},
  services:{kicker:'02 — Services',title:'More than airport runs',sub:'Weekend trips north, business travel, factory visits, trade fairs and theme parks — same fleet, same pricing rules.'},
  clearance:{kicker:'03 — Border formalities',title:'Where you can stay in the car',sub:'“No need to leave the vehicle” is not true at every port, in every direction. The table below is written by direction; we confirm again the day before departure.',th1:'Port',th2:'Shenzhen → Hong Kong',th3:'Hong Kong → Shenzhen',th4:'Notes',yes:'Stay in car',no:'Step out',mid:'Lane dependent',notes:['Clearing method follows the port’s arrangement on the day. We confirm it in writing the day before travel.','Documents: Hong Kong permit or passport with valid visa/endorsement. Children need their own documents.','Shenzhen Bay is where sales wording most often blurs the direction. We list both directions separately.'],portNotes:{SZ_BAY:'Passengers step out, luggage usually stays in the vehicle',HUANGGANG:'Open 24 hours, passengers step out',HZMB:'Some dual-plate lanes clear in-car, follow on-site direction',LIANTANG:'Passengers step out'}},
  rules:{kicker:'04 — What’s included',title:'What the price covers, and what it does not',sub:'The price is for the whole service: vehicle, chauffeur, fuel, tolls and insurance together. Individual items are not sold separately.'},
  fleet:{kicker:'05 — Fleet',title:'Vehicle by body size, not by headcount',sub:'If you book a 15-seat minibus, you get a 15-seat minibus — not two seven-seaters, and never a 30-seat coach for six people.',cap:'Seats',bags:'Luggage',onreq:'English-speaking chauffeur on request, surcharge applies',photo:'Dual-plate executive seven-seater (actual vehicle)'},
  faq:{kicker:'06 — FAQ',title:'Six questions we answer every week'},
  ctaBand:{title:'Send us the trip. We quote within five minutes.',sub:'WhatsApp, WeChat or Telegram. Date, passengers, pickup and drop-off is all we need.'},
  detail:{view:'View route',crumbRoutes:'Routes',price:'From',per:'per vehicle / one way',fx:'Includes fuel, tolls, cross-border insurance and chauffeur. Night and overtime billed separately.',book:'Quote this route',fine:'Priced by destination district; the written quote is final.',about:'The route in practice',dist:'Distance',zones:'Price by district',zone:'District',duration:'Journey time',ports:'Ports used',included:'Included',excluded:'Not included',flow:'How it works',faqTitle:'About this route',other:'Other routes'},
  form:{name:'Name',contact:'WhatsApp / WeChat / email',date:'Travel date',pax:'Passengers',route:'Route',pick:'Pickup',drop:'Drop-off',note:'Notes (flight number, luggage, child seat)',submit:'Send request',okTitle:'Request received',okBody:'We reply with a fixed price within five minutes. If you do not hear from us, call the number below.',wa:'Send via WhatsApp'},
  contact:{kicker:'Get a quote',title:'Write the trip, get one price',sub:'No twenty-field form. Date, passengers, pickup and drop-off is enough.'},
  about:{kicker:'About',title:'A cross-border fleet operator',sub:'China Wonder Cars has long run chauffeur and transfer services across mainland China. The Greater Bay Area is our cross-border line, dispatching owned and contracted dual-plate vehicles.'},
  footer:{tag:'Cross-border chauffeur transfers across the Greater Bay Area — Hong Kong, Shenzhen, Macau, Guangzhou and the Pearl River Delta.',nav:'Navigate',routes:'Popular routes',contact:'Contact',legal:'All rates are reference starting prices, confirmed in writing. Vehicle permits and insurance cover are confirmed per booking.',rights:'All rights reserved'}
},
ru:{
  metaTitle:'Трансферы через границу Большого залива — аэропорт Гонконга, Шэньчжэнь, Гуанчжоу, Макао | China Wonder Cars',
  metaDesc:'Индивидуальные трансферы между аэропортом Гонконга, Шэньчжэнем, Гуанчжоу и Макао. Автомобили с двойными номерами, англоговорящие водители, единая цена с топливом, дорогами и страховкой.',
  nav:{routes:'Маршруты и цены',services:'Услуги',pricing:'Что входит',charter:'Аренда',fleet:'Автопарк',about:'О нас',contact:'Контакты'},
  legal:{more:'Другие документы',updated:'Обновлено в декабре 2026 г. · China Wonder Cars'},
  cat:{title:'Все маршруты в одном списке',sub:'38 точечных маршрутов и 6 тарифов аренды. Поиск по городу, пункту пропуска или сценарию; цена сразу комплексная, в RMB и HKD.',
    search:'Город, пункт пропуска, сценарий — Шэньчжэньвань, аэропорт Гонконга, Макао',sort:'Сортировка',sortRec:'По умолчанию',sortLow:'Сначала дешёвые',sortHigh:'Сначала дорогие',sortDur:'Короче в пути',
    all:'Все',charterT:'Аренда / по часам',count:'услуг к заказу',point:'Трансфер',tier:'Аренда на день',b1:'Трансграничная страховка',b2:'120 минут ожидания',
    from:'от',book:'Заказать',min:'мин',empty:'Ничего не нашлось. Попробуйте другой город или напишите в WhatsApp.',note:'цена за автомобиль'},
  book:{kicker:'Заказ',s1:'Поездка',s2:'Контакты',s3:'Оплата',date:'Дата выезда',time:'Время подачи',pax:'Пассажиры',bags:'Багаж',pick:'Откуда',drop:'Куда',
    pickPh:'напр. аэропорт Гонконга, терминал 1',dropPh:'напр. Shangri-La, Футянь, Шэньчжэнь',name:'Контактное лицо',contact:'WhatsApp / WeChat / телефон',req:'Укажите имя и контакт',
    mail:'E-mail (необязательно)',noteL:'Примечания',notePh:'Номер рейса, детское кресло, табличка',next:'Далее',back:'Назад',submit:'Создать заказ и получить ссылку на оплату',
    sumRoute:'Маршрут',sumDate:'Когда',sumPick:'Маршрут',sumName:'Пассажир',channel:'Способ оплаты',pay1:'PayPal',pay2:'WeChat Pay',pay3:'Alipay',
    total:'К оплате',prepaid:'100% предоплата онлайн',
    paynote:'После отправки создаётся номер заказа. Ссылку на оплату выбранного канала присылаем в WhatsApp. После оплаты автомобиль закреплён; номер и водителя сообщаем за день до выезда.',
    done:'Заказ создан',orderNo:'Номер заказа',copy:'Скопировать номер',copied:'Скопировано',wa:'Отправить в WhatsApp',mailBtn:'Отправить по e-mail',
    paynote2:'Заказ готов. Отправьте его нам — ссылка на оплату придёт в течение пяти минут. Или скопируйте номер и свяжитесь другим способом.'},
  charter:{kicker:'07 — Аренда с водителем',title:'По часам или на день — зависит от числа остановок',
   sub:'Точечный трансфер удобен для одной поездки. Аренда на день — для шопинга, стоматологии, фабрик и парков, где остановки и время не фиксированы. Цена за услугу целиком: водитель, топливо, дороги и страховка.',
   th1:'Продукт',th2:'Длительность',th3:'Километраж включён',th4:'Цена',
   rows:[['Гонконг · полдня','4 часа','100 км'],['Гонконг · полный день','8 часов','200 км'],['Материк, один город · день','8 часов','200 км'],['Гонконг ⇄ Шэньчжэнь · день','8 часов','200 км'],['Гонконг–Шэньчжэнь–Макао за день','12 часов','300 км'],['Два дня по заливу · 8 часов в день','16 часов','400 км']],
   hourlyT:'Почасовая аренда: 450–650 HKD в час, минимум три часа',
   hourly:'Почасовая аренда выгоднее, когда задача короткая: аэропорт — отель и всё, две-три точки в городе, меняющееся расписание. Дольше четырёх часов — дешевле полдня.',
   extra:'Сверх включённого километража: 5 CNY за км. Переработка: 220 CNY за 30 минут для семиместного минивэна; микроавтобус и автобус — отдельно.',
   incl:['Водитель и автомобиль на всё время брони','Топливо, дороги и страховка в пределах километража','60 минут ожидания на одной границе','Дополнительные остановки по маршруту без доплаты'],
   excl:['Ночная надбавка 22:00–07:00 (+100 / +200 / +100)','Второй порт за день: +200 CNY','Проживание водителя при ночёвке: 300 CNY за ночь','Парковки, билеты и питание водителя'],
   fit:'Когда выгоднее аренда на день',
   faq:[['Можно ли на день пересечь границу?','Да. Гонконг — Шэньчжэнь и Шэньчжэнь — Гуанчжоу считаются дневной арендой. Один переход включает 60 минут ожидания; два порта за день — плюс 200 CNY.'],
        ['Как считается переработка?','220 CNY за 30 минут для семиместного минивэна, 300 для микроавтобуса и 400 для автобуса. Водитель предупреждает до окончания брони.'],
        ['Можно взять только полдня?','Именно для этого есть аренда на четыре часа со 100 км включённо.'],
        ['Проживание водителя оплачивается отдельно?','При возврате в тот же день — нет. При ночёвке 300 CNY за ночь, это указывается в счёте, а не добавляется на месте.']]},
  cta:'Запросить цену',
  hero:{eyebrow:'Большой залив · трансферы через границу',h1:'Один автомобиль от двери до двери. Без пересадки на границе.',sub:'Индивидуальные трансферы между аэропортом Гонконга, Шэньчжэнем, Гуанчжоу и Макао. Автомобили с двойными номерами, водители говорят по-кантонски, по-мандарински и по-английски. Единая цена включает топливо, платные дороги и страховку.',from:'Аэропорт Гонконга → Шэньчжэнь',label:'Цены от',note:'Указаны стартовые цены. Ночная надбавка и сверхнормативное ожидание считаются отдельно и всегда фиксируются в письменном предложении.',b1:'Запросить цену',b2:'Все маршруты'},
  trust:[['38 + 12','маршрутов и сценариев: Гонконг, Шэньчжэнь, Макао, дельта Жемчужной реки'],['24/7','диспетчерская, включая ночные рейсы'],['3','языка у водителей'],['За день','проверка порта и документов перед выездом']],
  routes:{kicker:'01 — Маршруты и цены',title:'Цена по району, а не «на глаз»',sub:'Одна фиксированная цена на район назначения, включая топливо, дороги и страховку. Ночная надбавка и ожидание указаны отдельно.',all:'Все',hkg:'Из аэропорта Гонконга',sz:'Гонконг ⇄ Шэньчжэнь',mo:'Макао',gd:'Города Гуандуна',viewAll:'Все 38 маршрутов',from:'от'},
  services:{kicker:'02 — Услуги',title:'Не только встречи в аэропорту',sub:'Поездки на выходные, деловые визиты, фабрики, выставки и парки — один автопарк и одни правила цены.'},
  clearance:{kicker:'03 — Граница',title:'Где можно не выходить из машины',sub:'«Без выхода из автомобиля» работает не в каждом порту и не в каждом направлении. Ниже — по направлениям; за день до поездки мы подтверждаем ещё раз.',th1:'Порт',th2:'Шэньчжэнь → Гонконг',th3:'Гонконг → Шэньчжэнь',th4:'Примечание',yes:'Можно в машине',no:'Нужно выйти',mid:'Зависит от полосы',notes:['Порядок досмотра зависит от решения порта в день поездки. Мы подтверждаем его письменно за день до выезда.','Документы: пропуск в Гонконг или паспорт с действующей визой. Детям нужны отдельные документы.','Именно на Шэньчжэньвань чаще всего путают направление. Мы указываем оба направления отдельно.'],portNotes:{SZ_BAY:'Пассажиры выходят, багаж обычно остаётся в машине',HUANGGANG:'Круглосуточно, пассажиры выходят',HZMB:'На части полос досмотр в машине, по указанию на месте',LIANTANG:'Пассажиры выходят'}},
  rules:{kicker:'04 — Что входит',title:'Что входит в цену, а что нет',sub:'Цена за услугу целиком: автомобиль, водитель, топливо, дороги и страховка. Отдельные позиции не продаются.'},
  fleet:{kicker:'05 — Автопарк',title:'Машина по размеру кузова, а не по числу людей',sub:'Заказали 15-местный микроавтобус — приедет 15-местный, а не два семиместных и не 30-местный автобус на шесть человек.',cap:'Мест',bags:'Багаж',onreq:'Англоговорящий водитель по запросу, за доплату',photo:'Семиместный бизнес-вэн с двойными номерами (реальный автомобиль)'},
  faq:{kicker:'06 — Вопросы',title:'Шесть вопросов, которые задают чаще всего'},
  ctaBand:{title:'Пришлите маршрут — ответим ценой за пять минут',sub:'WhatsApp, WeChat или Telegram. Достаточно даты, числа пассажиров и адресов.'},
  detail:{view:'Подробнее',crumbRoutes:'Маршруты',price:'От',per:'за автомобиль / в одну сторону',fx:'Включено: топливо, дороги, страховка и водитель. Ночь и переработка — отдельно.',book:'Запросить этот маршрут',fine:'Цена зависит от района назначения; окончательная — в письменном предложении.',about:'Маршрут на практике',dist:'Расстояние',zones:'Цена по районам',zone:'Район',duration:'В пути',ports:'Порты',included:'Включено',excluded:'Не включено',flow:'Как это работает',faqTitle:'Об этом маршруте',other:'Другие маршруты'},
  form:{name:'Имя',contact:'WhatsApp / WeChat / e-mail',date:'Дата поездки',pax:'Пассажиры',route:'Маршрут',pick:'Откуда',drop:'Куда',note:'Примечания (номер рейса, багаж, детское кресло)',submit:'Отправить запрос',okTitle:'Запрос получен',okBody:'Ответим фиксированной ценой в течение пяти минут. Если ответа нет — позвоните по номеру ниже.',wa:'Отправить в WhatsApp'},
  contact:{kicker:'Запрос',title:'Опишите поездку — пришлём одну цену',sub:'Без анкеты на двадцать полей. Достаточно даты, числа пассажиров и адресов.'},
  about:{kicker:'О нас',title:'Компания с собственным кросс-бордер парком',sub:'China Wonder Cars давно работает на материковом Китае. Большой залив — наше кросс-бордер направление: собственные и партнёрские автомобили с двойными номерами.'},
  footer:{tag:'Трансферы через границу Большого залива: Гонконг, Шэньчжэнь, Макао, Гуанчжоу и дельта Жемчужной реки.',nav:'Навигация',routes:'Популярные маршруты',contact:'Контакты',legal:'Все цены — стартовые, окончательная подтверждается письменно. Разрешения на транспорт и страховое покрытие подтверждаются по каждому заказу.',rights:'Все права защищены'}
}
};

const ROUTECOPY = {
"hkg-sz-cbd":{d:55,
 en:["The busiest arrival run we operate. Off the plane at Hong Kong International, over the Shenzhen Bay Bridge, and out at your hotel or office in Nanshan, Futian or Luohu. One vehicle the whole way: no shuttle bus, no second taxi at the border.",
     "Which port you use is a traffic decision, not a price decision. Shenzhen Bay is the shortest line but backs up on Friday afternoons and around public holidays; Huanggang runs 24 hours and is the safer call for landings after 22:00.",
     ["Arrivals hall meet with name board, 120 minutes free waiting","Six passengers and four 28-inch cases in a seven-seat MPV","A short stop inside the same corridor costs nothing extra"]],
 ru:["Самый частый маршрут у нас. Из зала прилёта Гонконга — через мост Шэньчжэньвань — прямо к отелю или офису в Наньшане, Футяне или Лоху. Один автомобиль на весь путь: без шаттлов и без второй машины на границе.",
     "Выбор порта — вопрос трафика, а не цены. Шэньчжэньвань короче, но в пятницу после обеда и в праздники там очередь; Хуанган работает круглосуточно и надёжнее для посадок после 22:00.",
     ["Встреча с табличкой в зале прилёта, 120 минут бесплатного ожидания","Шесть пассажиров и четыре чемодана 28″ в семиместном минивэне","Короткая остановка в том же направлении — без доплаты"]],
 zh:["香港机场落地后经深圳湾或皇岗直达南山、福田、罗湖，全程一台车，不换乘、不排队等出租。",
     ["出口举牌接机，落地后 120 分钟免费等候","7 座车 6 人 + 4 件 28 寸行李","同走廊内加一个停靠点不加价"]]},

"hkg-sz-west":{d:65,
 en:["For Bao'an, Longhua and Longgang the Shenzhen Bay crossing is still the natural line, though Longgang often clears faster through Liantang. The chauffeur decides on the day and tells you at the meet.",
     "This is the run for Shenzhen's tech campuses and industrial belts — Bantian, Longhua, the Bao'an manufacturing zone. If you are going to a specific gate rather than a hotel, send us the gate number and we route to it.",
     ["Factory and campus gates, not just hotel addresses","Two large cases plus a carry-on per passenger fits comfortably","Late landings switch to Huanggang at the same price"]],
 ru:["Для Баоаня, Лунхуа и Лунгана Шэньчжэньвань остаётся естественным вариантом, хотя Лунган часто быстрее проходит через Ляньтан. Водитель решает в день поездки и говорит об этом при встрече.",
     "Это маршрут к технопаркам и промышленным зонам Шэньчжэня — Баньтянь, Лунхуа, производственный пояс Баоаня. Если вам нужны конкретные ворота, а не отель, пришлите номер ворот.",
     ["Подача к воротам завода или кампуса, а не только к отелям","Два больших чемодана и ручная кладь на пассажира — свободно","Поздние посадки идут через Хуанган по той же цене"]],
 zh:["宝安、龙华、龙岗方向，深圳湾与莲塘按当日路况选。工厂与园区按门牌号送达，不只送酒店。",
     ["可按厂区大门、园区门牌送达","每人两件大行李加手提仍有富余","晚班机改走皇岗，价格不变"]]},

"hkg-sz-east":{d:85,
 en:["Yantian, Dapeng and Pingshan sit on the far side of Shenzhen, and the honest answer is that this is a two-hour ride rather than a city transfer. Liantang is normally the fastest way in; Huanggang is the fallback when it congests.",
     "Most bookings here are coast and resorts — Dameisha, Jiaochangwei, the Dapeng peninsula — plus the Yantian port and warehouse zone. Weekend traffic on the coastal road is the one thing that reliably adds time.",
     ["Two hours is realistic; allow three on summer weekends","Resort drop-off down narrow lanes is fine","Return pickup can be timed to your checkout"]],
 ru:["Яньтянь, Дапэн и Пиншань — на дальнем краю Шэньчжэня, и честно говоря это два часа в пути, а не городской трансфер. Ляньтан обычно самый быстрый вход, Хуанган — запасной вариант при пробке.",
     "Чаще всего это побережье и курорты — Дамайша, Цзяочанвэй, полуостров Дапэн — плюс порт Яньтянь и складская зона. Пробка на прибрежной дороге в выходные — единственное, что стабильно добавляет время.",
     ["Два часа — реально; в летние выходные закладывайте три","Подача к курортам по узким переулкам — не проблема","Обратную подачу можно подстроить под выезд из отеля"]],
 zh:["盐田、大鹏、坪山在深圳东端，实话说这是两小时车程，不是市内接送。莲塘通常最快，堵了改皇岗。",
     ["两小时是实话，夏季周末按三小时算","度假村窄巷也能送到门口","返程可按退房时间安排"]]},

"hkg-szx":{d:70,
 en:["Airport to airport: Hong Kong International to Shenzhen Bao'an. This is a connection run, so we track the inbound flight and hold the car if it lands late instead of charging you for a missed slot.",
     "Allow five hours between flights to be comfortable. The drive is 95 minutes, the border adds 15 to 40, and Bao'an security is its own queue. For a tighter connection we will say plainly whether it works.",
     ["Flight number required so the arrival can be tracked","Five-hour buffer recommended between flights","Terminal 3 departures level drop-off"]],
 ru:["Аэропорт — аэропорт: Гонконг — Баоань. Это стыковочный маршрут, поэтому мы отслеживаем входящий рейс и держим машину при задержке, а не выставляем счёт за пропущенное время.",
     "Закладывайте пять часов между рейсами. Дорога — 95 минут, граница добавляет 15–40, досмотр в Баоане — отдельная очередь. При короткой стыковке скажем прямо, успеваем или нет.",
     ["Нужен номер рейса — отслеживаем прилёт","Рекомендуемый запас между рейсами — пять часов","Высадка на уровне вылета терминала 3"]],
 zh:["香港机场到深圳宝安机场，属于转机衔接。我们跟踪进港航班，晚到就等，不按误点加收。",
     ["需提供航班号以便跟踪","两班之间建议留 5 小时","宝安 T3 出发层落客"]]},

"hkg-hk-city":{d:38,
 en:["Landing at Hong Kong International and staying in town. Forty minutes to Central, Admiralty, Tsim Sha Tsui or Causeway Bay, luggage handled, no queue for the Airport Express.",
     "This is a local hire car run rather than a cross-border one, so there is no port and no document check. It makes sense when you land late, carry more than a suitcase, or travel with people who should not be standing in a taxi line.",
     ["Fixed price to Island and Kowloon addresses","No border formalities, driver meets you at arrivals","Hourly hire available if you need the car all day"]],
 ru:["Прилёт в Гонконг и остановка в городе. Сорок минут до Сентрал, Адмиралти, Чимсачёй или Козуэй-Бэй, багажом занимается водитель, очереди на Airport Express нет.",
     "Это городской наём, а не кросс-бордер: без порта и проверки документов. Имеет смысл при позднем прилёте, с большим багажом или с теми, кому не стоит стоять в очереди на такси.",
     ["Фиксированная цена до адресов на острове и в Коулуне","Без границы, водитель встречает в зале прилёта","Возможна почасовая аренда на весь день"]],
 zh:["香港机场落地住市区。到中环、金钟、尖沙咀、铜锣湾约 40 分钟，不排机场快线。",
     ["港岛与九龙地址一口价","本地行驶，无口岸与证件查验","需要整天用车可改时租"]]},

"hkg-cotai":{d:65,
 en:["Hong Kong Airport to Cotai in about an hour over the HZMB bridge, arriving at the Venetian, Galaxy, City of Dreams or Studio City door. No ferry terminal, no Cotai shuttle, no luggage transfers in between.",
     "Macau hotels are specific about which lobby a car may use, and the large properties each have several. Give us the hotel name and we route to the correct arrival point.",
     ["Direct bridge crossing, one vehicle, no ferry","Lobby drop-off arranged per property","Macau entry documents checked before departure"]],
 ru:["Из аэропорта Гонконга в Котай примерно за час по мосту ХМЗ, прямо ко входу Venetian, Galaxy, City of Dreams или Studio City. Без парома, без шаттла по Котаю и без перегрузки багажа.",
     "Отели Макао строго определяют, к какому лобби может подъехать машина, и у крупных комплексов их несколько. Назовите отель — подадим к нужному входу.",
     ["Прямой проезд по мосту, один автомобиль, без парома","Подача к лобби по правилам отеля","Документы для въезда в Макао проверяем до выезда"]],
 zh:["香港机场经港珠澳大桥约 60 分钟到路氹，直接停威尼斯人、银河、新濠天地、影汇门口。",
     ["一车直达，不坐船、不转路氹穿梭巴","按酒店规定停对应大堂","出发前核对澳门入境证件"]]},

"hkg-zh":{d:75,
 en:["Zhuhai Gongbei and Hengqin, straight over the HZMB bridge. Gongbei is the old city and the land border to Macau; Hengqin is the new district with Chimelong and the exhibition halls.",
     "The bridge rewrote this route — what used to be a ferry plus a taxi is now a single drive. If your actual destination is Macau rather than Zhuhai, book the Macau route; the drop-off rules are different.",
     ["Gongbei, Hengqin and Chimelong all covered","Bridge tolls included in the quoted price","Zhuhai airport transfers on the same run"]],
 ru:["Чжухай, Гунбэй и Хэнцинь — прямо по мосту ХМЗ. Гунбэй — старый город и наземный переход в Макао; Хэнцинь — новый район с Чимэлонгом и выставочными залами.",
     "Мост полностью переписал этот маршрут: раньше паром плюс такси, теперь одна поездка. Если конечная точка всё-таки Макао, а не Чжухай, бронируйте макаоский маршрут — правила подачи другие.",
     ["Гунбэй, Хэнцинь и Чимэлонг — все в работе","Плата за мост включена в цену","Трансфер в аэропорт Чжухая тем же маршрутом"]],
 zh:["珠海拱北、横琴，走港珠澳大桥直达。拱北是老城与澳门陆路口岸，横琴是新城区。",
     ["拱北、横琴、长隆均覆盖","桥费已含在报价内","可延伸到珠海机场"]]},

"hkg-gz":{d:145,
 en:["Hong Kong Airport to Guangzhou is a three-hour drive across the whole of the Pearl River Delta, and it is worth saying that plainly. The car is comfortable and the route is motorway; the border is the only unpredictable part.",
     "Most passengers book it because they land at HKG on an international ticket and need to be in Tianhe or Yuexiu the same evening. One rest stop is built in; if you want two, say so when booking.",
     ["Three hours plus border; four in the evening peak","One motorway rest stop included","Tianhe, Yuexiu and Pazhou addresses covered"]],
 ru:["Гонконг — Гуанчжоу это три часа через всю дельту Жемчужной реки, и об этом стоит сказать прямо. В машине удобно, дорога — автобан, непредсказуема только граница.",
     "Чаще всего бронируют те, кто прилетает в Гонконг международным рейсом и вечером того же дня должен быть в Тяньхэ или Юэсю. Одна остановка на отдых включена; нужна вторая — скажите при бронировании.",
     ["Три часа плюс граница; в вечерний пик — четыре","Одна остановка на трассе включена","Адреса в Тяньхэ, Юэсю и Пачжоу"]],
 zh:["香港机场到广州全程约三小时，横穿珠三角。车况舒适、全程高速，唯一不可控的是口岸。",
     ["三小时起，晚高峰按四小时算","含一次服务区休息","天河、越秀、琶洲均可送达"]]},

"hkg-can":{d:160,
 en:["Hong Kong Airport to Guangzhou Baiyun, for passengers connecting to a domestic flight or going straight into a Guangzhou meeting. One vehicle and one chauffeur for the whole five-hour run, border included.",
     "If you are catching a flight at Baiyun, give us the departure time and we will tell you whether the connection is realistic. A ninety-minute buffer is not enough on this route.",
     ["Departure time needed to confirm feasibility","Five hours of driving plus border formalities","Baiyun domestic and international terminals"]],
 ru:["Гонконг — Байюнь для тех, кто пересаживается на внутренний рейс или едет сразу на встречу в Гуанчжоу. Один автомобиль и один водитель на все пять часов, включая границу.",
     "Если у вас рейс из Байюня, назовите время вылета — скажем, реальна ли стыковка. Девяноста минут на этом маршруте недостаточно.",
     ["Нужно время вылета для проверки стыковки","Пять часов дороги плюс граница","Терминалы Байюня: внутренний и международный"]],
 zh:["香港机场到广州白云机场，衔接国内航班或直奔广州市区会议。全程一车一司机，含口岸。",
     ["需提供起飞时间以判断衔接是否可行","五小时车程加口岸","白云国内、国际航站楼均可"]]},

"hkg-dg":{d:95,
 en:["Dongguan is factory country: Tangxia, Fenggang, Chang'an, Humen. Most of these trips are supplier visits with a fixed appointment, so the car waits rather than dropping and leaving.",
     "Traffic into Dongguan from Shenzhen Bay is heavy between 07:30 and 09:30. An early start usually buys back more time than a faster port would.",
     ["Waiting time built in for supplier appointments","Factory gates and industrial parks as addresses","Early departure advised for morning meetings"]],
 ru:["Дунгуань — это заводы: Танся, Фэнган, Чанъань, Хумэнь. Большинство поездок — визиты к поставщикам с фиксированным временем, поэтому машина ждёт, а не уезжает сразу.",
     "Въезд в Дунгуань со стороны Шэньчжэньваня плотный с 07:30 до 09:30. Ранний выезд обычно экономит больше, чем более быстрый порт.",
     ["Время ожидания на визит заложено","Адреса: ворота заводов и промзоны","На утренние встречи советуем ранний выезд"]],
 zh:["东莞是工厂地带：塘厦、凤岗、长安、虎门。多数是按约定时间拜访供应商，车等人，不是放下就走。",
     ["含供应商拜访的等候时间","可按厂区大门、工业园地址送","早高峰前出发更省时间"]]},

"hkisland-sz":{d:55,
 en:["From Hong Kong Island hotels to Shenzhen. The car crosses the harbour first, then the border, so an Island start adds roughly fifteen minutes over Kowloon — it is not a different journey.",
     "Central, Admiralty, Wan Chai and Causeway Bay pickups are straightforward. The Peak and Repulse Bay need a little more time and are quoted on the same basis.",
     ["Hotel lobby pickup anywhere on the Island","Cross-harbour tunnel included in the price","The Peak and Repulse Bay by arrangement"]],
 ru:["С отелей Гонконг-Айленда в Шэньчжэнь. Сначала машина идёт через бухту, затем граница; старт с острова добавляет около пятнадцати минут к коулунскому — это тот же маршрут.",
     "Сентрал, Адмиралти, Ван Чай и Козуэй-Бэй — без сложностей. Пик и Репалс-Бэй требуют чуть больше времени и считаются по той же базе.",
     ["Подача к лобби любого отеля на острове","Тоннель через бухту включён в цену","Пик и Репалс-Бэй — по договорённости"]],
 zh:["港岛酒店出发到深圳。先过海再过关，比九龙出发多约十五分钟，是同一段路。",
     ["港岛酒店可到大堂接","含过海隧道费","山顶、浅水湾需预约"]]},

"kln-sz":{d:48,
 en:["Kowloon to Shenzhen is the shortest version of the cross-border run: Tsim Sha Tsui, Mong Kok, Hung Hom or West Kowloon station, then straight to the border.",
     "West Kowloon is the high-speed rail terminus, so this route doubles as a rail-to-road connection — arrive on the train, leave in the car, no second ticket and no taxi rank.",
     ["TST, Mong Kok, Hung Hom and West Kowloon covered","Rail-to-road connection from the HSR terminus","Luggage assistance at both ends"]],
 ru:["Коулун — Шэньчжэнь: самый короткий вариант кросс-бордера. Чимсачёй, Монгкок, Хунгом или вокзал Западного Коулуна, затем сразу к границе.",
     "Западный Коулун — терминал высокоскоростной линии, поэтому маршрут работает как связка «поезд — машина»: приехали поездом, уехали автомобилем, без второго билета и без очереди на такси.",
     ["Чимсачёй, Монгкок, Хунгом и Западный Коулун","Связка с вокзалом ВСМ","Помощь с багажом с обеих сторон"]],
 zh:["九龙到深圳是跨境最短的一段：尖沙咀、旺角、红磡或西九龙站上车，直接到口岸。",
     ["尖沙咀、旺角、红磡、西九龙均覆盖","可从高铁西九龙站直接接驳","两端协助搬行李"]]},

"szb-hkg":{d:45,
 en:["The short hop from Shenzhen Bay to Hong Kong Airport, for passengers already on the Shenzhen side who are flying out of HKG. Sixty minutes door to departures.",
     "This is the route to book when a mainland flight into SZX is followed by an international departure from Hong Kong and you would rather not overnight in the city.",
     ["Shenzhen Bay area pickup, 60 minutes to HKG","Timed for check-in rather than just departure","Early morning departures available"]],
 ru:["Короткий отрезок из Шэньчжэньваня в аэропорт Гонконга для тех, кто уже на стороне Шэньчжэня и вылетает из Гонконга. Шестьдесят минут от двери до вылета.",
     "Этот маршрут бронируют, когда после внутреннего рейса в Шэньчжэнь идёт международный из Гонконга, а ночевать в городе не хочется.",
     ["Подача в районе Шэньчжэньваня, 60 минут до HKG","Расчёт под регистрацию, а не только под вылет","Возможны очень ранние выезды"]],
 zh:["深圳湾到香港机场的短驳，适合人已在深圳、从香港起飞。门到出发层约 60 分钟。",
     ["深圳湾片区上门接，60 分钟到机场","按值机时间而非起飞时间排","可安排清晨出发"]]},

"sz-disney":{d:60,
 en:["Shenzhen to Hong Kong Disneyland, door to park gate. Families book it because the alternative — border, train, two changes, shuttle — is a two-hour exercise with children and luggage.",
     "Child seats are free, the car can wait at the gate through the day, and the return can be timed to the fireworks instead of the shuttle timetable.",
     ["Child seats and boosters at no charge","Park gate drop-off and pickup","Return timed after the fireworks if you prefer"]],
 ru:["Шэньчжэнь — Диснейленд Гонконга, от двери до ворот парка. Семьи бронируют потому, что альтернатива — граница, поезд, две пересадки и шаттл — это два часа с детьми и багажом.",
     "Детские кресла бесплатно, машина может ждать у ворот весь день, а обратный выезд можно подстроить под фейерверк, а не под расписание шаттла.",
     ["Детские кресла и бустеры бесплатно","Подача и встреча у ворот парка","Обратно — после фейерверка, если удобнее"]],
 zh:["深圳到香港迪士尼，直接到园区门口。带孩子走口岸、换两次车再挤穿梭巴，是两个小时的折腾。",
     ["儿童座椅与增高垫免费","园区门口上下车","返程可按烟花时间安排"]]},

"hk-gz":{d:140,
 en:["Hong Kong city to Guangzhou city, hotel to hotel. Three hours on the motorway with one border crossing — no airport, no train station, no terminal in between.",
     "The high-speed train is faster on paper, but only if both addresses happen to sit next to West Kowloon and Guangzhou South. For door-to-door with luggage, the car usually wins.",
     ["Hotel-to-hotel, no terminals to navigate","One motorway rest stop included","Pazhou fair complex on the same route"]],
 ru:["Гонконг — Гуанчжоу, от отеля до отеля. Три часа по автобану с одним переходом границы: без аэропорта, вокзала и терминалов.",
     "На бумаге поезд быстрее, но только если оба адреса рядом с Западным Коулуном и Южным вокзалом Гуанчжоу. При поездке «от двери до двери» с багажом машина обычно выигрывает.",
     ["От отеля до отеля, без терминалов","Одна остановка на трассе включена","Комплекс Пачжоу — тем же маршрутом"]],
 zh:["香港市区到广州市区，酒店到酒店。三小时高速，中途只过一次关，不进机场也不进火车站。",
     ["酒店到酒店，不折腾车站","含一次服务区休息","琶洲展馆同路线可送"]]},

"hk-mo":{d:62,
 en:["Hong Kong to Macau in one car over the HZMB bridge, about an hour. The ferry is an hour on the water too, but adds terminals, queues and a taxi at each end.",
     "Drop-off is at the hotel door — Venetian, Galaxy, MGM, Grand Lisboa — and the driver handles the bridge side. Bring the same document you would need for the ferry.",
     ["One-hour bridge crossing, hotel lobby drop-off","No ferry terminal, no Cotai shuttle","Same entry documents as air or ferry"]],
 ru:["Гонконг — Макао на одной машине по мосту ХМЗ, около часа. Паром идёт столько же по воде, но добавляет терминалы, очереди и такси на обоих концах.",
     "Подача к дверям отеля — Venetian, Galaxy, MGM, Grand Lisboa — сторону моста водитель берёт на себя. Документы те же, что и для парома.",
     ["Час по мосту, подача к лобби отеля","Без терминала и без шаттла по Котаю","Те же документы, что для самолёта или парома"]],
 zh:["香港到澳门，走港珠澳大桥约一小时一车直达。坐船在水上也是一小时，但两端要加码头、排队和打车。",
     ["一小时过桥，酒店大堂落客","不进码头、不坐路氹穿梭巴","证件与坐船相同"]]},

"sz-mo":{d:90,
 en:["Shenzhen to Macau without going through Hong Kong, using the Shenzhen–Zhongshan link and the HZMB. Two hours, one vehicle, no city transfer in between.",
     "This is the route that makes a Shenzhen–Macau day trip possible, and it skips the Hong Kong border entirely — which matters when your visa situation is mainland-only.",
     ["Direct via the Shenzhen–Zhongshan link","Two hours, no Hong Kong crossing","Day trip and same-day return both bookable"]],
 ru:["Шэньчжэнь — Макао без заезда в Гонконг: через тоннель Шэньчжэнь–Чжуншань и мост ХМЗ. Два часа, один автомобиль, без пересадок в городе.",
     "Именно этот маршрут делает поездку Шэньчжэнь–Макао реальной за один день и полностью обходит гонконгскую границу — важно, если виза только материковая.",
     ["Прямо через тоннель Шэньчжэнь–Чжуншань","Два часа, без пересечения Гонконга","Возможна поездка на день и возврат в тот же день"]],
 zh:["深圳到澳门不经香港，走深中通道接港珠澳大桥。两小时一车直达，中途不换乘。",
     ["走深中通道，不绕香港","两小时，不过香港关","可当日往返"]]},

"gz-mo":{d:105,
 en:["Guangzhou to Macau, city to city, about two hours fifteen. Most passengers are finishing business in Tianhe and flying out of Macau, or heading to Cotai for the weekend.",
     "The route uses the HZMB. The alternative through Zhuhai Gongbei means walking a border with your luggage, which is why most of our clients stay in the car.",
     ["Tianhe and Yuexiu pickup, Cotai or peninsula drop","Direct bridge crossing with luggage in the car","Macau airport departures on the same run"]],
 ru:["Гуанчжоу — Макао, от города до города, около двух часов пятнадцати минут. Чаще всего это завершение дел в Тяньхэ с вылетом из Макао или поездка в Котай на выходные.",
     "Маршрут идёт по мосту ХМЗ. Альтернатива через Гунбэй означает пеший переход с багажом — поэтому почти все наши клиенты остаются в машине.",
     ["Подача в Тяньхэ и Юэсю, высадка в Котае или на полуострове","Прямой проезд по мосту, багаж в машине","Вылеты из аэропорта Макао тем же маршрутом"]],
 zh:["广州到澳门约两小时十五分。多数是广州办完事从澳门飞，或周末去路氹。",
     ["天河、越秀上门，路氹或半岛落客","走大桥，行李不用搬","可接澳门机场出发"]]},

"szx-hk":{d:70,
 en:["Shenzhen Bao'an arrivals to Hong Kong — the reverse of the airport-to-airport run, and what people book when a domestic connection lands at SZX and the international flight leaves from HKG.",
     "We track the SZX arrival and hold the car if it is late. Allow five hours between flights; the border is the variable, not the drive.",
     ["SZX arrival tracking included","Five-hour buffer between flights","Island, Kowloon and airport drop-off"]],
 ru:["Прилёт в Баоань и далее в Гонконг — обратная версия аэропортового маршрута. Бронируют, когда внутренний рейс садится в Шэньчжэне, а международный уходит из Гонконга.",
     "Мы отслеживаем прилёт в SZX и держим машину при задержке. Закладывайте пять часов между рейсами: непредсказуема граница, а не дорога.",
     ["Отслеживание прилёта в SZX включено","Запас пять часов между рейсами","Высадка на острове, в Коулуне или в аэропорту"]],
 zh:["深圳宝安落地转香港，是机场对机场的反向。国内段到 SZX、国际段从 HKG 走时最常订。",
     ["含 SZX 进港航班跟踪","两班之间留 5 小时","可送港岛、九龙或机场"]]},

"can-hk":{d:160,
 en:["Guangzhou Baiyun to Hong Kong, five hours door to door. Long, but it is the only way to move a domestic mainland flight into a Hong Kong departure in one movement.",
     "If you have the choice, fly into Shenzhen instead — it saves two hours. When Baiyun is the only ticket you can get, this is the reliable version of the trip.",
     ["Five hours plus border, one rest stop","Timed to your HKG check-in","Routing via Shenzhen advised where possible"]],
 ru:["Байюнь — Гонконг, пять часов от двери до двери. Долго, но это единственный способ связать внутренний рейс по материку с вылетом из Гонконга одним движением.",
     "Если есть выбор, летите в Шэньчжэнь — это экономит два часа. Когда есть только Байюнь, этот маршрут — надёжный вариант.",
     ["Пять часов плюс граница, одна остановка","Расчёт под регистрацию в HKG","По возможности советуем вариант через Шэньчжэнь"]],
 zh:["广州白云到香港，门到门五小时。长，但这是把国内航班与香港出发串成一程的唯一办法。",
     ["五小时加口岸，含一次休息","按香港值机时间倒排","能改深圳落地可省两小时"]]}
};

/* 服务卡文案 */
const SVC = {
  dental:{zh:['港人北上 · 看牙','种植、正畸、复诊。固定司机多次往返，口岸流程提前说明。','RMB 800 起'],en:['Dental trips to Shenzhen','Implants, orthodontics, follow-ups. Same chauffeur for repeat visits, border process explained upfront.','from RMB 800'],ru:['Стоматология в Шэньчжэне','Имплантация, ортодонтия, повторные визиты. Один водитель на все поездки, порядок на границе объясняем заранее.','от 800 CNY']},
  medical:{zh:['体检 / 医美专车','空腹早班直送，术后当天返港，长者陪同可安排。','RMB 800 起'],en:['Health checks & aesthetics','Early fasting pickups, same-day return after procedures, elderly assistance on request.','from RMB 800'],ru:['Чекап и эстетическая медицина','Ранний выезд натощак, возврат в тот же день, помощь пожилым по запросу.','от 800 CNY']},
  shopping:{zh:['购物一日包车','山姆、万象城、华强北，重物搬上车，直接送回香港。','HKD 1,620 起 / 4 小时'],en:['Shopping day charter','Sam’s Club, MixC, Huaqiangbei. Bags loaded for you, straight back to Hong Kong.','from HKD 1,620 / 4h'],ru:['Шопинг на день','Sam’s Club, MixC, Хуацянбэй. Погрузим покупки и отвезём обратно в Гонконг.','от 1 620 HKD / 4 ч']},
  family:{zh:['亲子乐园一日','欢乐谷、世界之窗、长隆，儿童安全座椅免费。','HKD 1,620 起 / 4 小时'],en:['Family theme-park day','Happy Valley, Window of the World, Chimelong. Child seats free of charge.','from HKD 1,620 / 4h'],ru:['Парки с детьми','Happy Valley, «Окно в мир», Chimelong. Детские кресла бесплатно.','от 1 620 HKD / 4 ч']},
  spa:{zh:['按摩 SPA 一日','足疗、采耳、SPA，私密接送，做完直接返港。','HKD 1,620 起 / 4 小时'],en:['Spa & massage day','Foot therapy, ear cleaning, spa. Private pickup, direct return to Hong Kong.','from HKD 1,620 / 4h'],ru:['Спа и массаж','Массаж стоп, спа, приватный трансфер и возврат в Гонконг.','от 1 620 HKD / 4 ч']},
  sourcing:{zh:['华强北采购 / 验厂','熟档口，验货拼货，8 小时包车含等候。','HKD 3,520 起 / 8 小时'],en:['Sourcing & factory visits','Huaqiangbei stalls, inspection, consolidation. Eight-hour charter with waiting.','from HKD 3,520 / 8h'],ru:['Закупки и фабрики','Рынок Хуацянбэй, проверка товара, консолидация. Аренда на 8 часов с ожиданием.','от 3 520 HKD / 8 ч']},
  cantonfair:{zh:['广交会 / 展会接送','琶洲展馆，酒店往返多程调度，可开票月结。','单程 HKD 2,210 起'],en:['Canton Fair transfers','Pazhou complex, multi-leg hotel shuttles, invoicing and monthly terms available.','from HKD 2,210 one way'],ru:['Кантонская выставка','Комплекс Пачжоу, челночные рейсы отель–выставка, счета и месячные расчёты.','от 2 210 HKD в одну сторону']},
  hkpark:{zh:['香港迪士尼 / 海洋公园','园区门口接送，烟花结束后接回。','HKD 1,620 起 / 4 小时'],en:['Hong Kong Disneyland & Ocean Park','Door-to-gate, including pickup after the fireworks.','from HKD 1,620 / 4h'],ru:['Диснейленд и Океан-парк','Подача к воротам парка, включая возврат после фейерверка.','от 1 620 HKD / 4 ч']},
  chimelong:{zh:['珠海 / 广州长隆','港珠澳大桥直达，园区门口上车。','RMB 1,600 起'],en:['Zhuhai & Guangzhou Chimelong','Direct via the HZMB bridge, pickup at the park gate.','from RMB 1,600'],ru:['Чимэлонг в Чжухае и Гуанчжоу','Прямо по мосту ХМЗ, подача у входа в парк.','от 1 600 CNY']},
  racecourse:{zh:['沙田马场赛马日','去程定时，散场接回，避开接驳人潮。','RMB 800 起'],en:['Sha Tin race days','Timed outbound, pickup after the last race, away from the shuttle crowds.','from RMB 800'],ru:['Скачки в Ша-Тине','Выезд по времени, подача после последнего заезда, без толпы у шаттлов.','от 800 CNY']},
  gbaDay:{zh:['港深澳一日联程','一车一司机一天跑三城，口岸流程提前排。','HKD 4,900 起 / 12 小时'],en:['Hong Kong–Shenzhen–Macau in a day','One car, one chauffeur, three cities. Border sequence planned in advance.','from HKD 4,900 / 12h'],ru:['Гонконг–Шэньчжэнь–Макао за день','Одна машина и водитель, три города. Порядок границ продуман заранее.','от 4 900 HKD / 12 ч']},
  multiDay:{zh:['大湾区多日深度游','固定司机跟全程，2–3 日跨城，行李不用反复搬。','二日 HKD 7,040 起'],en:['Multi-day Greater Bay tour','Same chauffeur throughout, two to three days across cities, luggage stays in the car.','2 days from HKD 7,040'],ru:['Многодневный тур по заливу','Один водитель на весь маршрут, 2–3 дня, багаж остаётся в машине.','2 дня от 7 040 HKD']}
};

/* =========================================================
   4. 工具
   ========================================================= */
const USD = 6.66, HKD_RATE = 1.1625;
const money = {rmb:n=>'RMB '+n.toLocaleString('en-US'), hkd:n=>'HKD '+(Math.round(n*HKD_RATE/10)*10).toLocaleString('en-US'), usd:n=>'USD '+Math.round(n/USD)};
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let LANG='en';

function t(key){
  if(!key) return '';
  const parts=String(key).split('.');
  let o=T[LANG];
  for(const p of parts){ if(o==null) return key; o=o[p]; }
  return o==null?key:o;
}
function city(k){ return (CITY[k]||{})[LANG] || k; }
function portName(k){ return (PORT[k]||{})[LANG] || k; }
function routeById(id){ return ROUTES.find(r=>r.id===id); }
function hk(n){ return money.hkd(n); }

/* =========================================================
   5. 组件
   ========================================================= */
function routeCard(r){
  const ports = r.ports.map(p=>portName(p)).join(' · ');
  return '<a class="route rise" href="#/'+LANG+'/routes/'+r.id+'">'+
    '<div class="route__top">'+
      '<div class="route__od">'+esc(city(r.from))+'<i>→</i>'+esc(city(r.to))+'</div>'+
      '<div class="route__price"><b>'+money.rmb(r.rmb)+'</b><span>'+t('routes.from')+'</span></div>'+
    '</div>'+
    '<div class="route__meta"><em>'+r.dur+' min</em><em class="dot"></em><em>'+esc(ports)+'</em></div>'+
    '<span class="route__go">'+esc(t('detail.view'))+'</span>'+
  '</a>';
}

function svcCard(key,i){
  const s=SVC[key][LANG];
  return '<article class="svc rise">'+
    '<span class="svc__n">'+String(i+1).padStart(2,'0')+'</span>'+
    '<h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p>'+
    '<div class="svc__p">'+esc(s[2])+'</div>'+
  '</article>';
}

function clearanceTable(){
  const rows=[
    ['SZ_BAY','no','no'],
    ['HUANGGANG','no','no'],
    ['HZMB','mid','mid'],
    ['LIANTANG','no','no']
  ];
  const tagMap={yes:['tag--yes',t('clearance.yes')],no:['tag--no',t('clearance.no')],mid:['tag--mid',t('clearance.mid')]};
  return '<div class="table-scroll"><table class="clear-table"><thead><tr>'+
    '<th>'+t('clearance.th1')+'</th><th>'+t('clearance.th2')+'</th><th>'+t('clearance.th3')+'</th><th>'+t('clearance.th4')+'</th></tr></thead><tbody>'+
    rows.map(([p,a,b])=>{
      const A=tagMap[a],B=tagMap[b];
      return '<tr><td>'+esc(portName(p))+'</td>'+
        '<td><span class="tag '+A[0]+'">'+A[1]+'</span></td>'+
        '<td><span class="tag '+B[0]+'">'+B[1]+'</span></td>'+
        '<td>'+esc(t('clearance.portNotes.'+p))+'</td></tr>';
    }).join('')+
  '</tbody></table></div><p class="table-note">'+t('clearance.notes').map(n=>esc(n)).join('<br>')+'</p>';
}

function faqList(items){
  return '<div class="faq">'+items.map(([q,a])=>
    '<details><summary>'+esc(q)+'</summary><div class="ans">'+esc(a)+'</div></details>'
  ).join('')+'</div>';
}

function faqItems(){
  const F={
    zh:[
      ['价格包含哪些费用？还会加钱吗？','包含司机、燃油、过路桥费、跨境保险与机场停车。夜间 22:00–07:00 按分档加收，超时等候按半小时计，其他不加价。出发前一天给的书面报价就是最终价。'],
      ['过关需要下车吗？','取决于口岸和方向。深圳湾在香港往深圳方向，人和行李都要下车；深圳往香港方向通常人下车、行李随车。皇岗、莲塘两个方向都要下车。出发前一天客服会按你的口岸再确认一次。'],
      ['司机说什么语言？英文司机怎么算？','默认配粤语／普通话司机，可用英语沟通。需要全程英文司机请提前说明，另加 RMB 200–300 / 天，报价单单独列一行。'],
      ['什么时候知道车型和司机？','出发前一天通知具体车型、车牌和司机联系方式。预订时确认的是车型级别，不是某一台车。'],
      ['怎么付款？可以到付吗？','100% 线上预付，支持 PayPal、微信支付、支付宝。不接受车内收款。取消规则：出发前 72 小时以上全退，24–72 小时退 50%，不足 24 小时不退。'],
      ['行李和儿童座椅怎么安排？','7 座车常规放 4 件 28 寸托运箱。儿童安全座椅免费提供，请在预订时注明年龄和体重。']
    ],
    en:[
      ['What is included — will I be charged extra?','Chauffeur, fuel, tolls, cross-border insurance and airport parking. A night surcharge applies 22:00–07:00 in tiers, and extra waiting is billed per half hour. Nothing else is added. The written quote sent the day before is final.'],
      ['Do I have to get out of the car at the border?','It depends on the port and direction. At Shenzhen Bay, Hong Kong to Shenzhen requires passengers and luggage to step out; Shenzhen to Hong Kong usually means passengers step out with luggage staying in the car. Huanggang and Liantang require passengers to step out both ways. We confirm your port the day before.'],
      ['What languages does the chauffeur speak?','Cantonese or Mandarin by default, with working English. A fully English-speaking chauffeur is available on request at RMB 200–300 per day, listed separately on the quote.'],
      ['When do I learn the vehicle and driver?','The day before departure, with plate number and driver contact. What you book is a vehicle class, not a specific car.'],
      ['How do I pay? Can I pay the driver?','100% prepaid online via PayPal, WeChat Pay or Alipay. Fares are not collected in the vehicle. Cancellation: full refund beyond 72 hours, 50% between 24 and 72 hours, none inside 24 hours.'],
      ['Luggage and child seats?','A seven-seater carries four 28-inch checked bags as standard. Child seats are free — tell us the age and weight when booking.']
    ],
    ru:[
      ['Что входит в цену и будут ли доплаты?','Водитель, топливо, платные дороги, страховка и парковка в аэропорту. Ночная надбавка действует с 22:00 до 07:00 по ступеням, сверхнормативное ожидание — за каждые полчаса. Больше ничего не добавляется. Письменная цена, присланная за день до поездки, окончательная.'],
      ['Нужно ли выходить из машины на границе?','Зависит от порта и направления. На Шэньчжэньвань в сторону Шэньчжэня выходят и пассажиры, и багаж; из Шэньчжэня в Гонконг обычно выходят пассажиры, багаж остаётся. Хуанган и Ляньтан — выходят в обе стороны. За день до выезда подтверждаем по вашему порту.'],
      ['На каком языке говорит водитель?','По умолчанию кантонский или мандаринский, английский — рабочий уровень. Полностью англоговорящий водитель — по запросу, 200–300 CNY в день, отдельной строкой в счёте.'],
      ['Когда я узнаю машину и водителя?','За день до выезда: модель, номер и контакт водителя. При бронировании вы выбираете класс автомобиля, а не конкретную машину.'],
      ['Как оплатить? Можно водителю?','100% предоплата онлайн: PayPal, WeChat Pay, Alipay. В машине оплата не принимается. Отмена: полный возврат более чем за 72 часа, 50% в течение 48 часов, без возврата в последние 24 часа.'],
      ['Багаж и детские кресла','Семиместный автомобиль берёт четыре чемодана 28 дюймов. Детские кресла бесплатны — укажите возраст и вес при бронировании.']
    ]
  };
  return F[LANG];
}

/* =========================================================
   6. 视图
   ========================================================= */
function viewHome(){
  const feat = ['hkg-sz-cbd','hkg-cotai','hk-gz','sz-mo','hkg-can','hk-mo'].map(id=>routeById(id));
  const trust = t('trust').map(([n,x])=>'<div class="trust__item"><div class="trust__num">'+esc(n)+'</div><div class="trust__txt">'+esc(x)+'</div></div>').join('');
  return ''+
  '<section class="hero">'+
    '<div class="hero__bg"><img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/F2Bzbbvrzo8mmwxyBM4cAvyinJc" alt="Victoria Harbour skyline, Hong Kong" fetchpriority="high"></div>'+
    '<div class="wrap hero__inner">'+
      '<span class="eyebrow">'+esc(t('hero.eyebrow'))+'</span>'+
      '<h1 class="hero__title">'+esc(t('hero.h1'))+'</h1>'+
      '<p class="hero__sub">'+esc(t('hero.sub'))+'</p>'+
      '<div class="hero__price"><span class="lab">'+esc(t('hero.from'))+' · '+esc(t('hero.label'))+'</span><span class="val">'+money.rmb(800)+'</span><span class="cur">'+money.hkd(800)+' / '+money.usd(800)+'</span></div>'+
      '<div class="hero__cta"><a class="btn" href="#/'+LANG+'/contact">'+esc(t('hero.b1'))+'</a><a class="btn btn--light" href="#/'+LANG+'/routes">'+esc(t('hero.b2'))+'</a></div>'+
      '<p class="hero__note">'+esc(t('hero.note'))+'</p>'+
      '<div class="chips">'+feat.map(r=>'<a class="chip" href="#/'+LANG+'/routes/'+r.id+'"><span>'+esc(city(r.from))+' → '+esc(city(r.to))+'</span><b>'+money.rmb(r.rmb)+'</b></a>').join('')+'</div>'+
    '</div>'+
  '</section>'+
  '<div class="trust">'+trust+'</div>'+

  '<section class="section">'+
    '<div class="wrap">'+
      '<div class="sec-head"><div><span class="kicker">'+esc(t('routes.kicker'))+'</span><h2 class="sec-title">'+esc(t('routes.title'))+'</h2><p class="sec-sub">'+esc(t('routes.sub'))+'</p></div><a class="btn btn--ghost" href="#/'+LANG+'/routes">'+esc(t('routes.viewAll'))+'</a></div>'+
      '<div class="route-grid">'+feat.map(routeCard).join('')+'</div>'+
    '</div>'+
  '</section>'+

  '<section class="section section--dark">'+
    '<div class="wrap">'+
      '<div class="sec-head"><div><span class="kicker">'+esc(t('services.kicker'))+'</span><h2 class="sec-title">'+esc(t('services.title'))+'</h2><p class="sec-sub">'+esc(t('services.sub'))+'</p></div><a class="btn btn--light" href="#/'+LANG+'/services">'+esc(t('nav.services'))+'</a></div>'+
      '<div class="svc-grid">'+SERVICES.slice(0,6).map(svcCard).join('')+'</div>'+
    '</div>'+
  '</section>'+

  '<section class="section">'+
    '<div class="wrap">'+
      '<div class="sec-head"><div><span class="kicker">'+esc(t('clearance.kicker'))+'</span><h2 class="sec-title">'+esc(t('clearance.title'))+'</h2><p class="sec-sub">'+esc(t('clearance.sub'))+'</p></div></div>'+
      '<div class="clear-panel">'+clearanceTable()+'</div>'+
    '</div>'+
  '</section>'+

  '<section class="section section--paper2">'+
    '<div class="wrap">'+
      '<div class="sec-head"><div><span class="kicker">'+esc(t('rules.kicker'))+'</span><h2 class="sec-title">'+esc(t('rules.title'))+'</h2><p class="sec-sub">'+esc(t('rules.sub'))+'</p></div><a class="btn btn--ghost" href="#/'+LANG+'/pricing">'+esc(t('nav.pricing'))+'</a></div>'+
      rulesBlocks(true)+
    '</div>'+
  '</section>'+

  '<section class="section">'+
    '<div class="wrap"><div class="fleet">'+
      '<figure class="fleet__img" style="margin:0"><img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/WCfnb6LsYoMDBoxFKpycrfBPnLm" alt="Toyota Alphard dual-plate executive MPV"><figcaption>'+esc(t('fleet.photo'))+'</figcaption></figure>'+
      '<div><span class="kicker">'+esc(t('fleet.kicker'))+'</span><h2 class="sec-title">'+esc(t('fleet.title'))+'</h2><p class="sec-sub">'+esc(t('fleet.sub'))+'</p>'+fleetRows()+'</div>'+
    '</div></div>'+
  '</section>'+

  '<section class="section section--paper2">'+
    '<div class="wrap">'+
      '<div class="sec-head"><div><span class="kicker">'+esc(t('faq.kicker'))+'</span><h2 class="sec-title">'+esc(t('faq.title'))+'</h2></div></div>'+
      faqList(faqItems())+
    '</div>'+
  '</section>'+

  ctaBand();
}

function rulesBlocks(short){
  const R={
    zh:[
      ['费用包含',['司机、燃油、过路桥费、跨境保险','机场停车与举牌接机','接机免费等候 120 分钟','儿童安全座椅（预订时注明）']],
      ['费用不含',['22:00–07:00 夜间附加：22–24 时 +100；00–05 时 +200；05–07 时 +100','点对点等候超过 15 分钟，按每 30 分钟计','额外停靠点、跨区加点','英文司机（应要求，另加 200–300 / 天）']],
      ['预订与支付',['100% 线上预付：PayPal / 微信支付 / 支付宝（车内不收款）','出发前 72 小时以上取消全退，48 小时内退 50%，24 小时内不退','出发前一天通知车型、车牌与司机','价格为整包价，单项不单独出售']],
      ['车型与装载',['7 座商务车：6 位乘客 + 4 件 28 寸行李','按客人实订座位数派车，不按人数推算','儿童座椅免费，需注明年龄体重','大件行李、轮椅提前说明']]
    ],
    en:[
      ['Included',['Chauffeur, fuel, tolls, cross-border insurance','Airport parking and meet & greet at arrivals — name board or brand board','120 minutes complimentary airport waiting','Child seat on request at no charge']],
      ['Not included',['Night surcharge 22:00–07:00: +100 (22–24), +200 (00–05), +100 (05–07)','Waiting beyond 15 minutes on point-to-point, per half hour','Extra stops or out-of-district detours','English-speaking chauffeur on request, +200–300 per day']],
      ['Booking & payment',['100% prepaid online: PayPal, WeChat Pay, Alipay','Free cancellation beyond 72h, 50% between 24 and 72h, none inside 24h','Vehicle, plate and driver confirmed the day before','Whole-service pricing — individual items are not sold separately']],
      ['Vehicles & capacity',['Seven-seat MPV: 6 passengers + 4 x 28-inch bags','Dispatched by the seat count you book, not by headcount','Free child seats — tell us age and weight','Oversized luggage or wheelchairs by prior arrangement']]
    ],
    ru:[
      ['Включено',['Водитель, топливо, платные дороги, страховка','Парковка и встреча в зале прилёта (табличка с именем или брендом)','120 минут бесплатного ожидания в аэропорту','Детское кресло по запросу бесплатно']],
      ['Не включено',['Ночная надбавка 22:00–07:00: +100 (22–24), +200 (00–05), +100 (05–07)','Ожидание свыше 15 минут на точечном маршруте, за каждые полчаса','Дополнительные остановки и заезды вне района','Англоговорящий водитель по запросу, +200–300 в день']],
      ['Бронирование и оплата',['100% предоплата онлайн: PayPal, WeChat Pay, Alipay','Отмена бесплатно более чем за 72 ч, 50% в течение 48 ч, без возврата в последние 24 ч','Машина, номер и водитель — за день до выезда','Цена за услугу целиком, отдельные позиции не продаются']],
      ['Автомобили и вместимость',['Семиместный минивэн: 6 пассажиров + 4 чемодана 28″','Подача по заказанному числу мест, а не по числу людей','Детские кресла бесплатно — укажите возраст и вес','Крупный багаж и коляски — по предварительной договорённости']]
    ]
  };
  return '<div class="rule-grid">'+R[LANG].map(([h,items])=>
    '<div class="rule rise"><h3>'+esc(h)+'</h3><ul>'+items.map(i=>'<li><span>'+esc(i)+'</span></li>').join('')+'</ul></div>'
  ).join('')+'</div>';
}

function fleetRows(){
  const F={
    zh:[['Executive MPV','丰田埃尔法 / 威尔法','6','4 件 28 寸'],['Business Van','丰田海狮 / 福特全顺','9','6 件'],['Minibus','考斯特','17','12 件'],['Medium Coach','中巴','29','20 件以上'],['Large Coach','大巴','45','按团配置']],
    en:[['Executive MPV','Toyota Alphard / Vellfire','6','4 x 28-inch'],['Business Van','Toyota Hiace / Ford Transit','9','6 bags'],['Minibus','Toyota Coaster','17','12 bags'],['Medium Coach','Mid-size coach','29','20+ bags'],['Large Coach','Full-size coach','45','Configured per group']],
    ru:[['Executive MPV','Toyota Alphard / Vellfire','6','4 × 28″'],['Business Van','Toyota Hiace / Ford Transit','9','6 мест багажа'],['Minibus','Toyota Coaster','17','12 мест'],['Medium Coach','Средний автобус','29','20+ мест'],['Large Coach','Большой автобус','45','По составу группы']]
  };
  return F[LANG].map(([n,m,s,b])=>
    '<div class="fleet__row"><b>'+esc(n)+' <i>'+esc(m)+'</i></b><span>'+s+' '+esc(t('fleet.cap'))+' · '+esc(b)+'</span></div>'
  ).join('')+'<p class="sec-sub" style="margin-top:16px">'+esc(t('fleet.onreq'))+'</p>';
}

function ctaBand(){
  return '<section class="cta-band"><div class="wrap cta-band__in">'+
    '<div><h2>'+esc(t('ctaBand.title'))+'</h2><p>'+esc(t('ctaBand.sub'))+'</p></div>'+
    '<a class="btn btn--light" href="#/'+LANG+'/contact">'+esc(t('cta'))+'</a>'+
  '</div></section>';
}

function viewRoutes(param){
  if(param) return viewRouteDetail(param);
  return viewCatalog();
}

function viewRouteDetail(id){
  const r=routeById(id);
  if(!r) return viewRoutes();
  const tiers = r.tiers || [[r.to,r.rmb]];
  const cp = ROUTECOPY[r.id];
  const rc = cp ? (cp[LANG] || cp.en) : null;
  const rcP2 = rc ? (Array.isArray(rc[1]) ? '' : rc[1]) : '';
  const rcTips = rc ? (Array.isArray(rc[1]) ? rc[1] : (rc[2]||[])) : [];
  const includes = {
    zh:['专属司机与车辆全程服务','燃油、过路桥费与跨境保险','机场停车与出口接机（名字牌或品牌牌）','航班落地后 120 分钟免费等候'],
    en:['Dedicated chauffeur and vehicle throughout','Fuel, tolls and cross-border insurance','Airport parking and meet & greet at arrivals — name board or brand board','120 minutes of free waiting after landing'],
    ru:['Водитель и автомобиль на всё время поездки','Топливо, платные дороги и страховка','Парковка и встреча в зале прилёта (табличка с именем или брендом)','120 минут бесплатного ожидания после посадки']
  }[LANG];
  const excludes = {
    zh:['夜间附加 22:00–07:00：22–24 时 +100，00–05 时 +200，05–07 时 +100','点对点超时等候（15 分钟后计）','额外停靠点与跨区加点','英文司机（另加 200–300 / 天）'],
    en:['Night surcharge 22:00–07:00 (+100 to 24:00, +200 00:00–05:00, +100 from 05:00)','Extra waiting beyond 15 minutes','Additional stops or out-of-district detours','English-speaking chauffeur (+200–300 per day)'],
    ru:['Ночная надбавка 22:00–07:00: +100 до 24:00, +200 00:00–05:00, +100 с 05:00','Ожидание свыше 15 минут','Дополнительные остановки и заезды','Англоговорящий водитель (+200–300 в день)']
  }[LANG];
  const steps = {
    zh:['发来日期、人数、上下车地点，5 分钟内回一口价','确认行程，核对证件与口岸要求','出发前一天通知车型、车牌与司机','司机提前到达，出口举牌，行李协助','口岸查验后直达目的地，不换乘'],
    en:['Send date, passengers and addresses — fixed price within five minutes','Confirm the trip, check documents and port requirements','The day before: vehicle, plate and driver contact','Chauffeur arrives early, name board at arrivals, luggage assistance','Clear the border and continue to the destination in the same car'],
    ru:['Пришлите дату, число пассажиров и адреса — фиксированная цена за пять минут','Подтверждение поездки, проверка документов и требований порта','За день до выезда: машина, номер и контакт водителя','Водитель приезжает заранее, табличка в зале прилёта, помощь с багажом','Граница и далее до места в том же автомобиле']
  }[LANG];
  const faqs = {
    zh:[['这条线路走哪个口岸？',(r.ports||[]).map(portName).join(' 或 ')+'。具体口岸由司机按当日路况和你的目的地选择，出发前一天告知。'],['可以中途停一下吗？','可以在顺路范围内增加停靠点，跨区加点另计费用，请提前说明。'],['多人多行李怎么办？','7 座车坐 6 人加 4 件 28 寸行李。超过请改用 9 座或中巴，我们按实订座位派车。']],
    en:[['Which port does this route use?',(r.ports||[]).map(portName).join(' or ')+'. The chauffeur picks the port based on that day’s traffic and your destination, confirmed the day before.'],['Can we add a stop on the way?','Yes within the same corridor. Out-of-district detours are charged separately — tell us in advance.'],['What if we have more people or luggage?','A seven-seater takes six passengers and four 28-inch bags. Beyond that we switch to a nine-seater or minibus, dispatched by the seat count you book.']],
    ru:[['Какой порт используется на этом маршруте?',(r.ports||[]).map(portName).join(' или ')+'. Водитель выбирает порт по трафику и адресу, подтверждаем за день до выезда.'],['Можно добавить остановку по пути?','Да, в пределах того же направления. Заезд в другой район считается отдельно — сообщите заранее.'],['А если людей или багажа больше?','Семиместный берёт шесть пассажиров и четыре чемодана 28″. Дальше — девятиместный или микроавтобус, по заказанному числу мест.']]
  }[LANG];
  const others = ROUTES.filter(x=>x.g===r.g && x.id!==r.id).slice(0,3);

  return '<section class="detail-hero"><div class="wrap">'+
    '<div class="crumb"><a href="#/'+LANG+'/">CHINA WONDER CARS</a><span>/</span><a href="#/'+LANG+'/routes">'+esc(t('detail.crumbRoutes'))+'</a></div>'+
    '<h1 class="detail-od">'+esc(city(r.from))+'<i>→</i>'+esc(city(r.to))+'</h1>'+
    '<div class="detail-meta">'+
      '<div><span>'+esc(t('detail.duration'))+'</span><b>'+r.dur+' min</b></div>'+
      '<div><span>'+esc(t('detail.dist'))+'</span><b>'+(cp?cp.d+' km':'—')+'</b></div>'+
      '<div><span>'+esc(t('detail.ports'))+'</span><b>'+esc((r.ports||[]).map(portName).join(' · '))+'</b></div>'+
      '<div><span>'+esc(t('detail.price'))+'</span><b>'+money.rmb(r.rmb)+'</b></div>'+
    '</div>'+
  '</div></section>'+

  '<div class="wrap"><div class="detail-body">'+
    '<div class="prose">'+
      '<div class="block"><h3>'+esc(t('detail.zones'))+'</h3>'+
        '<div class="table-scroll"><table class="rate-table"><thead><tr><th>'+esc(t('detail.zone'))+'</th><th>'+esc(t('detail.price'))+'</th><th>HKD</th><th>USD</th></tr></thead><tbody>'+
        tiers.map(([z,p])=>'<tr><td>'+esc(city(z))+'</td><td class="num">'+money.rmb(p)+'</td><td class="num">'+money.hkd(p)+'</td><td class="num">'+money.usd(p)+'</td></tr>').join('')+
        '</tbody></table></div></div>'+
      (rc?'<div class="block"><h3>'+esc(t('detail.about'))+'</h3><p>'+esc(rc[0])+'</p>'+(rcP2?'<p>'+esc(rcP2)+'</p>':'')+'<div class="rule"><ul>'+rcTips.map(x=>'<li><span>'+esc(x)+'</span></li>').join('')+'</ul></div></div>':'')+
      '<div class="block"><h3>'+esc(t('detail.included'))+'</h3><div class="rule"><ul>'+includes.map(i=>'<li><span>'+esc(i)+'</span></li>').join('')+'</ul></div></div>'+
      '<div class="block"><h3>'+esc(t('detail.excluded'))+'</h3><div class="rule"><ul>'+excludes.map(i=>'<li><span>'+esc(i)+'</span></li>').join('')+'</ul></div></div>'+
      '<div class="block"><h3>'+esc(t('detail.flow'))+'</h3><div class="faq">'+steps.map((s,i)=>'<div style="display:flex;gap:14px;padding:12px 0;border-bottom:1px solid var(--line)"><span style="font-family:var(--ff-display);color:var(--brass)">0'+(i+1)+'</span><span style="font-size:13.5px;line-height:1.8">'+esc(s)+'</span></div>').join('')+'</div></div>'+
      '<div class="block"><h3>'+esc(t('detail.faqTitle'))+'</h3>'+faqList(faqs)+'</div>'+
    '</div>'+
    '<aside class="sticky-card">'+
      '<div class="price">'+money.rmb(r.rmb)+'<small>'+esc(t('detail.per'))+'</small></div>'+
      '<div class="fx">'+money.hkd(r.rmb)+' · '+money.usd(r.rmb)+'<br>'+esc(t('detail.fx'))+'</div>'+
      '<a class="btn" href="#/'+LANG+'/contact?route='+r.id+'">'+esc(t('detail.book'))+'</a>'+
      '<p class="fine">'+esc(t('detail.fine'))+'</p>'+
    '</aside>'+
  '</div></div>'+

  '<section class="section section--paper2"><div class="wrap">'+
    '<div class="sec-head"><div><span class="kicker">'+esc(t('detail.other'))+'</span><h2 class="sec-title">'+esc(t('routes.title'))+'</h2></div><a class="btn btn--ghost" href="#/'+LANG+'/routes">'+esc(t('routes.viewAll'))+'</a></div>'+
    '<div class="route-grid">'+others.map(routeCard).join('')+'</div>'+
  '</div></section>'+
  ctaBand();
}

function viewServices(){
  return '<section class="section">'+
    '<div class="wrap">'+
      '<div class="sec-head"><div><span class="kicker">'+esc(t('services.kicker'))+'</span><h2 class="sec-title">'+esc(t('services.title'))+'</h2><p class="sec-sub">'+esc(t('services.sub'))+'</p></div><a class="btn btn--ghost" href="#/'+LANG+'/charter">'+esc(t('nav.charter'))+'</a></div>'+
      '<div class="svc-grid" style="background:var(--line)">'+SERVICES.map((k,i)=>{
        const s=SVC[k][LANG];
        return '<article class="svc rise" style="background:var(--paper)"><span class="svc__n" style="color:var(--brass)">'+String(i+1).padStart(2,'0')+'</span>'+
        '<h3 style="color:var(--ink)">'+esc(s[0])+'</h3><p style="color:var(--muted)">'+esc(s[1])+'</p><div class="svc__p" style="border-color:var(--line);color:var(--brass)">'+esc(s[2])+'</div></article>';
      }).join('')+'</div>'+
    '</div>'+
  '</section>'+
  '<section class="section section--paper2"><div class="wrap"><div class="sec-head"><div><span class="kicker">'+esc(t('rules.kicker'))+'</span><h2 class="sec-title">'+esc(t('rules.title'))+'</h2></div></div>'+rulesBlocks()+'</div></section>'+
  ctaBand();
}

function viewPricing(){
  return '<section class="section">'+
    '<div class="wrap">'+
      '<div class="sec-head"><div><span class="kicker">'+esc(t('rules.kicker'))+'</span><h2 class="sec-title">'+esc(t('rules.title'))+'</h2><p class="sec-sub">'+esc(t('rules.sub'))+'</p></div></div>'+
      rulesBlocks()+
    '</div>'+
  '</section>'+
  '<section class="section section--dark"><div class="wrap">'+
    '<div class="sec-head"><div><span class="kicker">'+esc(t('clearance.kicker').replace(/^\d+\s*—/,'05 —'))+'</span><h2 class="sec-title">'+esc(t('clearance.title'))+'</h2><p class="sec-sub">'+esc(t('clearance.sub'))+'</p></div></div>'+
    clearanceTable()+
  '</div></section>'+
  '<section class="section"><div class="wrap">'+
    '<div class="sec-head"><div><span class="kicker">'+esc(t('faq.kicker'))+'</span><h2 class="sec-title">'+esc(t('faq.title'))+'</h2></div></div>'+
    faqList(faqItems())+
  '</div></section>'+
  ctaBand();
}

function viewFleet(){
  return '<section class="section">'+
    '<div class="wrap">'+
      '<div class="sec-head"><div><span class="kicker">'+esc(t('fleet.kicker'))+'</span><h2 class="sec-title">'+esc(t('fleet.title'))+'</h2><p class="sec-sub">'+esc(t('fleet.sub'))+'</p></div></div>'+
      '<div class="fleet" style="margin-bottom:clamp(40px,5vw,64px)">'+
        '<figure class="fleet__img" style="margin:0"><img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/WCfnb6LsYoMDBoxFKpycrfBPnLm" alt="Dual-plate Toyota Alphard"><figcaption>'+esc(t('fleet.photo'))+'</figcaption></figure>'+
        '<div>'+fleetRows()+'</div>'+
      '</div>'+
      '<div class="rule-grid">'+
        '<div class="rule"><h3>'+esc(LANG==='zh'?'车辆与服务标准':LANG==='ru'?'Стандарты автомобилей и сервиса':'Vehicle and service standards')+'</h3><ul>'+
        (LANG==='zh'?['两地牌资质车辆，牌证随车','车内禁烟，每趟清洁消毒','矿泉水、纸巾、USB 充电','司机粤语／普通话，英语可沟通']:
         LANG==='ru'?['Автомобили с двойными номерами, документы в машине','Не курить, уборка после каждой поездки','Вода, салфетки, USB-зарядка','Водитель: кантонский / мандаринский, английский рабочий']:
         ['Dual-plate vehicles with permits carried on board','Non-smoking, cleaned after every trip','Bottled water, tissues, USB charging','Cantonese / Mandarin, working English']).map(i=>'<li><span>'+esc(i)+'</span></li>').join('')+
        '</ul></div>'+
        '<div class="rule"><h3>'+esc(LANG==='zh'?'装载与特殊需求':LANG==='ru'?'Багаж и особые запросы':'Load and special requests')+'</h3><ul>'+
        (LANG==='zh'?['7 座：6 人 + 4 件 28 寸','9 座：8 人 + 6 件','儿童座椅、增高垫免费','轮椅、大件行李、乐器提前说明']:
         LANG==='ru'?['7 мест: 6 пассажиров + 4 чемодана 28″','9 мест: 8 пассажиров + 6 мест багажа','Детские кресла и бустеры бесплатно','Коляски, крупный багаж, инструменты — заранее']:
         ['Seven seats: 6 passengers + 4 x 28-inch','Nine seats: 8 passengers + 6 bags','Child seats and boosters free','Wheelchairs, oversized luggage, instruments in advance']).map(i=>'<li><span>'+esc(i)+'</span></li>').join('')+
        '</ul></div>'+
      '</div>'+
    '</div>'+
  '</section>'+ctaBand();
}

/* =========================================================
   6. 合规四页：资质 / 条款 / 退款 / 隐私
   ========================================================= */
const LEGAL_LINKS = {
  zh:[['licences','资质与合规'],['terms','服务条款'],['refunds','取消与退款'],['privacy','隐私政策']],
  en:[['licences','Licences & compliance'],['terms','Terms of service'],['refunds','Cancellation & refunds'],['privacy','Privacy policy']],
  ru:[['licences','Лицензии и соответствие'],['terms','Условия обслуживания'],['refunds','Отмена и возврат'],['privacy','Политика конфиденциальности']]
};

const LEGAL = {
  licences:{
    zh:{kicker:'合规',title:'谁在开车，谁在负责',sub:'本站售出的跨境行程，由持两地牌照的跨境客运车辆承运。下单主体、承运主体与保险责任，逐项写在确认单上。',secs:[
      ['车辆与牌照',['跨境车辆需同时具备香港车牌与广东跨境指标：粤 Z 为香港籍车辆，FV / FU 为内地籍车辆。指标与车辆一一对应，不能用无指标车辆顶替。','确认单上写明车牌、指标类型与保险有效期。临时更换车辆需提前告知并重新确认。']],
      ['座位与营运许可',['香港的出租汽车许可证按车辆发牌，8 座及以下的出租车类许可与 10–17 座客运巴士许可不是同一类证件，收费与等候规则也不同。','所以 7 座埃尔法与 17 座小巴不能互相顶替；改车型即改价，需重新确认。']],
      ['司机',['跨境司机须同时持香港与内地有效驾驶执照并完成跨境客运备案。默认配中文司机（普通话 / 粤语）。','英文司机按需安排，另行收费，在报价中单列。']],
      ['保险',['车辆投保跨境商业客运保险，覆盖香港与内地路段。保单副本可在签约或企业月结开通前提供。']],
      ['可提供的文件',['营业执照、道路运输经营许可证、车辆登记与跨境指标、保险凭证，企业客户签约前可索取。','许可证编号按车辆与口岸分别列示，不在网站公布完整号码。']],
      ['我们不承诺的事',['不承诺"口岸免下车"。深圳湾、皇岗、莲塘等口岸是否下车、行李是否随车，由当日通关安排决定，任何服务商都无法保证。','不承诺"一定赶上航班"。口岸排队、台风、临时管制造成的延误不在可控范围内；我们做的是留足缓冲与实时改道。']]
    ]},
    en:{kicker:'Compliance',title:'Who drives, and who is accountable',sub:'Every cross-border trip sold here is carried by a vehicle holding both a Hong Kong plate and a Guangdong cross-border quota. Booking party, carrier and insurance are each named on the confirmation.',secs:[
      ['Vehicles and plates',['A cross-border vehicle needs a Hong Kong plate plus a Guangdong cross-border quota: Yue Z for Hong Kong-owned cars, FV / FU for mainland-owned cars. The quota belongs to that specific vehicle and cannot be swapped for an unquoted car.','Plate, quota type and insurance validity appear on the confirmation. A change of vehicle is notified and re-confirmed in advance.']],
      ['Seating and operating permits',['Hong Kong hire car permits are issued per vehicle. The permit for a car of eight seats or fewer is a different document from the passenger bus permit used by 10–17 seat minibuses, and the rates and waiting terms differ.','That is why a seven-seat Alphard and a 17-seat minibus are not interchangeable. Changing the vehicle class changes the price.']],
      ['Drivers',['Cross-border drivers hold valid Hong Kong and mainland licences and are registered for cross-border passenger service. A Chinese-speaking driver (Mandarin / Cantonese) is standard.','English-speaking drivers are arranged on request, charged separately and shown as a line item in the quote.']],
      ['Insurance',['Vehicles carry cross-border commercial passenger insurance covering both the Hong Kong and mainland legs. A copy of the policy is available before contract or before corporate credit terms are opened.']],
      ['Documents available',['Business licence, road transport operating licence, vehicle registration and cross-border quota, insurance certificate — available on request before a corporate contract.','Permit numbers are listed per vehicle and per port in the contract; full numbers are not published on this site.']],
      ['What we do not promise',['We do not promise "stay in the car at the port". Whether passengers alight at Shenzhen Bay, Huanggang or Liantang, and whether luggage stays aboard, is decided by the border arrangement on the day. No operator can guarantee it.','We do not promise you will always make a flight. Port queues, typhoons and temporary controls are outside anyone\u2019s control; what we do is build in buffer and reroute in real time.']]
    ]},
    ru:{kicker:'Соответствие',title:'Кто за рулём и кто отвечает',sub:'Каждая трансграничная поездка выполняется автомобилем с гонконгским номером и квотой Гуандуна. Сторона заказа, перевозчик и страховка указаны в подтверждении.',secs:[
      ['Автомобили и номера',['Для трансграничной перевозки нужны гонконгский номер и квота Гуандуна: Yue Z для автомобилей, зарегистрированных в Гонконге, FV / FU — на материке. Квота привязана к конкретному автомобилю и не может быть заменена на машину без квоты.','Номер, тип квоты и срок страховки указываются в подтверждении. Замена автомобиля согласуется заранее.']],
      ['Места и разрешения',['Разрешения на прокат с водителем в Гонконге выдаются на автомобиль. Разрешение для машин до восьми мест — иной документ, чем разрешение для микроавтобусов на 10–17 мест; тарифы и условия ожидания различаются.','Поэтому семиместный Alphard и 17-местный микроавтобус не взаимозаменяемы: смена класса машины меняет цену.']],
      ['Водители',['Водители имеют действующие права Гонконга и материкового Китая и допуск к трансграничным пассажирским перевозкам. Стандартно — водитель со знанием китайского (путунхуа / кантонский).','Англоговорящий водитель — по запросу, за отдельную плату, отдельной строкой в предложении.']],
      ['Страхование',['Автомобили застрахованы по коммерческому пассажирскому полису, действующему и в Гонконге, и на материке. Копия полиса предоставляется до договора или до открытия корпоративного кредита.']],
      ['Доступные документы',['Лицензия на деятельность, лицензия на автомобильные перевозки, регистрация автомобиля и квота, страховой сертификат — по запросу до подписания корпоративного договора.','Номера разрешений указываются по каждому автомобилю и пункту пропуска в договоре; полностью на сайте не публикуются.']],
      ['Чего мы не обещаем',['Мы не обещаем «не выходить из машины на границе». Выходят ли пассажиры в Шэньчжэньвань, Хуангане или Ляньтане и остаётся ли багаж в салоне — решает пограничная служба в этот день. Ни один оператор не может это гарантировать.','Мы не обещаем, что вы точно успеете на рейс. Очереди, тайфуны и временные ограничения от нас не зависят; наша работа — заложить запас и оперативно менять маршрут.']]
    ]}
  },
  terms:{
    zh:{kicker:'条款',title:'服务条款',sub:'适用于本站所有报价、订单与派车。下单即视为接受本页条款。',secs:[
      ['报价与确认',['网站价格为参考起价，书面报价确认后生效。报价为整包价：含车辆、司机、燃油、路桥、跨境保险，单项不单独出售。','口岸费、夜间加价、超时与超里程按确认单列示的项目另计。']],
      ['支付',['100% 线上预付，支持 PayPal、微信支付、支付宝。行程费用不在车内收取。','企业月结需另行签订协议并完成资质审核。']],
      ['车辆与司机指派',['具体车型、车牌与司机联系方式在出发前一天通知。预付只锁定订单，不代表当日车辆即刻确定。']],
      ['等候与夜间',['机场接机免费等候 120 分钟，自航班实际落地起算。每个口岸含 60 分钟通关等候。','超时按 30 分钟计费。夜间加价：22:00–24:00 加 RMB 100；00:00–05:00 加 RMB 200；05:00–07:00 加 RMB 100。']],
      ['乘客责任',['持有效证件与签证，按座位系安全带，不携带违禁品与超量烟酒。儿童座椅需提前说明。','因证件或签证问题无法通关，行程视为已履行，费用不退。']],
      ['不可抗力与延误',['台风八号及以上、口岸临时关闭、突发管制导致无法成行，可免费改期或退未使用部分。']],
      ['责任范围',['我们的赔偿责任以该订单金额为上限。对因口岸排队、交通管制造成的误机、误事等间接损失不承担赔偿。']],
      ['争议处理',['先书面协商，7 个工作日内答复；协商不成，按行程履行地法律处理。']]
    ]},
    en:{kicker:'Terms',title:'Terms of service',sub:'These terms apply to every quote, booking and dispatch on this site. Placing an order means accepting them.',secs:[
      ['Quotation and confirmation',['Prices on the site are reference starting rates. A booking exists once a written quote is confirmed. Quotes are whole-service: vehicle, chauffeur, fuel, tolls and cross-border insurance included. Individual items are not sold separately.','Port fees, night surcharge, overtime and excess mileage are charged as itemised on the confirmation.']],
      ['Payment',['100% prepaid online via PayPal, WeChat Pay or Alipay. Fares are not collected in the vehicle.','Corporate credit terms require a separate agreement and a completed compliance check.']],
      ['Vehicle and driver assignment',['The exact vehicle, plate and chauffeur contact are confirmed the day before departure. Prepayment locks the booking; it does not fix the vehicle on the day of payment.']],
      ['Waiting and night hours',['Airport pickups include 120 minutes free waiting from actual touchdown. Each port crossing includes 60 minutes of clearance waiting.','Overtime is billed per 30 minutes. Night surcharge: RMB 100 from 22:00–24:00, RMB 200 from 00:00–05:00, RMB 100 from 05:00–07:00.']],
      ['Passenger responsibilities',['Carry valid documents and visas, wear seat belts, and do not carry prohibited goods or excess tobacco and alcohol. Child seats must be requested in advance.','If clearance fails because of a passenger\u2019s documents or visa, the trip is treated as performed and is not refundable.']],
      ['Force majeure and delay',['Typhoon signal 8 or above, temporary port closure or sudden controls that prevent travel allow a free date change or a refund of the unused portion.']],
      ['Limitation of liability',['Our liability is capped at the value of that order. We are not liable for indirect losses such as missed flights or missed appointments caused by port queues or traffic controls.']],
      ['Disputes',['Written discussion first, answered within seven working days. If unresolved, the law of the place of performance applies.']]
    ]},
    ru:{kicker:'Условия',title:'Условия обслуживания',sub:'Действуют для всех предложений, заказов и подач автомобиля на этом сайте. Оформление заказа означает согласие с условиями.',secs:[
      ['Предложение и подтверждение',['Цены на сайте — ориентировочные стартовые. Заказ действует после письменного подтверждения. Цена комплексная: автомобиль, водитель, топливо, дорожные сборы, трансграничная страховка. Отдельные позиции не продаются.','Портовые сборы, ночная надбавка, сверхурочные и перепробег считаются по позициям подтверждения.']],
      ['Оплата',['100% предоплата онлайн: PayPal, WeChat Pay или Alipay. В автомобиле оплата не принимается.','Корпоративный кредит — по отдельному договору после проверки документов.']],
      ['Автомобиль и водитель',['Точная модель, номер и контакт водителя сообщаются за день до выезда. Предоплата фиксирует заказ, но не конкретный автомобиль в день оплаты.']],
      ['Ожидание и ночные часы',['Встреча в аэропорту: 120 минут бесплатного ожидания с момента фактической посадки. Каждый пункт пропуска — 60 минут на прохождение границы.','Сверхурочные — за каждые 30 минут. Ночная надбавка: 100 RMB с 22:00 до 24:00, 200 RMB с 00:00 до 05:00, 100 RMB с 05:00 до 07:00.']],
      ['Обязанности пассажира',['Действующие документы и виза, ремни безопасности, отсутствие запрещённых товаров и излишков табака и алкоголя. Детское кресло — по запросу заранее.','Если граница не пройдена из-за документов или визы пассажира, поездка считается выполненной и не возвращается.']],
      ['Форс-мажор и задержки',['Тайфун 8-й категории и выше, временное закрытие пункта пропуска или внезапные ограничения дают право на бесплатный перенос даты или возврат неиспользованной части.']],
      ['Предел ответственности',['Ответственность ограничена суммой заказа. Косвенные потери — пропущенный рейс или встреча из-за очередей и ограничений — не возмещаются.']],
      ['Споры',['Сначала письменные переговоры, ответ в течение семи рабочих дней. При неурегулировании применяется право места исполнения.']]
    ]}
  },
  refunds:{
    zh:{kicker:'退款',title:'取消与退款',sub:'三档规则，按出发时间计算，不含法定不可抗力情形。',secs:[
      ['取消档位',['出发前 72 小时以上取消，全额退款。出发前 24–72 小时取消，退 50%。出发前不足 24 小时取消，不退款。','按行程首个上车时间计算，不以付款时间计算。']],
      ['改期',['出发前 24 小时以上可免费改期一次；再次改期或 24 小时内改期，按取消后重订处理。']],
      ['我方原因',['车辆故障、无可用车辆或司机原因导致无法履约，全额退款或免费升级车型，由乘客选择。']],
      ['口岸与天气',['口岸临时关闭、台风八号及以上等不可抗力，未使用部分全额退；已实际发生的成本（如已过境、已产生的口岸费）按实扣除。']],
      ['退款路径与时效',['原路退回。PayPal 3–5 个工作日，微信支付与支付宝 1–3 个工作日到账，跨境卡组织可能延至 7 个工作日。']],
      ['缺席',['超过免费等候时间且无法联系到乘客，视为取消，不退款。司机将按派车单记录等候与联络过程。']]
    ]},
    en:{kicker:'Refunds',title:'Cancellation & refunds',sub:'Three tiers, counted from departure time, excluding legally defined force majeure.',secs:[
      ['Cancellation tiers',['More than 72 hours before departure: full refund. 24–72 hours: 50%. Less than 24 hours: no refund.','Counted from the first pickup time on the itinerary, not from the time of payment.']],
      ['Date changes',['One free date change up to 24 hours before departure. A second change, or any change inside 24 hours, is handled as a cancellation and rebooking.']],
      ['Cancellation by us',['If a vehicle breakdown, unavailability or driver issue prevents the trip, you choose between a full refund and a free upgrade.']],
      ['Ports and weather',['Force majeure such as a temporary port closure or typhoon signal 8 allows a full refund of the unused portion, less costs already incurred (for example a completed crossing or port fees already paid).']],
      ['Refund route and timing',['Returned to the original payment method. PayPal 3–5 working days, WeChat Pay and Alipay 1–3 working days; cross-border card schemes may take up to 7 working days.']],
      ['No-show',['If the free waiting period ends and the passenger cannot be reached, the trip is treated as cancelled without refund. The chauffeur logs the waiting and contact attempts on the dispatch sheet.']]
    ]},
    ru:{kicker:'Возврат',title:'Отмена и возврат',sub:'Три уровня, отсчёт от времени выезда, кроме форс-мажора по закону.',secs:[
      ['Уровни отмены',['Более 72 часов до выезда — полный возврат. 24–72 часа — 50%. Менее 24 часов — возврат не производится.','Отсчёт от первого времени посадки в маршруте, а не от времени оплаты.']],
      ['Перенос даты',['Один бесплатный перенос не позднее чем за 24 часа. Повторный перенос или перенос менее чем за 24 часа — как отмена с новым заказом.']],
      ['Отмена с нашей стороны',['Поломка автомобиля, отсутствие машины или водителя — на выбор пассажира полный возврат или бесплатное повышение класса.']],
      ['Пункты пропуска и погода',['Форс-мажор — временное закрытие пункта пропуска, тайфун 8-й категории и выше: возврат неиспользованной части за вычетом фактически понесённых расходов (например, уже совершённое пересечение границы или уплаченные портовые сборы).']],
      ['Способ и сроки возврата',['Тем же способом оплаты. PayPal 3–5 рабочих дней, WeChat Pay и Alipay 1–3 рабочих дня; банковские карты — до 7 рабочих дней.']],
      ['Неявка',['Если бесплатное ожидание истекло и пассажир недоступен, поездка считается отменённой без возврата. Водитель фиксирует ожидание и попытки связи в путевом листе.']]
    ]}
  },
  privacy:{
    zh:{kicker:'隐私',title:'隐私政策',sub:'只收集完成接送所必需的信息，不买数据、不卖数据。',secs:[
      ['我们收集什么',['姓名、联系方式、上下车地点、航班或车次号、乘车人数、行李件数。不收集护照与身份证号码，通关时由乘客本人出示证件。']],
      ['用途',['用于报价、派车、司机联络、开票，以及口岸要求的必要申报。不用于广告投放，不做用户画像。']],
      ['共享范围',['仅向承运车辆与当班司机提供完成行程所需的最小信息。除法律要求外，不向第三方提供。']],
      ['保存期限',['订单与派车记录保存 24 个月，用于税务与纠纷处理，到期删除。']],
      ['Cookie 与本地存储',['只使用 localStorage 记住语言偏好，不使用跨站追踪或广告 Cookie。']],
      ['你的权利',['可要求查询、更正或删除个人信息，发邮件至 gba@chinawondercars.com，7 个工作日内处理。']]
    ]},
    en:{kicker:'Privacy',title:'Privacy policy',sub:'We collect only what a transfer needs. We do not buy or sell data.',secs:[
      ['What we collect',['Name, contact, pickup and drop-off points, flight or train number, number of passengers, luggage count. We do not collect passport or ID numbers; passengers present those documents at the border themselves.']],
      ['How it is used',['For quoting, dispatch, chauffeur contact, invoicing and any declaration a port requires. Not for advertising, not for profiling.']],
      ['Who sees it',['Only the carrying vehicle and the assigned chauffeur receive the minimum needed to complete the trip. Nothing is passed to third parties except where legally required.']],
      ['Retention',['Booking and dispatch records are kept for 24 months for tax and dispute purposes, then deleted.']],
      ['Cookies and local storage',['Only localStorage to remember your language choice. No cross-site tracking, no advertising cookies.']],
      ['Your rights',['You may request access, correction or deletion by writing to gba@chinawondercars.com. We answer within seven working days.']]
    ]},
    ru:{kicker:'Конфиденциальность',title:'Политика конфиденциальности',sub:'Собираем только то, что нужно для поездки. Данные не покупаем и не продаём.',secs:[
      ['Что мы собираем',['Имя, контакт, адреса посадки и высадки, номер рейса или поезда, число пассажиров, количество багажа. Номера паспортов и удостоверений не собираем — документы пассажир предъявляет на границе сам.']],
      ['Для чего',['Для расчёта цены, подачи автомобиля, связи с водителем, счетов и деклараций, требуемых пунктом пропуска. Не для рекламы и не для профилирования.']],
      ['Кто видит',['Только перевозящий автомобиль и назначенный водитель получают минимум, необходимый для поездки. Третьим лицам данные не передаются, кроме случаев, предусмотренных законом.']],
      ['Срок хранения',['Записи заказов и путевые листы хранятся 24 месяца для налоговых и спорных вопросов, затем удаляются.']],
      ['Cookie и локальное хранилище',['Только localStorage для запоминания языка. Без сквозного трекинга и рекламных cookie.']],
      ['Ваши права',['Запрос на доступ, исправление или удаление — на gba@chinawondercars.com. Ответ в течение семи рабочих дней.']]
    ]}
  }
};

function viewLegal(slug){
  const D=(LEGAL[slug]||LEGAL.terms)[LANG];
  const others=LEGAL_LINKS[LANG].filter(([s])=>s!==slug);
  const secs=D.secs.map(([h,ps],i)=>
    '<div class="block"><h3><span style="color:var(--brass);font-size:11.5px;letter-spacing:.16em;margin-right:12px;font-family:var(--ff-body)">0'+(i+1)+'</span>'+esc(h)+'</h3>'+
    ps.map(p=>'<p style="margin:0 0 12px;font-size:14px;line-height:1.95;color:var(--muted);font-weight:300;max-width:82ch">'+esc(p)+'</p>').join('')+'</div>').join('');
  return '<section class="section"><div class="wrap">'+
    '<div class="sec-head"><div><span class="kicker">'+esc(D.kicker)+'</span><h2 class="sec-title">'+esc(D.title)+'</h2><p class="sec-sub">'+esc(D.sub)+'</p></div><a class="btn btn--ghost" href="#/'+LANG+'/contact">'+esc(t('cta'))+'</a></div>'+
    '<div class="detail-body" style="padding:0">'+
      '<div class="prose">'+secs+'<p style="font-size:11.5px;color:var(--muted);opacity:.8;margin-top:8px">'+esc(t('legal.updated'))+'</p></div>'+
      '<aside><div class="sticky-card" style="padding:22px"><h4 style="font-family:var(--ff-body);font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--brass);margin:0 0 14px">'+esc(t('legal.more'))+'</h4>'+
        '<ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px;font-size:13.5px">'+
        others.map(([s,lab])=>'<li><a href="#/'+LANG+'/'+s+'">'+esc(lab)+' →</a></li>').join('')+
        '</ul></div></aside>'+
    '</div>'+
  '</div></section>';
}

/* =========================================================
   8. 线路总表（Klook / Viator 式列表 + 预订与支付）
   ========================================================= */
const IMG={
  vic:'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/F2Bzbbvrzo8mmwxyBM4cAvyinJc',
  hkg:'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/PAHLbDpVMo4c5FxrNuLcVWZFncd',
  hzmb:'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/VKPLb1aqvo94CFxCoPscX4bInKf',
  sz:'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/KZGbb9KmlogVfdxfBJucUPxvnIl',
  mo:'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/DtnDbEuMdofCuZxOAy9cbSpjn5f',
  gz:'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/VRKSb4rhtoiQxWxw2hncq2mRn0e',
  van:'https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/WCfnb6LsYoMDBoxFKpycrfBPnLm'
};
function catImg(r){
  const to=r.to||'', from=r.from||'';
  const P=r.ports||[];
  if(P.indexOf('HZMB')>-1 && (to.indexOf('MO')===0||to.indexOf('ZH')===0)) return IMG.hzmb;
  if(to.indexOf('SZ')===0||to==='SZX'){
    // 同一目的地城市用两张实景交替，避免整排重复
    return P.indexOf('SZ_BAY')>-1 ? (to==='SZ_CBD'?IMG.hzmb:IMG.sz) : IMG.sz;
  }
  if(to.indexOf('MO')===0||to==='COTAI') return IMG.mo;
  if(/^(GZ|FS|SD|DG|ZS|JM|HZ)/.test(to)||to==='CAN') return IMG.gz;
  if(to.indexOf('HK')===0||to==='HKD'||to==='OP') return IMG.vic;
  if(from==='HKG'||from==='SZX'||from==='CAN') return IMG.hkg;
  return IMG.vic;
}

function catItems(){
  const items=ROUTES.map(r=>({
    kind:'route', id:r.id, g:r.g, rmb:r.rmb, dur:r.dur,
    title:city(r.from)+' → '+city(r.to),
    meta:r.dur+' '+t('cat.min')+' · '+r.ports.map(p=>portName(p)).join(' / '),
    img:catImg(r),
    key:[city(r.from),city(r.to),r.id].join(' ')+' '+r.ports.map(p=>portName(p)).join(' ')
  }));
  const rows=t('charter').rows;
  CHARTER.forEach((c,i)=>items.push({
    kind:'charter', id:c.id, g:'charter', rmb:c.rmb, dur:c.h*60,
    title:rows[i][0], meta:rows[i][1]+' · '+rows[i][2],
    img:IMG.van,
    key:rows[i][0]+' '+rows[i][1]+' '+rows[i][2]+' charter'
  }));
  return items;
}

function catCard(it){
  const seats = it.kind==='charter' ? t('cat.tier') : t('cat.point');
  return '<article class="cat rise" data-id="'+it.id+'" data-kind="'+it.kind+'">'+
    '<a class="cat__img" href="#/'+LANG+(it.kind==='charter'?'/charter':'/routes/'+it.id)+'">'+
      '<img src="'+it.img+'" alt="'+esc(it.title)+'"><span class="cat__tag">'+esc(seats)+'</span></a>'+
    '<div class="cat__body">'+
      '<a class="cat__t" href="#/'+LANG+(it.kind==='charter'?'/charter':'/routes/'+it.id)+'">'+esc(it.title)+'</a>'+
      '<div class="cat__m">'+esc(it.meta)+'</div>'+
      '<div class="cat__badges"><span class="cat__b">'+esc(t('cat.b1'))+'</span><span class="cat__b">'+esc(t('cat.b2'))+'</span></div>'+
      '<div class="cat__foot"><div class="cat__p"><b>'+money.rmb(it.rmb)+'</b><span>'+esc(t('cat.from'))+' · '+money.hkd(it.rmb)+'</span></div>'+
        '<div class="cat__btns"><button class="btn btn--sm" data-book="'+it.id+'" data-kind="'+it.kind+'">'+esc(t('cat.book'))+'</button></div></div>'+
    '</div>'+
  '</article>';
}

function viewCatalog(){
  const C=t('cat');
  const chips=[['all',C.all],['hkg',t('routes.hkg')],['sz',t('routes.sz')],['mo',t('routes.mo')],['gd',t('routes.gd')],['charter',C.charterT]];
  return '<section class="section">'+
    '<div class="wrap">'+
      '<div class="sec-head"><div><span class="kicker">'+esc(t('routes.kicker'))+'</span><h2 class="sec-title">'+esc(C.title)+'</h2><p class="sec-sub">'+esc(C.sub)+'</p></div>'+
        '<a class="btn btn--ghost" href="#/'+LANG+'/pricing">'+esc(t('nav.pricing'))+'</a></div>'+
      '<div class="cat-bar">'+
        '<div class="cat-search"><input id="catQ" type="search" placeholder="'+esc(C.search)+'" autocomplete="off" aria-label="'+esc(C.search)+'"></div>'+
        '<select id="catSort" aria-label="'+esc(C.sort)+'">'+
          '<option value="rec">'+esc(C.sortRec)+'</option>'+
          '<option value="low">'+esc(C.sortLow)+'</option>'+
          '<option value="high">'+esc(C.sortHigh)+'</option>'+
          '<option value="dur">'+esc(C.sortDur)+'</option>'+
        '</select>'+
      '</div>'+
      '<div class="filters" id="catChips">'+chips.map(([k,lab],i)=>'<button class="filter'+(i===0?' is-on':'')+'" data-g="'+k+'">'+esc(lab)+'</button>').join('')+'</div>'+
      '<div class="cat-meta"><span id="catCount"></span><span>'+esc(C.note)+'</span></div>'+
      '<div class="cat-grid" id="catGrid"></div>'+
      '<p class="table-note" style="color:var(--muted);margin-top:18px">'+esc(T[LANG].hero.note)+'</p>'+
    '</div>'+
  '</section>'+ctaBand();
}

const CAT={g:'all',q:'',sort:'rec'};
function catRender(){
  const items=catItems();
  const q=CAT.q.trim().toLowerCase();
  let list=items.filter(it=>(CAT.g==='all'||it.g===CAT.g) && (!q || it.key.toLowerCase().indexOf(q)>-1));
  if(CAT.sort==='low') list=list.slice().sort((a,b)=>a.rmb-b.rmb);
  if(CAT.sort==='high') list=list.slice().sort((a,b)=>b.rmb-a.rmb);
  if(CAT.sort==='dur') list=list.slice().sort((a,b)=>a.dur-b.dur);
  const grid=document.getElementById('catGrid');
  if(!grid) return;
  grid.innerHTML = list.length ? list.map(catCard).join('') : '<div class="cat-empty">'+esc(t('cat.empty'))+'</div>';
  const c=document.getElementById('catCount');
  if(c) c.textContent=list.length+' '+t('cat.count');
  Reveal.init();
}

function bindCatalog(){
  const q=document.getElementById('catQ'), s=document.getElementById('catSort');
  const chips=document.querySelectorAll('#catChips .filter');
  if(q) q.addEventListener('input',()=>{CAT.q=q.value;catRender();});
  if(s) s.addEventListener('change',()=>{CAT.sort=s.value;catRender();});
  chips.forEach(b=>b.addEventListener('click',()=>{
    chips.forEach(x=>x.classList.remove('is-on'));
    b.classList.add('is-on'); CAT.g=b.dataset.g; catRender();
  }));
  document.getElementById('catGrid').addEventListener('click',e=>{
    const btn=e.target.closest('[data-book]');
    if(!btn) return;
    e.preventDefault();
    openBooking(btn.dataset.book, btn.dataset.kind);
  });
  catRender();
}

/* ---------- 预订与支付 ---------- */
const BK={step:1,item:null,pay:'paypal',order:''};

function openBooking(id,kind){
  const it=catItems().filter(x=>x.id===id&&x.kind===kind)[0];
  if(!it) return;
  BK.step=1; BK.item=it; BK.pay='paypal';
  BK.order='CWC'+new Date().toISOString().slice(2,10).replace(/-/g,'')+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
  let ov=document.getElementById('bkOv');
  if(!ov){ ov=document.createElement('div'); ov.id='bkOv'; ov.className='bk-ov'; document.body.appendChild(ov); }
  ov.classList.add('is-on'); document.body.style.overflow='hidden';
  bkPaint();
  ov.addEventListener('click',e=>{ if(e.target===ov) bkClose(); });
}
function bkClose(){
  const ov=document.getElementById('bkOv');
  if(ov) ov.classList.remove('is-on');
  document.body.style.overflow='';
}
function bkBadge(){
  const B=t('book');
  return '<div class="bk__steps">'+[[1,B.s1],[2,B.s2],[3,B.s3]].map(([n,l])=>'<span class="'+(BK.step===n?'is-on':'')+'">'+n+' · '+esc(l)+'</span>').join('')+'</div>';
}
function bkPaint(){
  const ov=document.getElementById('bkOv'); if(!ov) return;
  const B=t('book'), it=BK.item;
  const head='<div class="bk__h"><div><span class="kicker">'+esc(B.kicker)+'</span>'+
    '<div style="font-family:var(--ff-display);font-size:18px;line-height:1.4;color:var(--ink);margin-top:6px">'+esc(it.title)+'</div>'+
    '<div style="font-size:11.5px;color:var(--muted);margin-top:6px">'+esc(it.meta)+'</div></div>'+
    '<button class="bk__x" id="bkX" aria-label="close">&times;</button></div>'+bkBadge();
  let body='';
  if(BK.step===1){
    const today=new Date(Date.now()+864e5).toISOString().slice(0,10);
    body='<div class="row2"><div class="f"><label>'+esc(B.date)+'</label><input id="bkDate" type="date" value="'+today+'" min="'+new Date().toISOString().slice(0,10)+'"></div>'+
      '<div class="f"><label>'+esc(B.time)+'</label><input id="bkTime" type="time" value="09:00"></div></div>'+
      '<div class="row2"><div class="f"><label>'+esc(B.pax)+'</label><select id="bkPax">'+[1,2,3,4,5,6,7].map(n=>'<option'+(n===2?' selected':'')+'>'+n+'</option>').join('')+'</select></div>'+
      '<div class="f"><label>'+esc(B.bags)+'</label><select id="bkBags">'+[0,1,2,3,4,5,6].map(n=>'<option'+(n===2?' selected':'')+'>'+n+'</option>').join('')+'</select></div></div>'+
      '<div class="f"><label>'+esc(B.pick)+'</label><input id="bkPick" placeholder="'+esc(B.pickPh)+'"></div>'+
      '<div class="f"><label>'+esc(B.drop)+'</label><input id="bkDrop" placeholder="'+esc(B.dropPh)+'"></div>'+
      '<button class="btn" style="width:100%" id="bkNext">'+esc(B.next)+'</button>';
  } else if(BK.step===2){
    body='<div class="f"><label>'+esc(B.name)+'</label><input id="bkName" autocomplete="name"></div>'+
      '<div class="f"><label>'+esc(B.contact)+'</label><input id="bkContact" placeholder="+86 …"><div class="err" id="bkErr" style="display:none">'+esc(B.req)+'</div></div>'+
      '<div class="f"><label>'+esc(B.mail)+'</label><input id="bkMail" type="email" autocomplete="email"></div>'+
      '<div class="f"><label>'+esc(B.noteL)+'</label><input id="bkNote" placeholder="'+esc(B.notePh)+'"></div>'+
      '<div style="display:flex;gap:10px"><button class="btn btn--ghost" style="flex:0 0 auto" id="bkBack">'+esc(B.back)+'</button>'+
      '<button class="btn" style="flex:1" id="bkNext">'+esc(B.next)+'</button></div>';
  } else {
    const d=BK.d||{};
    body='<div class="bk__sum">'+
        '<div><span>'+esc(B.sumRoute)+'</span><b>'+esc(it.title)+'</b></div>'+
        '<div><span>'+esc(B.sumDate)+'</span><b>'+esc((d.date||'')+' '+(d.time||''))+'</b></div>'+
        '<div><span>'+esc(B.pax)+' / '+esc(B.bags)+'</span><b>'+esc((d.pax||'')+' / '+(d.bags||''))+'</b></div>'+
        '<div><span>'+esc(B.sumPick)+'</span><b>'+esc((d.pick||'—')+' → '+(d.drop||'—'))+'</b></div>'+
        '<div><span>'+esc(B.sumName)+'</span><b>'+esc((d.name||'')+' · '+(d.contact||''))+'</b></div>'+
      '</div>'+
      '<label style="margin-bottom:8px">'+esc(B.channel)+'</label>'+
      '<div class="paych" id="bkPay">'+[['paypal',B.pay1],['wechat',B.pay2],['alipay',B.pay3]].map(([k,l])=>'<button data-pay="'+k+'" class="'+(BK.pay===k?'is-on':'')+'">'+esc(l)+'</button>').join('')+'</div>'+
      '<div class="bk__tot"><span style="font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)">'+esc(B.total)+'</span><b>'+money.rmb(it.rmb)+'</b></div>'+
      '<div style="display:flex;gap:14px;font-size:11.5px;color:var(--muted);margin:6px 0 16px"><span>'+money.hkd(it.rmb)+'</span><span>'+money.usd(it.rmb)+'</span><span>'+esc(B.prepaid)+'</span></div>'+
      '<p class="bk__note">'+esc(B.paynote)+'</p>'+
      '<button class="btn" style="width:100%" id="bkSubmit">'+esc(B.submit)+'</button>'+
      '<div style="display:flex;gap:10px;margin-top:10px"><button class="btn btn--ghost" style="flex:0 0 auto" id="bkBack">'+esc(B.back)+'</button></div>';
  }
  ov.innerHTML='<div class="bk" role="dialog" aria-modal="true">'+head+body+'</div>';
  document.getElementById('bkX').onclick=bkClose;
  const nx=document.getElementById('bkNext'), bk=document.getElementById('bkBack');
  if(bk) bk.onclick=()=>{BK.step--;bkPaint();};
  if(nx) nx.onclick=()=>{
    if(BK.step===1){
      BK.d={date:document.getElementById('bkDate').value,time:document.getElementById('bkTime').value,
        pax:document.getElementById('bkPax').value,bags:document.getElementById('bkBags').value,
        pick:document.getElementById('bkPick').value.trim(),drop:document.getElementById('bkDrop').value.trim()};
      if(!BK.d.date) return;
      BK.step=2; bkPaint();
    } else {
      const name=document.getElementById('bkName').value.trim(), ct=document.getElementById('bkContact').value.trim();
      if(!name||!ct){ document.getElementById('bkErr').style.display='block'; return; }
      BK.d.name=name; BK.d.contact=ct;
      BK.d.mail=document.getElementById('bkMail').value.trim();
      BK.d.note=document.getElementById('bkNote').value.trim();
      BK.step=3; bkPaint();
    }
  };
  const pay=document.getElementById('bkPay');
  if(pay) pay.onclick=e=>{const b=e.target.closest('[data-pay]'); if(!b) return; BK.pay=b.dataset.pay;
    pay.querySelectorAll('button').forEach(x=>x.classList.toggle('is-on',x===b));};
  const sub=document.getElementById('bkSubmit');
  if(sub) sub.onclick=bkDone;
}

function bkDone(){
  const B=t('book'), it=BK.item, d=BK.d;
  const ch={paypal:B.pay1,wechat:B.pay2,alipay:B.pay3}[BK.pay];
  const msg=['【新订单】'+BK.order,
    B.sumRoute+'：'+it.title,
    B.sumDate+'：'+d.date+' '+d.time,
    B.pax+'：'+d.pax+'    '+B.bags+'：'+d.bags,
    B.sumPick+'：'+(d.pick||'—')+' → '+(d.drop||'—'),
    B.sumName+'：'+d.name+' · '+d.contact,
    d.note?B.noteL+'：'+d.note:'',
    B.channel+'：'+ch,
    B.total+'：'+money.rmb(it.rmb)+' / '+money.hkd(it.rmb)+' / '+money.usd(it.rmb)
  ].filter(Boolean).join('\n');
  const wa='https://wa.me/861534772823?text='+encodeURIComponent(msg);
  const ov=document.getElementById('bkOv');
  ov.innerHTML='<div class="bk" role="dialog" aria-modal="true">'+
    '<div class="bk__h"><div><span class="kicker">'+esc(B.done)+'</span>'+
    '<div style="font-family:var(--ff-display);font-size:18px;margin-top:6px;color:var(--ink)">'+esc(it.title)+'</div></div>'+
    '<button class="bk__x" id="bkX2" aria-label="close">&times;</button></div>'+
    '<div class="bk__ord" style="margin:16px 0 6px"><span>'+esc(B.orderNo)+'</span><b>'+BK.order+'</b></div>'+
    '<button class="btn btn--ghost" style="width:100%;margin-bottom:16px" id="bkCopy">'+esc(B.copy)+'</button>'+
    '<div class="bk__sum"><div><span>'+esc(B.total)+'</span><b>'+money.rmb(it.rmb)+'</b></div>'+
      '<div><span>'+esc(B.channel)+'</span><b>'+esc(ch)+'</b></div>'+
      '<div><span>'+esc(B.sumDate)+'</span><b>'+esc(d.date+' '+d.time)+'</b></div></div>'+
    '<p class="bk__note">'+esc(B.paynote2)+'</p>'+
    '<a class="btn" style="width:100%;display:block;text-align:center" href="'+wa+'" target="_blank" rel="noopener">'+esc(B.wa)+'</a>'+
    '<a class="btn btn--ghost" style="width:100%;display:block;text-align:center;margin-top:10px" href="mailto:gba@chinawondercars.com?subject='+encodeURIComponent(BK.order)+'&body='+encodeURIComponent(msg)+'">'+esc(B.mailBtn)+'</a>'+
    '</div>';
  document.getElementById('bkX2').onclick=bkClose;
  document.getElementById('bkCopy').onclick=e=>{
    const done=()=>{e.target.textContent=B.copied;setTimeout(()=>{e.target.textContent=B.copy;},1600);};
    if(navigator.clipboard) navigator.clipboard.writeText(BK.order).then(done,done); else done();
  };
}

function viewCharter(){
  const C=t('charter');
  const rows=CHARTER.map((c,i)=>'<tr><td>'+esc(C.rows[i][0])+'</td><td>'+esc(C.rows[i][1])+'</td><td>'+esc(C.rows[i][2])+'</td>'+
    '<td class="num">'+money.rmb(c.rmb)+'</td><td class="num">'+money.hkd(c.rmb)+'</td><td class="num">'+money.usd(c.rmb)+'</td></tr>').join('');
  const fit=['shopping','dental','sourcing'].map((k,i)=>{
    const x=SVC[k][LANG];
    return '<article class="svc rise" style="background:var(--paper)"><span class="svc__n" style="color:var(--brass)">0'+(i+1)+'</span>'+
      '<h3 style="color:var(--ink)">'+esc(x[0])+'</h3><p style="color:var(--muted)">'+esc(x[1])+'</p>'+
      '<div class="svc__p" style="border-color:var(--line);color:var(--brass)">'+esc(x[2])+'</div></article>';
  }).join('');
  return '<section class="section">'+
    '<div class="wrap">'+
      '<div class="sec-head"><div><span class="kicker">'+esc(C.kicker)+'</span><h2 class="sec-title">'+esc(C.title)+'</h2><p class="sec-sub">'+esc(C.sub)+'</p></div><a class="btn btn--ghost" href="#/'+LANG+'/contact">'+esc(t('cta'))+'</a></div>'+
      '<div class="table-scroll"><table class="rate-table"><thead><tr><th>'+esc(C.th1)+'</th><th>'+esc(C.th2)+'</th><th>'+esc(C.th3)+'</th><th>RMB</th><th>HKD</th><th>USD</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
      '<div style="margin-top:26px;padding:22px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)">'+
        '<div style="font-family:var(--ff-display);font-size:17px;margin-bottom:8px">'+esc(C.hourlyT)+'</div>'+
        '<p style="margin:0 0 10px;font-size:13.5px;line-height:1.85;color:var(--muted);font-weight:300;max-width:78ch">'+esc(C.hourly)+'</p>'+
        '<p style="margin:0;font-size:12.5px;line-height:1.8;color:var(--brass)">'+esc(C.extra)+'</p>'+
      '</div>'+
      '<div class="rule-grid" style="margin-top:clamp(32px,4vw,52px)">'+
        '<div class="rule rise"><h3>'+esc(t('detail.included'))+'</h3><ul>'+C.incl.map(i=>'<li><span>'+esc(i)+'</span></li>').join('')+'</ul></div>'+
        '<div class="rule rise"><h3>'+esc(t('detail.excluded'))+'</h3><ul>'+C.excl.map(i=>'<li><span>'+esc(i)+'</span></li>').join('')+'</ul></div>'+
      '</div>'+
    '</div>'+
  '</section>'+
  '<section class="section section--paper2"><div class="wrap">'+
    '<div class="sec-head"><div><span class="kicker">'+esc(t('services.kicker'))+'</span><h2 class="sec-title">'+esc(C.fit)+'</h2></div><a class="btn btn--ghost" href="#/'+LANG+'/services">'+esc(t('nav.services'))+'</a></div>'+
    '<div class="svc-grid" style="background:var(--line)">'+fit+'</div>'+
  '</div></section>'+
  '<section class="section"><div class="wrap">'+
    '<div class="sec-head"><div><span class="kicker">'+esc(t('faq.kicker'))+'</span><h2 class="sec-title">'+esc(t('faq.title'))+'</h2></div></div>'+
    faqList(C.faq)+
  '</div></section>'+
  ctaBand();
}

function viewContact(prefill){
  const opts = ROUTES.map(r=>'<option value="'+r.id+'"'+(prefill===r.id?' selected':'')+'>'+esc(city(r.from))+' → '+esc(city(r.to))+' · '+money.rmb(r.rmb)+'</option>').join('');
  const L={
    zh:{phone:'电话 / WhatsApp',tg:'Telegram',mail:'邮箱',hours:'服务时间',hv:'全年 24 小时派车，客服 08:00–24:00',addr:'办公地址',addrv:'深圳 · 香港（预约制）',note:'提交后我们会在 5 分钟内回复一口价。表格不收集护照等敏感信息。'},
    en:{phone:'Phone / WhatsApp',tg:'Telegram',mail:'Email',hours:'Hours',hv:'Dispatch 24/7, office 08:00–24:00',addr:'Office',addrv:'Shenzhen · Hong Kong (by appointment)',note:'We reply with a fixed price within five minutes. The form does not collect passport data.'},
    ru:{phone:'Телефон / WhatsApp',tg:'Telegram',mail:'E-mail',hours:'Часы работы',hv:'Диспетчерская 24/7, офис 08:00–24:00',addr:'Офис',addrv:'Шэньчжэнь · Гонконг (по записи)',note:'Ответим фиксированной ценой в течение пяти минут. Форма не собирает данные паспорта.'}
  }[LANG];
  return '<section class="section"><div class="wrap">'+
    '<div class="sec-head"><div><span class="kicker">'+esc(t('contact.kicker'))+'</span><h2 class="sec-title">'+esc(t('contact.title'))+'</h2><p class="sec-sub">'+esc(t('contact.sub'))+'</p></div></div>'+
    '<div class="detail-body" style="padding:0">'+
      '<form id="quoteForm" novalidate>'+
        '<div class="form-grid">'+
          '<div class="field"><label for="f-name">'+esc(t('form.name'))+'</label><input id="f-name" name="name" required autocomplete="name"></div>'+
          '<div class="field"><label for="f-contact">'+esc(t('form.contact'))+'</label><input id="f-contact" name="contact" required></div>'+
          '<div class="field"><label for="f-date">'+esc(t('form.date'))+'</label><input id="f-date" name="date" type="date" required></div>'+
          '<div class="field"><label for="f-pax">'+esc(t('form.pax'))+'</label><input id="f-pax" name="pax" type="number" min="1" max="45" value="2"></div>'+
          '<div class="field field--full"><label for="f-route">'+esc(t('form.route'))+'</label><select id="f-route" name="route">'+opts+'</select></div>'+
          '<div class="field"><label for="f-pick">'+esc(t('form.pick'))+'</label><input id="f-pick" name="pick"></div>'+
          '<div class="field"><label for="f-drop">'+esc(t('form.drop'))+'</label><input id="f-drop" name="drop"></div>'+
          '<div class="field field--full"><label for="f-note">'+esc(t('form.note'))+'</label><textarea id="f-note" name="note"></textarea></div>'+
        '</div>'+
        '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:26px">'+
          '<button class="btn" type="submit">'+esc(t('form.submit'))+'</button>'+
          '<span style="font-size:11.5px;color:var(--muted)">'+esc(L.note)+'</span>'+
        '</div>'+
        '<div id="formOut" style="margin-top:20px" aria-live="polite"></div>'+
      '</form>'+
      '<aside class="sticky-card" style="background:transparent;border:0;padding:0">'+
        '<div class="contact-list">'+
          '<a href="https://wa.me/861534772823"><span>'+esc(L.phone)+'</span><b>+86 153 4772 3823</b></a>'+
          '<a href="https://t.me/chinawondercars"><span>'+esc(L.tg)+'</span><b>@chinawondercars</b></a>'+
          '<a href="mailto:gba@chinawondercars.com"><span>'+esc(L.mail)+'</span><b>gba@chinawondercars.com</b></a>'+
          '<div><span>'+esc(L.hours)+'</span><b>'+esc(L.hv)+'</b></div>'+
          '<div><span>'+esc(L.addr)+'</span><b>'+esc(L.addrv)+'</b></div>'+
        '</div>'+
      '</aside>'+
    '</div>'+
  '</div></section>';
}

function viewAbout(){
  const A={
    zh:{lic:'资质与合规',lics:['跨境车辆指标与两地牌照（粤 Z / FV / FU）','香港运输署出租汽车许可证（按车辆确认）','内地道路运输经营许可证','跨境商业保险，覆盖香港与内地']},
    en:{lic:'Licences & compliance',lics:['Cross-border vehicle quota and dual plates (Yue Z / FV / FU)','Hong Kong Transport Department hire car permit (confirmed per vehicle)','Mainland road transport operating licence','Cross-border commercial insurance covering Hong Kong and the mainland']},
    ru:{lic:'Лицензии и соответствие',lics:['Квота на трансграничные автомобили и двойные номера (Yue Z / FV / FU)','Разрешение на прокат с водителем Департамента транспорта Гонконга (по каждому автомобилю)','Лицензия на автомобильные перевозки в КНР','Коммерческая страховка, действующая в Гонконге и на материке']}
  }[LANG];
  return '<section class="section"><div class="wrap">'+
    '<div class="sec-head"><div><span class="kicker">'+esc(t('about.kicker'))+'</span><h2 class="sec-title">'+esc(t('about.title'))+'</h2><p class="sec-sub">'+esc(t('about.sub'))+'</p></div></div>'+
    '<div class="detail-body" style="padding:0">'+
      '<div class="prose">'+
        '<div class="block"><figure style="margin:0"><img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/VKPLb1aqvo94CFxCoPscX4bInKf" alt="Hong Kong–Zhuhai–Macau Bridge" style="width:100%;aspect-ratio:16/9;object-fit:cover"><figcaption style="font-size:11px;color:var(--muted);margin-top:8px">HZMB · Hong Kong–Zhuhai–Macau Bridge</figcaption></figure></div>'+
        '<div class="block"><h3>'+esc(A.lic)+'</h3><div class="rule"><ul>'+A.lics.map(i=>'<li><span>'+esc(i)+'</span></li>').join('')+'</ul></div></div>'+'<p style="margin:14px 0 0"><a href="#/'+LANG+'/licences" style="font-size:13px;border-bottom:1px solid var(--brass)">'+esc(LEGAL_LINKS[LANG][0][1])+' →</a></p>'+
        '<div class="block"><h3>'+esc(t('fleet.kicker'))+'</h3>'+fleetRows()+'</div>'+
      '</div>'+
      '<aside><div class="sticky-card" style="padding:0;border:0;background:transparent">'+
        '<figure style="margin:0"><img src="https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/KZGbb9KmlogVfdxfBJucUPxvnIl" alt="Shenzhen Futian CBD" style="width:100%;aspect-ratio:4/5;object-fit:cover"><figcaption style="font-size:11px;color:var(--muted);margin-top:8px">Shenzhen · Futian</figcaption></figure>'+
      '</div></aside>'+
    '</div>'+
  '</div></section>'+ctaBand();
}

/* =========================================================
   7. 头部 / 页脚 / 语言
   ========================================================= */
function renderChrome(){
  document.getElementById('brandLink').href='#/'+LANG+'/';
  document.getElementById('brandSub').textContent = LANG==='zh'?'粤港澳大湾区':(LANG==='ru'?'БОЛЬШОЙ ЗАЛИВ':'GREATER BAY AREA');
  const nav=document.getElementById('nav');
  nav.innerHTML=[['routes','nav.routes'],['services','nav.services'],['pricing','nav.pricing'],['charter','nav.charter'],['fleet','nav.fleet'],['about','nav.about'],['contact','nav.contact']]
    .map(([p,k])=>'<a href="#/'+LANG+'/'+p+'" data-p="'+p+'">'+esc(t(k))+'</a>').join('');
  const head=document.getElementById('headCta');
  head.textContent=t('cta'); head.href='#/'+LANG+'/contact';
  document.getElementById('lang').innerHTML=['en','zh','ru'].map(l=>
    '<button data-lang="'+l+'" class="'+(l===LANG?'is-on':'')+'" aria-pressed="'+(l===LANG)+'">'+l+'</button>').join('');
  document.getElementById('footer').innerHTML=
    '<div class="wrap"><div class="footer__grid">'+
      '<div class="footer__brand"><b>CHINA WONDER CARS</b><p>'+esc(t('footer.tag'))+'</p></div>'+
      '<div><h4>'+esc(t('footer.nav'))+'</h4><ul>'+[['routes','nav.routes'],['services','nav.services'],['pricing','nav.pricing'],['charter','nav.charter'],['fleet','nav.fleet'],['contact','nav.contact']].map(([p,k])=>'<li><a href="#/'+LANG+'/'+p+'">'+esc(t(k))+'</a></li>').join('')+'</ul></div>'+
      '<div><h4>'+esc(t('footer.routes'))+'</h4><ul>'+['hkg-sz-cbd','hkg-cotai','hk-gz','sz-mo','hk-mo'].map(id=>{const r=routeById(id);return '<li><a href="#/'+LANG+'/routes/'+r.id+'">'+esc(city(r.from))+' → '+esc(city(r.to))+'</a></li>';}).join('')+'</ul></div>'+
      '<div><h4>'+esc(t('footer.contact'))+'</h4><ul><li><a href="https://wa.me/861534772823">WhatsApp +86 153 4772 3823</a></li><li><a href="https://t.me/chinawondercars">Telegram @chinawondercars</a></li><li><a href="mailto:gba@chinawondercars.com">gba@chinawondercars.com</a></li><li><span style="opacity:.7">24/7 dispatch</span></li></ul></div>'+
    '</div><div class="footer__bottom"><span>'+esc(t('footer.legal'))+'</span>'+
      '<span>'+LEGAL_LINKS[LANG].map(([s0,lab])=>'<a href="#/'+LANG+'/'+s0+'" style="color:inherit;border-bottom:1px solid rgba(247,243,235,.25)">'+esc(lab)+'</a>').join('<span style="opacity:.35;margin:0 8px">·</span>')+'<span style="opacity:.35;margin:0 8px">·</span>© '+new Date().getFullYear()+' China Wonder Cars</span></div></div>';
}

/* =========================================================
   8. 路由
   ========================================================= */
const PATH_MODE = document.documentElement.dataset.router === 'path';
const BASE = document.documentElement.dataset.base || '';
function toPath(h){ return (BASE + h.replace(/^#/, '')) || '/'; }
function currentRoute(){
  if(!PATH_MODE) return location.hash.replace(/^#\/?/,'');
  let p = location.pathname;
  if(BASE && p.indexOf(BASE) === 0) p = p.slice(BASE.length);
  return p.replace(/^\/+/,'');
}
function go(h){
  if(!PATH_MODE){ location.hash = h; return; }
  history.pushState(null,'',toPath(h));
  render();
}
function parseHash(){
  let raw=currentRoute();
  const [q,query]=raw.split('?');
  const parts=q.split('/').filter(Boolean);
  let lang=parts[0];
  if(!T[lang]) lang=detectLang();
  const page=parts[1]||'';
  const param=parts[2]||'';
  return {lang,page,param,query};
}
function detectLang(){
  const saved=localStorage.getItem('cwc-lang');
  if(saved&&T[saved]) return saved;
  const n=(navigator.language||'en').toLowerCase();
  if(n.startsWith('zh')) return 'zh';
  if(n.startsWith('ru')) return 'ru';
  return 'en';
}
function render(){
  const {lang,page,param,query}=parseHash();
  LANG=lang;
  document.documentElement.lang = lang==='zh'?'zh-Hans':lang;
  renderChrome();
  const v=document.getElementById('view');
  let html='';
  if(!page) html=viewHome();
  else if(page==='routes') html=viewRoutes(param);
  else if(page==='services') html=viewServices();
  else if(page==='pricing') html=viewPricing();
  else if(page==='fleet') html=viewFleet();
  else if(page==='charter') html=viewCharter();
  else if(page==='contact'){
    const q=new URLSearchParams(query||'');
    html=viewContact(q.get('route')||'');
  }
  else if(page==='about') html=viewAbout();
  else if(LEGAL[page]) html=viewLegal(page);
  else html=viewHome();
  v.innerHTML=html;
  if(PATH_MODE){ document.querySelectorAll('a[href^="#/"]').forEach(a=>a.setAttribute('href',toPath(a.getAttribute('href')))); }
  if(PATH_MODE) syncSeo();

  const titles={home:'metaTitle',routes:'metaTitle',services:'metaTitle',pricing:'metaTitle',charter:'metaTitle',fleet:'metaTitle',contact:'metaTitle',about:'metaTitle'};
  document.title = LEGAL[page] ? (LEGAL[page][LANG].title+' · China Wonder Cars') : (t(titles[page||'home'])||'');
  const md=document.querySelector('meta[name="description"]');
  if(md) md.setAttribute('content',t('metaDesc'));

  Nav.mark(page);
  Reveal.init();
  if(page==='routes'&&!param) bindCatalog();
  if(page==='contact') bindForm();
  window.scrollTo(0,0);
}

const Nav={
  mark(page){
    document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('is-active',a.dataset.p===page));
    document.getElementById('nav').classList.remove('is-open');
  }
};


/* 表单 */
function bindForm(){
  const form=document.getElementById('quoteForm');
  if(!form) return;
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const el=form.elements;
    const name=el['name'].value.trim(), contact=el['contact'].value.trim(), date=el['date'].value;
    if(!name||!contact||!date){
      form.querySelectorAll('input[required]').forEach(i=>{ if(!i.value.trim()) i.style.borderColor='#C4786E'; });
      return;
    }
    const r=routeById(el['route'].value)||ROUTES[0];
    const lines=[
      'GBA transfer request',
      'Route: '+city(r.from)+' → '+city(r.to)+' ('+money.rmb(r.rmb)+')',
      'Date: '+date,
      'Passengers: '+el['pax'].value,
      'Pickup: '+(el['pick'].value||'-'),
      'Drop-off: '+(el['drop'].value||'-'),
      'Note: '+(el['note'].value||'-'),
      'Name: '+name,
      'Contact: '+contact
    ].join('\n');
    const wa='https://wa.me/861534772823?text='+encodeURIComponent(lines);
    document.getElementById('formOut').innerHTML=
      '<div class="form-ok"><b>'+esc(t('form.okTitle'))+'</b>'+esc(t('form.okBody'))+
      '<div style="margin-top:14px;display:flex;flex-wrap:wrap;gap:10px">'+
      '<a class="btn btn--sm" href="'+wa+'" target="_blank" rel="noopener">'+esc(t('form.wa'))+'</a>'+
      '<a class="btn btn--sm btn--ghost" href="#/'+LANG+'/routes">'+esc(t('routes.viewAll'))+'</a></div></div>';
    document.getElementById('formOut').scrollIntoView({behavior:'smooth',block:'center'});
  });
}

/* 入场动画 */
const Reveal={
  init(){
    const els=[...document.querySelectorAll('.rise:not(.in)')];
    els.forEach((el,i)=>{
      el.style.transitionDelay=Math.min(i*35,420)+'ms';
      requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('in')));
    });
  }
};

/* 路径模式下的 canonical 与 hreflang */
function absUrl(code){
  const q = location.search || '';
  return location.origin + toPath('#/'+code+'/'+viewPath());
}
function viewPath(){
  const {page,param} = parseHash();
  return (page?page:'') + (param?'/'+param:'');
}
function syncSeo(){
  document.querySelectorAll('link[data-dyn]').forEach(n=>n.remove());
  const head=document.head;
  const add=(rel,href,lang)=>{
    const l=document.createElement('link');
    l.rel=rel; l.href=href; l.setAttribute('data-dyn','1');
    if(lang) l.hreflang=lang;
    head.appendChild(l);
  };
  add('canonical', location.origin + location.pathname);
  add('alternate', absUrl('en'), 'en');
  add('alternate', absUrl('zh'), 'zh-Hans');
  add('alternate', absUrl('ru'), 'ru');
  add('alternate', location.origin + toPath('#/en/'+viewPath()), 'x-default');
}

/* =========================================================
   9. 事件绑定
   ========================================================= */
document.getElementById('lang').addEventListener('click',e=>{
  const b=e.target.closest('button[data-lang]');
  if(!b) return;
  const l=b.dataset.lang;
  if(l===LANG) return;
  localStorage.setItem('cwc-lang',l);
  const {page,param,query}=parseHash();
  go('#/'+l+(page?'/'+page:'')+(param?'/'+param:'')+(query?'?'+query:''));
});
document.getElementById('burger').addEventListener('click',()=>{
  const n=document.getElementById('nav');
  const open=n.classList.toggle('is-open');
  document.getElementById('burger').setAttribute('aria-expanded',open);
});
document.getElementById('nav').addEventListener('click',e=>{
  if(e.target.closest('a')) document.getElementById('nav').classList.remove('is-open');
});
window.addEventListener('hashchange',render);
window.addEventListener('popstate',()=>{ if(PATH_MODE) render(); });
document.addEventListener('click',e=>{
  if(!PATH_MODE) return;
  const a=e.target.closest('a');
  if(!a) return;
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0) return;
  const href=a.getAttribute('href')||'';
  if(!href.startsWith('/')) return;
  if(BASE && !href.startsWith(BASE)) return;
  e.preventDefault();
  history.pushState(null,'',href);
  render();
});
window.addEventListener('scroll',()=>{
  const y=window.scrollY;
  document.getElementById('topbar').classList.toggle('is-solid',y>40);
},{passive:true});

/* 启动 */
if(PATH_MODE){
  if(!currentRoute()) history.replaceState(null,'',toPath('#/'+detectLang()));
}else if(!location.hash){
  history.replaceState(null,'','#/'+detectLang());
}
render();
