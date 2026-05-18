const db = require('./db')

const insertRecipe = db.prepare(`
  INSERT INTO recipes (name, cover_image, description, ingredients, steps, notes, tags)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`)

// Clean existing data
db.exec('DELETE FROM orders')
db.exec('DELETE FROM recipes')

const recipes = [
  {
    name: '番茄炒蛋',
    cover_image: '',
    description: '最简单也最温暖的家的味道，酸甜多汁的番茄配上嫩滑的鸡蛋，是每个中国家庭最熟悉的下饭菜。',
    ingredients: [
      { name: '番茄', amount: '2个' },
      { name: '鸡蛋', amount: '3个' },
      { name: '葱花', amount: '少许' },
      { name: '盐', amount: '适量' },
      { name: '糖', amount: '一小勺' },
      { name: '食用油', amount: '适量' }
    ],
    steps: [
      { order: 1, text: '番茄洗净，在顶部划十字刀，用开水烫一下去皮，切成小块备用。', image: '' },
      { order: 2, text: '鸡蛋打入碗中，加少许盐，用筷子充分搅散。', image: '' },
      { order: 3, text: '热锅倒油，油温七成热时倒入蛋液，用筷子快速划散，炒至凝固立即盛出。', image: '' },
      { order: 4, text: '锅中再加少许油，放入番茄块，中火翻炒至出汁变软。', image: '' },
      { order: 5, text: '倒回炒好的鸡蛋，加入盐和一小勺糖，翻炒均匀让鸡蛋裹满番茄汁。', image: '' },
      { order: 6, text: '撒上葱花，关火盛盘——趁热吃最香！', image: '' }
    ],
    notes: '番茄炒出汤汁是灵魂！去皮可以让口感更好。加糖不是为了甜，而是中和番茄的酸味，让味道更柔和。鸡蛋千万别炒老，嫩嫩的才好吃。',
    tags: ['家常菜', '快手菜', '下饭菜', '新手友好']
  },
  {
    name: '红烧排骨',
    cover_image: '',
    description: '色泽红亮、肉质酥烂的经典硬菜。慢炖出浓浓的酱香，每一根骨头都入味十足。',
    ingredients: [
      { name: '猪肋排', amount: '500克' },
      { name: '生姜', amount: '5片' },
      { name: '大葱', amount: '1段' },
      { name: '八角', amount: '2个' },
      { name: '桂皮', amount: '1小块' },
      { name: '香叶', amount: '2片' },
      { name: '冰糖', amount: '20克' },
      { name: '生抽', amount: '2汤匙' },
      { name: '老抽', amount: '1汤匙' },
      { name: '料酒', amount: '2汤匙' },
      { name: '盐', amount: '适量' }
    ],
    steps: [
      { order: 1, text: '排骨斩成小段，冷水下锅加姜片和料酒焯水，水开后撇去浮沫，捞出用温水洗净。', image: '' },
      { order: 2, text: '锅中倒油，放入冰糖小火慢炒，炒到冰糖融化变成琥珀色的糖色。', image: '' },
      { order: 3, text: '迅速倒入排骨翻炒，让每块排骨均匀裹上糖色。', image: '' },
      { order: 4, text: '加入姜片、葱段、八角、桂皮、香叶炒出香味，淋入料酒、生抽和老抽翻炒均匀。', image: '' },
      { order: 5, text: '倒入没过排骨的热水，大火烧开后转小火，盖上锅盖炖40-50分钟。', image: '' },
      { order: 6, text: '开盖转大火收汁，汤汁浓稠时尝一下味道，加盐调整，关火出锅！', image: '' }
    ],
    notes: '炒糖色是关键步骤，一定要小火慢炒，变成琥珀色立刻下排骨，炒过了会发苦。炖肉一定要用热水，冷水会让肉收缩变硬。如果时间充裕，炖1小时以上排骨会更加酥烂入味。',
    tags: ['硬菜', '肉食', '宴客', '下饭菜']
  },
  {
    name: '酸辣土豆丝',
    cover_image: '',
    description: '清脆爽口的国民家常菜，酸辣开胃，三分钟就能出锅，是忙碌日子里最治愈的快手菜。',
    ingredients: [
      { name: '土豆', amount: '2个（中等大小）' },
      { name: '干辣椒', amount: '3-4个' },
      { name: '花椒', amount: '十几粒' },
      { name: '大蒜', amount: '3瓣' },
      { name: '白醋', amount: '2汤匙' },
      { name: '盐', amount: '适量' },
      { name: '食用油', amount: '适量' },
      { name: '青椒（可选）', amount: '半个' }
    ],
    steps: [
      { order: 1, text: '土豆去皮，切成细丝（越细越好），放入冷水中浸泡10分钟，洗去多余淀粉。', image: '' },
      { order: 2, text: '换水再洗一遍，直到水变清，捞出沥干水分。这一步决定土豆丝的脆度！', image: '' },
      { order: 3, text: '大蒜切片，干辣椒剪成小段，青椒切丝备用。', image: '' },
      { order: 4, text: '热锅倒油，油热后放入花椒粒，小火炸出香味后捞出花椒不要。', image: '' },
      { order: 5, text: '放入蒜片和干辣椒段爆香，转大火，倒入土豆丝快速翻炒。', image: '' },
      { order: 6, text: '翻炒约1-2分钟，沿锅边淋入白醋，加盐调味，放入青椒丝翻炒几下即可出锅。', image: '' }
    ],
    notes: '土豆丝一定要用水泡洗掉淀粉，这样炒出来才脆！全程大火快炒，不要超过3分钟。白醋沿锅边淋入，高温激发出酸香味。喜欢吃辣的可以加一点辣椒油或小米辣。',
    tags: ['家常菜', '快手菜', '素菜', '下饭菜', '新手友好']
  },
  {
    name: '冬瓜排骨汤',
    cover_image: '',
    description: '清甜滋润的暖心汤品，冬瓜吸饱了排骨的鲜美，一口汤一口瓜，整个人都被治愈了。',
    ingredients: [
      { name: '排骨', amount: '300克' },
      { name: '冬瓜', amount: '500克' },
      { name: '生姜', amount: '5片' },
      { name: '枸杞', amount: '一小把' },
      { name: '盐', amount: '适量' },
      { name: '料酒', amount: '1汤匙' },
      { name: '葱花', amount: '少许' }
    ],
    steps: [
      { order: 1, text: '排骨冷水下锅，加姜片和料酒焯水去血沫，捞出用温水洗净。', image: '' },
      { order: 2, text: '冬瓜去皮去瓤，切成厚块（不要太薄，否则容易炖烂）。', image: '' },
      { order: 3, text: '焯好水的排骨放入锅中，加入足量热水和姜片，大火烧开后转小火慢炖30分钟。', image: '' },
      { order: 4, text: '放入冬瓜块，继续小火炖15-20分钟，直到冬瓜变得透明。', image: '' },
      { order: 5, text: '撒入枸杞，加适量盐调味，再煮2分钟关火。', image: '' },
      { order: 6, text: '盛入汤碗，撒上葱花——清甜鲜美的冬瓜排骨汤就做好啦！', image: '' }
    ],
    notes: '冬瓜不要切太薄，否则炖久了会化掉。排骨先炖30分钟再下冬瓜，这样排骨酥烂、冬瓜刚好软而不烂。夏天喝清热解暑，冬天喝暖身滋补，四季皆宜的好汤。',
    tags: ['汤品', '家常菜', '养生', '新手友好']
  }
]

const insertMany = db.transaction((items) => {
  for (const r of items) {
    insertRecipe.run(
      r.name,
      r.cover_image,
      r.description,
      JSON.stringify(r.ingredients),
      JSON.stringify(r.steps),
      r.notes,
      JSON.stringify(r.tags)
    )
  }
})

insertMany(recipes)
console.log(`Seeded ${recipes.length} recipes.`)
