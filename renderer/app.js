'use strict';
const api = window.tnt;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const errMsg = e => String((e && e.message) || e).replace(/^Error invoking remote method '[^']+': (Error: )?/, '');
// ---------- i18n ----------
const I18N = {
  ru: {
    // общие
    'common.search': 'Найти', 'common.save': 'Сохранить', 'common.cancel': 'Отмена', 'common.no': 'Нет', 'common.yes': 'Да',
    'common.delete': 'Удалить', 'common.install': 'Установить', 'common.installed': 'Установлено', 'common.saved': 'Сохранено',
    'common.send': 'Отправить', 'common.close': 'Закрыть', 'common.apply': 'Применить', 'common.reset': 'Сбросить',
    'common.forum': 'Форум', 'common.support': 'Поддержка', 'common.settings': 'Настройки', 'common.searching': 'Ищу…', 'common.checking': 'Проверяю…',
    'common.notFound': 'Ничего не найдено',
    // боковая панель
    'side.title': 'МОИ СБОРКИ', 'side.bedrock': 'BEDROCK', 'side.for': 'для Minecraft', 'side.new': 'Новая',
    'nav.catalog': 'Модпаки', 'nav.skin': 'Редактор скина', 'nav.account': 'Аккаунт и настройки', 'nav.admin': 'Админ-панель', 'nav.chat': 'Сообщения',
    'acct.guest': 'Гость', 'acct.none': 'аккаунт не выбран', 'acc.offlineShort': 'офлайн',
    // запуск
    'play': 'ИГРАТЬ', 'stop': 'СТОП', 'launching': 'ЗАПУСК…', 'prog.ready': 'Готов к запуску', 'play.crashed': 'Игра закрылась с ошибкой (код {code}). Журнал — во вкладке «Журнал». Если повторяется — напишите в поддержку',
    'q.folder': 'Папка игры', 'q.folderTitle': 'Открыть папку игры', 'q.mods': 'Моды', 'q.rp': 'Ресурспаки', 'q.shaders': 'Шейдеры', 'q.saves': 'Миры',
    'tab.files': 'Файлы', 'tab.mods': 'Установка модов', 'tab.res': 'Ресурсы', 'tab.set': 'Настройки сборки', 'tab.log': 'Журнал',
    // файлы
    'files.add': 'Добавить файлы', 'files.open': 'Открыть папку', 'files.root': 'Папка сборки',
    'files.empty': 'Здесь пока пусто', 'files.enable': 'Включить', 'files.disable': 'Выключить', 'files.disabledSuffix': ' · выключен',
    // моды
    'mods.hint': 'Моды Modrinth под версию и загрузчик этой сборки. Нужные зависимости ставятся сами.',
    'mods.example': 'Например: Sodium, JEI, Iris…', 'mods.recommended': 'Рекомендуемые моды',
    'mods.noRec': 'Нет рекомендаций для этой версии', 'mods.notFound': 'Ничего не найдено для этой версии и загрузчика',
    'mods.vanillaWarn': 'В сборке Vanilla моды не работают — выберите Fabric или Forge в настройках сборки',
    'deps.title': 'Установить зависимости?', 'deps.list': 'Для этого мода нужны:', 'deps.withAll': 'Установить всё', 'deps.only': 'Только этот мод', 'deps.never': 'Больше не спрашивать',
    'check.btn': 'Проверить сборку', 'check.btnTitle': 'Проверит все моды на совместимость с версией игры и найдёт недостающие зависимости',
    'check.running': 'Проверяю сборку…', 'check.ok': '✅ Всё в порядке: моды подходят под версию игры, все зависимости на месте',
    'check.problems': 'Найдены проблемы:', 'check.incompatible': 'Не подходят под версию игры / загрузчик:', 'check.missing': 'Не хватает зависимостей:',
    'check.unknown': 'Часть файлов не удалось распознать (не с Modrinth) — они не проверялись.', 'check.fix': 'Починить', 'check.fixing': 'Чиню…',
    'check.fixed': 'Готово: установлено {n} файл(ов)', 'check.fixedWithErrors': 'Установлено {n}, не удалось: {m} (список в журнале)',
    'repair.title': 'Починить сборку', 'repair.select': 'Выберите один приоритетный мод. Остальные будут удалены, а приоритетный переустановлен.',
    'repair.none': 'Нет модов', 'repair.pick': 'Выберите мод', 'repair.working': 'Чиним сборку…', 'repair.go': 'Починить', 'repair.done': 'Сборка починена',
    // настройки сборки
    'set.name': 'Название', 'set.version': 'Версия Minecraft', 'set.color': 'Цвет сборки', 'set.loader': 'Загрузчик',
    'set.ram': 'Память (RAM)', 'set.shared': 'общая', 'set.jvm': 'Аргументы JVM', 'set.delete': 'Удалить сборку',
    'set.renameLocked': 'Остановите игру, чтобы переименовать сборку',
    'confirm.deleteInst': 'Удалить «{name}» вместе с модами и мирами?', 'confirm.deletePack': 'Удалить модпак «{name}» из каталога?',
    'new.title': 'Новая сборка', 'new.namePh': 'Необязательно', 'new.version': 'Версия', 'new.snapshots': 'показать снапшоты и старые версии', 'new.create': 'Создать',
    'inst.none': 'Сборок пока нет', 'inst.noneHint': 'создайте первую кнопкой «Новая» слева',
    // каталог
    'cat.hint': 'Готовые сборки Modrinth ставятся отдельной сборкой со своими модами. Можно импортировать и свой файл .mrpack.',
    'cat.example': 'Например: Fabulously Optimized, Better MC…', 'cat.import': 'Импорт .mrpack',
    'cat.installed': 'Сборка «{name}» установлена',
    // bedrock
    'bedrock.unsupported': 'Bedrock Edition поддерживается только на Windows. На этой системе доступна только Java Edition.',
    'be.folder': 'Папка данных', 'be.addons': 'Аддоны', 'be.skins': 'Скин-паки', 'be.tabFiles': 'Содержимое', 'be.tabCat': 'Каталог аддонов',
    'be.installFile': 'Установить файл',
    'be.filesHint': 'Поддерживаются файлы .mcaddon, .mcpack, .mcworld и .mctemplate. После установки включите пак в настройках мира. Если игра открыта, перезапустите её.',
    'be.catHint': 'Аддоны и паки для Bedrock с CurseForge. Нужен бесплатный ключ (вкладка «Настройки»). Если автор запретил скачивание из программ, откроется его страница: скачайте файл и нажмите «Установить файл».',
    'be.example': 'Например: furniture, dragons, shaders…',
    'be.keyTitle': 'Ключ CurseForge', 'be.keyHint': 'Бесплатный ключ нужен только для поиска и скачивания аддонов из каталога. Получите его на console.curseforge.com (вход через аккаунт), вставьте сюда и сохраните.',
    'be.keyPh': 'Ключ CurseForge', 'be.getKey': 'Получить ключ', 'be.keySaved': 'Ключ сохранён', 'be.keyRemoved': 'Ключ удалён',
    'be.aboutTitle': 'О Bedrock в лаунчере',
    'be.about': 'Саму игру Bedrock нужно купить и установить из Microsoft Store: лаунчер её не скачивает. Он запускает игру, управляет её паками и мирами и ставит аддоны. Редактор скинов для Bedrock не работает. Bedrock есть только на Windows.',
    'be.checking': 'проверяю…', 'be.winOnly': 'только Windows', 'be.installed': 'Установлена', 'be.notInstalled': 'Не установлена',
    'be.dirFound': 'папка данных найдена', 'be.noDir': 'папки данных нет',
    'be.noteNotInstalledT': 'Игра Bedrock не найдена', 'be.noteNotInstalledS': 'Купите и установите Minecraft for Windows из Microsoft Store. Кнопка «Играть» откроет страницу магазина.',
    'be.noteNoDirT': 'Папка данных ещё не создана', 'be.noteNoDirS': 'Запустите игру один раз через кнопку «Играть», затем вернитесь сюда: управление паками и мирами заработает.',
    'be.noDirEmpty': 'Папка данных Bedrock пока не найдена', 'be.emptyPrefix': 'Нет', 'be.emptyRp': 'ресурспаков', 'be.emptyBp': 'аддонов', 'be.emptySp': 'скин-паков', 'be.emptyWorlds': 'миров',
    'be.profileTitle': 'Сборка Bedrock', 'be.applyNow': 'Применить к игре', 'be.deleteProfile': 'Удалить сборку',
    'be.profileHint': 'Кнопка «ИГРАТЬ» применяет сборку: паки и миры из неё копируются в папку игры (уже установленные не удаляются), затем игра запускается. Папка данных у Bedrock общая — сборки это наборы, которые вы включаете перед игрой.',
    'be.applied': 'Сборка «{name}» применена — запускаю игру…', 'be.profileTip': 'Создайте сборку Bedrock кнопкой «Новая» слева: у каждой свои паки и миры, как у сборок Java.',
    'be.profileChip': 'сборка Bedrock',
    'new.bedrock': 'Новая сборка Bedrock',
    'be.launching': 'Запускаю Minecraft Bedrock…', 'be.store': 'Открыл страницу Minecraft в Microsoft Store',
    'be.manual': 'Автор запретил автоскачивание: открыл его страницу. Скачайте файл и нажмите «Установить файл».', 'be.manualBtn': 'Скачайте вручную',
    'be.delConfirm': 'Удалить «{name}»? Это нельзя отменить.',
    // скин
    'skin.hint': 'Рисуйте прямо на 3D-модели: крутите её мышью, колесо — масштаб. Ctrl+Z отменяет, Ctrl+Y возвращает.',
    'skin.view3d': '3D-модель', 'skin.view2d': 'Развёртка', 'skin.base': 'Основа', 'skin.overlay': 'Накладка',
    'skin.showOverlay': 'показывать накладку', 'skin.undo': '↶ Отменить', 'skin.redo': '↷ Вернуть',
    'skin.front': 'Спереди', 'skin.back': 'Сзади', 'skin.left': 'Слева', 'skin.right': 'Справа', 'skin.spin': 'Вращать',
    'tool.pen': 'Кисть', 'tool.erase': 'Ластик', 'tool.fill': 'Заливка', 'tool.pick': 'Пипетка',
    'skin.customColor': 'Свой цвет', 'skin.slim': 'тонкие руки (Alex)', 'skin.guide': 'разметка частей тела',
    'skin.nickPh': 'Ник лицензии', 'skin.fetch': 'Взять скин', 'skin.openPng': 'Открыть PNG', 'skin.clear': 'Очистить',
    'skin.upload': 'Загрузить в аккаунт Microsoft', 'skin.restore': 'Вернуть прежний скин аккаунта',
    'skin.apply': 'Играть с этим скином (офлайн)', 'skin.csl': 'Включить скины с лицензии',
    'skin.restoreTitle': 'Вернёт скин, который был на аккаунте до вашей последней загрузки',
    'skin.applyTitle': 'Ставит CustomSkinLoader и кладёт скин в сборку',
    'skin.cslTitle': 'Ваш ник совпадает с ником лицензии — скин подтянется сам',
    'skin.saved': 'Скин сохранён',
    'skin.uploadConfirm': 'Это ИЗМЕНИТ скин вашего аккаунта Microsoft везде: в других лаунчерах (например Lunar Client) и на серверах.\n\nПрежний скин сохранится, и его можно вернуть кнопкой «Вернуть прежний скин аккаунта».\n\nПродолжить?',
    'skin.uploaded': 'Скин загружен в аккаунт. Прежний скин сохранён.', 'skin.uploadedNoBackup': 'Скин загружен в аккаунт (прежний сохранить не удалось).',
    'skin.restoreConfirm': 'Вернуть на аккаунт скин, который был до вашей последней загрузки из лаунчера?',
    'skin.restored': 'Прежний скин возвращён на аккаунт и открыт в редакторе',
    'skin.fetched': 'Скин игрока {name} загружен в редактор',
    'skin.applied': 'Скин для ника {nick} добавлен в сборку', 'skin.cslInstalled': ' (установлен CustomSkinLoader)',
    'skin.cslInstalledMsg': 'CustomSkinLoader установлен: скины лицензионных игроков подтянутся по нику',
    'skin.cslPresent': 'CustomSkinLoader уже стоит в этой сборке',
    // аккаунт
    'acc.offlineTitle': 'Офлайн-режим', 'acc.offlineHint': 'Для одиночной игры и серверов без проверки лицензии.',
    'acc.nickPh': 'Ник (3–16 символов)', 'acc.playOffline': 'Играть офлайн',
    'acc.msTitle': 'Аккаунт Microsoft', 'acc.msHint': 'Для лицензионной игры. Адреса копировать не нужно.',
    'acc.loginCode': 'Войти по коду', 'acc.loginWindow': 'Войти через окно', 'acc.logout': 'Выйти из аккаунта',
    'acc.devStep1': 'Откройте', 'acc.devStep2': '(мы уже открыли его в браузере) и введите код:',
    'acc.copyCode': 'Скопировать код', 'acc.waiting': ' ждём подтверждения', 'acc.copied': 'Код скопирован',
    'acc.siteTitle': 'Вход с сайта',
    'acc.siteHint': 'Войдите через Microsoft на сайте TnT Launcher — и аккаунт появится здесь: лаунчер находит его по IP-адресу, по кнопке на сайте или по коду.',
    'acc.openSite': 'Открыть сайт', 'acc.findAccount': 'Найти аккаунт с сайта', 'acc.codePh': 'Код с сайта (XXXX-XXXX)', 'acc.loginByCode': 'Войти по коду',
    'acc.urlPh': 'Адрес сайта (по умолчанию https://tntlauncher.app)', 'acc.saveUrl': 'Сохранить адрес', 'acc.urlSaved': 'Адрес сайта сохранён',
    'acc.updTitle': 'Обновления', 'acc.updHint': 'Версия лаунчера:', 'acc.updHint2': 'Новые версии берутся с GitHub.', 'acc.checkUpd': 'Проверить обновления',
    'acc.skinTitle': 'Скин без модов',
    'acc.skinHint': 'В офлайн-режиме игра покажет скин лицензионного игрока с этим ником: без модов, в одиночной игре и в мире «для сети». Это ваш скин, если вы введёте ник своего лицензионного аккаунта (или любого другого). На серверах скин увидят другие игроки только при входе через Microsoft: загрузите скин в аккаунт во вкладке «Скин».',
    'acc.skinNickPh': 'Ник лицензии, например Notch',
    'acc.skinNickNone': 'Не задан: в офлайн-режиме будет стандартный скин.',
    'acc.skinNickSet': 'Сейчас используется скин игрока {name} (офлайн-режим).',
    'acc.skinNickSaved': 'Скин игрока {name} будет в игре', 'acc.skinNickCleared': 'Скин сброшен',
    'acc.ramTitle': 'Память по умолчанию', 'acc.ramHint': 'В настройках каждой сборки можно задать свою.',
    'acc.reportTitle': 'Сообщить о проблеме',
    'acc.reportHint': 'Расскажите, что не так: сообщение уйдёт разработчикам. Мы сохраним ваш IP-адрес (и ник, если вы вошли через Microsoft), чтобы сообщить о решении. Ответ придёт сюда или на сайт.',
    'acc.whereLabel': 'Где проблема?', 'acc.whereLauncher': 'В лаунчере', 'acc.whereSite': 'На сайте',
    'acc.whatLabel': 'Что случилось?', 'acc.whatPh': 'Что вы делали и что пошло не так?',
    'acc.uninstallTitle': 'Удаление лаунчера',
    'acc.uninstallHint': 'Удалит TnT Launcher и все его данные: сборки, моды, настройки, скин и загруженную Java. Другие лаунчеры, обычный Minecraft и ваш Bedrock не затрагиваются. О мирах лаунчер спросит отдельно.',
    'acc.uninstallBtn': 'Удалить лаунчер…',
    'acc.loggedInAs': 'Вы вошли как {name}',
    'acc.login': 'Войти', 'acc.siteFound': 'На сайте найден аккаунт', 'acc.siteFoundQ': 'Войти в лаунчер под этим аккаунтом?',
    'acc.noAccountIp': 'На сайте нет аккаунта для вашего IP-адреса. Введите код с сайта.',
    'acc.foundConfirm': 'На сайте найден аккаунт {name}. Войти как {name}?',
    'acc.claimConfirm': 'Войти в лаунчер как {name}?',
    'acc.siteToast': 'Войдите на сайте — лаунчер предложит войти под этим аккаунтом',
    'acc.codeHint': 'Введите код с сайта: 8 символов, например ABCD-2345',
    'acc.codeExpired': 'Код с сайта устарел. Войдите на сайте заново.',
    // ошибки
    'err.loginFirst': 'Сначала войдите в аккаунт', 'err.pickInst': 'Сначала выберите сборку', 'err.versionsLoading': 'Список версий ещё грузится',
    // обновления
    'upd.available': 'Доступна новая версия', 'upd.hint': 'Установите обновление, чтобы получить последние улучшения',
    'upd.later': 'Позже', 'upd.now': 'Обновить', 'upd.latest': 'У вас последняя версия',
    'upd.noReleases': 'На GitHub пока нет опубликованных релизов', 'upd.checkFailed': 'Не удалось проверить: {error}',
    'upd.stateNew': 'Доступна версия {version}', 'upd.swipe': 'смахните', 'upd.forced': 'Эта версия больше не поддерживается — установите обновление (карточку смахнуть нельзя, ИГРАТЬ запустит установку).', 'upd.forcedNo': 'Обновление обязательно — карточку закрыть нельзя', 'upd.forcedPlay': 'Сначала обновите лаунчер — запускаю установку', 'upd.forcedState': 'Версия {version} обязательна к установке', 'upd.downloading': 'Скачиваю обновление… {pct}%',
    'upd.installing': 'Устанавливаю обновление… лаунчер сам закроется и откроется заново',
    'upd.manual': 'Откройте скачанный файл и установите вручную', 'upd.downloadFailed': 'Не удалось скачать обновление',
    // отчёты и уведомления
    'report.thanks': 'Спасибо! Мы получили сообщение. Когда проблема будет решена, вы увидите уведомление здесь или на сайте.',
    'sugg.btn': 'Посоветовать улучшение', 'sugg.title': 'Посоветовать улучшение', 'sugg.ph': 'Что улучшить? Опишите идею…', 'sugg.thanks': 'Спасибо за идею! Мы уже думаем над ней 💡', 'rep.title': 'Сообщить о проблеме',
    'notif.solved': 'Ваша проблема решена!', 'notif.feature': 'Это оказалась фича',
    'notif.bodySolved': 'Спасибо за вашу преданность!', 'notif.bodyFeature': 'Спасибо за вашу преданность, но это была фича.',
    'notif.copied': 'Текст отзыва скопирован: если поле на форуме пустое, просто вставьте его',
    'notif.review': 'Оставить отзыв на форуме',
    // удаление лаунчера
    'un.q1': 'Удалить TnT Launcher?', 'un.willDelete': 'Будет удалено:', 'un.willDeleteList': 'приложение, все сборки с модами, настройки, ваш скин и загруженная Java.',
    'un.notTouched': 'Не затрагивается:', 'un.notTouchedList': 'другие лаунчеры, обычная папка .minecraft и ваш Minecraft Bedrock с его мирами.',
    'un.continue': 'Продолжить', 'un.qWorlds': 'Хотите удалить все ваши миры?', 'un.foundWorlds': 'В сборках найдено миров: <b>{n}</b>. Что с ними сделать?',
    'un.keepAll': 'Нет, оставьте', 'un.keepAllS': 'Сохраню все миры в папку, которую вы выберете',
    'un.keepSome': 'Нет, но только некоторые', 'un.keepSomeS': 'Выберу, какие миры оставить',
    'un.delAll': 'Да, удалить', 'un.delAllS': 'Миры будут удалены вместе с лаунчером',
    'un.qSome': 'Какие миры оставить?', 'un.qSomeHint': 'Отметьте миры, которые нужно сохранить. Остальные будут удалены.',
    'un.next': 'Выбрать папку', 'un.next2': 'Далее', 'un.qFinal': 'Последнее подтверждение',
    'un.runtimesTitle': 'Удалить загруженные Java?', 'un.runtimesHint': 'По умолчанию Java останется на компьютере: она пригодится, если вы снова установите лаунчер. Отметьте версии, которые оставить, — остальные удалятся вместе с лаунчером.',
    'un.finalRuntimeKeep': 'Загруженные Java останутся на компьютере.', 'un.finalRuntimeDel': 'Загруженных Java к удалению: {n}.',
    'un.finalKeep': 'Сохраню миров: <b>{n}</b> → папка <b>{dest}</b> (внутри будет «TnT Launcher — сохранённые миры»). Остальные миры удалятся.',
    'un.finalDelAll': '<b>Все миры будут удалены без возможности восстановления.</b>', 'un.finalNoWorlds': 'Миров в сборках нет.',
    'un.thenQuits': 'Затем лаунчер закроется и удалится.', 'un.run': 'Удалить лаунчер', 'un.deleting': 'Удаляю…',
    'un.done': 'Готово', 'un.doneText': 'Лаунчер удаляется и сейчас закроется.', 'un.savedTo': 'Миры сохранены:', 'un.back': 'Назад', 'un.toCancel': 'Отмена',
    // модпаки-облако
    'cat.cloudExample': 'Поиск модпаков TnT…', 'cat.sortTrend': '🔥 В тренде', 'cat.sortPopular': '⭐ Популярные', 'cat.sortNew': 'Новые',
    'cat.mine': 'Мои', 'cat.create': 'Создать свой', 'cat.storesTitle': 'Готовые с площадок', 'cat.desc': 'Описание (необязательно)',
    'cat.tagsLabel': 'Метки', 'cat.findMods': 'Найти мод для сборки', 'cat.selected': 'В сборке', 'cat.publish': 'Опубликовать',
    'cat.by': 'от', 'cat.installs': 'установок', 'cat.install': 'Установить', 'cat.installed': 'Модпак установлен',
    'cat.empty': 'Пока нет модпаков — создайте первый!', 'cat.myEmpty': 'Вы ещё не публиковали модпаки', 'cat.delete': 'Удалить',
    'cat.deleted': 'Модпак удалён', 'cat.published': 'Модпак опубликован! Теперь он виден всем в каталоге', 'cat.cfOpen': 'Открыть на CurseForge',
    'cat.mustLogin': 'Чтобы публиковать модпаки, войдите через Microsoft', 'cat.modsN': 'модов', 'pack.confirmInstall': 'Установить модпак #%{id} из TnT?', 'upd.ready': 'Скачано — нажмите «Обновить», установка займёт секунду',
    // ресурспаки/шейдеры
    'res.title': 'Ресурспаки и шейдеры', 'res.hint': 'Ресурспаки и шейдеры с Modrinth — установка одной кнопкой в эту сборку (в папки resourcepacks / shaderpacks).', 'res.rp': 'Ресурспаки', 'res.sh': 'Шейдеры', 'res.rpExample': 'Ресурспаки: например Fresh Animations…', 'res.shExample': 'Шейдеры: например Complementary…',
    'res.installed': 'Установлено в сборку: {name}', 'res.installedShared': 'Установлено (общая папка): {name}', 'res.needInst': 'Выберите Java-сборку слева — установится в неё',
    // версии
    'ver.all': 'Все', 'ver.release': 'Релизы', 'ver.snapshot': 'Снапшоты', 'ver.beta': 'Беты', 'ver.alpha': 'Альфы', 'new.verTypes': 'Показывать версии',
    // настройки сборки
    'set.avatar': 'Аватар сборки', 'set.avatarPh': '1-2 буквы', 'set.avatarImg': 'Картинка…', 'set.avatarClear': 'Сбросить',
    'set.fps': '🚀 FPS-пресет (оптимальные JVM-флаги)', 'set.badge': '🧨 Значок TnT в чате и таблице игроков', 'set.avatarSaved': 'Аватар обновлён',
    // внешний вид
    'app.title': 'Внешний вид', 'app.theme': 'Тема', 'app.dark': 'Тёмная', 'app.light': 'Светлая', 'app.font': 'Шрифт консоли',
    'app.fontSize': 'Размер шрифта', 'app.opacity': 'Непрозрачность окна', 'app.transparent': 'Прозрачный', 'app.opaque': 'Непрозрачный', 'app.reload': 'Перезагрузить все',
    'app.limHint': 'Лимитированная тема — успейте включить; включённая остаётся навсегда',
    'lim.title': 'Не пропустите лимитированную тему!', 'lim.text': '{name} доступна только до {date}. Включите — и она останется у вас навсегда, даже когда исчезнет у остальных.', 'lim.try': 'Включить', 'lim.owned': '{name} — теперь ваша навсегда 🌴',
    // редактор скина
    'skin.hideParts': 'Скрыть части (для рисования)', 'skin.catTitle': 'Каталог скинов', 'skin.armR': 'Пр. рука', 'skin.armL': 'Лев. рука', 'skin.legR': 'Пр. нога', 'skin.legL': 'Лев. нога',
    // моды: несовместимые
    'mods.incompatible': 'Нет версии для {v} — скачать нельзя', 'mods.installedTitle': 'Установленные моды', 'mods.remove': 'Удалить', 'mods.countOff': ' · выключено: {n}',
    // поддержка
    'common.supportChat': 'Чат с поддержкой',
    // язык
    'lang.title': 'Язык интерфейса', 'lang.hint': 'Выберите язык лаунчера — настройка применяется сразу и запоминается.',
    'lang.changed': 'Язык изменён: Русский', 'lang.label': 'Language / Язык',
    // единицы и подписи
    'units.mb': ' МБ', 'units.gb': ' ГБ', 'units.m': ' млн', 'units.k': ' тыс',
    'part.head': 'Голова', 'part.body': 'Тело', 'part.armR': 'Пр. рука', 'part.legR': 'Пр. нога', 'part.armL': 'Лев. рука', 'part.legL': 'Лев. нога',
  },
  en: {
    // common
    'common.search': 'Search', 'common.save': 'Save', 'common.cancel': 'Cancel', 'common.no': 'No', 'common.yes': 'Yes',
    'common.delete': 'Delete', 'common.install': 'Install', 'common.installed': 'Installed', 'common.saved': 'Saved',
    'common.send': 'Send', 'common.close': 'Close', 'common.apply': 'Apply', 'common.reset': 'Reset',
    'common.forum': 'Forum', 'common.support': 'Support', 'common.settings': 'Settings', 'common.searching': 'Searching…', 'common.checking': 'Checking…',
    'common.notFound': 'Nothing found',
    // sidebar
    'side.title': 'MY INSTANCES', 'side.bedrock': 'BEDROCK', 'side.for': 'for Minecraft', 'side.new': 'New',
    'nav.catalog': 'Modpacks', 'nav.skin': 'Skin editor', 'nav.account': 'Account & settings', 'nav.admin': 'Admin panel', 'nav.chat': 'Messages',
    'acct.guest': 'Guest', 'acct.none': 'no account selected', 'acc.offlineShort': 'offline',
    // play
    'play': 'PLAY', 'stop': 'STOP', 'launching': 'LAUNCHING…', 'prog.ready': 'Ready to launch', 'play.crashed': 'The game exited with an error (code {code}). See the Journal tab. If it keeps happening — contact support',
    'q.folder': 'Game folder', 'q.folderTitle': 'Open the game folder', 'q.mods': 'Mods', 'q.rp': 'Resource packs', 'q.shaders': 'Shaders', 'q.saves': 'Worlds',
    'tab.files': 'Files', 'tab.mods': 'Mods', 'tab.res': 'Resources', 'tab.set': 'Instance settings', 'tab.log': 'Log',
    // files
    'files.add': 'Add files', 'files.open': 'Open folder', 'files.root': 'Instance folder',
    'files.empty': 'Nothing here yet', 'files.enable': 'Enable', 'files.disable': 'Disable', 'files.disabledSuffix': ' · disabled',
    // mods
    'mods.hint': 'Modrinth mods matching this instance\'s version and loader. Required dependencies are installed automatically.',
    'mods.example': 'Try: Sodium, JEI, Iris…', 'mods.recommended': 'Recommended mods',
    'mods.noRec': 'No recommendations for this version', 'mods.notFound': 'Nothing found for this version and loader',
    'mods.vanillaWarn': 'Mods don\'t work in a Vanilla instance — pick Fabric or Forge in the instance settings',
    'deps.title': 'Install dependencies?', 'deps.list': 'This mod requires:', 'deps.withAll': 'Install all', 'deps.only': 'Only this mod', 'deps.never': 'Don\'t ask again',
    'check.btn': 'Check instance', 'check.btnTitle': 'Checks every mod for compatibility with the game version and finds missing dependencies',
    'check.running': 'Checking instance…', 'check.ok': '✅ All good: mods match the game version, all dependencies are in place',
    'check.problems': 'Problems found:', 'check.incompatible': 'Not compatible with the game version / loader:', 'check.missing': 'Missing dependencies:',
    'check.unknown': 'Some files could not be recognized (not from Modrinth) — they were skipped.', 'check.fix': 'Fix', 'check.fixing': 'Fixing…',
    'check.fixed': 'Done: {n} file(s) installed', 'check.fixedWithErrors': 'Installed {n}, failed: {m}',
    'repair.title': 'Repair instance', 'repair.select': 'Pick one priority mod. The rest will be removed and the priority mod reinstalled.',
    'repair.none': 'No mods', 'repair.pick': 'Pick a mod', 'repair.working': 'Repairing…', 'repair.go': 'Repair', 'repair.done': 'Instance repaired',
    // instance settings
    'set.name': 'Name', 'set.version': 'Minecraft version', 'set.color': 'Instance color', 'set.loader': 'Loader',
    'set.ram': 'Memory (RAM)', 'set.shared': 'shared', 'set.jvm': 'JVM arguments', 'set.delete': 'Delete instance',
    'set.renameLocked': 'Stop the game to rename this instance',
    'confirm.deleteInst': 'Delete "{name}" with all its mods and worlds?', 'confirm.deletePack': 'Delete modpack "{name}" from the catalog?',
    'new.title': 'New instance', 'new.namePh': 'Optional', 'new.version': 'Version', 'new.snapshots': 'show snapshots and old versions', 'new.create': 'Create',
    'inst.none': 'No instances yet', 'inst.noneHint': 'create your first one with the "New" button on the left',
    // catalog
    'cat.hint': 'Ready Modrinth modpacks are installed as separate instances with their own mods. You can also import your own .mrpack file.',
    'cat.example': 'Try: Fabulously Optimized, Better MC…', 'cat.import': 'Import .mrpack',
    'cat.installed': 'Instance "{name}" installed',
    // bedrock
    'bedrock.unsupported': 'Bedrock Edition is supported only on Windows. On this OS only Java Edition is available.',
    'be.folder': 'Data folder', 'be.addons': 'Add-ons', 'be.skins': 'Skin packs', 'be.tabFiles': 'Contents', 'be.tabCat': 'Add-on catalog',
    'be.installFile': 'Install file',
    'be.filesHint': '.mcaddon, .mcpack, .mcworld and .mctemplate files are supported. After installing, enable the pack in the world settings. If the game is running, restart it.',
    'be.catHint': 'Bedrock add-ons and packs from CurseForge. A free key is required (Settings tab). If the author disallowed program downloads, their page opens: download the file and press "Install file".',
    'be.example': 'Try: furniture, dragons, shaders…',
    'be.keyTitle': 'CurseForge key', 'be.keyHint': 'A free key is needed only to search and download add-ons from the catalog. Get one at console.curseforge.com (sign in with your account), paste it here and save.',
    'be.keyPh': 'CurseForge key', 'be.getKey': 'Get key', 'be.keySaved': 'Key saved', 'be.keyRemoved': 'Key removed',
    'be.aboutTitle': 'About Bedrock in the launcher',
    'be.about': 'The Bedrock game itself must be purchased and installed from Microsoft Store: the launcher does not download it. It launches the game, manages its packs and worlds and installs add-ons. The skin editor does not work for Bedrock. Bedrock is Windows-only.',
    'be.checking': 'checking…', 'be.winOnly': 'Windows only', 'be.installed': 'Installed', 'be.notInstalled': 'Not installed',
    'be.dirFound': 'data folder found', 'be.noDir': 'no data folder',
    'be.noteNotInstalledT': 'Bedrock game not found', 'be.noteNotInstalledS': 'Buy and install Minecraft for Windows from Microsoft Store. The "Play" button opens the store page.',
    'be.noteNoDirT': 'Data folder not created yet', 'be.noteNoDirS': 'Launch the game once via the "Play" button, then come back here: pack and world management will start working.',
    'be.noDirEmpty': 'Bedrock data folder not found yet', 'be.emptyPrefix': 'No', 'be.emptyRp': 'resource packs', 'be.emptyBp': 'add-ons', 'be.emptySp': 'skin packs', 'be.emptyWorlds': 'worlds',
    'be.profileTitle': 'Bedrock instance', 'be.applyNow': 'Apply to game', 'be.deleteProfile': 'Delete instance',
    'be.profileHint': 'The PLAY button applies the instance: its packs and worlds are copied into the game folder (existing ones are not deleted) and the game launches. Bedrock has one shared data folder — instances are sets you enable before playing.',
    'be.applied': 'Instance "{name}" applied — launching the game…', 'be.profileTip': 'Create a Bedrock instance with the "New" button on the left: each has its own packs and worlds, just like Java instances.',
    'be.profileChip': 'Bedrock instance',
    'new.bedrock': 'New Bedrock instance',
    'be.launching': 'Launching Minecraft Bedrock…', 'be.store': 'Opened the Minecraft page in Microsoft Store',
    'be.manual': 'The author disallowed automatic downloads: opened their page. Download the file and press "Install file".', 'be.manualBtn': 'Download manually',
    'be.delConfirm': 'Delete "{name}"? This cannot be undone.',
    // skin
    'skin.hint': 'Paint right on the 3D model: rotate it with the mouse, zoom with the wheel. Ctrl+Z undoes, Ctrl+Y redoes.',
    'skin.view3d': '3D model', 'skin.view2d': 'Unwrap', 'skin.base': 'Base', 'skin.overlay': 'Overlay',
    'skin.showOverlay': 'show overlay', 'skin.undo': '↶ Undo', 'skin.redo': '↷ Redo',
    'skin.front': 'Front', 'skin.back': 'Back', 'skin.left': 'Left', 'skin.right': 'Right', 'skin.spin': 'Spin',
    'tool.pen': 'Pen', 'tool.erase': 'Eraser', 'tool.fill': 'Fill', 'tool.pick': 'Picker',
    'skin.customColor': 'Custom color', 'skin.slim': 'slim arms (Alex)', 'skin.guide': 'body part guides',
    'skin.nickPh': 'Premium nick', 'skin.fetch': 'Grab skin', 'skin.openPng': 'Open PNG', 'skin.clear': 'Clear',
    'skin.upload': 'Upload to Microsoft account', 'skin.restore': 'Restore previous account skin',
    'skin.apply': 'Play with this skin (offline)', 'skin.csl': 'Enable premium skins',
    'skin.restoreTitle': 'Restores the skin that was on your account before your last upload',
    'skin.applyTitle': 'Installs CustomSkinLoader and puts the skin into the instance',
    'skin.cslTitle': 'If your nick matches a premium one, the skin will load automatically',
    'skin.saved': 'Skin saved',
    'skin.uploadConfirm': 'This WILL change the skin of your Microsoft account everywhere: in other launchers (e.g. Lunar Client) and on servers.\n\nThe previous skin is backed up and can be restored with "Restore previous account skin".\n\nContinue?',
    'skin.uploaded': 'Skin uploaded to your account. The previous skin is backed up.', 'skin.uploadedNoBackup': 'Skin uploaded (couldn\'t back up the previous one).',
    'skin.restoreConfirm': 'Restore the skin that was on the account before your last upload from the launcher?',
    'skin.restored': 'Previous skin restored to the account and opened in the editor',
    'skin.fetched': 'Skin of player {name} loaded into the editor',
    'skin.applied': 'Skin for nick {nick} added to the instance', 'skin.cslInstalled': ' (CustomSkinLoader installed)',
    'skin.cslInstalledMsg': 'CustomSkinLoader installed: premium players\' skins will load by nick',
    'skin.cslPresent': 'CustomSkinLoader is already installed in this instance',
    // account
    'acc.offlineTitle': 'Offline mode', 'acc.offlineHint': 'For singleplayer and servers without license checks.',
    'acc.nickPh': 'Nick (3–16 characters)', 'acc.playOffline': 'Play offline',
    'acc.msTitle': 'Microsoft account', 'acc.msHint': 'For the licensed game. No links to copy.',
    'acc.loginCode': 'Sign in by code', 'acc.loginWindow': 'Sign in via window', 'acc.logout': 'Sign out',
    'acc.devStep1': 'Open', 'acc.devStep2': '(we\'ve already opened it in your browser) and enter the code:',
    'acc.copyCode': 'Copy code', 'acc.waiting': ' waiting for confirmation', 'acc.copied': 'Code copied',
    'acc.siteTitle': 'Sign in from the website',
    'acc.siteHint': 'Sign in via Microsoft on the TnT Launcher website and the account appears here: the launcher finds it by IP address, by the website button or by code.',
    'acc.openSite': 'Open website', 'acc.findAccount': 'Find account from website', 'acc.codePh': 'Code from website (XXXX-XXXX)', 'acc.loginByCode': 'Sign in by code',
    'acc.urlPh': 'Website URL (default https://tntlauncher.app)', 'acc.saveUrl': 'Save URL', 'acc.urlSaved': 'Website URL saved',
    'acc.updTitle': 'Updates', 'acc.updHint': 'Launcher version:', 'acc.updHint2': 'New versions come from GitHub.', 'acc.checkUpd': 'Check for updates',
    'acc.skinTitle': 'Skin without mods',
    'acc.skinHint': 'In offline mode the game will show the skin of the premium player with this nick: without mods, in singleplayer and LAN worlds. It\'s your skin if you enter the nick of your premium account (or any other). On servers others will see it only when you sign in via Microsoft: upload the skin in the "Skin" tab.',
    'acc.skinNickPh': 'Premium nick, e.g. Notch',
    'acc.skinNickNone': 'Not set: the default skin will be used in offline mode.',
    'acc.skinNickSet': 'Currently using the skin of player {name} (offline mode).',
    'acc.skinNickSaved': 'Skin of player {name} will be used in game', 'acc.skinNickCleared': 'Skin reset',
    'acc.ramTitle': 'Default memory', 'acc.ramHint': 'You can set a per-instance value in its settings.',
    'acc.reportTitle': 'Report a problem',
    'acc.reportHint': 'Tell us what\'s wrong: the message goes to the developers. We store your IP address (and nick if you\'re signed in via Microsoft) to notify you about the fix. The reply arrives here or on the website.',
    'acc.whereLabel': 'Where is the problem?', 'acc.whereLauncher': 'In the launcher', 'acc.whereSite': 'On the website',
    'acc.whatLabel': 'What happened?', 'acc.whatPh': 'What were you doing and what went wrong?',
    'acc.uninstallTitle': 'Uninstall the launcher',
    'acc.uninstallHint': 'Removes TnT Launcher and all its data: instances, mods, settings, skin and downloaded Java. Other launchers, vanilla .minecraft and your Bedrock are not touched. The launcher will ask about worlds separately.',
    'acc.uninstallBtn': 'Uninstall the launcher…',
    'acc.loggedInAs': 'Signed in as {name}',
    'acc.login': 'Sign in', 'acc.siteFound': 'Account found on the website:', 'acc.siteFoundQ': 'Sign in to the launcher with this account?',
    'acc.noAccountIp': 'No account from your IP address on the website. Enter the code from the website.',
    'acc.foundConfirm': 'Account {name} found on the website. Sign in as {name}?',
    'acc.claimConfirm': 'Sign in to the launcher as {name}?',
    'acc.siteToast': 'Sign in on the website — the launcher will offer to use that account',
    'acc.codeHint': 'Enter the code from the website: 8 characters, e.g. ABCD-2345',
    'acc.codeExpired': 'The code from the website has expired. Sign in on the website again.',
    // errors
    'err.loginFirst': 'Sign in to an account first', 'err.pickInst': 'Pick an instance first', 'err.versionsLoading': 'Version list is still loading',
    // updates
    'upd.available': 'New version available:', 'upd.hint': 'Install the update to get the latest improvements',
    'upd.later': 'Later', 'upd.now': 'Update', 'upd.latest': 'You have the latest version',
    'upd.noReleases': 'No published releases on GitHub yet', 'upd.checkFailed': 'Check failed: {error}',
    'upd.stateNew': 'Version {version} is available', 'upd.swipe': 'swipe away', 'upd.forced': 'This version is no longer supported — install the update (the card cannot be dismissed; PLAY starts the install).', 'upd.forcedNo': 'The update is mandatory — the card cannot be closed', 'upd.forcedPlay': 'Update the launcher first — starting the install', 'upd.forcedState': 'Version {version} must be installed', 'upd.downloading': 'Downloading update… {pct}%',
    'upd.installing': 'Installing the update… the launcher will close and reopen by itself',
    'upd.manual': 'Open the downloaded file and install it manually', 'upd.downloadFailed': 'Failed to download the update',
    // reports and notifications
    'report.thanks': 'Thanks! We got your message. When the problem is fixed, you\'ll see a notification here or on the website.',
    'sugg.btn': 'Suggest an improvement', 'sugg.title': 'Suggest an improvement', 'sugg.ph': 'What can we improve? Describe your idea…', 'sugg.thanks': 'Thanks for the idea! We are already thinking about it 💡',
    'rep.title': 'Report a problem',
    'notif.solved': 'Your problem is fixed!', 'notif.feature': 'It turned out to be a feature',
    'notif.bodySolved': 'Thanks for your loyalty!', 'notif.bodyFeature': 'Thanks for your loyalty, but it was a feature.',
    'notif.copied': 'Review text copied: if the field on the forum is empty, just paste it',
    'notif.review': 'Leave a review on the forum',
    // uninstall
    'un.q1': 'Uninstall TnT Launcher?', 'un.willDelete': 'Will be removed:', 'un.willDeleteList': 'the app, all instances with mods, settings, your skin and the downloaded Java.',
    'un.notTouched': 'Not touched:', 'un.notTouchedList': 'other launchers, the vanilla .minecraft folder and your Minecraft Bedrock with its worlds.',
    'un.continue': 'Continue', 'un.qWorlds': 'Do you want to delete all your worlds?', 'un.foundWorlds': 'Found <b>{n}</b> worlds in instances. What should we do with them?',
    'un.keepAll': 'No, keep them', 'un.keepAllS': 'I\'ll save all worlds to a folder you choose',
    'un.keepSome': 'No, but only some', 'un.keepSomeS': 'I\'ll pick which worlds to keep',
    'un.delAll': 'Yes, delete', 'un.delAllS': 'Worlds will be deleted along with the launcher',
    'un.qSome': 'Which worlds to keep?', 'un.qSomeHint': 'Check the worlds to keep. The rest will be deleted.',
    'un.next': 'Choose folder', 'un.next2': 'Next', 'un.qFinal': 'Final confirmation',
    'un.runtimesTitle': 'Delete the downloaded Java runtimes?', 'un.runtimesHint': 'By default Java stays on your computer: it will be reused if you install the launcher again. Check the versions to KEEP — the rest will be deleted with the launcher.',
    'un.finalRuntimeKeep': 'Downloaded Java runtimes will stay on the computer.', 'un.finalRuntimeDel': 'Java runtimes to be deleted: {n}.',
    'un.finalKeep': 'Will save <b>{n}</b> worlds → folder <b>{dest}</b> (inside: «TnT Launcher — saved worlds»). Other worlds will be deleted.',
    'un.finalDelAll': '<b>All worlds will be deleted permanently.</b>', 'un.finalNoWorlds': 'No worlds in instances.',
    'un.thenQuits': 'Then the launcher will close and uninstall.', 'un.run': 'Uninstall', 'un.deleting': 'Uninstalling…',
    'un.done': 'Done', 'un.doneText': 'The launcher is being uninstalled and will close now.', 'un.savedTo': 'Worlds saved:', 'un.back': 'Back', 'un.toCancel': 'Cancel',
    // cloud modpacks
    'cat.cloudExample': 'Search TnT modpacks…', 'cat.sortTrend': '🔥 Trending', 'cat.sortPopular': '⭐ Popular', 'cat.sortNew': 'New',
    'cat.mine': 'Mine', 'cat.create': 'Create your own', 'cat.storesTitle': 'From the stores', 'cat.desc': 'Description (optional)',
    'cat.tagsLabel': 'Tags', 'cat.findMods': 'Find a mod for the pack', 'cat.selected': 'In this pack', 'cat.publish': 'Publish',
    'cat.by': 'by', 'cat.installs': 'installs', 'cat.install': 'Install', 'cat.installed': 'Modpack installed',
    'cat.empty': 'No modpacks yet — create the first one!', 'cat.myEmpty': 'You have not published any modpacks', 'cat.delete': 'Delete',
    'cat.deleted': 'Modpack deleted', 'cat.published': 'Published! Everyone can see it now', 'cat.cfOpen': 'Open on CurseForge',
    'cat.mustLogin': 'Sign in via Microsoft to publish modpacks', 'cat.modsN': 'mods', 'pack.confirmInstall': 'Install modpack #%{id} from TnT?', 'upd.ready': 'Downloaded — press Update, install takes a second',
    // resourcepacks/shaders
    'res.title': 'Resource packs & shaders', 'res.hint': 'Resource packs and shaders from Modrinth — one click into this instance (resourcepacks / shaderpacks folders).', 'res.rp': 'Resource packs', 'res.sh': 'Shaders', 'res.rpExample': 'Resource packs: e.g. Fresh Animations…', 'res.shExample': 'Shaders: e.g. Complementary…',
    'res.installed': 'Installed into instance: {name}', 'res.installedShared': 'Installed (shared folder): {name}', 'res.needInst': 'Pick a Java instance on the left — it will install there',
    // versions
    'ver.all': 'All', 'ver.release': 'Releases', 'ver.snapshot': 'Snapshots', 'ver.beta': 'Betas', 'ver.alpha': 'Alphas', 'new.verTypes': 'Show versions',
    // instance settings
    'set.avatar': 'Instance avatar', 'set.avatarPh': '1-2 letters', 'set.avatarImg': 'Image…', 'set.avatarClear': 'Reset',
    'set.fps': '🚀 FPS preset (optimal JVM flags)', 'set.badge': '🧨 TnT badge in chat and player list', 'set.avatarSaved': 'Avatar updated',
    // appearance
    'app.title': 'Appearance', 'app.theme': 'Theme', 'app.dark': 'Dark', 'app.light': 'Light', 'app.font': 'Console font',
    'app.fontSize': 'Font size', 'app.opacity': 'Window opacity', 'app.transparent': 'Transparent', 'app.opaque': 'Opaque', 'app.reload': 'Reload all',
    'app.limHint': 'Limited theme — enable it in time; once enabled it stays forever',
    "lim.title": "Don't miss the limited theme!", "lim.text": "{name} is available only until {date}. Enable it now and it stays yours forever.", "lim.try": "Enable", "lim.owned": "{name} is yours forever now",
    // skin editor
    'skin.hideParts': 'Hide parts (for painting)', 'skin.catTitle': 'Skin catalog', 'skin.armR': 'R arm', 'skin.armL': 'L arm', 'skin.legR': 'R leg', 'skin.legL': 'L leg',
    // mods: incompatible
    'mods.incompatible': 'No version for {v} — cannot download', 'mods.installedTitle': 'Installed mods', 'mods.remove': 'Remove', 'mods.countOff': ' · disabled: {n}',
    // support
    'common.supportChat': 'Support chat',
    // language
    'lang.title': 'Interface language', 'lang.hint': 'Pick the launcher language — it applies instantly and is remembered.',
    'lang.changed': 'Language changed: English', 'lang.label': 'Language / Язык',
    // units and labels
    'units.mb': ' MB', 'units.gb': ' GB', 'units.m': 'M', 'units.k': 'K',
    'part.head': 'Head', 'part.body': 'Body', 'part.armR': 'R arm', 'part.legR': 'R leg', 'part.armL': 'L arm', 'part.legL': 'L leg',
  }
};
let currentLang = localStorage.getItem('lang') || 'ru';
function t(key, vars) {
  let s = (I18N[currentLang] || I18N.ru)[key] ?? I18N.ru[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split('{' + k + '}').join(String(v));
  return s;
}
function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = val;
    else {
      // защита: если внутри есть поля ввода — текст лежит в отдельном span, сам элемент не трогаем
      if (el.querySelector('input,select,textarea')) return;
      el.textContent = val;
    }
  });
  root.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
  document.documentElement.lang = currentLang;
  syncLangSeg();
  // Update dynamic texts
  if ($('#sideTitle')) $('#sideTitle').textContent = t('side.title');
  if ($('#playTxt')) $('#playTxt').textContent = S.busy ? t('launching') : S.playing ? t('stop') : t('play');
}
function setLang(lang) {
  // магия: плашка-волна проезжает по экрану, текст «замазывается», в середине меняется язык, всё проявляется
  if (lang === currentLang || document.body.classList.contains('lang-sweeping')) return;
  document.body.classList.add('lang-sweeping');
  setTimeout(() => {                                        // середина анимации: экран замазан — меняем язык
    currentLang = lang;
    localStorage.setItem('lang', lang);
    applyI18n();
    if (S.view === 'inst') renderInst();
    if (S.view === 'bedrock') renderBedrock();
    if (S.view === 'account') renderAccount();
    renderSide();
    toast(t('lang.changed'));
  }, 620);
  setTimeout(() => document.body.classList.remove('lang-sweeping'), 1450);
}
// подсветка активного языка в панели настроек
function syncLangSeg() {
  const segEl = $('#langSeg');
  if (segEl) $$('button', segEl).forEach(b => b.classList.toggle('on', b.dataset.lang === currentLang));
}
function initLangSwitcher() {
  const segEl = $('#langSeg');
  if (!segEl) return;
  segEl.onclick = e => { const b = e.target.closest('button'); if (b && b.dataset.lang !== currentLang) setLang(b.dataset.lang); };
  syncLangSeg();
}

