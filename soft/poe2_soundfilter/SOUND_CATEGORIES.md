# Path of Exile 2 — Звуки фильтра Endgamus: Маппинг и манипуляция

## Как работает замена звуков

### Механизм

Фильтр использует команду `PlayAlertSound ID Volume`:
```
PlayAlertSound 6 140
```

Скрипт заменяет ID на имя .ogg файла:
```
PlayAlertSound "6veryvaluable.ogg" 140
```

Игра читает кастомный .ogg файл из папки фильтра вместо стандартного звука.

### Формат команды

```
PlayAlertSound <ID> <Volume>
PlayAlertSoundPositional <ID> <Volume>
```

- ID: 1-16 (номер стандартного звука)
- Volume: 0-300 (громкость)

---

## Маппинг ID → Файл → Предметы

### Sound 1 → `1maybevaluable.ogg`

| Предмет | Volume | Описание |
|---------|--------|----------|
| Sekhema Ring | 106 | Уникальное кольцо с гнёздами |
| Identified rare mods (средний) | 102 | Rare с хорошими модами |

**Когда играет:** Предмет может стоить, но не гарантированно.

---

### Sound 2 → `2currency.ogg`

| Предмет | Volume | Описание |
|---------|--------|----------|
| **Exalted Orb** | 87 | Дешёвая валюта! |
| Chaos Orb | 82 | Основная валюта |
| Greater Exalted Orb | 82 | Улучшенный Exalted |
| Perfect Orb of Augmentation | 82 | Улучшенный Augmentation |
| Identified rare mods (средний) | 78-87 | Rare с модами |
| Crafting bases (средние) | 80 | Базы для крафта |

**Когда играет:** Обычный лут, не стоит бежать.

---

### Sound 3 → `3uniques.ogg`

| Предмет | Volume | Описание |
|---------|--------|----------|
| T3 Uniques | 82 | Array Buckler, Gold Ring и т.д. |
| T4 Uniques | — | Brimmed Helm, Decorated Helm |
| Sekhema Ring (уникальное) | 106 | Кольцо с гнёздами |

**Когда играет:** Обычные уникалы, стоит подобрать.

---

### Sound 4 → `4maps.ogg`

| Предмет | Volume | Описание |
|---------|--------|----------|
| Relics (Urn, Seal) | 78-80 | Реликвии низкого тира |
| Amphora Relic | 78 | Реликвия |

**Когда играет:** Низкий приоритет, можно пропустить.

---

### Sound 5 → `5highmaps.ogg`

| Предмет | Volume | Описание |
|---------|--------|----------|
| Medium Uniques | — | Средние уникалы |

**Когда играет:** Средние уникалы, стоит подобрать.

---

### Sound 6 → `6veryvaluable.ogg` ⭐ S-TIER

| Предмет | Volume | Описание |
|---------|--------|----------|
| **Divine Orb** | 140 | ОСНОВНАЯ ВАЛЮТА |
| **Mirror of Kalandra** | ShMirror 300 | САМЫЙ РЕДКИЙ ПРЕДМЕТ |
| **Hinekora's Lock** | ShMirror 300 | Очень редкий |
| Perfect Exalted Orb | 140 | Улучшенный Exalted |
| Fracturing Orb | 140 | Разделение модов |
| Albino Rhoa Feather | 140 | Редкий артефакт |
| Preserved Cranium | 140 | Редкий артефакт |
| Omen of Chance | 152 | Редкий Omen |
| Omen of Whittling | 152 | Редкий Oimen |
| Absent Amulet | 152 | Редкий амулет |
| Reliquary Keys (редкие) | 145 | Ключи к реликвариям |
| Expedition Logbook | 150 | Логбуки экспедиций |
| Identified rare mods (最高) | 102-152 | Экстра-редкие моды |

**Когда играет:** ОСТАНОВИСЬ И ПОДБЕРИ! Это очень ценно!

---

### Sound 7 → `7chancing.ogg`

