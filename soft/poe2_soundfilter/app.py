import json
import re
import shutil
import traceback
import webview
from pathlib import Path

try:
    from pydub import AudioSegment
    HAS_PYDUB = True
except ImportError:
    HAS_PYDUB = False

PROJECT_DIR = Path(__file__).parent
CONFIG_FILE = PROJECT_DIR / "config.json"

SOUND_MAPPING = {
    "1":  "1maybevaluable.ogg",
    "2":  "2currency.ogg",
    "3":  "3uniques.ogg",
    "4":  "4maps.ogg",
    "5":  "5highmaps.ogg",
    "6":  "6veryvaluable.ogg",
    "7":  "7chancing.ogg",
    "12": "12leveling.ogg",
}


def load_config():
    try:
        if CONFIG_FILE.exists():
            return json.loads(CONFIG_FILE.read_text(encoding="utf-8"))
    except Exception:
        pass
    return {}


def save_config(cfg):
    CONFIG_FILE.write_text(json.dumps(cfg, indent=2, ensure_ascii=False), encoding="utf-8")


class Api:
    def get_config(self):
        try:
            cfg = load_config()
            if not cfg.get("game_dir"):
                docs = Path.home() / "Documents" / "My Games" / "Path of Exile 2"
                if docs.exists():
                    cfg["game_dir"] = str(docs)
            if not cfg.get("mp3_dir"):
                for p in [Path(r"C:\PoE2Sounds"), PROJECT_DIR / "sounds", PROJECT_DIR / "sounds_src"]:
                    if p.exists() and any(p.glob("*.mp3")):
                        cfg["mp3_dir"] = str(p)
                        break
            save_config(cfg)
            return cfg
        except Exception as e:
            return {"error": str(e)}

    def set_game_dir(self, path):
        try:
            cfg = load_config()
            cfg["game_dir"] = path
            save_config(cfg)
            return {"ok": True}
        except Exception as e:
            return {"ok": False, "error": str(e)}

    def set_mp3_dir(self, path):
        try:
            cfg = load_config()
            cfg["mp3_dir"] = path
            save_config(cfg)
            return {"ok": True}
        except Exception as e:
            return {"ok": False, "error": str(e)}

    def create_readme(self):
        try:
            cfg = load_config()
            mp3_dir = Path(cfg.get("mp3_dir", ""))
            if not mp3_dir.exists():
                return {"ok": False, "error": "Папка MP3 не найдена"}
            readme = mp3_dir / "ЗВУКИ_ИНСТРУКЦИЯ.txt"
            text = """PoE2 Sound Patcher — Инструкция по звукам
==========================================

Эти MP3 файлы будут сконвертированы в OGG и установлены в папку игры.

ФАЙЛЫ ДЛЯ КОНВЕРТАЦИИ (нужны ОБЯЗАТЕЛЬНО):
---------------------------------------------
1maybevaluable.mp3  — Возможно ценные предметы.
                       Rare с хорошими модами, T3 кольца.
                       Приоритет: B (средний).

2currency.mp3       — Обычная валюта.
                       Exalted Orb, Chaos Orb.
                       Приоритет: B (средний).

3uniques.mp3        — T3-T4 уникальные предметы.
                       Приоритет: B (средний).

4maps.mp3           — Реликвии.
                       Urn Relic, Seal Relic.
                       Приоритет: C (низкий).

5highmaps.mp3       — Средние уникалы.
                       Приоритет: C (низкий).

6veryvaluable.mp3   — Divine Orb, Mirror of Kalandra.
                       САМЫЙ ВАЖНЫЙ. Когда играет — беги подбирать!
                       Приоритет: S (максимальный).

7chancing.mp3       — Базы для шансования.
                       Приоритет: C (низкий).

12leveling.mp3      — Предметы при прокачке.
                       Ботинки со скоростью, камни +1.
                       Приоритет: C (низкий).


НЕОБЯЗАТЕЛЬНЫЕ (но можно добавить):
------------------------------------
Если создадите эти файлы — патчер автоматически подхватит их.

10t1uniques.ogg     — T1 Uniques (самые редкие).
11highvalue.ogg     — Annulment, T2 Uniques.
16extrarare.ogg     — Экстра-редкие моды.


ПРИОРИТЕТЫ:
- S = Максимальный. Подбирать ОБЯЗАТЕЛЬНО.
- B = Средний. Стоит подобрать.
- C = Низкий. Можно пропустить.

ФОРМАТЫ:
- Вход: MP3
- Выход: OGG (автоматически)
"""
            readme.write_text(text, encoding="utf-8")
            return {"ok": True, "path": str(readme)}
        except Exception as e:
            return {"ok": False, "error": str(e)}

    def browse_folder(self):
        try:
            result = window.create_file_dialog(20)
            if result and len(result) > 0:
                return {"path": result[0]}
        except Exception:
            pass
        return {"path": ""}

    def list_filters(self):
        try:
            cfg = load_config()
            game_dir = Path(cfg.get("game_dir", ""))
            if not game_dir.exists():
                return {"filters": [], "error": "Папка не найдена: " + str(game_dir)}
            filters = []
            for f in sorted(game_dir.glob("*.filter")):
                filters.append({"name": f.name, "size": f.stat().st_size, "path": str(f)})
            for f in sorted(game_dir.glob("*.txt")):
                filters.append({"name": f.name, "size": f.stat().st_size, "path": str(f)})
            return {"filters": filters}
        except Exception as e:
            return {"filters": [], "error": str(e)}

    def list_sounds(self):
        try:
            cfg = load_config()
            mp3_dir = Path(cfg.get("mp3_dir", ""))
            game_dir = Path(cfg.get("game_dir", ""))
            sounds = []
            if mp3_dir.exists():
                for num in sorted(SOUND_MAPPING.keys(), key=int):
                    ogg = SOUND_MAPPING[num]
                    mp3 = None
                    for name in [f"{num}.mp3", ogg.replace(".ogg", ".mp3")]:
                        candidate = mp3_dir / name
                        if candidate.exists():
                            mp3 = candidate
                            break
                    has_ogg = (game_dir / "sounds" / ogg).exists() if game_dir.exists() else False
                    if mp3:
                        sounds.append({"num": num, "mp3": mp3.name, "ogg": ogg,
                                       "mp3_size": mp3.stat().st_size, "has_ogg": has_ogg})
            return {"sounds": sounds}
        except Exception as e:
            return {"sounds": [], "error": str(e)}

    def convert_and_install(self):
        try:
            if not HAS_PYDUB:
                return {"ok": False, "error": "pydub не установлен. pip install pydub"}
            cfg = load_config()
            mp3_dir = Path(cfg.get("mp3_dir", ""))
            game_dir = Path(cfg.get("game_dir", ""))
            if not mp3_dir.exists():
                return {"ok": False, "error": "Папка MP3 не найдена: " + str(mp3_dir)}
            if not game_dir.exists():
                return {"ok": False, "error": "Папка игры не найдена: " + str(game_dir)}
            sounds_dir = game_dir / "sounds"
            sounds_dir.mkdir(exist_ok=True)
            converted = []
            for num, ogg_name in SOUND_MAPPING.items():
                mp3 = None
                for name in [f"{num}.mp3", ogg_name.replace(".ogg", ".mp3")]:
                    candidate = mp3_dir / name
                    if candidate.exists():
                        mp3 = candidate
                        break
                if not mp3:
                    continue
                audio = AudioSegment.from_mp3(str(mp3))
                audio.export(str(sounds_dir / ogg_name), format="ogg", codec="libvorbis")
                converted.append(mp3.name + " -> sounds/" + ogg_name)
            return {"ok": True, "converted": converted}
        except Exception as e:
            return {"ok": False, "error": str(e)}

    def patch(self, file_path="", install=False):
        try:
            if not file_path or not Path(file_path).exists():
                return {"ok": False, "error": "Файл не найден: " + str(file_path)}
            lines = Path(file_path).read_text(encoding="utf-8").splitlines(keepends=True)
            id_to_ogg = {sid: "sounds/" + ogg for sid, ogg in SOUND_MAPPING.items()}
            pattern = re.compile(r'(PlayAlertSound(?:Positional)?)\s+(\d+)\s+(\d+)', re.IGNORECASE)
            stats = {"total": 0, "replaced": 0, "skipped": 0}
            changes = []

            for i, line in enumerate(lines, 1):
                m = pattern.search(line)
                if m:
                    stats["total"] += 1
                    sid = m.group(2)
                    vol = m.group(3)
                    if sid in id_to_ogg:
                        stats["replaced"] += 1
                        old = line.rstrip()
                        new_line = pattern.sub('CustomAlertSound "' + id_to_ogg[sid] + '" ' + vol, line)
                        lines[i - 1] = new_line
                        changes.append({"line": i, "old": old, "new": new_line.rstrip()})
                    else:
                        stats["skipped"] += 1

            if install:
                cfg = load_config()
                out_name = Path(file_path).stem + ".filter"
                out_path = Path(cfg.get("game_dir", "")) / out_name
            else:
                out_name = Path(file_path).stem + ".filter"
                out_path = PROJECT_DIR / out_name

            out_path.write_text("".join(lines), encoding="utf-8")

            log_path = out_path.parent / (out_path.stem + "_patch_log.txt")
            with open(log_path, "w", encoding="utf-8") as f:
                f.write("PoE2 Sound Patcher - Log\n")
                f.write("Файл: " + str(out_path) + "\n")
                f.write("Заменено: " + str(stats["replaced"]) + "/" + str(stats["total"]) + "\n")
                f.write("Пропущено (нет кастомного звука): " + str(stats["skipped"]) + "\n")
                f.write("=" * 60 + "\n\n")
                for c in changes:
                    f.write("Строка " + str(c["line"]) + ":\n")
                    f.write("  Было:  " + c["old"] + "\n")
                    f.write("  Стало: " + c["new"] + "\n\n")

            return {"ok": True, "total": stats["total"], "replaced": stats["replaced"],
                    "skipped": stats["skipped"], "saved_to": str(out_path),
                    "log_file": str(log_path)}
        except Exception as e:
            return {"ok": False, "error": str(e)}