document.body.dataset.platform = api.platform;

// ---------- иконки ----------
const P = {
  plus: 'M12 5v14M5 12h14', folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  trash: 'M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3', cube: 'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',
  brush: 'M18 3l3 3-9 9-4 1 1-4zM5 21c2 0 3-1 3-3', store: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  sliders: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
  terminal: 'M4 5h16v14H4zM8 10l3 2-3 2M13 15h4', upload: 'M12 16V4M7 9l5-5 5 5M4 20h16',
  key: 'M15 7a4 4 0 1 1-3 6.6L4 21v-3h3v-3h3', window: 'M3 5h18v14H3zM3 9h18', copy: 'M9 9h11v11H9zM5 15V5a2 2 0 0 1 2-2h8',
  image: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M8.5 9h.01', sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4', globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  play: 'M7 4l13 8-13 8z', stop: 'M6 6h12v12H6z', check: 'M5 13l4 4L19 7',
};
const svg = n => `<svg viewBox="0 0 24 24" fill="${n === 'play' || n === 'stop' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${P[n]}"/></svg>`;
const hydrate = (root = document) => $$('[data-i]', root).forEach(el => { if (!el.firstChild) el.innerHTML = svg(el.dataset.i); });

function toast(text, kind = '') {
  const t = document.createElement('div');
  t.className = 'toast ' + kind; t.textContent = text;
  $('#toasts').appendChild(t);
  setTimeout(() => { t.style.opacity = 0; t.style.transition = '.3s'; setTimeout(() => t.remove(), 300); }, kind === 'err' ? 7000 : 3800);
}
const av = (name, color, cls = '', inst = null, id = '') => {
  const idAttr = id ? ` id="${id}"` : '';
  if (inst && inst.avatarImg) return `<div class="av ${cls} av-img"${idAttr} style="--c:${esc(color)}"><img src="${inst.avatarImg}" alt=""></div>`;
  const txt = inst && inst.avatarText ? inst.avatarText : ((name || '?').trim()[0] || '?').toUpperCase();
  return `<div class="av ${cls}"${idAttr} style="--c:${esc(color)}">${esc(txt)}</div>`;
};
const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(1) + t('units.m') : n >= 1e3 ? Math.round(n / 1e3) + t('units.k') : String(n);
const seg = (el, val) => $$('button', el).forEach(b => b.classList.toggle('on', (b.dataset.l || b.dataset.f || b.dataset.t || b.dataset.e || b.dataset.k) === val));
const segVal = el => ($('button.on', el) || {}).dataset?.l;

