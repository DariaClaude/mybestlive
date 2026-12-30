// ═══════════════════════════════════════════════════════════════════════
// РМ Групп — War Room: данные по неделям
// Источник: Google Sheets Авито + VK/Юла (download_file_content + openpyxl)
// Новая неделя = новый объект в конце массива weeks.
// Статусы проектов, KPI-тренды и «Системные тренды» считает код —
// руками их писать не нужно.
// ═══════════════════════════════════════════════════════════════════════
const WAR_ROOM_DATA = {
  "weeks": [
    {
      "label": "11–17 мая",
      "avito": {
        "leads": 2260,
        "plan": 2014,
        "planNote": null,
        "cpl": 81,
        "budget": 184023
      },
      "vk": 23,
      "yula": 11,
      "extraKpi": {
        "label": "Урбан Дикси конверсия",
        "value": "8,2%",
        "sub": "адаптировано: 10",
        "notes": []
      },
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 68,
          "fact": 259,
          "cpl": 50,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 145,
          "fact": 349,
          "cpl": 48,
          "hidden": false
        },
        {
          "name": "ПЯТЕРОЧКА КЗН",
          "plan": 22,
          "fact": 64,
          "cpl": 70,
          "hidden": false
        },
        {
          "name": "ТАБЫШ КЗН",
          "plan": 13,
          "fact": 67,
          "cpl": 68,
          "hidden": false
        },
        {
          "name": "МАГНИТ КЗН",
          "plan": 40,
          "fact": 4,
          "cpl": 173,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 190,
          "fact": 180,
          "cpl": 99,
          "hidden": false
        },
        {
          "name": "ЛЕНТА СПБ",
          "plan": 404,
          "fact": 156,
          "cpl": 161,
          "hidden": false
        },
        {
          "name": "Ростикс МСК",
          "plan": 126,
          "fact": 55,
          "cpl": 93,
          "hidden": false
        },
        {
          "name": "ВВ МСК",
          "plan": 200,
          "fact": 187,
          "cpl": 46,
          "hidden": false
        },
        {
          "name": "ЛЕНТА МСК",
          "plan": 175,
          "fact": 226,
          "cpl": 60,
          "hidden": false
        },
        {
          "name": "Ростикс члб",
          "plan": 151,
          "fact": 150,
          "cpl": 133,
          "hidden": false
        },
        {
          "name": "ТАБЫШ ЧЛБ",
          "plan": 17,
          "fact": 97,
          "cpl": 30,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 585,
          "fact": 279,
          "cpl": 79,
          "hidden": false
        },
        {
          "name": "ОБИ МСК",
          "plan": 35,
          "fact": 57,
          "cpl": 132,
          "hidden": false
        },
        {
          "name": "Лукойл",
          "plan": 68,
          "fact": 126,
          "cpl": 199,
          "hidden": false
        },
        {
          "name": "Командор",
          "plan": 10,
          "fact": 4,
          "cpl": 607,
          "hidden": false
        }
      ],
      "urban": null,
      "chlbkzn": null,
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 080 → 1 081 +1"
            },
            {
              "label": "Охват",
              "value": "1 000"
            },
            {
              "label": "Показы",
              "value": "1 600"
            },
            {
              "label": "Вовлечённость",
              "value": "6"
            },
            {
              "label": "Лиды ВК",
              "value": "19"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "274 → 269 −5"
            },
            {
              "label": "Охват",
              "value": "85"
            },
            {
              "label": "Статус",
              "value": "⚠ отток"
            },
            {
              "label": "Лиды Юла",
              "value": "8"
            }
          ]
        },
        {
          "name": "🛒 Закуп TG",
          "platform": "Юла/площадки",
          "stats": [
            {
              "label": "Юла лидов",
              "value": "8"
            },
            {
              "label": "ВК+Юла итого",
              "value": "27"
            },
            {
              "label": "Статус",
              "value": "активен"
            }
          ]
        }
      ],
      "tg": null,
      "alerts": [
        {
          "type": "critical",
          "title": "🛑 МАГНИТ КЗН — 5% плана",
          "text": "Срочно разобрать причины. CPL 173 ₽, только 4 лида из 83 плановых."
        },
        {
          "type": "critical",
          "title": "🛑 ЛЕНТА СПБ — 39% плана",
          "text": "CPL 161 ₽ — дорого. Докрыть срочно. 156/404 лидов."
        },
        {
          "type": "warning",
          "title": "⚠ TG: отток −5 подписчиков",
          "text": "Контентная активация. Проверить расписание публикаций."
        },
        {
          "type": "warning",
          "title": "⚠ ЛЕНТА ЧЛБ — 48% плана",
          "text": "Отстаёт. Хотя CPL хороший (79 ₽) — увеличить объём."
        },
        {
          "type": "success",
          "title": "✔ 8 проектов выполнили план",
          "text": "CPL улучшился до 81 ₽. Лучшие: ТАБЫШ ЧЛБ (30 ₽), ЛЕНТА КРД (48 ₽)."
        }
      ]
    },
    {
      "label": "18–24 мая",
      "avito": {
        "leads": 3869,
        "plan": 2249,
        "planNote": null,
        "cpl": 101,
        "budget": 390740
      },
      "vk": 20,
      "yula": 9,
      "extraKpi": {
        "label": "Урбан Дикси конверсия",
        "value": "12,24%",
        "sub": "адаптировано: 24",
        "notes": [
          "↑ +4 п.п."
        ]
      },
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 68,
          "fact": 537,
          "cpl": 65,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 145,
          "fact": 705,
          "cpl": 76,
          "hidden": false
        },
        {
          "name": "ПЯТЕРОЧКА КЗН",
          "plan": 22,
          "fact": 63,
          "cpl": 131,
          "hidden": false
        },
        {
          "name": "ТАБЫШ КЗН",
          "plan": 13,
          "fact": 125,
          "cpl": 69,
          "hidden": false
        },
        {
          "name": "МАГНИТ КЗН",
          "plan": 40,
          "fact": 50,
          "cpl": 121,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 190,
          "fact": 319,
          "cpl": 105,
          "hidden": false
        },
        {
          "name": "ЛЕНТА СПБ",
          "plan": 404,
          "fact": 257,
          "cpl": 178,
          "hidden": false
        },
        {
          "name": "Ростикс МСК",
          "plan": 126,
          "fact": 54,
          "cpl": 96,
          "hidden": false
        },
        {
          "name": "ВВ МСК",
          "plan": 200,
          "fact": 180,
          "cpl": 84,
          "hidden": false
        },
        {
          "name": "ЛЕНТА МСК",
          "plan": 175,
          "fact": 394,
          "cpl": 94,
          "hidden": false
        },
        {
          "name": "Ростикс члб",
          "plan": 151,
          "fact": 140,
          "cpl": 137,
          "hidden": false
        },
        {
          "name": "ТАБЫШ ЧЛБ",
          "plan": 17,
          "fact": 197,
          "cpl": 58,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 585,
          "fact": 646,
          "cpl": 87,
          "hidden": false
        },
        {
          "name": "ОБИ МСК",
          "plan": 35,
          "fact": 30,
          "cpl": 121,
          "hidden": false
        },
        {
          "name": "Лукойл",
          "plan": 68,
          "fact": 160,
          "cpl": 66,
          "hidden": false
        },
        {
          "name": "Командор",
          "plan": 10,
          "fact": 12,
          "cpl": 187,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 196,
        "cpl": 169,
        "spend": 33119,
        "adapted": 24,
        "conversion": 12.24
      },
      "chlbkzn": null,
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 081 → 1 081 +0"
            },
            {
              "label": "Охват",
              "value": "1 200 ↑ +200 (+20%)"
            },
            {
              "label": "Показы",
              "value": "2 300 ↑ +700 (+44%)"
            },
            {
              "label": "Вовлечённость",
              "value": "10 ↑ +4 (+67%)"
            },
            {
              "label": "Лиды ВК",
              "value": "23 ↑ +4 (+21%)"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "268 → 276 +8"
            },
            {
              "label": "Охват",
              "value": "85 = как пред."
            },
            {
              "label": "Статус",
              "value": "✓ рост"
            },
            {
              "label": "Лиды Юла",
              "value": "18 ↑ +10 (+125%)"
            }
          ]
        },
        {
          "name": "🛒 Закуп TG",
          "platform": "площадки",
          "stats": [
            {
              "label": "Юла лидов",
              "value": "18"
            },
            {
              "label": "ВК+Юла итого",
              "value": "41"
            },
            {
              "label": "Статус",
              "value": "активен ↑"
            }
          ]
        }
      ],
      "tg": null,
      "alerts": [
        {
          "type": "critical",
          "title": "🛑 Ростикс МСК — 43% плана",
          "text": "CPL 96 ₽. Увеличить объём трафика. 54/126 лидов."
        },
        {
          "type": "warning",
          "title": "⚠ CPL вырос 81 → 101 ₽ (+24%)",
          "text": "Проверить качество трафика. Возможно, выросли ставки конкурентов."
        },
        {
          "type": "warning",
          "title": "⚠ ЛЕНТА СПБ — 64% плана",
          "text": "CPL 178 ₽ — дорого. Усилить трафик. 257/404 лидов."
        },
        {
          "type": "success",
          "title": "✔ 11 проектов выполнили план",
          "text": "Рекорд МАГНИТ КРД x7 перевыполнения! Лукойл CPL 66 ₽ (снижение в 3 раза)."
        },
        {
          "type": "success",
          "title": "✔ TG вырос +8 подписчиков",
          "text": "Положительная динамика. Охват стабилен — 85."
        }
      ]
    },
    {
      "label": "25–31 мая",
      "avito": {
        "leads": 3526,
        "plan": 2214,
        "planNote": null,
        "cpl": 103,
        "budget": 361845
      },
      "vk": 4,
      "yula": 11,
      "extraKpi": {
        "label": "Урбан Дикси конверсия",
        "value": "10,67%",
        "sub": "адаптировано: 40",
        "notes": [
          "↑ рекорд 40 адапт."
        ]
      },
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 68,
          "fact": 465,
          "cpl": 68,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 145,
          "fact": 633,
          "cpl": 74,
          "hidden": false
        },
        {
          "name": "ПЯТЕРОЧКА КЗН",
          "plan": 22,
          "fact": 76,
          "cpl": 133,
          "hidden": false
        },
        {
          "name": "ТАБЫШ КЗН",
          "plan": 13,
          "fact": 138,
          "cpl": 72,
          "hidden": false
        },
        {
          "name": "МАГНИТ КЗН",
          "plan": 40,
          "fact": 63,
          "cpl": 120,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 190,
          "fact": 333,
          "cpl": 107,
          "hidden": false
        },
        {
          "name": "ЛЕНТА СПБ",
          "plan": 404,
          "fact": 204,
          "cpl": 165,
          "hidden": false
        },
        {
          "name": "Ростикс МСК",
          "plan": 126,
          "fact": 73,
          "cpl": 98,
          "hidden": false
        },
        {
          "name": "ВВ МСК",
          "plan": 200,
          "fact": 236,
          "cpl": 85,
          "hidden": false
        },
        {
          "name": "ЛЕНТА МСК",
          "plan": 175,
          "fact": 413,
          "cpl": 108,
          "hidden": false
        },
        {
          "name": "Ростикс члб",
          "plan": 151,
          "fact": 154,
          "cpl": 130,
          "hidden": false
        },
        {
          "name": "ТАБЫШ ЧЛБ",
          "plan": 17,
          "fact": 136,
          "cpl": 62,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 585,
          "fact": 424,
          "cpl": 80,
          "hidden": false
        },
        {
          "name": "Лукойл",
          "plan": 68,
          "fact": 165,
          "cpl": 70,
          "hidden": false
        },
        {
          "name": "Командор",
          "plan": 10,
          "fact": 13,
          "cpl": 185,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 375,
        "cpl": 135,
        "spend": 55893,
        "adapted": 40,
        "conversion": 10.67
      },
      "chlbkzn": null,
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 081 → 1 080 −1"
            },
            {
              "label": "Охват",
              "value": "4 900 ↑↑"
            },
            {
              "label": "Показы",
              "value": "7 600 ↑ +5300 (+230%)"
            },
            {
              "label": "Вовлечённость",
              "value": "25 ↑ +15 (+150%)"
            },
            {
              "label": "Лиды ВК",
              "value": "9 ↓"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "275 → 277 +2"
            },
            {
              "label": "Охват",
              "value": "87 ↑ +2 (+2%)"
            },
            {
              "label": "Статус",
              "value": "✓ рост"
            },
            {
              "label": "Лиды Юла",
              "value": "16 ↓ −2 (−11%)"
            }
          ]
        },
        {
          "name": "💬 Закуп TG-каналов",
          "platform": "3 канала",
          "stats": [
            {
              "label": "personalhoreca_chat",
              "value": "9 лидов"
            },
            {
              "label": "obshepitrabota",
              "value": "13 лидов"
            },
            {
              "label": "rabota_moskval",
              "value": "5 лидов"
            },
            {
              "label": "Итого закуп",
              "value": "27 лидов"
            }
          ]
        }
      ],
      "tg": {
        "value": "27",
        "sub": "каналы: 3",
        "details": [
          "personalhoreca_chat — 9 лидов",
          "obshepitrabota — 13 лидов",
          "rabota_moskval — 5 лидов"
        ]
      },
      "alerts": [
        {
          "type": "critical",
          "title": "🛑 ЛЕНТА СПБ — 50% плана, СИСТЕМНАЯ (3 периода)",
          "text": "CPL 165 ₽. Пересмотреть стратегию. 204/404 лидов. Проблема не разовая."
        },
        {
          "type": "critical",
          "title": "🛑 Ростикс МСК — 58% плана, СИСТЕМНАЯ (3 периода)",
          "text": "CPL 98 ₽. Добавить бюджет, объём низкий. 73/126 лидов."
        },
        {
          "type": "warning",
          "title": "⚠ ВК+Юла 26 лидов (−37%)",
          "text": "Проверить аккаунты. Возобновить таргет. ВК упал с 23 до 9 лидов."
        },
        {
          "type": "success",
          "title": "✔ 12 проектов выполнили план",
          "text": "ТАБЫШ КЗН x10 перевыполнения! Личный рекорд проекта."
        },
        {
          "type": "success",
          "title": "✔ ВК охват x4 (Казань-закуп)",
          "text": "4 900 показов благодаря закупу в Казани. Урбан Дикси CPL снизился 169 → 135 ₽."
        }
      ]
    },
    {
      "label": "1–7 июня",
      "avito": {
        "leads": 1582,
        "plan": 268,
        "planNote": "часть плана",
        "cpl": 102,
        "budget": 161999
      },
      "vk": 11,
      "yula": 8,
      "extraKpi": {
        "label": "Урбан Дикси — конверсия",
        "value": "10,1%",
        "sub": "адаптировано: 21 из 207",
        "notes": [
          "↓ CPL 135 → 122 ₽"
        ]
      },
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 50,
          "fact": 350,
          "cpl": 65,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 50,
          "fact": 130,
          "cpl": 70,
          "hidden": false
        },
        {
          "name": "ПЯТЕРОЧКА КЗН",
          "plan": null,
          "fact": 20,
          "cpl": 127,
          "hidden": false
        },
        {
          "name": "ТАБЫШ КЗН",
          "plan": 2,
          "fact": 34,
          "cpl": 70,
          "hidden": false
        },
        {
          "name": "МАГНИТ КЗН",
          "plan": 3,
          "fact": 15,
          "cpl": 125,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 55,
          "fact": 275,
          "cpl": 103,
          "hidden": false
        },
        {
          "name": "ЛЕНТА СПБ",
          "plan": null,
          "fact": 96,
          "cpl": 173,
          "hidden": false
        },
        {
          "name": "Ростикс МСК",
          "plan": 60,
          "fact": 27,
          "cpl": 105,
          "hidden": false
        },
        {
          "name": "ВВ МСК",
          "plan": null,
          "fact": 56,
          "cpl": 80,
          "hidden": false
        },
        {
          "name": "ЛЕНТА МСК",
          "plan": null,
          "fact": 220,
          "cpl": 101,
          "hidden": false
        },
        {
          "name": "Ростикс члб",
          "plan": null,
          "fact": 10,
          "cpl": 132,
          "hidden": false
        },
        {
          "name": "ТАБЫШ ЧЛБ",
          "plan": 3,
          "fact": 36,
          "cpl": 63,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 10,
          "fact": 247,
          "cpl": 87,
          "hidden": false
        },
        {
          "name": "Лукойл",
          "plan": 35,
          "fact": 65,
          "cpl": 72,
          "hidden": false
        },
        {
          "name": "Командор",
          "plan": 3,
          "fact": 1,
          "cpl": 170,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 207,
        "cpl": 122,
        "spend": 25519,
        "adapted": 21,
        "conversion": 10.1
      },
      "chlbkzn": null,
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 080 → 1 080 0"
            },
            {
              "label": "Охват",
              "value": "570 ↓↓"
            },
            {
              "label": "Показы",
              "value": "1 000 ↓ −6600 (−87%)"
            },
            {
              "label": "Вовлечённость",
              "value": "8 ↓ −17 (−68%)"
            },
            {
              "label": "Лиды ВК",
              "value": "10 ↑ (+1 vs прошл.)"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "273 → 281 +8 ⭐"
            },
            {
              "label": "Охват",
              "value": "91 ↑ +4 (+5%)"
            },
            {
              "label": "Статус",
              "value": "✓ лучший прирост за 4 нед."
            },
            {
              "label": "Лиды Юла",
              "value": "8 ↓ −8 (−50%)"
            }
          ]
        },
        {
          "name": "💬 Закуп TG-каналов",
          "platform": "пакеты",
          "stats": [
            {
              "label": "HoReCa TG-пакет",
              "value": "8 каналов — ждём"
            },
            {
              "label": "TG пакет 3 100 ₽",
              "value": "5 лидов"
            },
            {
              "label": "TG пакет 2 170 ₽",
              "value": "5 лидов"
            },
            {
              "label": "Итого закуп",
              "value": "~10 лидов"
            }
          ]
        }
      ],
      "tg": {
        "value": "~10",
        "sub": "отслеживаемые",
        "details": [
          "HoReCa TG-пакет (8 каналов) — ждём результаты",
          "TG пакет 3 100 ₽ — 5 лидов",
          "TG пакет 2 170 ₽ — 5 лидов",
          "rusvacant — 06.06 (2 237 ₽, 1 310 просм.)"
        ]
      },
      "alerts": [
        {
          "type": "critical",
          "title": "🛑 ЛЕНТА СПБ — CPL 173 ₽ (красная зона)",
          "text": "Объём упал: 204 → 96 лидов (−53%). CPL выше нормы. Системная проблема 4 периода подряд."
        },
        {
          "type": "critical",
          "title": "🛑 Ростикс ЧЛБ — 10 лидов (резкое падение)",
          "text": "Было 154, стало 10. Снижение в 15x. Требует немедленной диагностики."
        },
        {
          "type": "warning",
          "title": "⚠ Ростикс МСК — 27 лидов (объём низкий)",
          "text": "CPL 105 ₽ — норма. Проблема не в цене, а в объёме трафика. Был 73, стал 27."
        },
        {
          "type": "warning",
          "title": "⚠ ВК охват упал 4 900 → 570 (в 8x)",
          "text": "Нет платных VK-размещений в Казани. Возобновить для восстановления охватов."
        },
        {
          "type": "success",
          "title": "✔ Telegram +8 подписчиков — лучшая неделя",
          "text": "Лучший прирост за 4 недели (273→281). Охват 91 — слабый рост."
        },
        {
          "type": "success",
          "title": "✔ Урбан Дикси CPL 122 ₽ — улучшение",
          "text": "CPL снизился: 135 (май) → 122 (июнь). Динамика положительная."
        }
      ]
    },
    {
      "label": "8–14 июня",
      "avito": {
        "leads": 2104,
        "plan": 991,
        "planNote": null,
        "cpl": 82,
        "budget": 173458
      },
      "vk": 8,
      "yula": 1,
      "extraKpi": {
        "label": "Урбан Дикси",
        "value": "153 ₽",
        "sub": "CPL 8–14 июня, 197 лидов",
        "notes": [
          "↑ CPL 122 → 153 ₽ (+25%)"
        ]
      },
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 50,
          "fact": 103,
          "cpl": 63,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 50,
          "fact": 86,
          "cpl": 73,
          "hidden": false
        },
        {
          "name": "ТАБЫШ КЗН",
          "plan": 2,
          "fact": 2,
          "cpl": 82,
          "hidden": false
        },
        {
          "name": "МАГНИТ КЗН",
          "plan": 3,
          "fact": 3,
          "cpl": 138,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 55,
          "fact": 70,
          "cpl": 110,
          "hidden": false
        },
        {
          "name": "Ростикс МСК",
          "plan": 60,
          "fact": 151,
          "cpl": 136,
          "hidden": false
        },
        {
          "name": "ТАБЫШ ЧЛБ",
          "plan": 3,
          "fact": 5,
          "cpl": 78,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 10,
          "fact": 120,
          "cpl": 88,
          "hidden": false
        },
        {
          "name": "Лукойл",
          "plan": 35,
          "fact": 74,
          "cpl": 88,
          "hidden": false
        },
        {
          "name": "Командор",
          "plan": 3,
          "fact": 3,
          "cpl": 175,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 150,
          "fact": 339,
          "cpl": 170,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 570,
          "fact": 1148,
          "cpl": 73,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 197,
        "cpl": 153,
        "spend": 30296,
        "adapted": 38,
        "conversion": 19.29
      },
      "chlbkzn": null,
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 080 → 1 090 +10 ⭐"
            },
            {
              "label": "Охват",
              "value": "1 200 ↑"
            },
            {
              "label": "Показы",
              "value": "3 800 ↑ +2800 (+280%)"
            },
            {
              "label": "Лиды ВК",
              "value": "17 ↑ +70%"
            },
            {
              "label": "CPL ВК",
              "value": "242 ₽"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "281 → 293 +12 ⭐"
            },
            {
              "label": "Охват",
              "value": "104 ↑ +13 (+14%)"
            },
            {
              "label": "Статус",
              "value": "✓ стабильный рост"
            },
            {
              "label": "Лиды Юла",
              "value": "11 ↑ +38%"
            }
          ]
        },
        {
          "name": "💬 Закуп TG-каналов",
          "platform": "пакеты",
          "stats": [
            {
              "label": "HoReCa TG-пакет",
              "value": "8 каналов — итог"
            },
            {
              "label": "rabota_moskval",
              "value": "8 лидов"
            },
            {
              "label": "obshepitrabota",
              "value": "10 лидов"
            },
            {
              "label": "Итого закуп",
              "value": "~18 лидов"
            }
          ]
        }
      ],
      "tg": {
        "value": "~18",
        "sub": "HoReCa + rabota",
        "details": [
          "HoReCa TG-пакет (8 каналов) — итог получен",
          "rabota_moskval — 8 лидов",
          "obshepitrabota — 10 лидов"
        ]
      }
    },
    {
      "label": "15–21 июня",
      "avito": {
        "leads": 3105,
        "plan": 986,
        "planNote": null,
        "cpl": 88,
        "budget": 274218
      },
      "vk": 9,
      "yula": 2,
      "extraKpi": {
        "label": "Урбан Дикси",
        "value": "78 ₽",
        "sub": "169 лидов • 13 183 ₽",
        "notes": [
          "↓ CPL 153 → 78 ₽ (−49%) ⭐"
        ]
      },
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 50,
          "fact": 475,
          "cpl": 68,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 50,
          "fact": 244,
          "cpl": 82,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 55,
          "fact": 120,
          "cpl": 75,
          "hidden": false
        },
        {
          "name": "Ростикс МСК",
          "plan": 60,
          "fact": 128,
          "cpl": 140,
          "hidden": false
        },
        {
          "name": "ТАБЫШ ЧЛБ",
          "plan": 3,
          "fact": 3,
          "cpl": 80,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 10,
          "fact": 120,
          "cpl": 88,
          "hidden": false
        },
        {
          "name": "Лукойл",
          "plan": 35,
          "fact": 68,
          "cpl": 86,
          "hidden": false
        },
        {
          "name": "Командор",
          "plan": 3,
          "fact": 4,
          "cpl": 158,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 150,
          "fact": 611,
          "cpl": 101,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 570,
          "fact": 1332,
          "cpl": 71,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 169,
        "cpl": 78,
        "spend": 13183,
        "adapted": 11,
        "conversion": 6.51
      },
      "chlbkzn": {
        "leads": 157,
        "cpl": 167,
        "spend": 27976,
        "adapted": 13,
        "conversion": 8.28
      },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 090 → 1 117 +27"
            },
            {
              "label": "Стоимость подписчика",
              "value": "112 ₽"
            },
            {
              "label": "Охват",
              "value": "1 284 ↑"
            },
            {
              "label": "Показы",
              "value": "3 471 ↑ +280%"
            },
            {
              "label": "Лиды ВК (15–24 июня)",
              "value": "21"
            },
            {
              "label": "Стоимость лида ВК",
              "value": "272 ₽"
            },
            {
              "label": "Лиды Юла (15–24 июня)",
              "value": "11"
            },
            {
              "label": "Стоимость лида Юла",
              "value": "108 ₽"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "293 → 319 ↑ +26 (+8,9%)"
            },
            {
              "label": "Стоимость подписчика",
              "value": "115 ₽"
            }
          ]
        },
        {
          "name": "💬 Закуп TG-каналов",
          "platform": "пакеты",
          "stats": [
            {
              "label": "Статус",
              "value": "закуп с 29 июня"
            },
            {
              "label": "Яндекс Директ",
              "value": "запущен новый тип — привлечение подписчиков"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "закуп возобновится с 29 июня",
        "details": []
      }
    },
    {
      "label": "22–28 июня",
      "avito": {
        "leads": 2802,
        "plan": 980,
        "planNote": null,
        "cpl": 82,
        "budget": 229284
      },
      "vk": 6,
      "yula": 2,
      "extraKpi": {
        "label": "Урбан Дикси",
        "value": "83 ₽",
        "sub": "176 лидов • 14 710 ₽",
        "notes": [
          "↑ CPL 78 → 83 ₽ (+5 ₽)"
        ]
      },
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 50,
          "fact": 182,
          "cpl": 79,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 50,
          "fact": 378,
          "cpl": 104,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 55,
          "fact": 256,
          "cpl": 78,
          "hidden": false
        },
        {
          "name": "Ростикс МСК",
          "plan": 60,
          "fact": 137,
          "cpl": 135,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 10,
          "fact": 78,
          "cpl": 92,
          "hidden": false
        },
        {
          "name": "Лукойл",
          "plan": 35,
          "fact": 56,
          "cpl": 87,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 150,
          "fact": 407,
          "cpl": 73,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 570,
          "fact": 1308,
          "cpl": 74,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 176,
        "cpl": 83,
        "spend": 14710,
        "adapted": 9,
        "conversion": 5.11
      },
      "chlbkzn": {
        "leads": 174,
        "cpl": 106,
        "spend": 22725,
        "adapted": null,
        "conversion": 40.46
      },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 116 → 1 156 +40"
            },
            {
              "label": "Охват",
              "value": "1 200"
            },
            {
              "label": "Показы",
              "value": "2 700"
            },
            {
              "label": "Просмотры видео",
              "value": "2 000"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "30 (ВК 17 + Юла 13)"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "312 → 319 ↑ +7"
            },
            {
              "label": "Охват",
              "value": "119"
            },
            {
              "label": "ER",
              "value": "37,3%"
            },
            {
              "label": "Закуп TG",
              "value": "✅ запущен с 29 июня"
            }
          ]
        },
        {
          "name": "💬 Яндекс Директ TG",
          "platform": "новый формат",
          "stats": [
            {
              "label": "Тип",
              "value": "привлечение подписчиков"
            },
            {
              "label": "Статус",
              "value": "✅ продолжаем с 30 июня"
            },
            {
              "label": "Примечание",
              "value": "было прерывание — пополнение кабинета"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "✅ закуп запущен с 29 июня",
        "details": []
      }
    },
    {
      "label": "29 июня–5 июля",
      "avito": {
        "leads": 4114,
        "plan": 1930,
        "planNote": null,
        "cpl": 91,
        "budget": 373810
      },
      "vk": 22,
      "yula": 2,
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "766",
        "sub": "Урбан 177 • ЧЛБ+КЗН 589",
        "notes": [
          "↑ CPL Урбан 83 → 98 ₽ (+15 ₽)"
        ]
      },
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 170,
          "fact": 374,
          "cpl": 81,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 200,
          "fact": 469,
          "cpl": 86,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 150,
          "fact": 305,
          "cpl": 77,
          "hidden": false
        },
        {
          "name": "Ростикс МСК",
          "plan": 270,
          "fact": 528,
          "cpl": 97,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 40,
          "fact": 116,
          "cpl": 79,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 500,
          "fact": 1233,
          "cpl": 99,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 600,
          "fact": 1089,
          "cpl": 71,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 157,
        "cpl": 98,
        "spend": 15426,
        "adapted": 20,
        "conversion": 12.74
      },
      "chlbkzn": {
        "leads": 589,
        "cpl": 79,
        "spend": 48593,
        "adapted": 106,
        "conversion": 17.99
      },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 156 → 1 185 +29"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "Показы",
              "value": "—"
            },
            {
              "label": "Просмотры видео",
              "value": "—"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "33 (ВК 21 + Юла 12)"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "315"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "ER",
              "value": "—"
            },
            {
              "label": "Реклама",
              "value": "⏸ приостановлена"
            },
            {
              "label": "Причина",
              "value": "идёт найм SMM-специалиста"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      }
    },
    {
      "label": "6–12 июля",
      "avito": {
        "leads": 2704,
        "plan": 1930,
        "planNote": null,
        "cpl": 92,
        "budget": 248241
      },
      "vk": 12,
      "yula": 4,
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "932",
        "sub": "Урбан 142 · ЧЛБ+КЗН 790",
        "notes": [
          "↑ CPL Урбан 98 → 128 ₽ (+30 ₽)",
          "↓ CPL ЧЛБ+КЗН 79 → 72 ₽ (−7 ₽)"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "CPL удержан при сокращении бюджета",
          "text": "Бюджет Авито снижен на 34% (373 810 → 248 241 ₽), лиды упали пропорционально (4 114 → 2 704). CPL при этом почти не изменился: 91 → 92 ₽. Эффективность закупки сохранена — просело только количество."
        },
        {
          "type": "warning",
          "title": "Урбан Дикси: CPL вырос на 31%",
          "text": "98 → 128 ₽ (+30 ₽) при падении лидов 157 → 142. Единственный канал, где стоимость лида ушла в красную зону. Нужно разобрать причину до следующей закупки."
        },
        {
          "type": "success",
          "title": "ЧЛБ + КЗН ОБ — лучший результат недели",
          "text": "790 лидов (+201, +34%) при снижении CPL 79 → 72 ₽. Конверсия в адаптацию выросла с 17,99% до 46,33%, адаптированных 106 → 366 (×3,5). Рост объёма, удешевление лида и качества одновременно."
        },
        {
          "type": "warning",
          "title": "Инвентаризация — единственный недобор плана",
          "text": "589 лидов при плане 600 (98%). Остальные 6 проектов план перевыполнили. CPL 70 ₽ — лучший по Авито, стоит рассмотреть увеличение бюджета."
        },
        {
          "type": "warning",
          "title": "ВК+Юла просели к прошлой неделе",
          "text": "Суммарно 24 → 16 лидов (−8, −33%). ВК: 22 → 12 (−10). Юла: 2 → 4 (+2). Реклама в TG приостановлена, идёт найм SMM-специалиста."
        }
      ],
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 170,
          "fact": 270,
          "cpl": 71,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 200,
          "fact": 310,
          "cpl": 71,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 150,
          "fact": 221,
          "cpl": 88,
          "hidden": false
        },
        {
          "name": "Ростикс МСК",
          "plan": 270,
          "fact": 293,
          "cpl": 98,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 40,
          "fact": 120,
          "cpl": 80,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 500,
          "fact": 901,
          "cpl": 88,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 600,
          "fact": 589,
          "cpl": 70,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 142,
        "cpl": 128,
        "spend": 18197,
        "adapted": 17,
        "conversion": 11.97
      },
      "chlbkzn": {
        "leads": 790,
        "cpl": 72,
        "spend": 59074,
        "adapted": 366,
        "conversion": 46.33
      },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 185 → 1 231 (+46)"
            },
            {
              "label": "Прирост vs пр. неделя",
              "value": "+46 против +29 ↑"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "16 (ВК 12 + Юла 4)"
            },
            {
              "label": "Динамика лидов",
              "value": "24 → 16 (−8, −33%)"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "—"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "ER",
              "value": "—"
            },
            {
              "label": "Реклама",
              "value": "⏸ приостановлена"
            },
            {
              "label": "Причина",
              "value": "идёт найм SMM-специалиста"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      }
    },
    {
      "label": "13–19 июля",
      "avito": {
        "leads": 3805,
        "plan": 2060,
        "planNote": null,
        "cpl": 87,
        "budget": 330798
      },
      "vk": 25,
      "yula": 9,
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "1 159",
        "sub": "Урбан 273 · МСК 166 · ЧЛБ+КЗН 720",
        "notes": [
          "↓ CPL Урбан 128 → 84 ₽ (−44 ₽)",
          "↑ CPL ЧЛБ+КЗН 72 → 74 ₽ (+2 ₽)",
          "+ новый блок МСК ДРС: 166 лидов"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "Рекордный объём — 3 805 лидов",
          "text": "Рост к прошлой неделе +41% (2 704 → 3 805) при снижении CPL 92 → 87 ₽. Выполнение плана 185% (план 2 060). Бюджет 330 798 ₽ (+33%)."
        },
        {
          "type": "success",
          "title": "Инвентаризация — лидер недели",
          "text": "1 397 лидов при плане 600 (233%), CPL 73 ₽. Неделей ранее была единственным недобором (589/600, 98%) — полный разворот. Самый объёмный проект периода."
        },
        {
          "type": "success",
          "title": "Урбан Дикси восстановился",
          "text": "CPL 128 → 84 ₽ (−34%) при росте лидов 142 → 273 (+92%). На прошлой неделе был единственной красной зоной — теперь один из лучших CPL по ДРС."
        },
        {
          "type": "warning",
          "title": "Ростикс МСК остановлен",
          "text": "0 лидов против 293 неделей ранее. Проект выведен из закупки — уточнить причину (пауза кабинета / смена приоритета) и планы на возобновление."
        },
        {
          "type": "success",
          "title": "ЛЕНТА МСК запущена",
          "text": "Новый проект: 534 лида (134% плана). CPL 126 ₽ — высокий для старта, требует оптимизации, но объём хороший."
        },
        {
          "type": "success",
          "title": "ВК+Юла — рост в разы",
          "text": "34 лида (ВК 25 + Юла 9) против 16 неделей ранее (+113%). Лучший результат по соцканалам за последние недели."
        }
      ],
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 170,
          "fact": 237,
          "cpl": 87,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 200,
          "fact": 327,
          "cpl": 73,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 150,
          "fact": 308,
          "cpl": 91,
          "hidden": false
        },
        {
          "name": "ЛЕНТА МСК",
          "plan": 400,
          "fact": 534,
          "cpl": 126,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 40,
          "fact": 117,
          "cpl": 88,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 500,
          "fact": 885,
          "cpl": 75,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 600,
          "fact": 1397,
          "cpl": 73,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 273,
        "cpl": 84,
        "spend": 23028,
        "adapted": 8,
        "conversion": 2.93
      },
      "chlbkzn": {
        "leads": 720,
        "cpl": 74,
        "spend": 55947,
        "adapted": 336,
        "conversion": 46.67
      },
      "msk": {
        "leads": 166,
        "cpl": 77,
        "spend": 12830,
        "adapted": null,
        "conversion": null
      },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 228 → 1 264 (+36)"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "34 (ВК 25 + Юла 9)"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "—"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "ER",
              "value": "—"
            },
            {
              "label": "Реклама",
              "value": "⏸ приостановлена"
            },
            {
              "label": "Причина",
              "value": "идёт найм SMM-специалиста"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      }
    },
    {
      "label": "20–26 июля",
      "avito": {
        "leads": 3515,
        "plan": 2060,
        "planNote": null,
        "cpl": 82,
        "budget": 287053
      },
      "vk": 24,
      "yula": 2,
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "1 440",
        "sub": "Урбан 220 · МСК 571 · ЧЛБ+КЗН 649",
        "notes": [
          "↑ МСК ДРС 166 → 571 лид (×3,4)",
          "↑ CPL Урбан 84 → 106 ₽ (+22 ₽)",
          "= CPL ЧЛБ+КЗН 74 ₽ (без изменений)"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "МСК ДРС — взрывной рост",
          "text": "571 лид против 166 неделей ранее (×3,4). CPL снижен 77 → 63 ₽. Крупнейший блок ДРС в этом периоде."
        },
        {
          "type": "success",
          "title": "CPL Авито улучшился до 82 ₽",
          "text": "87 → 82 ₽ (−5 ₽) при сохранении объёма (3 805 → 3 515, −8%). Лучшие: Инвентаризация 69 ₽, ЛЕНТА КЗН 63 ₽. Выполнение плана 171%."
        },
        {
          "type": "success",
          "title": "ЧЛБ+КЗН — сильная конверсия",
          "text": "649 лидов, конверсия в адаптацию 39,91%, адаптированных 259. CPL 74 ₽. Стабильно высокое качество канала."
        },
        {
          "type": "warning",
          "title": "Урбан Дикси: CPL снова вырос",
          "text": "84 → 106 ₽ (+26%) при падении лидов 273 → 220. Конверсия низкая — 8,18%, адаптированных 18. Требует разбора: второй скачок CPL за месяц."
        },
        {
          "type": "success",
          "title": "Инвентаризация — снова лидер объёма",
          "text": "1 195 лидов (199% плана) при лучшем CPL по Авито — 69 ₽. Самый результативный проект периода."
        }
      ],
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 170,
          "fact": 345,
          "cpl": 83,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 200,
          "fact": 428,
          "cpl": 73,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 150,
          "fact": 361,
          "cpl": 63,
          "hidden": false
        },
        {
          "name": "ЛЕНТА МСК",
          "plan": 400,
          "fact": 521,
          "cpl": 82,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 40,
          "fact": 117,
          "cpl": 85,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 500,
          "fact": 548,
          "cpl": 73,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 600,
          "fact": 1195,
          "cpl": 69,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 220,
        "cpl": 106,
        "spend": 23487,
        "adapted": 18,
        "conversion": 8.18
      },
      "chlbkzn": {
        "leads": 649,
        "cpl": 74,
        "spend": 53729,
        "adapted": 259,
        "conversion": 39.91
      },
      "msk": {
        "leads": 571,
        "cpl": 63,
        "spend": 36256,
        "adapted": null,
        "conversion": null
      },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 264 → 1 305 (+41)"
            },
            {
              "label": "Прирост vs пр. неделя",
              "value": "+41 против +36 ↑"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "26 (ВК 24 + Юла 2)"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "—"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "ER",
              "value": "—"
            },
            {
              "label": "Реклама",
              "value": "⏸ приостановлена"
            },
            {
              "label": "Причина",
              "value": "идёт найм SMM-специалиста"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      }
    },
    {
      "label": "27 июля–2 августа",
      "avito": {
        "leads": 3931,
        "plan": 2060,
        "planNote": null,
        "cpl": 80,
        "budget": 315624
      },
      "vk": 17,
      "yula": 10,
      "vkyulaNote": "по 04.08 включительно",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "1 002",
        "sub": "Урбан 213 · ВкусВилл МСК 432 · ЧЛБ+КЗН 357",
        "notes": [
          "↑ CPL Урбан 106 → 140 ₽ (+34 ₽) — третий рост подряд",
          "↑ Конверсия ЧЛБ+КЗН 39,9% → 65,0% (+25 п.п.)",
          "↓ CPL ВкусВилл МСК 63 → 62 ₽"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "Авито: +416 лидов при снижении CPL",
          "text": "3 515 → 3 931 лид (+12%) при CPL 82 → 80 ₽. Выполнение плана 191% против 171% неделей ранее. Рост объёма не стоил эффективности."
        },
        {
          "type": "success",
          "title": "Инвентаризация — рекорд периода",
          "text": "1 636 лидов (273% плана) при лучшем CPL по Авито — 66 ₽. +37% к прошлой неделе. Проект даёт 42% всех лидов Авито."
        },
        {
          "type": "success",
          "title": "ЧЛБ+КЗН: конверсия в адаптацию 65%",
          "text": "39,9% → 65,0% (+25 п.п.). 232 адаптированных при 357 лидах против 259 при 649 — вдвое меньше лидов дают почти тот же результат. Расход сокращён с 53,7 до 28,6 тыс ₽."
        },
        {
          "type": "critical",
          "title": "Урбан Дикси: CPL 140 ₽ — третий рост подряд",
          "text": "84 → 106 → 140 ₽ (+32% за неделю) при 213 лидах. Конверсия упала 8,18% → 5,16%, адаптированных 11. Расход вырос до 29 273 ₽ — платим больше за худшее качество. Нужен разбор кампании."
        },
        {
          "type": "warning",
          "title": "ДРС суммарно 1 440 → 1 002 лида (−30%)",
          "text": "Основной вклад — ЧЛБ+КЗН (расход −47%) и ВкусВилл МСК 571 → 432. Это управляемое сокращение бюджета, а не потеря эффективности: CPL МСК держится 62 ₽, конверсия ЧЛБ+КЗН выросла в 1,6 раза."
        },
        {
          "type": "warning",
          "title": "ВК на паузе: 0 лидов с 03.08 — ожидаем пополнение кабинета",
          "text": "Итого по каналу 26 → 27 лидов (по 04.08 включительно) — держимся за счёт Юлы: 2 → 10 (×5). ВК просел 24 → 17 за неделю, с 03.08 откликов нет: открутка остановлена, ожидаем пополнение кабинета. При прежних 1–5 лидах в день неделя простоя — это ~15 лидов. Реклама в Telegram на паузе — продолжается найм SMM-специалиста."
        }
      ],
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 170,
          "fact": 222,
          "cpl": 80,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 200,
          "fact": 461,
          "cpl": 76,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 150,
          "fact": 423,
          "cpl": 75,
          "hidden": false
        },
        {
          "name": "ЛЕНТА МСК",
          "plan": 400,
          "fact": 530,
          "cpl": 76,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 40,
          "fact": 81,
          "cpl": 79,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 500,
          "fact": 578,
          "cpl": 75,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 600,
          "fact": 1636,
          "cpl": 66,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 213,
        "cpl": 140,
        "spend": 29273,
        "adapted": 11,
        "conversion": 5.16
      },
      "chlbkzn": {
        "leads": 357,
        "cpl": 77,
        "spend": 28567,
        "adapted": 232,
        "conversion": 64.99
      },
      "msk": {
        "leads": 432,
        "cpl": 62,
        "spend": 27145,
        "adapted": null,
        "conversion": null
      },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "—"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "27 (ВК 17 + Юла 10) — по 04.08"
            },
            {
              "label": "Динамика лидов",
              "value": "26 → 27 (+1)"
            },
            {
              "label": "ВК с 03.08",
              "value": "0 лидов ↓ — ожидаем пополнение кабинета"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "—"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "ER",
              "value": "—"
            },
            {
              "label": "Реклама",
              "value": "⏸ приостановлена"
            },
            {
              "label": "Причина",
              "value": "идёт найм SMM-специалиста"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      }
    },
    {
      "label": "3–9 августа",
      "avito": {
        "leads": 1995,
        "plan": 1620,
        "planNote": null,
        "cpl": 96,
        "budget": 191366
      },
      "vk": 16,
      "yula": 16,
      "vkyulaNote": "по 11.08 включительно",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "1 365",
        "sub": "Урбан 624 · ЧЛБ+КЗН 420 · ВкусВилл МСК 321",
        "notes": [
          "↓ CPL Урбан 140 → 93 ₽ — рост остановлен, объём вырос ×2,9",
          "↑ Адаптированных Урбан 11 → 37, конверсия 5,16% → 5.93%",
          "↓ Конверсия ЧЛБ+КЗН 65,0% → 48.1% — без данных по Ленте и Пятёрочке КЗН"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "Урбан Дикси: CPL 140 → 93 ₽, тревога снята",
          "text": "Три недели подряд CPL рос (84 → 106 → 140 ₽), на этой неделе упал на 47 ₽ при росте объёма 213 → 624 лида. Адаптированных 11 → 37, конверсия 5,16% → 5,93%. Разбор кампании дал результат."
        },
        {
          "type": "success",
          "title": "ОПИ: план выполнен на 123% при урезанной потребности",
          "text": "1 995 лидов против плана 1 620. Потребность сокращена на 21% (2 060 → 1 620), и факт впервые идёт вплотную к плану, а не втрое выше: по шести проектам из восьми расхождение с планом в пределах 10%. Работа стала точнее по потребности."
        },
        {
          "type": "critical",
          "title": "CPL Авито 80 → 96 ₽ (+16 ₽) — максимум за 8 недель",
          "text": "Бюджет сократился на 39% (315 624 → 191 366 ₽), а лиды на 49% (3 931 → 1 995). Основной вклад — Инвентаризация: 1 636 → 943 лида при расходе 116 285 → 75 588 ₽, фактический CPL 71 → 80 ₽. По Курьерам расхождение больше: заявлено 80 ₽, по факту 41 710 / 298 = 140 ₽."
        },
        {
          "type": "success",
          "title": "ВК и Юла: 32 лида по 11.08 — рост несмотря на трёхдневный простой",
          "text": "Открутка ВК стояла 03–05.08 из-за пустого кабинета, отклики возобновились 06.08, основной объём пришёл 10–11.08 (10 из 16). Юла отработала всю неделю: 10 → 16 откликов. Итого по каналу 27 → 32. Таргетированная реклама дополнительно привела 31 подписчика в сообщество. Реклама в Telegram по-прежнему на паузе — продолжается найм SMM-специалиста."
        },
        {
          "type": "warning",
          "title": "Гравис: новый проект, CPL 107 ₽ — самый дорогой в ОПИ",
          "text": "22 лида при плане 20 (110%), расход 7 216 ₽. Дороже среднего по Авито на 11 ₽ и вдвое дороже Ленты МСК. Первая неделя — нужен второй замер, прежде чем делать вывод."
        }
      ],
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 160,
          "fact": 167,
          "cpl": 79,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 200,
          "fact": 194,
          "cpl": 77,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 60,
          "fact": 65,
          "cpl": 76,
          "hidden": false
        },
        {
          "name": "ЛЕНТА МСК",
          "plan": 250,
          "fact": 269,
          "cpl": 74,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 30,
          "fact": 37,
          "cpl": 80,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 300,
          "fact": 298,
          "cpl": 80,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 600,
          "fact": 943,
          "cpl": 75,
          "hidden": false
        },
        {
          "name": "Гравис",
          "plan": 20,
          "fact": 22,
          "cpl": 107,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 624,
        "cpl": 93,
        "spend": 58112,
        "adapted": 37,
        "conversion": 5.93
      },
      "chlbkzn": {
        "leads": 420,
        "cpl": 95,
        "spend": 39953,
        "adapted": 202,
        "conversion": 48.1
      },
      "msk": {
        "leads": 321,
        "cpl": 65,
        "spend": 20824,
        "adapted": 19,
        "conversion": 5.92
      },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "+31 привлечено таргетом · замера базы не было"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "32 (ВК 16 + Юла 16) — по 11.08"
            },
            {
              "label": "Динамика лидов",
              "value": "27 → 32 (+5)"
            },
            {
              "label": "Простой ВК",
              "value": "03–05.08 без откликов, возобновились 06.08"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "—"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "ER",
              "value": "—"
            },
            {
              "label": "Реклама",
              "value": "⏸ приостановлена"
            },
            {
              "label": "Причина",
              "value": "идёт найм SMM-специалиста"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      }
    },
    {
      "label": "10–16 августа",
      "avito": {
        "leads": 2612,
        "plan": 1620,
        "planNote": null,
        "cpl": 109,
        "budget": 285865
      },
      "vk": 15,
      "yula": 11,
      "vkyulaNote": "чистая неделя 10–16.08",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "814",
        "sub": "Урбан 208 · ЧЛБ+КЗН 410 · ВкусВилл МСК 196",
        "notes": [
          "↑ CPL Урбан 93 → 151 ₽ при падении объёма 624 → 208",
          "↑ Конверсия ЧЛБ+КЗН 48,1% → 57.07%, адаптированных 202 → 234",
          "↓ Конверсия ВкусВилл 5,92% → 1.02%, адаптированных 19 → 2"
        ]
      },
      "alerts": [
        {
          "type": "critical",
          "title": "CPL Авито 96 → 109 ₽ — третья неделя роста подряд",
          "text": "Динамика 80 → 96 → 109 ₽, максимум за всё время наблюдений. Бюджет вырос на 49% (191 366 → 285 865 ₽), лиды — на 31% (1 995 → 2 612): расход опережает отдачу. Дороже всех Гравис (87 ₽) и Курьеры (86 ₽), дешевле всех Лента МСК и Инвентаризация (по 72 ₽)."
        },
        {
          "type": "critical",
          "title": "Урбан Дикси: откат — CPL 93 → 151 ₽, объём 624 → 208",
          "text": "Неделей ранее CPL удалось сбить со 140 до 93 ₽ при росте объёма втрое. Сейчас движение в обратную сторону: лидов втрое меньше, лид дороже на 58 ₽. Адаптированных 37 → 21, но конверсия выросла 5,93% → 10,10% — то есть трафик стал уже и качественнее, а не хуже. Нужно понять, сокращение это по потребности или сбой открутки."
        },
        {
          "type": "warning",
          "title": "ОПИ: 161% плана — перевыполнение вернулось",
          "text": "2 612 лидов против плана 1 620. Неделей ранее факт впервые шёл вплотную к плану (123%), теперь снова разрыв. Основной вклад — Магнит КРД: 579 при плане 160 (362%) и Гравис: 75 при плане 20 (375%). Потребность при этом не менялась — плановые цифры те же, что неделю назад."
        },
        {
          "type": "warning",
          "title": "ВкусВилл МСК: конверсия 5,92% → 1,02%",
          "text": "196 лидов и всего 2 адаптированных против 19 неделей ранее. CPL почти не изменился (65 → 69 ₽), то есть дело не в качестве закупки трафика, а в том, что происходит после передачи лида."
        },
        {
          "type": "success",
          "title": "ЧЛБ + КЗН: конверсия 48,1% → 57,1%, лучший результат за период",
          "text": "410 лидов и 234 адаптированных. Лидируют Табыш КЗН (32 из 44, 72,7%) и Пятёрочка ЧЛБ (20 из 30, 66,7%). CPL вырос 95 → 103 ₽, но при такой конверсии стоимость адаптированного всё равно ниже, чем на других направлениях."
        },
        {
          "type": "success",
          "title": "ВК и Юла: 26 лидов за неделю, +27 подписчиков с таргета",
          "text": "ВК 15, Юла 11, простоев на неделе не было. Расход: ВК 23 102 ₽, Юла 2 799 ₽ — лид из ВК стоил 1 540 ₽. Пик пришёлся на 10 и 11 августа (11 и 7 откликов), 15 и 16 августа — пусто. Таргетированная реклама дополнительно привела 27 подписчиков в сообщество. Реклама в Telegram по-прежнему на паузе — продолжается найм SMM-специалиста."
        }
      ],
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 160,
          "fact": 579,
          "cpl": 83,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 200,
          "fact": 351,
          "cpl": 77,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 60,
          "fact": 120,
          "cpl": 75,
          "hidden": false
        },
        {
          "name": "ЛЕНТА МСК",
          "plan": 250,
          "fact": 470,
          "cpl": 72,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 30,
          "fact": 36,
          "cpl": 78,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 300,
          "fact": 308,
          "cpl": 86,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 600,
          "fact": 673,
          "cpl": 72,
          "hidden": false
        },
        {
          "name": "Гравис",
          "plan": 20,
          "fact": 75,
          "cpl": 87,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 208,
        "cpl": 151,
        "spend": 31315,
        "adapted": 21,
        "conversion": 10.1
      },
      "chlbkzn": {
        "leads": 410,
        "cpl": 103,
        "spend": 42226,
        "adapted": 234,
        "conversion": 57.07
      },
      "msk": {
        "leads": 196,
        "cpl": 69,
        "spend": 13427,
        "adapted": 2,
        "conversion": 1.02
      },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "+27 привлечено таргетом · замера базы не было"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "26 (ВК 15 + Юла 11) — чистая неделя"
            },
            {
              "label": "Динамика лидов",
              "value": "26 лидов · расход 25 901 ₽"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "—"
            },
            {
              "label": "Охват",
              "value": "—"
            },
            {
              "label": "ER",
              "value": "—"
            },
            {
              "label": "Реклама",
              "value": "⏸ приостановлена"
            },
            {
              "label": "Причина",
              "value": "идёт найм SMM-специалиста"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      }
    },
    {
      "label": "17–23 августа",
      "avito": {
        "leads": 3293,
        "plan": 1620,
        "planNote": null,
        "cpl": 94,
        "budget": 309879
      },
      "vk": 12,
      "yula": 6,
      "vkyulaNote": "чистая неделя 17–23.08",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "914",
        "sub": "Урбан 201 · ЧЛБ+КЗН 471 · ВкусВилл МСК 242",
        "notes": [
          "↑ CPL Урбан 151 → 182 ₽ (+31 ₽) при том же объёме 208 → 201",
          "↓ Конверсия ЧЛБ+КЗН 57,1% → 48,8%, вышедших 234 → 230",
          "↑ Конверсия ВкусВилл 1,02% → 2,48%, вышедших 2 → 6"
        ]
      },
      "alerts": [
        {
          "type": "critical",
          "title": "Инвентаризация: 2 158 лидов и 210 тыс ₽ — 68% всего бюджета Авито",
          "text": "Лиды выросли втрое (673 → 2 158), расход — в 2,4 раза (88 054 → 209 861 ₽). Проект забрал 68% недельного бюджета ОПИ и дал 66% лидов. Вышедших при этом 29 — конверсия 1,34%. Стоимость одного вышедшего по проекту — 7 236 ₽. Требуется решение: нужен ли такой объём при текущей потребности."
        },
        {
          "type": "success",
          "title": "CPL Авито 109 → 94 ₽ при росте лидов на 26%",
          "text": "2 612 → 3 293 лида при бюджете 285 865 → 309 879 ₽ (+8%). Объём вырос сильно дешевле, чем расход — впервые за три недели тренд роста CPL сломлен. Дешевле всех Лента КЗН (73 ₽), дороже всех Гравис (101 ₽)."
        },
        {
          "type": "success",
          "title": "Курьеры: расход сокращён на 66%, лид подешевел с 211 до 97 ₽",
          "text": "64 927 → 21 878 ₽ при лидах 308 → 226 (−27%). Снятие продвижения дало падение стоимости лида по расходу более чем вдвое. Проект остаётся в плане на 75% — при потребности это управляемое сокращение, а не провал."
        },
        {
          "type": "warning",
          "title": "ДРС: CPL 107 → 135 ₽ (+28 ₽) при росте объёма",
          "text": "914 лидов против 814 (+12%), но расход вырос с 86 968 до 123 010 ₽ (+41%). Дороже всех Урбан Дикси — 182 ₽ за лид. ЧЛБ+КЗН 123 ₽, ВкусВилл 117 ₽. Рост объёма куплен опережающим ростом бюджета."
        },
        {
          "type": "critical",
          "title": "Стоимость вышедшего: 5 534 ₽ у ОПИ против 488 ₽ у ДРС",
          "text": "У Даниила 56 вышедших на 3 293 лида Авито (1,7%) при расходе 309 879 ₽. У Дианы 252 вышедших на 914 лидов Авито (27,6%) при 123 010 ₽. CPL у обоих сопоставим, а стоимость результата отличается почти в 11 раз. Колонку «Вышедшие» по ОПИ дозаполняли дважды: сначала 27, потом 58, сейчас 56."
        },
        {
          "type": "warning",
          "title": "ВК Дианы: 5 354 ₽ и ноль лидов — вторая неделя подряд",
          "text": "За две недели по ВК Дианы 10 540 ₽ без единого зафиксированного отклика. У Даниила ВК дал 12 лидов при 15 190 ₽ — по 1 266 ₽ за лид. Юла: Даниил 1 лид за 2 207 ₽, Диана 5 лидов по 514 ₽. Суммарно каналы дали 18 лидов против 26 неделей раньше при почти том же расходе — 25 319 против 25 901 ₽."
        }
      ],
      "projects": [
        { "name": "МАГНИТ КРД", "plan": 160, "fact": 245, "cpl": 75, "hidden": false },
        { "name": "ЛЕНТА КРД", "plan": 200, "fact": 171, "cpl": 77, "hidden": false },
        { "name": "ЛЕНТА КЗН", "plan": 60, "fact": 114, "cpl": 73, "hidden": false },
        { "name": "ЛЕНТА МСК", "plan": 250, "fact": 297, "cpl": 75, "hidden": false },
        { "name": "ЛЕНТА ЧЛБ", "plan": 30, "fact": 46, "cpl": 78, "hidden": false },
        { "name": "Курьеры", "plan": 300, "fact": 226, "cpl": 81, "hidden": false },
        { "name": "Инвентаризация", "plan": 600, "fact": 2158, "cpl": 90, "hidden": false },
        { "name": "Гравис", "plan": 20, "fact": 36, "cpl": 101, "hidden": false }
      ],
      "urban":   { "leads": 201, "cpl": 182, "spend": 36687, "adapted": 16,  "conversion": 7.96 },
      "chlbkzn": { "leads": 471, "cpl": 123, "spend": 58104, "adapted": 230, "conversion": 48.83 },
      "msk":     { "leads": 242, "cpl": 117, "spend": 28219, "adapted": 6,   "conversion": 2.48 },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            { "label": "Подписчики", "value": "1 305 → 1 316 (+11)" },
            { "label": "Лиды ВК / Юла", "value": "18 (ВК 12 + Юла 6) — чистая неделя" },
            { "label": "Динамика лидов", "value": "26 → 18 (−8, −31%)" },
            { "label": "Расход", "value": "ВК 20 544 ₽ · Юла 4 775 ₽" },
            { "label": "Цена лида", "value": "ВК 1 712 ₽ · Юла 796 ₽" }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            { "label": "Подписчики", "value": "—" },
            { "label": "Охват", "value": "—" },
            { "label": "ER", "value": "—" },
            { "label": "Реклама", "value": "⏸ приостановлена" },
            { "label": "Причина", "value": "идёт найм SMM-специалиста" }
          ]
        }
      ],
      "tg": { "value": null, "sub": "пакеты", "details": [] }
    },
    {
      "label": "24–30 августа",
      "avito": {
        "leads": 3012,
        "plan": 1620,
        "planNote": null,
        "cpl": 127,
        "budget": 383331
      },
      "vk": 26,
      "yula": 14,
      "vkyulaNote": "ВК и Юла за 24.08–01.09",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "842",
        "sub": "Урбан 199 · ЧЛБ+КЗН 457 · Ростикс 104 · ВкусВилл 82",
        "notes": [
          "↑ CPL Урбан 182 → 303 ₽ (+121 ₽) при том же объёме 201 → 199",
          "↑ Конверсия Урбан 7,96% → 11,56%, вышедших 16 → 23",
          "↓ ЧЛБ+КЗН 471 → 457 лидов, конверсия 48,8% → 49,0%",
          "Ростикс ДРС — новый проект: 104 лида, CPL 116 ₽"
        ]
      },
      "alerts": [
        {
          "type": "critical",
          "title": "CPL Авито 94 → 127 ₽ (+35%) при падении лидов на 9%",
          "text": "Расход ОПИ вырос с 309 879 до 383 331 ₽ (+24%), лиды снизились с 3 293 до 3 012. Это первая неделя, где бюджет и объём разошлись в разные стороны. Основной вклад — Курьеры и Лента КРД: на них ушло 126 тыс ₽ против 29 тыс неделей раньше."
        },
        {
          "type": "critical",
          "title": "Курьеры: расход вырос в 4 раза — 21 878 → 86 729 ₽",
          "text": "Лиды при этом снизились: 226 → 219. По расходу лид стоит 396 ₽ против 97 ₽ неделей раньше, в колонке таблицы — 80 ₽. Разница в четыре раза — это продвижение, которое входит в расход, но не входит в стоимость лида. Проект выполнил план на 73%. Нужно решение по объёму продвижения."
        },
        {
          "type": "warning",
          "title": "Урбан Дикси: 60 343 ₽ за 199 лидов, CPL 303 ₽",
          "text": "Расход вырос на 64% при том же объёме лидов (201 → 199), CPL 182 → 303 ₽. При этом конверсия улучшилась: 7,96% → 11,56%, вышедших 16 → 23. Стоимость вышедшего 2 624 ₽ против 2 293 ₽ — рост на 14%, то есть подорожание частично окупилось качеством."
        },
        {
          "type": "success",
          "title": "Инвентаризация: доля в бюджете ОПИ снижена с 68% до 46%",
          "text": "Расход 209 861 → 178 039 ₽ (−15%), лиды 2 158 → 1 500. План выполнен на 250%. Неделей раньше проект забирал две трети бюджета ОПИ — сейчас меньше половины. Управляемое сокращение, о котором говорили в прошлом периоде."
        },
        {
          "type": "success",
          "title": "ДРС: 266 вышедших при 842 лидах — конверсия 31,6%",
          "text": "Против 27,6% неделей раньше. Лучшие: Монетка ЧЛБ 118 вышедших из 193 (61,1%), Лента ЧЛБ 30 из 52 (57,7%), Лента КЗН 12 из 21 (57,1%). Стоимость вышедшего по ДРС — 501 ₽. Колонку дозаполнили: Лента КЗН 12 и Пятёрочка КЗН 3. Ростикс при 104 лидах дал 0 выходов — единственный проект ДРС без результата."
        },
        {
          "type": "warning",
          "title": "Вышедшие по ОПИ: 16 на 3 012 лидов (0,53%)",
          "text": "Неделей раньше было 56 на 3 293 (1,70%). Стоимость вышедшего выросла с 5 534 до 23 958 ₽. По Курьерам за неделю ячейка пустая при 219 лидах, поэтому цифра 16 может быть неполной — как это уже было с неделей 17–23."
        }
      ],
      "projects": [
        { "name": "МАГНИТ КРД", "plan": 160, "fact": 203, "cpl": 74, "hidden": false },
        { "name": "ЛЕНТА КРД", "plan": 200, "fact": 447, "cpl": 74, "hidden": false },
        { "name": "ЛЕНТА КЗН", "plan": 60, "fact": 195, "cpl": 80, "hidden": false },
        { "name": "ЛЕНТА МСК", "plan": 250, "fact": 379, "cpl": 75, "hidden": false },
        { "name": "ЛЕНТА ЧЛБ", "plan": 30, "fact": 30, "cpl": 85, "hidden": false },
        { "name": "Курьеры", "plan": 300, "fact": 219, "cpl": 80, "hidden": false },
        { "name": "Инвентаризация", "plan": 600, "fact": 1500, "cpl": 90, "hidden": false },
        { "name": "Гравис", "plan": 20, "fact": 39, "cpl": 105, "hidden": false }
      ],
      "urban":   { "leads": 199, "cpl": 303, "spend": 60343, "adapted": 23,  "conversion": 11.56 },
      "chlbkzn": { "leads": 457, "cpl": 115, "spend": 52726, "adapted": 239, "conversion": 52.30 },
      "msk":     { "leads": 82,  "cpl": 98,  "spend": 8065,  "adapted": 4,   "conversion": 4.88 },
      "rostiks": { "leads": 104, "cpl": 116, "spend": 12038, "adapted": 0,   "conversion": 0 },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            { "label": "Подписчики", "value": "1 316 → 1 344 (+28)" },
            { "label": "Лиды ВК / Юла", "value": "40 (ВК 26 + Юла 14)" },
            { "label": "Динамика лидов", "value": "18 → 40 (+22, +122%)" },
            { "label": "Расход", "value": "ВК 23 562 ₽ · Юла 6 344 ₽" },
            { "label": "Цена лида", "value": "ВК 906 ₽ · Юла 453 ₽" }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            { "label": "Подписчики", "value": "—" },
            { "label": "Охват", "value": "—" },
            { "label": "ER", "value": "—" },
            { "label": "Реклама", "value": "⏸ приостановлена" },
            { "label": "Причина", "value": "идёт найм SMM-специалиста" }
          ]
        }
      ],
      "tg": { "value": null, "sub": "пакеты", "details": [] }
    },
    {
      "label": "31 августа–6 сентября",
      "avito": {
        "leads": 3499,
        "plan": 2230,
        "planNote": null,
        "cpl": 91,
        "budget": 317617
      },
      "vk": 62,
      "yula": 15,
      "vkyulaNote": "ВК и Юла за 31.08–08.09",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "1 031",
        "sub": "Урбан 273 · ЧЛБ+КЗН 441 · ВкусВилл 180 · Ростикс 137",
        "notes": [
          "↓ CPL Урбан 303 → 182 ₽ (−121 ₽) при росте 199 → 273 лида",
          "↓ CPL ЧЛБ+КЗН 115 → 111 ₽, лиды 457 → 441",
          "↑ ВкусВилл 82 → 180 лидов, CPL 98 → 132 ₽",
          "↑ Ростикс 104 → 137 лидов, CPL 116 → 177 ₽",
          "Вышедшие заполнены по 9 проектам из 10: 237"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "CPL Авито 127 → 91 ₽ (−28%) при росте лидов на 16%",
          "text": "Расход ОПИ снижен с 383 331 до 317 617 ₽ (−17%), лиды выросли с 3 012 до 3 499. Неделей раньше бюджет и объём расходились в разные стороны — сейчас движение синхронное и в нужную сторону. Дешевле всех МАГНИТ КРД (70 ₽), дороже всех Гравис (99 ₽)."
        },
        {
          "type": "success",
          "title": "Курьеры: расход сокращён на 29%, лидов вдвое больше",
          "text": "86 729 → 61 757 ₽ при лидах 219 → 440. По расходу лид стоит 140 ₽ против 396 ₽ неделей раньше. Прошлая аномалия с продвижением закрыта: план выполнен на 147% вместо 73%."
        },
        {
          "type": "success",
          "title": "Урбан Дикси: CPL 303 → 182 ₽ при росте объёма на 37%",
          "text": "199 → 273 лида, расход 60 343 → 49 757 ₽ (−18%). Проект вернулся к уровню середины августа. Прошлую неделю он был самой дорогой позицией ДРС — сейчас дороже него Ростикс (177 ₽)."
        },
        {
          "type": "success",
          "title": "Инвентаризация: CPL 90 → 76 ₽, расход −21%",
          "text": "1 617 лидов при 141 137 ₽ против 1 500 при 178 039 ₽. План перевыполнен в 2,3 раза. Доля в бюджете ОПИ 46% → 44% — проект перестал доминировать в расходе и при этом подешевел."
        },
        {
          "type": "warning",
          "title": "ДРС: 237 вышедших, средняя конверсия по проектам 24,7%",
          "text": "Лучшие: Монетка ЧЛБ 150 из 181 (82,9%), Лента ЧЛБ 22 из 46 (47,8%), Пятёрочка ЧЛБ 5 из 17 (29,4%). Урбан Дикси 25 из 273 — 9,2%. Колонку дозаполнили: Лента КЗН 1, Пятёрочка КЗН 1, Ростикс 0 при 137 лидах — средняя снизилась с 35,4% до 24,7%. По ВкусВиллу выходов пока нет."
        }
      ],
      "projects": [
        { "name": "МАГНИТ КРД", "plan": 150, "fact": 196, "cpl": 70, "hidden": false },
        { "name": "ЛЕНТА КРД", "plan": 450, "fact": 459, "cpl": 74, "hidden": false },
        { "name": "ЛЕНТА КЗН", "plan": 80, "fact": 106, "cpl": 78, "hidden": false },
        { "name": "ЛЕНТА МСК", "plan": 500, "fact": 587, "cpl": 73, "hidden": false },
        { "name": "ЛЕНТА ЧЛБ", "plan": 30, "fact": 33, "cpl": 86, "hidden": false },
        { "name": "Курьеры", "plan": 300, "fact": 440, "cpl": 76, "hidden": false },
        { "name": "Инвентаризация", "plan": 700, "fact": 1617, "cpl": 76, "hidden": false },
        { "name": "Гравис", "plan": 20, "fact": 61, "cpl": 99, "hidden": false }
      ],
      "urban":   { "leads": 273, "cpl": 182, "spend": 49757, "adapted": 25,  "conversion": 9.16 },
      "chlbkzn": { "leads": 441, "cpl": 111, "spend": 49069, "adapted": 212, "conversion": 48.07 },
      "msk":     { "leads": 180, "cpl": 132, "spend": 23724, "adapted": null, "conversion": null },
      "rostiks": { "leads": 137, "cpl": 177, "spend": 24232, "adapted": 0,   "conversion": 0 },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            { "label": "Подписчики", "value": "1 344 → 1 354 (+10)" },
            { "label": "Лиды ВК / Юла", "value": "77 (ВК 62 + Юла 15)" },
            { "label": "Динамика лидов", "value": "40 → 77 (+37, +93%)" },
            { "label": "Расход", "value": "ВК 26 226 ₽ · Юла 4 050 ₽" },
            { "label": "Цена лида", "value": "ВК 423 ₽ · Юла 270 ₽" }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            { "label": "Подписчики", "value": "—" },
            { "label": "Охват", "value": "—" },
            { "label": "ER", "value": "—" },
            { "label": "Реклама", "value": "⏸ приостановлена" },
            { "label": "Причина", "value": "идёт найм SMM-специалиста" }
          ]
        }
      ],
      "tg": { "value": null, "sub": "пакеты", "details": [] }
    },
    {
      "label": "7–13 сентября",
      "avito": {
        "leads": 5811,
        "plan": 3520,
        "planNote": null,
        "cpl": 62,
        "budget": 362641
      },
      "vk": 96,
      "yula": 19,
      "vkyulaNote": "ВК за 07.09–15.09 · Юла — чистая неделя",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "847",
        "sub": "Урбан 104 · ЧЛБ+КЗН 422 · ВкусВилл 205 · Ростикс 116",
        "notes": [
          "↓ Урбан 273 → 104 лида: объявления сняты с поиска",
          "↓ CPL ЧЛБ+КЗН 111 → 94 ₽, лиды 441 → 422",
          "↓ CPL ВкусВилл 132 → 93 ₽ при росте 180 → 205 лидов",
          "Ростикс: расход 1 776 ₽ на 116 лидов — проверить данные"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "CPL Авито 91 → 62 ₽ (−32%) при росте лидов на 66%",
          "text": "3 499 → 5 811 лидов при расходе 317 617 → 362 641 ₽ (+14%). План ОПИ подняли с 2 230 до 3 520 — выполнен на 165%. Вторая неделя подряд, когда объём растёт быстрее бюджета."
        },
        {
          "type": "success",
          "title": "Инвентаризация: 2 993 лида при новом плане 2 000",
          "text": "План подняли с 700 до 2 000, выполнен на 150%. Проект дал 52% лидов ОПИ при 45% бюджета, по расходу лид стоит 55 ₽. ЛЕНТА МСК (587 → 924) и ЛЕНТА КРД (459 → 812) тоже выросли более чем в 1,5 раза."
        },
        {
          "type": "warning",
          "title": "ДРС: расход −53%, Урбан и Ростикс почти остановлены",
          "text": "Урбан Дикси 49 757 → 8 355 ₽, лиды 273 → 104: объявления сняли с поиска по просьбе Аллы — она сама обрабатывает отклики и сейчас отсутствует. Ростикс 24 232 → 1 776 ₽ при 116 лидах — лид по 15 ₽ выглядит как ошибка в расходе, нужно проверить таблицу. Лиды ДРС 1 031 → 847 (−18%)."
        },
        {
          "type": "warning",
          "title": "Конверсия ОПИ 2,7% → 0,9%, ДРС 24,7% → 27,0%",
          "text": "У Даниила 22 вышедших на 5 811 лидов. Главная причина падения — Инвентаризация: 8 вышедших из 2 993 лидов (0,3%) против 45 из 1 617 неделей раньше. Объём по проекту почти удвоился, а выходов стало в 5,6 раза меньше. У Дианы 197 вышедших: лидеры Пятёрочка ЧЛБ 26 из 35 (74,3%) и Монетка ЧЛБ 94 из 144 (65,3%). Колонку дозаполнили до конца: Пятёрочка КЗН 3 из 9 (33,3%), Лента КЗН 0 из 13. Ростикс — 0 вышедших при 116 лидах, вторая неделя подряд."
        },
        {
          "type": "warning",
          "title": "Ниже плана три проекта ДРС",
          "text": "Монетка ЧЛБ 144 из 160 (90%), Лента КЗН 13 из 15 (87%), Пятёрочка КЗН 9 из 10 (90%). Монетка неделей раньше была лидером по выходам — 150 вышедших."
        }
      ],
      "projects": [
        { "name": "МАГНИТ КРД", "plan": 150, "fact": 343, "cpl": 74, "hidden": false },
        { "name": "ЛЕНТА КРД", "plan": 450, "fact": 812, "cpl": 74, "hidden": false },
        { "name": "ЛЕНТА КЗН", "plan": 80, "fact": 116, "cpl": 70, "hidden": false },
        { "name": "ЛЕНТА МСК", "plan": 500, "fact": 924, "cpl": 70, "hidden": false },
        { "name": "ЛЕНТА ЧЛБ", "plan": 20, "fact": 24, "cpl": 75, "hidden": false },
        { "name": "Курьеры", "plan": 300, "fact": 575, "cpl": 74, "hidden": false },
        { "name": "Инвентаризация", "plan": 2000, "fact": 2993, "cpl": 75, "hidden": false },
        { "name": "Гравис", "plan": 20, "fact": 24, "cpl": 80, "hidden": false }
      ],
      "urban":   { "leads": 104, "cpl": 80,  "spend": 8355,  "adapted": 13,   "conversion": 12.5 },
      "chlbkzn": { "leads": 422, "cpl": 94,  "spend": 39667, "adapted": 185,  "conversion": 43.84 },
      "msk":     { "leads": 205, "cpl": 93,  "spend": 19121, "adapted": 2,    "conversion": 0.98 },
      "rostiks": { "leads": 116, "cpl": 15,  "spend": 1776,  "adapted": 0,    "conversion": 0 },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            { "label": "Подписчики", "value": "1 354 → 1 385 (+31)" },
            { "label": "Лиды ВК / Юла", "value": "115 (ВК 96 + Юла 19)" },
            { "label": "Динамика лидов", "value": "77 → 115 (+38, +49%)" },
            { "label": "Расход", "value": "ВК 31 200 ₽ · Юла 3 363 ₽" },
            { "label": "Цена лида", "value": "ВК 325 ₽ · Юла 177 ₽" }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            { "label": "Подписчики", "value": "—" },
            { "label": "Охват", "value": "—" },
            { "label": "ER", "value": "—" },
            { "label": "Реклама", "value": "⏸ приостановлена" },
            { "label": "Причина", "value": "идёт найм SMM-специалиста" }
          ]
        }
      ],
      "tg": { "value": null, "sub": "пакеты", "details": [] }
    },
    {
      "label": "14–20 сентября",
      "avito": {
        "leads": 4675,
        "plan": 3420,
        "planNote": null,
        "cpl": 70,
        "cplManual": true,
        "cplNote": "средний, задан Дарьей 23.09",
        "budget": 238618
      },
      "vk": 127,
      "yula": 16,
      "vkyulaNote": "ВК и Юла за 14.09–22.09",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "1474",
        "sub": "Урбан 336 · ЧЛБ+КЗН 508 · ВкусВилл 428 · Ростикс 202",
        "notes": [
          "↑ CPL Урбан 80 → 128 ₽: объявления вернули в поиск, лиды 104 → 336",
          "↑ CPL ЧЛБ+КЗН 94 → 108 ₽ при росте лидов 422 → 508",
          "↓ CPL ВкусВилл 93 → 81 ₽ при росте 205 → 428 лидов, план поднят 150 → 300",
          "Ростикс: расход 1 776 → 28 282 ₽, лид 140 ₽ — прошлая неделя была ошибкой в расходе"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "CPL Авито 62 → 51 ₽ (−18%), план ОПИ 3 420 выполнен на 137%",
          "text": "4 675 лидов против 5 811 неделей раньше (−20%) при расходе 362 641 → 238 618 ₽ (−34%). Бюджет сократился сильнее объёма, поэтому лид подешевел. Все восемь проектов ОПИ выше плана. Просели ЛЕНТА КРД 812 → 372 (план снижен с 450 до 350), МАГНИТ КРД 343 → 201 и Курьеры 575 → 399. Единственный рост — ЛЕНТА МСК 924 → 1 020 (+10%)."
        },
        {
          "type": "success",
          "title": "ДРС: 847 → 1 474 лидов (+74%), план 894 выполнен на 165%",
          "text": "Урбан Дикси вернули в поиск: 104 → 336 лидов, расход 8 355 → 43 069 ₽. ВкусВилл 205 → 428 при плане, поднятом со 150 до 300. Ростикс 116 → 202, Монетка ЧЛБ 144 → 267 при плане 200. Расход ДРС 68 919 → 160 785 ₽ (+133%), лид подорожал 81 → 109 ₽. Ниже плана только Пятёрочка КЗН — 6 из 7."
        },
        {
          "type": "warning",
          "title": "Инвентаризация: расход −51% при лидах −16%, по расходу лид 32 ₽",
          "text": "2 522 лида за 80 384 ₽ против 2 993 за 163 709 ₽ неделей раньше. В колонке «Стоимость лида» стоит 72 ₽, по расходу выходит 32 ₽ — проверить, полностью ли внесён расход за неделю. Проект дал 54% лидов ОПИ при 34% бюджета."
        },
        {
          "type": "success",
          "title": "Конверсия ОПИ 0,7% → 2,9%, ДРС 27,0% → 28,3%",
          "text": "У Даниила 142 вышедших на 4 675 лидов против 22 неделей раньше — по уточнению Дани от 23.09: Инвентаризация 91, Курьеры 15, ЛЕНТА МСК 17, ЮФО 15 (разнесены на МАГНИТ КРД 5 и ЛЕНТА КРД 10 пропорционально лидам), ЛЕНТА ЧЛБ 3. Инвентаризация: 91 из 2 522 (3,6%) против 8 из 2 993; Курьеры 15 из 399 (3,8%). У Дианы 188 вышедших: лидеры Пятёрочка КЗН 4 из 6 (66,7%), Пятёрочка ЧЛБ 11 из 21 (52,4%) и Табыш ЧЛБ 36 из 73 (49,3%), Монетка 88 из 267 (33,0%). Слабые по выходам ВкусВилл 2 из 428 и Ростикс 3 из 202."
        },
        {
          "type": "success",
          "title": "ВК и Юла: 143 лида против 115 неделей раньше (+24%)",
          "text": "ВК дал 127 лидов, лид по 495 ₽ (расход 62 865 ₽): у Даниила 104 лида, у Дианы 23. Юла — 16 лидов по 370 ₽ (расход 5 920 ₽): 5 у Даниила, 11 у Дианы. Цена лида задана как средняя 23.09."
        },
        {
          "type": "success",
          "title": "Подписчики ВК 1 385 → 1 419",
          "text": "Прирост базы +34 за неделю. Это лучший результат за месяц: неделей раньше было +31, до этого +10 и +28."
        }
      ],
      "projects": [
        { "name": "МАГНИТ КРД", "plan": 150, "fact": 201, "cpl": 76, "hidden": false },
        { "name": "ЛЕНТА КРД", "plan": 350, "fact": 372, "cpl": 70, "hidden": false },
        { "name": "ЛЕНТА КЗН", "plan": 80, "fact": 102, "cpl": 69, "hidden": false },
        { "name": "ЛЕНТА МСК", "plan": 500, "fact": 1020, "cpl": 70, "hidden": false },
        { "name": "ЛЕНТА ЧЛБ", "plan": 20, "fact": 38, "cpl": 73, "hidden": false },
        { "name": "Курьеры", "plan": 300, "fact": 399, "cpl": 77, "hidden": false },
        { "name": "Инвентаризация", "plan": 2000, "fact": 2522, "cpl": 72, "hidden": false },
        { "name": "Гравис", "plan": 20, "fact": 21, "cpl": 83, "hidden": false }
      ],
      "urban":   { "leads": 336, "cpl": 128, "spend": 43069, "adapted": 12,   "conversion": 3.57 },
      "chlbkzn": { "leads": 508, "cpl": 108, "spend": 54728, "adapted": 171,  "conversion": 33.66 },
      "msk":     { "leads": 428, "cpl": 81,  "spend": 34706, "adapted": 2,    "conversion": 0.47 },
      "rostiks": { "leads": 202, "cpl": 140, "spend": 28282, "adapted": 3,    "conversion": 1.49 },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            { "label": "Подписчики", "value": "1 385 → 1 419 (+34)" },
            { "label": "Лиды ВК / Юла", "value": "143 (ВК 127 + Юла 16)" },
            { "label": "Динамика лидов", "value": "115 → 143 (+28, +24%)" },
            { "label": "Расход", "value": "ВК 62 865 ₽ · Юла 5 920 ₽" },
            { "label": "Цена лида", "value": "ВК 495 ₽ · Юла 370 ₽" }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            { "label": "Подписчики", "value": "—" },
            { "label": "Охват", "value": "—" },
            { "label": "ER", "value": "—" },
            { "label": "Реклама", "value": "⏸ приостановлена" },
            { "label": "Причина", "value": "идёт найм SMM-специалиста" }
          ]
        }
      ],
      "tg": { "value": null, "sub": "пакеты", "details": [] }
    },
    {
      "label": "21–27 сентября",
      "avito": {
        "leads": 4996,
        "plan": 4640,
        "planNote": null,
        "cpl": 66,
        "budget": 330642
      },
      "vk": 67,
      "yula": 26,
      "vkyulaNote": "ВК и Юла за 21–28.09, данные Дарьи",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "1266",
        "sub": "Урбан 42 · ЧЛБ+КЗН 546 · ВкусВилл 441 · Ростикс 237",
        "notes": [
          "↓ Урбан 336 → 42 лида, расход 43 069 → 2 969 ₽, CPL 128 → 71 ₽",
          "↑ CPL ЧЛБ+КЗН 108 → 111 ₽, лиды 508 → 546",
          "↑ CPL ВкусВилл 81 → 86 ₽, лиды 428 → 441",
          "↓ CPL Ростикс 140 → 67 ₽: расход 28 282 → 15 874 ₽ при росте лидов 202 → 237"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "Авито ОПИ: 4 675 → 4 996 лидов (+7%), план поднят до 4 640 и выполнен на 108%",
          "text": "План вырос на 36% (3 420 → 4 640): МАГНИТ КРД 150 → 300, ЛЕНТА КРД 350 → 850, ЛЕНТА МСК 500 → 750, Курьеры 300 → 600. Все восемь проектов выше плана, но запас минимальный: ЛЕНТА МСК 102%, ЛЕНТА КРД 104%, Инвентаризация 106%. Расход 238 618 → 330 642 ₽ (+39%), лид по расходу 51 → 66 ₽."
        },
        {
          "type": "success",
          "title": "ДРС: 1 474 → 1 266 лидов (−14%) при расходе −27%, CPL 109 → 92 ₽",
          "text": "Урбан Дикси 336 → 42 лида при расходе 43 069 → 2 969 ₽ (цифры в таблице исправлены после 30.09, план снижен до 35). Ростикс 202 → 237 при расходе 28 282 → 15 874 ₽ (лид 140 → 67 ₽). Табыш КЗН 76 → 117 при плане, поднятом до 100, Пятёрочка ЧЛБ 21 → 46. План 989 выполнен на 128%. Ниже плана: Лента КЗН 6 из 12, Пятёрочка КЗН 5 из 7, Монетка ЧЛБ 198 из 200."
        },
        {
          "type": "warning",
          "title": "Курьеры и Инвентаризация: расход +84% и +33%, ЛЕНТА МСК −25% лидов",
          "text": "Курьеры 46 851 → 86 184 ₽ при лидах 399 → 710, лид по расходу 117 → 121 ₽. Инвентаризация 80 384 → 106 571 ₽ при лидах 2 522 → 2 113 (−16%), лид по расходу 32 → 50 ₽. ЛЕНТА МСК 1 020 → 764 при плане, поднятом до 750, — выполнен на 102%."
        },
        {
          "type": "success",
          "title": "Вышедшие ОПИ по табелю Дани: 172 вышедших, 33 адаптированных; конверсия 2,9% → 4,8%",
          "text": "Инвентаризация 84 из 2 113 (4,0%) против 91 из 2 522 неделей раньше, Курьеры 17 из 710 (2,4%), ЛЕНТА МСК 15 из 764 (2,0%), ЛЕНТА ЧЛБ 8 из 51 (15,7%), ЛЕНТА КЗН 3 из 89, ЮФО 18 (разнесены на МАГНИТ КРД 5 и ЛЕНТА КРД 13 пропорционально лидам). Ещё 25 вышедших вне Авито-проектов недели — Санкт-Петербург 7 и Магнит сборка (Москва) 18 — учтены в итоге по Даниилу, но не в строках проектов. Гравис 2 из 25 (8,0%). Адаптированных 33: Инвентаризация 2, Москва 7, СПб 5, ЮФО 9, Курьеры 5, ЧЛБ 3, КЗН 1, Магнит сборка 1. У Дианы заполнено всё: Пятёрочка КЗН 4 из 5, Пятёрочка ЧЛБ 26 из 46 (56,5%), Лента ЧЛБ 15 из 68 (22,1%), Табыш ЧЛБ 18 из 106 (17,0%), Урбан 7 из 42 (16,7%), Монетка ЧЛБ 14 из 198 (7,1%) против 88 неделей раньше, ВкусВилл 2 из 441, Лента КЗН и Ростикс — 0."
        },
        {
          "type": "warning",
          "title": "ВК: 127 → 67 лидов (−60, −47%), лид 495 → 699 ₽",
          "text": "Даниил 104 → 55 лидов по 713 ₽ (расход 39 269 ₽). Диана 23 → 12 по 629 ₽ (7 548 ₽). Юла выросла 16 → 26 (+10): Даниил 10 по 342 ₽, Диана 16 по 333 ₽. ВК и Юла вместе 93 против 143 (−50, −35%)."
        },
        {
          "type": "success",
          "title": "Подписчики ВК 1 419 → 1 437 (+18)",
          "text": "Прирост замедлился: +18 против +34 неделей раньше и +31 до этого."
        }
      ],
      "projects": [
        { "name": "МАГНИТ КРД", "plan": 300, "fact": 359, "cpl": 78, "hidden": false },
        { "name": "ЛЕНТА КРД", "plan": 850, "fact": 885, "cpl": 72, "hidden": false },
        { "name": "ЛЕНТА КЗН", "plan": 80, "fact": 89, "cpl": 68, "hidden": false },
        { "name": "ЛЕНТА МСК", "plan": 750, "fact": 764, "cpl": 75, "hidden": false },
        { "name": "ЛЕНТА ЧЛБ", "plan": 40, "fact": 51, "cpl": 76, "hidden": false },
        { "name": "Курьеры", "plan": 600, "fact": 710, "cpl": 81, "hidden": false },
        { "name": "Инвентаризация", "plan": 2000, "fact": 2113, "cpl": 76, "hidden": false },
        { "name": "Гравис", "plan": 20, "fact": 25, "cpl": 76, "hidden": false }
      ],
      "urban":   { "leads": 42,  "cpl": 71,  "spend": 2969,  "adapted": 7,    "conversion": 16.67 },
      "chlbkzn": { "leads": 546, "cpl": 111, "spend": 60472, "adapted": 82,   "conversion": 15.02 },
      "msk":     { "leads": 441, "cpl": 86,  "spend": 37778, "adapted": 2,    "conversion": 0.45 },
      "rostiks": { "leads": 237, "cpl": 67,  "spend": 15874, "adapted": 0,    "conversion": 0 },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            { "label": "Подписчики", "value": "1 419 → 1 437 (+18)" },
            { "label": "Лиды ВК / Юла", "value": "93 (ВК 67 + Юла 26)" },
            { "label": "Динамика лидов", "value": "143 → 93 (−50, −35%)" },
            { "label": "Расход", "value": "ВК 46 817 ₽ · Юла 8 740 ₽" },
            { "label": "Цена лида", "value": "ВК 699 ₽ · Юла 336 ₽" }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            { "label": "Подписчики", "value": "290 → 290 (±0)" },
            { "label": "Охват", "value": "постов не было" },
            { "label": "ER", "value": "—" },
            { "label": "Реклама", "value": "⏸ приостановлена" },
            { "label": "Причина", "value": "идёт найм SMM-специалиста" }
          ]
        }
      ],
      "tg": { "value": null, "sub": "пакеты", "details": [] }
    },
    {
      "label": "28 сентября–4 октября",
      "avito": {
        "leads": 5209,
        "plan": 4890,
        "planNote": null,
        "cpl": 51,
        "budget": 263498
      },
      "vk": 92,
      "yula": 27,
      "vkyulaNote": "ВК, Юла и Директ за 28.09–06.10, данные Дарьи",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "738",
        "sub": "Урбан 48 · ЧЛБ+КЗН 690 · ВкусВилл и Ростикс в таблице нет",
        "notes": [
          "↑ CPL Урбан 71 → 105 ₽, лиды 42 → 48 при плане 50",
          "↓ CPL ЧЛБ+КЗН 111 → 79 ₽ при росте лидов 546 → 690",
          "ВкусВилл (441) и Ростикс (237) в таблице недели отсутствуют"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "Авито ОПИ: 4 996 → 5 209 лидов (+4%) при расходе −20%, CPL 66 → 51 ₽",
          "text": "План 4 890 выполнен на 107%. Инвентаризация 2 113 → 4 191 лид (план поднят с 2 000 до 4 000) при расходе 106 571 → 110 327 ₽ — лид по расходу 50 → 26 ₽, проект дал 80% лидов ОПИ при 42% бюджета. Таблоджикс МСК — новый проект: 53 лида при плане 50, 7 287 ₽."
        },
        {
          "type": "warning",
          "title": "Краснодар и Курьеры просели: ЛЕНТА КРД 885 → 216, МАГНИТ КРД 359 → 125, Курьеры 710 → 485",
          "text": "Планы снижены: ЛЕНТА КРД 850 → 200, МАГНИТ КРД 300 → 110, Курьеры 600 → 400 — по плану все три выполнены. Курьеры при этом подорожали: расход 86 184 → 89 126 ₽ при лидах −32%, лид по расходу 121 → 184 ₽. ЛЕНТА МСК из таблицы недели убрана (неделей раньше 764 лида). Ниже плана ЛЕНТА ЧЛБ 39 из 40 и Гравис 8 из 10."
        },
        {
          "type": "warning",
          "title": "ДРС: 1 266 → 738 лидов (−42%) — без ВкусВилла и Ростикса, CPL 92 → 81 ₽",
          "text": "ВкусВилла (441) и Ростикса (237) в таблице недели нет. По остальным проектам рост 588 → 738 (+26%): Монетка ЧЛБ 198 → 261 (план 250), Табыш КЗН 117 → 180 (план 150), Лента ЧЛБ 68 → 97 (план 100), Пятёрочка ЧЛБ 46 → 57. Урбан 42 → 48 при плане 50. План 699 выполнен на 106%, расход 117 093 → 59 602 ₽ (−49%). Ниже плана: Урбан 48 из 50, Лента ЧЛБ 97 из 100, Лента КЗН 6 из 12, Пятёрочка КЗН 3 из 7."
        },
        {
          "type": "warning",
          "title": "Вышедшие: Диана 97 (конверсия 7,2% → 13,1%), Даниил 106 по табелю (2,9% → 1,8%)",
          "text": "ДРС заполнен полностью: Лента КЗН 5 из 6, Пятёрочка КЗН 2 из 3, Пятёрочка ЧЛБ 25 из 57 (43,9%), Монетка 29 из 261 (11,1%), Табыш ЧЛБ 14 из 86 (16,3%), Урбан 7 из 48 (14,6%), Лента ЧЛБ 8 из 97, Табыш КЗН 7 из 180. Стоимость вышедшего у Дианы 1 287 → 614 ₽. ОПИ по табелю Дани от 07.10: Инвентаризация 54 из 4 191 (1,3%) против 91 из 2 113 неделей раньше, Курьеры 13 из 485, ЮФО 17 (разнесены на МАГНИТ КРД 6 и ЛЕНТА КРД 11 пропорционально лидам), Москва 11 (Таблоджикс МСК 4, остальные 7 — вне Авито-проектов недели, ЛЕНТЫ МСК в таблице нет), ЧЛБ 3, КЗН 3; СПб 5 — вне Авито-проектов, учтены только в итоге. Гравис 0. Стоимость вышедшего у Даниила 2 249 → 2 803 ₽."
        },
        {
          "type": "success",
          "title": "Яндекс Директ: 22 лида по 629 ₽ (13 838 ₽) за 28.09–06.10",
          "text": "Первая неделя Директа на дашборде. Лид сопоставим с ВК (556 ₽) и Юлой (511 ₽). Канал Даниила (ОПИ)."
        },
        {
          "type": "warning",
          "title": "Юла: лид 336 → 511 ₽, расход 8 740 → 13 797 ₽ при лидах 26 → 27",
          "text": "Расход вырос на 58% при том же числе лидов. Даниил: 17 лидов за 8 687 ₽ против 10 за 3 420 ₽ неделей раньше. Диана: 10 лидов за 5 110 ₽ против 16 за 5 320 ₽. Цена лида у обоих клиентов — 511 ₽."
        },
        {
          "type": "success",
          "title": "ВК: 67 → 92 лида (+25, +37%), лид 699 → 556 ₽",
          "text": "Даниил 55 → 67 лидов по 593 ₽ (расход 38 447 ₽), Диана 12 → 25 по 507 ₽ (12 675 ₽). ВК и Юла вместе 119 против 93 неделей раньше (+26, +28%), расход 55 557 → 64 919 ₽ (+17%)."
        },
        {
          "type": "success",
          "title": "Подписчики ВК 1 437 → 1 474 (+37)",
          "text": "Лучший прирост с начала сентября: +37 против +18 неделей раньше, +34 и +31 до этого."
        }
      ],
      "projects": [
        { "name": "МАГНИТ КРД", "plan": 110, "fact": 125, "cpl": 79, "hidden": false },
        { "name": "ЛЕНТА КРД", "plan": 200, "fact": 216, "cpl": 70, "hidden": false },
        { "name": "ЛЕНТА КЗН", "plan": 80, "fact": 92, "cpl": 70, "hidden": false },
        { "name": "ЛЕНТА ЧЛБ", "plan": 40, "fact": 39, "cpl": 72, "hidden": false },
        { "name": "Курьеры", "plan": 400, "fact": 485, "cpl": 79, "hidden": false },
        { "name": "Инвентаризация", "plan": 4000, "fact": 4191, "cpl": 71, "hidden": false },
        { "name": "Гравис", "plan": 10, "fact": 8, "cpl": 76, "hidden": false },
        { "name": "Таблоджикс МСК", "plan": 50, "fact": 53, "cpl": 70, "hidden": false }
      ],
      "urban":   { "leads": 48,  "cpl": 105, "spend": 5060,  "adapted": 7,    "conversion": 14.58 },
      "chlbkzn": { "leads": 690, "cpl": 79,  "spend": 54542, "adapted": 90,   "conversion": 13.04 },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            { "label": "Подписчики", "value": "1 437 → 1 474 (+37)" },
            { "label": "Лиды ВК / Юла", "value": "119 (ВК 92 + Юла 27)" },
            { "label": "Динамика лидов", "value": "93 → 119 (+26, +28%)" },
            { "label": "Расход", "value": "ВК 51 122 ₽ · Юла 13 797 ₽" },
            { "label": "Цена лида", "value": "ВК 556 ₽ · Юла 511 ₽" }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            { "label": "Подписчики", "value": "290 → 290 (±0)" },
            { "label": "Охват", "value": "постов не было" },
            { "label": "ER", "value": "—" },
            { "label": "Реклама", "value": "⏸ приостановлена" },
            { "label": "Причина", "value": "идёт найм SMM-специалиста" }
          ]
        }
      ],
      "tg": { "value": null, "sub": "пакеты", "details": [] }
    },
    {
      "label": "5–11 октября",
      "avito": {
        "leads": 3576,
        "plan": 3255,
        "planNote": null,
        "cpl": 86,
        "budget": 306817
      },
      "vk": 92,
      "yula": 24,
      "vkyulaNote": "ВК, Юла и Директ за 05.10–11.10, данные Дарьи",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "697",
        "sub": "Урбан 37 · ЧЛБ+КЗН 524 · Лента КРД 91 · Лента СПБ 45 · Монетка ЧЛБ на паузе",
        "notes": [
          "↓ Урбан 48 → 37 лидов, расход 5 060 → 3 484 ₽, CPL 105 → 94 ₽",
          "↑ CPL ЧЛБ+КЗН 79 → 106 ₽, лиды 690 → 524 — Монетка ЧЛБ в неделе с нулевым планом",
          "Новые проекты ДРС: Лента КРД 91 лид (план 100, 12 вышедших), Лента СПБ 45 (план 50, 10 вышедших)"
        ]
      },
      "alerts": [
        {
          "type": "warning",
          "title": "Авито ОПИ: 5 209 → 3 576 лидов (−31%) при расходе +16%, CPL 51 → 86 ₽",
          "text": "План снижен 4 890 → 3 255 и выполнен на 110%. Инвентаризация 4 191 → 1 866 (план 4 000 → 1 700) при расходе 110 327 → 128 682 ₽ — лид по расходу 26 → 69 ₽. Курьеры 485 → 940 (план 400 → 900), лид по расходу 184 → 134 ₽. МАГНИТ КРД 125 → 270, ЛЕНТА КРД 216 → 320, ЛЕНТА КЗН 92 → 115, ЛЕНТА ЧЛБ 39 → 61. Таблоджикса в неделе нет. Ниже плана только Гравис 4 из 5."
        },
        {
          "type": "warning",
          "title": "ДРС: 738 → 697 лидов (−6%) при расходе +21%, CPL 81 → 104 ₽",
          "text": "Монетка ЧЛБ в неделе с нулевым планом (неделей раньше 261 лид), зато добавились Лента КРД 91 и Лента СПБ 45. По остальным проектам рост 477 → 561 (+18%): Лента КЗН 6 → 45 (план 12 → 40), Пятёрочка КЗН 3 → 47 (план 7 → 40), Пятёрочка ЧЛБ 57 → 79 (план 50 → 80). Урбан 48 → 37, Табыш КЗН 180 → 168. План 675 выполнен на 103%, расход 59 602 → 72 178 ₽. Ниже плана: Лента ЧЛБ 98 из 100, Пятёрочка ЧЛБ 79 из 80, Лента КРД 91 из 100, Лента СПБ 45 из 50."
        },
        {
          "type": "warning",
          "title": "Вышедшие: Диана 75 (конверсия 13,1% → 10,8%), Даниил 114 по табелю (1,8% → 2,7%)",
          "text": "ДРС заполнен полностью: Лента СПБ 10 из 45 (22,2%), Урбан 7 из 37 (18,9%), Лента КЗН 7 из 45 (15,6%), Табыш ЧЛБ 13 из 87 (14,9%), Лента КРД 12 из 91, Пятёрочка ЧЛБ 10 из 79, Пятёрочка КЗН 4 из 47, Табыш КЗН 8 из 168 (4,8%), Лента ЧЛБ 4 из 98 (4,1%). Стоимость вышедшего у Дианы 614 → 962 ₽. ОПИ по табелю Дани: Инвентаризация 61 из 1 866 (3,3%), Курьеры 13 из 940, ЮФО 17 (МАГНИТ КРД 8 и ЛЕНТА КРД 9 пропорционально лидам), ЧЛБ 3, КЗН 3; Москва 12 и СПб 5 — проектов в таблице недели нет, учтены только в итоге. Гравис без данных. Стоимость вышедшего у Даниила 2 803 → 3 147 ₽."
        },
        {
          "type": "success",
          "title": "Юла: лид 511 → 76 ₽, расход 13 797 → 1 824 ₽ при лидах 27 → 24",
          "text": "Даниил: 14 лидов за 1 064 ₽ против 17 за 8 687 ₽ неделей раньше. Диана: 10 лидов за 760 ₽ против 10 за 5 110 ₽. Цена лида у обоих клиентов — 76 ₽ по данным на 12.10."
        },
        {
          "type": "success",
          "title": "ВК: 92 → 92 лида (±0), лид 556 → 509 ₽",
          "text": "Даниил 67 → 67 лидов по 483 ₽ (расход 32 361 ₽), Диана 25 → 25 по 580 ₽ (14 491 ₽). ВК и Юла вместе 116 против 119 неделей раньше (−3, −3%), расход 64 919 → 48 676 ₽ (−25%)."
        },
        {
          "type": "success",
          "title": "Яндекс Директ: 31 лид по 570 ₽ (17 670 ₽), неделей раньше 22 по 629 ₽",
          "text": "Лидов +9 (+41%), цена лида ниже на 59 ₽. Расход пересчитан от заданной цены лида. Канал Даниила (ОПИ)."
        },
        {
          "type": "success",
          "title": "Подписчики ВК 1 474 → 1 541 (+67)",
          "text": "Рекордный прирост: +67 против +37 неделей раньше и +18 до этого."
        }
      ],
      "projects": [
        { "name": "МАГНИТ КРД", "plan": 200, "fact": 270, "cpl": 80, "hidden": false },
        { "name": "ЛЕНТА КРД", "plan": 300, "fact": 320, "cpl": 70, "hidden": false },
        { "name": "ЛЕНТА КЗН", "plan": 90, "fact": 115, "cpl": 67, "hidden": false },
        { "name": "ЛЕНТА ЧЛБ", "plan": 60, "fact": 61, "cpl": 72, "hidden": false },
        { "name": "Курьеры", "plan": 900, "fact": 940, "cpl": 86, "hidden": false },
        { "name": "Инвентаризация", "plan": 1700, "fact": 1866, "cpl": 78, "hidden": false },
        { "name": "Гравис", "plan": 5, "fact": 4, "cpl": 70, "hidden": false }
      ],
      "urban":   { "leads": 37,  "cpl": 94,  "spend": 3484,  "adapted": 7,    "conversion": 18.92 },
      "chlbkzn": { "leads": 524, "cpl": 106, "spend": 55706, "adapted": 46,   "conversion": 8.78 },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            { "label": "Подписчики", "value": "1 474 → 1 541 (+67)" },
            { "label": "Лиды ВК / Юла", "value": "116 (ВК 92 + Юла 24)" },
            { "label": "Динамика лидов", "value": "119 → 116 (−3, −3%)" },
            { "label": "Расход", "value": "ВК 46 852 ₽ · Юла 1 824 ₽" },
            { "label": "Цена лида", "value": "ВК 509 ₽ · Юла 76 ₽" }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            { "label": "Подписчики", "value": "290 → 289 (−1)" },
            { "label": "Охват", "value": "постов не было" },
            { "label": "ER", "value": "—" },
            { "label": "Реклама", "value": "⏸ приостановлена" },
            { "label": "Причина", "value": "идёт найм SMM-специалиста" }
          ]
        }
      ],
      "tg": { "value": null, "sub": "пакеты", "details": [] }
    },
    {
      "label": "12–18 октября",
      "avito": {
        "leads": 3411,
        "plan": 2970,
        "planNote": null,
        "cpl": 80,
        "budget": 273969
      },
      "vk": 72,
      "yula": 18,
      "vkyulaNote": "ВК, Юла и Директ за 12.10–18.10, данные Дарьи",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "498",
        "sub": "Урбан 34 · ЧЛБ+КЗН 378 · Лента КРД 77 · Лента СПБ 9",
        "notes": [
          "↑ CPL Урбан 94 → 96 ₽, лиды 37 → 34",
          "↑ CPL ЧЛБ+КЗН 106 → 132 ₽, лиды 524 → 378",
          "Лента КРД 91 → 77 (план 70), Лента СПБ 45 → 9 (план 10)"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "Авито ОПИ: план 2 970 выполнен на 115%, CPL 86 → 80 ₽",
          "text": "3 576 → 3 411 лидов (−5%) при расходе 306 817 → 273 969 ₽ (−11%). Инвентаризация 1 866 → 2 348 при плане 2 000, расход +45% (128 682 → 186 447 ₽), лид по расходу 69 → 79 ₽. МАГНИТ КРД 270 → 360 при плане 300, расход вдвое — 16 324 → 32 665 ₽. Курьеры 940 → 530 при плане, сниженном с 900 до 445, лид по расходу 134 → 75 ₽. Ниже плана: ЛЕНТА КРД 93 из 150, ЛЕНТА ЧЛБ 16 из 20."
        },
        {
          "type": "warning",
          "title": "ДРС: 697 → 498 лидов (−29%), план 485 выполнен на 103%, CPL 104 → 123 ₽",
          "text": "План снижен 675 → 485. Ниже плана: Лента ЧЛБ 67 из 100, Пятёрочка КЗН 8 из 10, Лента СПБ 9 из 10, Урбан 34 из 35. Выросли Лента КЗН 45 → 90 и Табыш ЧЛБ 87 → 121. Табыш КЗН 168 → 33, Лента СПБ 45 → 9 и Пятёрочка КЗН 47 → 8 — планы по ним снижены до 30, 10 и 10. Расход 72 178 → 61 473 ₽ (−15%)."
        },
        {
          "type": "warning",
          "title": "Вышедшие: Диана 21 (конверсия 5,9%, идёт сбор информации), Даниил 111 по табелю (2,7% → 2,8%)",
          "text": "ДРС заполнен полностью: Урбан 6 из 34 (17,6%), Пятёрочка КЗН 1 из 8, Табыш ЧЛБ 10 из 121 (8,3%), Табыш КЗН 1 из 33, Лента КЗН 2 из 90, Лента ЧЛБ 1 из 67; по Пятёрочке ЧЛБ, Ленте КРД и Ленте СПБ данных пока нет. Стоимость вышедшего у Дианы 2 160 ₽. ОПИ по табелю Дани: Инвентаризация 65 из 2 348 (2,8%), Курьеры 13 из 530, ЮФО 11 (МАГНИТ КРД 9 и ЛЕНТА КРД 2 пропорционально лидам), ЧЛБ 4 из 16, КЗН 3 из 58, Гравис 1 из 6; Москва 11 и СПб 3 — проектов в таблице недели нет, учтены только в итоге. Стоимость вышедшего у Даниила 3 147 → 2 824 ₽."
        },
        {
          "type": "warning",
          "title": "Авито за неделю — по выгрузке аналитики Авито",
          "text": "Факт — контакты по объявлениям, расход — платные отклики плюс доля общих расходов кабинета. По части проектов цифры расходятся с ручной вкладкой таблицы. Урбан и Гравис в выгрузке не сопоставлены — взяты из таблицы. Лента КЗН, Пятёрочка КЗН, Лента КРД и Лента СПБ в ДРС с таблицей совпали."
        },
        {
          "type": "warning",
          "title": "Яндекс Директ: 25 лидов по 550 ₽ (13 750 ₽), неделей раньше 31 по 570 ₽",
          "text": "Лидов −6, цена лида ниже на 20 ₽, расход 17 670 → 13 750 ₽ (−22%). Расход пересчитан от заданной цены лида. Канал Даниила (ОПИ)."
        },
        {
          "type": "warning",
          "title": "ВК: 92 → 72 лида (−20, −22%), лид 509 → 523 ₽",
          "text": "Даниил 67 → 47 лидов по 520 ₽ (расход 24 461 ₽), Диана 25 → 25 по 528 ₽ (13 212 ₽). ВК и Юла вместе 90 против 116 неделей раньше (−26, −22%), расход 48 676 → 46 537 ₽ (−4%)."
        },
        {
          "type": "warning",
          "title": "Юла: 24 → 18 лидов (−6), лид 76 → 492 ₽",
          "text": "Даниил 11 лидов за 5 417 ₽ против 14 за 1 064 ₽ неделей раньше, Диана 7 за 3 447 ₽ против 10 за 760 ₽. Цена лида у обоих — 492 ₽. Расход прошлой недели на 12.10 был внесён не полностью, поэтому часть скачка цены — учётная."
        },
        {
          "type": "success",
          "title": "Подписчики ВК 1 546 → 1 575 (+29)",
          "text": "Прирост замедлился: +29 против +67 неделей раньше и +37 до этого."
        },
        {
          "type": "warning",
          "title": "Telegram: 289 → 287 (−2), с 27 августа один пост",
          "text": "В канале @vresourse с 27 августа вышла одна публикация — 14 октября, 64 просмотра (22% подписчиков), 1 реакция. Без публикаций канал теряет аудиторию: 296 подписчиков на 2 сентября, 287 на 21 октября (−9)."
        }
      ],
      "projects": [
        { "name": "МАГНИТ КРД", "plan": 300, "fact": 360, "cpl": 91, "hidden": false },
        { "name": "ЛЕНТА КРД", "plan": 150, "fact": 93, "cpl": 86, "hidden": false },
        { "name": "ЛЕНТА КЗН", "plan": 50, "fact": 58, "cpl": 84, "hidden": false },
        { "name": "ЛЕНТА ЧЛБ", "plan": 20, "fact": 16, "cpl": 92, "hidden": false },
        { "name": "Курьеры", "plan": 445, "fact": 530, "cpl": 75, "hidden": false },
        { "name": "Инвентаризация", "plan": 2000, "fact": 2348, "cpl": 79, "hidden": false },
        { "name": "Гравис", "plan": 5, "fact": 6, "cpl": 108, "hidden": false }
      ],
      "urban":   { "leads": 34,  "cpl": 96,  "spend": 3275,  "adapted": 6,    "conversion": 17.65 },
      "chlbkzn": { "leads": 378, "cpl": 132, "spend": 49921, "adapted": 15,   "conversion": 3.97 },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            { "label": "Подписчики", "value": "1 546 → 1 575 (+29)" },
            { "label": "Лиды ВК / Юла", "value": "90 (ВК 72 + Юла 18)" },
            { "label": "Динамика лидов", "value": "116 → 90 (−26, −22%)" },
            { "label": "Расход", "value": "ВК 37 673 ₽ · Юла 8 864 ₽" },
            { "label": "Цена лида", "value": "ВК 523 ₽ · Юла 492 ₽" }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            { "label": "Подписчики", "value": "289 → 287 (−2)" },
            { "label": "Охват", "value": "64 · 1 пост · 22% подписчиков" },
            { "label": "ER", "value": "1,6%" },
            { "label": "Реклама", "value": "⏸ приостановлена" },
            { "label": "Причина", "value": "идёт найм SMM-специалиста" }
          ]
        }
      ],
      "tg": { "value": null, "sub": "пакеты", "details": [] }
    },
    {
      "label": "19–25 октября",
      "avito": {
        "leads": 3148,
        "plan": 2985,
        "planNote": null,
        "cpl": 76,
        "budget": 240160
      },
      "vk": 68,
      "yula": 11,
      "vkyulaNote": "ВК, Юла и Директ за 19.10–28.10, данные Дарьи",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "1054",
        "sub": "Урбан 28 · ЧЛБ+КЗН 526 · Лента КРД 316 · Лента СПБ 104 · Верный 51 · Рэми 29",
        "notes": [
          "↑ CPL Урбан 96 → 213 ₽, лиды 34 → 28",
          "↓ CPL ЧЛБ+КЗН 132 → 119 ₽ при росте лидов 378 → 526",
          "Лента КРД 77 → 316 (план 300), Лента СПБ 9 → 104 (план 100)",
          "Новые проекты: Верный 51 (план 50), Рэми 29 (план 30)"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "Авито ОПИ: план 2 985 выполнен на 105%, CPL 80 → 76 ₽",
          "text": "3 411 → 3 148 лидов (−8%) при расходе 273 969 → 240 160 ₽ (−12%). Инвентаризация 2 348 → 1 989 при плане 2 000, расход 186 447 → 153 949 ₽. ЛЕНТА ЧЛБ 16 → 64 при плане 20. Новые проекты: Пирелли 66 (план 50), Магнит КЗН 45 (план 40), Пятёрочка ЧЛБ 19 (план 15), вернулся Таблоджикс МСК 16 (план 10). Ниже плана: Инвентаризация 1 989 из 2 000, ЛЕНТА КЗН 47 из 50."
        },
        {
          "type": "success",
          "title": "ДРС: 498 → 1 054 лида (+112%), план 960 выполнен на 110%, CPL 123 → 107 ₽",
          "text": "Лента КРД 77 → 316 и Лента СПБ 9 → 104 при поднятых планах (70 → 300 и 10 → 100), Табыш ЧЛБ 121 → 194, Пятёрочка ЧЛБ 59 → 124. Новые проекты Амины: Верный 51 (план 50) и Рэми 29 (план 30). Ниже плана: Урбан 28 из 30, Лента КЗН 58 из 60, Пятёрочка КЗН 4 из 10, Рэми 29 из 30. Расход 61 473 → 112 569 ₽ (+83%)."
        },
        {
          "type": "warning",
          "title": "Вышедшие: Диана 20 (конверсия 3,5%, идёт сбор информации), Даниил 92 (2,8% → 2,4%)",
          "text": "ДРС по списку вышедших: Урбан 6 из 28 (21,4%), Лента КЗН 3 из 58 (5,2%), Табыш КЗН 2 из 44 (4,5%), Рэми 1 из 29 (3,4%), Табыш ЧЛБ 5 из 194 (2,6%), Лента ЧЛБ 2 из 102 (2,0%), Пятёрочка ЧЛБ 1 из 124 (0,8%); по Пятёрочке КЗН, Ленте КРД, Ленте СПБ и Верному данных пока нет. Стоимость вышедшего у Дианы 3 498 ₽. ОПИ по табелю Дани: Инвентаризация 42 из 1 989 (2,1%), Курьеры 13 из 498 (2,6%), ЮФО 12 (МАГНИТ КРД 8 и ЛЕНТА КРД 4 пропорционально лидам), Пирелли 3 из 66 (4,5%), ЛЕНТА ЧЛБ 3 из 64, ЛЕНТА КЗН 1 из 47, Гравис 0; Москва 15 и СПб 3 учтены только в итоге. Стоимость вышедшего у Даниила 2 824 → 3 245 ₽."
        },
        {
          "type": "success",
          "title": "ВК: 72 → 68 лидов (−4, −6%), лид 523 → 407 ₽",
          "text": "Даниил 47 → 52 лида по 407 ₽ (расход 21 164 ₽), Диана 25 → 16 по 407 ₽ (6 512 ₽). ВК и Юла вместе 79 против 90 неделей раньше (−11, −12%), расход 46 537 → 32 175 ₽ (−31%)."
        },
        {
          "type": "warning",
          "title": "Юла: 18 → 11 лидов (−7), лид 492 → 409 ₽",
          "text": "Даниил 4 лида за 1 636 ₽ против 11 за 5 417 ₽ неделей раньше, Диана 7 за 2 863 ₽ против 7 за 3 447 ₽. Цена лида у обоих — 409 ₽."
        },
        {
          "type": "warning",
          "title": "Яндекс Директ: 25 → 14 лидов (−11), лид 550 → 541 ₽",
          "text": "Расход 13 750 → 7 577 ₽ (−45%). Канал Даниила (ОПИ)."
        },
        {
          "type": "success",
          "title": "Подписчики ВК 1 588 → 1 638 (+50)",
          "text": "+50 против +29 неделей раньше и +67 до этого."
        },
        {
          "type": "warning",
          "title": "Telegram: 287 → 286 (−1), за октябрь 1 пост",
          "text": "В октябре в @vresourse вышел один пост: 14 октября, 64 просмотра (22% подписчиков), 1 реакция. С начала сентября канал потерял 11 подписчиков: 296 → 285 на 27 октября."
        }
      ],
      "projects": [
        { "name": "МАГНИТ КРД", "plan": 250, "fact": 271, "cpl": 85, "hidden": false },
        { "name": "ЛЕНТА КРД", "plan": 100, "fact": 127, "cpl": 86, "hidden": false },
        { "name": "ЛЕНТА КЗН", "plan": 50, "fact": 47, "cpl": 75, "hidden": false },
        { "name": "ЛЕНТА ЧЛБ", "plan": 20, "fact": 64, "cpl": 74, "hidden": false },
        { "name": "Курьеры", "plan": 445, "fact": 498, "cpl": 87, "hidden": false },
        { "name": "Инвентаризация", "plan": 2000, "fact": 1989, "cpl": 73, "hidden": false },
        { "name": "Гравис", "plan": 5, "fact": 6, "cpl": 88, "hidden": false },
        { "name": "Пятёрочка ЧЛБ", "plan": 15, "fact": 19, "cpl": 63, "hidden": false },
        { "name": "Магнит КЗН", "plan": 40, "fact": 45, "cpl": 82, "hidden": false },
        { "name": "Пирелли", "plan": 50, "fact": 66, "cpl": 78, "hidden": false },
        { "name": "Таблоджикс МСК", "plan": 10, "fact": 16, "cpl": 110, "hidden": false }
      ],
      "urban":   { "leads": 28,  "cpl": 213, "spend": 5960,  "adapted": 6, "conversion": 21.43 },
      "chlbkzn": { "leads": 526, "cpl": 119, "spend": 62584, "adapted": 13, "conversion": 2.47 },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            { "label": "Подписчики", "value": "1 588 → 1 638 (+50)" },
            { "label": "Лиды ВК / Юла", "value": "79 (ВК 68 + Юла 11)" },
            { "label": "Динамика лидов", "value": "90 → 79 (−11, −12%)" },
            { "label": "Расход", "value": "ВК 27 676 ₽ · Юла 4 499 ₽" },
            { "label": "Цена лида", "value": "ВК 407 ₽ · Юла 409 ₽" }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            { "label": "Подписчики", "value": "287 → 286 (−1)" },
            { "label": "Публикации за октябрь", "value": "1 · 14 октября" },
            { "label": "Охват", "value": "64 · 22% подписчиков" },
            { "label": "Реклама", "value": "⏸ приостановлена" }
          ]
        },
        {
          "name": "✈ Страница компании Telegram",
          "platform": "команда компании",
          "stats": [
            { "label": "Подписчики за октябрь", "value": "123 → 126 (+3)" },
            { "label": "Публикации за октябрь", "value": "5 · 1, 5, 8, 22 и 28 октября" },
            { "label": "Просмотры за октябрь", "value": "476" },
            { "label": "Средний охват поста", "value": "95 · 75% подписчиков" }
          ]
        }
      ],
      "tg": { "value": null, "sub": "пакеты", "details": [] }
    },
    {
      "label": "26 октября–1 ноября",
      "avito": {
        "leads": 4402,
        "plan": 4035,
        "planNote": null,
        "cpl": 79,
        "budget": 348714
      },
      "vk": 25,
      "yula": 13,
      "vkyulaNote": "ВК, Юла и Директ за 26.10–03.11, данные Дарьи",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "1325",
        "sub": "Урбан 29 · ЧЛБ+КЗН 699 · Лента КРД 426 · Лента СПБ 106 · Верный 10 · Рэми 55",
        "notes": [
          "↓ CPL Урбан 213 → 108 ₽, лиды 28 → 29",
          "↓ CPL ЧЛБ+КЗН 119 → 81 ₽ при росте лидов 526 → 699",
          "Лента КРД 316 → 426 (план 400), Лента СПБ 104 → 106 (план 100)",
          "Рэми 29 → 55 (план 30), Верный 51 → 10 (план 10)"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "Авито ОПИ: план 4 035 выполнен на 109%, CPL 76 → 79 ₽",
          "text": "3 148 → 4 402 лида (+40%) при расходе 240 160 → 348 714 ₽ (+45%). Инвентаризация 1 989 → 3 189 при плане, поднятом до 3 000; расход 153 949 → 258 693 ₽. МАГНИТ КРД 187 при плане 100, ЛЕНТА КРД 288 при плане 250, Курьеры 541 при плане 500. Ниже плана: Гравис 3 из 5, Магнит КЗН 18 из 20, Пирелли 29 из 30."
        },
        {
          "type": "success",
          "title": "ДРС: 1 054 → 1 325 лидов (+26%), план 1 220 выполнен на 109%, CPL 107 → 80 ₽",
          "text": "Лента КРД 316 → 426 (план 400), Лента КЗН 58 → 212 (план 200), Табыш ЧЛБ 194 → 270 (план 250), Рэми 29 → 55 (план 30). Планы снижены: Пятёрочка ЧЛБ 124 → 51 (план 50), Верный 51 → 10 (план 10); Пятёрочка КЗН на неделе без плана. Ниже плана: Урбан 29 из 30. Расход 112 569 → 105 654 ₽ (−6%)."
        },
        {
          "type": "warning",
          "title": "Вышедшие: Диана 23 (3,5% → 1,7%), Даниил 104 по табелю (2,4% → 1,9%)",
          "text": "ДРС: Урбан 5 из 29 (17,2%), Пятёрочка ЧЛБ 4 из 51 (7,8%), Табыш ЧЛБ 11 из 270 (4,1%), Табыш КЗН 1 из 60 (1,7%), Лента КЗН 2 из 212 (0,9%); по Ленте ЧЛБ, Ленте КРД, Ленте СПБ, Верному и Рэми вышедших нет. Стоимость вышедшего у Дианы 3 498 → 4 594 ₽. ОПИ по табелю Дани: Инвентаризация 51 из 3 189 (1,6%), Курьеры 15 из 541 (2,8%), ЮФО 14 (МАГНИТ КРД 6 и ЛЕНТА КРД 8 пропорционально лидам), ЛЕНТА ЧЛБ 1 из 68, ЛЕНТА КЗН 1 из 50, Гравис 0; Москва 13, СПб 4 и Славич 5 учтены только в итоге. Стоимость вышедшего у Даниила 3 245 → 4 253 ₽."
        },
        {
          "type": "critical",
          "title": "ВК: 68 → 25 лидов (−43, −63%), лид 407 → 968 ₽",
          "text": "Даниил 52 → 17 лидов по 1 110 ₽ (расход 18 863 ₽), Диана 16 → 8 по 666 ₽ (5 332 ₽). ВК и Юла вместе 38 против 79 неделей раньше (−41, −52%), расход 32 175 → 38 699 ₽ (+20%)."
        },
        {
          "type": "critical",
          "title": "Юла: 11 → 13 лидов (+2), лид 409 → 1 116 ₽",
          "text": "Даниил 4 → 11 лидов за 12 273 ₽, Диана 7 → 2 за 2 231 ₽. Цена лида у обоих 1 116 ₽."
        },
        {
          "type": "success",
          "title": "Яндекс Директ: 14 → 53 лида (+39), лид 541 → 303 ₽",
          "text": "Расход 7 577 → 16 052 ₽ (+112%). Канал Даниила (ОПИ)."
        },
        {
          "type": "success",
          "title": "Подписчики ВК 1 626 → 1 682 (+56)",
          "text": "+56 против +50 неделей раньше и +29 до этого."
        },
        {
          "type": "warning",
          "title": "Telegram: 286 → 285 (−1), пост 30 октября",
          "text": "Пост 30 октября набрал 61 просмотр (21% подписчиков). За октябрь в @vresourse две публикации: 14 и 30 октября. С начала сентября канал потерял 11 подписчиков: 296 → 285."
        }
      ],
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 100,
          "fact": 187,
          "cpl": 75,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 250,
          "fact": 288,
          "cpl": 32,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 50,
          "fact": 50,
          "cpl": 84,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 60,
          "fact": 68,
          "cpl": 83,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 500,
          "fact": 541,
          "cpl": 94,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 3000,
          "fact": 3189,
          "cpl": 81,
          "hidden": false
        },
        {
          "name": "Гравис",
          "plan": 5,
          "fact": 3,
          "cpl": 94,
          "hidden": false
        },
        {
          "name": "Пятёрочка ЧЛБ",
          "plan": 10,
          "fact": 14,
          "cpl": 76,
          "hidden": false
        },
        {
          "name": "Магнит КЗН",
          "plan": 20,
          "fact": 18,
          "cpl": 83,
          "hidden": false
        },
        {
          "name": "Пирелли",
          "plan": 30,
          "fact": 29,
          "cpl": 75,
          "hidden": false
        },
        {
          "name": "Таблоджикс МСК",
          "plan": 10,
          "fact": 15,
          "cpl": 76,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 29,
        "cpl": 108,
        "spend": 3121,
        "adapted": 5,
        "conversion": 17.24
      },
      "chlbkzn": {
        "leads": 699,
        "cpl": 81,
        "spend": 56771,
        "adapted": 18,
        "conversion": 2.58
      },
      "social": [
      {
        "name": "💙 ВКонтакте",
        "platform": "таргет / сообщество",
        "stats": [
          {
            "label": "Подписчики",
            "value": "1 626 → 1 682 (+56)"
          },
          {
            "label": "Лиды ВК / Юла",
            "value": "38 (ВК 25 + Юла 13)"
          },
          {
            "label": "Динамика лидов",
            "value": "79 → 38 (−41, −52%)"
          },
          {
            "label": "Расход",
            "value": "ВК 24 195 ₽ · Юла 14 504 ₽"
          },
          {
            "label": "Цена лида",
            "value": "ВК 968 ₽ · Юла 1 116 ₽"
          }
        ]
      },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "286 → 285 (−1)"
            },
            {
              "label": "Охват",
              "value": "61 · 1 пост · 21% подписчиков"
            },
            {
              "label": "Публикации за октябрь",
              "value": "2 · 14 и 30 октября"
            },
            {
              "label": "Реклама",
              "value": "⏸ приостановлена"
            }
          ]
        },
        {
          "name": "✈ Страница компании Telegram",
          "platform": "команда компании",
          "stats": [
            {
              "label": "Подписчики за октябрь",
              "value": "123 → 126 (+3)"
            },
            {
              "label": "Публикации за октябрь",
              "value": "5 · 1, 5, 8, 22 и 28 октября"
            },
            {
              "label": "Просмотры за октябрь",
              "value": "476"
            },
            {
              "label": "Средний охват поста",
              "value": "95 · 75% подписчиков"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      }
    },
    {
      "label": "2–8 ноября",
      "avito": {
        "leads": 3147,
        "plan": 2866,
        "planNote": null,
        "cpl": 86,
        "budget": 271808
      },
      "vk": 35,
      "yula": 13,
      "vkyulaNote": "ВК, Юла и Директ по отчёту доп. каналов (таблица планов)",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "2031",
        "sub": "Урбан 54 · ЧЛБ+КЗН 835 · Лента КРД 698 · Лента СПБ 56 · Верный 14 · Рэми 68 · МСК ОБ 306",
        "notes": [
          "↑ CPL Урбан 108 → 145 ₽, лиды 29 → 54 (план 50)",
          "ЧЛБ+КЗН 699 → 835 лидов при той же цене 81 ₽",
          "Лента КРД 426 → 698 (план 700), Лента СПБ 106 → 56 (план 50)",
          "Новые проекты МСК ОБ: 306 лидов по 89 ₽ (Сбер Логистика 90, АРСТ 78, Магнит МСК 57, Ламода 51, Таблоджикс 20, Нойтэк 10)"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "Авито ОПИ: план 2 866 выполнен на 110%, CPL 79 → 86 ₽",
          "text": "4 402 → 3 147 лидов (−29%) при расходе 348 714 → 271 808 ₽ (−22%): планы на неделю снижены (Инвентаризация 3 000 → 2 000, ЛЕНТА КРД 250 → 100). Инвентаризация 2 287 при плане 2 000, МАГНИТ КРД 129 при плане 100, ЛЕНТА ЧЛБ 80 при плане 70. Ниже плана: Курьеры 446 из 500 при росте цены лида 94 → 117 ₽, Гравис 4 из 5, ЛЕНТА КЗН 49 из 50. Пирелли: план 1, 1 лид."
        },
        {
          "type": "success",
          "title": "ДРС: 1 325 → 2 031 лид (+53%), план 1 910 выполнен на 106%, CPL 80 → 81 ₽",
          "text": "В ДРС добавились 6 проектов МСК ОБ (Теренина): 306 лидов по 89 ₽ при плане 270. Лента КРД 426 → 698 при плане 700 (цена лида 66 → 70 ₽), Табыш ЧЛБ 270 → 357, Урбан 29 → 54 (план 50). Ниже плана: Лента ЧЛБ 94 из 100. Расход 105 654 → 165 318 ₽ (+56%)."
        },
        {
          "type": "warning",
          "title": "Вышедшие: Диана 29 (1,7% → 1,4%), Даниил 117 по данным Дани (1,9% → 3,7%)",
          "text": "ДРС: Урбан 10 из 54 (18,5%), АРСТ Логистика 4 из 78 (5,1%), Таблоджикс МСК 1 из 20 (5,0%), Магнит МСК 2 из 57 (3,5%), Сбер Логистика 3 из 90 (3,3%), Табыш ЧЛБ 8 из 357 (2,2%), Пятёрочка ЧЛБ 1 из 83 (1,2%); по Ленте ЧЛБ, Табышу КЗН, Ленте КЗН, Ленте КРД, Ленте СПБ, Верному, Рэми, Нойтэку и Ламоде вышедших нет. Стоимость вышедшего у Дианы 4 594 → 5 701 ₽. ОПИ по данным Дани: Инвентаризация 86 из 2 287 (3,8%), Курьеры 12 из 446 (2,7%), МАГНИТ КРД 11 из 129 (8,5%), ЛЕНТА КЗН 2 из 49 (4,1%), ЛЕНТА ЧЛБ 2 из 80 (2,5%), ЛЕНТА КРД 3 из 103 (2,9%), Таблоджикс МСК 1 из 15, по Гравису, Пятёрочке ЧЛБ, Магниту КЗН и Пирелли нули. Стоимость вышедшего у Даниила 4 253 → 2 323 ₽."
        },
        {
          "type": "warning",
          "title": "ВК: 35 лидов при плане 30 (117%), лид 968 → 1 390 ₽",
          "text": "Даниил 22 лида по 1 022 ₽ (22 483 ₽) при плане 21, Диана 13 лидов по 2 014 ₽ (26 176 ₽) при плане 9. Плановый бюджет ВК 32 880 ₽, потрачено 48 659 ₽ (148%). Бюджет ВК у Дианы превышен в 2,7 раза: 26 176 из 9 864 ₽ (265%)."
        },
        {
          "type": "warning",
          "title": "Юла: 13 лидов при плане 15 (87%), лид 1 116 → 1 516 ₽",
          "text": "Даниил 13 лидов за 19 713 ₽ при плане 12, у Дианы в отчёте нули при плане 3. Плановый бюджет 10 995 ₽, потрачено 19 713 ₽ (179%). Весь расход Юлы записан на ОПИ, у Даниила это 224% его плана 8 796 ₽: стоит сверить строки в таблице."
        },
        {
          "type": "warning",
          "title": "Яндекс Директ: 66 лидов при плане 120 (55%), лид 303 → 388 ₽",
          "text": "Даниил (ОПИ) 60 лидов при плане 48 (125%), 23 260 ₽. Диана (ДРС) 6 лидов при плане 72 (8%), 2 326 ₽. Цена лида у обоих 388 ₽. Потрачено 25 586 ₽ при плановом бюджете 37 800 ₽ (68%). У Дианы потрачено 10% её бюджета Директа (2 326 из 22 680 ₽)."
        },
        {
          "type": "success",
          "title": "Подписчики ВК 1 678 → 1 734 (+56)",
          "text": "+56, как и неделей раньше; до этого +50."
        },
        {
          "type": "success",
          "title": "Telegram: 285 → 285 (±0), пост 5 ноября собрал 140 просмотров",
          "text": "Охват поста 49% подписчиков. Пост 30 октября дорос до 78 просмотров. С начала сентября канал потерял 11 подписчиков: 296 → 285."
        }
      ],
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 100,
          "fact": 129,
          "cpl": 65,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 100,
          "fact": 103,
          "cpl": 65,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 50,
          "fact": 49,
          "cpl": 80,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 70,
          "fact": 80,
          "cpl": 42,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 500,
          "fact": 446,
          "cpl": 117,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 2000,
          "fact": 2287,
          "cpl": 85,
          "hidden": false
        },
        {
          "name": "Гравис",
          "plan": 5,
          "fact": 4,
          "cpl": 101,
          "hidden": false
        },
        {
          "name": "Пятёрочка ЧЛБ",
          "plan": 20,
          "fact": 21,
          "cpl": 78,
          "hidden": false
        },
        {
          "name": "Магнит КЗН",
          "plan": 10,
          "fact": 12,
          "cpl": 77,
          "hidden": false
        },
        {
          "name": "Пирелли",
          "plan": 1,
          "fact": 1,
          "cpl": 3,
          "hidden": true
        },
        {
          "name": "Таблоджикс МСК",
          "plan": 10,
          "fact": 15,
          "cpl": 61,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 54,
        "cpl": 145,
        "spend": 7808,
        "adapted": 10,
        "conversion": 18.52
      },
      "chlbkzn": {
        "leads": 835,
        "cpl": 81,
        "spend": 68020,
        "adapted": 9,
        "conversion": 1.08
      },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 678 → 1 734 (+56)"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "48 (ВК 35 + Юла 13)"
            },
            {
              "label": "Расход",
              "value": "ВК 48 659 ₽ · Юла 19 713 ₽"
            },
            {
              "label": "Цена лида",
              "value": "ВК 1 390 ₽ · Юла 1 516 ₽"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "285 → 285 (±0)"
            },
            {
              "label": "Охват",
              "value": "140 · 1 пост · 49% подписчиков"
            },
            {
              "label": "Публикации за ноябрь",
              "value": "1 · 5 ноября"
            },
            {
              "label": "Реклама",
              "value": "⏸ приостановлена"
            }
          ]
        },
        {
          "name": "✈ Страница компании Telegram",
          "platform": "команда компании",
          "stats": [
            {
              "label": "Подписчики за октябрь",
              "value": "123 → 126 (+3)"
            },
            {
              "label": "Публикации за октябрь",
              "value": "5 · 1, 5, 8, 22 и 28 октября"
            },
            {
              "label": "Просмотры за октябрь",
              "value": "476"
            },
            {
              "label": "Средний охват поста",
              "value": "95 · 75% подписчиков"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      }
    },
    {
      "label": "9–15 ноября",
      "avito": {
        "leads": 2175,
        "plan": 2082,
        "planNote": null,
        "cpl": 84,
        "budget": 183079
      },
      "vk": 20,
      "yula": 13,
      "vkyulaNote": "ВК, Юла и Директ по отчёту доп. каналов (таблица планов)",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "2445",
        "sub": "Урбан 37 · ЧЛБ+КЗН 951 · Лента КРД 1 035 · Лента СПБ 146 · Верный 26 · Рэми 49 · МСК ОБ 201",
        "notes": [
          "↓ CPL Урбан 145 → 137 ₽, лиды 54 → 37 (план 30)",
          "↑ ЧЛБ+КЗН: цена лида 81 → 89 ₽, лиды 835 → 951 (вернулась Пятёрочка КЗН, 15 лидов)",
          "Лента КРД 698 → 1 035 (план 1 000), цена лида 70 → 82 ₽; Лента СПБ 56 → 146 (план 150)",
          "↑ МСК ОБ: 306 → 201 лид, цена лида 89 → 159 ₽ (Таблоджикс МСК снят, у Сбер Логистики 222 ₽)"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "Авито ОПИ: план 2 082 выполнен на 104%, CPL 86 → 84 ₽",
          "text": "3 147 → 2 175 лидов (−31%) при расходе 271 808 → 183 079 ₽ (−33%): план Инвентаризации 2 000 разделён на две строки по 600 (Мочалова и вахта Скалозуб). Выше плана: Инвентаризация вахта 640 из 600, Курьеры 572 из 550 при снижении цены лида 117 → 109 ₽, ЛЕНТА КРД 132 из 100, ЛЕНТА ЧЛБ 15 из 10. Ниже плана: Инвентаризация 590 из 600, МАГНИТ КРД 147 из 150, Гравис 9 из 10. Инвентаризация вахта потратила 48 828 ₽ при недельном бюджете 25 000 ₽ (195%). Пирелли снят с плана, у Таблоджикса МСК 2 лида, потребность снята."
        },
        {
          "type": "warning",
          "title": "ДРС: план 2 395 выполнен на 102%, CPL 81 → 94 ₽",
          "text": "2 031 → 2 445 лидов (+20%) при расходе 165 318 → 230 763 ₽ (+40%). Планы подняты: Лента КРД 700 → 1 000 (факт 1 035), Лента КЗН 200 → 280 (281), Лента ЧЛБ 100 → 180 (182), Лента СПБ 50 → 150 (146). Вернулась Пятёрочка КЗН: 15 лидов при плане 15. Цена лида выросла в Ленте КРД 70 → 82 ₽ и в МСК ОБ 89 → 159 ₽ (Сбер Логистика 68 лидов за 15 103 ₽). Ниже плана: Табыш ЧЛБ 329 из 350, Магнит МСК 40 из 50, Пятёрочка ЧЛБ 76 из 80, Лента СПБ 146 из 150, Рэми 49 из 50. Выше недельного бюджета: Лента КЗН 156%, Лента КРД 136%, Лента ЧЛБ 134%."
        },
        {
          "type": "warning",
          "title": "Вышедшие: Диана 33 (1,4% → 1,3%), Даниил 128 по данным Дани (3,7% → 5,9%)",
          "text": "ДРС: Магнит МСК 9 из 40 (22,5%), Урбан 6 из 37 (16,2%), Сбер Логистика 6 из 68 (8,8%), АРСТ Логистика 3 из 45 (6,7%), Ламода 1 из 35 (2,9%), Табыш КЗН 1 из 68 (1,5%), Табыш ЧЛБ 5 из 329 (1,5%), Пятёрочка ЧЛБ 1 из 76 (1,3%), Лента ЧЛБ 1 из 182 (0,5%); по Ленте КЗН, Пятёрочке КЗН, Ленте КРД, Ленте СПБ, Верному, Рэми и Нойтэку в таблице нули. Стоимость вышедшего у Дианы 5 701 → 6 993 ₽. ОПИ по данным Дани: Инвентаризация 76 из 590 (12,9%), Инвентаризация вахта 25 из 640 (3,9%), Курьеры 12 из 572 (2,1%), МАГНИТ КРД 7 из 147 (4,8%), ЛЕНТА КРД 5 из 132 (3,8%), ЛЕНТА КЗН 2 из 43 (4,7%), ЛЕНТА ЧЛБ 1 из 15 (6,7%); по Гравису, Пятёрочке ЧЛБ, Магниту КЗН и Таблоджиксу МСК нули. Стоимость вышедшего у Даниила 2 323 → 1 430 ₽."
        },
        {
          "type": "warning",
          "title": "ВК: 20 лидов при плане 60 (33%), лид 1 390 → 783 ₽",
          "text": "Даниил 19 лидов по 634 ₽ (12 052 ₽) при плане 42, Диана 1 лид по 3 611 ₽ (3 611 ₽) при плане 18. Плановый бюджет ВК 65 760 ₽, потрачено 15 663 ₽ (24%). План недели вдвое выше соседних: 60 против 30."
        },
        {
          "type": "warning",
          "title": "Юла: 13 лидов при плане 15 (87%), лид 1 516 → 606 ₽",
          "text": "Даниил 9 лидов за 5 457 ₽ при плане 12, Диана 4 лида за 2 425 ₽ при плане 3, цена лида у обоих 606 ₽. Плановый бюджет 10 995 ₽, потрачено 7 882 ₽ (72%)."
        },
        {
          "type": "success",
          "title": "Яндекс Директ: 103 лида при плане 80 (129%), лид 388 → 350 ₽",
          "text": "Даниил (ОПИ) 76 лидов при плане 32 (238%), 26 576 ₽. Диана (ДРС) 27 лидов при плане 48 (56%), 9 441 ₽. Цена лида у обоих 350 ₽. Потрачено 36 017 ₽ при плановом бюджете 25 200 ₽ (143%)."
        },
        {
          "type": "success",
          "title": "Подписчики ВК 1 725 → 1 772 (+47)",
          "text": "+47 против +56 неделей раньше."
        },
        {
          "type": "warning",
          "title": "Telegram: 285 → 284 (−1), постов за неделю не было",
          "text": "За ноябрь одна публикация, 5 ноября: пост дорос до 140 просмотров (49% подписчиков). С начала сентября канал потерял 12 подписчиков: 296 → 284."
        }
      ],
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 150,
          "fact": 147,
          "cpl": 65,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 100,
          "fact": 132,
          "cpl": 46,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 40,
          "fact": 43,
          "cpl": 89,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 10,
          "fact": 15,
          "cpl": 69,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 550,
          "fact": 572,
          "cpl": 92,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 600,
          "fact": 590,
          "cpl": 79,
          "hidden": false
        },
        {
          "name": "Инвентаризация Вахта",
          "plan": 600,
          "fact": 640,
          "cpl": 76,
          "hidden": false
        },
        {
          "name": "Гравис",
          "plan": 10,
          "fact": 9,
          "cpl": 64,
          "hidden": false
        },
        {
          "name": "Пятёрочка ЧЛБ",
          "plan": 10,
          "fact": 13,
          "cpl": 81,
          "hidden": false
        },
        {
          "name": "Магнит КЗН",
          "plan": 10,
          "fact": 12,
          "cpl": 69,
          "hidden": false
        },
        {
          "name": "Таблоджикс МСК",
          "plan": 2,
          "fact": 2,
          "cpl": 2,
          "hidden": true
        }
      ],
      "urban": {
        "leads": 37,
        "cpl": 137,
        "spend": 5059,
        "adapted": 6,
        "conversion": 16.22
      },
      "chlbkzn": {
        "leads": 951,
        "cpl": 89,
        "spend": 84511,
        "adapted": 8,
        "conversion": 0.84
      },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 725 → 1 772 (+47)"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "33 (ВК 20 + Юла 13)"
            },
            {
              "label": "Расход",
              "value": "ВК 15 663 ₽ · Юла 7 882 ₽"
            },
            {
              "label": "Цена лида",
              "value": "ВК 783 ₽ · Юла 606 ₽"
            }
          ]
        },
        {
          "name": "✈ Telegram",
          "platform": "канал",
          "stats": [
            {
              "label": "Подписчики",
              "value": "285 → 284 (−1)"
            },
            {
              "label": "Публикации за ноябрь",
              "value": "1 · 5 ноября"
            },
            {
              "label": "Охват",
              "value": "140 · 49% подписчиков"
            },
            {
              "label": "Реклама",
              "value": "⏸ приостановлена"
            }
          ]
        },
        {
          "name": "✈ Страница компании Telegram",
          "platform": "команда компании",
          "stats": [
            {
              "label": "Подписчики за октябрь",
              "value": "123 → 126 (+3)"
            },
            {
              "label": "Публикации за октябрь",
              "value": "5 · 1, 5, 8, 22 и 28 октября"
            },
            {
              "label": "Просмотры за октябрь",
              "value": "476"
            },
            {
              "label": "Средний охват поста",
              "value": "95 · 75% подписчиков"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      }
    },
    {
      "label": "16–22 ноября",
      "avito": {
        "leads": 1475,
        "plan": 1465,
        "planNote": null,
        "cpl": 80,
        "budget": 118390
      },
      "vk": 24,
      "yula": 21,
      "vkyulaNote": "ВК, Юла и Директ по отчёту доп. каналов (таблица планов)",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "3329",
        "sub": "Урбан 56 · ЧЛБ+КЗН 973 · Лента КРД 1 748 · Магнит КРД 72 · Лента СПБ 226 · Верный 57 · Рэми 75 · МСК ОБ 122",
        "notes": [
          "↓ CPL Урбан 137 → 108 ₽, лиды 37 → 56 (план 50)",
          "↓ ЧЛБ+КЗН: цена лида 89 → 81 ₽, лиды 951 → 973",
          "Лента КРД 1 035 → 1 748 (план 1 700), цена лида 82 → 64 ₽; новый проект Магнит КРД 72 (план 70)",
          "↑ МСК ОБ: 201 → 122 лида, цена лида 159 → 169 ₽ (Магнит МСК и АРСТ Логистика сняты с плана)"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "Авито ОПИ: план 1 465 выполнен на 101%, CPL 84 → 80 ₽",
          "text": "2 175 → 1 475 лидов (−32%) при расходе 183 079 → 118 390 ₽ (−35%): планы снижены, Инвентаризация 600 → 400, Инвентаризация вахта 600 → 230, ЛЕНТА КРД 100 → 80, ЛЕНТА КЗН 40 → 30, Гравис 10 → 5; Магнит КЗН, Пирелли и Таблоджикс МСК без плана. Выше плана: Курьеры 565 из 550 при снижении цены лида 109 → 79 ₽, ЛЕНТА ЧЛБ 17 из 10, ЛЕНТА КРД 83 из 80, Инвентаризация вахта 237 из 230. Ниже плана: МАГНИТ КРД 144 из 150, Инвентаризация 393 из 400, Пятёрочка ЧЛБ 4 из 10, Гравис 2 из 5. Потрачено 118 390 из 246 250 ₽ недельного бюджета (48%), ни один проект за бюджет не вышел; ближе всего Инвентаризация Вахта 76%, Инвентаризация 74%, Курьеры 60%."
        },
        {
          "type": "success",
          "title": "ДРС: план 3 200 выполнен на 104%, CPL 94 → 79 ₽",
          "text": "2 445 → 3 329 лидов (+36%) при расходе 230 763 → 263 229 ₽ (+14%). План выполнили все 15 проектов. Планы подняты: Лента КРД 1 000 → 1 700 (факт 1 748), Лента КЗН 280 → 330 (337), Лента СПБ 150 → 200 (226), Урбан 30 → 50 (56), Рэми 50 → 70 (75), Верный 20 → 50 (57), Нойтэк 10 → 30 (30), Ламода 30 → 40 (46), Пятёрочка КЗН 15 → 20 (25). Снижены: Табыш ЧЛБ 350 → 300 (300), Пятёрочка ЧЛБ 80 → 70 (70), Сбер Логистика 60 → 40 (46). Новый проект Магнит КРД: 72 лида при плане 70. Магнит МСК и АРСТ Логистика сняты с плана. Потрачено 263 229 из 348 750 ₽ недельного бюджета Авито (75%), ни один проект за бюджет не вышел; ближе всего Магнит КРД 96%, Лента КРД 94%, Лента КЗН 91%."
        },
        {
          "type": "warning",
          "title": "Вышедшие: Даниил 120 (5,9% → 7,9%), Диана 34 (1,3% → 1,0%)",
          "text": "ОПИ по таблице Авито (табеля Дани пока нет): Инвентаризация 75 из 393 (19,1%), Инвентаризация вахта 21 из 237 (8,9%), Курьеры 11 из 565 (1,9%), МАГНИТ КРД 4 из 144 (2,8%), ЛЕНТА КРД 3 из 83 (3,6%), ЛЕНТА ЧЛБ 2 из 17, ЛЕНТА КЗН 1 из 30, Гравис и Пятёрочка ЧЛБ 0. Вне проектов недели: Магнит КЗН 1 (лидов на неделе не было) и 2 из Яндекс Директа. Стоимость вышедшего у Даниила 1 430 → 1 012 ₽. ДРС: Урбан Дикси 13 из 56 (23,2%), Табыш ЧЛБ 17 из 300 (5,7%), Ламода 2 из 46 (4,3%), Лента ЧЛБ 1 из 188 (0,5%), Лента КЗН 1 из 337 (0,3%), у остальных проектов нули. Конверсия Дианы 1,3% → 1,0%, стоимость вышедшего 7 742 ₽. Из лидов ВК и Юлы у Дианы вышедших нет."
        },
        {
          "type": "warning",
          "title": "ВК: 24 лида при плане 30 (80%), лид 783 → 1 251 ₽",
          "text": "Даниил 17 лидов по 1 194 ₽ (20 298 ₽) при плане 21, Диана 7 лидов по 1 389 ₽ (9 724 ₽) при плане 9. Плановый бюджет ВК 32 880 ₽, потрачено 30 022 ₽ (91%)."
        },
        {
          "type": "success",
          "title": "Юла: 21 лид при плане 15 (140%), лид 606 → 391 ₽",
          "text": "Даниил 17 лидов за 6 642 ₽ при плане 12, Диана 4 лида за 1 563 ₽ при плане 3, цена лида у обоих 391 ₽. Плановый бюджет 10 995 ₽, потрачено 8 205 ₽ (75%)."
        },
        {
          "type": "warning",
          "title": "Яндекс Директ: 70 лидов при плане 120 (58%), лид 350 → 572 ₽",
          "text": "Даниил (ОПИ) 36 лидов при плане 48 (75%), 20 596 ₽. Диана (ДРС) 34 лида при плане 72 (47%), 19 452 ₽. Цена лида у обоих 572 ₽. Потрачено 40 048 ₽ при плановом бюджете 37 800 ₽ (106%). Из лидов Директа Даниила вышли на работу 2 человека (5,6%), это 10 298 ₽ за вышедшего."
        },
        {
          "type": "success",
          "title": "Подписчики ВК 1 772 → 1 812 (+40)",
          "text": "+40 против +47 неделей раньше."
        }
      ],
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 150,
          "fact": 144,
          "cpl": 62,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 80,
          "fact": 83,
          "cpl": 59,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 30,
          "fact": 30,
          "cpl": 85,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 10,
          "fact": 17,
          "cpl": 84,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 550,
          "fact": 565,
          "cpl": 77,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 400,
          "fact": 393,
          "cpl": 85,
          "hidden": false
        },
        {
          "name": "Инвентаризация Вахта",
          "plan": 230,
          "fact": 237,
          "cpl": 102,
          "hidden": false
        },
        {
          "name": "Гравис",
          "plan": 5,
          "fact": 2,
          "cpl": 124,
          "hidden": false
        },
        {
          "name": "Пятёрочка ЧЛБ",
          "plan": 10,
          "fact": 4,
          "cpl": 67,
          "hidden": false
        }
      ],
      "urban": {
        "leads": 56,
        "cpl": 108,
        "spend": 6055,
        "adapted": 13,
        "conversion": 23.21
      },
      "chlbkzn": {
        "leads": 973,
        "cpl": 81,
        "spend": 79167,
        "adapted": 19,
        "conversion": 1.95
      },
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 772 → 1 812 (+40)"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "45 (ВК 24 + Юла 21)"
            },
            {
              "label": "Расход",
              "value": "ВК 30 022 ₽ · Юла 8 205 ₽"
            },
            {
              "label": "Цена лида",
              "value": "ВК 1 251 ₽ · Юла 391 ₽"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      }
    },
    {
      "label": "23–29 ноября",
      "avito": {
        "leads": 1182,
        "plan": 1225,
        "planNote": null,
        "cpl": 73,
        "budget": 86773
      },
      "vk": 19,
      "yula": 10,
      "vkyulaNote": "ВК, Юла и Директ за 23–29.11 по отчёту доп. каналов",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "2990",
        "sub": "Урбан 73 · ЧЛБ+КЗН 1 091 · Лента КРД 1 098 · Магнит КРД 51 · Лента СПБ 330 · Верный 85 · Рэми 63 · МСК ОБ 199",
        "notes": [
          "↑ CPL Урбан 108 → 124 ₽, лиды 56 → 73 (план 70)",
          "↓ ЧЛБ+КЗН: цена лида 81 → 78 ₽, лиды 973 → 1 091",
          "Лента КРД 1 748 → 1 098 (план 1 700 → 1 000), цена лида 64 → 67 ₽",
          "↓ МСК ОБ: 122 → 199 лидов, цена лида 169 → 94 ₽ (вернулся АРСТ Логистика: 60 при плане 50)"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "ОПИ: план 1 298 по всем каналам выполнен на 101%, CPL Авито 80 → 73 ₽",
          "text": "Все каналы: 1 305 лидов при плане 1 298 (Авито 1 182 из 1 225, 96%; Директ 103 из 53; ВК 13 из 15; Юла 7 из 5). Авито: 1 475 → 1 182 лида (−20%) при расходе 118 390 → 86 773 ₽ (−27%). Планы снижены: ЛЕНТА КРД 80 → 60 (65), Инвентаризация 400 → 250 (258), Инвентаризация Вахта 230 → 50 (54). Подняты: МАГНИТ КРД 150 → 200 (226), ЛЕНТА КЗН 30 → 100 (110). Без плана на неделе: Пятёрочка ЧЛБ. Выше плана: МАГНИТ КРД 226 из 200, ЛЕНТА КРД 65 из 60, ЛЕНТА КЗН 110 из 100, ЛЕНТА ЧЛБ 13 из 10, Инвентаризация 258 из 250, Инвентаризация Вахта 54 из 50, Гравис 10 из 5. Ниже плана: Курьеры 446 из 550 (81%). Потрачено 86 773 из 242 500 ₽ недельного бюджета (36%), ни один проект за бюджет не вышел; ближе всего МАГНИТ КРД 48%, Инвентаризация 45%, Курьеры 44%."
        },
        {
          "type": "success",
          "title": "ДРС: план 2 919 по всем каналам выполнен на 106%, CPL Авито 79 → 78 ₽",
          "text": "Все каналы: 3 092 лида при плане 2 919 (Авито 2 990 из 2 830, 106%; Директ 93 из 79; ВК 6 из 5; Юла 3 из 5). Авито: 3 329 → 2 990 лидов (−10%) при расходе 263 229 → 232 671 ₽ (−12%). План выполнили 15 из 16 проектов, ниже плана Табыш ЧЛБ 297 из 300. Планы снижены: Лента КРД 1 700 → 1 000 (1 098), Магнит КРД 70 → 50 (51), Рэми 70 → 60 (63). Подняты: Урбан Дикси МСК 50 → 70 (73), Лента ЧЛБ 180 → 260 (261), Табыш КЗН 50 → 70 (70), Пятёрочка КЗН 20 → 40 (40), Лента СПБ 200 → 320 (330), Верный 50 → 80 (85), Сбер Логистика 40 → 60 (62). Вернулся в план: АРСТ Логистика 60 при плане 50. Потрачено 232 671 из 363 500 ₽ недельного бюджета Авито (64%), ни один проект за бюджет не вышел; ближе всего Пятёрочка КЗН 96%, Урбан Дикси МСК 91%, Лента СПБ 89%."
        },
        {
          "type": "warning",
          "title": "Вышедшие: Даниил 85 (7,9% → 7,2%), Диана 21 (1,0% → 0,7%)",
          "text": "ОПИ по таблице Авито (табеля Дани пока нет): Инвентаризация 45 из 258 (17,4%), Инвентаризация Вахта 26 из 54 (48,1%), Курьеры 9 из 446 (2,0%), МАГНИТ КРД 2 из 226 (0,9%), ЛЕНТА КРД 2 из 65 (3,1%), ЛЕНТА КЗН 1 из 110 (0,9%); ЛЕНТА ЧЛБ, Гравис по нулям. Стоимость вышедшего у Даниила 1 012 → 1 021 ₽. ДРС: Урбан Дикси МСК 9 из 73 (12,3%), Табыш ЧЛБ 5 из 297 (1,7%), АРСТ Логистика 3 из 60 (5,0%), Сбер Логистика 2 из 62 (3,2%), Ламода 2 из 42 (4,8%); у остальных 11 проектов нули, в том числе Лента КРД (1 098 лидов), Лента КЗН и Лента СПБ. Конверсия Дианы 1,0% → 0,7%, стоимость вышедшего 7 742 → 11 080 ₽. Вышедших из ВК, Юлы и Директа за неделю не прислали."
        },
        {
          "type": "success",
          "title": "Яндекс Директ: 196 лидов при плане 132 (148%), лид 572 → 261 ₽",
          "text": "Даниил (ОПИ) 103 лида при плане 53 (194%), 26 911 ₽. Диана (ДРС) 93 лида при плане 79 (118%), 24 298 ₽. Цена лида у обоих 261 ₽. Потрачено 51 209 ₽ при плановом бюджете 55 000 ₽ (93%): Даниил 26 911 из 22 083 ₽ (122%), Диана 24 298 из 32 917 ₽ (74%). За 30.11–01.12 ещё 26 лидов и 9 291 ₽, они войдут в неделю 30.11–06.12."
        },
        {
          "type": "warning",
          "title": "ВК: 19 лидов при плане 20 (95%), лид 1 251 → 485 ₽",
          "text": "Даниил 13 лидов за 6 305 ₽ при плане 15 (87%), Диана 6 лидов за 2 910 ₽ при плане 5 (120%), цена лида у обоих 485 ₽. Плановый бюджет ВК 21 920 ₽, потрачено 9 215 ₽ (42%). За 30.11–01.12 по ВК нет ни расхода, ни новых лидов: суммы те же, что на 29.11, стоит проверить, идёт ли реклама."
        },
        {
          "type": "success",
          "title": "Юла: 10 лидов при плане 10 (100%), лид 391 → 599 ₽",
          "text": "Даниил 7 лидов за 4 196 ₽ при плане 5 (140%), Диана 3 лида за 1 798 ₽ при плане 5 (60%), цена лида у обоих 599 ₽. Плановый бюджет 7 330 ₽, потрачено 5 994 ₽ (82%)."
        },
        {
          "type": "warning",
          "title": "Подписчики ВК 1 807 → 1 812 (+5)",
          "text": "+5 против +40 неделей раньше: прирост почти остановился."
        }
      ],
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 200,
          "fact": 226,
          "cpl": 70,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 60,
          "fact": 65,
          "cpl": 54,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 100,
          "fact": 110,
          "cpl": 55,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 10,
          "fact": 13,
          "cpl": 82,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 550,
          "fact": 446,
          "cpl": 74,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 250,
          "fact": 258,
          "cpl": 88,
          "hidden": false
        },
        {
          "name": "Инвентаризация Вахта",
          "plan": 50,
          "fact": 54,
          "cpl": 78,
          "hidden": false
        },
        {
          "name": "Гравис",
          "plan": 5,
          "fact": 10,
          "cpl": 79,
          "hidden": false
        }
      ],
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 807 → 1 812 (+5)"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "29 (ВК 19 + Юла 10)"
            },
            {
              "label": "Расход",
              "value": "ВК 9 215 ₽ · Юла 5 994 ₽"
            },
            {
              "label": "Цена лида",
              "value": "ВК 485 ₽ · Юла 599 ₽"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      },
      "urban": {
        "leads": 73,
        "cpl": 124,
        "spend": 9079,
        "adapted": 9,
        "conversion": 12.33
      },
      "chlbkzn": {
        "leads": 1091,
        "cpl": 78,
        "spend": 84816,
        "adapted": 5,
        "conversion": 0.46
      }
    },
    {
      "label": "30 ноября–6 декабря",
      "avito": {
        "leads": 1154,
        "plan": 1050,
        "planNote": null,
        "cpl": 92,
        "budget": 105620
      },
      "vk": 2,
      "yula": 9,
      "vkyulaNote": "ВК, Юла и Директ за 30.11–06.12 (Директ: 293 за 30.11–09.12 без 18 лидов 07–09.12)",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "3918",
        "sub": "Урбан 42 · ЧЛБ+КЗН 1 145 · Лента КРД 833 · Магнит КРД 25 · Лента СПБ 1 443 · Верный 76 · Рэми 72 · МСК ОБ 282",
        "notes": [
          "↑ CPL Урбан 124 → 267 ₽, лиды 73 → 42 (план 40)",
          "→ ЧЛБ+КЗН: цена лида 78 → 78 ₽, лиды 1 091 → 1 145",
          "Лента СПБ 330 → 1 443 (план 320 → 1 400), цена лида 108 → 69 ₽",
          "Лента КРД 1 098 → 833 (план 1 000 → 800), цена лида 67 → 77 ₽",
          "↑ МСК ОБ: 199 → 282 лидов, цена лида 94 → 144 ₽"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "ОПИ: план 1 080 по всем каналам выполнен на 111%, CPL Авито 73 → 92 ₽",
          "text": "Все каналы: 1 200 лидов при плане 1 080 (Авито 1 154 из 1 050, 110%; Директ 42 из 30; ВК 0 (плана нет); Юла 4 без плана). Авито: 1 182 → 1 154 лида (−2%) при расходе 86 773 → 105 620 ₽ (+22%). Планы подняты: МАГНИТ КРД 200 → 350 (382), ЛЕНТА КРД 60 → 100 (105), ЛЕНТА ЧЛБ 10 → 30 (31), Инвентаризация Вахта 50 → 150 (175). Снижены: ЛЕНТА КЗН 100 → 20 (25), Курьеры 550 → 350 (380), Инвентаризация 250 → 50 (56). Без плана на неделе: Гравис. Выше плана: МАГНИТ КРД 382 из 350, ЛЕНТА КРД 105 из 100, ЛЕНТА КЗН 25 из 20, ЛЕНТА ЧЛБ 31 из 30, Курьеры 380 из 350, Инвентаризация 56 из 50, Инвентаризация Вахта 175 из 150. Потрачено 105 620 из 237 500 ₽ недельного бюджета (44%), ни один проект за бюджет не вышел; ближе всего МАГНИТ КРД 84%, Курьеры 60%, Инвентаризация Вахта 54%."
        },
        {
          "type": "success",
          "title": "ДРС: план 3 880 по всем каналам выполнен на 107%, CPL Авито 78 → 80 ₽",
          "text": "Все каналы: 4 158 лидов при плане 3 880 (Авито 3 918 из 3 780, 104%; Директ 233 из 100; ВК 2 (плана нет); Юла 5 без плана). Авито: 2 990 → 3 918 лидов (+31%) при расходе 232 671 → 314 338 ₽ (+35%). План Авито выполнили 13 из 16 проектов, ниже плана Лента КЗН 291 из 300, Верный 76 из 80, Нойтэк 18 из 20. Планы подняты: Лента ЧЛБ 260 → 300 (312), Пятёрочка ЧЛБ 70 → 90 (100), Табыш КЗН 70 → 100 (112), Лента СПБ 320 → 1 400 (1 443), Ламода 40 → 100 (104), АРСТ Логистика 50 → 130 (139). Снижены: Урбан Дикси МСК 70 → 40 (42), Лента КЗН 330 → 300 (291), Пятёрочка КЗН 40 → 20 (23), Лента КРД 1 000 → 800 (833), Магнит КРД 50 → 20 (25), Сбер Логистика 60 → 20 (21), Нойтэк 30 → 20 (18). Потрачено 314 338 из 451 500 ₽ недельного бюджета Авито (70%), ни один проект за бюджет не вышел; ближе всего Лента СПБ 99%, Лента ЧЛБ 95%, АРСТ Логистика 90%."
        },
        {
          "type": "warning",
          "title": "Вышедшие: Даниил 37 (7,2% → 3,2%), Диана 33 (0,7% → 0,8%)",
          "text": "ОПИ по таблице Авито (табеля Дани нет): Инвентаризация 23 из 56 (41,1%), Инвентаризация Вахта 10 из 175 (5,7%), Курьеры 3 из 380 (0,8%), ЛЕНТА КЗН 1 из 25 (4,0%); МАГНИТ КРД, ЛЕНТА КРД, ЛЕНТА ЧЛБ по нулям. Конверсия Даниила 7,2% → 3,2%, стоимость вышедшего 1 021 → 2 855 ₽. ДРС: Табыш ЧЛБ 15 из 307 (4,9%), Урбан Дикси МСК 9 из 42 (21,4%), Ламода 3 из 104 (2,9%), АРСТ Логистика 3 из 139 (2,2%), Табыш КЗН 1 из 112 (0,9%), Лента КЗН 1 из 291 (0,3%), Нойтэк 1 из 18 (5,6%); у остальных 9 проектов нули, в том числе Лента СПБ (1 443 лида) и Лента КРД (833). Конверсия Дианы 0,7% → 0,8%, стоимость вышедшего 11 080 → 9 525 ₽. Вышедших из ВК, Юлы и Директа за неделю не прислали."
        },
        {
          "type": "success",
          "title": "Яндекс Директ: 275 лидов при плане 130 (212%), лид 261 → 232 ₽",
          "text": "Всего по Директу за 30.11–09.12 293 лида; без 18 лидов за 07–09.12 (они в неделе 7–13 декабря) за неделю 275 при расходе 63 763 ₽, цена лида 232 ₽. В отчёте доп. каналов по проектам 131 лид по 487 ₽. По клиентам в пропорции отчёта (ОПИ 20, ДРС 111): Даниил 42 лида при плане 30, 9 738 ₽; Диана 233 лида при плане 100 (233%), 54 025 ₽. Плановый бюджет 131 760 ₽, потрачено 48%. Вышедших из каналов не прислали."
        },
        {
          "type": "warning",
          "title": "ВК: 2 лида, бюджет перераспределён на Яндекс Директ",
          "text": "Лидов из ВК мало, потому что бюджет ВК перераспределили на Яндекс Директ: плана по ВК на неделю нет (0 лидов и 0 ₽ в отчёте доп. каналов). Остаточный расход 5 393 ₽: Даниил 1 825 ₽ без лидов, Диана 2 лида по 1 784 ₽ (3 568 ₽). Цена лида 485 → 2 697 ₽."
        },
        {
          "type": "warning",
          "title": "Юла: 9 лидов, плана нет, лид 599 → 860 ₽",
          "text": "Плана по Юле нет ни у Дианы, ни у Даниила. Диана 5 лидов за 4 300 ₽, Даниил 4 лида за 3 440 ₽, цена лида у обоих 860 ₽, всего потрачено 7 740 ₽ без планового бюджета."
        },
        {
          "type": "warning",
          "title": "Подписчики ВК 1 812 → 1 813 (+1)",
          "text": "+1 против +5 неделей раньше: прирост остановился."
        }
      ],
      "projects": [
        {
          "name": "МАГНИТ КРД",
          "plan": 350,
          "fact": 382,
          "cpl": 72,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 100,
          "fact": 105,
          "cpl": 60,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КЗН",
          "plan": 20,
          "fact": 25,
          "cpl": 86,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 30,
          "fact": 31,
          "cpl": 116,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 350,
          "fact": 380,
          "cpl": 119,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 50,
          "fact": 56,
          "cpl": 133,
          "hidden": false
        },
        {
          "name": "Инвентаризация Вахта",
          "plan": 150,
          "fact": 175,
          "cpl": 76,
          "hidden": false
        }
      ],
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 812 → 1 813 (+1)"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "11 (ВК 2 + Юла 9)"
            },
            {
              "label": "Расход",
              "value": "ВК 5 393 ₽ · Юла 7 740 ₽"
            },
            {
              "label": "Цена лида",
              "value": "ВК 2 697 ₽ · Юла 860 ₽"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      },
      "urban": {
        "leads": 42,
        "cpl": 267,
        "spend": 11219,
        "adapted": 9,
        "conversion": 21.43
      },
      "chlbkzn": {
        "leads": 1145,
        "cpl": 78,
        "spend": 89349,
        "adapted": 17,
        "conversion": 1.48
      }
    },
    {
      "label": "7–13 декабря",
      "avito": {
        "leads": 1538,
        "plan": 1450,
        "planNote": null,
        "cpl": 95,
        "budget": 145397
      },
      "vk": 0,
      "yula": 7,
      "vkyulaNote": "ВК, Юла и Директ за 07.12–13.12 по отчёту доп. каналов",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "3010",
        "sub": "Урбан 36 · ЧЛБ+КЗН 784 · Лента КРД 1 195 · Магнит КРД 122 · Лента СПБ 161 · Верный 95 · Рэми 94 · МСК ОБ 368 · Алла, новые 155",
        "notes": [
          "↓ CPL Урбан 267 → 165 ₽, лиды 42 → 36 (план 30)",
          "↑ ЧЛБ+КЗН: цена лида 78 → 79 ₽, лиды 1 145 → 784",
          "Лента СПБ 1 443 → 161 (план 1 400 → 150), цена лида 69 → 114 ₽",
          "Лента КРД 833 → 1 195 (план 800 → 1 100), цена лида 77 → 71 ₽",
          "↑ МСК ОБ: 282 → 368 лидов, цена лида 144 → 149 ₽",
          "Новые строки Аллы без плана: 155 лидов за 21 028 ₽"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "ОПИ: план 1 480 по всем каналам выполнен на 105%, CPL Авито 92 → 95 ₽",
          "text": "Все каналы: 1 559 лидов при плане 1 480 (Авито 1 538 из 1 450, 106%; Директ 17 из 30; ВК 0 (плана нет); Юла 4 без плана). Авито: 1 154 → 1 538 лидов (+33%) при расходе 105 620 → 145 397 ₽ (+38%). Планы подняты: ЛЕНТА КЗН 20 → 300 (313), ЛЕНТА ЧЛБ 30 → 100 (99), Инвентаризация 50 → 300 (317), ЛЕНТА КРД 100 → 250 (268). Снижены: Курьеры 350 → 250 (258), МАГНИТ КРД 350 → 50 (69). Новые в таблице: Пирелли 58 из 50. План Авито выполнили 7 из 8 проектов, ниже плана ЛЕНТА ЧЛБ 99 из 100. Потрачено 140 913 из 250 000 ₽ недельного бюджета Авито (56%), ни один проект за бюджет не вышел; ближе всего ЛЕНТА КЗН 95%, ЛЕНТА КРД 88%, Инвентаризация 66%. Без недельного бюджета в таблице: Пирелли (4 484 ₽)."
        },
        {
          "type": "success",
          "title": "ДРС: план 2 710 по всем каналам выполнен на 114%, CPL Авито 80 → 89 ₽",
          "text": "Все каналы: 3 085 лидов при плане 2 710 (Авито 3 010 из 2 610, 115%; Директ 72 из 100; ВК 0 (плана нет); Юла 3 без плана). Авито: 3 918 → 3 010 лидов (−23%) при расходе 314 338 → 266 757 ₽ (−15%). Планы подняты: Пятёрочка ЧЛБ 90 → 100 (115), Лента КРД 800 → 1 100 (1 195), Магнит КРД 20 → 100 (122), Рэми 60 → 90 (94), Сбер Логистика 20 → 100 (120), Нойтэк 20 → 60 (60), Ламода 100 → 130 (130). Снижены: Урбан Дикси МСК 40 → 30 (36), Табыш ЧЛБ 300 → 150 (176), Лента ЧЛБ 300 → 200 (212), Табыш КЗН 100 → 60 (68), Лента КЗН 300 → 200 (204), Пятёрочка КЗН 20 → 10 (9), Лента СПБ 1 400 → 150 (161), АРСТ Логистика 130 → 50 (58). Без плана (новые строки Аллы): Дикси СПБ 17, Магнит 35, Вкусвилл 11, Ламода 17, Трастлайн 3, Нойтэк 45, Сбер Логистика 27; всего 155 лидов за 21 028 ₽. План Авито выполнили 15 из 16 проектов, ниже плана Пятёрочка КЗН 9 из 10. Потрачено 245 729 из 466 500 ₽ недельного бюджета Авито (53%), ни один проект за бюджет не вышел; ближе всего Ламода 95%, Нойтэк 80%, Лента КРД 71%."
        },
        {
          "type": "warning",
          "title": "Вышедшие: Даниил 55 (3,2% → 3,6%), Диана 22 (0,8% → 0,7%)",
          "text": "ОПИ: Инвентаризация 40 из 317 (12,6%), Инвентаризация Вахта 9 из 156 (5,8%), Курьеры 6 из 258 (2,3%); у остальных 5 проектов нули, в том числе ЛЕНТА КЗН (313 лидов) и ЛЕНТА КРД (268 лидов). Конверсия Даниила 3,2% → 3,6%, стоимость вышедшего 2 855 → 2 644 ₽. ДРС: Урбан Дикси МСК 9 из 36 (25,0%), Ламода 4 из 130 (3,1%), Табыш ЧЛБ 3 из 176 (1,7%), Вкусвилл (Алла) 1 из 11 (9,1%), Лента ЧЛБ 1 из 212 (0,5%), Пятёрочка ЧЛБ 1 из 115 (0,9%), Табыш КЗН 1 из 68 (1,5%), Верный 1 из 95 (1,1%), Нойтэк 1 из 60 (1,7%); у остальных 14 проектов нули, в том числе Лента КРД (1 195 лидов) и Лента КЗН (204 лида). Конверсия Дианы 0,8% → 0,7%, стоимость вышедшего 9 525 → 12 125 ₽. Из Директа за 07–16.12 прислали 4 вышедших, без разбивки по клиентам и неделям, в конверсию не входят."
        },
        {
          "type": "warning",
          "title": "Яндекс Директ: 89 лидов при плане 130 (68%), лид 232 → 963 ₽",
          "text": "Даниил (ОПИ) 17 лидов при плане 30 (57%), 16 366 ₽; Диана (ДРС) 72 лида при плане 100 (72%), 69 314 ₽; цена лида у обоих 963 ₽. Потрачено 85 680 ₽ при плановом бюджете 131 760 ₽ (65%). Неделей раньше по отчёту доп. каналов 131 лид по 487 ₽ (на дашборде 275 по 232 ₽ с учётом общей цифры 293). За 07–16.12 всего 126 лидов и 110 190 ₽ (875 ₽ за лид), дни после 13.12 войдут в неделю 14–20 декабря. Вышедших из Директа за 07–16.12: 4."
        },
        {
          "type": "warning",
          "title": "ВК: 0 лидов, бюджет перераспределён на Яндекс Директ",
          "text": "Расход и лиды ВК за неделю нулевые у обоих клиентов: бюджет ВК перераспределён на Яндекс Директ, плана по ВК нет. Неделей раньше был остаточный расход 5 393 ₽ и 2 лида."
        },
        {
          "type": "success",
          "title": "Юла: 7 лидов без плана и без расхода",
          "text": "Плана по Юле нет. Даниил 4 лида, Диана 3, расход 0 ₽ и в отчёте доп. каналов, и в данных на 16.12; неделей раньше 9 лидов за 7 740 ₽."
        },
        {
          "type": "warning",
          "title": "Подписчики ВК 1 813 → 1 814 (+1)",
          "text": "+1, как и неделей раньше: прирост стоит, рекламы ВК нет."
        }
      ],
      "projects": [
        {
          "name": "ЛЕНТА КЗН",
          "plan": 300,
          "fact": 313,
          "cpl": 91,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 100,
          "fact": 99,
          "cpl": 125,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 250,
          "fact": 258,
          "cpl": 129,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 300,
          "fact": 317,
          "cpl": 104,
          "hidden": false
        },
        {
          "name": "МАГНИТ КРД",
          "plan": 50,
          "fact": 69,
          "cpl": 74,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 250,
          "fact": 268,
          "cpl": 57,
          "hidden": false
        },
        {
          "name": "Пирелли",
          "plan": 50,
          "fact": 58,
          "cpl": 77,
          "hidden": false
        },
        {
          "name": "Инвентаризация Вахта",
          "plan": 150,
          "fact": 156,
          "cpl": 85,
          "hidden": false
        }
      ],
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 813 → 1 814 (+1)"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "7 (ВК 0 + Юла 7)"
            },
            {
              "label": "Расход",
              "value": "ВК 0 ₽ · Юла 0 ₽"
            },
            {
              "label": "Цена лида",
              "value": "ВК: лидов нет · Юла: без расхода"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      },
      "urban": {
        "leads": 36,
        "cpl": 165,
        "spend": 5950,
        "adapted": 9,
        "conversion": 25.0
      },
      "chlbkzn": {
        "leads": 784,
        "cpl": 79,
        "spend": 62081,
        "adapted": 6,
        "conversion": 0.77
      }
    },
    {
      "label": "14–20 декабря",
      "avito": {
        "leads": 1102,
        "plan": 1080,
        "planNote": null,
        "cpl": 87,
        "budget": 95529
      },
      "vk": 0,
      "yula": 6,
      "vkyulaNote": "ВК, Юла и Директ за 14.12–20.12 по отчёту доп. каналов",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "2534",
        "sub": "Урбан 75 · ЧЛБ+КЗН 758 · Лента КРД 565 · Магнит КРД 300 · Лента СПБ 109 · Верный 117 · Рэми 68 · МСК ОБ 233 · Алла, без плана 309",
        "notes": [
          "↓ CPL Урбан 165 → 106 ₽, лиды 36 → 75 (план 70)",
          "↓ ЧЛБ+КЗН: цена лида 79 → 66 ₽, лиды 784 → 758",
          "Лента КРД 1 195 → 565 (план 1 100 → 550), цена лида 71 → 65 ₽",
          "Лента СПБ 161 → 109 (план 150 → 100), цена лида 114 → 172 ₽",
          "↓ МСК ОБ: 368 → 233 лидов, цена лида 149 → 102 ₽",
          "Строки Аллы без плана: 309 лидов за 39 883 ₽"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "ОПИ: план 1 110 по всем каналам выполнен на 102%, CPL Авито 95 → 87 ₽",
          "text": "Все каналы: 1 137 лидов при плане 1 110 (Авито 1 102 из 1 080, 102%; Директ 35 из 30; ВК 0 (плана нет); Юла 0 без плана). Авито: 1 538 → 1 102 лидов (−28%) при расходе 145 397 → 95 529 ₽ (−34%). Планы подняты: Курьеры 250 → 300 (305), Пирелли 50 → 240 (244). Снижены: ЛЕНТА КЗН 300 → 200 (203), ЛЕНТА ЧЛБ 100 → 70 (73), Инвентаризация 300 → 20 (22), МАГНИТ КРД 50 → 40 (46), ЛЕНТА КРД 250 → 150 (145), Инвентаризация Вахта 150 → 30 (29). Новые в таблице: Пятёрочка ЧЛБ 35 из 30. План Авито выполнили 7 из 9 проектов, ниже плана ЛЕНТА КРД 145 из 150, Инвентаризация Вахта 29 из 30. Дороже всего лид: Инвентаризация 275 ₽ (неделей раньше 104), Курьеры 102 ₽ (неделей раньше 129). Потрачено 95 529 из 287 000 ₽ недельного бюджета Авито (33%), ни один проект за бюджет не вышел; ближе всего Пирелли 65%, ЛЕНТА КЗН 57%, ЛЕНТА КРД 43%."
        },
        {
          "type": "success",
          "title": "ДРС: план 2 242 по всем каналам выполнен на 118%, CPL Авито 89 → 80 ₽",
          "text": "Все каналы: 2 641 лид при плане 2 242 (Авито 2 534 из 2 142, 118%; Директ 101 из 100; ВК 0 (плана нет); Юла 6 без плана). Авито: 3 010 → 2 534 лидов (−16%) при расходе 266 757 → 203 188 ₽ (−24%). Планы подняты: Урбан Дикси МСК 30 → 70 (75), Табыш ЧЛБ 150 → 230 (238), Табыш КЗН 60 → 80 (82), Магнит КРД 100 → 300 (300), Верный 80 → 100 (117), АРСТ Логистика 50 → 70 (77). Снижены: Лента ЧЛБ 200 → 170 (172), Пятёрочка ЧЛБ 100 → 80 (84), Лента КЗН 200 → 180 (180), Пятёрочка КЗН 10 → 2 (2), Лента КРД 1 100 → 550 (565), Лента СПБ 150 → 100 (109), Рэми 90 → 60 (68), Сбер Логистика 100 → 20 (22), Нойтэк 60 → 50 (54), Ламода 130 → 80 (80). Без плана (строки Аллы): Дикси СПБ 32, Магнит 7, Вкусвилл 59, Ламода 70, Трастлайн 4, Нойтэк 18, Сбер Логистика 119; всего 309 лидов за 39 883 ₽. План Авито выполнили 16 из 16 проектов. Дороже всего лид: Вкусвилл (Алла) 268 ₽ (неделей раньше 175), Лента СПБ 172 ₽ (неделей раньше 114). Потрачено 163 305 из 401 500 ₽ недельного бюджета Авито (41%), ни один проект за бюджет не вышел; ближе всего Магнит КРД 64%, АРСТ Логистика 63%, Лента СПБ 62%."
        },
        {
          "type": "warning",
          "title": "Вышедшие: Даниил 18 (3,6% → 1,6%), Диана 44 (0,7% → 1,7%)",
          "text": "ОПИ: Курьеры 5 из 305 (1,6%), Инвентаризация Вахта 5 из 29 (17,2%), Инвентаризация 5 из 22 (22,7%), ЛЕНТА КЗН 1 из 203 (0,5%), ЛЕНТА КРД 1 из 145 (0,7%), МАГНИТ КРД 1 из 46 (2,2%); у остальных 3 проекта нули, в том числе Пирелли (244 лида) и ЛЕНТА ЧЛБ (73 лида). Конверсия Даниила 3,6% → 1,6%, стоимость вышедшего 2 644 → 5 307 ₽. ДРС: Урбан Дикси МСК 11 из 75 (14,7%), Ламода 8 из 80 (10,0%), АРСТ Логистика 8 из 77 (10,4%), Табыш ЧЛБ 3 из 238 (1,3%), Нойтэк 3 из 54 (5,6%), Магнит (Алла) 3 из 7 (42,9%), Лента КЗН 2 из 180 (1,1%), Лента СПБ 2 из 109 (1,8%), Пятёрочка ЧЛБ 1 из 84 (1,2%), Вкусвилл (Алла) 1 из 59 (1,7%), Дикси СПБ (Алла) 1 из 32 (3,1%), Сбер Логистика 1 из 22 (4,5%); у остальных 11 проектов нули, в том числе Лента КРД (565 лидов) и Магнит КРД (300 лидов). Конверсия Дианы 0,7% → 1,7%, стоимость вышедшего 12 125 → 4 618 ₽. Из Директа за 14–23.12 вышедших 0."
        },
        {
          "type": "success",
          "title": "Яндекс Директ: 136 лидов при плане 130 (105%), лид 963 → 589 ₽",
          "text": "По отчёту доп. каналов: Даниил 35 лидов при плане 30 (117%), Диана 101 лид при плане 100 (101%), цена лида у обоих 589 ₽. Расход 80 105 ₽ при плановом бюджете 131 760 ₽ (61%). Неделей раньше 89 лидов за 85 680 ₽: лидов +53% при расходе −7%. За 21–23.12 ещё 37 лидов за 24 182 ₽ (654 ₽ за лид), они вошли в неделю 21–27 декабря. Вышедших из Директа за 14–23.12: 0."
        },
        {
          "type": "warning",
          "title": "ВК: 0 лидов, бюджет перераспределён на Яндекс Директ",
          "text": "Расход и лиды ВК за неделю нулевые у обоих клиентов, как и неделей раньше: бюджет ВК перераспределён на Яндекс Директ, плана по ВК нет."
        },
        {
          "type": "success",
          "title": "Юла: 6 лидов без плана и без расхода",
          "text": "Плана по Юле нет. Диана 6 лидов, у Даниила 0, расход 0 ₽; неделей раньше 7 лидов, тоже без расхода. За 21–23.12 ещё 2 лида (Даниил 1, Диана 1), они вошли в неделю 21–27 декабря."
        },
        {
          "type": "warning",
          "title": "Подписчики ВК 1 814 → 1 812 (−2)",
          "text": "−2 против +1 неделей раньше: без рекламы ВК сообщество начало терять подписчиков."
        }
      ],
      "projects": [
        {
          "name": "ЛЕНТА КЗН",
          "plan": 200,
          "fact": 203,
          "cpl": 84,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 70,
          "fact": 73,
          "cpl": 83,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 300,
          "fact": 305,
          "cpl": 102,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 20,
          "fact": 22,
          "cpl": 275,
          "hidden": false
        },
        {
          "name": "МАГНИТ КРД",
          "plan": 40,
          "fact": 46,
          "cpl": 69,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 150,
          "fact": 145,
          "cpl": 52,
          "hidden": false
        },
        {
          "name": "Пятёрочка ЧЛБ",
          "plan": 30,
          "fact": 35,
          "cpl": 80,
          "hidden": false
        },
        {
          "name": "Пирелли",
          "plan": 240,
          "fact": 244,
          "cpl": 80,
          "hidden": false
        },
        {
          "name": "Инвентаризация Вахта",
          "plan": 30,
          "fact": 29,
          "cpl": 82,
          "hidden": false
        }
      ],
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 814 → 1 812 (−2)"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "6 (ВК 0 + Юла 6)"
            },
            {
              "label": "Расход",
              "value": "ВК 0 ₽ · Юла 0 ₽"
            },
            {
              "label": "Цена лида",
              "value": "ВК: лидов нет · Юла: без расхода"
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      },
      "urban": {
        "leads": 75,
        "cpl": 106,
        "spend": 7955,
        "adapted": 11,
        "conversion": 14.67
      },
      "chlbkzn": {
        "leads": 758,
        "cpl": 66,
        "spend": 50017,
        "adapted": 6,
        "conversion": 0.79
      }
    },
    {
      "label": "21–27 декабря",
      "avito": {
        "leads": 586,
        "plan": 577,
        "planNote": null,
        "cpl": 89,
        "budget": 51918
      },
      "vk": 0,
      "yula": 2,
      "vkyulaNote": "ВК, Юла и Директ за 21.12–27.12 по отчёту доп. каналов",
      "extraKpi": {
        "label": "Проекты ДРС",
        "value": "2188",
        "sub": "ЧЛБ+КЗН 567 · Лента КРД 397 · Магнит КРД 187 · Лента СПБ 77 · Рэми 57 · Кирилл 600 (Вкусвилл 550) · Алла 303 (Урбан 70)",
        "notes": [
          "↓ CPL Урбан 106 → 102 ₽, лиды 75 → 70, в таблице без плана",
          "↑ CPL ЧЛБ+КЗН 66 → 69 ₽, лиды 758 → 567",
          "Лента КРД 565 → 397 (план 550 → 400), цена лида 65 → 61 ₽",
          "Лента СПБ 109 → 77 (план 100 → 70), цена лида 172 → 90 ₽",
          "Проекты Кирилла 233 → 600 лидов, из них Вкусвилл 550 (новая строка, 47 675 ₽)",
          "Проекты Аллы: 303 лида за 36 761 ₽, из них Урбан 70"
        ]
      },
      "alerts": [
        {
          "type": "success",
          "title": "ОПИ: план 607 по всем каналам выполнен на 100%, CPL Авито 87 → 89 ₽",
          "text": "Все каналы: 607 лидов при плане 607 (Авито 586 из 577, 102%; Директ 20 из 30; ВК 0 (плана нет); Юла 1 без плана). Авито: 1 102 → 586 лидов (−47%) при расходе 95 529 → 51 918 ₽ (−46%), CPL почти не изменился: лиды снизились вместе с бюджетом. Планы снижены: ЛЕНТА КЗН 200 → 43 (43), ЛЕНТА ЧЛБ 70 → 24 (24), Инвентаризация 20 → 7 (7), МАГНИТ КРД 40 → 13 (13), ЛЕНТА КРД 150 → 80 (81), Пирелли 240 → 80 (80). Без плана и без лидов на этой неделе: Инвентаризация Вахта. План Авито выполнили 7 из 8 проектов, ниже плана Пятёрочка ЧЛБ 0 из 30 (лидов и расхода нет). Дороже всего лид: Инвентаризация 632 ₽ (неделей раньше 275), Курьеры 93 ₽ (неделей раньше 102). Потрачено 51 918 из 262 000 ₽ недельного бюджета Авито (20%), ни один проект за бюджет не вышел; ближе всего Курьеры 42%, ЛЕНТА КРД 23%, Пирелли 20%."
        },
        {
          "type": "success",
          "title": "ДРС: план 1 363 по всем каналам выполнен на 164%, CPL Авито 80 → 79 ₽",
          "text": "Все каналы: 2 239 лидов при плане 1 363 (Авито 2 188 из 1 263, 173%; Директ 50 из 100; ВК 0 (плана нет); Юла 1 без плана). Проекты с планом дали 1 285 из 1 263 (102%), остальное строки без плана. Авито: 2 534 → 2 188 лидов (−14%) при расходе 203 188 → 172 762 ₽ (−15%), CPL почти не изменился: лиды снизились вместе с бюджетом. Планы подняты: Лента КЗН 180 → 230 (231), Пятёрочка КЗН 2 → 3 (3). Снижены: Табыш ЧЛБ 230 → 150 (160), Лента ЧЛБ 170 → 80 (80), Пятёрочка ЧЛБ 80 → 40 (42), Табыш КЗН 80 → 50 (51), Лента КРД 550 → 400 (397), Магнит КРД 300 → 180 (187), Лента СПБ 100 → 70 (77). Проекты Кирилла без плана: Вкусвилл 550 (новая строка), Ламода 36, АРСТ Логистика 7, Сбер Логистика 5, Нойтэк 2; всего 600 лидов за 52 284 ₽ (неделей раньше у них был план 220). Проекты Аллы без плана: Урбан Дикси МСК 70 (неделей раньше план 70), Дикси СПБ 40, Магнит 40, Вкусвилл 62, Ламода 35, Сбер Логистика 56; всего 303 лида за 36 761 ₽. Без плана и без лидов на этой неделе: Верный, Трастлайн (Алла), Нойтэк (Алла). План Авито выполнили 8 из 10 проектов, ниже плана Лента КРД 397 из 400, Рэми 57 из 60. Дороже всего лид: Вкусвилл (Алла) 242 ₽ (неделей раньше 268), АРСТ Логистика 117 ₽ (неделей раньше 123). Потрачено 95 457 из 391 500 ₽ недельного бюджета Авито (24%), ни один проект за бюджет не вышел; ближе всего Лента КЗН 49%, Урбан Дикси МСК 48%, Магнит КРД 38%. Без недельного бюджета в таблице: Вкусвилл 47 675 ₽."
        },
        {
          "type": "warning",
          "title": "Вышедшие: Даниил 12 (1,6% → 2,0%), Диана 52 (1,7% → 2,4%)",
          "text": "ОПИ: Курьеры 7 из 338 (2,1%), ЛЕНТА КРД 2 из 81 (2,5%), Пирелли 1 из 80 (1,3%), ЛЕНТА КЗН 1 из 43 (2,3%), МАГНИТ КРД 1 из 13 (7,7%); нули у ЛЕНТА ЧЛБ (24 лида) и Инвентаризации (7 лидов). Конверсия Даниила 1,6% → 2,0%, стоимость вышедшего 5 307 → 4 327 ₽. ДРС: Вкусвилл 20 из 550 (3,6%), АРСТ Логистика 9 на 7 лидов недели, Табыш ЧЛБ 5 из 160 (3,1%), Урбан Дикси МСК 4 из 70 (5,7%), Магнит (Алла) 4 из 40 (10,0%), Вкусвилл (Алла) 2 из 62 (3,2%), Сбер Логистика (Алла) 2 из 56 (3,6%), Ламода 2 из 36 (5,6%), Лента КЗН 1 из 231 (0,4%), Табыш КЗН 1 из 51 (2,0%), Дикси СПБ (Алла) 1 из 40 (2,5%), Сбер Логистика 1 из 5 (20,0%); у остальных 9 проектов нули, в том числе Лента КРД (397 лидов) и Магнит КРД (187 лидов). Конверсия Дианы 1,7% → 2,4%; отдел маркетинга без проектов Аллы и Кирилла 7 из 1 285 (0,4% → 0,5%), проекты Кирилла 32 из 600 (8,6% → 5,3%), проекты Аллы вместе с Урбан Дикси МСК 13 из 303 (4,2% → 4,3%). Стоимость вышедшего по Диане в целом 4 618 → 3 322 ₽. Из Директа за 21–29.12 вышедших 0."
        },
        {
          "type": "warning",
          "title": "Яндекс Директ: 70 лидов при плане 130 (54%), лид 589 → 718 ₽",
          "text": "По отчёту доп. каналов: Даниил 20 лидов при плане 30 (67%), Диана 50 лидов при плане 100 (50%), цена лида у обоих 718 ₽. Расход 50 253 ₽ при плановом бюджете 131 760 ₽ (38%). За 28–29.12 ещё 10 лидов за 6 178 ₽ (618 ₽ за лид), они пойдут в неделю 28 декабря–3 января. Вышедших из Директа за 21–29.12: 0."
        },
        {
          "type": "warning",
          "title": "ВК: 0 лидов, бюджет перераспределён на Яндекс Директ",
          "text": "Расход и лиды ВК за неделю нулевые у обоих клиентов: бюджет ВК перераспределён на Яндекс Директ, плана по ВК нет."
        },
        {
          "type": "success",
          "title": "Юла: 2 лида без плана и без расхода",
          "text": "Плана по Юле нет. Даниил 1 лид, Диана 1, расход 0 ₽. За 28–29.12 новых лидов Юлы нет."
        },
        {
          "type": "warning",
          "title": "Подписчики ВК 1 812 → 1 810 (−2)",
          "text": "−2, как и неделей раньше: без рекламы ВК сообщество продолжает терять подписчиков."
        }
      ],
      "projects": [
        {
          "name": "ЛЕНТА КЗН",
          "plan": 43,
          "fact": 43,
          "cpl": 83,
          "hidden": false
        },
        {
          "name": "ЛЕНТА ЧЛБ",
          "plan": 24,
          "fact": 24,
          "cpl": 77,
          "hidden": false
        },
        {
          "name": "Курьеры",
          "plan": 300,
          "fact": 338,
          "cpl": 93,
          "hidden": false
        },
        {
          "name": "Инвентаризация",
          "plan": 7,
          "fact": 7,
          "cpl": 632,
          "hidden": false
        },
        {
          "name": "МАГНИТ КРД",
          "plan": 13,
          "fact": 13,
          "cpl": 49,
          "hidden": false
        },
        {
          "name": "ЛЕНТА КРД",
          "plan": 80,
          "fact": 81,
          "cpl": 51,
          "hidden": false
        },
        {
          "name": "Пятёрочка ЧЛБ",
          "plan": 30,
          "fact": 0,
          "cpl": null,
          "hidden": false
        },
        {
          "name": "Пирелли",
          "plan": 80,
          "fact": 80,
          "cpl": 73,
          "hidden": false
        }
      ],
      "social": [
        {
          "name": "💙 ВКонтакте",
          "platform": "таргет / сообщество",
          "stats": [
            {
              "label": "Подписчики",
              "value": "1 812 → 1 810 (−2)"
            },
            {
              "label": "Лиды ВК / Юла",
              "value": "2 (ВК 0 + Юла 2)"
            },
            {
              "label": "Расход",
              "value": "ВК 0 ₽ · Юла 0 ₽"
            },
            {
              "label": "Цена лида",
              "value": "ВК: лидов нет · Юла: без расхода"
            }
          ]
        },
        {
          "name": "📣 Битрикс24",
          "platform": "SMM · лента портала",
          "stats": [
            {
              "label": "Публикации",
              "value": "6"
            },
            {
              "label": "Просмотры",
              "value": "1 074"
            },
            {
              "label": "Лайки / комментарии",
              "value": "120 / 37"
            }
          ],
          "posts": [
            {
              "date": "21.12",
              "title": "Новогодний праздник в детском доме в Коломне",
              "views": 184,
              "likes": 31,
              "comments": 0
            },
            {
              "date": "22.12",
              "title": "Новогодние подарки детям",
              "views": 162,
              "likes": 12,
              "comments": 0
            },
            {
              "date": "22.12",
              "title": "День рождения сотрудника",
              "views": 172,
              "likes": 20,
              "comments": 13
            },
            {
              "date": "22.12",
              "title": "Новогодний праздник в приюте Одинцовского района",
              "views": 194,
              "likes": 19,
              "comments": 0
            },
            {
              "date": "24.12",
              "title": "День рождения сотрудника",
              "views": 172,
              "likes": 17,
              "comments": 22
            },
            {
              "date": "24.12",
              "title": "Видео: кем вы были на новогоднем утреннике?",
              "views": 190,
              "likes": 21,
              "comments": 2
            }
          ]
        }
      ],
      "tg": {
        "value": null,
        "sub": "пакеты",
        "details": []
      },
      "urban": {
        "leads": 70,
        "cpl": 102,
        "spend": 7131,
        "adapted": 4,
        "conversion": 5.71
      },
      "chlbkzn": {
        "leads": 567,
        "cpl": 69,
        "spend": 39088,
        "adapted": 7,
        "conversion": 1.23
      }
    }
  ],
  "tasks": [
    "Telegram-бот с новой логикой подключения к искусственному интеллекту",
    "Завершить публикацию сайтов ЮЛ на домены",
    "Согласовать логотипы юридических лиц",
    "Разработка дизайна мерча РМ Групп",
    "Увеличение подписчиков Telegram-канала",
    "Увеличение подписчиков ВКонтакте",
    "Согласовать структуру сайта РМ Групп и запустить в работу",
    "Согласование брендбука бренда в ресурсе",
    "Презентация для отдела продаж",
    "Размещение рекламных объявлений по потребности ОПИ и ОБ",
    "Внедрить автоматизацию Авито — свыше 5 объявлений по курьерке"
  ]
};
