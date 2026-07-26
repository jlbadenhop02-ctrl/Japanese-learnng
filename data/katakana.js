// Katakana – vollständige Zeichensätze inkl. erweiterter Lehnwort-Kombinationen
const KATAKANA = [
  // --- Seion (Grundzeichen) ---
  { kana: "ア", romaji: "a", group: "seion" },
  { kana: "イ", romaji: "i", group: "seion" },
  { kana: "ウ", romaji: "u", group: "seion" },
  { kana: "エ", romaji: "e", group: "seion" },
  { kana: "オ", romaji: "o", group: "seion" },

  { kana: "カ", romaji: "ka", group: "seion" },
  { kana: "キ", romaji: "ki", group: "seion" },
  { kana: "ク", romaji: "ku", group: "seion" },
  { kana: "ケ", romaji: "ke", group: "seion" },
  { kana: "コ", romaji: "ko", group: "seion" },

  { kana: "サ", romaji: "sa", group: "seion" },
  { kana: "シ", romaji: "shi", group: "seion" },
  { kana: "ス", romaji: "su", group: "seion" },
  { kana: "セ", romaji: "se", group: "seion" },
  { kana: "ソ", romaji: "so", group: "seion" },

  { kana: "タ", romaji: "ta", group: "seion" },
  { kana: "チ", romaji: "chi", group: "seion" },
  { kana: "ツ", romaji: "tsu", group: "seion" },
  { kana: "テ", romaji: "te", group: "seion" },
  { kana: "ト", romaji: "to", group: "seion" },

  { kana: "ナ", romaji: "na", group: "seion" },
  { kana: "ニ", romaji: "ni", group: "seion" },
  { kana: "ヌ", romaji: "nu", group: "seion" },
  { kana: "ネ", romaji: "ne", group: "seion" },
  { kana: "ノ", romaji: "no", group: "seion" },

  { kana: "ハ", romaji: "ha", group: "seion" },
  { kana: "ヒ", romaji: "hi", group: "seion" },
  { kana: "フ", romaji: "fu", group: "seion" },
  { kana: "ヘ", romaji: "he", group: "seion" },
  { kana: "ホ", romaji: "ho", group: "seion" },

  { kana: "マ", romaji: "ma", group: "seion" },
  { kana: "ミ", romaji: "mi", group: "seion" },
  { kana: "ム", romaji: "mu", group: "seion" },
  { kana: "メ", romaji: "me", group: "seion" },
  { kana: "モ", romaji: "mo", group: "seion" },

  { kana: "ヤ", romaji: "ya", group: "seion" },
  { kana: "ユ", romaji: "yu", group: "seion" },
  { kana: "ヨ", romaji: "yo", group: "seion" },

  { kana: "ラ", romaji: "ra", group: "seion" },
  { kana: "リ", romaji: "ri", group: "seion" },
  { kana: "ル", romaji: "ru", group: "seion" },
  { kana: "レ", romaji: "re", group: "seion" },
  { kana: "ロ", romaji: "ro", group: "seion" },

  { kana: "ワ", romaji: "wa", group: "seion" },
  { kana: "ヲ", romaji: "wo", group: "seion" },
  { kana: "ン", romaji: "n", group: "seion" },

  // --- Dakuon / Handakuon ---
  { kana: "ガ", romaji: "ga", group: "dakuon" },
  { kana: "ギ", romaji: "gi", group: "dakuon" },
  { kana: "グ", romaji: "gu", group: "dakuon" },
  { kana: "ゲ", romaji: "ge", group: "dakuon" },
  { kana: "ゴ", romaji: "go", group: "dakuon" },

  { kana: "ザ", romaji: "za", group: "dakuon" },
  { kana: "ジ", romaji: "ji", group: "dakuon" },
  { kana: "ズ", romaji: "zu", group: "dakuon" },
  { kana: "ゼ", romaji: "ze", group: "dakuon" },
  { kana: "ゾ", romaji: "zo", group: "dakuon" },

  { kana: "ダ", romaji: "da", group: "dakuon" },
  { kana: "ヂ", romaji: "ji", group: "dakuon" },
  { kana: "ヅ", romaji: "zu", group: "dakuon" },
  { kana: "デ", romaji: "de", group: "dakuon" },
  { kana: "ド", romaji: "do", group: "dakuon" },

  { kana: "バ", romaji: "ba", group: "dakuon" },
  { kana: "ビ", romaji: "bi", group: "dakuon" },
  { kana: "ブ", romaji: "bu", group: "dakuon" },
  { kana: "ベ", romaji: "be", group: "dakuon" },
  { kana: "ボ", romaji: "bo", group: "dakuon" },

  { kana: "パ", romaji: "pa", group: "dakuon" },
  { kana: "ピ", romaji: "pi", group: "dakuon" },
  { kana: "プ", romaji: "pu", group: "dakuon" },
  { kana: "ペ", romaji: "pe", group: "dakuon" },
  { kana: "ポ", romaji: "po", group: "dakuon" },

  // --- Yōon (Kombinationen) ---
  { kana: "キャ", romaji: "kya", group: "yoon" },
  { kana: "キュ", romaji: "kyu", group: "yoon" },
  { kana: "キョ", romaji: "kyo", group: "yoon" },

  { kana: "シャ", romaji: "sha", group: "yoon" },
  { kana: "シュ", romaji: "shu", group: "yoon" },
  { kana: "ショ", romaji: "sho", group: "yoon" },

  { kana: "チャ", romaji: "cha", group: "yoon" },
  { kana: "チュ", romaji: "chu", group: "yoon" },
  { kana: "チョ", romaji: "cho", group: "yoon" },

  { kana: "ニャ", romaji: "nya", group: "yoon" },
  { kana: "ニュ", romaji: "nyu", group: "yoon" },
  { kana: "ニョ", romaji: "nyo", group: "yoon" },

  { kana: "ヒャ", romaji: "hya", group: "yoon" },
  { kana: "ヒュ", romaji: "hyu", group: "yoon" },
  { kana: "ヒョ", romaji: "hyo", group: "yoon" },

  { kana: "ミャ", romaji: "mya", group: "yoon" },
  { kana: "ミュ", romaji: "myu", group: "yoon" },
  { kana: "ミョ", romaji: "myo", group: "yoon" },

  { kana: "リャ", romaji: "rya", group: "yoon" },
  { kana: "リュ", romaji: "ryu", group: "yoon" },
  { kana: "リョ", romaji: "ryo", group: "yoon" },

  { kana: "ギャ", romaji: "gya", group: "yoon" },
  { kana: "ギュ", romaji: "gyu", group: "yoon" },
  { kana: "ギョ", romaji: "gyo", group: "yoon" },

  { kana: "ジャ", romaji: "ja", group: "yoon" },
  { kana: "ジュ", romaji: "ju", group: "yoon" },
  { kana: "ジョ", romaji: "jo", group: "yoon" },

  { kana: "ビャ", romaji: "bya", group: "yoon" },
  { kana: "ビュ", romaji: "byu", group: "yoon" },
  { kana: "ビョ", romaji: "byo", group: "yoon" },

  { kana: "ピャ", romaji: "pya", group: "yoon" },
  { kana: "ピュ", romaji: "pyu", group: "yoon" },
  { kana: "ピョ", romaji: "pyo", group: "yoon" },

  // --- Erweiterte Katakana (für Lehnwörter, z.B. ファイル "Datei", パーティー "Party") ---
  { kana: "ファ", romaji: "fa", group: "extra" },
  { kana: "フィ", romaji: "fi", group: "extra" },
  { kana: "フェ", romaji: "fe", group: "extra" },
  { kana: "フォ", romaji: "fo", group: "extra" },
  { kana: "ヴァ", romaji: "va", group: "extra" },
  { kana: "ヴィ", romaji: "vi", group: "extra" },
  { kana: "ヴ", romaji: "vu", group: "extra" },
  { kana: "ヴェ", romaji: "ve", group: "extra" },
  { kana: "ヴォ", romaji: "vo", group: "extra" },
  { kana: "ティ", romaji: "ti", group: "extra" },
  { kana: "ディ", romaji: "di", group: "extra" },
  { kana: "トゥ", romaji: "tu", group: "extra" },
  { kana: "ドゥ", romaji: "du", group: "extra" },
  { kana: "ウィ", romaji: "wi", group: "extra" },
  { kana: "ウェ", romaji: "we", group: "extra" },
  { kana: "ウォ", romaji: "wo", group: "extra" },
  { kana: "チェ", romaji: "che", group: "extra" },
  { kana: "ジェ", romaji: "je", group: "extra" },
  { kana: "シェ", romaji: "she", group: "extra" },
];
