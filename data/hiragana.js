// Hiragana – vollständige Zeichensätze
// group: 'seion' (Grundzeichen), 'dakuon' (Dakuten/Handakuten), 'yoon' (Kombinationen)
const HIRAGANA = [
  // --- Seion (Grundzeichen) ---
  { kana: "あ", romaji: "a", group: "seion" },
  { kana: "い", romaji: "i", group: "seion" },
  { kana: "う", romaji: "u", group: "seion" },
  { kana: "え", romaji: "e", group: "seion" },
  { kana: "お", romaji: "o", group: "seion" },

  { kana: "か", romaji: "ka", group: "seion" },
  { kana: "き", romaji: "ki", group: "seion" },
  { kana: "く", romaji: "ku", group: "seion" },
  { kana: "け", romaji: "ke", group: "seion" },
  { kana: "こ", romaji: "ko", group: "seion" },

  { kana: "さ", romaji: "sa", group: "seion" },
  { kana: "し", romaji: "shi", group: "seion" },
  { kana: "す", romaji: "su", group: "seion" },
  { kana: "せ", romaji: "se", group: "seion" },
  { kana: "そ", romaji: "so", group: "seion" },

  { kana: "た", romaji: "ta", group: "seion" },
  { kana: "ち", romaji: "chi", group: "seion" },
  { kana: "つ", romaji: "tsu", group: "seion" },
  { kana: "て", romaji: "te", group: "seion" },
  { kana: "と", romaji: "to", group: "seion" },

  { kana: "な", romaji: "na", group: "seion" },
  { kana: "に", romaji: "ni", group: "seion" },
  { kana: "ぬ", romaji: "nu", group: "seion" },
  { kana: "ね", romaji: "ne", group: "seion" },
  { kana: "の", romaji: "no", group: "seion" },

  { kana: "は", romaji: "ha", group: "seion" },
  { kana: "ひ", romaji: "hi", group: "seion" },
  { kana: "ふ", romaji: "fu", group: "seion" },
  { kana: "へ", romaji: "he", group: "seion" },
  { kana: "ほ", romaji: "ho", group: "seion" },

  { kana: "ま", romaji: "ma", group: "seion" },
  { kana: "み", romaji: "mi", group: "seion" },
  { kana: "む", romaji: "mu", group: "seion" },
  { kana: "め", romaji: "me", group: "seion" },
  { kana: "も", romaji: "mo", group: "seion" },

  { kana: "や", romaji: "ya", group: "seion" },
  { kana: "ゆ", romaji: "yu", group: "seion" },
  { kana: "よ", romaji: "yo", group: "seion" },

  { kana: "ら", romaji: "ra", group: "seion" },
  { kana: "り", romaji: "ri", group: "seion" },
  { kana: "る", romaji: "ru", group: "seion" },
  { kana: "れ", romaji: "re", group: "seion" },
  { kana: "ろ", romaji: "ro", group: "seion" },

  { kana: "わ", romaji: "wa", group: "seion" },
  { kana: "を", romaji: "wo", group: "seion" },
  { kana: "ん", romaji: "n", group: "seion" },

  // --- Dakuon / Handakuon ---
  { kana: "が", romaji: "ga", group: "dakuon" },
  { kana: "ぎ", romaji: "gi", group: "dakuon" },
  { kana: "ぐ", romaji: "gu", group: "dakuon" },
  { kana: "げ", romaji: "ge", group: "dakuon" },
  { kana: "ご", romaji: "go", group: "dakuon" },

  { kana: "ざ", romaji: "za", group: "dakuon" },
  { kana: "じ", romaji: "ji", group: "dakuon" },
  { kana: "ず", romaji: "zu", group: "dakuon" },
  { kana: "ぜ", romaji: "ze", group: "dakuon" },
  { kana: "ぞ", romaji: "zo", group: "dakuon" },

  { kana: "だ", romaji: "da", group: "dakuon" },
  { kana: "ぢ", romaji: "ji", group: "dakuon" },
  { kana: "づ", romaji: "zu", group: "dakuon" },
  { kana: "で", romaji: "de", group: "dakuon" },
  { kana: "ど", romaji: "do", group: "dakuon" },

  { kana: "ば", romaji: "ba", group: "dakuon" },
  { kana: "び", romaji: "bi", group: "dakuon" },
  { kana: "ぶ", romaji: "bu", group: "dakuon" },
  { kana: "べ", romaji: "be", group: "dakuon" },
  { kana: "ぼ", romaji: "bo", group: "dakuon" },

  { kana: "ぱ", romaji: "pa", group: "dakuon" },
  { kana: "ぴ", romaji: "pi", group: "dakuon" },
  { kana: "ぷ", romaji: "pu", group: "dakuon" },
  { kana: "ぺ", romaji: "pe", group: "dakuon" },
  { kana: "ぽ", romaji: "po", group: "dakuon" },

  // --- Yōon (Kombinationen) ---
  { kana: "きゃ", romaji: "kya", group: "yoon" },
  { kana: "きゅ", romaji: "kyu", group: "yoon" },
  { kana: "きょ", romaji: "kyo", group: "yoon" },

  { kana: "しゃ", romaji: "sha", group: "yoon" },
  { kana: "しゅ", romaji: "shu", group: "yoon" },
  { kana: "しょ", romaji: "sho", group: "yoon" },

  { kana: "ちゃ", romaji: "cha", group: "yoon" },
  { kana: "ちゅ", romaji: "chu", group: "yoon" },
  { kana: "ちょ", romaji: "cho", group: "yoon" },

  { kana: "にゃ", romaji: "nya", group: "yoon" },
  { kana: "にゅ", romaji: "nyu", group: "yoon" },
  { kana: "にょ", romaji: "nyo", group: "yoon" },

  { kana: "ひゃ", romaji: "hya", group: "yoon" },
  { kana: "ひゅ", romaji: "hyu", group: "yoon" },
  { kana: "ひょ", romaji: "hyo", group: "yoon" },

  { kana: "みゃ", romaji: "mya", group: "yoon" },
  { kana: "みゅ", romaji: "myu", group: "yoon" },
  { kana: "みょ", romaji: "myo", group: "yoon" },

  { kana: "りゃ", romaji: "rya", group: "yoon" },
  { kana: "りゅ", romaji: "ryu", group: "yoon" },
  { kana: "りょ", romaji: "ryo", group: "yoon" },

  { kana: "ぎゃ", romaji: "gya", group: "yoon" },
  { kana: "ぎゅ", romaji: "gyu", group: "yoon" },
  { kana: "ぎょ", romaji: "gyo", group: "yoon" },

  { kana: "じゃ", romaji: "ja", group: "yoon" },
  { kana: "じゅ", romaji: "ju", group: "yoon" },
  { kana: "じょ", romaji: "jo", group: "yoon" },

  { kana: "びゃ", romaji: "bya", group: "yoon" },
  { kana: "びゅ", romaji: "byu", group: "yoon" },
  { kana: "びょ", romaji: "byo", group: "yoon" },

  { kana: "ぴゃ", romaji: "pya", group: "yoon" },
  { kana: "ぴゅ", romaji: "pyu", group: "yoon" },
  { kana: "ぴょ", romaji: "pyo", group: "yoon" },
];