// ---------- состояние ----------
const LOADER = { vanilla: 'Vanilla', fabric: 'Fabric', forge: 'Forge' };
let bedrockAllowed = false;                              // Bedrock: показываем переключатель только если игра установлена (проверяем на старте через be-info)
api.invoke('be-info').then(r => { bedrockAllowed = !!(r && r.supported && r.installed); renderSide(); }).catch(() => {});
const S = { edition: localStorage.getItem('edition') || 'java', st: null, insts: [], cur: null, bedrockId: null, view: 'inst', tab: 'files', folder: 'mods', versions: [], playing: false, busy: false, skinFace: null };
if (!bedrockAllowed && S.edition === 'bedrock') { S.edition = 'java'; localStorage.setItem('edition', 'java'); }
const cur = () => S.insts.find(i => i.id === S.cur);
const bedrockProfile = () => S.insts.find(i => i.id === S.bedrockId && i.kind === 'bedrock');

async function refresh() {
  S.insts = await api.invoke('inst-list');
  if (!cur()) S.cur = S.insts.find(i => i.kind !== 'bedrock')?.id || null;
  if (S.bedrockId && !bedrockProfile()) S.bedrockId = null;
}

// ---------- навигация ----------
function go(view) {
  S.view = view;
  $$('.page').forEach(p => p.classList.toggle('on', p.id === 'v-' + view));
  renderSide();
  if (view === 'inst') renderInst();
  if (view === 'account') renderAccount();
  if (view === 'bedrock') renderBedrock();
  if (view === 'catalog') loadPacks();
  if (view === 'admin') renderAdmin();
  if (view === 'chat') renderChat();
  $('#pages').scrollTop = 0;
}
function select(id) {
  const le = $('#log'); if (le) le.textContent = '';               // журнал — только текущей сборки
  S.edition = id === 'bedrock' ? 'bedrock' : 'java'; localStorage.setItem('edition', S.edition);
  if (id === 'bedrock') { S.bedrockId = null; go('bedrock'); return; }
  const inst = S.insts.find(i => i.id === id);
  if (inst && inst.kind === 'bedrock') { S.edition = 'bedrock'; localStorage.setItem('edition', 'bedrock'); S.bedrockId = id; go('bedrock'); return; }
  S.bedrockId = null; S.cur = id; go('inst');
}

// ---------- каталог скинов (лаунчер + skins.tntlauncher.app) ----------
const SKIN_CATALOG = [
  ['Notch', 'Создатель MC'], ['jeb_', 'jeb_'], ['Dinnerbone', 'Dinnerbone'], ['Grumm', 'Grumm'],
  ['Dream', 'Dream'], ['Technoblade', 'Techno'], ['MumboJumbo', 'Mumbo'], ['Grian', 'Grian'],
  ['CaptainSparklez', 'Sparklez'], ['Keralis', 'Keralis'], ['GoodTimesWithScar', 'Scar'], ['Tango', 'Tango'],
];
(function renderSkinCat() {
  const box = $('#skCat'); if (!box) return;
  box.innerHTML = SKIN_CATALOG.map(([n, t]) => `
    <button data-nick="${esc(n)}" title="${esc(t)} — взять этот скин">
      <img src="https://mc-heads.net/body/${encodeURIComponent(n)}/60" alt="" loading="lazy">
      <small>${esc(t)}</small>
    </button>`).join('');
  box.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    $('#skNick').value = b.dataset.nick;
    $('#skFetch').click();
  };
})();
$('#skCatAll') && ($('#skCatAll').onclick = () => api.invoke('open-external', 'https://skins.tntlauncher.app'));

function updateSkinFace() {                                 // лицо из скина редактора (голова + оверлей)
  try {
    const c = document.createElement('canvas'); c.width = c.height = 8;
    const x = c.getContext('2d');
    x.imageSmoothingEnabled = false;
    x.drawImage(sk, 8, 8, 8, 8, 0, 0, 8, 8);
    x.drawImage(sk, 40, 8, 8, 8, 0, 0, 8, 8);
    S.skinFace = c.toDataURL('image/png');
    renderSide();
  } catch {}
}

function renderSide() {
  const bedrock = S.edition === 'bedrock';
  const bedrockBtn = $('#edSeg').querySelector('[data-e=bedrock]');
  if (bedrockBtn) bedrockBtn.hidden = !bedrockAllowed;   // не на Windows переключателя Bedrock вообще нет
  if (!bedrockAllowed && S.edition === 'bedrock') S.edition = 'java';
  $('#bNew').hidden = false; $('#sideTitle').textContent = bedrock ? t('side.bedrock') : t('side.title'); seg($('#edSeg'), S.edition);
  if (bedrock) {
    const profiles = S.insts.filter(i => i.kind === 'bedrock');
    $('#instList').innerHTML =
      `<button class="inst ${S.view === 'bedrock' && !S.bedrockId ? 'on' : ''}" data-id="bedrock" style="--c:#4da3ff">${av('B', '#4da3ff')}<div><b>Minecraft: Bedrock Edition</b><small>Windows</small></div></button>` +
      profiles.map(i => `
        <button class="inst ${S.view === 'bedrock' && S.bedrockId === i.id ? 'on' : ''}" data-id="${i.id}" style="--c:${esc(i.color)}">
          ${av(i.name, i.color, '', i)}<div><b>${esc(i.name)}</b><small>${esc(t('be.profileChip'))}</small></div></button>`).join('');
  } else $('#instList').innerHTML = S.insts.filter(i => i.kind !== 'bedrock').map(i => `
    <button class="inst ${S.view === 'inst' && i.id === S.cur ? 'on' : ''}" data-id="${i.id}" style="--c:${esc(i.color)}">
      ${av(i.name, i.color, '', i)}<div><b>${esc(i.name)}</b><small>${esc(i.version)} · ${LOADER[i.loader]}</small></div></button>`).join('');
  $$('nav button').forEach(b => b.classList.toggle('on', b.dataset.v === S.view));
  const a = S.st && S.st.account;
  const avFallback = () => { const d = document.getElementById('acctAv'); if (d) d.outerHTML = av(a ? a.name : '?', a ? '#ffb82e' : '#4a5663', 'sm', null, 'acctAv'); };
  if (a && a.uuid) {
    $('#acctAv').outerHTML = `<img id="acctAv" class="av sm av-face" alt="" src="https://mc-heads.net/avatar/${encodeURIComponent(a.uuid)}/48">`;
    const el = document.getElementById('acctAv'); if (el) el.onerror = avFallback;
  } else if (a && S.skinFace) {
    $('#acctAv').outerHTML = `<img id="acctAv" class="av sm av-face" alt="" src="${S.skinFace}">`;
  } else if (a && a.name) {
    $('#acctAv').outerHTML = `<img id="acctAv" class="av sm av-face" alt="" src="https://mc-heads.net/avatar/${encodeURIComponent(a.name)}/48">`;
    const el = document.getElementById('acctAv'); if (el) el.onerror = avFallback;
  } else {
    $('#acctAv').outerHTML = av('?', '#4a5663', 'sm', null, 'acctAv');
  }
  $('#acctName').textContent = a ? a.name : t('acct.guest');
  $('#acctSub').textContent = a ? (a.type === 'microsoft' ? 'Microsoft' : t('acc.offlineShort')) : t('acct.none');
}
$('#edSeg').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  S.edition = b.dataset.e; localStorage.setItem('edition', S.edition);
  if (S.edition === 'bedrock') { S.bedrockId = null; go('bedrock'); } else { S.bedrockId = null; go('inst'); }
};
$('#instList').onclick = e => { const b = e.target.closest('.inst'); if (b) select(b.dataset.id); };
$$('nav button').forEach(b => b.onclick = () => go(b.dataset.v));
$('#acct').onclick = () => go('account');

// ---------- страница сборки ----------
function renderInst() {
  const i = cur();
  const hero = $('#hero');
  if (!i) {
    $('#hAv').outerHTML = av('+', '#4a5663', 'xl', null, 'hAv');
    $('#hName').textContent = t('inst.none');
    $('#hChips').innerHTML = `<span class="chip">${esc(t('inst.noneHint'))}</span>`;
    $('#bPlay').disabled = true; return;
  }
  hero.style.setProperty('--c', i.color);
  $('#hAv').outerHTML = av(i.name, i.color, 'xl', i, 'hAv');
  $('#hName').textContent = i.name;
  $('#hChips').innerHTML = `<span class="chip">${esc(i.version)}</span><span class="chip ${i.loader}">${LOADER[i.loader]}</span><span class="chip">${((i.ram || S.st.ram) / 1024).toFixed(1)}${esc(t('units.gb'))}</span>`;
  setPlayUi();
  fillSettings(i);
  const modsTab = $('#tabs [data-t=mods]');
  if (modsTab) modsTab.hidden = i.loader === 'vanilla';            // в Vanilla вкладки модов нет вообще
  const quickMods = $('#quickMods'), folderMods = $('#folderSeg [data-f=mods]');
  if (quickMods) quickMods.hidden = i.loader === 'vanilla';        // и кнопка «Моды» в быстрых
  if (folderMods) folderMods.hidden = i.loader === 'vanilla';      // и папка «Моды» в файлах
  if (S.tab === 'mods' && i.loader === 'vanilla') setTab('files');
  renderFiles();
}

function setTab(t) {
  const i = cur();
  if (t === 'mods' && i && i.loader === 'vanilla') t = 'files';   // в Vanilla моды не работают — вкладки нет
  S.tab = t;
  $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === t));
  $$('#v-inst .pane').forEach(p => p.classList.toggle('on', p.id === 'p-' + t));
  if (t === 'mods') { loadRecommendedMods(); renderInstalledMods(); }
  if (t === 'res') { const g = $('#resList'); g.classList.remove('anim'); void g.offsetWidth; g.classList.add('anim'); if (!g.children.length) searchRes('resourcepack'); }
}
$('#tabs').onclick = e => { const b = e.target.closest('button'); if (b) setTab(b.dataset.t); };

// -- запуск
async function openRepair() {
  const i = cur(); if (!i) return;
  const files = await api.invoke('files-list', { id: i.id, folder: 'mods' });
  const list = $('#repairList');
  list.innerHTML = files.map(f => `<label class="item"><input type="radio" name="prio" value="${esc(f.name)}"> ${esc(f.name)}</label>`).join('') || `<div class="empty">${esc(t('repair.none'))}</div>`;
  const dlg = $('#dRepair');
  dlg.showModal();
  $('#repairOk').onclick = async () => {
    const prio = list.querySelector('input:checked')?.value;
    if (!prio) { toast(t('repair.pick'), 'warn'); return; }
    dlg.close();
    toast(t('repair.working'));
    try {
      const r = await api.invoke('mods-repair', { id: S.cur, priority: prio });
      toast(r.message || t('repair.done'));
      renderFiles();
      // Убираем кнопку ремонта после успеха
      const btn = document.getElementById('bRepair');
      if (btn) btn.remove();
    } catch (e) {
      toast(errMsg(e), 'err');
    }
  };
  $('#repairCancel').onclick = () => dlg.close();
}

function setPlayUi() {
  const b = $('#bPlay');
  b.classList.toggle('stop', S.playing);
  b.disabled = S.busy;
  $('#playTxt').textContent = S.busy ? t('launching') : S.playing ? t('stop') : t('play');
  b.querySelector('[data-i]').innerHTML = svg(S.playing ? 'stop' : 'play');
  $('#bar').classList.toggle('busy', S.busy);
}
function setProg(text, frac) {
  $('#pText').textContent = text;
  $('#bar i').style.width = (S.busy && !frac ? 30 : Math.round((frac || 0) * 100)) + '%';
}
$('#bPlay').innerHTML = `<i data-i="play"></i><span id="playTxt">${t('play')}</span>`;
$('#bPlay').onclick = async () => {
  if (S.playing) { S.stopping = true; await api.invoke('stop'); return; }
  if (updInfo && updInfo.forced) { toast(t('upd.forcedPlay'), 'warn'); $('#updNow').click(); return; }   // ниже минимальной версии — сначала обновление
  const i = cur(); if (!i) return;
  if (!S.st.account) { toast(t('err.loginFirst'), 'warn'); go('account'); return; }
  S.busy = true; setPlayUi(); setTab('log');
  try { await api.invoke('play', i.id); S.playing = true; S.playTs = Date.now(); await refresh(); }
  catch (e) {
    toast(errMsg(e), 'err'); log('Error: ' + errMsg(e)); setProg(t('prog.ready'), 0);
    // Show repair button if crash
    if (!document.getElementById('bRepair')) {
      const btn = document.createElement('button');
      btn.id = 'bRepair'; btn.className = 'btn'; btn.textContent = t('repair.title');
      btn.onclick = openRepair;
      $('#hero').appendChild(btn);
    }
  }
  S.busy = false; setPlayUi();
};
api.onProgress(p => setProg(p.text, p.frac));
api.onClosed(code => {
  const crashed = S.playing && !S.stopping && code && code !== 0 && Date.now() - (S.playTs || 0) < 120000;
  S.playing = false; S.busy = false; S.stopping = false; setPlayUi(); setProg(t('prog.ready'), 0);
  if (crashed) toast(t('play.crashed', { code }), 'err');
});
const logEl = $('#log');
function log(m) { logEl.textContent += String(m).replace(/\s+$/, '') + '\n'; if (logEl.textContent.length > 120000) logEl.textContent = logEl.textContent.slice(-80000); logEl.scrollTop = logEl.scrollHeight; }
api.onLog(log);

// -- файлы
async function renderFiles() {
  const i = cur(); if (!i) { $('#fList').innerHTML = ''; return; }
  const files = await api.invoke('files-list', { id: i.id, folder: S.folder });
  $('#fList').innerHTML = files.length ? files.sort((a, b) => a.name.localeCompare(b.name)).map(f => `
    <div class="item ${f.enabled ? '' : 'off'}" data-n="${esc(f.name)}">
      <span class="nm">${esc(f.name.replace(/\.disabled$/, ''))}</span><small>${f.size ? (f.size / 1048576).toFixed(2) + esc(t('units.mb')) : ''}${f.enabled ? '' : esc(t('files.disabledSuffix'))}</small>
      ${S.folder !== 'saves' ? `<button class="btn sm" data-a="t">${esc(f.enabled ? t('files.disable') : t('files.enable'))}</button>` : ''}
      <button class="btn sm danger" data-a="d">${esc(t('common.delete'))}</button></div>`).join('') : `<div class="empty">${esc(t('files.empty'))}</div>`;
}
$('#folderSeg').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.folder = b.dataset.f; seg($('#folderSeg'), S.folder); renderFiles(); };
$('#fList').onclick = async e => {
  const b = e.target.closest('button'); if (!b) return;
  const name = b.closest('.item').dataset.n, arg = { id: S.cur, folder: S.folder, name };
  try {
    if (b.dataset.a === 't') await api.invoke('file-toggle', arg);
    else if (confirm(`${t('common.delete')} «${name}»?`)) await api.invoke('file-delete', arg);
    renderFiles();
  } catch (er) { toast(errMsg(er), 'err'); }
};
$('#fAdd').onclick = async () => { await api.invoke('file-add', { id: S.cur, folder: S.folder }); renderFiles(); };
$('#fOpen').onclick = () => api.invoke('inst-open', { id: S.cur, folder: S.folder });
$('#fRoot').onclick = () => api.invoke('inst-open', { id: S.cur });

// -- карточки Modrinth
const card = (h, btn) => `<div class="card-item${h.incompatible ? ' off' : ''}" data-id="${esc(h.id)}" data-title="${esc(h.title)}">
  <div class="ci-ico">${h.icon ? `<img src="${esc(h.icon)}" alt="">` : esc(h.title[0])}</div>
  <div class="ci-body"><b>${esc(h.title)}</b><p>${esc(h.desc)}</p><small>${fmt(h.downloads)} · ${esc(h.author || '')}${h.incompatible ? ' · ⚠ нет версии для ' + esc(cur()?.version || '') : ''}</small></div>
  <button class="btn primary sm" data-a="install" ${h.incompatible ? 'disabled' : ''}>${h.incompatible ? '✕' : btn}</button></div>`;
const skeleton = el => el.innerHTML = `<div class="empty">${esc(t('common.searching'))}</div>`;

async function loadRecommendedMods() {
  const i = cur(); if (!i || i.loader === 'vanilla') return;
  if ($('#mQ').value.trim()) return; // only if search empty
  skeleton($('#mList'));
  try {
    // Popular recommended: Fabric API, Sodium, Iris (search or specific)
    const popular = i.loader === 'forge' ? ['jei', 'appleskin', 'sodium'] : ['fabric-api', 'sodium', 'iris'];
    const hits = []; const seen = new Set();
    for (const slug of popular) {
      try {
        const res = await api.invoke('mods-search', { id: i.id, q: slug });
        const h = res && res[0];
        if (h && h.id && !seen.has(h.id)) { seen.add(h.id); hits.push(h); }   // без пустых слотов и дублей
      } catch {}
    }
    if (!hits.length) {
      const res = await api.invoke('mods-search', { id: i.id, q: '' });
      hits.push(...(res || []).slice(0, 6));
    }
    $('#mList').innerHTML = hits.length ? `<p class="hint">${esc(t('mods.recommended'))}</p>` + hits.map(h => card(h, t('common.install'))).join('') : `<div class="empty">${esc(t('mods.noRec'))}</div>`;
  } catch (e) { $('#mList').innerHTML = ''; }
}

