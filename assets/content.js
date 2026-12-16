/* ============================================================
   OMNIHERE · 站点内容数据
   ------------------------------------------------------------
   每篇文章是一个对象。要修改文章，直接改这里对应字段即可：
     slug     : 网址标识（英文小写，用连字符）
     date     : 显示日期
     category : 分类 { zh, en }
     title    : 标题 { zh, en }
     excerpt  : 首页索引摘要 { zh, en }
     cover    : 封面图（可留空）
     body     : 正文 HTML { zh, en } —— 支持 <p> <h2> <figure> <img> 等，
                可以贴图、分栏、自定义 class，排版自由度等同 HTML5。
   语言切换时前台会读取同名字段。
   ============================================================ */

window.OMNI = {
  site: {
    name: { zh: '咩都有艺术小组', en: 'Omni-here Art Group' },
    tagline: {
      zh: '一个流动于粤港澳大湾区的艺术小组',
      en: 'A collective moving across the Greater Bay Area'
    },
    nav: {
      index: { zh: '索引', en: 'Index' },
      about: { zh: '关于', en: 'About' },
      contact: { zh: '联系', en: 'Contact' }
    },
    back: { zh: '返回索引', en: 'Back to index' },
    footer: { zh: '© 咩都有艺术小组', en: '© Omni-here Art Group' }
  },

  about: {
    title: { zh: '关于', en: 'About' },
    body: {
      zh: [
        '<p>我们是「咩都有小组」（Omni-here Art Group），一个流动于粤港澳大湾区的艺术小组。我们的日常，是在珠三角一带的具体生活里，琢磨「社区」怎么自然而然地长出来，人们又是怎么在「一起玩」当中成为朋友的。</p>',
        '<p>小组于 2023 年 12 月在广州组建，目前成员有何毅婷、刘婷欣、魏蓝和李润坚。我们关注文本视角、观念诱因，以及日常玩乐和劳作中的身体行为，探索时代变迁中社区／共同体的生成方式。</p>'
      ].join('\n'),
      en: [
        '<p>We are Omni-here Art Group, a collective moving through the Guangdong–Hong Kong–Macao Greater Bay Area. In our daily practice, we explore how “community” takes shape organically in the concrete realities of life across the Pearl River Delta, and how people become friends through the simple act of “playing together.”</p>',
        '<p>Formed in Guangzhou in December 2023, the group currently includes He Yiting, Liu Tingxin, Wei Lan and Li Runjian. We attend to textual perspectives, conceptual triggers, and the embodied acts of everyday play and labour.</p>'
      ].join('\n')
    }
  },

  contact: {
    title: { zh: '联系', en: 'Contact' },
    body: {
      zh: '<p>合作、驻地邀请或只是想打个招呼，欢迎来信。</p><p><a href="mailto:hello@omnihere.art">hello@omnihere.art</a></p>',
      en: '<p>For collaborations, residency invitations, or just to say hello, write to us.</p><p><a href="mailto:hello@omnihere.art">hello@omnihere.art</a></p>'
    }
  },

  posts: [
    {
      slug: 'under-the-water',
      date: '2025.06',
      featured: true,
      category: { zh: '驻地 / 展览', en: 'Residency / Exhibition' },
      title: { zh: '水面之下', en: 'Under the Water' },
      excerpt: {
        zh: '咩都有小组在顺德左滩驻地期间的日常体察与发现。',
        en: 'Observations and discoveries from the group’s residency in Zuotan, Shunde.'
      },
      cover: '',
      body: {
        zh: [
          '<p class="lead">本次展览呈现咩都有小组在顺德左滩驻地期间的日常体察与发现。展览以「水面之下」为题，隐喻着小组在左滩驻留期间的工作方法——不直接介入，而是潜入日常生活底部，以水为感知媒介，去理解驻地中人与事件交织的复杂网络。</p>',
          '<figure><img src="assets/img/placeholder.svg" alt="展览现场"><figcaption>展览现场，左滩村 · 图片占位</figcaption></figure>',
          '<p>在左滩，小组经历了从岸边游荡观察到身体进入江体、亲身参与水的行动的转变。这种转变始终被关于「水」的言说所环绕——从居民的讲述与零散的对话中汲取着大家应对水的经验。</p>',
          '<h2>混凝土的策略</h2>',
          '<p>在追踪口述信息中的高频事件与关键词的同时，小组梳理出四条材料的线索：蚕丝—头发—沙子—水泥。这些气质迥异的物质，在水的推动下位移、混合，其变迁本身构成了一种驱动地域发展的动力。</p>',
          '<p>小组将这种混合且充满韧性的发展逻辑总结为一种「混凝土的策略」——「不合理」的要素并非泾渭分明，而是像水流般地相互联结、共同显现。</p>',
          '<figure><img src="assets/img/placeholder.svg" alt="材料线索"><figcaption>材料线索：蚕丝 · 头发 · 沙子 · 水泥 · 图片占位</figcaption></figure>',
          '<h2>展览信息</h2>',
          '<p>时间：2025 年 6 月 7 日 — 7 月 7 日<br>开幕：2025 年 6 月 7 日 14:30<br>地点：广东省佛山市顺德区龙江镇左滩村 二高表演·南方舞馆</p>'
        ].join('\n'),
        en: [
          '<p class="lead">This exhibition presents the daily observations and discoveries of the Omni-here Art Group during their residency in Zuotan, Shunde. Titled <em>Under the Water</em>, it metaphorically reflects the group’s methodology — not through direct intervention, but by submerging into the depths of everyday life, using water as a medium of perception to unravel the complex web of people and events.</p>',
          '<figure><img src="assets/img/placeholder.svg" alt="Exhibition view"><figcaption>Exhibition view, Zuotan · image placeholder</figcaption></figure>',
          '<p>In Zuotan, the group transitioned from wandering observations along the riverbank to immersing their bodies into the river, engaging intimately with the actions of water. This shift was perpetually enveloped by narratives of “water” — drawing wisdom from residents’ stories and fragmented dialogues.</p>',
          '<h2>A Concrete Strategy</h2>',
          '<p>Tracing recurring events and keywords in oral accounts, the group untangled four material threads: silk — hair — sand — cement. Displaced and mixed by water, their transformations constitute a force driving regional development.</p>',
          '<p>The group summarises this resilient, hybrid logic as a “concrete strategy” — seemingly contradictory elements are not clearly divided, but connect and co-appear like flowing water.</p>',
          '<figure><img src="assets/img/placeholder.svg" alt="Material threads"><figcaption>Material threads: silk · hair · sand · cement · image placeholder</figcaption></figure>',
          '<h2>Exhibition Details</h2>',
          '<p>Duration: 7 June — 7 July, 2025<br>Opening: 14:30, 7 June 2025<br>Location: Zuotan Village, Longjiang, Shunde, Foshan, Guangdong · Southern Dance Hall</p>'
        ].join('\n')
      }
    },
    {
      slug: 'butterfly-garden',
      date: '2025.09',
      category: { zh: '工作坊', en: 'Workshop' },
      title: { zh: '给蝴蝶花园做个门牌', en: 'A Sign for the Butterfly Garden' },
      excerpt: {
        zh: '与「自然折叠」一起，在广州动物园为本土蝴蝶共创一座花园门牌。',
        en: 'A co-created sign for native butterflies at the Guangzhou Zoo with Nature Folding.'
      },
      cover: '',
      body: {
        zh: '<p class="lead">9 月 19 日，咩都有小组和自然折叠一起在广州动物园组织了一场生境营造艺术工作坊。</p><figure><img src="assets/img/placeholder.svg" alt="蝴蝶花园"><figcaption>蝴蝶花园 · 图片占位</figcaption></figure><p>从「牌子是做给人看的」出发，我们邀请大家共创，给蝴蝶花园做一个既吸睛又生态友好的门牌。</p>',
        en: '<p class="lead">On 19 September, Omni-here Art Group and Nature Folding held a habitat-art workshop at the Guangzhou Zoo.</p><figure><img src="assets/img/placeholder.svg" alt="Butterfly garden"><figcaption>Butterfly garden · image placeholder</figcaption></figure><p>Starting from the idea that “a sign is made to be seen,” we invited everyone to co-create a sign that is both eye-catching and ecologically friendly.</p>'
      }
    },
    {
      slug: 'mosquito-landscape',
      date: '2025.05',
      category: { zh: '工作坊', en: 'Workshop' },
      title: { zh: '蚊子的风景区', en: 'Mosquito’s Landscape' },
      excerpt: {
        zh: '左滩驻留期间的第二次公开工作坊：以蚊帐为方法，讨论风景区建设。',
        en: 'Our second public workshop in Zuotan: using mosquito nets as a method to discuss landscape building.'
      },
      cover: '',
      body: {
        zh: '<p class="lead">2025 年 5 月 24 日，咩都有小组在南方舞馆发起第二次公开工作坊「蚊子的风景区——左滩蚊帐定制」。</p><figure><img src="assets/img/placeholder.svg" alt="工作坊"><figcaption>工作坊现场 · 图片占位</figcaption></figure><p>我们希望和大家一起，将蚊帐作为方法与中介来讨论近期关注的与风景区建设相关联的问题。</p>',
        en: '<p class="lead">On 24 May 2025, Omni-here Art Group held our second public workshop at the Southern Dance Hall: “Mosquito’s Landscape.”</p><figure><img src="assets/img/placeholder.svg" alt="Workshop"><figcaption>Workshop scene · image placeholder</figcaption></figure><p>We hoped to use the mosquito net as a method and medium to discuss questions around landscape construction.</p>'
      }
    }
  ]
};
