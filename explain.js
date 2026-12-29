/* 离线查词 / 语法。只讲有把握的规则，不会的词不编意思。 */
(function (root) {
  function createExplainer(T) {
    const extra = [
      ["open", "打开", "OH-pən", ""],
      ["close", "关上", "klohz", ""],
      ["read", "读", "reed", "过去式还是 read，但读音变成 red。"],
      ["write", "写", "ryt", ""],
      ["listen", "听", "LIS-ən", "听某人、听某物用 listen to。"],
      ["speak", "说；讲话", "speek", "说某种语言、说得慢，用 speak：speak English，speak slowly。"],
      ["say", "说", "say", "后面跟说的内容：say it again。"],
      ["tell", "告诉", "tel", "常跟人：tell me。"],
      ["ask", "问；请求", "ask", ""],
      ["answer", "回答", "AN-sər", ""],
      ["know", "知道", "noh", ""],
      ["think", "认为；想", "think", ""],
      ["want", "想要", "wont", "want to + 动词原形。"],
      ["need", "需要", "need", "need to + 动词原形。"],
      ["like", "喜欢", "lyk", ""],
      ["have", "有；已经", "hav", "I / you / we / they 用 have。表示“已经”时是 have + 过去分词。"],
      ["has", "有；已经（他/她/它）", "haz", "he / she / it 用 has，不用 have。"],
      ["get", "得到；变得", "get", ""],
      ["make", "制作；使得", "mayk", ""],
      ["take", "拿；花费", "tayk", ""],
      ["give", "给", "giv", ""],
      ["see", "看见；见面", "see", "see a doctor 是看医生。see you tomorrow 是明天见。"],
      ["look", "看", "look", "看某处用 look at。"],
      ["watch", "看（持续地）", "wotch", "watch a video 是看视频。"],
      ["come", "来", "kum", ""],
      ["go", "去", "goh", ""],
      ["work", "工作", "wurk", "作名词时不可数：I have work tonight. 一份工作说 a job。"],
      ["study", "学习", "STUD-ee", "he / she 用 studies。"],
      ["learn", "学习；学会", "lurn", ""],
      ["start", "开始", "start", ""],
      ["stop", "停止", "stop", ""],
      ["begin", "开始", "be-GIN", ""],
      ["use", "使用", "yooz", ""],
      ["try", "尝试", "try", ""],
      ["hope", "希望", "hohp", ""],
      ["wait", "等待", "wayt", "等待某人用 wait for。"],
      ["live", "住", "liv", ""],
      ["leave", "离开；假", "leev", "请假是 ask for leave，不是 ask leave。"],
      ["meet", "见面；遇见", "meet", ""],
      ["call", "打电话；叫做", "kawl", ""],
      ["email", "电子邮件", "EE-mayl", ""],
      ["reply", "回复", "rə-PLY", "I look forward to your reply. 期待你的回复。"],
      ["message", "消息", "MES-ij", ""],
      ["meeting", "会议", "MEE-ting", ""],
      ["manager", "经理", "MAN-ə-jər", ""],
      ["student", "学生", "STOO-dənt", ""],
      ["class", "课；班级", "klas", ""],
      ["today", "今天", "tə-DAY", ""],
      ["tomorrow", "明天", "tə-MOR-oh", ""],
      ["yesterday", "昨天", "YES-tər-day", ""],
      ["morning", "早上", "MOR-ning", "in the morning。某一天的早上用 on：on Monday morning。"],
      ["afternoon", "下午", "af-tər-NOON", ""],
      ["evening", "晚上", "EEV-ning", ""],
      ["night", "夜里", "nyt", "at night。"],
      ["week", "周", "week", ""],
      ["Monday", "周一", "MUN-day", "星期前用 on：on Monday。"],
      ["Tuesday", "周二", "TOOZ-day", ""],
      ["Wednesday", "周三", "WENZ-day", ""],
      ["Thursday", "周四", "THURZ-day", ""],
      ["Friday", "周五", "FRY-day", ""],
      ["Saturday", "周六", "SAT-ər-day", ""],
      ["Sunday", "周日", "SUN-day", ""],
      ["now", "现在", "now", ""],
      ["here", "这里", "heer", ""],
      ["there", "那里", "thair", "there is / there are 另有“有”的意思，不要和“那里”看混。"],
      ["this", "这个", "this", ""],
      ["that", "那个", "that", ""],
      ["these", "这些", "theez", ""],
      ["those", "那些", "thohz", ""],
      ["what", "什么", "wut", ""],
      ["where", "哪里", "wair", ""],
      ["when", "什么时候；当……时", "wen", ""],
      ["why", "为什么", "wy", "Why are you late? 不要说 Why you are late?"],
      ["how", "怎么", "how", ""],
      ["who", "谁", "hoo", ""],
      ["which", "哪一个", "wich", ""],
      ["and", "和", "and", ""],
      ["or", "或者", "or", ""],
      ["but", "但是", "but", ""],
      ["because", "因为", "be-KOZ", "后面接一整句。不要和 so 同时用。"],
      ["if", "如果", "if", "if 从句说将来的事，动词用一般现在时：If it rains, we will wait."],
      ["so", "所以", "soh", "和 because 二选一。"],
      ["not", "不", "not", ""],
      ["very", "非常", "VER-ee", ""],
      ["too", "太；也", "too", "too high 是太高。"],
      ["also", "也", "AWL-soh", ""],
      ["only", "只", "OHN-lee", ""],
      ["just", "刚刚；只是", "just", ""],
      ["already", "已经", "awl-RED-ee", ""],
      ["with", "和……一起；带有", "with", ""],
      ["without", "没有", "with-OUT", ""],
      ["for", "为了；给", "for", ""],
      ["from", "从", "from", ""],
      ["to", "到；向", "too", "look forward to 里的 to 是介词，后面用动词 ing。"],
      ["of", "……的", "əv", ""],
      ["in", "在……里面", "in", "月、年、上午/下午用 in。某一天用 on。钟点用 at。"],
      ["on", "在……上面；在某一天", "on", "on Monday，on the desk。"],
      ["at", "在（钟点、小地点）", "at", "at 8:00，at the door。"],
      ["about", "关于", "ə-BOUT", ""],
      ["before", "在……之前", "be-FOR", ""],
      ["after", "在……之后", "AF-tər", ""],
      ["good", "好的", "good", ""],
      ["bad", "坏的", "bad", ""],
      ["new", "新的", "noo", ""],
      ["old", "旧的；年长的", "ohld", ""],
      ["early", "早的", "ER-lee", ""],
      ["happy", "高兴的", "HAP-ee", ""],
      ["free", "有空的；免费的", "free", ""],
      ["ready", "准备好的", "RED-ee", ""],
      ["wrong", "错的", "rong", ""],
      ["right", "对的", "ryt", ""],
      ["same", "相同的", "saym", ""],
      ["next", "下一个", "next", "next Monday 是下周一。"],
      ["last", "上一个；最后的", "last", "last Monday 是上周一。"],
      ["first", "第一", "first", ""],
      ["many", "许多（可数）", "MEN-ee", "many books。不可数不要用 many。"],
      ["much", "许多（不可数）", "much", "much water。homework 不可数。"],
      ["some", "一些", "sum", "肯定句常用 some。"],
      ["any", "任何", "EN-ee", "疑问句和否定句常用 any。"],
      ["a", "一个", "ə", ""],
      ["an", "一个", "ən", "下一个词读音以元音开头时用 an：an apple，an email。"],
      ["the", "这个；那个（特指）", "thə", "双方都知道是哪一个时用 the。"],
      ["my", "我的", "my", ""],
      ["your", "你的", "yor", ""],
      ["his", "他的", "hiz", ""],
      ["her", "她的", "hur", ""],
      ["our", "我们的", "our", ""],
      ["their", "他们的", "thair", ""],
      ["we", "我们", "wee", ""],
      ["they", "他们", "thay", ""],
      ["she", "她", "shee", ""],
      ["he", "他", "hee", ""],
      ["it", "它", "it", ""],
      ["I", "我", "I", "永远大写。后面用 am。"],
      ["you", "你；你们", "yoo", "后面用 are。"],
      ["am", "是（我）", "am", "只和 I 搭配。"],
      ["is", "是", "iz", "he / she / it / 单数用 is。"],
      ["are", "是", "ar", "you / we / they / 复数用 are。"],
      ["was", "是（过去）", "wuz", "I / he / she / it 的过去用 was。"],
      ["were", "是（过去）", "wur", "you / we / they 的过去用 were。"],
      ["be", "是（原形）", "bee", "will be，can be。不要单独说 I be。"],
      ["do", "做；帮助提问", "doo", "I / you / we / they 的疑问和否定用 do。"],
      ["does", "做（他/她/它）", "duz", "he / she / it 用 does，后面动词回到原形。"],
      ["did", "做了（过去）", "did", "过去的疑问和否定用 did，后面动词用原形。"],
      ["will", "将要", "wil", "后面加动词原形，没有 wills。"],
      ["can", "能；可以", "kan", "后面加原形，不加 to，不加 s。"],
      ["could", "能（更客气或过去）", "kood", "Could you ...? 比 Can you ...? 更客气。"],
      ["may", "可以", "may", "对老师说 May I ...? 最合适。"],
      ["must", "必须", "must", "后面加原形。"],
      ["should", "应该", "shood", "后面加原形，不要 should to。"],
      ["had", "有过；已经（过去）", "had", "have 的过去式。"],
      ["don't", "不", "dohnt", "do not。I / you / we / they 用。he / she / it 不要用 don't。"],
      ["doesn't", "不", "DUZ-ənt", "does not。he / she / it 用。"],
      ["didn't", "没有（过去）", "DID-ənt", "did not。后面动词用原形：didn't go，不是 didn't went。"],
      ["can't", "不能", "kant", "cannot。"],
      ["won't", "不会；将不", "wohnt", "will not。"],
      ["I'm", "我是", "I am", "I am 的缩写。"],
      ["it's", "它是", "its", "it is。注意 its 没有撇号时是“它的”。"],
      ["that's", "那是", "thats", "that is。"],
      ["what's", "是什么", "wuts", "what is。"],
      ["there's", "有", "thairz", "there is。后面接单数。"],
      ["let's", "让我们", "lets", "let us。"],
      ["box", "箱子；盒子", "boks", "复数 boxes。"],
      ["number", "数字；号码", "NUM-bər", ""],
      ["date", "日期", "dayt", ""],
      ["time", "时间", "tym", "on time 是准时，是另一个搭配。"],
      ["name", "名字", "naym", ""],
      ["friend", "朋友", "frend", ""],
      ["home", "家", "hohm", ""],
      ["school", "学校", "skool", ""],
      ["English", "英语", "ING-glish", ""],
      ["everyone", "每个人；大家", "EV-ree-wun", ""],
      ["all", "所有", "awl", ""],
      ["always", "总是", "AWL-wayz", ""],
      ["often", "经常", "OF-ən", ""],
      ["usually", "通常", "YOO-zhoo-ə-lee", ""],
      ["never", "从不", "NEV-ər", ""],
      ["every", "每一个", "EV-ree", ""],
      ["more", "更多", "mor", "更慢是 more slowly，不是 more slow。"],
      ["people", "人们", "PEE-pəl", "people 当复数看：people are。"],
      ["money", "钱", "MUN-ee", "不可数。"],
      ["buy", "买", "by", ""],
      ["sell", "卖", "sel", ""],
      ["show", "给……看；表明", "shoh", ""],
      ["visit", "参观；拜访", "VIZ-it", ""],
      ["useful", "有用的", "YOOS-fəl", ""],
      ["afraid", "害怕的", "ə-FRAYD", "afraid to speak 不敢说。"],
      ["sure", "确定的", "shoor", ""],
      ["bring", "带来", "bring", ""],
      ["forget", "忘记", "fər-GET", ""],
      ["remember", "记得", "rə-MEM-bər", ""],
      ["borrow", "借入", "BOR-oh", "May I borrow a pen? 我能借一支笔吗？"],
      ["lend", "借出", "lend", "Can you lend me a pen? 你能把笔借我吗？"],
      ["find", "找到", "fynd", ""],
      ["follow", "跟上", "FOL-oh", "I can't follow you. 我跟不上你说的。"],
      ["twelve", "十二", "twelv", "page 12 读作 page twelve。"],
      ["hundred", "百", "HUN-drəd", ""],
      ["doctor", "医生", "DOK-tər", ""],
      ["hospital", "医院", "HOS-pi-təl", ""],
      ["water", "水", "WAW-tər", "不可数。"],
      ["food", "食物", "food", ""],
      ["lunch", "午饭", "lunch", ""],
      ["breakfast", "早饭", "BREK-fəst", ""],
      ["dinner", "晚饭", "DIN-ər", ""],
      ["hungry", "饿的", "HUNG-gree", ""],
      ["tired", "累的", "ty-ərd", ""],
      ["busy", "忙的", "BIZ-ee", ""],
      ["sick", "病的", "sik", ""],
      ["ill", "生病的", "il", "I was ill. 我病了。和 sick 差不多。"],
      ["hear", "听见", "heer", ""],
      ["fever", "发烧", "FEE-vər", "I have a fever. 我发烧了。"],
      ["cheap", "便宜的", "cheep", ""],
      ["expensive", "贵的", "ik-SPEN-siv", ""],
      ["pay", "支付", "pay", "pay attention 是注意。"],
      ["cost", "花费；成本", "kost", ""],
      ["change", "改变；零钱", "chaynj", ""],
      ["keep", "保持", "keep", ""],
      ["put", "放", "put", "过去式还是 put。"],
      ["back", "回来；后面", "bak", ""],
      ["near", "在附近", "neer", ""],
      ["both", "两者都", "bohth", ""],
      ["other", "其他的", "UTH-ər", ""],
      ["another", "另一个", "ə-NUTH-ər", ""],
      ["something", "某事", "SUM-thing", ""],
      ["nothing", "没什么", "NUTH-ing", ""],
      ["dear", "亲爱的（书信开头）", "deer", "Dear Mr. Wang, 是给王老师写信的开头。"],
      ["welcome", "欢迎", "WEL-kəm", "You are welcome. 也可以回答“不客气”。"],
      ["notice", "通知", "NOH-tis", "通知标题常单独写 NOTICE。"],
      ["broken", "破了的", "BROH-kən", "The package is broken. 或 was broken。"],
      ["delayed", "延误的", "də-LAYD", "The goods were delayed. 货被延误了。"],
      ["sent", "发送了", "sent", "send 的过去式和过去分词。"],
      ["finished", "完成了的", "FIN-isht", ""],
      ["received", "收到了的", "rə-SEEVD", ""],
      ["arrived", "到达了的", "ə-RYVD", ""],
      ["gone", "去了", "gon", "go 的过去分词。"],
      ["done", "做完了", "dun", "do 的过去分词。"],
      ["written", "写下的", "RIT-ən", "write 的过去分词。"],
      ["job", "一份工作", "job", "可数。a job。工作这件事用 work。"],
      ["hour", "小时", "our", "h 不发音，所以说 an hour。"],
      ["minute", "分钟", "MIN-it", ""],
      ["clock", "钟", "klok", ""],
      ["o'clock", "……点钟", "ə-KLOK", "at 8 o'clock 八点整。"],
      ["half", "一半", "haf", "half past eight 八点半。"],
      ["floor", "楼层；地板", "flor", "on the third floor 在三楼。"],
      ["door", "门", "dor", ""],
      ["desk", "书桌", "desk", ""],
      ["bag", "包", "bag", ""],
      ["list", "清单", "list", ""],
      ["problem", "问题", "PROB-ləm", ""],
      ["really", "真正地", "REE-ə-lee", ""],
      ["still", "仍然", "stil", ""],
      ["again", "再一次", "ə-GEN", ""],
      ["please", "请", "pleez", ""],
      ["hello", "你好", "heh-LOH", ""],
      ["hi", "嗨", "hy", ""],
      ["bye", "再见", "by", ""],
      ["goodbye", "再见", "good-BY", ""],
      ["ok", "好的", "oh-KAY", ""],
      ["okay", "好的", "oh-KAY", ""],
      ["yes", "是的", "yes", ""],
      ["no", "不", "noh", ""],
      ["thanks", "谢谢", "thanks", ""],
      ["thank", "感谢", "thank", "Thank you."]
    ];

    const irregular = {
      go: ["went", "gone"],
      have: ["had", "had"],
      do: ["did", "done"],
      be: ["was/were", "been"],
      see: ["saw", "seen"],
      come: ["came", "come"],
      get: ["got", "got"],
      make: ["made", "made"],
      send: ["sent", "sent"],
      write: ["wrote", "written"],
      speak: ["spoke", "spoken"],
      take: ["took", "taken"],
      give: ["gave", "given"],
      know: ["knew", "known"],
      think: ["thought", "thought"],
      say: ["said", "said"],
      tell: ["told", "told"],
      buy: ["bought", "bought"],
      meet: ["met", "met"],
      leave: ["left", "left"],
      feel: ["felt", "felt"],
      find: ["found", "found"],
      eat: ["ate", "eaten"],
      drink: ["drank", "drunk"],
      begin: ["began", "begun"],
      break: ["broke", "broken"],
      bring: ["brought", "brought"],
      forget: ["forgot", "forgotten"],
      understand: ["understood", "understood"],
      pay: ["paid", "paid"],
      mean: ["meant", "meant"],
      lose: ["lost", "lost"],
      teach: ["taught", "taught"],
      read: ["read", "read"],
      put: ["put", "put"],
      cost: ["cost", "cost"]
    };

    const topics = [
      { id: "be", keys: ["be动词", "be 动词", "为什么用is", "为什么用 is", "什么时候用is", "什么时候用 is", "为什么用are", "为什么用 are", "为什么用am", "为什么用 am", "am is are", "主谓一致"], title: "什么时候用 am / is / are", answer: "表示“是”，跟着主语变。I 用 am。he / she / it / 一个人或一件东西用 is。you / we / they / 两个人以上用 are。否定加 not。疑问把 be 提前：Are you a freshman?", lessonId: "be" },
      { id: "present", keys: ["一般现在", "第三人称", "动词加s", "动词加 s", "为什么加s", "为什么加 s", "does"], title: "一般现在时", answer: "说习惯和事实用一般现在时。I / you / we / they + 动词原形。he / she / it + 动词加 s 或 es。否定和疑问借 do / does，后面动词回到原形：He does not like. 不要写 doesn't likes。", lessonId: "present" },
      { id: "questions", keys: ["怎么提问", "疑问句", "语序", "why you are", "怎么问"], title: "怎么提问", answer: "有 am / is / are，就把它提前。普通动词用 Do / Does + 主语 + 原形。What / Where / Why / How 放最前面，后面仍是疑问语序：Why are you late? 不是 Why you are late?", lessonId: "questions" },
      { id: "there", keys: ["there be", "there is", "there are", "某地有"], title: "there be", answer: "某地有什么，用 there is（单数或不可数）或 there are（复数）。我拥有用 have：I have a pen. 不要说 there have。", lessonId: "there" },
      { id: "past", keys: ["过去式", "过去时", "一般过去", "yesterday", "不规则"], title: "一般过去时", answer: "昨天、上周、刚才用过去时。否定用 didn't + 原形，不要 didn't went。先记：go-went，have-had，do-did，see-saw，come-came，get-got，is-was，are-were。", lessonId: "past" },
      { id: "future", keys: ["将来时", "一般将来", "will", "be going to", "going to"], title: "一般将来时", answer: "tomorrow / next week 用 will + 动词原形。will 不分人称，没有 wills。打算做可以说 I am going to ...。", lessonId: "future" },
      { id: "modal", keys: ["情态动词", "can", "must", "should", "may i", "should to"], title: "can / must / should", answer: "这几个词后面都加动词原形，不加 to，不加 s。can 能，must 必须，should 应该。问老师用 May I ...?", lessonId: "modal" },
      { id: "link", keys: ["because", "because of", "if 从句", "为什么不能so", "因为所以"], title: "because、if、when", answer: "because 后面接一整句原因。because of 后面接名词。because 和 so 不要同时用。if 从句说将来，动词用一般现在时：If it rains, the delivery will be late.", lessonId: "link" },
      { id: "perfect", keys: ["完成时", "现在完成", "have done", "已经"], title: "现在完成时", answer: "have / has + 过去分词，表示已经发生，而且和现在有关。I / you / we / they 用 have，he / she / it 用 has。The goods have arrived. 货已经到了。", lessonId: "perfect" },
      { id: "passive", keys: ["被动", "被延误", "was broken", "were delayed"], title: "被动", answer: "重点在东西本身，用 be + 过去分词。The package was broken. Two packages were broken. 不要写成 The goods delayed.", lessonId: "passive" },
      { id: "prep", keys: ["介词", "in on at", "星期用什么", "on monday", "in monday"], title: "in / on / at", answer: "钟点用 at：at 8:00。某一天用 on：on Monday，on Friday morning。月、年、上午下午的笼统说法用 in：in the morning，in May。不要说 in Monday。", lessonId: "" }
    ];

    const pairs = [
      ["quantity", "quality", "quantity 是数量，quality 是质量。发货前两个都要核对。记法：quantity 里有 n，想成 number；quality 想成好不好。"],
      ["say", "speak", "say 后面跟内容：say it again。speak 强调开口说或说某种语言：speak English，speak slowly。"],
      ["say", "tell", "tell 常跟人：tell me。say 常跟内容：say this word。"],
      ["speak", "talk", "speak 更偏“发言、说某种语言”。talk 更偏互相交谈：talk to a classmate。课上请老师说慢一点，用 speak slowly。"],
      ["in", "on", "in 用在月、年、上午/下午：in the morning。on 用在某一天：on Monday。钟点用 at：at 8:00。"],
      ["because", "so", "because 和 so 不要写在同一句里。I was absent because I was ill. 或 I was ill, so I was absent. 两句都对，不能合成 Because I was ill, so I was absent."],
      ["because", "because of", "because 后面接一整句：because I am sick。because of 后面接名词：because of the weather。"],
      ["borrow", "lend", "borrow 是借入：May I borrow a pen? lend 是借出：Can you lend me a pen?"],
      ["do", "does", "do 用于 I / you / we / they。does 用于 he / she / it。后面的实义动词都用原形。"],
      ["much", "many", "many 修饰可数复数：many books。much 修饰不可数：much water。homework 不可数，说 a lot of homework 更稳。"],
      ["some", "any", "肯定句常用 some。疑问和否定常用 any：There isn't any milk. Do you have any questions?"],
      ["a", "an", "都是“一个”。看读音，不看字母。读音以元音开头用 an：an apple，an hour。hour 的 h 不发音。"],
      ["job", "work", "job 是一份工作，可数：a job。work 是工作这件事，通常不可数，也可以作动词：I work in a warehouse."],
      ["listen", "hear", "listen 是去听：listen to the teacher。hear 是听见，不一定是故意的。"],
      ["look", "see", "look 是把目光投向：look at the board。see 是看见。看医生是 see a doctor。"],
      ["watch", "see", "watch 是盯着看一段时间：watch a video。see 是看见，或见面：see you tomorrow。"],
      ["on time", "in time", "on time 是准时，按约定的点到。in time 是来得及。交货、上课说准时，用 on time。"],
      ["ship", "shipment", "shipment 是一批货、一次运输。邮件和订单里写 shipment 更常见。"],
      ["its", "it's", "it's = it is，它是。its 没有撇号，是“它的”。"]
    ];

    const zhHow = [
      { keys: ["听不懂", "没听懂", "不明白"], en: "Sorry, I don't understand.", zh: "对不起，我不懂。", when: "完全没听懂时先说这句。" },
      { keys: ["再说一遍", "说一遍", "没听清", "重复一下"], en: "Could you say that again, please?", zh: "请您再说一遍好吗？", when: "听见声音了，但没听清。" },
      { keys: ["说慢", "慢一点", "说太快", "语速"], en: "Could you speak more slowly?", zh: "您能说慢一点吗？", when: "老师语速太快。" },
      { keys: ["怎么拼", "怎么拼写"], en: "How do you spell it?", zh: "这个怎么拼？", when: "想记下来但不会拼。" },
      { keys: ["什么意思", "啥意思"], en: "What does this word mean?", zh: "这个词是什么意思？", when: "如果问的是某一个词，把英文词打在前面，比如：order 什么意思。" },
      { keys: ["请假"], en: "May I ask for leave tomorrow?", zh: "我明天可以请假吗？", when: "口头请假。正式一点再写请假条。" },
      { keys: ["迟到"], en: "Sorry, I am late.", zh: "对不起，我迟到了。", when: "进门就说，然后坐下。" },
      { keys: ["厕所", "洗手间", "卫生间"], en: "May I go to the restroom?", zh: "我可以去一下洗手间吗？", when: "在教室里用 restroom 比较合适。" },
      { keys: ["忘带作业", "没带作业", "作业忘"], en: "I forgot my homework.", zh: "我忘带作业了。", when: "下一句可以补 I will bring it tomorrow." },
      { keys: ["自我介绍", "介绍自己"], en: "I am a freshman. My English is not very good, but I practice a little every day.", zh: "我是大一新生。我英语不太好，但我会每天练一点。", when: "名字先说中文也行。全称校名在「听说」里，紧张时不必背。" },
      { keys: ["谢谢"], en: "Thank you.", zh: "谢谢。", when: "老师重复了一遍、借到东西，都要说。" },
      { keys: ["再见", "明天见"], en: "See you tomorrow.", zh: "明天见。", when: "更短可以说 See you." }
    ];

    const index = {};
    const reverse = {};

    function addEntry(entry) {
      const key = String(entry.en || "").toLowerCase();
      if (!key || index[key]) return;
      index[key] = entry;
    }

    (T.words || []).forEach(function (w) {
      addEntry({ en: w.en, zh: w.zh, say: w.say || "", ipa: w.ipa || "", ex: w.ex || "", exzh: w.exzh || "", note: w.note || "" });
    });
    extra.forEach(function (row) {
      addEntry({ en: row[0], zh: row[1], say: row[2] || "", ipa: "", ex: "", exzh: "", note: row[3] || "" });
    });

    Object.keys(irregular).forEach(function (base) {
      const forms = irregular[base];
      [forms[0], forms[1]].forEach(function (form) {
        String(form).split("/").forEach(function (one) {
          if (one && one !== base && !reverse[one]) reverse[one] = base;
        });
      });
    });

    function clean(q) {
      return String(q || "").replace(/\s+/g, " ").trim();
    }

    function hasChinese(q) {
      return /[\u4e00-\u9fff]/.test(q);
    }

    function englishWords(q) {
      return (String(q).match(/[A-Za-z][A-Za-z'-]*/g) || []).map(function (w) { return w.toLowerCase(); });
    }

    function stem(word) {
      const w = String(word || "").toLowerCase();
      if (reverse[w]) return reverse[w];
      const tries = [];
      if (w.length > 4 && w.endsWith("ies")) tries.push(w.slice(0, -3) + "y");
      if (w.length > 4 && w.endsWith("es")) tries.push(w.slice(0, -2));
      if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) tries.push(w.slice(0, -1));
      if (w.length > 5 && w.endsWith("ing")) {
        tries.push(w.slice(0, -3));
        tries.push(w.slice(0, -3) + "e");
      }
      if (w.length > 4 && w.endsWith("ied")) tries.push(w.slice(0, -3) + "y");
      if (w.length > 4 && w.endsWith("ed")) {
        tries.push(w.slice(0, -2));
        tries.push(w.slice(0, -1));
      }
      for (let i = 0; i < tries.length; i++) {
        if (index[tries[i]]) return tries[i];
      }
      return "";
    }

    function lookupToken(token) {
      const w = String(token || "").toLowerCase();
      if (!w) return null;
      if (index[w]) return index[w];
      const base = stem(w);
      if (base && index[base]) {
        const hit = index[base];
        const irr = irregular[base];
        let formNote = w + " 是 " + base + " 的变化形式。";
        if (irr && (irr[0] === w || String(irr[0]).indexOf(w) >= 0)) formNote = w + " 是 " + base + " 的过去式。";
        if (irr && (irr[1] === w || String(irr[1]).indexOf(w) >= 0)) formNote = w + " 是 " + base + " 的过去分词。";
        if (w.endsWith("s") && !reverse[w]) formNote = w + " 是 " + base + " 的第三人称单数，he / she / it 用这个形式。";
        return { en: hit.en, zh: hit.zh, say: hit.say, ipa: hit.ipa, ex: hit.ex, exzh: hit.exzh, note: formNote + (hit.note ? " " + hit.note : ""), surface: w };
      }
      return null;
    }

    function findPhrase(q) {
      const lower = q.toLowerCase();
      let best = "";
      Object.keys(index).forEach(function (key) {
        if (key.indexOf(" ") < 0) return;
        const padded = " " + lower.replace(/[^a-z\s']/g, " ") + " ";
        if (padded.indexOf(" " + key + " ") >= 0 && key.length > best.length) best = key;
      });
      return best ? index[best] : null;
    }

    function wordCard(hit) {
      const bullets = [];
      if (hit.say) bullets.push("读法：" + hit.say + (hit.ipa ? "  " + hit.ipa : "") + "。以朗读为准。");
      if (hit.note) bullets.push(hit.note);
      const base = hit.en.toLowerCase();
      if (irregular[base]) bullets.push("过去式 " + irregular[base][0] + "，过去分词 " + irregular[base][1] + "。");
      if (base === "is" || base === "am" || base === "are") bullets.push("I 用 am，单数用 is，you / we / they 用 are。");
      return {
        kicker: "单词",
        title: hit.surface || hit.en,
        subtitle: hit.zh,
        speak: hit.ex || hit.en,
        paragraphs: [],
        bullets: bullets,
        example: hit.ex ? { en: hit.ex, zh: hit.exzh } : null,
        lessonId: "",
        lessonLabel: ""
      };
    }

    function matchTopic(q) {
      const folded = q.toLowerCase().replace(/\s+/g, "");
      let best = null;
      let bestLen = 0;
      topics.forEach(function (topic) {
        topic.keys.forEach(function (key) {
          const k = key.toLowerCase().replace(/\s+/g, "");
          if (folded.indexOf(k) >= 0 && k.length > bestLen) {
            best = topic;
            bestLen = k.length;
          }
        });
      });
      return best;
    }

    function grammarCard(topic) {
      return {
        kicker: "语法",
        title: topic.title,
        subtitle: topic.answer,
        speak: "",
        paragraphs: [],
        bullets: [],
        example: null,
        lessonId: topic.lessonId,
        lessonLabel: topic.lessonId ? "去学这一关，有 4 道练习" : ""
      };
    }

    function matchPair(q) {
      const text = q.toLowerCase().replace(/的区别|有什么区别|区别|difference between|的不同/g, " ");
      const parts = text.split(/\s*(?:和|与|跟|and|vs\.?)\s*/);
      if (parts.length < 2) return null;
      const left = lookupToken(englishWords(parts[0]).slice(-1)[0] || parts[0].trim());
      const right = lookupToken(englishWords(parts[1])[0] || parts[1].trim());
      if (!left || !right) return null;
      const a = left.en.toLowerCase();
      const b = right.en.toLowerCase();
      let line = "";
      pairs.forEach(function (pair) {
        if ((pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a)) line = pair[2];
      });
      if (!line) line = left.en + " 是「" + left.zh + "」。" + right.en + " 是「" + right.zh + "」。不要互相替换。";
      return {
        kicker: "区别",
        title: left.en + " / " + right.en,
        subtitle: line,
        speak: left.en + ". " + right.en + ".",
        paragraphs: [],
        bullets: [left.en + "：" + left.zh, right.en + "：" + right.zh],
        example: null,
        lessonId: "",
        lessonLabel: ""
      };
    }

    function expand(sentence) {
      let s = " " + sentence.toLowerCase() + " ";
      const maps = [
        [/won't/g, "will not"],
        [/can't/g, "cannot"],
        [/don't/g, "do not"],
        [/doesn't/g, "does not"],
        [/didn't/g, "did not"],
        [/i'm/g, "i am"],
        [/it's/g, "it is"],
        [/he's/g, "he is"],
        [/she's/g, "she is"],
        [/we're/g, "we are"],
        [/they're/g, "they are"],
        [/that's/g, "that is"],
        [/what's/g, "what is"],
        [/there's/g, "there is"],
        [/let's/g, "let us"],
        [/i'll/g, "i will"],
        [/i've/g, "i have"]
      ];
      maps.forEach(function (pair) { s = s.replace(pair[0], pair[1]); });
      return s.replace(/\s+/g, " ").trim();
    }

    function analyze(original) {
      const raw = original.trim();
      const rawLower = raw.toLowerCase();
      const expanded = expand(raw);
      const tokens = expanded.replace(/[^a-z'\s-]/g, " ").split(/\s+/).filter(Boolean);
      const notes = [];
      const unknown = [];
      const gloss = [];

      function brief(zh) {
        return String(zh || "").split(/[；;（(]/)[0].replace(/……/g, "").trim();
      }
      let i = 0;
      while (i < tokens.length) {
        let phraseHit = null;
        let phraseLen = 0;
        for (let len = 4; len >= 2; len--) {
          const slice = tokens.slice(i, i + len).join(" ");
          if (index[slice]) {
            phraseHit = index[slice];
            phraseLen = len;
            break;
          }
        }
        if (phraseHit) {
          gloss.push(brief(phraseHit.zh));
          i += phraseLen;
          continue;
        }
        const token = tokens[i];
        const next = tokens[i + 1] || "";
        if (token === "the" || token === "a" || token === "an") {
          if (token !== "the") gloss.push("一个");
          i++;
          continue;
        }
        if (token === "there" && /^(is|are|was|were|have|has)$/.test(next)) {
          gloss.push("有");
          i += 2;
          continue;
        }
        if ((token === "on" || token === "in" || token === "at") && /^(monday|tuesday|wednesday|thursday|friday|saturday|sunday|morning|afternoon|evening|night)$/.test(next)) {
          gloss.push("在");
          i++;
          continue;
        }
        const hit = lookupToken(token);
        if (hit) gloss.push(brief(hit.zh));
        else if (/^\d+$/.test(token)) gloss.push(token);
        else {
          gloss.push(token);
          if (token.length > 1) unknown.push(token);
        }
        i++;
      }

      if (/\bbecause\b/.test(expanded) && /\bso\b/.test(expanded)) {
        notes.push("because 和 so 不要同时用。留一个就行：because I was ill，或 I was ill, so ...");
      }
      const beErrors = [
        [/\bi\s+is\b/, "I 后面用 am，不用 is。"],
        [/\bi\s+are\b/, "I 后面用 am，不用 are。"],
        [/\b(he|she|it)\s+am\b/, "he / she / it 用 is，不用 am。"],
        [/\b(he|she|it)\s+are\b/, "he / she / it 用 is，不用 are。"],
        [/\b(they|we|you)\s+is\b/, "they / we / you 用 are，不用 is。"],
        [/\b(they|we)\s+was\b/, "they / we 的过去 be 是 were，不是 was。"],
        [/\byou\s+was\b/, "you 的过去 be 是 were，不是 was。"],
        [/\b(he|she|it)\s+were\b/, "he / she / it 的过去 be 一般是 was。"],
        [/\bthere\s+(have|has)\b/, "“某地有”用 there is / there are，不用 there have。"],
        [/\bgoods\s+(is|was)\b/, "goods 当复数看，用 are / were。"],
        [/\bin\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/, "星期前面用 on，不用 in。例如 on Monday。"],
        [/\b(should|must|can|could|may|will)\s+to\s+[a-z]+/, "should / must / can / will 后面直接加动词原形，不要加 to。"],
        [/\bask\s+leave\b/, "请假是 ask for leave，for 不能丢。"],
        [/\b(am|is|are|was|were)\s+agree\b/, "agree 前面不加 be。说 I agree. 不是 I am agree."]
      ];
      beErrors.forEach(function (pair) {
        if (pair[0].test(expanded) || pair[0].test(rawLower)) notes.push(pair[1]);
      });
      if (/\b(he|she|it)\s+do\s+not\b/.test(expanded) || /\b(he|she|it)\s+don't\b/.test(rawLower)) {
        notes.push("he / she / it 的否定用 doesn't，不用 don't。");
      }

      const aux = expanded.match(/\b(?:do|does|did)\s+not\s+([a-z]+)/);
      if (aux) {
        const verb = aux[1];
        const badBe = { am: 1, is: 1, are: 1, was: 1, were: 1, been: 1, does: 1, did: 1, has: 1, had: 1 };
        const base = stem(verb);
        if (badBe[verb]) notes.push("don't / doesn't / didn't 后面用动词原形，不要再加 be 或已经变过的形式。");
        else if (base && base !== verb) notes.push("这里用原形 " + base + "，不要用 " + verb + "。didn't go，不是 didn't went。");
      }

      for (let i = 0; i < tokens.length - 1; i++) {
        const subj = tokens[i];
        const next = tokens[i + 1];
        if (subj === "he" || subj === "she" || subj === "it") {
          if (["can", "could", "will", "would", "may", "must", "should", "is", "was", "has", "does", "did", "do", "not"].indexOf(next) >= 0) continue;
          if (["always", "often", "usually", "never", "also", "just", "still"].indexOf(next) >= 0) continue;
          const base = stem(next);
          const knownBase = index[next] && ["understand", "like", "want", "need", "live", "study", "work", "know", "think", "go", "come", "have", "do", "speak", "check", "arrive", "practice", "finish"].indexOf(next) >= 0;
          if (knownBase && !base) notes.push("he / she / it 后面的 " + next + " 通常要变化，比如 understands、likes、has、does。");
        }
        if ((subj === "i" || subj === "you" || subj === "we" || subj === "they") && stem(next) && stem(next) !== next && /s$/.test(next) && ["is", "was", "has", "does"].indexOf(next) < 0) {
          notes.push(subj + " 后面用原形 " + stem(next) + "，不要用 " + next + "。");
        }
      }

      const fwd = expanded.match(/\blook forward to\s+([a-z]+)/);
      if (fwd && ["hear", "see", "receive", "get", "go", "come", "send", "write", "reply", "meet"].indexOf(fwd[1]) >= 0) {
        notes.push("look forward to 后面用动词 ing，比如 hearing，不是 " + fwd[1] + "。");
      }

      const uniqueNotes = [];
      notes.forEach(function (n) { if (uniqueNotes.indexOf(n) < 0) uniqueNotes.push(n); });
      const uniqueUnknown = [];
      unknown.forEach(function (n) { if (uniqueUnknown.indexOf(n) < 0 && !lookupToken(n)) uniqueUnknown.push(n); });

      const bullets = uniqueNotes.slice();
      if (!uniqueNotes.length) bullets.push("这句里没有看到大一最常错的那几类：be 搭配、don't / doesn't、didn't 后面又变位、because 和 so 一起用。这不代表每个词都完美，只是这些坑先过了。");
      if (uniqueUnknown.length) bullets.push("这几个词我还没有收录，不编意思：" + uniqueUnknown.join("、") + "。");

      return {
        kicker: uniqueNotes.length ? "这句话可以改" : "这句话",
        title: raw,
        subtitle: gloss.join(" "),
        speak: raw,
        paragraphs: ["上面是词对词的大意，不是漂亮翻译。能看懂意思就够。"],
        bullets: bullets,
        example: null,
        lessonId: "",
        lessonLabel: ""
      };
    }

    function matchHow(q) {
      const folded = q.replace(/\s+/g, "");
      for (let i = 0; i < zhHow.length; i++) {
        const item = zhHow[i];
        for (let j = 0; j < item.keys.length; j++) {
          if (folded.indexOf(item.keys[j]) >= 0) return item;
        }
      }
      return null;
    }

    function howCard(item) {
      return {
        kicker: "可以这样说",
        title: item.en,
        subtitle: item.zh,
        speak: item.en,
        paragraphs: [],
        bullets: [item.when],
        example: null,
        lessonId: "",
        lessonLabel: ""
      };
    }

    function looksLikeSentence(q) {
      const words = englishWords(q);
      if (words.length >= 4) return true;
      if (/[.?!]/.test(q) && words.length >= 2) return true;
      if (/\b(am|is|are|was|were|do|does|did|don't|doesn't|didn't|will|can|could|must|should)\b/i.test(q) && words.length >= 2) return true;
      if (/对不对|有错|改一下|改错|这句/.test(q) && words.length >= 2) return true;
      return false;
    }

    function ask(query) {
      const q = clean(query);
      if (!q) {
        return { kicker: "问一问", title: "把词或句子放进来", subtitle: "可以查单词，也可以贴一句英文让我看常见错误。", speak: "", paragraphs: [], bullets: [], example: null, lessonId: "", lessonLabel: "" };
      }
      if (/和|与|跟|\band\b|\bvs\.?\b|区别/.test(q) && englishWords(q).length >= 1) {
        const diff = matchPair(q);
        if (diff && /和|与|跟|区别|\band\b|\bvs\.?\b/.test(q)) return diff;
      }
      const grammarish = /为什么|为啥|什么时候|怎么用|怎么变|语法|区别|何时/.test(q);
      if (grammarish) {
        const topic = matchTopic(q);
        if (topic) return grammarCard(topic);
      }
      const phrase = findPhrase(q);
      const words = englishWords(q);
      if (phrase && words.length <= phrase.en.split(" ").length + 1 && !looksLikeSentence(q)) return wordCard(phrase);
      if (words.length === 1 && !looksLikeSentence(q)) {
        const hit = lookupToken(words[0]);
        if (hit) return wordCard(hit);
        return { kicker: "还没收录", title: words[0], subtitle: "这个词我还讲不稳，不编一个中文意思给你。", speak: words[0], paragraphs: [], bullets: ["可以先点朗读，听读音。或者把所在的句子贴过来，我看句子里认不认。"], example: null, lessonId: "", lessonLabel: "" };
      }
      if (looksLikeSentence(q)) return analyze(q.replace(/^(这句|这句话|帮我看|看看|改一下|对不对)[:：\s]*/, ""));
      if (words.length > 1) {
        const hit = lookupToken(words[0]);
        if (hit && hasChinese(q)) return wordCard(hit);
      }
      if (hasChinese(q)) {
        const folded = q.replace(/\s+/g, "");
        const zhHits = [];
        Object.keys(index).forEach(function (key) {
          const zh = index[key].zh || "";
          if (zh && folded.indexOf(zh) >= 0) zhHits.push(index[key]);
        });
        zhHits.sort(function (a, b) { return b.zh.length - a.zh.length; });
        if (zhHits.length && (folded.indexOf(zhHits[0].zh) >= 0) && /什么意思|怎么说|怎么读|英文|英语/.test(q)) return wordCard(zhHits[0]);
        const how = matchHow(q);
        if (how) return howCard(how);
        if (zhHits.length === 1) return wordCard(zhHits[0]);
      }
      const topic = matchTopic(q);
      if (topic) return grammarCard(topic);
      return {
        kicker: "没讲稳",
        title: q,
        subtitle: "这句我不敢编。换个短一点的词，或贴一句完整英文。",
        speak: "",
        paragraphs: [],
        bullets: ["能问的例子：shipment 什么意思、He don't understand.、为什么用 is、请假怎么说。"],
        example: null,
        lessonId: "",
        lessonLabel: ""
      };
    }

    return { ask: ask };
  }

  root.createExplainer = createExplainer;
})(typeof window !== "undefined" ? window : globalThis);