let mSrc = 'mr';
$('#mSrc').onclick = e => { const b = e.target.closest('button'); if (b) { mSrc = b.dataset.s; seg($('#mSrc'), mSrc); } };
async function searchMods() {
  const i = cur(); if (!i) return;
  if (i.loader === 'vanilla') { toast(t('mods.vanillaWarn'), 'warn'); return; }
  skeleton($('#mList'));
  try {
    if (mSrc === 'cf') {                                 // CurseForge: ставим напрямую в эту сборку
      const hits = await api.invoke('cf-search', { q: $('#mQ').value, type: 'mod' });
      $('#mList').innerHTML = hits.length ? hits.map(h => `
        <div class="card-item" data-cf="${esc(h.id)}">
          <div class="ci-ico">${h.icon ? `<img src="${esc(h.icon)}" alt="">` : esc(h.title[0])}</div>
          <div class="ci-body"><b>${esc(h.title)}</b><p>${esc(h.desc)}</p><small>CurseForge · ${fmt(h.downloads)}</small></div>
          <button class="btn primary sm" data-a="cf-install">${esc(t('common.install'))}</button></div>`).join('') : `<div class="empty">${esc(t('common.notFound'))}</div>`;
      return;
    }
    const hits = await api.invoke('mods-search', { id: i.id, q: $('#mQ').value });
    $('#mList').innerHTML = hits.length ? hits.map(h => card(h, t('common.install'))).join('') : `<div class="empty">${esc(t('mods.notFound'))}</div>`;
  } catch (e) { $('#mList').innerHTML = ''; toast(errMsg(e), 'err'); }
}
// установленные моды: сколько их (включая выключенные) и удаление в один клик
async function renderInstalledMods() {
  let box = $('#mInstalled');
  if (!box) {
    const modsPane = $('#p-mods');
    const h = document.createElement('h3'); h.className = 'sub'; h.textContent = t('mods.installedTitle');
    box = document.createElement('div'); box.id = 'mInstalled'; box.className = 'instmods';
    modsPane.append(h, box);
  }
  const i = cur(); if (!i) { box.innerHTML = ''; return; }
  try {
    const files = await api.invoke('files-list', { id: i.id, folder: 'mods' });
    const off = files.filter(f => !f.enabled).length;
    box.innerHTML = `<span class="muted small">${files.length}${off ? esc(t('mods.countOff', { n: off })) : ''}</span>` +
      (files.length ? files.sort((a, b) => a.name.localeCompare(b.name)).map(f => `
        <span class="selchip"><i>${esc(f.name.replace(/\.disabled$/, '').replace(/\.(jar|zip)$/i, ''))}</i>${f.enabled ? '' : ' <small>(off)</small>'} <b data-del="${esc(f.name)}">×</b></span>`).join('') : `<span class="muted small">—</span>`);
  } catch { box.innerHTML = ''; }
  box.onclick = async e => {                          // удаление в один клик (вешаем после создания блока)
    const b = e.target.closest('[data-del]'); if (!b) return;
    const name = b.dataset.del;
    try { await api.invoke('file-delete', { id: S.cur, folder: 'mods', name }); renderInstalledMods(); renderFiles(); }
    catch (er) { toast(errMsg(er), 'err'); }
  };
}
$('#mGo').onclick = searchMods;
$('#mQ').onkeydown = e => { if (e.key === 'Enter') searchMods(); };
$('#mList').onclick = async e => {
  const cf = e.target.closest('[data-a=cf-install]');
  if (cf) {
    const c = cf.closest('.card-item');
    cf.textContent = '…'; cf.disabled = true;
    try { const fn = await api.invoke('cf-install', { id: c.dataset.cf, instId: S.cur }); toast(t('common.installed') + ': ' + fn); renderFiles(); renderInstalledMods(); }
    catch (er) { cf.textContent = t('common.install'); cf.disabled = false; toast(errMsg(er), 'err'); }
    return;
  }
  const b = e.target.closest('[data-a=install]'); if (!b) return;
  const id = b.closest('.card-item').dataset.id;
  const auto = localStorage.getItem('auto_download_deps') === 'true';
  b.textContent = '…'; b.disabled = true;
  try {
    let skipDeps = false;
    if (!auto) {
      // спрашиваем только если у мода РЕАЛЬНО есть обязательные зависимости — и показываем какие
      let deps = [];
      try { deps = (await api.invoke('mods-deps', { id: S.cur, project: id })).deps || []; } catch {}
      if (deps.length) {
        $('#depsList').innerHTML = `${esc(t('deps.list'))}<ul style="margin:8px 0 0 18px">${deps.map(d => `<li>${esc(d.title)}</li>`).join('')}</ul>`;
        const dlg = $('#dDeps');
        dlg.showModal();
        skipDeps = await new Promise(res => {
          $('#depsYes').onclick = () => { if ($('#depsNever').checked) localStorage.setItem('auto_download_deps', 'true'); res(false); dlg.close(); };
          $('#depsNo').onclick = () => { res(true); dlg.close(); };     // «Только этот мод» — без зависимостей
        });
      }
    }
    const done = await api.invoke('mods-install', { id: S.cur, project: id, skipDeps });
    b.textContent = t('common.installed'); toast(t('common.installed') + ': ' + done.join(', ')); renderFiles(); renderInstalledMods();
  } catch (er) { b.textContent = t('common.install'); b.disabled = false; toast(errMsg(er), 'err'); }
};

// ---------- Проверить сборку ----------
let lastCheck = null;
$('#mCheck').onclick = async () => {
  const i = cur(); if (!i) return;
  const btn = $('#mCheck'), box = $('#mCheckResult');
  btn.disabled = true;
  box.hidden = false; box.innerHTML = `<p class="hint">${esc(t('check.running'))}</p>`;
  try {
    lastCheck = await api.invoke('mods-check', { id: i.id });
    renderCheck(lastCheck);
  } catch (e) { box.hidden = true; toast(errMsg(e), 'err'); }
  btn.disabled = false;
};
function renderCheck(c) {
  const box = $('#mCheckResult');
  const i = cur();
  if (!c) { box.hidden = true; return; }
  const problems = (c.incompatible?.length || 0) + (c.missing?.length || 0);
  if (!problems) {
    box.innerHTML = `<p class="hint" style="color:var(--green)">${esc(t('check.ok'))}</p>`;
    return;
  }
  const li = arr => arr.map(x => `<li>${esc(x.title || x.file || x)}</li>`).join('');
  box.innerHTML = `<div class="panel" style="margin:0 0 12px">
    <p class="hint" style="margin:0 0 6px"><b>${esc(t('check.problems'))}</b></p>
    ${c.incompatible?.length ? `<p class="hint">${esc(t('check.incompatible'))}</p><ul class="hint" style="margin:2px 0 8px 18px">${li(c.incompatible)}</ul>` : ''}
    ${c.missing?.length ? `<p class="hint">${esc(t('check.missing'))}</p><ul class="hint" style="margin:2px 0 8px 18px">${li(c.missing)}</ul>` : ''}
    ${c.unknown?.length ? `<p class="hint">${esc(t('check.unknown'))}</p>` : ''}
    <button class="btn primary" id="mFix"><i data-i="check"></i><span>${esc(t('check.fix'))}</span></button>
  </div>`;
  hydrate(box);
  $('#mFix').onclick = async () => {
    const f = $('#mFix'); f.disabled = true; f.textContent = t('check.fixing');
    try {
      const r = await api.invoke('mods-fix', { id: S.cur, check: lastCheck });
      toast(r.failed.length ? t('check.fixedWithErrors', { n: r.done.length, m: r.failed.length }) : t('check.fixed', { n: r.done.length }));
      lastCheck = await api.invoke('mods-check', { id: S.cur });
      renderCheck(lastCheck);
      renderFiles();
    } catch (e) { toast(errMsg(e), 'err'); f.disabled = false; f.textContent = t('check.fix'); }
  };
}

// -- настройки сборки
function fillVersions(sel, selected, all) {
  const types = verFilter ? verFilter.on : new Set(['release']);
  sel.innerHTML = S.versions.filter(v => types.has(v.type) || v.id === selected || all).map(v => `<option ${v.id === selected ? 'selected' : ''}>${v.id}</option>`).join('');
}
function fillSettings(i) {
  $('#sName').value = i.name; $('#sJvm').value = i.jvm || '';
  $('#sFps').checked = !!i.optimize; $('#sAvatarText').value = i.avatarText || '';
  $('#sBadgeRow').hidden = i.loader !== 'fabric'; $('#sBadge').checked = i.tntBadge !== false;
  fillVersions($('#sVer'), i.version, true); $('#sVer').value = i.version;
  seg($('#sLoader'), i.loader);
  const r = $('#sRam'); r.max = Math.max(2048, Math.floor(S.st.totalMemMB / 512) * 512); r.value = i.ram || S.st.ram;
  $('#sDef').checked = !i.ram; ramLabel(); markColor(i);
}
const ramLabel = () => $('#sRamV').textContent = $('#sDef').checked ? `(${t('set.shared')})` : ($('#sRam').value / 1024).toFixed(1) + ' GB';
$('#sRam').oninput = () => { $('#sDef').checked = false; ramLabel(); };
$('#sDef').onchange = ramLabel;
$('#sLoader').onclick = e => { const b = e.target.closest('button'); if (b) seg($('#sLoader'), b.dataset.l); };
$('#sSave').onclick = async () => {
  try {
    await api.invoke('inst-update', { id: S.cur, patch: { name: $('#sName').value, version: $('#sVer').value, loader: segVal($('#sLoader')), jvm: $('#sJvm').value.trim(), ram: $('#sDef').checked ? null : +$('#sRam').value, optimize: $('#sFps').checked, tntBadge: $('#sBadge').checked } });
    const at = $('#sAvatarText').value.trim().slice(0, 2);
    if (at !== (cur().avatarText || '')) await api.invoke('inst-avatar', { id: S.cur, text: at });
    await refresh(); renderSide(); renderInst(); toast(t('common.saved'));
  } catch (e) { toast(errMsg(e), 'err'); }
};
$('#sAvatarImg').onclick = async () => {
  try { const img = await api.invoke('avatar-pick'); if (img) { await api.invoke('inst-avatar', { id: S.cur, img }); await refresh(); renderSide(); renderInst(); toast(t('set.avatarSaved')); } }
  catch (e) { toast(errMsg(e), 'err'); }
};
$('#sAvatarClear').onclick = async () => { await api.invoke('inst-avatar', { id: S.cur, text: '', img: null }); await refresh(); renderSide(); renderInst(); };
$('#sPublish').onclick = () => { const i = cur(); if (!i) return; openPackBuilder({ instId: i.id, name: i.name, version: i.version, loader: i.loader }); };
$('#sSendPriv').onclick = () => { const i = cur(); if (!i) return; openPackBuilder({ instId: i.id, name: i.name, version: i.version, loader: i.loader, private: true }); };
$('#sDel').onclick = async () => {
  const i = cur(); if (!i || !confirm(t('confirm.deleteInst', { name: i.name }))) return;
  await api.invoke('inst-delete', i.id); await refresh(); go('inst');
};

// ---------- новая сборка ----------
$('#bNew').onclick = () => {
  const bedrock = S.edition === 'bedrock';
  $('#dNewJava').hidden = bedrock;                                   // у Bedrock-сборок нет версии и загрузчика
  $('#dNew').querySelector('h3').textContent = bedrock ? t('new.bedrock') : t('new.title');
  $('#dName').value = '';
  if (!bedrock) { fillVersions($('#dVer'), S.versions.find(v => v.type === 'release')?.id, false); seg($('#dLoader'), 'vanilla'); }
  $('#dNew').showModal();
};
// фильтр типов версий: чипы (релизы/снапшоты/беты/альфы) — любые комбинации
const verFilter = { on: new Set(['release']) };
$('#dVerFilter').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const f = b.dataset.f;
  if (verFilter.on.has(f)) { if (f !== 'release' || verFilter.on.size > 1) verFilter.on.delete(f); }   // хотя бы один тип включён
  else verFilter.on.add(f);
  $$('#dVerFilter button').forEach(x => x.classList.toggle('on', verFilter.on.has(x.dataset.f)));
  fillVersions($('#dVer'), $('#dVer').value, false);
};
$('#dLoader').onclick = e => { const b = e.target.closest('button'); if (b) seg($('#dLoader'), b.dataset.l); };
$('#dCancel').onclick = () => $('#dNew').close();
$('#dOk').onclick = async () => {
  if (S.edition === 'bedrock') {
    try {
      const i = await api.invoke('inst-create', { name: $('#dName').value, kind: 'bedrock' });
      $('#dNew').close(); await refresh(); select(i.id);
    } catch (e) { toast(errMsg(e), 'err'); }
    return;
  }
  const v = $('#dVer').value; if (!v) { toast(t('err.versionsLoading'), 'warn'); return; }
  const i = await api.invoke('inst-create', { name: $('#dName').value, version: v, loader: segVal($('#dLoader')) });
  $('#dNew').close(); await refresh(); S.tab = 'files'; setTab('files'); select(i.id);
};

// ---------- Модпаки: облако tntlauncher.app + площадки + ресурспаки/шейдеры ----------
const PACK_COLOR = id => ['#ff4d36', '#ffb82e', '#34d399', '#4da3ff', '#a78bfa', '#fb923c'][Number(id) % 6];
let pkTag = '', pkSort = 'trend', pkMine = false, pkTagNames = {};
function renderPkTags() {
  const chips = [['', t('ver.all') || 'Все']].concat(Object.entries(pkTagNames));
  $('#pkTags').innerHTML = chips.map(([k, n]) => `<button class="tagchip ${k === pkTag ? 'on' : ''}" data-t="${esc(k)}">${esc(n)}</button>`).join('');
}
async function loadPacks() {
  loadFeed();
  const list = $('#pkList');
  list.innerHTML = `<div class="empty">${esc(t('common.checking'))}</div>`;
  try {
    const r = await api.invoke('packs-cloud-list', { q: $('#pkQ').value, tag: pkTag, sort: pkSort, mine: pkMine });
    pkTagNames = r.tags || {};
    renderPkTags();
    const items = r.list || [];
    list.innerHTML = items.length ? items.map(pk => `
      <div class="pack-card" data-id="${pk.id}">
        ${av(pk.name, PACK_COLOR(pk.id), '', { avatarText: (pk.name || 'M').replace(/[^\p{L}\p{N} ]/gu, '').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'M' })}
        <div class="pc-body">
          <b>${esc(pk.name)} ${pk.mine ? `<span class="mine-badge">${pk.visibility === 'private' ? '🔒 личная' : pk.status === 'pending' ? '⏳ на проверке' : pk.status === 'rejected' ? '❌ отклонён' : 'ваша'}</span>` : ''}</b>
          <div class="pc-meta">${esc(t('cat.by'))} ${esc(pk.author.name)}${pk.author.admin ? ' 👑' : ''} · ${esc(pk.version)} · ${LOADER[pk.loader] || pk.loader} · ${(pk.mods || []).length} ${esc(t('cat.modsN'))} · ${fmt(pk.installs)} ${esc(t('cat.installs'))}</div>
          <div class="pc-tags">${(pk.tagNames || []).map(x => `<span class="minitag">${esc(x)}</span>`).join(' ')}</div>
          ${pk.desc ? `<p>${esc(pk.desc)}</p>` : ''}
        </div>
        <div class="pc-acts">
          ${pk.server ? `<button class="btn primary sm" data-a="join">🎮 ${esc(pk.server.name)}</button>` : ''}
          <button class="btn primary sm" data-a="install">${esc(t('cat.install'))}</button>
          <button class="btn ghost sm" data-a="com" title="Комментарии">💬</button>
          ${pk.mine ? `<button class="btn ghost sm" data-a="share" title="Отправить другу (введите его ник TnT)">↗ Отправить</button>` : ''}
          ${pk.mine ? `<button class="btn ghost sm" data-a="del">${esc(t('cat.delete'))}</button>` : ''}
        </div>
      </div>`).join('') : `<div class="empty">${esc(pkMine ? t('cat.myEmpty') : t('cat.empty'))}</div>`;
  } catch (e) { list.innerHTML = ''; toast(errMsg(e), 'err'); }
}
$('#pkTags').onclick = e => { const b = e.target.closest('.tagchip'); if (!b) return; pkTag = b.dataset.t; renderPkTags(); loadPacks(); };
$('#pkGo').onclick = loadPacks;
$('#pkQ').onkeydown = e => { if (e.key === 'Enter') loadPacks(); };
$('#pkSort').onchange = e => { pkSort = e.target.value; loadPacks(); };
$('#pkMine').onclick = () => { pkMine = !pkMine; $('#pkMine').classList.toggle('primary', pkMine); loadPacks(); };
$('#pkList').onclick = async e => {
  const b = e.target.closest('button'); if (!b) return;
  const cardEl = b.closest('.pack-card'), id = +cardEl.dataset.id;
  if (b.dataset.a === 'join') {
    b.disabled = true; b.textContent = '…';
    try {
      const r = await api.invoke('join-friend', { id: +cardEl.dataset.id });
      await refresh();
      toast(r.servers ? `Сборка установлена, сервер «${r.servers.name}» — первый в списке` : 'Сборка установлена');
      select(r.inst.id);
    } catch (e) { b.disabled = false; toast(errMsg(e), 'err'); }
    return;
  }
  if (b.dataset.a === 'com') { openPackComments(+cardEl.dataset.id, cardEl.querySelector('b').textContent.trim()); return; }
  if (b.dataset.a === 'share') {
    const nick = (prompt('Отправить сборку другу — введите его ник TnT:') || '').trim();
    if (!nick) return;
    try { await tntReq('/api/pack/share', 'POST', { id: +cardEl.dataset.id, nick }); toast('Поделились с ' + nick); }
    catch (e) { toast(errMsg(e), 'err'); }
    return;
  }
  if (b.dataset.a === 'del') {
    if (!confirm(t('confirm.deletePack', { name: cardEl.querySelector('b').textContent.replace('ваша', '').trim() }))) return;
    try { await api.invoke('packs-cloud-delete', { id }); toast(t('cat.deleted')); loadPacks(); } catch (er) { toast(errMsg(er), 'err'); }
    return;
  }
  b.disabled = true; b.textContent = '…';
  try { const inst = await api.invoke('packs-cloud-install', { id }); await refresh(); toast(t('cat.installed')); select(inst.id); }
  catch (er) { b.disabled = false; b.textContent = t('cat.install'); toast(errMsg(er), 'err'); }
};

// конструктор модпаков
const pkDlg = $('#dPack'), pkSel = new Map();      // id -> title
async function openPackBuilder(pre = {}) {
  if (!TNT) { toast('Публикация сборок — для аккаунтов TnT. Играть и ставить моды можно без регистрации.', 'warn'); setTimeout(() => go('account'), 900); return; }
  if (pre.instId) {                                            // публикация локальной сборки: тянем её моды
    toast('Читаю моды сборки…');
    try { pre.mods = await api.invoke('mods-ident', { id: pre.instId }); } catch { pre.mods = []; }
  }
  $('#pkName').value = pre.name || ''; $('#pkDesc').value = ''; $('#pkModQ').value = ''; $('#pkSrvHost').value = ''; $('#pkSrvName').value = '';
  $('#pkModList').innerHTML = ''; pkSel.clear();
  (pre.mods || []).forEach(m => pkSel.set(m.id, m.title));
  renderPkSelected();
  fillVersions($('#pkVer'), pre.version || S.versions.find(v => v.type === 'release')?.id, false);
  if (pre.version) { const o = document.createElement('option'); o.textContent = pre.version; if (![...$('#pkVer').options].some(x => x.value === pre.version)) $('#pkVer').prepend(o); $('#pkVer').value = pre.version; }
  seg($('#pkLoader'), pre.loader || 'vanilla'); $$('#pkTags button').forEach(b => b.classList.remove('on'));
  pkDlg.dataset.priv = pre.private ? '1' : '';
  $('#dPackTitle').textContent = pre.private ? '🔒 Отправить другу (лично)' : (pre.instId ? '📢 Опубликовать сборку' : t('cat.create'));
  $('#pkPublish').textContent = pre.private ? 'Отправить' : t('cat.publish');
  pkDlg.showModal();
}
function renderPkSelected() {
  $('#pkSelected').innerHTML = pkSel.size ? [...pkSel.entries()].map(([id, title]) => `<span class="selchip" data-id="${esc(id)}">${esc(title)} <b>×</b></span>`).join('') : `<span class="muted small">—</span>`;
}
$('#pkNew').onclick = openPackBuilder;
$('#pkCancel').onclick = () => pkDlg.close();
$('#pkLoader').onclick = e => { const b = e.target.closest('button'); if (b) seg($('#pkLoader'), b.dataset.l); };
$('#pkTags').onclick = e => { const b = e.target.closest('button'); if (b) b.classList.toggle('on'); };
$('#pkSelected').onclick = e => { const c = e.target.closest('.selchip'); if (c) { pkSel.delete(c.dataset.id); renderPkSelected(); } };
async function pkFindMods() {
  const box = $('#pkModList');
  box.innerHTML = `<div class="empty">${esc(t('common.searching'))}</div>`;
  try {
    const hits = await api.invoke('mods-search-free', { q: $('#pkModQ').value, version: $('#pkVer').value, loader: segVal($('#pkLoader')) });
    box.innerHTML = hits.length ? hits.slice(0, 12).map(h => `
      <div class="card-item" data-id="${esc(h.id)}" data-title="${esc(h.title)}">
        <div class="ci-ico">${h.icon ? `<img src="${esc(h.icon)}" alt="">` : esc(h.title[0])}</div>
        <div class="ci-body"><b>${esc(h.title)}</b><small>${fmt(h.downloads)}</small></div>
        <button class="btn sm primary" data-a="add">+</button>
      </div>`).join('') : `<div class="empty">${esc(t('common.notFound'))}</div>`;
  } catch (e) { box.innerHTML = ''; }
}
$('#pkModGo').onclick = pkFindMods;
$('#pkModQ').onkeydown = e => { if (e.key === 'Enter') pkFindMods(); };
$('#pkModList').onclick = e => {
  const b = e.target.closest('[data-a=add]'); if (!b) return;
  const c = b.closest('.card-item');
  pkSel.set(c.dataset.id, c.dataset.title);
  b.textContent = '✓'; b.disabled = true;
  renderPkSelected();
};
$('#pkPublish').onclick = async () => {
  const b = $('#pkPublish'); b.disabled = true;
  const priv = pkDlg.dataset.priv === '1';
  try {
    const r = await api.invoke('packs-cloud-publish', {
      name: $('#pkName').value, desc: $('#pkDesc').value, version: $('#pkVer').value, loader: segVal($('#pkLoader')),
      mods: [...pkSel.entries()].map(([id, title]) => ({ id, title })),
      tags: $$('#pkTags button.on').map(x => x.dataset.t),
      server: $('#pkSrvHost').value.trim() ? { host: $('#pkSrvHost').value.trim(), name: $('#pkSrvName').value.trim() } : null,
      visibility: priv ? 'private' : 'public',
    });
    pkDlg.close();
    if (priv) {                                                 // личная — сразу спрашиваем кому
      const nick = (prompt('Отправить другу — введите его ник TnT:') || '').trim();
      if (nick) {
        try { await tntReq('/api/pack/share', 'POST', { id: r.id, nick }); toast(`Личная сборка отправлена: ${nick}`); }
        catch (e) { toast(errMsg(e), 'err'); }
      } else toast('Опубликовано как личная — отправите позже из «Мои» (↗)');
    } else toast('Опубликовано! Отправить другу: «Мои» → ↗ на карточке сборки');
    pkMine = true; loadPacks();
  } catch (e) { toast(errMsg(e), 'err'); }
  b.disabled = false;
};

