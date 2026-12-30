/* Данные-гайды по луту PoE 2 для guides/index.html и guide.html. Контент собран Баффи из двух видео. */
window.POE2_GUIDES = [
  {
    slug: "loot-tier-guide",
    category: "Шмот для новичков",
    title: "Шмот в 1.0: что поднимать и какие статы искать",
    subtitle: "Тиры лута, приоритеты по слотам и статы, которые превращают обычный дроп в хорошую вещь.",
    poster: "assets/p4wnyhof.jpg",
    posterAlt: "Превью видео P4wnyhof о том, какие предметы поднимать в Path of Exile 2",
    source: {
      author: "P4wnyhof",
      title: "PoE 2: You're Picking Up the Wrong Items. Do This Instead",
      url: "https://www.youtube.com/watch?v=8wZsP_IvgvQ"
    },
    intro: "Главная мысль: высокий тир на земле отсекает мусорные роллы. В эндгейме смотри на rare Tier 4 и Tier 5, а у синих вещей Tier 2 и Tier 3 тоже вариант. Ниже разбор по каждому слоту: что поднимать и какие статы искать.",
    sections: [
      {
        id: "tiers",
        title: "Тиры лута",
        lead: "Тир на предмете на земле показывает, сколько плохих роллов уже отброшено. Tier 1 у аффикса лучший, Tier 7 слабый. Чем выше тир предмета, тем меньше мусора остаётся после идентификации.",
        bullets: [
          "Tier 2 на земле всё ещё может выдать Tier 4 и Tier 5. Tier 5 чаще даёт Tier 1 и Tier 2.",
          "В кампании поднимай rare и blue, которые подходят билду и типу защиты: armor, evasion или energy shield.",
          "В эндгейме у rare бери Tier 4 и Tier 5. Rare Tier 2 и Tier 3 обычно разочаровывают.",
          "У blue бери Tier 2, Tier 3, Tier 4 и Tier 5: у них остаётся потенциал для крафта.",
          "Непротиренные предметы могут получить что угодно, но шанс на хороший ролл низкий. Не стой из-за этого в убежище."
        ],
        items: [
          {
            id: "tier2-helmet",
            name: "Rare Desert Cap",
            short: "Tier 2 на земле",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Armours/Helmets/Basetypes/HelmetDex04.webp",
            rarity: "rare",
            tag: "Tier 2 · rare",
            summary: "Пример Tier 2: после идентификации внутри могут быть Tier 4 и Tier 5.",
            tooltip: {
              name: "Rare Desert Cap",
              base: "Helmet · Tier 2 on ground",
              meta: [{ label: "Item Level", value: "82" }],
              mods: [
                { tier: "T1", text: "Increased Stun Threshold" },
                { tier: "T2", text: "+ Maximum Life" },
                { tier: "T5", text: "Cold Resistance" },
                { tier: "T4", text: "Increased Evasion Rating" }
              ],
              note: "Tier 2 выглядит привлекательно, но после идентификации легко получить слабые роллы. В эндгейме лучше брать Tier 4 и Tier 5."
            }
          },
          {
            id: "tier5-armour",
            name: "Rare Body Armour",
            short: "Tier 5 на земле",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Armours/BodyArmours/Basetypes/BodyStr04.webp",
            rarity: "rare",
            tag: "Tier 5 · rare",
            summary: "Пример Tier 5: больше шансов на Tier 1 и Tier 2 статы.",
            tooltip: {
              name: "Rare Body Armour",
              base: "Body Armour · Tier 5 on ground",
              meta: [{ label: "Item Level", value: "82" }],
              mods: [
                { tier: "T1", text: "Increased Armour" },
                { tier: "T2", text: "+ Maximum Life" },
                { tier: "T3", text: "Fire Resistance" },
                { tier: "T2", text: "Increased Evasion Rating" },
                { tier: "T4", text: "Lightning Resistance" }
              ],
              note: "Высокий тир на земле отсекает часть мусорных роллов. Это правило помогает выбирать, что поднимать в эндгейме."
            }
          }
        ]
      },
      {
        id: "boots",
        title: "Ботинки",
        lead: "Для ботинок главный стат это Movement Speed. Синий Tier 5 с Tier 1 Movement Speed это джекпот.",
        bullets: [
          "Movement Speed это prefix. У синего предмета один prefix и один suffix.",
          "Лучший suffix к Movement Speed: resistance. Это S-tier база для крафта или продажи.",
          "Хорошие варианты: Gain Deflection Rating equal to Evasion Rating или Armour applies to Elemental Damage.",
          "Неплохие бонусы: Stun Threshold, Life Regeneration, Shock Duration on you.",
          "Из высокого Movement Speed даже без идеального suffix можно сделать прибыль."
        ],
        items: [
          {
            id: "blue-boots",
            name: "Blue Boots",
            short: "Movement Speed + resistance",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Armours/Boots/Basetypes/BootsDex04.webp",
            rarity: "magic",
            tag: "Tier 5 · blue",
            summary: "Цель: Movement Speed и resistance на одном синем предмете.",
            tooltip: {
              name: "Blue Boots",
              base: "Magic Boots · Tier 5 on ground",
              meta: [{ label: "Item Level", value: "82" }],
              mods: [
                { tier: "T1", text: "35% increased Movement Speed" },
                { tier: "T2", text: "+35% to Cold Resistance" }
              ],
              note: "Movement Speed плюс resistance это S-tier база. Дальше можно добавить Maximum Life, resistance или защиту через essence и desecration."
            }
          }
        ]
      },
      {
        id: "belt",
        title: "Пояс",
        lead: "Обычный пояс это про Maximum Life и сопротивления. Ещё важно число Charm Slots.",
        bullets: [
          "Ищи Maximum Life, 2 Charm Slots и 2-3 resistance на поясе.",
          "Strength в suffix даёт ещё больше Maximum Life и помогает с требованиями статов.",
          "Armour или Energy Shield в prefix тоже полезны.",
          "Хороший пример из видео: 2 Charm Slots, 151 Maximum Life, 42 Fire Resistance.",
          "Для крафта добавляй resistance через essence, затем desecration и exalted orbs."
        ],
        items: [
          {
            id: "rare-belt",
            name: "Rare Plate Belt",
            short: "Life, resistance, 2 charm slots",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Belts/Basetypes/Belt05.webp",
            rarity: "rare",
            tag: "Rare · Tier 4+",
            summary: "Цель: Maximum Life, сопротивления, Charm Slots и Strength.",
            tooltip: {
              name: "Rare Plate Belt",
              base: "Plate Belt · Tier 4 on ground",
              meta: [{ label: "Item Level", value: "75" }, { label: "Charm Slots", value: "2" }],
              mods: [
                { tier: "T1", text: "+151 to maximum Life" },
                { tier: "T1", text: "+42% to Fire Resistance" },
                { tier: "T4", text: "+25 to Strength" },
                { tier: "T2", text: "Increased Armour" }
              ],
              note: "На обычных поясах ищи как можно больше Maximum Life и 2-3 resistance. Strength усиливает жизнь, а Charm Slots добавляют удобства."
            }
          }
        ]
      },
      {
        id: "weapons",
        title: "Оружие",
        lead: "У rare-оружия много случайных статов. Для крафта и продажи чаще лучше синие базы с хорошим физическим уроном или уровнями навыков.",
        bullets: [
          "Rare-оружие часто даёт набор статов без синергии. Не бери каждое rare-оружие.",
          "Синие basы с высоким physical damage хороши для крафта и продажи.",
          "Смотри на increased Physical Damage, added Physical Damage и уровни навыков.",
          "Desecration с omen может гарантировать нужный prefix, но это дороже.",
          "Хорошие suffix вроде Glory on Kill или Increased Stun Buildup повышают ценность."
        ],
        items: [
          {
            id: "blue-spear",
            name: "Blue Striking Spear",
            short: "Physical damage + useful suffix",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Weapons/OneHandWeapons/OneHandSpears/1HSpear12.webp",
            rarity: "magic",
            tag: "Blue · physical base",
            summary: "Цель: высокий физический урон и полезный suffix.",
            tooltip: {
              name: "Blue Striking Spear",
              base: "Magic One Hand Spear",
              meta: [{ label: "Item Level", value: "82" }],
              mods: [
                { tier: "T3", text: "Increased Physical Damage" },
                { tier: "T2", text: "Gain 1 Glory when you kill an enemy" }
              ],
              note: "Синее оружие с хорошим physical damage часто лучше rare-оружия со случайными статами. Его можно докрутить essence, desecration и exalted orbs."
            }
          }
        ]
      },
      {
        id: "rings",
        title: "Кольца",
        lead: "Кольца отвечают за урон. Для атакующего билда смотри на added damage к атакам, для кастера на increased elemental damage.",
        bullets: [
          "Хорошая синяя база: increased Fire Damage или Adds Fire / Lightning / Physical Damage to Attacks плюс resistance.",
          "Implicit resistance на базе кольца тоже ценен: Fire, Cold или Lightning Resistance.",
          "Essence добавляет второе сопротивление, desecration может дать урон или ещё resistance.",
          "Дешёвые кольца с хорошим implicit можно покупать за exalted и докручивать под билд.",
          "Не обязательно искать идеал с первого дропа: можно сделать 2-3 попытки."
        ],
        items: [
          {
            id: "blue-ring",
            name: "Blue Sapphire Ring",
            short: "Damage + resistance",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Rings/Basetypes/SapphireRing.webp",
            rarity: "magic",
            tag: "Blue · ring base",
            summary: "Цель: урон и сопротивление на одной базе.",
            tooltip: {
              name: "Blue Sapphire Ring",
              base: "Sapphire Ring",
              meta: [{ label: "Item Level", value: "75" }],
              mods: [
                { tier: "T2", text: "Adds Fire Damage to Attacks" },
                { tier: "T2", text: "Increased Fire Damage" },
                { tier: "T2", text: "+36% to Cold Resistance" }
              ],
              note: "Для атакующего билда ищи added damage к атакам и resistance. Для кастера смотри increased damage стихии, которой играешь."
            }
          }
        ]
      },
      {
        id: "gloves",
        title: "Перчатки",
        lead: "Перчатки дают урон, Melee Skill Levels и Attack Speed. Это хорошая база для крафта и продажи.",
        bullets: [
          "Самые ценные сочетания: Melee Skill Levels и Maximum Life или Attack Speed и Maximum Life.",
          "Flat damage к атакам тоже ценно, особенно если статов несколько.",
          "Комбинация flat damage и resistance подходит для крафта.",
          "Desecration может добавить Melee Skill Levels, resistance или ещё урон.",
          "Смотри под свой билд: иногда важнее Attack Speed, иногда flat damage."
        ],
        items: [
          {
            id: "blue-gloves",
            name: "Blue Gloves",
            short: "Flat damage + resistance",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Armours/Gloves/Basetypes/GlovesStr04.webp",
            rarity: "magic",
            tag: "Blue · gloves",
            summary: "Цель: flat damage, Attack Speed или Melee Skill Levels.",
            tooltip: {
              name: "Blue Gloves",
              base: "Magic Gloves",
              meta: [{ label: "Item Level", value: "75" }],
              mods: [
                { tier: "T2", text: "Adds Physical Damage to Attacks" },
                { tier: "T2", text: "+30% to Fire Resistance" },
                { tier: "T2", text: "Increased Attack Speed" }
              ],
              note: "На перчатках ценятся flat damage к атакам, Attack Speed и Melee Skill Levels. Комбинация урона и resistance хороша для дальнейшего крафта."
            }
          }
        ]
      },
      {
        id: "amulets",
        title: "Амулеты",
        lead: "Амулеты стоит поднимать почти всегда: в них могут быть Skill Levels, Spirit, Maximum Life, resistance и атрибуты.",
        bullets: [
          "Главное: ranks to skills, которыми играешь. Projectile, Melee, Minion и другие.",
          "Bonus Spirit, Maximum Life, Armour, Evasion Rating, resistance и attributes это отличные бонусы.",
          "Даже слабый амулет часто стоит хотя бы 1 chaos или 10 exalted.",
          "С хорошим роллом амулет может стоить несколько divine.",
          "Автор видео предпочитает покупать готовые амулеты и не крафтить их сам."
        ],
        items: [
          {
            id: "stellar-amulet",
            name: "Rare Stellar Amulet",
            short: "+ skill levels, Spirit, life",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Amulets/Basetypes/StellarAmulet.webp",
            rarity: "rare",
            tag: "Rare · always pick up",
            summary: "Цель: уровни навыков твоего билда, Spirit и Maximum Life.",
            tooltip: {
              name: "Rare Stellar Amulet",
              base: "Stellar Amulet",
              meta: [{ label: "Item Level", value: "75" }],
              mods: [
                { tier: "T1", text: "+1 to Level of all Melee Skills" },
                { tier: "T2", text: "+30 to Spirit" },
                { tier: "T2", text: "+ Maximum Life" },
                { tier: "T2", text: "+35% to Lightning Resistance" }
              ],
              note: "Амулеты с уровнями навыков стоит поднимать и проверять почти всегда. Остальные статы это бонус, который может сделать вещь дорогой."
            }
          }
        ]
      },
      {
        id: "helmet-armour",
        title: "Шлем и броня",
        lead: "Шлем и тело добирают resistance, Maximum Life и защиту. Для armor или evasion билдов важна строка про Elemental Damage.",
        bullets: [
          "Ищи Gain Deflection Rating equal to Evasion Rating или Armour applies to Elemental Damage.",
          "Для armor и evasion билда хороши Maximum Life, Armour, Evasion Rating и resistance.",
          "Для энергощитового билда цель это максимальный Energy Shield.",
          "На шлеме полезен Increased Spirit Reservation Efficiency of Skills, особенно для minion-билдов.",
          "Armour applies to Elemental Damage на теле может доходить до 50%. Это сильный защитный стат."
        ],
        items: [
          {
            id: "rare-helmet",
            name: "Rare Desert Cap",
            short: "Deflection или Armour to elemental",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Armours/Helmets/Basetypes/HelmetDex04.webp",
            rarity: "rare",
            tag: "Rare · helmet",
            summary: "Цель: защита от стихий, Maximum Life и resistance.",
            tooltip: {
              name: "Rare Desert Cap",
              base: "Desert Cap",
              meta: [{ label: "Item Level", value: "82" }],
              mods: [
                { tier: "T2", text: "Gain Deflection Rating equal to Evasion Rating" },
                { tier: "T1", text: "+ Maximum Life" },
                { tier: "T2", text: "+38% to Cold Resistance" },
                { tier: "T3", text: "Increased Evasion Rating" }
              ],
              note: "На шлеме ищи сильную защитную строку и Maximum Life. Resistance на шлеме помогает закрыть пробелы в защите."
            }
          },
          {
            id: "rare-armour",
            name: "Rare Body Armour",
            short: "Armour applies to Elemental Damage",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Armours/BodyArmours/Basetypes/BodyStr04.webp",
            rarity: "rare",
            tag: "Rare · body armour",
            summary: "Цель: Armour applies to Elemental Damage, жизнь и resistance.",
            tooltip: {
              name: "Rare Body Armour",
              base: "Body Armour",
              meta: [{ label: "Item Level", value: "82" }],
              mods: [
                { tier: "T2", text: "27% of Armour applies to Elemental Damage" },
                { tier: "T2", text: "97% increased Armour" },
                { tier: "T1", text: "+139 to maximum Life" },
                { tier: "T2", text: "+36% to Fire Resistance" }
              ],
              note: "На теле броня или уклонение могут работать против стихий. Хорошая защитная строка и Maximum Life делают предмет сильным."
            }
          }
        ]
      }
    ]
  },
  {
    slug: "loot-beginner-1-0",
    category: "Лут для новичков",
    title: "Что поднимать с земли: гайд для новичков в 1.0",
    subtitle: "Как оценивать дроп в 1.0: item level, базы, украшения, белые базы и разбор предметов.",
    poster: "assets/misoxshiru.jpg",
    posterAlt: "Превью видео MisoxShiru о том, какие предметы поднимать в Path of Exile 2 1.0",
    source: {
      author: "MisoxShiru",
      title: "What Items Should You Pick Up in Path of Exile 2? | 1.0 Guide",
      url: "https://www.youtube.com/watch?v=MS2LsjjONQw"
    },
    intro: "Это обновлённое правило для 1.0: как понять, что предмет стоит поднять, как быстро оценить его ценность и что делать с белыми базами. В кампании работает правило «больше число лучше». В эндгейме смотри на тиры и item level.",
    sections: [
      {
        id: "rules",
        title: "Общие правила",
        lead: "Сначала оцени, насколько легко получить ценность из слота. Потом посмотри на тир предмета на земле и его item level.",
        bullets: [
          "В кампании просто меняй вещи на те, где больше урона, защиты и жизни.",
          "Item level важнее required level: он определяет, какие аффиксы могут выпасть.",
          "Tier 5 на земле означает более высокие тиры аффиксов, но не гарантирует хорошие статы.",
          "В эндгейме можно скрывать magic и rare ниже Tier 5, когда ты уже комфортно фармишь Tier 15 карты.",
          "После крафта новые аффиксы могут быть любого тира. Тир на земле относится только к роллам, которые уже есть."
        ],
        items: []
      },
      {
        id: "armour",
        title: "Броня и пояса",
        lead: "Для брони, фокусов и щитов работает правило «больше число лучше»: больше Armour, Evasion или Energy Shield. Ценные базы начинаются с item level 61+.",
        bullets: [
          "Boots без Movement Speed обычно почти ничего не стоят. 35% Movement Speed это уже сильный предмет.",
          "На gloves ищи flat damage to attacks, Attack Speed, Critical Hit Chance и Melee Skill Levels.",
          "На шлемах и броне ищи Maximum Life, resistance и высокие защитные числа.",
          "Rare-пояса ценны в первую очередь в начале лиги. Потом их заменяют уникальные пояса.",
          "Исключение: базы с уникальной строкой вроде Armour applies to Elemental Damage могут быть дорогими даже без максимального числа."
        ],
        items: [
          {
            id: "rare-boots-ms",
            name: "Rare Boots",
            short: "35% Movement Speed",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Armours/Boots/Basetypes/BootsDex04.webp",
            rarity: "rare",
            tag: "35% MS · rare",
            summary: "Ботинки с 35% Movement Speed сразу становятся ценными.",
            tooltip: {
              name: "Rare Boots",
              base: "Boots · Item Level 82",
              meta: [{ label: "Item Level", value: "82" }, { label: "Required Level", value: "65" }],
              mods: [
                { tier: "T1", text: "35% increased Movement Speed" },
                { tier: "T2", text: "+ Maximum Life" },
                { tier: "T2", text: "+35% to Cold Resistance" },
                { tier: "T3", text: "Increased Evasion Rating" }
              ],
              note: "35% Movement Speed разблокируется на item level 82. Ботинки без Movement Speed обычно не стоят внимания."
            }
          },
          {
            id: "rare-gloves-damage",
            name: "Rare Gloves",
            short: "Flat damage и Attack Speed",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Armours/Gloves/Basetypes/GlovesStr04.webp",
            rarity: "rare",
            tag: "Damage · rare",
            summary: "Перчатки с flat damage, Attack Speed или Melee Skill Levels.",
            tooltip: {
              name: "Rare Gloves",
              base: "Gloves · Item Level 75+",
              meta: [{ label: "Item Level", value: "75" }],
              mods: [
                { tier: "T2", text: "Adds Physical Damage to Attacks" },
                { tier: "T2", text: "Adds Lightning Damage to Attacks" },
                { tier: "T2", text: "Increased Attack Speed" },
                { tier: "T3", text: "+1 to Level of all Melee Skills" }
              ],
              note: "Перчатки это один из слотов, где можно получить flat damage и Melee Skill Levels. Несколько хороших линий уже делают предмет ценным."
            }
          },
          {
            id: "rare-belt-ms",
            name: "Rare Belt",
            short: "Life + resistance",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Belts/Basetypes/Belt05.webp",
            rarity: "rare",
            tag: "Rare · early league",
            summary: "Rare-пояса сильны в начале лиги, потом их вытесняют уникальные.",
            tooltip: {
              name: "Rare Belt",
              base: "Belt · Item Level 65+",
              meta: [{ label: "Item Level", value: "65" }],
              mods: [
                { tier: "T1", text: "+160 to maximum Life" },
                { tier: "T1", text: "+40% to Elemental Resistances" },
                { tier: "T2", text: "+25 to Strength" },
                { tier: "T2", text: "Increased Armour" }
              ],
              note: "Максимальный ролл Maximum Life на поясе требует item level 65+. В начале лиги такие пояса хорошо продаются, позже дешевеют."
            }
          }
        ]
      },
      {
        id: "weapons",
        title: "Оружие",
        lead: "Для оружия и колчанов работает «больше урона лучше». Для жезлов и посохов важны уровни заклинаний, increased Spell Damage и Gain Damage as Extra.",
        bullets: [
          "Item level 61+ важен для оружия: там начинаются эндгейм-базы.",
          "Для dagger ищи высокий Critical Hit Chance и Critical Damage. Для остального оружия крит теперь менее универсален.",
          "У жезлов и посохов база определяет тип урона: Searing Wand про огонь, Frigid Wand про холод.",
          "Для кастеров цель: + levels to Spells, increased Spell Damage, Gain Damage as Extra.",
          "Базы важны: Gemini Bow, Ornate Knife, Striking Spear и Chiming Staff могут давать ценность без максимального урона.",
          "Dueling Wand это популярная нейтральная база для заклинателей."
        ],
        items: [
          {
            id: "dueling-wand",
            name: "Dueling Wand",
            short: "Spell levels + spell damage",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Weapons/OneHandWeapons/Wands/Basetypes/Wand13.webp",
            rarity: "magic",
            tag: "Wand base · + spells",
            summary: "Популярная база жезла под кастеров.",
            tooltip: {
              name: "Dueling Wand",
              base: "Wand · Item Level 80+",
              meta: [{ label: "Item Level", value: "80" }],
              mods: [
                { tier: "T1", text: "+ Levels to all Spell Skills" },
                { tier: "T2", text: "Increased Spell Damage" },
                { tier: "T2", text: "Gain Damage as Extra Lightning Damage" }
              ],
              note: "Для жезлов и посохов главное это уровни заклинаний. Increased Spell Damage и Gain Damage as Extra это следующие по важности статы."
            }
          },
          {
            id: "chiming-staff",
            name: "Chiming Staff",
            short: "Sigil Power base",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Weapons/TwoHandWeapons/Staves/Basetypes/Staff06.webp",
            rarity: "rare",
            tag: "Staff base · meta",
            summary: "База для Sigil Power, которую часто используют в оффхенде.",
            tooltip: {
              name: "Chiming Staff",
              base: "Staff · Item Level 80+",
              meta: [{ label: "Item Level", value: "80" }],
              mods: [
                { tier: "T1", text: "+ Levels to all Spell Skills" },
                { tier: "T2", text: "Increased Spell Damage" },
                { tier: "T2", text: "Gain Damage as Extra Fire Damage" }
              ],
              note: "Chiming Staff ценят за Sigil Power. Хороший посох освобождает целый набор оружия под другие задачи."
            }
          },
          {
            id: "ornate-knife",
            name: "Ornate Knife",
            short: "Lucky ambush crits",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Weapons/OneHandWeapons/Daggers/Basetypes/Dagger06.webp",
            rarity: "magic",
            tag: "Dagger base · crit",
            summary: "Кинжал для билдов на критический урон.",
            tooltip: {
              name: "Ornate Knife",
              base: "Dagger · Item Level 82",
              meta: [{ label: "Item Level", value: "82" }],
              mods: [
                { tier: "T2", text: "Increased Physical Damage" },
                { tier: "T1", text: "Critical Hit Chance" },
                { tier: "T2", text: "Critical Damage Bonus" }
              ],
              note: "Для кинжалов критический шанс и критический урон особенно важны. База Ornate Knife сама по себе добавляет ценности."
            }
          }
        ]
      },
      {
        id: "jewellery",
        title: "Украшения",
        lead: "Кольца и амулеты обычно стоит поднимать: в них легко получить ценность. Но не все базы одинаково хороши в эндгейме.",
        bullets: [
          "На кольцах ищи damage to attacks или increased elemental damage, resistance и хороший implicit.",
          "На амулетах главное это + levels to skills твоего билда. Spirit и Maximum Life это бонус.",
          "Слабые базы колец и амулетов хуже масштабируются в эндгейме: Iron Ring, Crimson Amulet, Azure Amulet.",
          "Item level 75+ уже даёт доступ к топовым damage и +skill rolls на кольцах, амулетах и перчатках.",
          "Breach Ring ценен высоким quality, но его нельзя просто найти на земле."
        ],
        items: [
          {
            id: "rare-amulet-skills",
            name: "Rare Amulet",
            short: "+ skill levels и Spirit",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Amulets/Basetypes/StellarAmulet.webp",
            rarity: "rare",
            tag: "Amulet · + skills",
            summary: "Уровни навыков на амулете легко делают его дорогим.",
            tooltip: {
              name: "Rare Amulet",
              base: "Stellar Amulet · Item Level 75+",
              meta: [{ label: "Item Level", value: "75" }],
              mods: [
                { tier: "T1", text: "+1 to Level of all Projectile Skills" },
                { tier: "T2", text: "+30 to Spirit" },
                { tier: "T2", text: "+ Maximum Life" },
                { tier: "T2", text: "+30% to Lightning Resistance" }
              ],
              note: "Амулеты поднимай почти всегда. + levels to skills это главный стат, остальное добавляет ценности."
            }
          },
          {
            id: "rare-ring-damage",
            name: "Rare Ring",
            short: "Damage + resistance",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Rings/Basetypes/SapphireRing.webp",
            rarity: "rare",
            tag: "Ring · damage",
            summary: "Кольцо с уроном и resistance это хороший апгрейд.",
            tooltip: {
              name: "Rare Ring",
              base: "Sapphire Ring · Item Level 75+",
              meta: [{ label: "Item Level", value: "75" }],
              mods: [
                { tier: "T2", text: "Adds Fire Damage to Attacks" },
                { tier: "T2", text: "Adds Lightning Damage to Attacks" },
                { tier: "T2", text: "+36% to Cold Resistance" },
                { tier: "T2", text: "+30 to Maximum Life" }
              ],
              note: "На кольцах ценятся damage to attacks или increased elemental damage и resistance. Хорошая база с implicit resistance приятнее."
            }
          },
          {
            id: "iron-ring",
            name: "Iron Ring",
            short: "Слабая база для эндгейма",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Rings/Basetypes/IronRing.webp",
            rarity: "normal",
            tag: "Weak endgame base",
            summary: "Iron Ring плохо масштабируется в эндгейме.",
            tooltip: {
              name: "Iron Ring",
              base: "Ring base",
              meta: [{ label: "Implicit", value: "Adds Physical Damage to Attacks" }],
              mods: [
                { tier: "T2", text: "Adds Physical Damage to Attacks" },
                { tier: "T2", text: "+30% to Fire Resistance" },
                { tier: "T2", text: "+ Maximum Life" }
              ],
              note: "Iron Ring даёт мало пользы в late game. Хорошие роллы на нём всё ещё ценны, но на лучшей базе предмет стоил бы намного дороже."
            }
          },
        ]
      },
      {
        id: "white-bases",
        title: "Белые базы",
        lead: "Белые базы это основа крафта. В эндгейме их ценность зависит от item level, типа базы и exceptional бонусов вроде дополнительного сокета.",
        bullets: [
          "Item level 75+ подходит для колец, амулетов и перчаток с топовыми damage и +skill rolls.",
          "Item level 80+ нужен для топовых rolls жезлов и посохов.",
          "Item level 82+ нужен для топовых rolls оружия, ботинок, шлемов, брони, щитов и фокусов.",
          "Item level 83+ важен для флаконов: там открываются лучшие recovery и reduced charge rolls.",
          "Exceptional база с дополнительным сокетом может стоить огромных денег. Дополнительное quality менее ценно.",
          "Heavy Belt и Utility Belt всегда интересны как chance-базы под Headhunter и Mageblood. The Vertex и другие chance-базы зависят от лиги."
        ],
        items: [
          {
            id: "warmonger-bow",
            name: "Warmonger Bow",
            short: "Item Level 82 + extra socket",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Weapons/TwoHandWeapons/Bows/Basetypes/Bow08.webp",
            rarity: "normal",
            tag: "White base · extra socket",
            summary: "Белая база 82 уровня с дополнительным сокетом может стоить очень дорого.",
            tooltip: {
              name: "Warmonger Bow",
              base: "Bow · Item Level 82",
              meta: [{ label: "Item Level", value: "82" }, { label: "Base", value: "Warmonger Bow" }],
              mods: [
                { tier: "BASE", text: "Extra Socket" },
                { tier: "BASE", text: "Can roll top physical damage affixes at ilvl 82" }
              ],
              note: "Обычная белая база может стоить десятки divine, если у неё есть дополнительный сокет. Проверяй такие базы перед продажей."
            }
          },
          {
            id: "heavy-belt",
            name: "Heavy Belt",
            short: "Chance base для Headhunter",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Belts/Basetypes/Belt09.webp",
            rarity: "normal",
            tag: "Chance base · belt",
            summary: "Белая база Heavy Belt нужна для chance на Headhunter.",
            tooltip: {
              name: "Heavy Belt",
              base: "Belt · white base",
              meta: [{ label: "Base", value: "Heavy Belt" }],
              mods: [
                { tier: "BASE", text: "Chanceable into Headhunter" }
              ],
              note: "Heavy Belt это одна из главных chance-баз. Даже саму базу можно продать, если не хочешь рисковать."
            }
          },
          {
            id: "utility-belt",
            name: "Utility Belt",
            short: "Chance base для Mageblood",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Belts/Basetypes/Belt10.webp",
            rarity: "normal",
            tag: "Chance base · belt",
            summary: "Белая база Utility Belt нужна для chance на Mageblood.",
            tooltip: {
              name: "Utility Belt",
              base: "Belt · white base",
              meta: [{ label: "Base", value: "Utility Belt" }],
              mods: [
                { tier: "BASE", text: "Chanceable into Mageblood" }
              ],
              note: "Utility Belt и Heavy Belt остаются ценными chance-базами в каждой лиге. Проверяй их на земле."
            }
          },
          {
            id: "the-vertex",
            name: "The Vertex",
            short: "Chance base, зависит от лиги",
            icon: "https://cdn.poe2db.tw/image/Art/2DItems/Armours/Helmets/Uniques/TheVertex.webp",
            rarity: "normal",
            tag: "Chance base · league",
            summary: "The Vertex и другие chance-базы меняются в цене от лиги к лиге.",
            tooltip: {
              name: "The Vertex",
              base: "Helmet · chance base",
              meta: [{ label: "Base", value: "The Vertex" }],
              mods: [
                { tier: "BASE", text: "Can be chanced into a unique helmet" }
              ],
              note: "Цена The Vertex сильно зависит от лиги. В видео автор отмечает, что база снова стоит около 9 divine. Проверяй мету перед покупкой."
            }
          }
        ]
      },
      {
        id: "disenchant",
        title: "Разбор и разрядка",
        lead: "Предметы можно разбирать на валюту. Это отдельный источник дохода, особенно в solo self-found.",
        bullets: [
          "Разбирай superior flasks, quality armour и quality weapons.",
          "Quality armour даёт Armour Scraps, quality weapons дают Blacksmith's Whetstones.",
          "Superior flasks дают Glassblower's Baubles, которые в начале лиги стоят хорошо.",
          "Плохие уникальные предметы разбирай на Chance Shards. 10 shards дают Orb of Chance.",
          "Orb of Chance можно продать или потратить на Heavy Belt и Utility Belt.",
          "Даже мусорные уникальные предметы могут принести немного валюты через разбор."
        ],
        items: []
      }
    ]
  }
];
