// 课文关卡数据文件（引擎与数据完全分离）
// 后续只需让本地 Ollama (qwen4-35b-a3b) 按 level.schema.json 输出新 JSON，
// 即可零改代码批量生成《春》《雨的四季》《从百草园到三味书屋》等同类型写景散文小游戏。
window.LESSON_DATA = {
  id: "jinan-winter",
  title: "济南的冬天",
  author: "老舍",
  textbook: "统编版 · 七年级语文上册 · 第2课",
  subtitle: "寻景 · 炼字 · 锁文眼",
  coreWord: "温晴",
  coreMeaning: "既无北平的刮风严寒，又无伦敦的阴霾浓雾，更无热带的毒日头——“温”是暖意，“晴”是朗润，这是全文的抒情线索与文眼。",
  palette: {
    skyTop: "#cfd9df",
    skyBottom: "#f5efe1",
    paper: "#f7f1e3",
    ink: "#243038",
    accent: "#2d6a6a",
    accentWarm: "#b85c38",
    water: "#4b8378"
  },
  spots: [
    {
      id: "sun-city",
      name: "阳光朗照的老城",
      x: 0.22,
      y: 0.48,
      angle: "俯视 · 全景",
      sense: "视觉 · 触觉（暖）",
      quote: "一个老城，有山有水，全在天底下晒着阳光，暖和安适地睡着，只等春风来把它们唤醒。",
      note: "“晒”“睡着”“唤醒”连用拟人，把冬日老城写成一个被暖阳呵护的婴儿，奠定“温晴”基调。",
      mood: "sun"
    },
    {
      id: "cradle-hills",
      name: "小摇篮似的围山",
      x: 0.48,
      y: 0.30,
      angle: "远眺 · 环视",
      sense: "比喻 · 空间感",
      quote: "这一圈小山在冬天特别可爱，好像是把济南放在一个小摇篮里，它们安静不动地低声地说：“你们放心吧，这儿准保暖和。”",
      note: "巧妙结合济南“四面环山”的地形，用“小摇篮”写出温柔的包裹感，解释了济南冬天为何无风而暖。",
      mood: "cradle"
    },
    {
      id: "silver-snow",
      name: "雪后镶银的矮松山尖",
      x: 0.78,
      y: 0.27,
      angle: "仰视 → 俯瞰",
      sense: "色彩 · 层次感",
      quote: "山尖全白了，给蓝天镶上一道银边。山坡上，有的地方雪厚点儿，有的地方草色还露着……好像穿上一件带水纹的花衣。",
      note: "从山上的矮松、山尖的银边、山坡的花衣到山腰的害羞微粉，老舍按“从上到下”的顺序勾勒秀气雪景。",
      mood: "snow"
    },
    {
      id: "steaming-water",
      name: "澄清冒热气的绿水",
      x: 0.62,
      y: 0.59,
      angle: "近观 · 平视",
      sense: "视觉 · 温润感",
      quote: "那水呢，不但不结冰，倒反在绿萍上冒着点热气……天儿越晴，水藻越绿，就凭这些绿的精神，水也不忍得冻上。",
      note: "“不忍得”赋予绿水以温柔灵性，澄清如“一块空灵的蓝水晶”，收束在“这就是冬天的济南”的赞叹中。",
      mood: "water"
    }
  ],
  wordCraft: [
    {
      id: "wc-lie",
      label: "小村庄的姿态",
      before: "树尖上顶着一髻儿白花……山坡上",
      after: "着点雪，好像是日本看护妇。",
      rhetoric: "拟人 · 动词炼字",
      mood: "snow",
      options: [
        {
          word: "卧",
          isBest: true,
          effect: "vivid",
          feedback: "绝妙！“卧”字把小村庄写成安静酣睡的生灵，传神呼应前文“暖和安适地睡着”，充满画面感与温情。"
        },
        {
          word: "落",
          isBest: false,
          effect: "flat",
          feedback: "偏平淡。“落”只是客观交代雪停在地上，丢掉了老舍笔下“安适、静谧”的拟人温度。"
        },
        {
          word: "压",
          isBest: false,
          effect: "wrong",
          feedback: "意境偏冷重。“压”容易让人感到沉重、寒冷甚至压抑，与济南冬天“温晴、慈善”的基调相反。"
        }
      ]
    },
    {
      id: "wc-rim",
      label: "山尖与蓝天的衔接",
      before: "山尖全白了，给蓝天",
      after: "上一道银边。",
      rhetoric: "拟人 · 色彩对比",
      mood: "snow",
      options: [
        {
          word: "镶",
          isBest: true,
          effect: "vivid",
          feedback: "神来之笔！“镶”字精准画出白雪沿着山脊轮廓紧贴蓝天的细腻线条，像首饰镶边一样精致秀气。"
        },
        {
          word: "盖",
          isBest: false,
          effect: "flat",
          feedback: "太笼统。“盖”让人想象一大块白布罩住天空，失去了“一道银边”的纤细轮廓与光泽感。"
        },
        {
          word: "涂",
          isBest: false,
          effect: "wrong",
          feedback: "手法太粗。“涂”显得笨重杂乱，缺少薄雪勾勒蓝天边缘的清透秀丽。"
        }
      ]
    },
    {
      id: "wc-dress",
      label: "雪色与草色交错的山坡",
      before: "这样，一道儿白，一道儿暗黄，给山们穿上一件",
      after: "。",
      rhetoric: "比喻 · 动静相映",
      mood: "cradle",
      options: [
        {
          word: "带水纹的花衣",
          isBest: true,
          effect: "vivid",
          feedback: "灵动极了！白雪与暗黄草色交错成“花纹”，太阳一照仿佛还会随微风晃动，瞬间把山坡写活了。"
        },
        {
          word: "厚厚的白被子",
          isBest: false,
          effect: "flat",
          feedback: "丢了细节。济南冬天是“小雪”，并非大雪封山，“厚厚的白被子”会掩盖“一道儿暗黄”的草色。"
        },
        {
          word: "白色的外套",
          isBest: false,
          effect: "wrong",
          feedback: "单调乏味。既没有体现雪与草交错的层次，也缺乏老舍语言亲切灵动的画面质感。"
        }
      ]
    },
    {
      id: "wc-steam",
      label: "冬日绿水的生机",
      before: "那水呢，不但不结冰，倒反在绿萍上",
      after: "着点热气。",
      rhetoric: "动词炼字 · 温润感",
      mood: "water",
      options: [
        {
          word: "冒",
          isBest: true,
          effect: "vivid",
          feedback: "传神！一个“冒”字轻轻向上涌动，既写出水温的暖意，又透出济南冬天源源不断的生机与灵气。"
        },
        {
          word: "冻",
          isBest: false,
          effect: "wrong",
          feedback: "与文意矛盾。原文强调济南的水“不但不结冰”，正是为了突出冬日的“温晴”。"
        },
        {
          word: "停",
          isBest: false,
          effect: "flat",
          feedback: "死气沉沉。“停”没有热气袅袅上升的动态感，感受不到那份柔和的温暖。"
        }
      ]
    }
  ],
  contrasts: [
    {
      id: "beiping",
      city: "北平的冬天",
      trait: "刮风呼啸",
      isJinan: false,
      detail: "“对于一个在北平住惯的人，像我，冬天要是不刮风，便觉得是奇迹。”——用北平的多风寒冷作对比。",
      icon: "🌬️"
    },
    {
      id: "london",
      city: "伦敦的冬天",
      trait: "重雾阴霾",
      isJinan: false,
      detail: "“对于一个刚由伦敦回来的人，像我，冬天要能看得见日光，便觉得是怪事。”——用伦敦的潮湿多雾作对比。",
      icon: "🌫️"
    },
    {
      id: "tropics",
      city: "热带地方",
      trait: "日光毒烈",
      isJinan: false,
      detail: "“在热带的地方，日光是永远那么毒，响亮的天气，反有点叫人害怕。”——用热带的酷热刺眼作对比。",
      icon: "🔥"
    },
    {
      id: "jinan",
      city: "济南的冬天",
      trait: "无风 · 温晴",
      isJinan: true,
      detail: "三组对比层层烘托，最终突出济南冬天“响晴、慈善、温晴”的宝地气质！",
      icon: "☀️"
    }
  ],
  synthesisQuiz: [
    {
      question: "本文写雪后的小山，主要采用了哪一种观察与描写顺序？",
      options: [
        "从下到上（山脚 → 山腰 → 山坡 → 山尖）",
        "从上到下（山上的矮松 → 山尖 → 山坡 → 山腰）",
        "从早到晚（清晨 → 正午 → 黄昏 → 夜晚）"
      ],
      answerIndex: 1,
      explanation: "老舍先写山上的矮松顶白花，再写山尖镶银边、山坡穿花衣，最后写山腰露微粉，由上至下井然有序。"
    },
    {
      question: "结尾“这就是冬天的济南”，为什么不写成“这就是济南的冬天”？",
      options: [
        "两者意思完全一样，只是顺手倒装",
        "“冬天的济南”把落脚点放在“济南”这座城上，抒发对济南整体风物与温情的热爱与赞美",
        "因为文章后面还要继续写济南的春天"
      ],
      answerIndex: 1,
      explanation: "开头说“济南的冬天”强调季节特点（温晴）；结尾说“冬天的济南”强调这座充满温情的古城本身，余韵悠长。"
    }
  ]
};