// (секция «Готовые с площадок» убрана — во вкладке Модпаки только сборки TnT)
async function searchPacks() {
  skeleton($('#pList'));
  try {
    if (pSrc === 'mr') {
      const hits = await api.invoke('packs-search', $('#pQ').value);
      $('#pList').innerHTML = hits.length ? hits.map(h => `
        <div class="card-item" data-id="${esc(h.id)}" data-title="${esc(h.title)}">
          <div class="ci-ico">${h.icon ? `<img src="${esc(h.icon)}" alt="">` : esc(h.title[0])}</div>
          <div class="ci-body"><b>${esc(h.title)}</b><p>${esc(h.desc)}</p><small>${fmt(h.downloads)} · ${esc(h.author || '')}</small></div>
          <button class="btn primary sm" data-a="install">${esc(t('common.install'))}</button></div>`).join('') : `<div class="empty">${esc(t('common.notFound'))}</div>`;
    } else {
      const hits = await api.invoke('cf-search', { q: $('#pQ').value, type: 'modpack' });
      $('#pList').innerHTML = hits.length ? hits.map(h => `
        <div class="card-item" data-id="${esc(h.id)}" data-url="${esc(h.url || '')}">
          <div class="ci-ico">${h.icon ? `<img src="${esc(h.icon)}" alt="">` : esc(h.title[0])}</div>
          <div class="ci-body"><b>${esc(h.title)}</b><p>${esc(h.desc)}</p><small>CurseForge · ${fmt(h.downloads)}</small></div>
          <button class="btn sm" data-a="open">${esc(t('cat.cfOpen'))}</button></div>`).join('') : `<div class="empty">${esc(t('common.notFound'))}</div>`;
    }
  } catch (e) { $('#pList').innerHTML = ''; toast(errMsg(e), 'err'); }
}

// ресурспаки и шейдеры — вкладка сборки, 1 кнопкой в текущую сборку
$('#resTabs').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const shader = b.dataset.rt === 'shader';
  seg($('#resTabs'), b.dataset.rt);
  $('#rpQ').hidden = shader; $('#rpGo').hidden = shader;
  $('#shQ').hidden = !shader; $('#shGo').hidden = !shader;
  searchRes(shader ? 'shader' : 'resourcepack');
};
async function searchRes(type) {
  const grid = $('#resList');
  grid.classList.remove('anim'); void grid.offsetWidth; grid.classList.add('anim');   // плавное появление
  skeleton(grid);
  try {
    const hits = await api.invoke('res-search', { q: $(type === 'shader' ? '#shQ' : '#rpQ').value, type });
    $('#resList').innerHTML = hits.length ? hits.map((h, n) => `
      <div class="card-item" data-id="${esc(h.id)}" data-title="${esc(h.title)}" data-type="${type}" style="animation-delay:${Math.min(n * 45, 400)}ms">
        <div class="ci-ico">${h.icon ? `<img src="${esc(h.icon)}" alt="">` : esc(h.title[0])}</div>
        <div class="ci-body"><b>${esc(h.title)}</b><p>${esc(h.desc)}</p><small>${type === 'shader' ? '🕶 шейдер' : '🖼 ресурспак'} · ${fmt(h.downloads)}</small></div>
        <button class="btn primary sm" data-a="install">${esc(t('common.install'))}</button></div>`).join('') : `<div class="empty">${esc(t('common.notFound'))}</div>`;
  } catch (e) { $('#resList').innerHTML = ''; toast(errMsg(e), 'err'); }
}
$('#rpGo').onclick = () => searchRes('resourcepack');
$('#shGo').onclick = () => searchRes('shader');
$('#resList').onclick = async e => {
  const b = e.target.closest('[data-a=install]'); if (!b) return;
  const c = b.closest('.card-item');
  const javaInst = S.insts.find(i => i.kind !== 'bedrock' && i.id === S.cur);
  if (!javaInst) { toast(t('res.needInst'), 'warn'); return; }
  void c;
  b.textContent = '…'; b.disabled = true;
  try { const r = await api.invoke('res-install', { project: c.dataset.id, type: c.dataset.type, instId: javaInst.id }); toast(t('res.installed', { name: r.filename })); renderFiles(); }
  catch (er) { b.textContent = t('common.install'); b.disabled = false; toast(errMsg(er), 'err'); }
};
$('#pImp').onclick = async () => {
  try { const i = await api.invoke('packs-import'); if (i) { await refresh(); select(i.id); } } catch (e) { toast(errMsg(e), 'err'); }
};

// ---------- аккаунт ----------
function renderAccount() {
  const a = S.st.account;
  $('#verNow').textContent = S.st.version || '—';
  $('#siteUrl').value = S.st.site || '';
  showSkinNick();
  $('#bOut').hidden = !a;
  $('#nick').value = S.st.nick || '';
  const g = $('#gRam'); g.max = Math.max(2048, Math.floor(S.st.totalMemMB / 512) * 512); g.value = S.st.ram; $('#gRamV').textContent = (S.st.ram / 1024).toFixed(1) + t('units.gb');
  renderTntPanel();
  const ap = S.st.appearance || { theme: 'dark', font: 'Consolas', fontSize: 12, opacity: 100 };
  $('#appTheme').value = ap.theme; $('#appFont').value = ap.font; $('#appFontSize').value = ap.fontSize;
  // при открытии настроек проверяем обновления (не чаще раза в 10 минут), чтобы предложение не зависело от старта
  if (Date.now() - (renderAccount.lastCheck || 0) > 600000) { renderAccount.lastCheck = Date.now(); checkUpdate(false).catch(() => {}); }
}
async function onLogin(acc) { S.st.account = acc; renderSide(); renderAccount(); toast(t('acc.loggedInAs', { name: acc.name })); }
$('#bOff').onclick = async () => { try { await onLogin(await api.invoke('login-offline', $('#nick').value)); S.st.nick = $('#nick').value.trim(); } catch (e) { toast(errMsg(e), 'err'); } };
$('#bOut').onclick = async () => { await api.invoke('logout'); S.st.account = null; renderSide(); renderAccount(); };
// ---------- аккаунт TnT: вход/регистрация, друзья, админка ----------
let TNT = null;                                                 // { nick, email, rights }
const tntReq = async (path, method = 'GET', body = null) => {
  const r = await api.invoke('tnt-req', { path, method, body });
  if (!r.ok && path !== '/api/me') throw new Error((r.j && r.j.message) || ('HTTP ' + r.status));
  return r;
};
async function renderTntPanel() {
  const box = $('#tntPanel'); if (!box) return;
  if (!TNT && !renderTntPanel.triedToken) {
    renderTntPanel.triedToken = true;
    try {
      const me = await tntReq('/api/me');
      TNT = me.j && me.j.tnt || null;
      if (TNT) toast(`С возвращением, ${TNT.nick}!`);
    } catch {}
  }
  wireAuthDialogs();
  const r0 = TNT && TNT.rights || {};
  const adminNavBtn = $('#adminNav');
  if (adminNavBtn) adminNavBtn.hidden = !(r0.admins || r0.owner || r0.packs || r0.tags);
  const chatNavBtn = $('#chatNav'); if (chatNavBtn) chatNavBtn.hidden = !TNT;
  if (!TNT) {
    box.innerHTML = `
      <h3>Аккаунт TnT <span class="mine-badge">гостевой режим</span></h3>
      <p class="hint">Играть, ставить моды и редактор скинов можно <b>без регистрации</b>. Друзья, чат, звонки и публикация сборок — после входа.</p>
      <div class="row wrap">
        <button class="btn primary big" id="tntOpenLogin">Войти</button>
        <button class="btn big" id="tntOpenReg">Регистрация</button>
      </div>`;
    $('#tntOpenLogin').onclick = () => $('#dTntLogin').showModal();
    $('#tntOpenReg').onclick = () => $('#dTntReg').showModal();
    return;
  }
  const r = TNT.rights || {};
  const badge = r.owner ? '👑 Владелец' : Object.values(r).some(Boolean) ? '🛡 Админ' : '';
  box.innerHTML = `
    <h3>Аккаунт TnT: ${esc(TNT.nick)} ${badge ? `<span class="mine-badge">${badge}</span>` : ''}</h3>
    <p class="hint">${esc(TNT.email || '')}${r.packs || r.owner ? ' · ваши модпаки публикуются без проверки' : ''}</p>
    <div class="row wrap">
      ${(r.admins || r.owner) ? '<button class="btn primary" id="tAdmin">👑 Админ-панель</button>' : ''}
      <button class="btn ghost" id="tPassChange">Сменить пароль</button>
      <button class="btn ghost" id="tOut">Выйти</button>
    </div>
    <div class="field" style="margin-top:12px"><span>Друзья</span>
      <div class="row wrap"><input id="tFr" maxlength="16" placeholder="Ник друга" style="max-width:200px"><button class="btn" id="tFrAdd">Добавить</button></div>
      <div id="tFrList" class="hint" style="margin-top:6px">…</div></div>`;
  if ($('#tAdmin')) $('#tAdmin').onclick = () => go('admin');
  $('#tOut').onclick = async () => { await api.invoke('tnt-logout'); TNT = null; toast('Вы вышли'); renderTntPanel(); loadPacks(); };
  const cpb = $('#tPassChange');
  if (cpb) cpb.onclick = async () => {
    const oldP = prompt('Старый пароль:'); if (oldP === null) return;
    const np1 = prompt('Новый пароль (6+):'); if (np1 === null) return;
    const np2 = prompt('Повторите новый пароль:'); if (np2 === null) return;
    if (np1 !== np2) return toast('Пароли не совпадают', 'err');
    try {
      await tntReq('/api/auth/pass', 'POST', { old: oldP, new: np1 });
      toast('Пароль изменён — войдите заново');
      TNT = null; await api.invoke('tnt-logout'); renderTntPanel();
      $('#dTntLogin').showModal();
    } catch (e) { toast(errMsg(e), 'err'); }
  };
  const fr = async () => {
    try {
      const f = await tntReq('/api/friends');
      $('#tFrList').innerHTML = f.j.list.length ? f.j.list.map(x => `
        <div class="friend-card">
          <img class="av-face" src="https://mc-heads.net/avatar/${encodeURIComponent(x.nick)}/40" alt="" onerror="this.outerHTML='<div class=\'av-letter\'>'+'${esc(x.nick[0].toUpperCase())}'+'</div>'">
          <div class="fc-info"><b>${esc(x.nick)}</b><small class="${x.online ? 'on' : ''}">${x.online ? '🟢 в сети' : '⚪ не в сети'}</small></div>
          <div class="fc-acts">
            <button class="btn sm" data-dm="${esc(x.nick)}" title="Написать">💬</button>
            <button class="btn sm" data-call="${esc(x.nick)}" title="Позвонить">📞</button>
            <button class="btn sm danger" data-rm="${esc(x.nick)}" title="Удалить из друзей">×</button>
          </div>
        </div>`).join('') : '<span class="muted small">Пока никого — добавьте первого друга выше</span>';
      $('#tFrList').querySelectorAll('[data-rm]').forEach(b => b.onclick = async () => {
        if (!confirm(`Удалить ${b.dataset.rm} из друзей?`)) return;
        await tntReq('/api/friends', 'POST', { nick: b.dataset.rm, remove: true }); fr(); loadPacks();
      });
      $('#tFrList').querySelectorAll('[data-dm]').forEach(b => b.onclick = () => { chatPeer = b.dataset.dm; lastMsgAt = 0; go('chat'); });
      $('#tFrList').querySelectorAll('[data-call]').forEach(b => b.onclick = () => { startCall(b.dataset.call); });
    } catch { $('#tFrList').textContent = ''; }
  };
  $('#tFrAdd').onclick = async () => {
    try { await tntReq('/api/friends', 'POST', { nick: $('#tFr').value }); $('#tFr').value = ''; toast('Друг добавлен'); fr(); loadPacks(); }
    catch (e) { toast(errMsg(e), 'err'); }
  };
  fr();
}
function showLimitedNotice() {                                   // карточка про лимитированную тему (смахивается)
  const id = Object.keys(LIMITED_THEMES).find(k => !ownedThemes.has(k) && Date.now() < LIMITED_THEMES[k].until);
  if (!id || !$('#limCard')) return;
  const def = LIMITED_THEMES[id];
  $('#limText').textContent = t('lim.text', { name: def.name, date: `30 ${def.month}` });
  const card = $('#limCard');
  card.hidden = false; card.dataset.theme = id;
  let sx = null, dx = 0;
  card.onpointerdown = e => { if (e.target.closest('button')) return; sx = e.clientX; card.setPointerCapture(e.pointerId); };
  card.onpointermove = e => { if (sx === null) return; dx = e.clientX - sx; card.style.transform = `translateX(${dx}px)`; card.style.opacity = String(Math.max(.3, 1 - Math.abs(dx) / 260)); };
  const up = () => { if (sx === null) return; card.style.transform = ''; card.style.opacity = ''; sx = null; if (Math.abs(dx) > 70) limHide(); dx = 0; };
  card.onpointerup = up; card.onpointercancel = up;
}
function limHide() { const c = $('#limCard'); c.classList.add('hide'); setTimeout(() => c.hidden = true, 320); }
$('#limLater').onclick = limHide;
$('#limTry').onclick = async () => {                              // включить тему прямо из уведомления
  const id = $('#limCard').dataset.theme || 'gta';
  $('#appTheme').value = id;
  await apChange();
  limHide();
  toast(t('lim.owned', { name: LIMITED_THEMES[id].name }));
};
function wireAuthDialogs() {
  const li = $('#dTntLogin'), rg = $('#dTntReg');
  if (!li || li.dataset.wired) return;
  li.dataset.wired = '1';
  $('#liCancel').onclick = () => li.close();
  $('#rgCancel').onclick = () => rg.close();
  $('#liGuest').onclick = () => { li.close(); toast('Гостевой режим: игра и моды доступны, соц-функции — после входа'); };
  // восстановление пароля
  const fp = $('#dTntReset');
  $('#liForgot').onclick = e => { e.preventDefault(); li.close(); $('#fpStep2').hidden = true; $('#fpMsg').textContent = ''; fp.showModal(); };
  $('#fpCancel').onclick = () => fp.close();
  $('#fpSend').onclick = async () => {
    const b = $('#fpSend'); b.disabled = true; b.textContent = 'Отправляю…';
    try {
      const r = await tntReq('/api/auth/reset', 'POST', { email: $('#fpEmail').value.trim() });
      $('#fpStep2').hidden = false;
      $('#fpMsg').textContent = r.j.sent ? 'Письмо отправлено: откройте ссылку из него (код вводить не нужно) или введите код ниже' : (r.j.message || 'Письмо не отправлено');
    } catch (e) { $('#fpMsg').textContent = errMsg(e); }
    b.disabled = false; b.textContent = 'Отправить код';
  };
  $('#fpGo').onclick = async () => {
    const b = $('#fpGo'); b.disabled = true; b.textContent = 'Меняю…';
    try {
      await tntReq('/api/auth/reset/confirm', 'POST', { nick: $('#fpNick').value.trim(), code: $('#fpCode').value.trim(), pass: $('#fpPass').value });
      fp.close();
      toast('Пароль изменён — войдите с новым');
      $('#dTntLogin').showModal();
    } catch (e) { $('#fpMsg').textContent = errMsg(e); b.disabled = false; b.textContent = 'Сменить пароль'; }
  };
  $('#rgGuest').onclick = () => { rg.close(); toast('Гостевой режим: игра и моды доступны, соц-функции — после входа'); };
  $('#liToReg').onclick = e => { e.preventDefault(); li.close(); rg.showModal(); };
  $('#rgToLi').onclick = e => { e.preventDefault(); rg.close(); li.showModal(); };
  $('#liGo').onclick = async () => {
    const b = $('#liGo'); b.disabled = true; b.textContent = 'Вхожу…';
    try { TNT = await api.invoke('tnt-login', { nick: $('#liNick').value.trim(), pass: $('#liPass').value }); li.close(); toast(`Вы вошли как ${TNT.nick}`); renderTntPanel(); loadPacks(); }
    catch (e) {
      b.disabled = false; b.textContent = 'Войти';
      const msg = errMsg(e);
      toast(/пароль|ник/i.test(msg) ? msg + '. Проверьте раскладку и Caps Lock, или зарегистрируйтесь.' : msg, 'err');
    }
  };
  $('#rgGo').onclick = async () => {
    const b = $('#rgGo'); b.disabled = true; b.textContent = 'Создаю…';
    try { TNT = await api.invoke('tnt-login', { nick: $('#rgNick').value.trim(), email: $('#rgEmail').value.trim(), pass: $('#rgPass').value, register: true }); rg.close(); toast(`Аккаунт ${TNT.nick} создан`); renderTntPanel(); loadPacks(); }
    catch (e) { b.disabled = false; b.textContent = 'Создать аккаунт'; toast(errMsg(e), 'err'); }
  };
}

// ---------- сообщения и звонки между друзьями ----------
let chatPeer = null, chatPoll = null, sigPoll = null, lastMsgAt = 0;
const signal = (to, type, data) => tntReq('/api/signal', 'POST', { to, type, data });
async function renderChat() {
  const peersBox = $('#chatPeers');
  if (!TNT) {
    peersBox.innerHTML = '<div class="empty">🔒 Друзья, чат и звонки — для аккаунтов TnT</div>';
    $('#chatHead').innerHTML = '<span class="muted">Гостевой режим</span>';
    $('#chatMsgs').innerHTML = `<div class="empty" style="text-align:center;padding:40px 10px">
      <div style="font-size:34px;margin-bottom:8px">🔒</div>
      Играть и ставить моды можно <b>без регистрации</b>.<br>
      Друзья, переписка, звонки и публикация сборок откроются после входа в аккаунт TnT.
      <div class="row" style="justify-content:center;margin-top:16px"><button class="btn primary big" id="guestLoginBtn">Войти или зарегистрироваться</button></div>
      <p class="muted small" style="margin-top:10px">Ник + email + пароль — меньше минуты</p></div>`;
    $('#chatInput').hidden = true;
    const gb = $('#guestLoginBtn'); if (gb) gb.onclick = () => { go('account'); setTimeout(() => $('#tntOpenLogin') && $('#tntOpenLogin').click(), 150); };
    return;
  }
  $('#chatInput').hidden = false;
  try {
    const r = await tntReq('/api/dm/list');
    const list = r.j.list || [];
    peersBox.innerHTML = list.length ? '' : '<div class="empty">Добавьте друзей в настройках — и начните общение</div>';
    for (const p of list) {
      const b = document.createElement('button');
      b.className = 'chat-peer' + (chatPeer === p.nick ? ' on' : '');
      b.innerHTML = `<span class="dot ${p.online ? 'on' : ''}"></span><span style="min-width:0"><b>${esc(p.nick)}</b>${p.last ? `<small>${esc(p.last.from === p.nick ? '' : 'Вы: ')}${esc(p.last.text)}</small>` : ''}</span>${p.unread ? `<span class="unread">${p.unread}</span>` : ''}`;
      b.onclick = () => { chatPeer = p.nick; lastMsgAt = 0; renderChat(); };
      peersBox.append(b);
    }
  } catch (e) { peersBox.innerHTML = `<div class="empty">${esc(errMsg(e))}</div>`; }
  if (!chatPeer) { $('#chatHead').innerHTML = '<span class="muted">Выберите друга слева</span>'; $('#chatMsgs').innerHTML = ''; return; }
  $('#chatHead').innerHTML = `<span>${esc(chatPeer)}</span><button class="call-btn" id="callBtn" title="Позвонить">📞</button>`;
  $('#callBtn').onclick = () => startCall(chatPeer);
  await loadMsgs(true);
  $('#dmSend').onclick = sendMsg;
  $('#dmText').onkeydown = e => { if (e.key === 'Enter') sendMsg(); };
  clearInterval(chatPoll);
  chatPoll = setInterval(() => { if (S.view === 'chat' && chatPeer) loadMsgs(false); }, 3000);
}
async function loadMsgs(full) {
  try {
    const r = await tntReq(`/api/dm?with=${encodeURIComponent(chatPeer)}&after=${full ? 0 : lastMsgAt}`);
    const box = $('#chatMsgs');
    if (full) box.innerHTML = '';
    for (const m of r.j.list || []) {
      lastMsgAt = Math.max(lastMsgAt, m.at);
      const d = document.createElement('div');
      d.className = 'msg ' + (m.from === (TNT && TNT.nick) ? 'me' : 'them');
      d.textContent = m.text;
      box.append(d);
    }
    if ((r.j.list || []).length) box.scrollTop = box.scrollHeight;
  } catch {}
}
async function sendMsg() {
  const inp = $('#dmText'), text = inp.value.trim();
  if (!text || !chatPeer) return;
  try { await tntReq('/api/dm', 'POST', { to: chatPeer, text }); inp.value = ''; await loadMsgs(false); renderChatPeersOnly(); }
  catch (e) { toast(errMsg(e), 'err'); }
}
async function renderChatPeersOnly() { const keep = chatPeer; chatPeer = keep; await renderChat(); }

