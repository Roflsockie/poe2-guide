Создай полностью автоматизированную систему для Path of Exile 2, которая:

1. АВТОМАТИЧЕСКИ ОТСЛЕЖИВАЕТ обновления фильтра Endgamus на FilterBlade (https://www.filterblade.xyz/)
2. СКАЧИВАЕТ новую версию при обнаружении обновления
3. АВТОМАТИЧЕСКИ ВНЕДРЯЕТ кастомные звуки в новый фильтр
4. РАБОТАЕТ ПОЛНОСТЬЮ АВТОНОМНО без ручных действий

ТЕХНИЧЕСКИЕ ТРЕБОВАНИЯ:

Язык: Python 3.10+
Библиотеки: requests, beautifulsoup4, schedule, watchdog, pathlib, re, json, logging

АРХИТЕКТУРА:

Модуль 1: UpdateChecker
- Мониторит страницу Endgamus на FilterBlade каждые 30 минут
- Сравнивает версию/хеш текущего локального файла с удалённым
- При обнаружении обновления запускает Module 2

Модуль 2: Downloader
- Скачивает новый .filter файл через API FilterBlade или прямой URL
- Сохраняет как Endgamus_New.filter во временную папку
- Создаёт резервную копию старого Endgamus.filter

Модуль 3: SoundMerger (КЛЮЧЕВОЙ)
- Парсит старый Endgamus.filter (с кастомными звуками)
- Парсит новый Endgamus_New.filter (без кастомных звуков)
- Сопоставляет блоки по:
  * Редкости (Class, Rarity, BaseLevel)
  * Тирам (DropLevel, ItemLevel)
  * Типам предметов (BaseType, Class)
- Для каждого совпадающего блока из старого фильтра:
  * Извлекает PlayAlertSound "custom_sound.ogg" Volume
  * Внедряет в соответствующий блок нового фильтра
- Сохраняет результат как Endgamus_Merged.filter

Модуль 4: FileWatcher
- Отслеживает папку Documents\My Games\Path of Exile 2\
- При изменении Endgamus.filter (если Follow обновил его) запускает Module 3
- Использует watchdog для мониторинга файловой системы

Модуль 5: ConfigManager
- Хранит настройки в config.json:
  * Путь к папке игры
  * Маппинг стандартных звуков на кастомные (JSON объект)
  * Интервал проверки обновлений
  * Пути к логам

ФОРМАТ .filter ФАЙЛА:
- Каждый блок начинается с Show/Hide
- Содержит условия: Class, Rarity, DropLevel, BaseType и т.д.
- Содержит настройки отображения: SetBorderColor, SetTextColor, PlayAlertSound
- PlayAlertSound может быть:
  * PlayAlertSound ID Volume (стандартный звук)
  * PlayAlertSound "filename.ogg" Volume (кастомный звук)
  * PlayAlertSoundPositional ID Volume

ЛОГИКА MERGE:

def merge_filters(old_filter_path, new_filter_path, output_path):
    old_blocks = parse_filter(old_filter_path)
    new_blocks = parse_filter(new_filter_path)
    
    for new_block in new_blocks:
        matching_old_block = find_match(new_block, old_blocks)
        if matching_old_block and has_custom_sound(matching_old_block):
            new_block.play_alert_sound = matching_old_block.play_alert_sound
    
    write_filter(new_blocks, output_path)

def find_match(new_block, old_blocks):
    # Приоритет сопоставления:
    # 1. Точное совпадение Class + BaseType + DropLevel
    # 2. Совпадение Class + Rarity + DropLevel range
    # 3. Совпадение Class + DropLevel range
    # 4. Fuzzy matching по комментариям блока
    pass

АВТОЗАПУСК:
- Создать Windows Task Scheduler задачу
- Запуск при старте Windows
- Повторять каждые 30 минут
- Логировать все действия в logs/

ОБРАБОТКА ОШИБОК:
- Если FilterBlade недоступен - повторить через 1 час
- Если merge не удался - сохранить старый фильтр + отправить уведомление
- Валидировать синтаксис .filter перед сохранением

СТРУКТУРА ПРОЕКТА:
poe2_filter_automation/
├── main.py
├── config.json
├── modules/
│   ├── update_checker.py
│   ├── downloader.py
│   ├── sound_merger.py
│   ├── file_watcher.py
│   └── config_manager.py
├── logs/
├── sounds/ (кастомные .ogg файлы)
└── backups/

ТРЕБОВАНИЯ К КОДУ:
- Полностью рабочий код, готовый к запуску
- Подробные комментарии на русском
- Обработка всех edge cases
- Логирование каждого шага
- Инструкция по установке и настройке в README.md

РЕЗУЛЬТАТ:
Система должна работать полностью автономно. Пользователь один раз настраивает кастомные звуки в Endgamus.filter, после чего система сама отслеживает обновления, скачивает их, внедряет кастомные звуки и подменяет файл в папке игры.