HTML = """<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<title>PoE2 Sound Patcher</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:'Segoe UI',sans-serif;background:#111827;color:#e5e7eb;height:100vh;overflow:hidden}
.wrap{padding:20px;height:100vh;display:flex;flex-direction:column}
h1{color:#f43f5e;font-size:28px;margin-bottom:2px}
.sub{color:#6b7280;font-size:14px;margin-bottom:14px}
.main{flex:1;display:flex;gap:14px;overflow:hidden}
.left{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:12px;padding-right:6px}
.left::-webkit-scrollbar{width:6px}.left::-webkit-scrollbar-thumb{background:#374151;border-radius:3px}
.right{width:360px;display:flex;flex-direction:column;gap:12px;flex-shrink:0}
.card{background:#1f2937;border:1px solid #374151;border-radius:8px;padding:16px}
.card h2{color:#f43f5e;font-size:14px;margin-bottom:10px;text-transform:uppercase;letter-spacing:1px}
.btn{padding:10px 20px;border:none;border-radius:5px;cursor:pointer;font-size:14px;font-weight:600;transition:.15s}
.btn-p{background:#f43f5e;color:#fff}.btn-p:hover{background:#e11d48}
.btn-s{background:#374151;color:#e5e7eb}.btn-s:hover{background:#4b5563}
.btn-g{background:#10b981;color:#fff}.btn-g:hover{background:#059669}
.btn:disabled{opacity:.3;cursor:not-allowed}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-bottom:10px}
table{width:100%;border-collapse:collapse;font-size:14px}
th{background:#111827;padding:8px 10px;text-align:left;color:#f43f5e;font-size:12px;text-transform:uppercase}
td{padding:8px 10px;border-bottom:1px solid #1f2937}
.b{display:inline-block;padding:2px 7px;border-radius:3px;font-size:11px;font-weight:700}
.bs{background:#f43f5e;color:#fff}.bb{background:#3b82f6;color:#fff}.bc{background:#6b7280;color:#fff}
.inst{background:#0f172a;border:1px solid #1e3a5f;border-radius:6px;padding:14px;font-size:15px;line-height:1.7}
.inst code{background:#1e293b;padding:2px 6px;border-radius:3px;color:#f43f5e;font-family:monospace;font-size:13px}
.inst strong{color:#f43f5e}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
.st{background:#111827;padding:10px;border-radius:6px;text-align:center}
.st .n{font-size:28px;font-weight:700;color:#f43f5e}
.st .l{font-size:11px;color:#6b7280;text-transform:uppercase}
.sel{color:#10b981;font-size:15px;margin:6px 0}
.fl{list-style:none}.fl li{padding:8px 12px;background:#111827;border-radius:5px;margin-bottom:4px;cursor:pointer;display:flex;justify-content:space-between;font-size:14px;transition:.15s}.fl li:hover{background:#374151}.fl li.active{border:1px solid #f43f5e;background:#1f2937}.fl .m{color:#6b7280;font-size:12px}
.log-box{flex:1;display:flex;flex-direction:column;background:#030712;border:1px solid #374151;border-radius:8px;padding:12px;overflow:hidden}
.log-box h2{color:#f43f5e;font-size:14px;margin-bottom:8px;text-transform:uppercase;letter-spacing:1px}
.log{flex:1;overflow-y:auto;font-family:'Consolas',monospace;font-size:13px;line-height:1.5;user-select:text}
.log div{padding:1px 0}
.log .ok{color:#10b981}.log .e{color:#f43f5e}
.pr{display:flex;gap:8px;align-items:center;margin-bottom:6px;font-size:13px}
.pr .pv{color:#6b7280;word-break:break-all;flex:1}
.pr .btn{padding:4px 10px;font-size:11px}
</style>
</head>
<body>
<div class="wrap">
<h1>PoE2 Sound Patcher</h1>
<p class="sub">Замена стандартных звуков на кастомные</p>
<div class="main">
<div class="left">
<div class="card">
<h2>Настройки</h2>
<div class="pr"><strong>Папка фильтров:</strong> <span class="pv" id="pGame">...</span><button class="btn btn-s" onclick="browseGame()">Выбрать</button></div>
<div class="pr"><strong>Папка MP3:</strong> <span class="pv" id="pMp3">...</span><button class="btn btn-s" onclick="browseMp3()">Выбрать</button><button class="btn btn-s" onclick="doCreateReadme()">Создать шпаргалку</button></div>
</div>
<div class="card">
<h2>Как пользоваться</h2>
<div class="inst">
<strong>1.</strong> Укажи папку где лежат фильтры (обычно <code>Documents/My Games/Path of Exile 2</code>)<br>
<strong>2.</strong> Укажи папку где лежат MP3 файлы звуков<br>
<strong>3.</strong> MP3 файлы должны называться: <code>1maybevaluable.mp3</code> <code>2currency.mp3</code> <code>3uniques.mp3</code> <code>4maps.mp3</code> <code>5highmaps.mp3</code> <code>6veryvaluable.mp3</code> <code>7chancing.mp3</code> <code>12leveling.mp3</code><br>
<strong>4.</strong> Нажми <strong>"Конвертировать"</strong> — MP3 сконвертируются в OGG<br>
<strong>5.</strong> Нажми <strong>"Найти"</strong> в разделе Фильтры<br>
<strong>6.</strong> Выбери <strong>оригинальный</strong> фильтр (с расширением <code>.txt</code> или свежий <code>.filter</code>)<br>
<strong>7.</strong> Нажми <strong>"Запатчить и установить"</strong><br><br>
<strong>Важно:</strong> если фильтр уже был запатчен ранее — выбирай исходный файл (.txt), иначе замены не будет. Программа создаст новый .filter с кастомными звуками.
</div>
</div>
<div class="card">
<h2>Звуки</h2>
<div class="row">
<button class="btn btn-s" onclick="doListSounds()">Проверить</button>
<button class="btn btn-g" onclick="doConvert()">Конвертировать</button>
</div>
<ul class="fl" id="sL"><li style="color:#6b7280">Нажми "Проверить"</li></ul>
</div>
<div class="card">
<h2>Таблица звуков</h2>
<table>
<tr><th>ID</th><th>Файл</th><th>Приоритет</th><th>Когда играет</th></tr>
<tr><td>1</td><td>1maybevaluable.ogg</td><td><span class="b bb">B</span></td><td>Rare с хорошими модами</td></tr>
<tr><td>2</td><td>2currency.ogg</td><td><span class="b bb">B</span></td><td>Exalted, Chaos</td></tr>
<tr><td>3</td><td>3uniques.ogg</td><td><span class="b bb">B</span></td><td>T3-T4 уникалы</td></tr>
<tr><td>4</td><td>4maps.ogg</td><td><span class="b bc">C</span></td><td>Реликвии</td></tr>
<tr><td>5</td><td>5highmaps.ogg</td><td><span class="b bc">C</span></td><td>Средние уникалы</td></tr>
<tr><td>6</td><td>6veryvaluable.ogg</td><td><span class="b bs">S</span></td><td><strong>Divine, Mirror</strong></td></tr>
<tr><td>7</td><td>7chancing.ogg</td><td><span class="b bc">C</span></td><td>Шансование</td></tr>
<tr><td>12</td><td>12leveling.ogg</td><td><span class="b bc">C</span></td><td>Прокачка</td></tr>
</table>
</div>
<div class="card">
<h2>Фильтры</h2>
<div class="row"><button class="btn btn-s" onclick="doListFilters()">Найти</button></div>
<ul class="fl" id="fL"><li style="color:#6b7280">Нажми "Найти"</li></ul>
</div>
<div class="card">
<div class="sel" id="sel">Фильтр не выбран</div>
<div class="row">
<button class="btn btn-p" id="bP" disabled onclick="doPatch(false)">Запатчить и скачать</button>
<button class="btn btn-g" id="bI" disabled onclick="doPatch(true)">Запатчить и установить</button>
</div>
<div class="stats hidden" id="stats">
<div class="st"><div class="n" id="sT">0</div><div class="l">Всего</div></div>
<div class="st"><div class="n" id="sR" style="color:#10b981">0</div><div class="l">Заменено</div></div>
<div class="st"><div class="n" id="sS" style="color:#f59e0b">0</div><div class="l">Пропущено</div></div>
</div>
</div>
</div>
<div class="right">
<div class="log-box">
<h2>Лог</h2>
<div class="log" id="log"></div>
</div>
</div>
</div>
</div>
<script>
var selP=null,selN=null;
function log(m,t){var d=document.getElementById("log"),e=document.createElement("div");e.className=t||"";e.textContent="["+new Date().toLocaleTimeString()+"] "+m;d.appendChild(e);d.scrollTop=d.scrollHeight}
function loadConfig(){window.pywebview.api.get_config().then(function(d){document.getElementById("pGame").textContent=d.game_dir||"Не указана";document.getElementById("pMp3").textContent=d.mp3_dir||"Не указана"})}
function browseGame(){window.pywebview.api.browse_folder().then(function(r){if(r.path){window.pywebview.api.set_game_dir(r.path).then(function(){document.getElementById("pGame").textContent=r.path;log("Папка фильтров: "+r.path,"ok")})}})}
function browseMp3(){window.pywebview.api.browse_folder().then(function(r){if(r.path){window.pywebview.api.set_mp3_dir(r.path).then(function(){document.getElementById("pMp3").textContent=r.path;log("Папка MP3: "+r.path,"ok")})}})}
function doCreateReadme(){window.pywebview.api.create_readme().then(function(d){if(d.ok){log("Шпаргалка создана: "+d.path,"ok")}else{log("Ошибка: "+d.error,"e")}}).catch(function(e){log("Ошибка: "+e,"e")})}
function doListSounds(){log("Проверяю звуки...");window.pywebview.api.list_sounds().then(function(d){var ul=document.getElementById("sL");ul.innerHTML="";if(d.error){log("Ошибка: "+d.error,"e")}if(!d.sounds||!d.sounds.length){ul.innerHTML="<li style='color:#6b7280'>MP3 не найдены</li>";return}d.sounds.forEach(function(s){var li=document.createElement("li");li.innerHTML="<span>"+s.mp3+" -> "+s.ogg+"</span><span class='m'>"+(s.mp3_size/1024).toFixed(0)+"KB "+(s.has_ogg?"OK":"нет OGG")+"</span>";ul.appendChild(li)});log("Звуков: "+d.sounds.length,"ok")}).catch(function(e){log("Ошибка: "+e,"e")})}
function doConvert(){log("Конвертирую...");window.pywebview.api.convert_and_install().then(function(d){if(d.ok){log("Готово: "+d.converted.join(", "),"ok");doListSounds()}else{log("Ошибка: "+d.error,"e")}}).catch(function(e){log("Ошибка: "+e,"e")})}
function doListFilters(){log("Поиск фильтров...");window.pywebview.api.list_filters().then(function(d){var ul=document.getElementById("fL");ul.innerHTML="";if(d.error){ul.innerHTML="<li style='color:#f59e0b'>"+d.error+"</li>";return}if(!d.filters.length){ul.innerHTML="<li style='color:#6b7280'>Не найдено</li>";return}d.filters.forEach(function(f){var li=document.createElement("li");li.innerHTML="<span>"+f.name+"</span><span class='m'>"+(f.size/1024).toFixed(0)+" KB</span>";li.onclick=function(){document.querySelectorAll("#fL li").forEach(function(x){x.classList.remove("active")});li.classList.add("active");selP=f.path;selN=f.name;document.getElementById("sel").textContent="Выбран: "+f.name;document.getElementById("bP").disabled=false;document.getElementById("bI").disabled=false};ul.appendChild(li)});log("Найдено: "+d.filters.length,"ok")}).catch(function(e){log("Ошибка: "+e,"e")})}
function doPatch(install){if(!selP)return;log("Патчинг...");window.pywebview.api.patch(selP,install).then(function(d){if(d.ok){document.getElementById("stats").classList.remove("hidden");document.getElementById("sT").textContent=d.total;document.getElementById("sR").textContent=d.replaced;document.getElementById("sS").textContent=d.skipped;log("Патч: "+d.replaced+"/"+d.total+" заменено, "+d.skipped+" пропущено","ok");log("Сохранено: "+d.saved_to,"ok");log("Лог изменений: "+d.log_file,"ok")}else{log("Ошибка: "+d.error,"e")}}).catch(function(e){log("Ошибка: "+e,"e")})}
loadConfig();
</script>
</body>
</html>"""

window = None

def main():
    global window
    api = Api()
    window = webview.create_window("PoE2 Sound Patcher", html=HTML, js_api=api, width=900, height=700, resizable=True, background_color="#111827")
    webview.start(debug=False)

if __name__ == "__main__":
    main()