// ---------- WebRTC-звонки ----------
let pc = null, callWith = null, callTimer = null, incoming = null;
const ICE = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };
function callUI(title, sub, buttons) {
  $('#callTitle').textContent = title; $('#callSub').textContent = sub;
  const acts = $('#callActs'); acts.innerHTML = '';
  buttons.forEach(([text, cls, fn]) => { const b = document.createElement('button'); b.className = 'btn ' + cls; b.textContent = text; b.onclick = fn; acts.append(b); });
  $('#dCall').showModal();
}
function stopCall(closed) {
  clearInterval(callTimer); callTimer = null;
  if (pc) { try { pc.close(); } catch {} pc = null; }
  callWith = null; incoming = null;
  if ($('#dCall').open) $('#dCall').close();
  if (closed) toast('Звонок завершён');
  clearInterval(sigPoll); sigPoll = null;
}
async function startCall(nick) {
  if (callWith) return toast('Уже идёт звонок', 'err');
  callWith = nick;
  try { await signal(nick, 'ring');
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    pc = new RTCPeerConnection(ICE);
    stream.getTracks().forEach(t => pc.addTrack(t, stream));
    pc.onicecandidate = e => { if (e.candidate) signal(nick, 'ice', e.candidate.toJSON()); };
    pc.ontrack = e => { const a = new Audio(); a.srcObject = e.streams[0]; a.play().catch(() => {}); };
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    await signal(nick, 'offer', { sdp: pc.localDescription });
    callUI('📞 Звонок…', `Вызов ${nick}…`, [['Отмена', 'ghost', () => { signal(nick, 'hangup'); stopCall(false); }]]);
    pollSignals();
  } catch (e) { toast(errMsg(e) === 'Не удалось войти' ? 'Нет доступа к микрофону' : errMsg(e), 'err'); stopCall(false); }
}
async function acceptCall() {
  if (!incoming) return;
  const { from, data } = incoming; incoming = null; callWith = from;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    pc = new RTCPeerConnection(ICE);
    stream.getTracks().forEach(t => pc.addTrack(t, stream));
    pc.onicecandidate = e => { if (e.candidate) signal(from, 'ice', e.candidate.toJSON()); };
    pc.ontrack = e => { const a = new Audio(); a.srcObject = e.streams[0]; a.play().catch(() => {}); };
    await pc.setRemoteDescription(data.sdp);
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    await signal(from, 'answer', { sdp: pc.localDescription });
    startTimer();
    callUI('📞 Разговор', `С ${from}`, [['Завершить', 'danger', () => { signal(from, 'hangup'); stopCall(true); }]]);
    pollSignals();
  } catch (e) { toast('Нет доступа к микрофону', 'err'); signal(from, 'decline'); stopCall(false); }
}
function startTimer() {
  const t0 = Date.now();
  clearInterval(callTimer);
  callTimer = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); $('#callSub').textContent = `${callWith} · ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 1000);
}
async function pollSignals() {
  clearInterval(sigPoll);
  const tick = async () => {
    try {
      const r = await tntReq('/api/signal');
      for (const sg of r.j.list || []) {
        if (sg.type === 'ring' && !callWith) {
          incoming = null; callWith = sg.from;
          callUI('📞 Входящий звонок', sg.from, [
            ['Принять', 'primary', () => { /* offer придёт следом */ incoming = { from: sg.from, data: null }; waitOffer(); }],
            ['Отклонить', 'danger', () => { signal(sg.from, 'decline'); stopCall(false); }],
          ]);
          pollSignals();
        }
        if (sg.type === 'offer') {
          if (incoming && incoming.from === sg.from) { incoming.data = sg.data; acceptCall(); }
          else if (callWith === sg.from && !pc) { incoming = { from: sg.from, data: sg.data }; acceptCall(); }
        }
        if (sg.type === 'answer' && pc && sg.from === callWith) await pc.setRemoteDescription(sg.data.sdp).then(startTimer).catch(() => {});
        if (sg.type === 'ice' && pc && sg.from === callWith) pc.addIceCandidate(sg.data).catch(() => {});
        if (sg.type === 'decline' && sg.from === callWith) { toast(`${sg.from} отклонил звонок`); stopCall(false); }
        if (sg.type === 'hangup' && sg.from === callWith) stopCall(true);
      }
    } catch {}
  };
  tick();
  sigPoll = setInterval(tick, 2000);
}
function waitOffer() { pollSignals(); }

// принудительное обновление: минимальная версия лаунчера (админка)
async function renderAdminUpd() {
  const r = TNT && TNT.rights || {};
  if (!(r.admins || r.owner)) return;
  let box = $('#admUpd');
  if (!box) {
    const page = $('#v-admin');
    const div = document.createElement('div');
    div.className = 'panel'; div.id = 'admUpd';
    div.innerHTML = '<h3>🚀 Принудительное обновление</h3><div id="admUpdBox" class="hint">Загружаю…</div>';
    page.prepend(div);
    box = div;
  }
  const inBox = $('#admUpdBox');
  try {
    const cur = await tntReq('/api/admin/minver');
    inBox.innerHTML = `
      <p class="hint">Версии ниже указанной обязаны обновиться: карточка не смахивается, кнопка ИГРАТЬ запускает установку. Пусто — принуждения нет.</p>
      <div class="row wrap">
        <input id="mvInput" placeholder="например 1.17.0" value="${esc(cur.j.min || '')}" style="max-width:180px">
        <button class="btn primary" id="mvSave">Сохранить</button>
        <button class="btn ghost" id="mvClear">Снять</button>
      </div>`;
    $('#mvSave').onclick = async () => {
      try { const r2 = await tntReq('/api/admin/minver', 'POST', { min: $('#mvInput').value.trim() }); toast(`Минимальная версия: ${r2.j.min}`); }
      catch (e) { toast(errMsg(e), 'err'); }
    };
    $('#mvClear').onclick = async () => {
      try { await tntReq('/api/admin/minver', 'POST', { min: null }); $('#mvInput').value = ''; toast('Принуждение снято'); }
      catch (e) { toast(errMsg(e), 'err'); }
    };
  } catch (e) { inBox.innerHTML = `<p class="hint">${esc(errMsg(e))}</p>`; }
}
// модерация аккаунтов: бан навсегда/на срок, кик со всех устройств
async function renderAdminAccounts() {
  const r = TNT && TNT.rights || {};
  if (!(r.admins || r.owner)) return;
  let box = $('#admAccounts');
  if (!box) {
    const page = $('#v-admin');
    const div = document.createElement('div');
    div.className = 'panel'; div.id = 'admAccounts';
    div.innerHTML = '<h3>Аккаунты: блокировки и кик</h3><div id="admAccBox" class="hint">Загружаю…</div>';
    page.append(div);
    box = div;
  }
  const inBox = $('#admAccBox');
  inBox.innerHTML = `
    <div class="row wrap" style="margin-bottom:10px">
      <input id="baNick" maxlength="16" placeholder="Ник TnT" style="max-width:180px">
      <button class="btn danger" id="baForever">Забанить навсегда</button>
      <select id="baDays"><option value="1">1 день</option><option value="3">3 дня</option><option value="7">неделя</option><option value="30">месяц</option></select>
      <button class="btn" id="baTemp">Забанить на срок</button>
      <button class="btn" id="baUnban">Разбанить</button>
      <button class="btn ghost" id="baKick">Кик со всех устройств</button>
    </div>
    <p class="hint">Бан выкидывает сразу; кик сбрасывает входы. Забаненные не могут войти.</p>
    <div class="row wrap" style="margin-top:12px">
      <b style="min-width:110px">🌐 Бан по IP:</b>
      <input id="ipNick" maxlength="16" placeholder="Ник TnT" style="max-width:160px">
      <button class="btn" id="ipShow">Показать устройства</button>
    </div>
    <div id="ipList" class="hint" style="margin-top:6px"></div>`;
  const nick = () => $('#baNick').value.trim();
  const act = async body => {
    try { await tntReq('/api/admin/' + body.what, 'POST', body); toast('Готово'); }
    catch (e) { toast(errMsg(e), 'err'); return; }
    try { const me = await tntReq('/api/me'); TNT = me.j && me.j.tnt || TNT; } catch {}   // права могли измениться
  };
  $('#baForever').onclick = () => { const n = nick(); if (n && confirm(`Заблокировать ${n} НАВСЕГДА?`)) act({ what: 'ban', nick: n, permanent: true }); };
  $('#baTemp').onclick = () => { const n = nick(); if (n) act({ what: 'ban', nick: n, days: +$('#baDays').value }); };
  $('#baUnban').onclick = () => { const n = nick(); if (n) act({ what: 'ban', nick: n, unban: true }); };
  $('#baKick').onclick = () => { const n = nick(); if (n && confirm(`Кикнуть ${n}?`)) act({ what: 'kick', nick: n }); };
  // устройства (IP) игрока и бан по IP
  $('#ipShow').onclick = async () => {
    const n = $('#ipNick').value.trim();
    const box = $('#ipList');
    if (!n) return toast('Введите ник', 'err');
    box.textContent = 'Загружаю…';
    try {
      const r = await tntReq('/api/admin/ips?nick=' + encodeURIComponent(n));
      const ips = r.j.ips || [];
      box.innerHTML = ips.length ? ips.map(x => `
        <div class="row wrap" style="gap:8px;padding:6px 0">
          <code>${esc(x.ip)}</code>
          <small class="muted">${new Date(x.lastSeen).toLocaleString('ru-RU')}</small>
          ${x.banned ? '<span class="mine-badge">забанен</span>' : ''}
          ${x.banned
            ? `<button class="btn ghost sm" data-unban="${esc(x.ip)}">Разбанить IP</button>`
            : `<button class="btn danger sm" data-ban="${esc(x.ip)}" data-p="1">Навсегда</button>
               <select data-days="${esc(x.ip)}"><option value="1">1 день</option><option value="7">7 дней</option><option value="30">30 дней</option></select>
               <button class="btn sm" data-ban="${esc(x.ip)}">На срок</button>`}
        </div>`).join('') : 'У этого аккаунта нет сохранённых IP (он ещё не входил)';
      box.querySelectorAll('[data-ban]').forEach(b => b.onclick = async () => {
        const ip = b.dataset.ban, permanent = b.dataset.p === '1';
        const days = permanent ? null : +(box.querySelector(`[data-days="${ip}"]`) || {}).value || 7;
        if (!confirm(`Забанить IP ${ip}${permanent ? ' НАВСЕГДА' : ' на ' + days + ' дн.'}?`)) return;
        await act({ what: 'banip', ip, permanent, days });
        $('#ipShow').click();
      });
      box.querySelectorAll('[data-unban]').forEach(b => b.onclick = async () => {
        await act({ what: 'banip', ip: b.dataset.unban, unban: true });
        $('#ipShow').click();
      });
    } catch (e) { box.innerHTML = `<span class="muted">${esc(errMsg(e))}</span>`; }
  };
}

// ---------- страница «Админ» в лаунчере ----------
const ADM_TAGS = [['fps', '🚀 FPS'], ['vanilla', '✨ Ванилла+'], ['hardcore', '💀 Хардкор'], ['dev', '🛠️ Разрабы'], ['players', '⭐ Игроки'], ['trend', '🔥 Тренд']];
async function renderAdmin() {
  const r = TNT && TNT.rights || {};
  if (!(r.admins || r.owner || r.packs || r.tags)) { go('account'); return; }
  // модерация модпаков
  const box = $('#admPacks');
  box.innerHTML = '<h3>Модерация модпаков</h3><p class="hint">Загружаю…</p>';
  try {
    const res = await tntReq('/api/modpacks?sort=pending');
    const list = res.j.list || [];
    const stName = { pending: '⏳ на проверке', approved: '✅ одобрен', rejected: '❌ отклонён' };
    box.innerHTML = `<h3>Модерация модпаков (${list.length})</h3>` + (list.length ? list.map(pk => `
      <div class="adm-pack" data-id="${pk.id}">
        <b style="min-width:160px">${esc(pk.name)}</b>
        <span class="muted small">${esc(pk.author.name)} · ${esc(pk.version)}</span>
        <span class="st ${pk.status || 'approved'}">${stName[pk.status || 'approved']}</span>
        <span class="adm-tags">${ADM_TAGS.map(([k, n]) => `<button data-t="${k}" class="${(pk.tags || []).includes(k) ? 'on' : ''}">${n}</button>`).join('')}</span>
        <span style="flex:1"></span>
        ${(r.packs || r.owner) ? `<button class="btn primary sm" data-st="approved">✅</button><button class="btn danger sm" data-st="rejected">❌</button>` : ''}
      </div>`).join('') : '<p class="hint">Модпаков нет</p>');
    box.querySelectorAll('.adm-pack').forEach(row => {
      const id = +row.dataset.id;
      row.querySelectorAll('[data-st]').forEach(b => b.onclick = async () => {
        try { await tntReq('/api/admin/pack', 'POST', { id, status: b.dataset.st }); toast(b.dataset.st === 'approved' ? 'Одобрено' : 'Отклонено'); renderAdmin(); }
        catch (e) { toast(errMsg(e), 'err'); }
      });
      row.querySelectorAll('.adm-tags button').forEach(b => b.onclick = async () => {
        const tags = [...row.querySelectorAll('.adm-tags button.on')].map(x => x.dataset.t);
        if (!b.classList.contains('on')) tags.push(b.dataset.t); else tags.splice(tags.indexOf(b.dataset.t), 1);
        try { await tntReq('/api/admin/pack', 'POST', { id, tags }); toast('Метки обновлены'); renderAdmin(); }
        catch (e) { toast(errMsg(e), 'err'); }
      });
    });
  } catch (e) { box.innerHTML = `<h3>Модерация модпаков</h3><p class="hint">${esc(errMsg(e))}</p>`; }
  // админы и права
  const abox = $('#admAdmins'), aboxIn = $('#admAdminsBox');
  if (!(r.admins || r.owner)) { abox.hidden = true; return; }
  abox.hidden = false;
  renderAdminAccounts();
  renderAdminUpd();
  try {
    const d = await tntReq('/api/admin/list');
    const RIGHT_NAMES = { packs: '📦 Модпаки', tags: '🏷 Метки', reports: '🐞 Отчёты', support: '🛟 Поддержка', admins: '👑 Админы' };
    aboxIn.innerHTML = `
      <p class="hint">Владелец: <b>${esc(d.j.owner)} 👑</b></p>
      <div class="row wrap" style="margin:10px 0"><input id="aaNick" maxlength="16" placeholder="Ник TnT" style="max-width:200px"><button class="btn primary" id="aaAdd">Назначить админом</button></div>
      ${(d.j.admins || []).map(a => `
        <div class="adm-pack" data-nick="${esc(a.nick)}">
          <b style="min-width:140px">${esc(a.nick)}</b>
          <span class="adm-tags">${Object.entries(RIGHT_NAMES).map(([k, n]) => `<button data-k="${k}" class="${a.rights[k] ? 'on' : ''}">${n}</button>`).join('')}</span>
          <span style="flex:1"></span><button class="btn danger sm" data-rm="1">Убрать</button>
        </div>`).join('') || '<p class="hint">Админов пока нет</p>'}`;
    $('#aaAdd').onclick = async () => {
      try { await tntReq('/api/admin/set', 'POST', { nick: $('#aaNick').value, rights: { packs: true } }); toast('Назначен (📦 Модпаки)'); renderAdmin(); }
      catch (e) { toast(errMsg(e), 'err'); }
    };
    aboxIn.querySelectorAll('.adm-pack').forEach(row => {
      const nick = row.dataset.nick;
      row.querySelectorAll('.adm-tags button').forEach(b => b.onclick = async () => {
        const rights = {}; row.querySelectorAll('.adm-tags button.on').forEach(x => rights[x.dataset.k] = true);
        if (!b.classList.contains('on')) rights[b.dataset.k] = true; else delete rights[b.dataset.k];
        try { await tntReq('/api/admin/set', 'POST', { nick, rights }); toast('Права обновлены'); renderAdmin(); }
        catch (e) { toast(errMsg(e), 'err'); }
      });
      row.querySelector('[data-rm]').onclick = async () => {
        if (!confirm(`Убрать все права у ${nick}?`)) return;
        try { await tntReq('/api/admin/set', 'POST', { nick, remove: true }); toast('Убрано'); renderAdmin(); }
        catch (e) { toast(errMsg(e), 'err'); }
      };
    });
  } catch (e) { aboxIn.innerHTML = `<p class="hint">${esc(errMsg(e))}</p>`; }
}

// лента друзей + поделились (в Модпаках)
async function loadFeed() {
  const box = $('#pkFeed'); if (!box) return;
  try {
    const r = await tntReq('/api/feed');
    const list = r.j.list || [];
    box.innerHTML = list.length ? `<h3 class="sub">🤝 Друзья и обмен</h3>` + list.map(pk => `
      <div class="pack-card">
        ${av(pk.name, PACK_COLOR(pk.id), '', { avatarText: (pk.name || 'M').replace(/[^\p{L}\p{N} ]/gu, '').trim().slice(0, 2) })}
        <div class="pc-body"><b>${esc(pk.name)}</b>
          <div class="pc-meta">${pk.shared ? '🤝 поделились с вами' : '👤 ' + esc(pk.friend)} · ${esc(pk.version)} · ${(pk.mods || []).length} модов</div></div>
        <div class="pc-acts"><button class="btn primary sm" data-feed="${pk.id}">Установить</button></div>
      </div>`).join('') : '';
    box.querySelectorAll('[data-feed]').forEach(b => b.onclick = async () => {
      b.disabled = true; b.textContent = '…';
      try { const inst = await api.invoke('packs-cloud-install', { id: +b.dataset.feed }); await refresh(); toast(t('cat.installed')); select(inst.id); }
      catch (e) { b.disabled = false; b.textContent = t('cat.install'); toast(errMsg(e), 'err'); }
    });
  } catch {}
}

// комментарии + «Поделиться» на карточках каталога
const pcDlg = $('#dPackCom');
let pcPack = null;
async function openPackComments(id, name) {
  pcPack = id; $('#pcTitle').textContent = 'Комментарии · ' + (name || '#' + id);
  $('#pcList').innerHTML = '<div class="empty">…</div>';
  pcDlg.showModal();
  const load = async () => {
    try { const r = await tntReq('/api/pack/comments?id=' + id);
      $('#pcList').innerHTML = (r.j.list || []).map(c => `<div class="msg admin" style="max-width:100%;margin:4px 0"><b>${esc(c.nick)}</b>: ${esc(c.text)} <small class="muted">${new Date(c.at).toLocaleString('ru-RU')}</small></div>`).join('') || '<div class="empty">Пока нет комментариев</div>';
    } catch (e) { $('#pcList').innerHTML = `<div class="empty">${esc(errMsg(e))}</div>`; }
  };
  await load();
  $('#pcSend').onclick = async () => {
    try { await tntReq('/api/pack/comments', 'POST', { id, text: $('#pcText').value }); $('#pcText').value = ''; load(); }
    catch (e) { toast(errMsg(e), 'err'); }
  };
}
$('#pcClose').onclick = () => pcDlg.close();

// внешний вид: применяется сразу и сохраняется
const LIMITED_THEMES = {                                          // ограниченные темы: успел включить — твоя навсегда
  gta: { until: new Date('2026-12-01T00:00:00').getTime(), name: '🌴 ГТА 6', month: 'ноября' },
};
const ownedThemes = new Set(JSON.parse(localStorage.getItem('ownedThemes') || '[]'));   // темы, которые уже успели включить
const themeAvailable = id => !LIMITED_THEMES[id] || ownedThemes.has(id) || Date.now() < LIMITED_THEMES[id].until;
function applyAppearance(ap) {
  const lim = LIMITED_THEMES[ap.theme];
  const allowed = !lim || themeAvailable(ap.theme);              // включённая до даты — остаётся навсегда
  document.body.classList.toggle('light', ap.theme === 'light' && allowed);
  document.body.classList.toggle('gta', ap.theme === 'gta' && allowed);
  if (!allowed) ap.theme = 'dark';                               // срок вышел и не успел — тёмная
  const opt = $(`#appTheme [value=${ap.theme === 'gta' ? 'gta' : ap.theme}]`);
  const gtaOpt = $('#appTheme [value=gta]');
  if (gtaOpt) gtaOpt.hidden = !themeAvailable('gta');            // из выбора пропадает, если срок вышел и не включена
  const limRow = $('#limTheme');
  if (limRow) {
    const active = ap.theme === 'gta' && allowed;
    const show = !!LIMITED_THEMES.gta && themeAvailable('gta');
    limRow.hidden = !show;
    if (show) $('#limDate').textContent = active ? 'осталась у вас навсегда' : `до 30 ${LIMITED_THEMES.gta.month}`;
  }
  document.documentElement.style.setProperty('--console-font', `${ap.font}, Consolas, Menlo, monospace`);
  document.documentElement.style.setProperty('--console-fs', ap.fontSize + 'px');
}
const apChange = async () => {
  const ap = { theme: $('#appTheme').value, font: $('#appFont').value, fontSize: +$('#appFontSize').value || 12, opacity: 100 };
  if (LIMITED_THEMES[ap.theme] && !ownedThemes.has(ap.theme) && Date.now() < LIMITED_THEMES[ap.theme].until) {
    ownedThemes.add(ap.theme);                                   // успел включить — записали навсегда
    localStorage.setItem('ownedThemes', JSON.stringify([...ownedThemes]));
    toast(t('lim.owned', { name: LIMITED_THEMES[ap.theme].name }));
  }
  S.st.appearance = await api.invoke('appearance-set', ap);
  applyAppearance(S.st.appearance);
};
$('#appTheme').onchange = apChange; $('#appFont').onchange = apChange; $('#appFontSize').onchange = apChange;
$('#appReload').onclick = () => location.reload();
$('#gRam').oninput = e => { S.st.ram = +e.target.value; $('#gRamV').textContent = (S.st.ram / 1024).toFixed(1) + t('units.gb'); api.invoke('set-ram', S.st.ram); };

let devUri = 'https://www.microsoft.com/link';
$('#bDev').onclick = async () => {
  $('#bDev').disabled = $('#bWin').disabled = true;
  try {
    const { userCode, uri } = await api.invoke('ms-device-start');
    devUri = uri; $('#devLink').textContent = uri.replace(/^https:\/\//, '');
    $('#devCode').innerHTML = [...userCode].map((c, k) => `<span style="animation-delay:${k * 50}ms">${esc(c)}</span>`).join('');
    $('#devBox').hidden = false; $('#devBox').dataset.code = userCode;
    await onLogin(await api.invoke('ms-device-wait'));
  } catch (e) { toast(errMsg(e), 'err'); }
  $('#devBox').hidden = true; $('#bDev').disabled = $('#bWin').disabled = false;
};
$('#devCancel').onclick = () => api.invoke('ms-device-cancel');
$('#devLink').onclick = e => { e.preventDefault(); api.invoke('open-external', devUri); };
$('#devCopy').onclick = () => { navigator.clipboard.writeText($('#devBox').dataset.code || '').then(() => toast(t('acc.copied'))); };
$('#bWin').onclick = async () => {
  $('#bDev').disabled = $('#bWin').disabled = true;
  try { await onLogin(await api.invoke('ms-window')); } catch (e) { toast(errMsg(e), 'err'); }
  $('#bDev').disabled = $('#bWin').disabled = false;
};

// ---------- редактор скина: 3D-модель + развёртка ----------
const PARTS = {
  'Голова': [[0, 8, 8, 8], [8, 8, 8, 8], [16, 8, 8, 8], [24, 8, 8, 8], [8, 0, 8, 8], [16, 0, 8, 8]],
  'Тело': [[16, 20, 4, 12], [20, 20, 8, 12], [28, 20, 4, 12], [32, 20, 8, 12], [20, 16, 8, 4], [28, 16, 8, 4]],
  'Пр. рука': [[40, 20, 4, 12], [44, 20, 4, 12], [48, 20, 4, 12], [52, 20, 4, 12], [44, 16, 4, 4], [48, 16, 4, 4]],
  'Пр. нога': [[0, 20, 4, 12], [4, 20, 4, 12], [8, 20, 4, 12], [12, 20, 4, 12], [4, 16, 4, 4], [8, 16, 4, 4]],
  'Лев. рука': [[32, 52, 4, 12], [36, 52, 4, 12], [40, 52, 4, 12], [44, 52, 4, 12], [36, 48, 4, 4], [40, 48, 4, 4]],
  'Лев. нога': [[16, 52, 4, 12], [20, 52, 4, 12], [24, 52, 4, 12], [28, 52, 4, 12], [20, 48, 4, 4], [24, 48, 4, 4]],
};
const SWATCHES = ['#000000', '#ffffff', '#8a9bab', '#4a4f57', '#d9a679', '#a8744f', '#5b3a29', '#f5d9b5', '#e5442f', '#e67e22', '#ffb82e', '#34d399', '#2f8fd0', '#3b3f9a', '#a78bfa', '#ff7eb6'];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const SC = 7, U = 13;                       // SC — масштаб развёртки, U — размер пикселя скина на 3D-модели
const sk = document.createElement('canvas'); sk.width = sk.height = 64;
const skx = sk.getContext('2d', { willReadFrequently: true });
const cv = $('#skCv'), cx = cv.getContext('2d');
const stage = $('#stage'), scene = $('#scene');
let tool = 'pen', skColor = '#ff4d36', layer = 0, slim = false, painting = false, orbit = null, dirtyF = false, is3d = true, last2d = null;
const view = { rx: -14, ry: -32, zoom: 1, auto: false };
const faces = [];
let undoS = [], redoS = [], skinReady = false, saveT = null;

function defaultSkin() {
  skx.clearRect(0, 0, 64, 64);
  const fill = (rects, col) => { skx.fillStyle = col; rects.forEach(([x, y, w, h]) => skx.fillRect(x, y, w, h)); };
  PARTS['Голова'].forEach((r, k) => fill([r], k === 3 || k === 4 ? '#5b3a29' : '#d9a679'));
  fill(PARTS['Тело'], '#2f8fd0'); fill(PARTS['Пр. рука'], '#2f8fd0'); fill(PARTS['Лев. рука'], '#2f8fd0');
  fill(PARTS['Пр. нога'], '#3b3f9a'); fill(PARTS['Лев. нога'], '#3b3f9a');
  const [x, y] = PARTS['Голова'][1];
  fill([[x, y + 4, 8, 1]], '#ffffff'); fill([[x + 1, y + 4, 2, 1], [x + 5, y + 4, 2, 1]], '#2f6fd0'); fill([[x + 2, y + 6, 4, 1]], '#a8744f');
}

// отмена / возврат
const snap = () => skx.getImageData(0, 0, 64, 64);
function beginStroke() { undoS.push(snap()); if (undoS.length > 60) undoS.shift(); redoS = []; }
function doUndo() { if (!undoS.length) return; redoS.push(snap()); skx.putImageData(undoS.pop(), 0, 0); dirty(); }
function doRedo() { if (!redoS.length) return; undoS.push(snap()); skx.putImageData(redoS.pop(), 0, 0); dirty(); }

// отрисовка
function dirty() {
  if (dirtyF) return; dirtyF = true;
  requestAnimationFrame(() => {
    dirtyF = false; renderAll();
    if (skinReady) { clearTimeout(saveT); saveT = setTimeout(() => api.invoke('skin-state-set', { dataUrl: sk.toDataURL('image/png'), slim }).catch(() => {}), 600); }   // скин сохраняется сам
  });
}
function renderAll() {
  if (is3d) for (const f of faces) { f.ctx.clearRect(0, 0, f.fw, f.fh); f.ctx.drawImage(sk, f.fx, f.fy, f.fw, f.fh, 0, 0, f.fw, f.fh); }
  else draw2d();
}
// подписи частей тела на развёртке (переводимые)
const PART_LABELS = () => ({ 'Голова': t('part.head'), 'Тело': t('part.body'), 'Пр. рука': t('part.armR'), 'Пр. нога': t('part.legR'), 'Лев. рука': t('part.armL'), 'Лев. нога': t('part.legL') });
function draw2d() {
  cx.imageSmoothingEnabled = false; cx.clearRect(0, 0, 448, 448);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) { cx.fillStyle = (x + y) % 2 ? '#2a3541' : '#212b35'; cx.fillRect(x * 4 * SC, y * 4 * SC, 4 * SC, 4 * SC); }
  cx.drawImage(sk, 0, 0, 448, 448);
  if ($('#skGuide').checked) {
    cx.strokeStyle = '#ffb82e'; cx.lineWidth = 1; cx.font = '700 11px sans-serif'; cx.fillStyle = '#ffb82e';
    const labels = PART_LABELS();
    for (const [name, rects] of Object.entries(PARTS)) {
      rects.forEach(([x, y, w, h]) => cx.strokeRect(x * SC + .5, y * SC + .5, w * SC - 1, h * SC - 1));
      const [x, y, , h] = rects[1]; cx.fillText(labels[name] || name, x * SC + 2, y > 4 ? y * SC - 4 : (y + h) * SC + 12);
    }
  }
}