| Предмет | Описание |
|---------|----------|
| Sorcerer Boots | Башмаки для Shav's |
| Occultist's Vestment | Ряса для Shav's |
| Glorous Plate | Пластина для Kaom's |
| Zodiac Leather | Кожа для Windripper |
| Imperial Bow | Лук для Windripper |

**Когда играет:** Предметы для шансования в уникалы.

---

### Sound 12 → `12leveling.ogg`

| Предмет | Описание |
|---------|----------|
| Movement Speed Boots | Ботинки со скоростью |
| +1 Level Gems | Камни с +1 к уровню |
| Weapon upgrades | Оружие по уровню |
| Resistance rings | Кольца с сопротивлениями |

**Когда играет:** Полезно для прокачки.

---

## Звуки БЕЗ кастомных файлов

| ID | Использование в фильтре | Приоритет |
|----|------------------------|-----------|
| 8 | Не используется | — |
| 9 | Не используется | — |
| **10** | **T1 Uniques** (Abyss Tablet, Ring, Shrine Sceptre) | Максимальный! |
| **11** | **Annulment, T2 Uniques** | Высокий |
| 13 | Не используется | — |
| 14 | Не используется | — |
| 15 | Не используется | — |
| **16** | **Экстра-редкие mods, Multi-Unique bases** | Очень высокий |

### Рекомендация: добавить кастомные звуки для 10, 11, 16

Файлы для создания:
- `10t1uniques.ogg` — для T1 уникалов (самые редкие!)
- `11highvalue.ogg` — для Annulment, T2 уникалов
- `16extrarare.ogg` — для экстра-редких модов

---

## Алгоритм замены (для скрипта)

```python
import re

SOUND_MAPPING = {
    "1": "1maybevaluable.ogg",
    "2": "2currency.ogg",
    "3": "3uniques.ogg",
    "4": "4maps.ogg",
    "5": "5highmaps.ogg",
    "6": "6veryvaluable.ogg",
    "7": "7chancing.ogg",
    "12": "12leveling.ogg",
    # Добавить при необходимости:
    # "10": "10t1uniques.ogg",
    # "11": "11highvalue.ogg",
    # "16": "16extrarare.ogg",
}

def replace_sounds(filter_content):
    pattern = r'(PlayAlertSound(?:Positional)?)\s+(\d+)\s+(\d+)'
    
    def replacer(match):
        command = match.group(1)
        sound_id = match.group(2)
        volume = match.group(3)
        
        if sound_id in SOUND_MAPPING:
            custom_file = SOUND_MAPPING[sound_id]
            return f'{command} "{custom_file}" {volume}'
        return match.group(0)
    
    return re.sub(pattern, replacer, filter_content)
```

---

## Приоритет звуков (что 중요нее)

```
КРИТИЧЕСКИЙ (беги подбирать):
  Sound 6  → Divine, Mirror, S-tier
  Sound 10 → T1 Unique (без кастомного файла!)
  Sound ShMirror → Mirror of Kalandra

ВЫСОКИЙ (стоят подобрать):
  Sound 11 → Annulment, T2 Unique (без кастомного файла!)
  Sound 16 → Экстра-редкие mods (без кастомного файла!)

СРЕДНИЙ (подбери по пути):
  Sound 1  → Возможно ценные
  Sound 2  → Exalted, Chaos (дешёвая валюта!)
  Sound 3  → T3-T4 Uniques

НИЗКИЙ (можно пропустить):
  Sound 4  → Реликвии
  Sound 5  → Средние уникалы
  Sound 7  → Шансование
  Sound 12 → Прокачка
```

---

## Ссылки

- [Официальная документация фильтров](https://www.pathofexile.com/item-filter/about)
- [FilterBlade — редактор фильтров](https://www.filterblade.xyz/)
- [NeverSink's Filter for PoE2](https://github.com/NeverSinkDev/NeverSink-Filter-for-PoE2)
