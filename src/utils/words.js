export const englishWords = [
  "the", "be", "to", "of", "and", "a", "in", "that", "have", "i", "it", "for", "not", "on", "with", "he", "as", "you", 
  "do", "at", "this", "but", "his", "by", "from", "they", "we", "say", "her", "she", "or", "an", "will", "my", "one", 
  "all", "would", "there", "their", "what", "so", "up", "out", "if", "about", "who", "get", "which", "go", "me", "when", 
  "make", "can", "like", "time", "no", "just", "him", "know", "take", "people", "into", "year", "your", "good", "some", 
  "could", "them", "see", "other", "than", "then", "now", "look", "only", "come", "its", "over", "think", "also", "back", 
  "after", "use", "two", "how", "our", "work", "first", "well", "way", "even", "new", "want", "because", "any", "these", 
  "give", "day", "most", "us", "water", "long", "little", "very", "afternoon", "again", "against", "always", "another", 
  "around", "became", "begin", "behind", "believe", "between", "books", "both", "boy", "brought", "call", "came", 
  "change", "child", "city", "close", "country", "course", "cut", "death", "decide", "different", "door", "draw", 
  "early", "earth", "easy", "end", "enough", "even", "ever", "every", "example", "eye", "face", "fact", "fall", 
  "family", "far", "father", "fear", "feel", "few", "field", "figure", "find", "fire", "fish", "five", "food", 
  "force", "form", "found", "four", "friend", "front", "full", "game", "general", "girl", "give", "glass", "gold", 
  "got", "government", "great", "green", "ground", "group", "grow", "half", "hand", "hang", "happy", "hard", "head", 
  "hear", "heart", "heavy", "held", "help", "high", "himself", "hold", "home", "hope", "horse", "hot", "hour", 
  "house", "hundred", "idea", "important", "interest", "itself", "keep", "kind", "king", "knew", "know", "land", 
  "large", "last", "late", "later", "laugh", "lead", "learn", "leave", "left", "less", "letter", "life", "light", 
  "line", "list", "live", "lives", "lost", "love", "low", "main", "major", "make", "making", "man", "many", "map"
];

export const spanishWords = [
  "el", "la", "los", "que", "un", "una", "y", "en", "para", "por", "con", "su", "sus", "al", "del", "como", "mas", "o", 
  "pero", "este", "esta", "estos", "estas", "todo", "toda", "todos", "todas", "hacer", "hace", "hecho", "ver", "visto", 
  "ir", "voy", "va", "van", "querer", "quiero", "quiere", "bien", "mal", "bueno", "buena", "tiempo", "ano", "anos", 
  "dia", "dias", "vida", "vidas", "hombre", "hombres", "mujer", "mujeres", "nino", "ninos", "casa", "casas", "trabajo", 
  "mundo", "mundos", "mano", "manos", "parte", "partes", "forma", "formas", "caso", "casos", "pais", "paises", "lugar", 
  "lugares", "punto", "puntos", "gobierno", "grupo", "grupos", "hecho", "hechos", "momento", "momentos", "modo", "modos", 
  "palabra", "palabras", "nombre", "nombres", "padre", "madre", "hijo", "hija", "hijos", "hermano", "hermana", "amigo", 
  "amiga", "amigos", "gente", "pueblo", "ciudad", "ciudades", "tierra", "cielo", "agua", "fuego", "aire", "luz", "noche", 
  "noches", "tarde", "tardes", "manana", "mananas", "semana", "semanas", "mes", "meses", "hora", "horas", "fin", "fines", 
  "obra", "obras", "ley", "leyes", "fuerza", "fuerzas", "cuerpo", "cuerpos", "cabo", "cabos", "valor", "valores", 
  "derecho", "derechos", "deber", "deberes", "razon", "razones", "social", "politico", "economico", "nacional"
];

export const codeSnippets = [
  "const", "let", "var", "function", "return", "import", "export", "default", "from", "class", "extends", "constructor", 
  "super", "this", "new", "if", "else", "switch", "case", "break", "continue", "for", "while", "do", "try", "catch", 
  "finally", "throw", "async", "await", "promise", "resolve", "reject", "then", "catch", "map", "filter", "reduce", 
  "forEach", "find", "some", "every", "push", "pop", "shift", "unshift", "slice", "splice", "indexOf", "includes", 
  "length", "console.log", "document.getElementById", "addEventListener", "useState", "useEffect", "useContext", 
  "useRef", "useMemo", "useCallback", "div", "span", "button", "className", "onClick", "onSubmit", "onChange", 
  "undefined", "null", "true", "false", "NaN", "typeof", "instanceof", "void", "delete", "yield", "generator"
];

export const quotes = [
  {
    text: "The only limit to our realization of tomorrow will be our doubts of today.",
    source: "Franklin D. Roosevelt"
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    source: "Winston Churchill"
  },
  {
    text: "In the middle of difficulty lies opportunity. The measure of intelligence is the ability to change.",
    source: "Albert Einstein"
  },
  {
    text: "Do not go where the path may lead, go instead where there is no path and leave a trail.",
    source: "Ralph Waldo Emerson"
  },
  {
    text: "What you get by achieving your goals is not as important as what you become by achieving your goals.",
    source: "Zig Ziglar"
  },
  {
    text: "It is during our darkest moments that we must focus to see the light.",
    source: "Aristotle"
  },
  {
    text: "Believe you can and you're halfway there. Keep your face always toward the sunshine.",
    source: "Theodore Roosevelt"
  },
  {
    text: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",
    source: "Ralph Waldo Emerson"
  },
  {
    text: "Code is like humor. When you have to explain it, it's bad.",
    source: "Cory House"
  },
  {
    text: "Fix the cause, not the symptom. Simplicity is the ultimate sophistication.",
    source: "Steve Jobs"
  }
];

export const getRandomWords = (language = "english", count = 50) => {
  let wordBank = englishWords;
  if (language === "spanish") {
    wordBank = spanishWords;
  } else if (language === "code") {
    wordBank = codeSnippets;
  }
  
  const result = [];
  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * wordBank.length);
    result.push(wordBank[randomIndex]);
  }
  return result;
};

export const getRandomQuote = () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
};