// рисование
function floodFill(x, y, hex) {
  const img = skx.getImageData(0, 0, 64, 64), d = img.data;
  const rgb = [1, 3, 5].map(k => parseInt(hex.slice(k, k + 2), 16)).concat(255);
  const at = (px, py) => (py * 64 + px) * 4, t0 = at(x, y), target = [d[t0], d[t0 + 1], d[t0 + 2], d[t0 + 3]];
  if (target.every((v, k) => v === rgb[k])) return;
  const stack = [[x, y]];
  while (stack.length) {
    const [px, py] = stack.pop(); if (px < 0 || py < 0 || px > 63 || py > 63) continue;
    const o = at(px, py); if (!target.every((v, k) => d[o + k] === v)) continue;
    rgb.forEach((v, k) => d[o + k] = v); stack.push([px + 1, py], [px - 1, py], [px, py + 1], [px, py - 1]);
  }
  skx.putImageData(img, 0, 0);
}
function paintAt(x, y) {
  if (x < 0 || y < 0 || x > 63 || y > 63) return;
  if (tool === 'pen') { skx.fillStyle = skColor; skx.fillRect(x, y, 1, 1); }
  else if (tool === 'erase') skx.clearRect(x, y, 1, 1);
  else if (tool === 'fill') floodFill(x, y, skColor);
  else { const [r, g, b, a] = skx.getImageData(x, y, 1, 1).data; if (a) setColor('#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('')); setTool('pen'); }
  dirty();
}
function setTool(t) { tool = t; $$('#tools button').forEach(b => b.classList.toggle('on', b.dataset.tool === t)); }
function setColor(c) { skColor = c; $('#skColor').value = c; }

// 3D-модель из шести граней на каждый «кубик»; клик по грани рисует прямо на скине
function buildModel() {
  const model = $('#model'); model.innerHTML = ''; faces.length = 0;
  const aw = slim ? 3 : 4;
  const defs = [
    [0, [8, 8, 8], [0, 0], [0, -12, 0]], [1, [8, 8, 8], [32, 0], [0, -12, 0]],
    [0, [8, 12, 4], [16, 16], [0, -2, 0]], [1, [8, 12, 4], [16, 32], [0, -2, 0]],
    [0, [aw, 12, 4], [40, 16], [-(4 + aw / 2), -2, 0]], [1, [aw, 12, 4], [40, 32], [-(4 + aw / 2), -2, 0]],
    [0, [aw, 12, 4], [32, 48], [4 + aw / 2, -2, 0]], [1, [aw, 12, 4], [48, 48], [4 + aw / 2, -2, 0]],
    [0, [4, 12, 4], [0, 16], [-2, 10, 0]], [1, [4, 12, 4], [0, 32], [-2, 10, 0]],
    [0, [4, 12, 4], [16, 48], [2, 10, 0]], [1, [4, 12, 4], [0, 48], [2, 10, 0]],
  ];
  const PART_OF = ['head', 'head', 'body', 'body', 'armR', 'armR', 'armL', 'armL', 'legR', 'legR', 'legL', 'legL'];
  defs.forEach((d, di) => { if (model.children[di]) model.children[di].dataset.part = PART_OF[di]; });
  applyParts();
  for (const [l, [w, h, d], [u, v], [bx, by, bz]] of defs) {
    const g = l ? 0.5 : 0, W = (w + 2 * g) * U, H = (h + 2 * g) * U, D = (d + 2 * g) * U;
    const box = document.createElement('div'); box.className = 'box l' + l;
    box.style.transform = `translate3d(${bx * U}px,${by * U}px,${bz * U}px)`;
    const fd = [
      [[u + d, v + d, w, h], W, H, `translateZ(${D / 2}px)`],
      [[u + 2 * d + w, v + d, w, h], W, H, `rotateY(180deg) translateZ(${D / 2}px)`],
      [[u, v + d, d, h], D, H, `rotateY(-90deg) translateZ(${W / 2}px)`],
      [[u + d + w, v + d, d, h], D, H, `rotateY(90deg) translateZ(${W / 2}px)`],
      [[u + d, v, w, d], W, D, `rotateX(90deg) translateZ(${H / 2}px)`],
      [[u + d + w, v, w, d], W, D, `rotateX(-90deg) translateZ(${H / 2}px)`],
    ];
    for (const [[fx, fy, fw, fh], sw, sh, tr] of fd) {
      const c = document.createElement('canvas'); c.width = fw; c.height = fh;
      c.style.cssText = `width:${sw}px;height:${sh}px;left:${-sw / 2}px;top:${-sh / 2}px;transform:${tr}`;
      const rec = { ctx: c.getContext('2d'), fx, fy, fw, fh, sw, sh };
      const hit = e => paintAt(fx + clamp(Math.floor(e.offsetX / sw * fw), 0, fw - 1), fy + clamp(Math.floor(e.offsetY / sh * fh), 0, fh - 1));
      c.addEventListener('pointerdown', e => { if (e.button !== 0) return; e.stopPropagation(); beginStroke(); painting = true; hit(e); });
      c.addEventListener('pointermove', e => { if (painting) hit(e); });
      faces.push(rec); box.appendChild(c);
    }
    model.appendChild(box);
  }
}
window.addEventListener('pointerup', () => { painting = false; last2d = null; });

// вращение и масштаб
function applyView() { scene.style.transform = `scale(${view.zoom}) rotateX(${view.rx}deg) rotateY(${view.ry}deg)`; }
stage.onpointerdown = e => {
  if (e.button === 0 && e.target.tagName === 'CANVAS') return;
  if (e.target.closest('.stage-ui')) return;
  orbit = { x: e.clientX, y: e.clientY }; view.auto = false; $('#skAuto').classList.remove('on');
  stage.setPointerCapture(e.pointerId); stage.classList.add('grabbing');
};
stage.onpointermove = e => {
  if (!orbit) return;
  view.ry += (e.clientX - orbit.x) * 0.6; view.rx = clamp(view.rx - (e.clientY - orbit.y) * 0.6, -90, 90);
  orbit = { x: e.clientX, y: e.clientY }; applyView();
};
stage.onpointerup = () => { orbit = null; stage.classList.remove('grabbing'); };
stage.oncontextmenu = e => e.preventDefault();
stage.onwheel = e => { e.preventDefault(); view.zoom = clamp(view.zoom * (e.deltaY < 0 ? 1.1 : 0.9), 0.5, 2.6); applyView(); };
$$('.stage-ui button').forEach(b => b.onclick = () => {
  const v = b.dataset.v;
  if (v === 'auto') { view.auto = !view.auto; b.classList.toggle('on', view.auto); if (view.auto) spin(); return; }
  view.auto = false; $('#skAuto').classList.remove('on');
  Object.assign(view, { front: { rx: -8, ry: 0 }, back: { rx: -8, ry: 180 }, left: { rx: -8, ry: -90 }, right: { rx: -8, ry: 90 } }[v]); applyView();
});
function spin() { if (!view.auto) return; view.ry += 0.7; applyView(); requestAnimationFrame(spin); }

// развёртка
const pos2d = e => { const r = cv.getBoundingClientRect(); return [Math.floor((e.clientX - r.left) / r.width * 64), Math.floor((e.clientY - r.top) / r.height * 64)]; };
cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); beginStroke(); last2d = pos2d(e); paintAt(...last2d); if (tool === 'fill' || tool === 'pick') last2d = null; };
cv.onpointermove = e => {
  if (!last2d) return; const [x, y] = pos2d(e), [x0, y0] = last2d, n = Math.max(Math.abs(x - x0), Math.abs(y - y0)) || 1;
  for (let k = 1; k <= n; k++) paintAt(Math.round(x0 + (x - x0) * k / n), Math.round(y0 + (y - y0) * k / n));
  last2d = [x, y];
};

// панели
$('#viewSeg').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; is3d = b.dataset.t === '3d';
  $$('#viewSeg button').forEach(x => x.classList.toggle('on', x === b));
  stage.hidden = !is3d; $('#flat').hidden = is3d; $('#guideRow').hidden = is3d; dirty();
};
$('#layerSeg').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; layer = +b.dataset.t;
  $$('#layerSeg button').forEach(x => x.classList.toggle('on', x === b));
  stage.classList.toggle('edit-over', layer === 1); stage.classList.toggle('edit-base', layer === 0);
};
$('#skOver').onchange = e => stage.classList.toggle('hide-over', !e.target.checked);
const hiddenParts = new Set();                                       // какие части модели скрыты (чтобы рисовать под ними)
function applyParts() {                                              // вызывается после каждой пересборки модели
  $$('#model .box').forEach(box => box.classList.toggle('part-hidden', hiddenParts.has(box.dataset.part)));
}
$('#skParts').onchange = e => {
  const c = e.target.closest('input[data-part]'); if (!c) return;
  if (c.checked) hiddenParts.add(c.dataset.part); else hiddenParts.delete(c.dataset.part);
  applyParts();
};
$('#skSlim').onchange = e => { slim = e.target.checked; buildModel(); dirty(); };
$('#skGuide').onchange = () => dirty();
$('#tools').onclick = e => { const b = e.target.closest('button'); if (b) setTool(b.dataset.tool); };
$('#skColor').oninput = e => skColor = e.target.value;
$('#swatches').innerHTML = SWATCHES.map(c => `<button style="background:${c}" data-c="${c}" aria-label="${c}"></button>`).join('');
$('#swatches').onclick = e => { const b = e.target.closest('button'); if (b) setColor(b.dataset.c); };
$('#skUndo').onclick = doUndo; $('#skRedo').onclick = doRedo;
$('#skClear').onclick = () => { beginStroke(); skx.clearRect(0, 0, 64, 64); dirty(); };
document.addEventListener('keydown', e => {
  if (S.view !== 'skin' || e.target.matches('input,select,textarea')) return;
  const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (mod && k === 'z') { e.preventDefault(); e.shiftKey ? doRedo() : doUndo(); }
  else if (mod && k === 'y') { e.preventDefault(); doRedo(); }
  else if (!mod) { const t = { b: 'pen', e: 'erase', f: 'fill', i: 'pick' }[k]; if (t) setTool(t); }
});

// старые скины 64x32 → 64x64: левые рука и нога зеркалом от правых
function legacyFix() {
  const fr = (u, v) => ({ right: [u, v + 4, 4, 12], front: [u + 4, v + 4, 4, 12], left: [u + 8, v + 4, 4, 12], back: [u + 12, v + 4, 4, 12], top: [u + 4, v, 4, 4], bottom: [u + 8, v, 4, 4] });
  const swap = { right: 'left', front: 'front', left: 'right', back: 'back', top: 'top', bottom: 'bottom' };
  for (const [su, sv, du, dv] of [[0, 16, 16, 48], [40, 16, 32, 48]]) {
    const s = fr(su, sv), t = fr(du, dv);
    for (const k of Object.keys(t)) {
      const [sx, sy, w, h] = s[swap[k]], [dx, dy] = t[k];
      const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h;
      const tc = tmp.getContext('2d'); tc.translate(w, 0); tc.scale(-1, 1); tc.drawImage(sk, sx, sy, w, h, 0, 0, w, h);
      skx.drawImage(tmp, dx, dy);
    }
  }
}
function loadSkinUrl(url, silent) {
  return new Promise((ok, no) => {
    const img = new Image();
    img.onload = () => { if (!silent) beginStroke(); skx.clearRect(0, 0, 64, 64); if (img.height * 2 === img.width) { skx.drawImage(img, 0, 0, 64, 32); legacyFix(); } else skx.drawImage(img, 0, 0, 64, 64); dirty(); ok(); };
    img.onerror = () => no(new Error('Не удалось прочитать картинку'));
    img.src = url;
  });
}
function setSlim(v) { slim = v; $('#skSlim').checked = v; buildModel(); dirty(); }
$('#skOpen').onclick = async () => { const url = await api.invoke('skin-open'); if (url) try { await loadSkinUrl(url); } catch (e) { toast(errMsg(e), 'err'); } };
$('#skSave').onclick = async () => { if (await api.invoke('skin-save', sk.toDataURL('image/png'))) toast(t('skin.saved')); };
$('#skUp').onclick = async () => {
  if (!confirm(t('skin.uploadConfirm'))) return;
  try { const r = await api.invoke('skin-upload', { dataUrl: sk.toDataURL('image/png'), slim }); toast(r.backedUp ? t('skin.uploaded') : t('skin.uploadedNoBackup')); }
  catch (e) { toast(errMsg(e), 'err'); }
};
$('#skRestore').onclick = async () => {
  if (!confirm(t('skin.restoreConfirm'))) return;
  try { const r = await api.invoke('skin-restore'); await loadSkinUrl(r.dataUrl); setSlim(r.slim); toast(t('skin.restored')); }
  catch (e) { toast(errMsg(e), 'err'); }
};
$('#skFetch').onclick = async () => {
  try { const r = await api.invoke('skin-fetch', $('#skNick').value); await loadSkinUrl(r.dataUrl); setSlim(r.slim); toast(t('skin.fetched', { name: r.name })); }
  catch (e) { toast(errMsg(e), 'err'); }
};
$('#skApply').onclick = async () => {
  if (!S.cur) { toast(t('err.pickInst'), 'warn'); return; }
  try {
    const r = await api.invoke('skin-apply', { id: S.cur, dataUrl: sk.toDataURL('image/png') });
    toast(t('skin.applied', { nick: r.nick }) + (r.installed ? t('skin.cslInstalled') : '')); renderFiles();
  } catch (e) { toast(errMsg(e), 'err'); }
};
$('#skCsl').onclick = async () => {
  if (!S.cur) { toast(t('err.pickInst'), 'warn'); return; }
  try { const added = await api.invoke('csl-install', S.cur); toast(added ? t('skin.cslInstalledMsg') : t('skin.cslPresent')); renderFiles(); }
  catch (e) { toast(errMsg(e), 'err'); }
};

// ---------- обновления ----------
let updInfo = null;
function isNewerLocal(v) {                                          // версия v больше нашей?
  const a = String(v).replace(/^v/, '').split('.').map(Number), b = (S.st && S.st.version || '0').split('.').map(Number);
  for (let i = 0; i < 3; i++) { const d = (a[i] || 0) - (b[i] || 0); if (d) return d > 0; }
  return false;
}
function showUpdCard(forced) {
  const card = $('#updCard');
  if (!card) return;
  card.hidden = false; card.classList.remove('hide');
  card.classList.toggle('forced', !!forced);
  $('#updMsg').textContent = forced ? t('upd.forced') : t('upd.hint');
}
function hideUpdCard() {                                            // смахнуть/«Позже» (forced нельзя)
  const card = $('#updCard');
  if (!card) return;
  if (card.classList.contains('forced')) { toast(t('upd.forcedNo'), 'warn'); return; }
  card.classList.add('hide');
  setTimeout(() => card.hidden = true, 320);
}
async function checkUpdate(manual) {
  let r;
  try { r = await api.invoke('update-check'); }
  catch (e) { if (manual) $('#updState').textContent = t('upd.checkFailed', { error: errMsg(e) }); return; }
  if (r.state === 'new') {
    updInfo = r; updInfo.forced = !!(r.minVersion && isNewerLocal(r.minVersion));
    $('#updVer').textContent = r.version;
    showUpdCard(updInfo.forced);
    $('#updCard').title = r.notes || '';
    if (manual) $('#updState').textContent = updInfo.forced ? t('upd.forcedState', { version: r.version }) : t('upd.stateNew', { version: r.version });
    if (r.hasAsset) {                                             // качаем сразу — «Обновить» поставит мгновенно
      api.invoke('update-download').then(() => { $('#updMsg').textContent = t('upd.ready'); }).catch(() => {});
    }
  } else if (manual) {
    $('#updState').textContent = r.state === 'latest' ? t('upd.latest') : (/404/.test(r.error) ? t('upd.noReleases') : t('upd.checkFailed', { error: r.error }));
    if (r.state === 'latest') { const c = $('#updCard'); if (c) c.hidden = true; updInfo = null; }
  }
}
$('#updLater').onclick = hideUpdCard;
(() => {                                                           // свайп карточки мышью/пальцем
  const card = $('#updCard');
  if (!card) return;
  let sx = null, dx = 0;
  card.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    if (card.classList.contains('forced')) return;
    sx = e.clientX; dx = 0; card.setPointerCapture(e.pointerId);
  });
  card.addEventListener('pointermove', e => {
    if (sx === null) return;
    dx = e.clientX - sx;
    card.style.transform = `translateX(${dx}px)`;
    card.style.opacity = String(Math.max(.3, 1 - Math.abs(dx) / 260));
  });
  const up = () => {
    if (sx === null) return;
    card.style.transform = ''; card.style.opacity = '';
    sx = null;
    if (Math.abs(dx) > 70) hideUpdCard();
    dx = 0;
  };
  card.addEventListener('pointerup', up);
  card.addEventListener('pointercancel', up);
})();
$('#updNow').onclick = async () => {
  if (!updInfo || !updInfo.hasAsset) { api.invoke('open-release'); return; }
  $('#updNow').disabled = true; $('#updMsg').textContent = t('upd.downloading', { pct: 0 });
  try {
    const r = await api.invoke('update-install');
    $('#updMsg').textContent = r.quit ? t('upd.installing') : t('upd.manual');
  } catch (e) { toast(errMsg(e), 'err'); $('#updNow').disabled = false; $('#updMsg').textContent = t('upd.downloadFailed'); }
};
api.onUpdateProgress(f => $('#updMsg').textContent = t('upd.downloading', { pct: Math.round(f * 100) }));
$('#updCheck').onclick = () => { $('#updState').textContent = t('common.checking'); checkUpdate(true); };

// ---------- вход с сайта ----------
async function siteClaim(code) {
  try { await onLogin(await api.invoke('site-claim', code)); $('#siteBanner').hidden = true; }
  catch (e) { toast(errMsg(e), 'err'); }
}
$('#siteFind').onclick = async () => {
  const r = await api.invoke('site-peek');
  if (!r.found) { toast(t('acc.noAccountIp'), 'warn'); return; }
  if (confirm(t('acc.foundConfirm', { name: r.name }))) siteClaim();
};
let siteWatch = null;
$('#siteOpen').onclick = () => {
  api.invoke('site-open'); clearInterval(siteWatch); let n = 0;
  siteWatch = setInterval(async () => {
    if (++n > 150) { clearInterval(siteWatch); return; }
    const r = await api.invoke('site-peek');
    if (r.found) { clearInterval(siteWatch); $('#siteName').textContent = r.name; $('#siteBanner').hidden = false; }
  }, 4000);
  toast(t('acc.siteToast'));
};
$('#siteGo').onclick = () => { const c = $('#siteCode').value.trim(); if (c.replace(/[^A-Za-z0-9]/g, '').length < 8) { toast(t('acc.codeHint'), 'warn'); return; } siteClaim(c); };
$('#siteSave').onclick = async () => { try { S.st.site = await api.invoke('set-site', $('#siteUrl').value); $('#siteUrl').value = S.st.site; toast(t('acc.urlSaved')); } catch (e) { toast(errMsg(e), 'err'); } };
$('#siteYes').onclick = () => siteClaim();
$('#siteNo').onclick = () => $('#siteBanner').hidden = true;
api.onOpenSkins(() => go('skin'));                               // tntlauncher://skins — открыть редактор скина
api.onPackCode(async pid => {                        // tntlauncher://pack/<id> — установка модпака из Telegram
  if (!pid) return;
  go('catalog');
  if (!confirm(t('pack.confirmInstall', { id: pid }))) return;
  try { const inst = await api.invoke('packs-cloud-install', { id: +pid }); await refresh(); toast(t('cat.installed')); select(inst.id); }
  catch (e) { toast(errMsg(e), 'err'); }
});
api.onSiteCode(async code => {                       // пришли по кнопке «Открыть в лаунчере» на сайте
  go('account');
  const r = await api.invoke('site-peek', code);
  if (!r.found) { toast(t('acc.codeExpired'), 'warn'); return; }
  if (confirm(t('acc.claimConfirm', { name: r.name }))) siteClaim(code);
});
async function startupSitePeek() {
  if (S.st.account) return;
  const r = await api.invoke('site-peek');
  if (r.found) { $('#siteName').textContent = r.name; $('#siteBanner').hidden = false; }
}

