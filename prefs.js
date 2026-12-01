// =====================================================
// ВНЕШНИЙ ВИД, МЕНЯТЬ ПО ЖЕЛАНИЮ
// =====================================================

// Компактный интерфейс и тонкие вкладки
user_pref("browser.uidensity", 1);

// Отключение Nova (может быть удалено в новых версиях)
user_pref("browser.nova.enabled", false);

// Отключение Pocket
user_pref("extensions.pocket.enabled", false);
user_pref("extensions.pocket.api", "");
user_pref("extensions.pocket.site", "");
user_pref("extensions.pocket.oAuthConsumerKey", "");

// Убираем анимацию полноэкранного режима
user_pref("full-screen-api.transition-duration.enter", "0");
user_pref("full-screen-api.transition-duration.leave", "0");
user_pref("full-screen-api.warning.timeout", 0);


// =====================================================
// ЗАЩИТА ОТ ОТСЛЕЖИВАНИЯ
// =====================================================

// Усиленная защита от отслеживания (ETP Strict)
user_pref("browser.contentblocking.category", "strict");
user_pref("privacy.trackingprotection.enabled", true);
user_pref("privacy.trackingprotection.pbmode.enabled", true);
user_pref("privacy.trackingprotection.socialtracking.enabled", true);

// Total Cookie Protection
// Разделение cookies между сайтами
user_pref("network.cookie.cookieBehavior", 5);

// Global Privacy Control
// Сообщаем сайтам, что не хотим продавать или передавать
// наши данные третьим сторонам
user_pref("privacy.globalprivacycontrol.enabled", true);
user_pref("privacy.globalprivacycontrol.functionality.enabled", true);

// Запрещаем отправку сигналов о посещении ссылок
user_pref("browser.send_pings", false);

// Запрещаем Beacon API (может нарушить отдельную аналитику)
user_pref("beacon.enabled", false);


// =====================================================
// ЗАЩИТА ОТ FINGERPRINTING
// =====================================================

// Ограничиваем предварительное разрешение DNS
user_pref("network.dns.disablePrefetch", true);

// Отключаем предварительную загрузку страниц
user_pref("network.prefetch-next", false);

// Отключаем сетевые предсказания
user_pref("network.predictor.enabled", false);

// Отключаем предварительные соединения из адресной строки
user_pref("browser.urlbar.speculativeConnect.enabled", false);

// Не включаем privacy.resistFingerprinting глобально:
// это может сломать сайты и сделать браузер более узнаваемым
// из-за необычной комбинации настроек.


// =====================================================
// ГЕОЛОКАЦИЯ
// =====================================================

// Запрещаем сайтам получать местоположение через API браузера
user_pref("geo.enabled", false);


// =====================================================
// ТЕЛЕМЕТРИЯ И СБОР ДАННЫХ MOZILLA
// =====================================================

// Отключаем телеметрию
user_pref("toolkit.telemetry.enabled", false);
user_pref("toolkit.telemetry.unified", false);
user_pref("toolkit.telemetry.archive.enabled", false);
user_pref("toolkit.telemetry.bhrPing.enabled", false);
user_pref("toolkit.telemetry.firstShutdownPing.enabled", false);
user_pref("toolkit.telemetry.newProfilePing.enabled", false);
user_pref("toolkit.telemetry.shutdownPingSender.enabled", false);
user_pref("toolkit.telemetry.updatePing.enabled", false);
user_pref("toolkit.telemetry.hybridContent.enabled", false);

// Отключаем отправку данных о работоспособности
user_pref("datareporting.healthreport.uploadEnabled", false);
user_pref("datareporting.policy.dataSubmissionEnabled", false);
user_pref("datareporting.usage.uploadEnabled", false);

// Отключаем эксперименты Mozilla
user_pref("network.allow-experiments", false);
user_pref("app.shield.optoutstudies.enabled", false);

// Отключаем отчёты о падениях вкладок
user_pref("browser.tabs.crashReporting.sendReport", false);
user_pref("browser.tabs.crashReporting.email", false);
user_pref("browser.tabs.crashReporting.emailMe", false);


// Отключаем автоматическую отправку crash reports
user_pref("breakpad.reportURL", "");
user_pref("security.ssl.errorReporting.automatic", false);


// =====================================================
// ДОПОЛНИТЕЛЬНАЯ ПРИВАТНОСТЬ, ПО ЖЕЛАНИЮ, МОЖЕТ ЛОМАТЬ САЙТЫ
// =====================================================

// Отключаем передачу информации о посещении страниц
// через заголовок Referrer полностью.
// ВНИМАНИЕ: может нарушить авторизацию и переходы между сайтами.
//user_pref("network.http.sendRefererHeader", 0);

// Отключаем отправку Referer при переходах между сайтами
// (более мягкий вариант, используется вместо полного запрета).
// Значение 2 — отправлять Referer только в пределах сайта.

// Менее агрессивные настройки
// Не передаём полный URL при переходах на другие сайты
//user_pref("network.http.referer.XOriginPolicy", 2);
// 1 разрешает передачу Referer между поддоменами одного основного домена, но запрещает между разными сайтами.

// Обрезаем Referer до origin
//user_pref("network.http.referer.XOriginTrimmingPolicy", 2);
