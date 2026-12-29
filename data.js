/* 工院英语伴学 · 学习内容。题目为按 B 级题型新写的练习，不是真题原卷。 */
(function (root) {
  const school = {
    zh: "常州工业职业技术学院",
    en: "Changzhou Vocational Institute of Industry Technology",
    short: "I study at a vocational college in Changzhou.",
    note: "全称比较长。说不利索时用短句，老师听得懂。不同材料上的英文校名可能略有差别。"
  };

  const packs = [
    { id: "survival", title: "课上救命词", desc: "听不懂、提问、道歉。先把这组用顺。", level: "入门" },
    { id: "campus", title: "校园生活", desc: "教室、宿舍、食堂、作业、考试。", level: "入门" },
    { id: "chain", title: "供应链实用词", desc: "订单、仓库、交货。专业课和通知邮件都会碰到。", level: "基础" },
    { id: "phrase", title: "固定搭配", desc: "整块记，不要拆开死译。", level: "基础" },
    { id: "blevel", title: "B 级高频词", desc: "试卷上常见，先认准再背。", level: "进阶" }
  ];

  const words = [
    { id: "s1", pack: "survival", en: "sorry", say: "SOR-ry", ipa: "/ˈsɑːri/", zh: "对不起", ex: "I am sorry.", exzh: "对不起。", note: "" },
    { id: "s2", pack: "survival", en: "please", say: "pleez", ipa: "/pliːz/", zh: "请", ex: "Please say it again.", exzh: "请再说一遍。", note: "" },
    { id: "s3", pack: "survival", en: "thanks", say: "thanks", ipa: "/θæŋks/", zh: "谢谢", ex: "Thanks a lot.", exzh: "非常感谢。", note: "th 先别纠结，跟着朗读把元音读清楚就行。" },
    { id: "s4", pack: "survival", en: "help", say: "help", ipa: "/help/", zh: "帮助", ex: "Can you help me?", exzh: "你能帮我吗？", note: "" },
    { id: "s5", pack: "survival", en: "understand", say: "un-der-STAND", ipa: "/ˌʌndərˈstænd/", zh: "明白", ex: "I don't understand.", exzh: "我不明白。", note: "重音在最后一截 STAND。" },
    { id: "s6", pack: "survival", en: "repeat", say: "re-PEAT", ipa: "/rɪˈpiːt/", zh: "重复", ex: "Could you repeat that?", exzh: "您能再说一遍吗？", note: "" },
    { id: "s7", pack: "survival", en: "slowly", say: "SLOW-ly", ipa: "/ˈsloʊli/", zh: "缓慢地", ex: "Please speak slowly.", exzh: "请说慢一点。", note: "" },
    { id: "s8", pack: "survival", en: "mean", say: "meen", ipa: "/miːn/", zh: "意思是", ex: "What does this word mean?", exzh: "这个词是什么意思？", note: "" },
    { id: "s9", pack: "survival", en: "spell", say: "spel", ipa: "/spel/", zh: "拼写", ex: "How do you spell it?", exzh: "这个怎么拼？", note: "" },
    { id: "s10", pack: "survival", en: "question", say: "QWES-chən", ipa: "/ˈkwestʃən/", zh: "问题", ex: "May I ask a question?", exzh: "我可以问个问题吗？", note: "" },
    { id: "s11", pack: "survival", en: "late", say: "layt", ipa: "/leɪt/", zh: "迟到的", ex: "Sorry, I am late.", exzh: "对不起，我迟到了。", note: "" },
    { id: "s12", pack: "survival", en: "homework", say: "HOME-work", ipa: "/ˈhoʊmwɜːrk/", zh: "作业", ex: "I forgot my homework.", exzh: "我忘带作业了。", note: "" },
    { id: "s13", pack: "survival", en: "excuse", say: "ik-SKYOOZ", ipa: "/ɪkˈskjuːz/", zh: "打扰；原谅", ex: "Excuse me.", exzh: "打扰一下。", note: "叫老师、从别人前面过，先说这句。" },
    { id: "s14", pack: "survival", en: "page", say: "payj", ipa: "/peɪdʒ/", zh: "页", ex: "Which page?", exzh: "哪一页？", note: "" },
    { id: "s15", pack: "survival", en: "word", say: "wurd", ipa: "/wɜːrd/", zh: "单词", ex: "I don't know this word.", exzh: "我不认识这个词。", note: "" },
    { id: "s16", pack: "survival", en: "again", say: "a-GEN", ipa: "/əˈɡen/", zh: "再一次", ex: "Could you say that again?", exzh: "您能再说一遍吗？", note: "" },

    { id: "c1", pack: "campus", en: "freshman", say: "FRESH-mən", ipa: "/ˈfreʃmən/", zh: "大一新生", ex: "I am a freshman.", exzh: "我是一名大一新生。", note: "" },
    { id: "c2", pack: "campus", en: "major", say: "MAY-jər", ipa: "/ˈmeɪdʒər/", zh: "专业", ex: "My major is supply chain operations.", exzh: "我的专业是供应链运营。", note: "" },
    { id: "c3", pack: "campus", en: "classmate", say: "CLASS-mate", ipa: "/ˈklæsmeɪt/", zh: "同学", ex: "She is my classmate.", exzh: "她是我的同学。", note: "" },
    { id: "c4", pack: "campus", en: "classroom", say: "CLASS-room", ipa: "/ˈklæsruːm/", zh: "教室", ex: "The classroom is on the third floor.", exzh: "教室在三楼。", note: "" },
    { id: "c5", pack: "campus", en: "teacher", say: "TEE-chər", ipa: "/ˈtiːtʃər/", zh: "老师", ex: "Our English teacher is kind.", exzh: "我们的英语老师很和气。", note: "" },
    { id: "c6", pack: "campus", en: "library", say: "LI-brer-ee", ipa: "/ˈlaɪbreri/", zh: "图书馆", ex: "I study in the library.", exzh: "我在图书馆学习。", note: "" },
    { id: "c7", pack: "campus", en: "dormitory", say: "DOR-mi-tor-ee", ipa: "/ˈdɔːrmətɔːri/", zh: "宿舍", ex: "I live in the dormitory.", exzh: "我住宿舍。", note: "口语里常说 dorm。" },
    { id: "c8", pack: "campus", en: "canteen", say: "can-TEEN", ipa: "/kænˈtiːn/", zh: "食堂", ex: "Let's eat in the canteen.", exzh: "我们去食堂吃吧。", note: "" },
    { id: "c9", pack: "campus", en: "timetable", say: "TIME-tay-bəl", ipa: "/ˈtaɪmteɪbl/", zh: "课表", ex: "Please check the timetable.", exzh: "请看一下课表。", note: "" },
    { id: "c10", pack: "campus", en: "semester", say: "sə-MES-tər", ipa: "/sɪˈmestər/", zh: "学期", ex: "This is my first semester.", exzh: "这是我的第一学期。", note: "" },
    { id: "c11", pack: "campus", en: "campus", say: "KAM-pəs", ipa: "/ˈkæmpəs/", zh: "校园", ex: "Our campus is in Changzhou.", exzh: "我们的校园在常州。", note: "" },
    { id: "c12", pack: "campus", en: "exam", say: "ig-ZAM", ipa: "/ɪɡˈzæm/", zh: "考试", ex: "We have an exam next week.", exzh: "我们下周有考试。", note: "" },
    { id: "c13", pack: "campus", en: "assignment", say: "ə-SIGN-mənt", ipa: "/əˈsaɪnmənt/", zh: "作业；任务", ex: "The assignment is due on Friday.", exzh: "这份作业周五交。", note: "due 在这里是“到期、该交了”。" },
    { id: "c14", pack: "campus", en: "absent", say: "AB-sənt", ipa: "/ˈæbsənt/", zh: "缺席的", ex: "He is absent today.", exzh: "他今天缺席。", note: "" },
    { id: "c15", pack: "campus", en: "notebook", say: "NOTE-book", ipa: "/ˈnoʊtbʊk/", zh: "笔记本", ex: "I write it in my notebook.", exzh: "我把它写在笔记本里。", note: "" },
    { id: "c16", pack: "campus", en: "course", say: "kors", ipa: "/kɔːrs/", zh: "课程", ex: "This course is useful.", exzh: "这门课有用。", note: "" },
    { id: "c17", pack: "campus", en: "lesson", say: "LES-ən", ipa: "/ˈlesən/", zh: "一课；教训", ex: "I will catch up with the lesson.", exzh: "我会把这课补上。", note: "" },
    { id: "c18", pack: "campus", en: "book", say: "book", ipa: "/bʊk/", zh: "书", ex: "Open your book.", exzh: "把书打开。", note: "" },
    { id: "c19", pack: "campus", en: "pen", say: "pen", ipa: "/pen/", zh: "笔", ex: "May I borrow a pen?", exzh: "我可以借一支笔吗？", note: "" },
    { id: "c20", pack: "campus", en: "phone", say: "fohn", ipa: "/foʊn/", zh: "电话；手机", ex: "Please don't use your phone in class.", exzh: "上课请不要玩手机。", note: "" },

    { id: "h1", pack: "chain", en: "order", say: "OR-dər", ipa: "/ˈɔːrdər/", zh: "订单；点单", ex: "We received a new order.", exzh: "我们收到一份新订单。", note: "" },
    { id: "h2", pack: "chain", en: "supplier", say: "sə-PLY-ər", ipa: "/səˈplaɪər/", zh: "供应商", ex: "The supplier is in Changzhou.", exzh: "供应商在常州。", note: "" },
    { id: "h3", pack: "chain", en: "customer", say: "KUS-tə-mər", ipa: "/ˈkʌstəmər/", zh: "客户", ex: "The customer wants it tomorrow.", exzh: "客户希望明天拿到。", note: "" },
    { id: "h4", pack: "chain", en: "warehouse", say: "WARE-house", ipa: "/ˈwerhaʊs/", zh: "仓库", ex: "The goods are in the warehouse.", exzh: "货在仓库里。", note: "" },
    { id: "h5", pack: "chain", en: "inventory", say: "IN-vən-tor-ee", ipa: "/ˈɪnvəntɔːri/", zh: "库存", ex: "Please check the inventory.", exzh: "请核对库存。", note: "" },
    { id: "h6", pack: "chain", en: "delivery", say: "də-LIV-ə-ree", ipa: "/dɪˈlɪvəri/", zh: "交货；配送", ex: "The delivery is delayed.", exzh: "交货延误了。", note: "" },
    { id: "h7", pack: "chain", en: "shipment", say: "SHIP-mənt", ipa: "/ˈʃɪpmənt/", zh: "一批货；运输", ex: "The shipment arrived this morning.", exzh: "这批货今天早上到了。", note: "" },
    { id: "h8", pack: "chain", en: "logistics", say: "lə-JIS-tiks", ipa: "/ləˈdʒɪstɪks/", zh: "物流", ex: "Logistics is part of my major.", exzh: "物流是我专业的一部分。", note: "" },
    { id: "h9", pack: "chain", en: "delay", say: "də-LAY", ipa: "/dɪˈleɪ/", zh: "延误", ex: "There is a two-day delay.", exzh: "延误了两天。", note: "" },
    { id: "h10", pack: "chain", en: "quality", say: "KWAL-ə-tee", ipa: "/ˈkwɑːləti/", zh: "质量", ex: "We must check the quality.", exzh: "我们必须检查质量。", note: "" },
    { id: "h11", pack: "chain", en: "price", say: "prys", ipa: "/praɪs/", zh: "价格", ex: "The price is too high.", exzh: "价格太高了。", note: "" },
    { id: "h12", pack: "chain", en: "contract", say: "KON-trakt", ipa: "/ˈkɑːntrækt/", zh: "合同", ex: "Please read the contract.", exzh: "请把合同读一下。", note: "" },
    { id: "h13", pack: "chain", en: "quantity", say: "KWAN-tə-tee", ipa: "/ˈkwɑːntəti/", zh: "数量", ex: "The quantity is 200.", exzh: "数量是 200。", note: "不要和 quality（质量）看混。" },
    { id: "h14", pack: "chain", en: "package", say: "PACK-ij", ipa: "/ˈpækɪdʒ/", zh: "包裹；包装", ex: "Two packages are broken.", exzh: "有两个包裹破了。", note: "" },
    { id: "h15", pack: "chain", en: "arrive", say: "ə-RYV", ipa: "/əˈraɪv/", zh: "到达", ex: "The goods will arrive on Monday.", exzh: "货将在周一到达。", note: "" },
    { id: "h16", pack: "chain", en: "send", say: "send", ipa: "/send/", zh: "发送", ex: "I will send an email.", exzh: "我会发一封邮件。", note: "" },
    { id: "h17", pack: "chain", en: "confirm", say: "kən-FIRM", ipa: "/kənˈfɜːrm/", zh: "确认", ex: "Please confirm the order.", exzh: "请确认订单。", note: "" },
    { id: "h18", pack: "chain", en: "available", say: "ə-VAY-lə-bəl", ipa: "/əˈveɪləbl/", zh: "有货的；可得到的", ex: "This item is not available.", exzh: "这件现在没有货。", note: "" },
    { id: "h19", pack: "chain", en: "schedule", say: "SKED-jool", ipa: "/ˈskedʒuːl/", zh: "安排；进度表", ex: "The schedule has changed.", exzh: "安排改了。", note: "" },
    { id: "h20", pack: "chain", en: "goods", say: "goodz", ipa: "/ɡʊdz/", zh: "货物", ex: "The goods are ready.", exzh: "货已经备好。", note: "goods 是复数概念，后面用 are。" },

    { id: "p1", pack: "phrase", en: "on time", say: "on TIME", ipa: "", zh: "准时", ex: "Please be on time.", exzh: "请准时。", note: "" },
    { id: "p2", pack: "phrase", en: "as soon as possible", say: "az SOON az POS-ə-bəl", ipa: "", zh: "尽快", ex: "Please reply as soon as possible.", exzh: "请尽快回复。", note: "缩写 ASAP 邮件里常见，口语先说全称。" },
    { id: "p3", pack: "phrase", en: "a lot of", say: "ə lot əv", ipa: "", zh: "许多", ex: "I have a lot of homework.", exzh: "我有很多作业。", note: "" },
    { id: "p4", pack: "phrase", en: "good at", say: "good at", ipa: "", zh: "擅长", ex: "I want to be good at English.", exzh: "我想把英语学好。", note: "整块是 be good at。现在还不行，可以说 I am not good at English yet。" },
    { id: "p5", pack: "phrase", en: "look forward to", say: "look FOR-wərd to", ipa: "", zh: "期待", ex: "I look forward to your reply.", exzh: "期待你的回复。", note: "to 后面接名词或动词 ing，不接原形。邮件结尾很常用。" },
    { id: "p6", pack: "phrase", en: "take part in", say: "take part in", ipa: "", zh: "参加", ex: "I want to take part in the English hour.", exzh: "我想参加英语辅导时间。", note: "" },
    { id: "p7", pack: "phrase", en: "at least", say: "at LEAST", ipa: "", zh: "至少", ex: "Practice at least 15 minutes.", exzh: "至少练习 15 分钟。", note: "" },
    { id: "p8", pack: "phrase", en: "because of", say: "be-KOZ əv", ipa: "", zh: "因为（后接名词）", ex: "The delay is because of the weather.", exzh: "延误是因为天气。", note: "because of + 名词；because + 一整句。" },
    { id: "p9", pack: "phrase", en: "according to", say: "ə-KOR-ding to", ipa: "", zh: "根据", ex: "According to the schedule, it arrives on Friday.", exzh: "根据安排，周五到。", note: "" },
    { id: "p10", pack: "phrase", en: "in charge of", say: "in CHARJ əv", ipa: "", zh: "负责", ex: "Mr. Li is in charge of the warehouse.", exzh: "李老师负责仓库。", note: "" },
    { id: "p11", pack: "phrase", en: "interested in", say: "IN-trə-stəd in", ipa: "", zh: "对……感兴趣", ex: "I am interested in logistics.", exzh: "我对物流感兴趣。", note: "整块是 be interested in。" },
    { id: "p12", pack: "phrase", en: "write down", say: "ryt DOWN", ipa: "", zh: "写下", ex: "Please write down the word.", exzh: "请把这个词写下来。", note: "代词要放中间：write it down。" },
    { id: "p13", pack: "phrase", en: "catch up with", say: "kach up with", ipa: "", zh: "赶上；补上", ex: "I will catch up with the lessons.", exzh: "我会把课补上。", note: "" },
    { id: "p14", pack: "phrase", en: "ask for leave", say: "ask for leev", ipa: "", zh: "请假", ex: "May I ask for leave tomorrow?", exzh: "我明天可以请假吗？", note: "不要写成 ask leave。leave 在这里是名词“假”。" },

    { id: "b1", pack: "blevel", en: "important", say: "im-POR-tənt", ipa: "/ɪmˈpɔːrtənt/", zh: "重要的", ex: "This word is important.", exzh: "这个词很重要。", note: "" },
    { id: "b2", pack: "blevel", en: "different", say: "DIF-rənt", ipa: "/ˈdɪfrənt/", zh: "不同的", ex: "This order is different.", exzh: "这份订单不一样。", note: "" },
    { id: "b3", pack: "blevel", en: "possible", say: "POS-ə-bəl", ipa: "/ˈpɑːsəbl/", zh: "可能的", ex: "Is it possible?", exzh: "可以吗？有可能吗？", note: "" },
    { id: "b4", pack: "blevel", en: "necessary", say: "NES-ə-ser-ee", ipa: "/ˈnesəseri/", zh: "必要的", ex: "It is necessary to check.", exzh: "检查是必要的。", note: "" },
    { id: "b5", pack: "blevel", en: "information", say: "in-fər-MAY-shən", ipa: "/ˌɪnfərˈmeɪʃn/", zh: "信息", ex: "I need more information.", exzh: "我需要更多信息。", note: "不可数，不说 an information，说 some information。" },
    { id: "b6", pack: "blevel", en: "experience", say: "ik-SPEER-ee-əns", ipa: "/ɪkˈspɪriəns/", zh: "经验；经历", ex: "I have no work experience.", exzh: "我没有工作经验。", note: "" },
    { id: "b7", pack: "blevel", en: "problem", say: "PROB-ləm", ipa: "/ˈprɑːbləm/", zh: "问题；麻烦", ex: "We have a problem.", exzh: "我们有个问题。", note: "" },
    { id: "b8", pack: "blevel", en: "result", say: "rə-ZULT", ipa: "/rɪˈzʌlt/", zh: "结果", ex: "The result is good.", exzh: "结果不错。", note: "" },
    { id: "b9", pack: "blevel", en: "improve", say: "im-PROOV", ipa: "/ɪmˈpruːv/", zh: "提高", ex: "I want to improve my English.", exzh: "我想提高英语。", note: "" },
    { id: "b10", pack: "blevel", en: "prepare", say: "prə-PAIR", ipa: "/prɪˈper/", zh: "准备", ex: "Please prepare for the exam.", exzh: "请准备考试。", note: "prepare for + 事情。" },
    { id: "b11", pack: "blevel", en: "finish", say: "FIN-ish", ipa: "/ˈfɪnɪʃ/", zh: "完成", ex: "I will finish it tonight.", exzh: "我今晚做完。", note: "" },
    { id: "b12", pack: "blevel", en: "practice", say: "PRAK-tis", ipa: "/ˈpræktɪs/", zh: "练习", ex: "Practice a little every day.", exzh: "每天练一点。", note: "作动词时，英式也写成 practise。先认 practice。" },
    { id: "b13", pack: "blevel", en: "decide", say: "də-SYD", ipa: "/dɪˈsaɪd/", zh: "决定", ex: "I can't decide.", exzh: "我定不下来。", note: "" },
    { id: "b14", pack: "blevel", en: "suggest", say: "səg-JEST", ipa: "/səˈdʒest/", zh: "建议", ex: "I suggest we check again.", exzh: "我建议再核对一次。", note: "" },
    { id: "b15", pack: "blevel", en: "agree", say: "ə-GREE", ipa: "/əˈɡriː/", zh: "同意", ex: "I agree with you.", exzh: "我同意你。", note: "agree with + 人。" },
    { id: "b16", pack: "blevel", en: "require", say: "rə-KWYR", ipa: "/rɪˈkwaɪər/", zh: "要求", ex: "The job requires English.", exzh: "这份工作要求会英语。", note: "" },
    { id: "b17", pack: "blevel", en: "provide", say: "prə-VYD", ipa: "/prəˈvaɪd/", zh: "提供", ex: "We can provide the goods.", exzh: "我们可以供货。", note: "" },
    { id: "b18", pack: "blevel", en: "attention", say: "ə-TEN-shən", ipa: "/əˈtenʃn/", zh: "注意", ex: "Pay attention, please.", exzh: "请注意。", note: "上课老师常说 Pay attention。" },
    { id: "b19", pack: "blevel", en: "receive", say: "rə-SEEV", ipa: "/rɪˈsiːv/", zh: "收到", ex: "We received your email.", exzh: "我们收到你的邮件了。", note: "拼写是 ei，不是 ie。" },
    { id: "b20", pack: "blevel", en: "success", say: "sək-SESS", ipa: "/səkˈses/", zh: "成功", ex: "Small practice is a start.", exzh: "每天一点练习，就是开始。", note: "" }
  ];

  const lessons = [
    {
      id: "be",
      level: "入门",
      title: "be 动词：am / is / are",
      minutes: 8,
      summary: "中文里“是”有时感觉被省掉了。英文里表示“是”，be 不能丢，而且要跟着主语变。",
      points: [
        "I 用 am。",
        "he / she / it / 一个人或一件东西，用 is。",
        "you / we / they / 两个人以上，用 are。",
        "否定加 not：isn't = is not，aren't = are not。",
        "疑问把 am / is / are 放到主语前面：Are you a freshman?"
      ],
      use: "老师问 Who is absent? 你可以答 He is absent. 点名时说 I am here.",
      examples: [
        { en: "I am a freshman.", zh: "我是一名大一新生。" },
        { en: "She is my classmate.", zh: "她是我的同学。" },
        { en: "They are in the classroom.", zh: "他们在教室里。" }
      ],
      quiz: [
        { id: "be1", stem: "I ______ a first-year student.", options: ["am", "is", "are", "be"], answer: 0, explain: "I 后面用 am。first-year student 就是大一学生，和 freshman 差不多。" },
        { id: "be2", stem: "My classmate ______ from Yangzhou.", options: ["am", "is", "are", "be"], answer: 1, explain: "classmate 是一个人，用 is。" },
        { id: "be3", stem: "They ______ in the library.", options: ["am", "is", "are", "be"], answer: 2, explain: "they 是复数，用 are。" },
        { id: "be4", stem: "______ you a freshman?", options: ["Am", "Is", "Are", "Do"], answer: 2, explain: "you 搭配 are。这句是把 are 提前做成疑问句。" }
      ]
    },
    {
      id: "present",
      level: "入门",
      title: "一般现在时",
      minutes: 8,
      summary: "说习惯、作息、事实，用一般现在时。最容易错的是 he / she 后面的动词。",
      points: [
        "I / you / we / they + 动词原形：I live in the dormitory.",
        "he / she / it + 动词加 s 或 es：She studies in the library.",
        "否定和疑问要借 do / does，后面的动词回到原形。",
        "He does not like long words. 不要写成 He doesn't likes。",
        "every day / every evening 是习惯，用现在时，不用过去时。"
      ],
      use: "介绍自己：I live in the dormitory. I practice English every day.",
      examples: [
        { en: "I practice English every day.", zh: "我每天练英语。" },
        { en: "She studies in the library every evening.", zh: "她每天晚上在图书馆学习。" },
        { en: "He does not understand this word.", zh: "他不懂这个词。" }
      ],
      quiz: [
        { id: "pr1", stem: "She ______ in the library every evening.", options: ["study", "studies", "studying", "studied"], answer: 1, explain: "every evening 是习惯。she 是第三人称，study 改成 studies。" },
        { id: "pr2", stem: "We ______ English for 15 minutes every day.", options: ["practices", "practice", "practiced", "practicing"], answer: 1, explain: "we 用动词原形 practice。" },
        { id: "pr3", stem: "He ______ not like long words.", options: ["do", "does", "is", "did"], answer: 1, explain: "he 的否定借 does。完整说法是 He does not like long words." },
        { id: "pr4", stem: "______ she live in the dormitory?", options: ["Do", "Does", "Is", "Are"], answer: 1, explain: "live 是实义动词，she 用 Does。不要说 Is she live。" }
      ]
    },
    {
      id: "questions",
      level: "入门",
      title: "怎么提问",
      minutes: 8,
      summary: "不会提问，课上就只能干坐着。先把语序记准：疑问词在最前，be 或 do 紧跟在后面。",
      points: [
        "句中有 am / is / are，疑问就把它提前：Are you late?",
        "普通动词用 Do / Does + 主语 + 原形：Do you understand?",
        "What / Where / When / Why / How 放在最前面。",
        "语序是 Why are you late? 不是 Why you are late?",
        "课上整句背：Could you say that again?"
      ],
      use: "没听清页码就问 Which page? 不会拼就问 How do you spell it?",
      examples: [
        { en: "How do you spell it?", zh: "这个怎么拼？" },
        { en: "Where is the classroom?", zh: "教室在哪里？" },
        { en: "Why are you late?", zh: "你为什么迟到？" }
      ],
      quiz: [
        { id: "q1", stem: "______ do you spell this word?", options: ["How", "What", "Where", "Who"], answer: 0, explain: "问方式用 How。How do you spell it? 是课上保命句。" },
        { id: "q2", stem: "Where ______ the classroom?", options: ["is", "are", "do", "does"], answer: 0, explain: "classroom 是单数，用 is。Where is the classroom?" },
        { id: "q3", stem: "Why ______ you late?", options: ["are", "do", "is", "did"], answer: 0, explain: "late 前面需要 be。Why are you late? 不要说 Why you are late?" },
        { id: "q4", stem: "______ you understand?", options: ["Are", "Do", "Is", "Have"], answer: 1, explain: "understand 是实义动词，疑问用 Do you understand?" }
      ]
    },
    {
      id: "there",
      level: "基础",
      title: "there be：某地有",
      minutes: 7,
      summary: "there is / there are 表示“某地存在什么”。“我拥有”用 have，不要混。",
      points: [
        "There is + 单数或不可数：There is a library on campus.",
        "There are + 复数：There are two broken packages.",
        "就近原则：There is a pen and two books. 先看到 a pen，用 is。",
        "我有一支笔：I have a pen. 不是 I there have a pen.",
        "否定：There isn't any milk. 否定句用 any，不用 some。"
      ],
      use: "介绍校园：There is a canteen near the dormitory.",
      examples: [
        { en: "There is a library on campus.", zh: "校园里有一座图书馆。" },
        { en: "There are two broken packages.", zh: "有两个破了的包裹。" },
        { en: "I have a question.", zh: "我有一个问题。" }
      ],
      quiz: [
        { id: "tb1", stem: "There ______ a library on campus.", options: ["is", "are", "be", "have"], answer: 0, explain: "a library 是单数，There is。" },
        { id: "tb2", stem: "There ______ two broken packages.", options: ["is", "are", "be", "has"], answer: 1, explain: "two packages 是复数，There are。" },
        { id: "tb3", stem: "I ______ a question.", options: ["there", "have", "has", "am"], answer: 1, explain: "“我拥有一个问题”用 have。I have a question." },
        { id: "tb4", stem: "There isn't ______ milk in the fridge.", options: ["many", "some", "any", "a"], answer: 2, explain: "否定句用 any。milk 不可数，不能用 many，也不能用 a milk。" }
      ]
    },
    {
      id: "past",
      level: "基础",
      title: "一般过去时",
      minutes: 9,
      summary: "昨天、上周、刚才，用过去时。规则变化加 ed，少数高频词要单独记。",
      points: [
        "yesterday / last night / this morning（已经过去）常用过去时。",
        "规则动词加 ed：check → checked，arrive → arrived。",
        "先记这 8 个：go-went, have-had, do-did, see-saw, come-came, get-got, is-was, are-were。",
        "否定用 didn't + 原形：I didn't finish it. 不要写 didn't finished。",
        "疑问用 Did + 主语 + 原形：Did you go to class?"
      ],
      use: "解释缺课：I was sick yesterday. I didn't come to class.",
      examples: [
        { en: "We had an English class yesterday.", zh: "我们昨天有英语课。" },
        { en: "She went to the canteen this morning.", zh: "她今天早上去了食堂。" },
        { en: "I did not finish my homework last night.", zh: "我昨晚没做完作业。" }
      ],
      quiz: [
        { id: "pa1", stem: "We ______ an English class yesterday.", options: ["have", "has", "had", "having"], answer: 2, explain: "yesterday 用过去时。have 的过去式是 had。" },
        { id: "pa2", stem: "She ______ to the canteen this morning.", options: ["go", "goes", "went", "gone"], answer: 2, explain: "this morning 如果已经过去，用 went。go 的过去式是 went。" },
        { id: "pa3", stem: "I ______ not finish my homework last night.", options: ["do", "did", "was", "am"], answer: 1, explain: "过去的否定借 did，后面 finish 用原形。" },
        { id: "pa4", stem: "They ______ absent yesterday.", options: ["is", "are", "was", "were"], answer: 3, explain: "they 的过去 be 是 were。He was absent. They were absent." }
      ]
    },
    {
      id: "future",
      level: "基础",
      title: "一般将来时",
      minutes: 7,
      summary: "明天、下周、打算去做，用 will 或 be going to。will 后面永远是动词原形。",
      points: [
        "will + 原形，不分人称：I will go. She will go. 没有 wills。",
        "否定是 will not，缩写 won't。",
        "be going to 表示打算：I am going to practice tonight.",
        "tomorrow / next week / next Monday 是将来的标志。",
        "if 从句里不用 will：If it rains, the delivery will be late."
      ],
      use: "回客户：The goods will arrive on Monday.",
      examples: [
        { en: "The shipment will arrive next Monday.", zh: "这批货下周一到。" },
        { en: "I am going to write the words down.", zh: "我打算把这些词写下来。" },
        { en: "She will send an email tonight.", zh: "她今晚会发邮件。" }
      ],
      quiz: [
        { id: "fu1", stem: "The shipment ______ arrive next Monday.", options: ["will", "is", "are", "did"], answer: 0, explain: "next Monday 是将来。will arrive，will 后面用原形。" },
        { id: "fu2", stem: "I ______ going to practice tonight.", options: ["am", "is", "are", "will"], answer: 0, explain: "I 用 am。I am going to practice tonight." },
        { id: "fu3", stem: "She will ______ an email tonight.", options: ["sends", "send", "sent", "sending"], answer: 1, explain: "will 后面用原形 send，不要加 s。" },
        { id: "fu4", stem: "We ______ have an exam next week.", options: ["will", "are", "did", "had"], answer: 0, explain: "next week 用 will have。have an exam 是“有一场考试”。" }
      ]
    },
    {
      id: "modal",
      level: "基础",
      title: "can / must / should",
      minutes: 7,
      summary: "这几个词后面都加动词原形，不加 to，也不加 s。语气不同。",
      points: [
        "can 能、可以；can't 不能、不会。",
        "must 必须；mustn't 不准。",
        "should 应该，语气比 must 软。",
        "May I ...? 比 Can I ...? 更礼貌，问老师时用 May。",
        "后面是原形：You should check. 不是 You should to check."
      ],
      use: "问老师：May I ask a question? 提醒自己：I should write it down.",
      examples: [
        { en: "You should check the quality first.", zh: "你应该先检查质量。" },
        { en: "Sorry, I can't follow you.", zh: "对不起，我跟不上。" },
        { en: "May I ask a question?", zh: "我可以问个问题吗？" }
      ],
      quiz: [
        { id: "mo1", stem: "You ______ check the quality first.", options: ["should", "are", "have", "do"], answer: 0, explain: "“应该”用 should。should check，中间不要 to。" },
        { id: "mo2", stem: "Sorry, I ______ follow you.", options: ["can't", "am not", "don't", "haven't"], answer: 0, explain: "跟不上、听不懂，用 can't follow。这句课上很有用。" },
        { id: "mo3", stem: "You must ______ the contract.", options: ["read", "to read", "reading", "reads"], answer: 0, explain: "must 后面用动词原形 read。" },
        { id: "mo4", stem: "______ I ask a question?", options: ["May", "Do", "Am", "Have"], answer: 0, explain: "请求许可，对老师说 May I ...? 最合适。" }
      ]
    },
    {
      id: "link",
      level: "基础",
      title: "because、if、when",
      minutes: 8,
      summary: "中文可以说“因为……所以……”。英文里 because 和 so 不要同时用。",
      points: [
        "because + 一整句原因：I am absent because I am sick.",
        "because of + 名词：because of the weather。",
        "有 because 就不要再加 so。",
        "if 从句说将来的条件，动词用一般现在时：If it rains, we will wait.",
        "when 也一样：When the goods arrive, please call me."
      ],
      use: "请假原因：I cannot come tomorrow because I have a fever.",
      examples: [
        { en: "I cannot come because I am sick.", zh: "我来不了，因为我病了。" },
        { en: "If it rains, the delivery may be late.", zh: "如果下雨，交货可能会晚。" },
        { en: "The delay is because of the weather.", zh: "延误是因为天气。" }
      ],
      quiz: [
        { id: "li1", stem: "I cannot come tomorrow ______ I am sick.", options: ["but", "because", "so", "or"], answer: 1, explain: "后面是原因，用 because。不要写 because ... so ..." },
        { id: "li2", stem: "If the supplier ______ late, tell me.", options: ["is", "will is", "are", "be"], answer: 0, explain: "if 从句里用一般现在时 is 表示将来的条件。" },
        { id: "li3", stem: "The delay is because ______ the weather.", options: ["of", "for", "to", "with"], answer: 0, explain: "because of + 名词。weather 是名词。" },
        { id: "li4", stem: "哪一句是对的？", options: ["Because I was ill, so I was absent.", "I was absent because I was ill.", "I was absent so because I was ill.", "Because I was ill, but I was absent."], answer: 1, explain: "because 和 so 只能留一个。I was absent because I was ill. 是对的。" }
      ]
    },
    {
      id: "perfect",
      level: "进阶",
      title: "现在完成时：已经做了",
      minutes: 8,
      summary: "have / has + 过去分词。表示已经发生，而且和现在有关系。入门阶段先认，不必硬造长句。",
      points: [
        "I / you / we / they + have；he / she / it + has。",
        "过去分词先记：finished, arrived, done, gone, seen, sent。",
        "The goods have arrived. 货已经到了（现在在了）。",
        "疑问：Has the shipment arrived?",
        "不要和过去时打架：yesterday 多用过去时；already / yet / just 常见完成时。"
      ],
      use: "回邮件：We have received your order. 我们已经收到订单。",
      examples: [
        { en: "The goods have arrived.", zh: "货已经到了。" },
        { en: "She has finished her homework.", zh: "她已经做完作业。" },
        { en: "We have received your email.", zh: "我们已收到你的邮件。" }
      ],
      quiz: [
        { id: "pf1", stem: "The goods ______ arrived.", options: ["have", "has", "are", "did"], answer: 0, explain: "goods 按复数看，用 have arrived。" },
        { id: "pf2", stem: "She ______ finished her homework.", options: ["have", "has", "is", "did"], answer: 1, explain: "she 用 has。has finished。" },
        { id: "pf3", stem: "I have ______ the email.", options: ["send", "sent", "sended", "sending"], answer: 1, explain: "have 后面用过去分词 sent。send 的过去分词不是 sended。" },
        { id: "pf4", stem: "______ the shipment arrived?", options: ["Has", "Have", "Did", "Is"], answer: 0, explain: "shipment 是单数，Has the shipment arrived?" }
      ]
    },
    {
      id: "passive",
      level: "进阶",
      title: "被动：东西被怎样了",
      minutes: 8,
      summary: "重点在货、包裹、邮件，不在谁做的，就用被动：be + 过去分词。",
      points: [
        "现在：is / are + 过去分词。The goods are checked every morning.",
        "过去：was / were + 过去分词。The package was broken.",
        "复数用 are / were：Two packages were broken.",
        "先认这些过去分词：broken, checked, sent, delayed, received。",
        "The goods were delayed. 货被延误了。不要写成 The goods delayed."
      ],
      use: "反映货损：Two packages were broken when they arrived.",
      examples: [
        { en: "Two packages were broken.", zh: "有两个包裹破了。" },
        { en: "The goods are checked every morning.", zh: "货物每天早上都会被检查。" },
        { en: "The email was sent yesterday.", zh: "邮件昨天发出去了。" }
      ],
      quiz: [
        { id: "pv1", stem: "Two packages ______ broken when they arrived.", options: ["was", "were", "is", "be"], answer: 1, explain: "two packages 是复数，过去用 were broken。" },
        { id: "pv2", stem: "The goods ______ checked every morning.", options: ["is", "are", "was", "be"], answer: 1, explain: "goods 用 are。every morning 是习惯，用现在被动 are checked。" },
        { id: "pv3", stem: "The email was ______ yesterday.", options: ["send", "sent", "sended", "sending"], answer: 1, explain: "was 后面用过去分词 sent。" },
        { id: "pv4", stem: "“货被延误了”哪句对？", options: ["The goods delayed.", "The goods were delayed.", "The goods was delay.", "The goods delaying."], answer: 1, explain: "货是被延误的，用 were delayed。goods 不和 was 搭配。" }
      ]
    }
  ];

  const listen = [
    { id: "ls1", stem: "Sorry, I am late.", options: ["对不起，我迟到了。", "对不起，我很累。", "请再说一遍。", "我不会。"], answer: 0, explain: "late 是迟到。整句先背下来，进教室就能用。" },
    { id: "ls2", stem: "Could you speak more slowly?", options: ["你能大点声吗？", "你能说慢一点吗？", "你能写下来吗？", "你能帮我吗？"], answer: 1, explain: "slowly 是慢地。speak more slowly = 说得再慢一点。" },
    { id: "ls3", stem: "The shipment will arrive on Friday.", options: ["这批货周五到。", "这批货周五走。", "周五没有货。", "周五考试。"], answer: 0, explain: "will arrive 是将要到达。on Friday 是在周五。" },
    { id: "ls4", stem: "Please check the inventory.", options: ["请核对库存。", "请写请假条。", "请打开书。", "请去食堂。"], answer: 0, explain: "inventory 是库存。check 是核对、检查。" },
    { id: "ls5", stem: "I don't understand this word.", options: ["我不喜欢这个词。", "我不懂这个词。", "请拼这个词。", "这个词很重要。"], answer: 1, explain: "don't understand = 不明白。课上听不懂就说这句。" },
    { id: "ls6", stem: "May I ask for leave tomorrow?", options: ["我明天可以请假吗？", "我明天有考试吗？", "我明天去图书馆吗？", "请明天交作业。"], answer: 0, explain: "ask for leave 是请假。May I 是礼貌请求。" },
    { id: "ls7", stem: "The customer wants it as soon as possible.", options: ["客户想取消订单。", "客户希望尽快拿到。", "客户在仓库里。", "客户不会英语。"], answer: 1, explain: "as soon as possible 是尽快。wants it 这里的 it 指货。" },
    { id: "ls8", stem: "Open your book to page 12.", options: ["把书合上。", "把书翻到第 12 页。", "第 12 题不用做。", "12 点上课。"], answer: 1, explain: "open your book 打开书。page 12 读作 page twelve。" },
    { id: "ls9", stem: "Two packages are broken.", options: ["有两个包裹破了。", "有两个订单。", "价格太高。", "仓库关门了。"], answer: 0, explain: "package 是包裹。broken 是破了的。are 因为 two。" },
    { id: "ls10", stem: "My major is supply chain operations.", options: ["我的专业是英语。", "我的专业是供应链运营。", "我住在常州。", "我是老师。"], answer: 1, explain: "major 是专业。supply chain operations 是供应链运营。" },
    { id: "ls11", stem: "We have a lot of homework tonight.", options: ["今晚没作业。", "今晚作业很多。", "今晚去食堂。", "今晚没课。"], answer: 1, explain: "a lot of 是许多。homework 是作业，不可数。" },
    { id: "ls12", stem: "Mr. Li is in charge of the warehouse.", options: ["李先生负责仓库。", "李先生在食堂。", "李先生迟到了。", "李先生是新生。"], answer: 0, explain: "in charge of 是负责。warehouse 是仓库。" }
  ];

  const choices = [
    { id: "ex1", stem: "The price of the order ______ too high.", options: ["is", "are", "be", "am"], answer: 0, explain: "price 是单数，用 is。别被 order 干扰。" },
    { id: "ex2", stem: "Please send the goods as soon as ______.", options: ["possible", "possibly", "possibility", "can"], answer: 0, explain: "as soon as possible 是固定搭配，意思是尽快。" },
    { id: "ex3", stem: "I look forward to ______ from you.", options: ["hear", "hearing", "heard", "hears"], answer: 1, explain: "look forward to 里的 to 是介词，后面用 hearing。B 级常考。" },
    { id: "ex4", stem: "Who is ______ this shipment?", options: ["in charge of", "in charge", "charge of", "according"], answer: 0, explain: "负责某事是 be in charge of。of 不能丢。" },
    { id: "ex5", stem: "You should ______ the quantity first.", options: ["check", "to check", "checking", "checked"], answer: 0, explain: "should 后面用动词原形，不加 to。" },
    { id: "ex6", stem: "The supplier ______ the wrong quantity yesterday.", options: ["sends", "send", "sent", "sending"], answer: 2, explain: "yesterday 用过去时。send 的过去式是 sent。" },
    { id: "ex7", stem: "If it ______ tomorrow, the delivery may be late.", options: ["rain", "rains", "will rain", "raining"], answer: 1, explain: "if 从句用一般现在时 rains 表示将来的条件。" },
    { id: "ex8", stem: "There ______ any milk in the fridge.", options: ["isn't", "aren't", "don't", "hasn't"], answer: 0, explain: "milk 不可数，There isn't any milk." },
    { id: "ex9", stem: "Could you speak more ______?", options: ["slow", "slowly", "slower", "slowest"], answer: 1, explain: "修饰 speak 用副词 slowly。想说“更慢”是 more slowly。" },
    { id: "ex10", stem: "We need ______ the contract.", options: ["read", "to read", "reading", "reads"], answer: 1, explain: "need to do something：需要做某事。" },
    { id: "ex11", stem: "The customer asked us ______ the date.", options: ["confirm", "to confirm", "confirming", "confirmed"], answer: 1, explain: "ask sb. to do sth. 请某人做某事。" },
    { id: "ex12", stem: "I have ______ my homework.", options: ["finish", "finished", "finishing", "finishes"], answer: 1, explain: "have 后面用过去分词 finished。已经做完。" },
    { id: "ex13", stem: "The packages ______ broken.", options: ["was", "were", "is", "be"], answer: 1, explain: "packages 是复数，were broken。" },
    { id: "ex14", stem: "______ you at the meeting yesterday?", options: ["Were", "Did", "Are", "Was"], answer: 0, explain: "you 的过去 be 是 were。Were you at the meeting?" },
    { id: "ex15", stem: "This word is important. Please ______.", options: ["write down it", "write it down", "wrote it down", "write it"], answer: 1, explain: "代词 it 放在 write 和 down 中间：write it down。" },
    { id: "ex16", stem: "My English is not very good, ______ I practice every day.", options: ["because", "but", "so", "or"], answer: 1, explain: "前后是转折，用 but。因为差，所以练，那要用 so 或 because，不能两个都用，这里语义是转折。" },
    { id: "ex17", stem: "According ______ the schedule, the goods arrive on Friday.", options: ["to", "with", "for", "of"], answer: 0, explain: "according to 是根据。" },
    { id: "ex18", stem: "He ______ absent because he was sick.", options: ["is", "was", "were", "be"], answer: 1, explain: "he 的过去 be 是 was。原因从句里 was sick 也是过去。" }
  ];

  const translations = [
    { id: "tr1", stem: "I am sorry I am late.", options: ["对不起，我迟到了。", "对不起，我很累。", "请再说一遍。", "我不会这道题。"], answer: 0, explain: "sorry 对不起，late 迟到。两句之间省了 that 也常见。" },
    { id: "tr2", stem: "Please send the goods as soon as possible.", options: ["请把货退回去。", "请尽快把货发出去。", "请确认价格。", "仓库里没有货。"], answer: 1, explain: "send the goods 把货发出去。as soon as possible 尽快。" },
    { id: "tr3", stem: "Could you speak more slowly?", options: ["你能大点声吗？", "你能说慢一点吗？", "你能写下来吗？", "你能帮我吗？"], answer: 1, explain: "这是课上最值得背的一句。Could you 比 Can you 更客气。" },
    { id: "tr4", stem: "The shipment will arrive next Monday.", options: ["这批货上周一到了。", "这批货下周一到。", "这批货不来了。", "请下周一再订。"], answer: 1, explain: "will arrive 是将要到。next Monday 下周一。上周一是 last Monday。" },
    { id: "tr5", stem: "I don't understand this word.", options: ["我不认识这个人。", "我不喜欢这个词。", "我不懂这个词。", "请拼一下这个词。"], answer: 2, explain: "word 是词。不懂就说这句，然后可以再加 How do you spell it?" },
    { id: "tr6", stem: "We have received your order.", options: ["我们取消了你的订单。", "我们已经收到你的订单。", "请你重新下单。", "订单数量错了。"], answer: 1, explain: "have received 是已经收到。邮件里很常见。" }
  ];

  const matchSets = [
    {
      id: "m1",
      title: "供应链词匹配",
      prompt: "选出与英文对应的中文。",
      items: [
        { en: "warehouse", answer: "仓库" },
        { en: "supplier", answer: "供应商" },
        { en: "inventory", answer: "库存" },
        { en: "on time", answer: "准时" },
        { en: "as soon as possible", answer: "尽快" }
      ],
      options: ["仓库", "供应商", "库存", "准时", "尽快", "质量"]
    },
    {
      id: "m2",
      title: "校园词匹配",
      prompt: "选出与英文对应的中文。",
      items: [
        { en: "freshman", answer: "大一新生" },
        { en: "assignment", answer: "作业" },
        { en: "absent", answer: "缺席" },
        { en: "canteen", answer: "食堂" },
        { en: "timetable", answer: "课表" }
      ],
      options: ["大一新生", "作业", "缺席", "食堂", "课表", "考试"]
    }
  ];

  const readings = [
    {
      id: "r1",
      title: "参观仓库",
      text: "Last Friday, our class visited a small warehouse in Changzhou. The manager showed us the inventory list. Most goods were ready, but one order was delayed because the supplier sent the wrong quantity. The manager said, \"Always check the quantity and the quality.\" We wrote it down. It was a useful lesson for supply chain students.",
      zh: "上周五，我们班去了常州的一个小仓库。经理给我们看了库存单。大部分货是齐的，但有一份订单延误了，因为供应商发错了数量。经理说：“每次都要核对数量和质量。”我们写了下来。对供应链专业的学生来说，这一课很有用。",
      questions: [
        { stem: "Where did the class go?", options: ["A library", "A warehouse", "A canteen", "A hospital"], answer: 1, explain: "第一句 visited a small warehouse。go 的地方是仓库。" },
        { stem: "Why was one order delayed?", options: ["The weather was bad.", "The students were late.", "The supplier sent the wrong quantity.", "The manager was absent."], answer: 2, explain: "because the supplier sent the wrong quantity。数量发错了。" },
        { stem: "What should people always check?", options: ["The timetable and the homework", "The quantity and the quality", "The price and the weather", "The classroom and the dormitory"], answer: 1, explain: "经理原话：check the quantity and the quality。" }
      ]
    },
    {
      id: "r2",
      title: "英语课上的一句",
      text: "Our English class starts at 8:00 on Monday. Many students are afraid to speak. The teacher says, \"You can say: Sorry, I don't understand.\" Li Wei wrote the sentence down. He practiced it after class. Now he can ask the teacher to speak slowly.",
      zh: "我们的英语课周一 8 点开始。很多学生不敢开口。老师说：“你可以讲：Sorry, I don't understand.” 李伟把这句话写了下来。他课后练了。现在他能请老师说慢一点。",
      questions: [
        { stem: "When does the class start?", options: ["At 8:00 on Monday", "At 7:00 on Friday", "In the evening", "On Sunday"], answer: 0, explain: "starts at 8:00 on Monday。" },
        { stem: "What are many students afraid to do?", options: ["Eat in the canteen", "Speak English", "Go to the warehouse", "Write their names"], answer: 1, explain: "afraid to speak。不敢说。" },
        { stem: "What can Li Wei do now?", options: ["Teach the class", "Ask the teacher to speak slowly", "Check the inventory", "Write a contract"], answer: 1, explain: "最后一句 ask the teacher to speak slowly。" }
      ]
    }
  ];

  const paragraph = {
    en: "Please check the quantity and the quality before you send the goods. If there is a problem, tell us as soon as possible. We hope the shipment will arrive on time.",
    zh: "发货前请核对数量和质量。如果有问题，请尽快告诉我们。我们希望这批货能准时到达。",
    notes: [
      "before you send the goods：在你发货之前。",
      "if there is a problem：如果有问题。there is 不要写成 have。",
      "on time 是准时，in time 更偏“来得及”。这里用 on time。"
    ]
  };

  const clozes = [
    { id: "cl1", before: "I ", after: " a freshman.", answers: ["am"], hint: "是（I）", explain: "I 用 am。" },
    { id: "cl2", before: "She ", after: " in the library every evening.", answers: ["studies", "study"], hint: "学习（she，习惯）", explain: "更准确是 studies。如果填了 study，记住 she 后面通常要加 s。" },
    { id: "cl3", before: "The goods ", after: " in the warehouse.", answers: ["are"], hint: "在（goods）", explain: "goods 用 are。" },
    { id: "cl4", before: "Please send them as soon as ", after: ".", answers: ["possible"], hint: "尽快里的那个词", explain: "as soon as possible。" },
    { id: "cl5", before: "I don't ", after: " this word.", answers: ["understand", "know"], hint: "懂 / 认识", explain: "understand 和 know 这里都可以。课上更推荐 I don't understand." }
  ];

  const dialogues = [
    {
      id: "class",
      title: "听不懂就问",
      scene: "老师语速快，你没跟上。先道歉，再请对方重复。",
      lines: [
        { role: "Teacher", en: "Open your books to page 12.", zh: "把书翻到第 12 页。" },
        { role: "You", en: "Sorry, could you say that again, please?", zh: "对不起，请您再说一遍好吗？" },
        { role: "Teacher", en: "Page 12. Page twelve.", zh: "第 12 页。" },
        { role: "You", en: "Thank you. What does this word mean?", zh: "谢谢。这个词是什么意思？" },
        { role: "Teacher", en: "It means \"order\". Please write it down.", zh: "它的意思是“订单”。请写下来。" },
        { role: "You", en: "I see. Thank you.", zh: "我明白了。谢谢。" }
      ]
    },
    {
      id: "canteen",
      title: "食堂点餐",
      scene: "句子短就够用。想说的菜名不会，就指着说 This one, please.",
      lines: [
        { role: "A", en: "What do you want for lunch?", zh: "午饭想吃什么？" },
        { role: "B", en: "I want rice and vegetables.", zh: "我要米饭和青菜。" },
        { role: "A", en: "Do you want soup?", zh: "要汤吗？" },
        { role: "B", en: "Yes, please.", zh: "要，谢谢。" },
        { role: "A", en: "Let's go to the canteen.", zh: "那我们去食堂吧。" }
      ]
    },
    {
      id: "leave",
      title: "向老师请假",
      scene: "先 Excuse me，再说原因。原因用 because，不要加 so。",
      lines: [
        { role: "You", en: "Excuse me, Mr. Wang. May I ask for leave tomorrow?", zh: "打扰一下，王老师。我明天可以请假吗？" },
        { role: "Teacher", en: "Why?", zh: "为什么？" },
        { role: "You", en: "I have a fever. I need to see a doctor.", zh: "我发烧了。我得去看医生。" },
        { role: "Teacher", en: "All right. Take care, and catch up with the lessons later.", zh: "好。照顾好自己，之后把课补上。" },
        { role: "You", en: "Thank you. I will.", zh: "谢谢。我会的。" }
      ]
    },
    {
      id: "order",
      title: "确认订单",
      scene: "供应链课上的对话。数字和日期要听清，没听清就问 Could you repeat the quantity?",
      lines: [
        { role: "You", en: "Hello, this is Li Wei. I want to confirm the order.", zh: "你好，我是李伟。我想确认订单。" },
        { role: "Supplier", en: "Sure. The quantity is 200 boxes.", zh: "好。数量是 200 箱。" },
        { role: "You", en: "Yes, 200 boxes. Please send them on Friday.", zh: "对，200 箱。请周五发出。" },
        { role: "Supplier", en: "We will send them on Friday.", zh: "我们周五发。" },
        { role: "You", en: "Thank you. Please send them on time.", zh: "谢谢。请准时发出。" }
      ]
    },
    {
      id: "damage",
      title: "到货有破损",
      scene: "先说事实，再说请求。不要一上来就吵架。",
      lines: [
        { role: "You", en: "The shipment arrived, but two packages are broken.", zh: "货到了，但有两个包裹破了。" },
        { role: "Supplier", en: "I'm sorry. We will check the problem.", zh: "对不起。我们会查这个问题。" },
        { role: "You", en: "Please send new ones as soon as possible.", zh: "请尽快补发新的。" },
        { role: "Supplier", en: "Sure. We will send them tomorrow.", zh: "好。我们明天发。" },
        { role: "You", en: "Thank you.", zh: "谢谢。" }
      ]
    }
  ];

  const writings = [
    {
      id: "w-leave",
      title: "请假条",
      scene: "你明天发烧，不能上课。给王老师写一张很短的请假条。",
      parts: [
        { t: "Dear Mr. Wang,\nI am sorry that I cannot come to class " },
        { b: "tomorrow", hint: "明天", answers: ["tomorrow"] },
        { t: " because I have a fever. I would like to ask for one day's " },
        { b: "leave", hint: "假", answers: ["leave"] },
        { t: ". I will catch up with the lessons after I come back.\nThank you.\n" },
        { b: "Li Wei", hint: "你的名字，先用 Li Wei 也行", answers: ["li wei", "liwei"], loose: true },
        { t: "" }
      ],
      model: "Dear Mr. Wang,\nI am sorry that I cannot come to class tomorrow because I have a fever. I would like to ask for one day's leave. I will catch up with the lessons after I come back.\nThank you.\nLi Wei",
      zh: "王老师：\n对不起，我明天不能来上课，因为我发烧了。我想请一天假。回来之后我会把课补上。\n谢谢。\n李伟",
      notes: ["开头 Dear + 老师姓，不要写 Dear Teacher Wang。", "because 后面写原因，不要再加 so。", "ask for leave 是请假，不是 ask a leave。"]
    },
    {
      id: "w-notice",
      title: "通知",
      scene: "学生会通知：本周四晚 7 点，206 教室，英语答疑，欢迎大一同学，请准时。",
      parts: [
        { t: "NOTICE\nThe English help hour is at 7 p.m. this " },
        { b: "Thursday", hint: "星期四", answers: ["thursday"] },
        { t: " in Classroom 206. All freshmen are " },
        { b: "welcome", hint: "欢迎", answers: ["welcome"] },
        { t: ". Please be " },
        { b: "on time", hint: "准时（两个词）", answers: ["on time"] },
        { t: ".\nStudent Union" }
      ],
      model: "NOTICE\nThe English help hour is at 7 p.m. this Thursday in Classroom 206. All freshmen are welcome. Please be on time.\nStudent Union",
      zh: "通知\n英语答疑时间定于本周四晚 7 点，地点 206 教室。欢迎所有大一同学。请准时。\n学生会",
      notes: ["NOTICE 单独一行，表示“通知”。", "7 p.m. 是晚上 7 点。上午用 a.m.", "on time 不要写成 on the time。"]
    },
    {
      id: "w-mail",
      title: "确认发货的邮件",
      scene: "给供应商张先生写三句：确认订单，数量 200 箱，请周五发出并准时到达。",
      parts: [
        { t: "Dear Mr. Zhang,\nI am writing to " },
        { b: "confirm", hint: "确认", answers: ["confirm"] },
        { t: " the order. The quantity is 200 boxes. Please send them on Friday and make sure they arrive " },
        { b: "on time", hint: "准时", answers: ["on time"] },
        { t: ".\nThank you.\nLi Wei" }
      ],
      model: "Dear Mr. Zhang,\nI am writing to confirm the order. The quantity is 200 boxes. Please send them on Friday and make sure they arrive on time.\nThank you.\nLi Wei",
      zh: "张先生：\n我写信是为了确认订单。数量是 200 箱。请周五发出，并确保准时到达。\n谢谢。\n李伟",
      notes: ["I am writing to ... 是邮件里很稳的开头。", "quantity 是数量，quality 是质量，别写反。", "make sure 是“确保”。"]
    }
  ];

  const sos = [
    {
      id: "lost",
      title: "听不懂",
      items: [
        { en: "Sorry, I don't understand.", zh: "对不起，我不懂。", when: "完全没听懂时，先说这句。说完可以停一下，等老师重复。" },
        { en: "Could you say that again, please?", zh: "请您再说一遍好吗？", when: "听见声音了，但没听清。比干坐着强。" },
        { en: "Could you speak more slowly?", zh: "您能说慢一点吗？", when: "老师语速太快。slowly 不要说成 slow。" },
        { en: "How do you spell it?", zh: "这个怎么拼？", when: "想记下来，但不会拼。老师通常会在黑板上写。" },
        { en: "What does this word mean?", zh: "这个词是什么意思？", when: "词听见了，意思不知道。" },
        { en: "Which page?", zh: "哪一页？", when: "只没听清页码。短，不丢人。" }
      ]
    },
    {
      id: "help",
      title: "需要帮忙",
      items: [
        { en: "Can you help me, please?", zh: "请帮我一下好吗？", when: "找同学帮忙。对老师可以说 Could you help me, please?" },
        { en: "May I ask a question?", zh: "我可以问个问题吗？", when: "想打断老师之前，先问这句。" },
        { en: "May I go to the restroom?", zh: "我可以去一下洗手间吗？", when: "restroom 比 toilet 更适合在教室说。" },
        { en: "I forgot my homework.", zh: "我忘带作业了。", when: "诚实说。下一句可以补 I will bring it tomorrow." },
        { en: "May I ask for leave tomorrow?", zh: "我明天可以请假吗？", when: "口头请假。正式一点再补一张请假条。" },
        { en: "I don't know.", zh: "我不知道。", when: "被点名不会时，这句比沉默好。说完可以加 Could you help me?" }
      ]
    },
    {
      id: "polite",
      title: "礼貌",
      items: [
        { en: "Excuse me.", zh: "打扰一下。", when: "叫老师、从别人座位前过，先说这句。" },
        { en: "I'm sorry I'm late.", zh: "对不起，我迟到了。", when: "进门就说，然后尽快坐下。不必长篇解释。" },
        { en: "Thank you.", zh: "谢谢。", when: "老师重复了一遍、借到笔、别人让路，都要说。" },
        { en: "Nice to meet you.", zh: "很高兴认识你。", when: "第一次见面。对方说完，你可以说 Nice to meet you, too." },
        { en: "My English is not very good.", zh: "我英语不太好。", when: "可以诚实说，但不要停在这里。马上接一句请求，比如 Could you speak slowly?" },
        { en: "Please wait a moment.", zh: "请稍等。", when: "你在找笔、翻书、看手机里的词。" }
      ]
    },
    {
      id: "time",
      title: "时间课表",
      items: [
        { en: "What time is it?", zh: "现在几点？", when: "问时间。" },
        { en: "Class begins at 8:00.", zh: "八点开始上课。", when: "8:00 读作 eight o'clock。" },
        { en: "It's half past eight.", zh: "现在八点半。", when: "half past + 点钟 = ……点半。" },
        { en: "I have English on Monday morning.", zh: "我周一上午有英语课。", when: "on Monday 用 on，不用 in Monday。" },
        { en: "Monday, Tuesday, Wednesday, Thursday, Friday.", zh: "周一到周五。", when: "课表词。Saturday 周六，Sunday 周日。" },
        { en: "See you tomorrow.", zh: "明天见。", when: "下课道别。更短的是 See you." }
      ]
    }
  ];

  const places = {
    "扬州": "Yangzhou",
    "常州": "Changzhou",
    "南京": "Nanjing",
    "无锡": "Wuxi",
    "苏州": "Suzhou",
    "镇江": "Zhenjiang",
    "泰州": "Taizhou",
    "南通": "Nantong",
    "徐州": "Xuzhou",
    "盐城": "Yancheng",
    "淮安": "Huaian",
    "连云港": "Lianyungang",
    "宿迁": "Suqian",
    "上海": "Shanghai",
    "北京": "Beijing"
  };

  const majors = {
    "供应链运营": "supply chain operations",
    "机械制造": "mechanical engineering",
    "电气自动化": "electrical engineering",
    "计算机": "computer science",
    "商务": "business",
    "电子商务": "e-commerce",
    "物流": "logistics"
  };

  root.TUTOR = {
    school, packs, words, lessons, listen, choices, translations,
    matchSets, readings, paragraph, clozes, dialogues, writings, sos, places, majors
  };
})(typeof window !== "undefined" ? window : globalThis);