// ---------- сообщить о проблеме и уведомления ----------
let repMode = 'problem';
$('#suggOpen').onclick = () => {                    // та же форма, но уходит как 💡 предложение
  repMode = repMode === 'idea' ? 'problem' : 'idea';
  $('#panelRepTitle').textContent = repMode === 'idea' ? t('sugg.title') : t('acc.reportTitle');
  $('#repText').placeholder = repMode === 'idea' ? t('sugg.ph') : t('acc.whatPh');
  $('#suggOpen').classList.toggle('primary', repMode === 'idea');
  $('#repText').focus();
};
$('#repSend').onclick = async () => {
  const b = $('#repSend'); b.disabled = true;
  try {
    const r = await api.invoke('report-send', { where: $('#repWhere').value, text: $('#repText').value, kind: repMode });
    $('#repText').value = ''; toast(repMode === 'idea' ? t('sugg.thanks') : t('report.thanks'));
    repMode = 'problem'; $('#panelRepTitle').textContent = t('acc.reportTitle'); $('#repText').placeholder = t('acc.whatPh'); $('#suggOpen').classList.remove('primary');
  } catch (e) { toast(errMsg(e), 'err'); }
  b.disabled = false;
};
$('#forumOpen').onclick = () => api.invoke('open-forum-home');
$('#supportOpen').onclick = () => api.invoke('open-support');
const SOLVED_REVIEWS = [
  'Прикиньте! Я нашёл проблему и её сразу же починили! Вот это разработчики!',
  'Написал о баге в TnT Launcher, а его уже исправили. Вот это скорость!',
  'Нашёл проблему, сообщил — и всё уже работает. Разработчики молодцы!',
  'Сообщил о баге и почти сразу получил исправление. Спасибо, разработчики!',
];
const FEATURE_REVIEWS = [t => `Прикиньте, какая фича есть! ${t}`, t => `Думал, это баг, а оказалось — фича! ${t}`, t => `Вот это фича! ${t}`];
const pickRnd = arr => arr[Math.floor(Math.random() * arr.length)];
const nDlg = $('#dNotif'), shownN = new Set();
let curN = null, curReview = null;
function showNotif(n) {
  curN = n; shownN.add(n.id);
  const solved = n.status === 'solved';
  $('#notTitle').textContent = solved ? t('notif.solved') : t('notif.feature');
  $('#notBody').textContent = solved ? t('notif.bodySolved') : t('notif.bodyFeature');
  $('#notQuote').textContent = n.text;
  curReview = { title: solved ? 'Проблему починили!' : 'Какая фича есть!', body: solved ? pickRnd(SOLVED_REVIEWS) : pickRnd(FEATURE_REVIEWS)(n.text) };
  nDlg.showModal();
}
const ackNotif = () => { if (curN) api.invoke('notif-ack', curN.id); curN = null; };
$('#notClose').onclick = () => { nDlg.close(); ackNotif(); };
$('#notForum').onclick = async () => { await api.invoke('open-forum', curReview); toast(t('notif.copied')); nDlg.close(); ackNotif(); };
async function checkNotifs() {
  if (nDlg.open) return;
  const list = await api.invoke('notif-fetch');
  const n = list.find(x => !shownN.has(x.id));
  if (n) showNotif(n);
}

// ---------- быстрые кнопки папок ----------
$('#quick').onclick = async e => {
  const b = e.target.closest('button'); if (!b || !S.cur) return;
  const err = await api.invoke('inst-open', { id: S.cur, folder: b.dataset.open || undefined });
  if (err) toast('Не удалось открыть папку: ' + err, 'err');
};

// ---------- цвет сборки ----------
const PALETTE = ['#ff4d36', '#ffb82e', '#34d399', '#4da3ff', '#a78bfa', '#fb923c', '#f472b6', '#94a3b8'];
$('#sColors').innerHTML = PALETTE.map(c => `<button data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('') +
  '<label class="cpick" title="Свой цвет"><input type="color" id="sColorCustom" value="#ff4d36"></label>';
$('#bePColors').innerHTML = PALETTE.map(c => `<button data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('');
async function setInstColor(c) {
  const i = cur(); if (!i) return;
  try { await api.invoke('inst-update', { id: i.id, patch: { color: c } }); await refresh(); renderSide(); renderInst(); }
  catch (e) { toast(errMsg(e), 'err'); }
}
$('#sColors').onclick = e => { const b = e.target.closest('button[data-c]'); if (b) setInstColor(b.dataset.c); };
$('#sColorCustom').onchange = e => setInstColor(e.target.value);
function markColor(i) {
  $$('#sColors button').forEach(b => b.classList.toggle('on', b.dataset.c.toLowerCase() === String(i.color).toLowerCase()));
  $('#sColorCustom').value = i.color;
}

// ---------- скин по нику лицензии (без модов) ----------
function showSkinNick() { $('#skinNick').value = S.st.skinNick || ''; $('#skinNickState').textContent = S.st.skinNick ? t('acc.skinNickSet', { name: S.st.skinNick }) : t('acc.skinNickNone'); }
$('#skinNickSave').onclick = async () => {
  try { const r = await api.invoke('set-skin-nick', $('#skinNick').value); S.st.skinNick = r.name || ''; showSkinNick(); toast(r.name ? t('acc.skinNickSaved', { name: r.name }) : t('acc.skinNickCleared')); }
  catch (e) { toast(errMsg(e), 'err'); }
};
$('#skinNickClear').onclick = async () => { await api.invoke('set-skin-nick', ''); S.st.skinNick = ''; showSkinNick(); toast(t('acc.skinNickCleared')); };

// ---------- Bedrock ----------
const BE_NAMES = { resource_packs: 'be.emptyRp', behavior_packs: 'be.emptyBp', skin_packs: 'be.emptySp', minecraftWorlds: 'be.emptyWorlds' };
let beKind = 'resource_packs', beInfo = null;
function beTab(t) {
  $$('#beTabs button').forEach(b => b.classList.toggle('on', b.dataset.bt === t));
  $$('#v-bedrock .bpane').forEach(p => p.classList.toggle('on', p.id === 'bp-' + t));
}
$('#beTabs').onclick = e => { const b = e.target.closest('button'); if (b) beTab(b.dataset.bt); };
async function renderBedrock() {
  const p = bedrockProfile();
  if (p) {                                          // выбранная сборка Bedrock
    $('#beAv').outerHTML = av(p.name, p.color, 'xl', p, 'beAv');
    $('#beHero').style.setProperty('--c', p.color);
    $('#beChips').innerHTML = `<span class="chip">${esc(t('be.profileChip'))}</span>`;
    $('#beNote').hidden = true; $('#beText').textContent = '';
    $('#beMain').hidden = false; $('#bePlay').disabled = false; $('#beQuick').hidden = false;
    $('#beProfilePanel').hidden = false;
    $('#beProfileTitle').textContent = `${t('be.profileTitle')} · ${p.name}`;
    $('#bePName').value = p.name;
    markBeColor(p);
    renderBeList();
    return;
  }
  $('#beProfilePanel').hidden = true;
  $('#beAv').outerHTML = av('B', '#4da3ff', 'xl', null, 'beAv');
  $('#beHero').style.setProperty('--c', '#4da3ff');
  $('#beChips').innerHTML = `<span class="chip">${esc(t('be.checking'))}</span>`;
  beInfo = await api.invoke('be-info');
  const note = (ti, s) => { $('#beNote').hidden = !ti; $('#beNoteT').textContent = ti || ''; $('#beNoteS').textContent = s || ''; };
  if (!beInfo.supported) {
    $('#beChips').innerHTML = `<span class="chip">${esc(t('be.winOnly'))}</span>`;
    note(t('bedrock.unsupported'), '');
    $('#beMain').hidden = true; $('#bePlay').disabled = true; $('#beQuick').hidden = true; $('#beText').textContent = ''; return;
  }
  $('#beMain').hidden = false; $('#bePlay').disabled = false; $('#beQuick').hidden = false;
  $('#beChips').innerHTML = `<span class="chip">${beInfo.installed ? esc(t('be.installed')) + (beInfo.version ? ' · ' + esc(beInfo.version) : '') : esc(t('be.notInstalled'))}</span><span class="chip">${beInfo.dir ? esc(t('be.dirFound')) : esc(t('be.noDir'))}</span>`;
  if (!beInfo.installed) note(t('be.noteNotInstalledT'), t('be.noteNotInstalledS'));
  else if (!beInfo.dir) note(t('be.noteNoDirT'), t('be.noteNoDirS'));
  else note();
  $('#beText').textContent = beInfo.dir || '';
  renderBeList();
}
function markBeColor(i) { $$('#bePColors button').forEach(b => b.classList.toggle('on', b.dataset.c.toLowerCase() === String(i.color).toLowerCase())); }
async function renderBeList() {
  const box = $('#beList');
  if (!S.bedrockId && (!beInfo || !beInfo.dir)) { box.innerHTML = `<div class="empty">${esc(t('be.noDirEmpty'))}</div>`; return; }
  let items = []; try { items = await api.invoke('be-list', { kind: beKind, id: S.bedrockId || undefined }); } catch (e) { toast(errMsg(e), 'err'); }
  box.innerHTML = items.length ? items.map(x => `<div class="item" data-f="${esc(x.folder)}"><span class="nm">${esc(x.name)}</span><small>${esc(x.folder)}</small><button class="btn sm danger" data-a="d">${esc(t('common.delete'))}</button></div>`).join('')
    : `<div class="empty">${esc(t('be.emptyPrefix'))} ${esc(t(BE_NAMES[beKind]))}</div>`;
}
$('#beKindSeg').onclick = e => { const b = e.target.closest('button'); if (!b) return; beKind = b.dataset.k; seg($('#beKindSeg'), beKind); renderBeList(); };
$('#beList').onclick = async e => {
  const b = e.target.closest('[data-a=d]'); if (!b) return;
  const f = b.closest('.item').dataset.f;
  if (!confirm(t('be.delConfirm', { name: f }))) return;
  try { await api.invoke('be-delete', { kind: beKind, folder: f, id: S.bedrockId || undefined }); renderBeList(); } catch (er) { toast(errMsg(er), 'err'); }
};
$('#beQuick').onclick = async e => {
  const b = e.target.closest('button'); if (!b) return;
  try { const err = await api.invoke('be-open', { sub: b.dataset.be || undefined, id: S.bedrockId || undefined }); if (err) toast(t('upd.checkFailed', { error: err }), 'err'); } catch (er) { toast(errMsg(er), 'err'); }
};
$('#bePlay').onclick = async () => {
  try {
    const r = await api.invoke('be-play', S.bedrockId ? { profile: S.bedrockId } : {});
    const nm = bedrockProfile()?.name;
    toast(r.opened === 'game' ? (S.bedrockId && nm ? t('be.applied', { name: nm }) : t('be.launching')) : t('be.store'), r.opened === 'game' ? '' : 'warn');
  } catch (e) { toast(errMsg(e), 'err'); }
};
$('#beInstall').onclick = async () => {
  try { const r = await api.invoke('be-install-file', { id: S.bedrockId || undefined }); if (r.length) { toast(t('common.installed') + ': ' + r.join(', ')); renderBeList(); } }
  catch (e) { toast(errMsg(e), 'err'); }
};
async function searchBe() {
  skeleton($('#beGrid'));
  try {
    const hits = await api.invoke('be-search', $('#beQ').value);
    $('#beGrid').innerHTML = hits.length ? hits.map(h => card(h, t('common.install'))).join('') : `<div class="empty">${esc(t('common.notFound'))}</div>`;
    $$('#beGrid .card-item').forEach((c, k) => { c.dataset.url = hits[k].url || ''; });
  } catch (e) { $('#beGrid').innerHTML = ''; toast(errMsg(e), 'err'); if (/ключ/i.test(errMsg(e))) beTab('set'); }
}
$('#beGo').onclick = searchBe;
$('#beQ').onkeydown = e => { if (e.key === 'Enter') searchBe(); };
$('#beGrid').onclick = async e => {
  const b = e.target.closest('[data-a=install]'); if (!b) return;
  const c = b.closest('.card-item');
  b.textContent = '…'; b.disabled = true;
  try {
    const r = await api.invoke('be-install-mod', { id: c.dataset.id, url: c.dataset.url, profile: S.bedrockId || undefined });
    if (r.manual) { b.textContent = t('be.manualBtn'); toast(t('be.manual'), 'warn'); }
    else { b.textContent = t('common.installed'); toast(t('common.installed') + ': ' + r.results.join(', ')); renderBeList(); }
  } catch (er) { b.textContent = t('common.install'); b.disabled = false; toast(errMsg(er), 'err'); }
};
$('#beKeySave').onclick = async () => { const ok = await api.invoke('set-curse-key', $('#beKey').value); toast(ok ? t('be.keySaved') : t('be.keyRemoved')); };
$('#beKeyGet').onclick = () => api.invoke('open-external', 'https://console.curseforge.com/');

// ---------- панель сборки Bedrock ----------
$('#bePSave').onclick = async () => {
  try { await api.invoke('inst-update', { id: S.bedrockId, patch: { name: $('#bePName').value } }); await refresh(); renderSide(); renderBedrock(); toast(t('common.saved')); }
  catch (e) { toast(errMsg(e), 'err'); }
};
$('#bePApply').onclick = async () => {
  try { await api.invoke('be-apply', S.bedrockId); toast(t('be.applied', { name: bedrockProfile()?.name || '' })); }
  catch (e) { toast(errMsg(e), 'err'); }
};
$('#bePDel').onclick = async () => {
  const i = bedrockProfile(); if (!i || !confirm(t('confirm.deleteInst', { name: i.name }))) return;
  await api.invoke('inst-delete', i.id); S.bedrockId = null; await refresh(); renderSide(); go('bedrock');
};
$('#bePColors').onclick = async e => {
  const b = e.target.closest('button[data-c]'); if (!b || !S.bedrockId) return;
  try { await api.invoke('inst-update', { id: S.bedrockId, patch: { color: b.dataset.c } }); await refresh(); renderSide(); renderBedrock(); }
  catch (er) { toast(errMsg(er), 'err'); }
};
$('#beKeyGet').onclick = () => api.invoke('open-external', 'https://console.curseforge.com/');

// ---------- удаление лаунчера ----------
const un = $('#dUn'), unBody = $('#unBody');
let unWorlds = [], unRuntimes = [], unKeep = [], unDest = null, unDelRuntimes = [];
const unErr = t => { const el = $('#unErr'); if (el) el.textContent = t || ''; };
function unStep1() {
  unBody.innerHTML = `<h3>${esc(t('un.q1'))}</h3>
    <p><b>${esc(t('un.willDelete'))}</b> ${esc(t('un.willDeleteList'))}</p>
    <p><b>${esc(t('un.notTouched'))}</b> ${esc(t('un.notTouchedList'))}</p>
    <div class="row end"><button class="btn ghost" id="unNo">${esc(t('common.cancel'))}</button><button class="btn danger" id="unGo">${esc(t('un.continue'))}</button></div>`;
  $('#unNo').onclick = () => un.close();
  $('#unGo').onclick = async () => {
    try { const scan = await api.invoke('uninstall-scan'); unWorlds = scan.worlds || []; unRuntimes = scan.runtimes || []; }
    catch (e) { unWorlds = []; unRuntimes = []; }
    unWorlds.length ? unStepWorlds() : unStepRuntimes();
  };
}
function unStepWorlds() {
  unBody.innerHTML = `<h3>${esc(t('un.qWorlds'))}</h3>
    <p>${t('un.foundWorlds', { n: unWorlds.length })}</p>
    <div class="un-actions">
      <button class="btn" id="unKeepAll">${esc(t('un.keepAll'))}<small>${esc(t('un.keepAllS'))}</small></button>
      <button class="btn" id="unKeepSome">${esc(t('un.keepSome'))}<small>${esc(t('un.keepSomeS'))}</small></button>
      <button class="btn danger" id="unDelAll">${esc(t('un.delAll'))}<small>${esc(t('un.delAllS'))}</small></button>
    </div><div class="row end"><button class="btn ghost" id="unNo">${esc(t('common.cancel'))}</button></div>`;
  $('#unNo').onclick = () => un.close();
  $('#unKeepAll').onclick = () => unPickDest(unWorlds);
  $('#unKeepSome').onclick = unStepSome;
  $('#unDelAll').onclick = () => unStepRuntimes();
}
function unStepSome() {
  unBody.innerHTML = `<h3>${esc(t('un.qSome'))}</h3><p>${esc(t('un.qSomeHint'))}</p>
    <div class="un-list">${unWorlds.map((w, k) => `<label><input type="checkbox" data-k="${k}" checked><span>${esc(w.world)}</span><small>${esc(w.inst)}</small></label>`).join('')}</div>
    <div class="row end"><button class="btn ghost" id="unBack">${esc(t('un.back'))}</button><button class="btn primary" id="unNext">${esc(t('un.next'))}</button></div><div class="un-err" id="unErr"></div>`;
  $('#unBack').onclick = unStepWorlds;
  $('#unNext').onclick = () => {
    const keep = $$('.un-list input:checked', unBody).map(i => unWorlds[+i.dataset.k]);
    keep.length ? unPickDest(keep) : unStepRuntimes();
  };
}
async function unPickDest(keep) {
  const d = await api.invoke('pick-dir');
  if (!d) return;
  unDest = d; unKeep = keep;
  unStepRuntimes();
}
// Шаг Java: по умолчанию все версии ОСТАЮТСЯ (пригодятся при следующей установке)
function unStepRuntimes() {
  if (!unRuntimes.length) return unStepFinal();
  unBody.innerHTML = `<h3>${esc(t('un.runtimesTitle'))}</h3><p>${esc(t('un.runtimesHint'))}</p>
    <div class="un-list">${unRuntimes.map((r, k) => `<label><input type="checkbox" data-k="${k}" checked><span>Java ${esc(r.major)}</span><small>${r.sizeMB ? r.sizeMB + esc(t('units.mb')) : ''}</small></label>`).join('')}</div>
    <div class="row end"><button class="btn ghost" id="unBack">${esc(t('un.back'))}</button><button class="btn primary" id="unNext">${esc(t('un.next2'))}</button></div><div class="un-err" id="unErr"></div>`;
  $('#unBack').onclick = () => unWorlds.length ? unStepWorlds() : unStep1();
  $('#unNext').onclick = () => {
    const keepMajors = $$('.un-list input:checked', unBody).map(i => unRuntimes[+i.dataset.k].major);
    unDelRuntimes = unRuntimes.filter(r => !keepMajors.includes(r.major)).map(r => r.major);
    unStepFinal();
  };
}
function unStepFinal() {
  const text = unKeep.length ? t('un.finalKeep', { n: unKeep.length, dest: esc(unDest) })
    : unWorlds.length ? t('un.finalDelAll') : t('un.finalNoWorlds');
  const rt = unRuntimes.length ? (unDelRuntimes.length ? t('un.finalRuntimeDel', { n: unDelRuntimes.length }) : t('un.finalRuntimeKeep')) : '';
  unBody.innerHTML = `<h3>${esc(t('un.qFinal'))}</h3><p>${text}</p>${rt ? `<p>${esc(rt)}</p>` : ''}<p>${esc(t('un.thenQuits'))}</p>
    <div class="row end"><button class="btn ghost" id="unBack">${esc(t('un.toCancel'))}</button><button class="btn danger" id="unRun">${esc(t('un.run'))}</button></div><div class="un-err" id="unErr"></div>`;
  $('#unBack').onclick = () => un.close();
  $('#unRun').onclick = async () => {
    $('#unRun').disabled = true; $('#unRun').textContent = t('un.deleting');
    try {
      const r = await api.invoke('uninstall-run', { keep: unKeep, dest: unDest, removeRuntimes: unDelRuntimes });
      unBody.innerHTML = `<h3>${esc(t('un.done'))}</h3><p>${esc(t('un.doneText'))}${r.savedTo ? '<br>' + esc(t('un.savedTo')) + ' <b>' + esc(r.savedTo) + '</b>' : ''}</p>`;
    } catch (e) { $('#unRun').disabled = false; $('#unRun').textContent = t('un.run'); unErr(errMsg(e)); }
  };
}
$('#unStart').onclick = () => { unStep1(); un.showModal(); };

// ---------- обучение при первом запуске ----------
const TOUR = [
  { art: '🧨', title: 'Добро пожаловать в TnT Launcher!', text: 'Minecraft Java и Bedrock в одном окне. Показать главное за минуту?' },
  { art: '📦', title: 'Сборки', text: 'Кнопка «Новая» слева: своя версия игры, Fabric или Forge, свой цвет и память. У каждой сборки свои моды и миры.' },
  { art: '🧩', title: 'Моды и ресурсы', text: 'Во вкладке «Установка модов» — поиск по Modrinth и CurseForge, зависимости ставятся сами. «Проверить сборку» находит несовместимые моды. Ресурспаки и шейдеры — вкладка «Ресурсы».' },
  { art: '🎨', title: 'Скины', text: 'Редактор: рисуйте прямо на 3D-модели. Каталог скинов — готовые одним кликом, свой — по нику или из PNG. Свой скин можно загрузить в аккаунт Microsoft.' },
  { art: '👥', title: 'Аккаунт TnT (необязательно)', text: 'Регистрация за минуту: друзья, переписка, звонки и обмен сборками — прямо в лаунчере. Играть можно и без него.' },
  { art: '🚀', title: 'Готово!', text: 'Создайте первую сборку и запускайте. Приятной игры!' },
];
let tourStep = 0;
function tourShow(i) {
  tourStep = Math.max(0, Math.min(TOUR.length - 1, i));
  const st = TOUR[tourStep];
  $('#tourArt').textContent = st.art;
  $('#tourTitle').textContent = st.title;
  $('#tourText').textContent = st.text;
  $('#tourDots').innerHTML = TOUR.map((_, k) => `<i class="${k === tourStep ? 'on' : ''}"></i>`).join('');
  $('#tourPrev').hidden = tourStep === 0;
  $('#tourNext').textContent = tourStep === TOUR.length - 1 ? 'Начать пользоваться' : 'Далее';
  const d = $('#dTour');
  if (!d.open) d.showModal();
}
function tourFinish() { localStorage.setItem('tnt_tour_done', '1'); $('#dTour').close(); }
$('#tourSkip').onclick = tourFinish;
$('#tourPrev').onclick = () => tourShow(tourStep - 1);
$('#tourNext').onclick = () => (tourStep >= TOUR.length - 1) ? tourFinish() : tourShow(tourStep + 1);
$('#tourAgain').onclick = () => tourShow(0);

// ---------- старт ----------
(async () => {
  hydrate();
  initLangSwitcher();
  applyI18n();
  defaultSkin(); buildModel(); applyView(); dirty();
  try {
    const st = await api.invoke('skin-state-get');
    if (st.dataUrl) { await loadSkinUrl(st.dataUrl, true); if (st.slim) setSlim(true); }
    else if (S.st.account && S.st.account.type === 'microsoft') {            // первый запуск: берём настоящий скин аккаунта, а не пробный
      const r = await api.invoke('skin-fetch', S.st.account.name); await loadSkinUrl(r.dataUrl, true); setSlim(r.slim);
    }
  } catch {}
  skinReady = true; dirty(); updateSkinFace();
  S.st = await api.invoke('state');
  applyAppearance(S.st.appearance || { theme: 'dark', font: 'Consolas', fontSize: 12, opacity: 100 });
  await refresh();
  renderSide(); go(S.edition === 'bedrock' ? 'bedrock' : 'inst');
  try {
    S.versions = await api.invoke('versions');
    if (!S.insts.length) {
      const v = S.versions.find(x => x.type === 'release');
      const i = await api.invoke('inst-create', { name: 'Minecraft ' + v.id, version: v.id, loader: 'vanilla' });
      await refresh(); select(i.id);
    } else renderInst();
  } catch (e) { toast('Не удалось загрузить список версий: ' + errMsg(e), 'err'); }
  setTimeout(() => checkUpdate(false), 2500);
  if (!localStorage.getItem('tnt_tour_done')) setTimeout(() => tourShow(0), 1400);   // обучение при первом запуске
  setTimeout(showLimitedNotice, 4000);                           // «не пропустите лимитированную тему»

  setTimeout(startupSitePeek, 1200);
  setTimeout(checkNotifs, 4000); setInterval(checkNotifs, 120000);
})();
