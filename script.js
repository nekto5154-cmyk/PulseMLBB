// Категории иконок предметов для сборки
        const itemIcons = {
            boots: '<path d="M7 5V14L17 17V20H6V5H7Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>',
            sword: '<path d="M19 5L10 14M14 5H19V10M7 17L10 14M6 15L9 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
            axe: '<path d="M6 19L17 8M14 5C17 5 19.5 7.5 19.5 10.5L15 10.5L14 5Z" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
            scythe: '<path d="M18 5C12 5 7 9 6 14M16 5L8 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',
            staff: '<path d="M6 19L18 7M16 5L19 8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="17" cy="7" r="2.2" fill="currentColor"/>',
            shield: '<path d="M12 4L19 7V12C19 16.5 16 19.5 12 21C8 19.5 5 16.5 5 12V7L12 4Z" stroke="currentColor" stroke-width="2" fill="none"/>',
            armor: '<path d="M8 5L12 7L16 5L20 8L18 12L16 11V19H8V11L6 12L4 8L8 5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none"/>',
            crown: '<path d="M4 17L6 8L12 13L18 8L20 17H4ZM5 19H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
            wing: '<path d="M4 14C8 9 14 7 20 7C17 11 16 14 17 17C12 16 8 15 4 14Z" stroke="currentColor" stroke-width="2" fill="none"/>',
            gem: '<path d="M8 5H16L20 10L12 19L4 10L8 5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="none"/>'
        };

        // Каждый предмет в сборке теперь объект { name, icon }
        const heroesData = [
            {
                name: "Masha", role: "EXP", tier: "S+", wr: 61.49, pick: 0.92, ban: 74.80, status: "nerf-pending", icon: "claw",
                note: "Жёстко душит линию и сносит объекты, стабильно улетает в бан.",
                build: [
                    { name: "Сапоги спешки", icon: "boots" },
                    { name: "Коса коррозии", icon: "scythe" },
                    { name: "Золотой посох", icon: "staff" },
                    { name: "Меч охотника на демонов", icon: "sword" },
                    { name: "Морская алебарда", icon: "axe" },
                    { name: "Бессмертие", icon: "armor" }
                ],
                countersTo: ["Layla", "Obsidia", "Xavier"],
                counteredBy: ["Khufra", "Paquito", "Badang"]
            },
            {
                name: "Marcel", role: "Роум", tier: "S+", wr: 57.63, pick: 1.25, ban: 74.43, status: "meta", icon: "shield",
                note: "Один из самых сильных роумеров за счёт темпа и контроля карты.",
                build: [
                    { name: "Сапоги-скороходы", icon: "boots" },
                    { name: "Господство льда", icon: "shield" },
                    { name: "Щит Афины", icon: "shield" },
                    { name: "Древняя кираса", icon: "armor" },
                    { name: "Бессмертие", icon: "armor" },
                    { name: "Оракул", icon: "gem" }
                ],
                countersTo: ["Fanny", "Nolan", "Joy"],
                counteredBy: ["Lunox", "Valir", "Carmilla"]
            },
            {
                name: "Rafaela", role: "Роум", tier: "S", wr: 55.67, pick: 1.69, ban: 28.50, status: "nerfed", icon: "wing",
                note: "После нерфов стала аккуратнее, но в хороших сетапах всё ещё мощная.",
                build: [
                    { name: "Сапоги демона", icon: "boots" },
                    { name: "Зачарованный талисман", icon: "gem" },
                    { name: "Фляга оазиса", icon: "gem" },
                    { name: "Господство льда", icon: "shield" },
                    { name: "Щит Афины", icon: "shield" },
                    { name: "Бессмертие", icon: "armor" }
                ],
                countersTo: ["Khufra", "Carmilla", "Badang"],
                counteredBy: ["Nolan", "Julian", "Masha"]
            },
            {
                name: "Lunox", role: "Мид", tier: "S+", wr: 54.82, pick: 1.54, ban: 31.20, status: "buffed", icon: "flame",
                note: "Гибкий мидер с сильным прокастом и сейвом, уверенно держится в топе.",
                build: [
                    { name: "Сапоги демона", icon: "boots" },
                    { name: "Часы судьбы", icon: "gem" },
                    { name: "Жезл молний", icon: "staff" },
                    { name: "Священный кристалл", icon: "gem" },
                    { name: "Божественный меч", icon: "sword" },
                    { name: "Крылья королевы", icon: "wing" }
                ],
                countersTo: ["Yu Zhong", "Carmilla", "Khufra"],
                counteredBy: ["Fanny", "Nolan", "Paquito"]
            },
            {
                name: "Joy", role: "Лес", tier: "S+", wr: 54.45, pick: 1.38, ban: 62.10, status: "meta", icon: "bolt",
                note: "Высокая мобильность и врыв по тонким целям, частый бан.",
                build: [
                    { name: "Магические сапоги", icon: "boots" },
                    { name: "Гениальный жезл", icon: "staff" },
                    { name: "Концентрированная энергия", icon: "gem" },
                    { name: "Священный кристалл", icon: "gem" },
                    { name: "Божественный меч", icon: "sword" },
                    { name: "Зимняя корона", icon: "crown" }
                ],
                countersTo: ["Clint", "Xavier", "Eudora"],
                counteredBy: ["Khufra", "Marcel", "Minsitthar"]
            },
            {
                name: "Bruno", role: "Голд", tier: "S", wr: 53.87, pick: 1.42, ban: 14.60, status: "meta", icon: "ball",
                note: "Надёжный стрелок с сильным ранним и средним уроном без лишней ватности.",
                build: [
                    { name: "Сапоги спешки", icon: "boots" },
                    { name: "Ярость берсерка", icon: "axe" },
                    { name: "Бесконечная битва", icon: "sword" },
                    { name: "Говорящий с ветром", icon: "wing" },
                    { name: "Злобный рык", icon: "axe" },
                    { name: "Розовый метеор", icon: "sword" }
                ],
                countersTo: ["Clint", "Obsidia", "Badang"],
                counteredBy: ["Nolan", "Joy", "Masha"]
            },
            {
                name: "Nolan", role: "Лес", tier: "S", wr: 53.48, pick: 1.66, ban: 48.20, status: "meta", icon: "blade",
                note: "Быстрый зачистчик леса с резким бурстом и мобильностью.",
                build: [
                    { name: "Крепкие сапоги", icon: "boots" },
                    { name: "Удар охотника", icon: "axe" },
                    { name: "Клинок семи морей", icon: "sword" },
                    { name: "Злобный рык", icon: "axe" },
                    { name: "Клинок отчаяния", icon: "sword" },
                    { name: "Розовый метеор", icon: "sword" }
                ],
                countersTo: ["Obsidia", "Clint", "Xavier"],
                counteredBy: ["Khufra", "Marcel", "Paquito"]
            },
            {
                name: "Carmilla", role: "Роум", tier: "S", wr: 53.22, pick: 1.86, ban: 40.17, status: "meta", icon: "fang",
                note: "Отличный инициатор под массовый контроль и тимфайты.",
                build: [
                    { name: "Сапоги воина", icon: "boots" },
                    { name: "Господство льда", icon: "shield" },
                    { name: "Оракул", icon: "gem" },
                    { name: "Сияющая броня", icon: "armor" },
                    { name: "Древняя кираса", icon: "armor" },
                    { name: "Бессмертие", icon: "armor" }
                ],
                countersTo: ["Bruno", "Badang", "Lukas"],
                counteredBy: ["Lunox", "Rafaela", "Obsidia"]
            },
            {
                name: "Obsidia", role: "Голд", tier: "S+", wr: 52.97, pick: 3.62, ban: 38.35, status: "meta", icon: "bow",
                note: "Главный метовый стрелок по популярности и давлению в линии.",
                build: [
                    { name: "Сапоги спешки", icon: "boots" },
                    { name: "Коса коррозии", icon: "scythe" },
                    { name: "Меч охотника на демонов", icon: "sword" },
                    { name: "Золотой посох", icon: "staff" },
                    { name: "Злобный рык", icon: "axe" },
                    { name: "Розовый метеор", icon: "sword" }
                ],
                countersTo: ["Carmilla", "Yu Zhong", "Khufra"],
                counteredBy: ["Nolan", "Fanny", "Masha"]
            },
            {
                name: "Julian", role: "Лес", tier: "S", wr: 52.74, pick: 1.78, ban: 46.50, status: "meta", icon: "sword",
                note: "Универсальный лесник с быстрым фармом и вариативным прокастом.",
                build: [
                    { name: "Магические сапоги", icon: "boots" },
                    { name: "Коса бедствий", icon: "scythe" },
                    { name: "Гениальный жезл", icon: "staff" },
                    { name: "Концентрированная энергия", icon: "gem" },
                    { name: "Священный кристалл", icon: "gem" },
                    { name: "Зимняя корона", icon: "crown" }
                ],
                countersTo: ["Eudora", "Clint", "Rafaela"],
                counteredBy: ["Khufra", "Paquito", "Lukas"]
            },
            {
                name: "Yu Zhong", role: "EXP", tier: "S", wr: 52.48, pick: 1.95, ban: 34.80, status: "meta", icon: "beast",
                note: "Классика EXP-линии: влетает в бэклайн и держит драку за счёт отхила.",
                build: [
                    { name: "Сапоги воина", icon: "boots" },
                    { name: "Боевой топор", icon: "axe" },
                    { name: "Удар охотника", icon: "axe" },
                    { name: "Оракул", icon: "gem" },
                    { name: "Древняя кираса", icon: "armor" },
                    { name: "Бессмертие", icon: "armor" }
                ],
                countersTo: ["Xavier", "Eudora", "Bruno"],
                counteredBy: ["Masha", "Lunox", "Obsidia"]
            },
            {
                name: "Lukas", role: "Лес", tier: "S", wr: 52.30, pick: 1.40, ban: 67.07, status: "buffed", icon: "axe",
                note: "Сильный темповый боец с высоким банрейтом на высоких рангах.",
                build: [
                    { name: "Крепкие сапоги", icon: "boots" },
                    { name: "Боевой топор", icon: "axe" },
                    { name: "Бесконечная битва", icon: "sword" },
                    { name: "Оракул", icon: "gem" },
                    { name: "Крылья королевы", icon: "wing" },
                    { name: "Бессмертие", icon: "armor" }
                ],
                countersTo: ["Badang", "Julian", "Paquito"],
                counteredBy: ["Carmilla", "Obsidia", "Lunox"]
            },
            {
                name: "Xavier", role: "Мид", tier: "A", wr: 51.96, pick: 1.61, ban: 9.40, status: "buffed", icon: "moon",
                note: "Усилен по урону, хорошо контролит и закрывает файты с дистанции.",
                build: [
                    { name: "Магические сапоги", icon: "boots" },
                    { name: "Зачарованный талисман", icon: "gem" },
                    { name: "Жезл молний", icon: "staff" },
                    { name: "Палочка снежной королевы", icon: "staff" },
                    { name: "Божественный меч", icon: "sword" },
                    { name: "Священный кристалл", icon: "gem" }
                ],
                countersTo: ["Badang", "Carmilla", "Rafaela"],
                counteredBy: ["Joy", "Fanny", "Yu Zhong"]
            },
            {
                name: "Paquito", role: "EXP", tier: "A", wr: 51.74, pick: 1.52, ban: 18.40, status: "buffed", icon: "claw",
                note: "Агрессивный боец с частыми комбо и плотным разменом на линии.",
                build: [
                    { name: "Крепкие сапоги", icon: "boots" },
                    { name: "Удар охотника", icon: "axe" },
                    { name: "Клинок семи морей", icon: "sword" },
                    { name: "Боевой топор", icon: "axe" },
                    { name: "Злобный рык", icon: "axe" },
                    { name: "Бессмертие", icon: "armor" }
                ],
                countersTo: ["Masha", "Nolan", "Julian"],
                counteredBy: ["Khufra", "Lukas", "Marcel"]
            },
            {
                name: "Kalea", role: "Роум", tier: "A", wr: 51.53, pick: 1.12, ban: 12.40, status: "buffed", icon: "wave",
                note: "После усилений регена и урона стала реальным рабочим вариантом на роум.",
                build: [
                    { name: "Крепкие сапоги", icon: "boots" },
                    { name: "Господство льда", icon: "shield" },
                    { name: "Оракул", icon: "gem" },
                    { name: "Щит Афины", icon: "shield" },
                    { name: "Древняя кираса", icon: "armor" },
                    { name: "Бессмертие", icon: "armor" }
                ],
                countersTo: ["Badang", "Clint", "Eudora"],
                counteredBy: ["Lunox", "Obsidia", "Masha"]
            },
            {
                name: "Khufra", role: "Роум", tier: "A", wr: 51.36, pick: 1.48, ban: 26.70, status: "meta", icon: "shield",
                note: "Жёстко контрит прыгунов и мобильных героев, хорош для инициирования.",
                build: [
                    { name: "Крепкие сапоги", icon: "boots" },
                    { name: "Господство льда", icon: "shield" },
                    { name: "Древняя кираса", icon: "armor" },
                    { name: "Щит Афины", icon: "shield" },
                    { name: "Шипованная броня", icon: "armor" },
                    { name: "Бессмертие", icon: "armor" }
                ],
                countersTo: ["Fanny", "Joy", "Nolan", "Paquito"],
                counteredBy: ["Lunox", "Obsidia", "Rafaela"]
            },
            {
                name: "Fanny", role: "Лес", tier: "S+", wr: 51.18, pick: 1.19, ban: 78.90, status: "meta", icon: "blade",
                note: "В руках скилловых игроков ломает игру с первых минут, постоянно в бане.",
                build: [
                    { name: "Крепкие сапоги", icon: "boots" },
                    { name: "Клинок семи морей", icon: "sword" },
                    { name: "Удар охотника", icon: "axe" },
                    { name: "Злобный рык", icon: "axe" },
                    { name: "Древняя кираса", icon: "armor" },
                    { name: "Розовый метеор", icon: "sword" }
                ],
                countersTo: ["Obsidia", "Xavier", "Bruno"],
                counteredBy: ["Khufra", "Marcel", "Eudora"]
            },
            {
                name: "Clint", role: "Голд", tier: "A", wr: 50.84, pick: 2.05, ban: 6.10, status: "meta", icon: "bow",
                note: "Стабильный стрелок через скиллы и автоатаки, уверенно стоит линию.",
                build: [
                    { name: "Крепкие сапоги", icon: "boots" },
                    { name: "Бесконечная битва", icon: "sword" },
                    { name: "Удар охотника", icon: "axe" },
                    { name: "Злобный рык", icon: "axe" },
                    { name: "Клинок отчаяния", icon: "sword" },
                    { name: "Розовый метеор", icon: "sword" }
                ],
                countersTo: ["Obsidia", "Badang", "Eudora"],
                counteredBy: ["Bruno", "Joy", "Nolan"]
            },
            {
                name: "Badang", role: "EXP", tier: "B", wr: 50.42, pick: 1.34, ban: 11.20, status: "meta", icon: "axe",
                note: "Опасен за счёт контроля и закрытия в стену в узких проходах.",
                build: [
                    { name: "Сапоги воина", icon: "boots" },
                    { name: "Меч охотника на демонов", icon: "sword" },
                    { name: "Золотой посох", icon: "staff" },
                    { name: "Коса коррозии", icon: "scythe" },
                    { name: "Злобный рык", icon: "axe" },
                    { name: "Бессмертие", icon: "armor" }
                ],
                countersTo: ["Masha", "Eudora", "Bruno"],
                counteredBy: ["Lukas", "Khufra", "Xavier"]
            },
            {
                name: "Eudora", role: "Мид", tier: "B", wr: 50.28, pick: 1.15, ban: 8.20, status: "nerfed", icon: "bolt",
                note: "Быстрый прокаст в одну цель, но после нерфа ультимейта стала менее стабильной.",
                build: [
                    { name: "Магические сапоги", icon: "boots" },
                    { name: "Гениальный жезл", icon: "staff" },
                    { name: "Жезл молний", icon: "staff" },
                    { name: "Священный кристалл", icon: "gem" },
                    { name: "Божественный меч", icon: "sword" },
                    { name: "Зимняя корона", icon: "crown" }
                ],
                countersTo: ["Fanny", "Nolan", "Bruno"],
                counteredBy: ["Yu Zhong", "Julian", "Clint"]
            }
        ];