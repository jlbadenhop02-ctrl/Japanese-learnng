// Redewendungen & Phrasen für den Alltag
const PHRASE_CATEGORIES = {
  begruessung: "挨拶 – Begrüßung & Vorstellung",
  hoeflichkeit: "礼儀 – Höflichkeit & Dank",
  restaurant: "レストラン – Im Restaurant",
  einkaufen: "買い物 – Einkaufen",
  reisen: "旅行 – Unterwegs & Wegfragen",
  notfall: "緊急 – Notfall & Hilfe",
  smalltalk: "会話 – Small Talk & Gefühle",
};

const PHRASES = [
  // Begrüßung & Vorstellung
  { jp: "こんにちは", romaji: "konnichiwa", de: "Guten Tag / Hallo", cat: "begruessung" },
  { jp: "おはようございます", romaji: "ohayou gozaimasu", de: "Guten Morgen", cat: "begruessung" },
  { jp: "こんばんは", romaji: "konbanwa", de: "Guten Abend", cat: "begruessung" },
  { jp: "おやすみなさい", romaji: "oyasumi nasai", de: "Gute Nacht", cat: "begruessung" },
  { jp: "はじめまして", romaji: "hajimemashite", de: "Freut mich (bei der ersten Begegnung)", cat: "begruessung" },
  { jp: "私は〜です", romaji: "watashi wa ~ desu", de: "Ich bin ~ / Ich heiße ~", cat: "begruessung" },
  { jp: "お名前は何ですか", romaji: "onamae wa nan desu ka", de: "Wie heißen Sie?", cat: "begruessung" },
  { jp: "よろしくお願いします", romaji: "yoroshiku onegaishimasu", de: "Schön, Sie kennenzulernen", cat: "begruessung" },
  { jp: "お元気ですか", romaji: "ogenki desu ka", de: "Wie geht es Ihnen?", cat: "begruessung" },
  { jp: "元気です", romaji: "genki desu", de: "Mir geht es gut", cat: "begruessung" },
  { jp: "さようなら", romaji: "sayounara", de: "Auf Wiedersehen", cat: "begruessung" },
  { jp: "またね", romaji: "mata ne", de: "Bis später (informell)", cat: "begruessung" },

  // Höflichkeit & Dank
  { jp: "ありがとうございます", romaji: "arigatou gozaimasu", de: "Vielen Dank", cat: "hoeflichkeit" },
  { jp: "どういたしまして", romaji: "dou itashimashite", de: "Gern geschehen", cat: "hoeflichkeit" },
  { jp: "すみません", romaji: "sumimasen", de: "Entschuldigung / Verzeihung", cat: "hoeflichkeit" },
  { jp: "ごめんなさい", romaji: "gomen nasai", de: "Es tut mir leid", cat: "hoeflichkeit" },
  { jp: "お願いします", romaji: "onegaishimasu", de: "Bitte (um etwas bitten)", cat: "hoeflichkeit" },
  { jp: "いただきます", romaji: "itadakimasu", de: "Guten Appetit (vor dem Essen)", cat: "hoeflichkeit" },
  { jp: "ごちそうさまでした", romaji: "gochisousama deshita", de: "Danke für das Essen (danach)", cat: "hoeflichkeit" },
  { jp: "失礼します", romaji: "shitsurei shimasu", de: "Entschuldigen Sie / Auf Wiedersehen (höflich)", cat: "hoeflichkeit" },

  // Im Restaurant
  { jp: "メニューをください", romaji: "menyuu o kudasai", de: "Die Speisekarte, bitte", cat: "restaurant" },
  { jp: "これをください", romaji: "kore o kudasai", de: "Das hier, bitte", cat: "restaurant" },
  { jp: "おすすめは何ですか", romaji: "osusume wa nan desu ka", de: "Was empfehlen Sie?", cat: "restaurant" },
  { jp: "お会計をお願いします", romaji: "okaikei o onegaishimasu", de: "Die Rechnung, bitte", cat: "restaurant" },
  { jp: "美味しいです", romaji: "oishii desu", de: "Es ist lecker", cat: "restaurant" },
  { jp: "水をください", romaji: "mizu o kudasai", de: "Wasser, bitte", cat: "restaurant" },
  { jp: "辛くないですか", romaji: "karakunai desu ka", de: "Ist das nicht scharf?", cat: "restaurant" },
  { jp: "アレルギーがあります", romaji: "arerugii ga arimasu", de: "Ich habe eine Allergie", cat: "restaurant" },

  // Einkaufen
  { jp: "これはいくらですか", romaji: "kore wa ikura desu ka", de: "Was kostet das?", cat: "einkaufen" },
  { jp: "高すぎます", romaji: "takasugimasu", de: "Das ist zu teuer", cat: "einkaufen" },
  { jp: "安くしてください", romaji: "yasuku shite kudasai", de: "Machen Sie es bitte billiger", cat: "einkaufen" },
  { jp: "試着してもいいですか", romaji: "shichaku shite mo ii desu ka", de: "Darf ich das anprobieren?", cat: "einkaufen" },
  { jp: "これにします", romaji: "kore ni shimasu", de: "Ich nehme das", cat: "einkaufen" },
  { jp: "カードで払えますか", romaji: "kaado de haraemasu ka", de: "Kann ich mit Karte zahlen?", cat: "einkaufen" },

  // Unterwegs & Wegfragen
  { jp: "すみません、駅はどこですか", romaji: "sumimasen, eki wa doko desu ka", de: "Entschuldigung, wo ist der Bahnhof?", cat: "reisen" },
  { jp: "トイレはどこですか", romaji: "toire wa doko desu ka", de: "Wo ist die Toilette?", cat: "reisen" },
  { jp: "まっすぐ行ってください", romaji: "massugu itte kudasai", de: "Gehen Sie geradeaus", cat: "reisen" },
  { jp: "右に曲がってください", romaji: "migi ni magatte kudasai", de: "Biegen Sie rechts ab", cat: "reisen" },
  { jp: "左に曲がってください", romaji: "hidari ni magatte kudasai", de: "Biegen Sie links ab", cat: "reisen" },
  { jp: "ここから遠いですか", romaji: "koko kara tooi desu ka", de: "Ist das weit von hier?", cat: "reisen" },
  { jp: "道に迷いました", romaji: "michi ni mayoimashita", de: "Ich habe mich verlaufen", cat: "reisen" },
  { jp: "切符はどこで買えますか", romaji: "kippu wa doko de kaemasu ka", de: "Wo kann ich ein Ticket kaufen?", cat: "reisen" },

  // Notfall & Hilfe
  { jp: "助けてください", romaji: "tasukete kudasai", de: "Bitte helfen Sie mir!", cat: "notfall" },
  { jp: "救急車を呼んでください", romaji: "kyuukyuusha o yonde kudasai", de: "Rufen Sie bitte einen Krankenwagen!", cat: "notfall" },
  { jp: "警察を呼んでください", romaji: "keisatsu o yonde kudasai", de: "Rufen Sie bitte die Polizei!", cat: "notfall" },
  { jp: "気分が悪いです", romaji: "kibun ga warui desu", de: "Mir ist schlecht", cat: "notfall" },
  { jp: "日本語が分かりません", romaji: "nihongo ga wakarimasen", de: "Ich verstehe kein Japanisch", cat: "notfall" },
  { jp: "英語を話せますか", romaji: "eigo o hanasemasu ka", de: "Sprechen Sie Englisch?", cat: "notfall" },

  // Small Talk & Gefühle
  { jp: "今日はいい天気ですね", romaji: "kyou wa ii tenki desu ne", de: "Heute ist schönes Wetter, nicht wahr?", cat: "smalltalk" },
  { jp: "日本が好きです", romaji: "nihon ga suki desu", de: "Ich mag Japan", cat: "smalltalk" },
  { jp: "とても嬉しいです", romaji: "totemo ureshii desu", de: "Ich freue mich sehr", cat: "smalltalk" },
  { jp: "疲れました", romaji: "tsukaremashita", de: "Ich bin müde", cat: "smalltalk" },
  { jp: "お腹が空きました", romaji: "onaka ga sukimashita", de: "Ich habe Hunger", cat: "smalltalk" },
  { jp: "喉が渇きました", romaji: "nodo ga kawakimashita", de: "Ich habe Durst", cat: "smalltalk" },
  { jp: "頑張ってください", romaji: "ganbatte kudasai", de: "Viel Erfolg! / Streng dich an!", cat: "smalltalk" },
  { jp: "気をつけて", romaji: "ki o tsukete", de: "Pass auf dich auf", cat: "smalltalk" },
];
