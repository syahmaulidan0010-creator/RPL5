/* RPL5 LEARNING LAB — focused, one-by-one lessons */
(() => {
  const root = document.getElementById("learningLab");
  if (!root) return;

  const escapeHtml = value => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");


  const codeLanguageFor = lesson => {
    if (!lesson) return "text";
    if (lesson.key === "functions") return "javascript";
    if (lesson.key === "programming") return "pseudocode";
    if (lesson.key === "roots") return "text";
    return lesson.key;
  };

  const CODE_KEYWORDS = {
    javascript: "const let var if else for while function return class new import export from async await try catch throw true false null undefined typeof this switch case break continue default in of instanceof delete get set static extends",
    typescript: "const let var if else for while function return class new import export from async await try catch throw interface type extends implements public private protected readonly enum string number boolean unknown any void never keyof typeof satisfies as is switch case break continue default in of",
    python: "if elif else for while def return class import from as try except finally raise True False None and or not in is lambda with yield async await match case pass break continue global nonlocal",
    java: "public private protected class static final void int long double float boolean char byte short new return if else for while try catch finally throws import package extends implements true false null switch case break continue default instanceof",
    c: "include int char float double void const static return if else for while switch case break continue struct typedef enum sizeof NULL unsigned signed long short volatile extern restrict",
    cpp: "include int char float double void const static return if else for while switch case break continue class struct template typename auto namespace using new delete true false nullptr public private protected virtual override final constexpr noexcept",
    csharp: "using namespace class public private protected static readonly const void int long double float bool string object decimal return if else for while async await Task new true false null switch case break continue default interface enum struct record var",
    php: "php echo print function return if else elseif foreach while for class public private protected static new true false null use namespace extends implements require require_once include include_once",
    go: "package import func return var const type struct interface if else for range switch case break continue default go chan select defer map make new nil true false fallthrough",
    rust: "fn let mut const struct enum impl trait pub mod use match if else loop while for in return self Self true false None Some Ok Err async await move ref dyn type where crate super",
    kotlin: "val var fun class object interface data sealed if else when for while return null true false import package private public internal override suspend open final in is as try catch finally",
    swift: "let var func class struct enum protocol extension if else switch case for while return guard import async await actor true false nil in as is try catch throws defer private public internal static final",
    dart: "void var final const late class mixin factory extends implements with if else for while return async await Future Stream true false null import package required this super try catch finally switch case break continue",
    ruby: "def class module end if elsif else unless while until for in do return yield require include extend true false nil and or not begin rescue ensure case when then next redo retry",
    sql: "SELECT FROM WHERE ORDER BY GROUP BY HAVING JOIN INNER LEFT RIGHT FULL CROSS ON INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE ALTER DROP PRIMARY KEY REFERENCES FOREIGN UNIQUE INDEX AS DISTINCT LIMIT OFFSET UNION ALL CASE WHEN THEN ELSE END NULL NOT AND OR IN IS EXISTS ASC DESC",
    pseudocode: "INPUT OUTPUT SET IF ELSE THEN END FOR WHILE FUNCTION RETURN",
    text: ""
  };

  const CODE_TYPES = {
    javascript: new Set(["Array", "Object", "String", "Number", "Boolean", "Date", "Map", "Set", "Promise", "Error"]),
    typescript: new Set(["string", "number", "boolean", "unknown", "any", "void", "never", "interface", "type", "Record", "Array", "Promise"]),
    python: new Set(["str", "int", "float", "bool", "list", "dict", "tuple", "set", "None", "Exception"]),
    java: new Set(["String", "Integer", "Long", "Double", "Boolean", "List", "Map", "Set", "ArrayList", "HashMap", "System"]),
    c: new Set(["int", "char", "float", "double", "void", "size_t", "bool", "struct"]),
    cpp: new Set(["int", "char", "float", "double", "void", "bool", "string", "vector", "map", "set", "size_t"]),
    csharp: new Set(["int", "long", "double", "float", "bool", "string", "object", "decimal", "Task", "List", "Dictionary"]),
    php: new Set(["string", "int", "float", "bool", "array", "object", "null", "DateTime", "PDO"]),
    go: new Set(["int", "int64", "float64", "string", "bool", "byte", "rune", "error"]),
    rust: new Set(["i32", "i64", "u32", "u64", "usize", "f32", "f64", "bool", "char", "str", "String", "Vec", "Option", "Result"]),
    kotlin: new Set(["Int", "Long", "Double", "Float", "Boolean", "String", "List", "MutableList", "Set", "Map"]),
    swift: new Set(["Int", "Double", "Float", "Bool", "String", "Character", "Array", "Dictionary", "Set", "Optional"]),
    dart: new Set(["int", "double", "num", "bool", "String", "List", "Map", "Set", "Future", "Stream"]),
    ruby: new Set(["String", "Integer", "Float", "Array", "Hash", "Symbol", "Time"]),
    sql: new Set(["SELECT", "FROM", "WHERE", "JOIN", "TABLE", "INTEGER", "VARCHAR", "DATE", "DECIMAL"]),
    pseudocode: new Set([]),
    text: new Set([])
  };

  const CODE_BUILTINS = {
    javascript: new Set(["console", "log", "document", "querySelector", "addEventListener", "setTimeout", "setInterval", "fetch"]),
    typescript: new Set(["console", "log", "document", "querySelector", "addEventListener", "Promise"]),
    python: new Set(["print", "len", "range", "input", "sum", "min", "max", "enumerate", "zip", "open"]),
    java: new Set(["System", "println", "print", "Math", "Files", "Paths"]),
    c: new Set(["printf", "scanf", "malloc", "calloc", "realloc", "free", "sizeof"]),
    cpp: new Set(["cout", "cin", "endl", "move", "make_unique", "make_shared"]),
    csharp: new Set(["Console", "WriteLine", "Task", "Enumerable", "Select", "Where"]),
    php: new Set(["echo", "print", "count", "strlen", "array_map", "json_encode"]),
    go: new Set(["fmt", "Println", "Printf", "make", "append", "len", "cap"]),
    rust: new Set(["println", "print", "vec", "Some", "None", "Ok", "Err"]),
    kotlin: new Set(["println", "print", "listOf", "mutableListOf", "mapOf", "runBlocking"]),
    swift: new Set(["print", "readLine", "Array", "Task"]),
    dart: new Set(["print", "debugPrint", "Future", "Stream", "runApp"]),
    ruby: new Set(["puts", "print", "p", "require", "attr_reader", "attr_accessor"]),
    sql: new Set([]),
    pseudocode: new Set(["INPUT", "OUTPUT"]),
    text: new Set([])
  };

  const escapeToken = value => escapeHtml(value);

  const spanToken = (className, value) => `<span class="${className}">${escapeToken(value)}</span>`;

  const highlightHtml = source => {
    let out = "";
    let i = 0;
    while (i < source.length) {
      if (source.startsWith("<!--", i)) {
        const end = source.indexOf("-->", i + 4);
        const endPos = end === -1 ? source.length : end + 3;
        out += spanToken("tok-comment", source.slice(i, endPos));
        i = endPos;
        continue;
      }
      if (source[i] === "<") {
        const end = source.indexOf(">", i + 1);
        if (end === -1) { out += escapeToken(source[i++]); continue; }
        const raw = source.slice(i, end + 1);
        const match = raw.match(/^(<\/?)([A-Za-z][\w:-]*)([\s\S]*)(>)$/);
        if (!match) { out += spanToken("tok-tag", raw); i = end + 1; continue; }
        out += spanToken("tok-tag-punct", match[1]);
        out += spanToken("tok-tag-name", match[2]);
        let attrs = match[3];
        let pos = 0;
        const attrRe = /([A-Za-z_:][\w:.-]*)(\s*=\s*)("(?:\\.|[^"])*"|'(?:\\.|[^'])*')/g;
        let m;
        while ((m = attrRe.exec(attrs))) {
          out += escapeToken(attrs.slice(pos, m.index));
          out += spanToken("tok-attribute", m[1]);
          out += spanToken("tok-operator", m[2]);
          out += spanToken("tok-string", m[3]);
          pos = attrRe.lastIndex;
        }
        out += escapeToken(attrs.slice(pos));
        out += spanToken("tok-tag-punct", match[4]);
        i = end + 1;
        continue;
      }
      out += escapeToken(source[i++]);
    }
    return out;
  };

  const highlightCss = source => {
    let out = "";
    const lines = String(source || "").split(/(\n)/);
    let inBlock = false;
    for (const piece of lines) {
      if (piece === "\n") { out += "\n"; continue; }
      const line = piece;
      const trimmed = line.trim();
      if (trimmed.startsWith("/*")) {
        out += spanToken("tok-comment", line);
        continue;
      }
      if (!inBlock && trimmed.endsWith("{")) {
        const selector = line.replace(/\s*\{$/, "");
        out += escapeToken(selector);
        out += spanToken("tok-punctuation", "{");
        inBlock = true;
        continue;
      }
      if (inBlock && /^\s*[A-Za-z_-][\w-]*\s*:/.test(line)) {
        const m = line.match(/^(\s*)([A-Za-z_-][\w-]*)(\s*:\s*)(.*)$/);
        out += escapeToken(m[1]);
        out += spanToken("tok-property", m[2]);
        out += spanToken("tok-operator", m[3]);
        out += highlightCode(m[4], "css-value");
        continue;
      }
      if (inBlock && trimmed === "}") {
        out += spanToken("tok-punctuation", line);
        inBlock = false;
        continue;
      }
      out += highlightCode(line, "css-value");
    }
    return out;
  };


  const highlightCode = (source, language) => {
    const raw = String(source || "");
    if (language === "css") return highlightCss(raw);
    if (language === "css-value") {
      let valueOut = "";
      let i = 0;
      while (i < raw.length) {
        if (raw[i] === '"' || raw[i] === "'") {
          const quote = raw[i]; let j = i + 1;
          while (j < raw.length) { if (raw[j] === "\\") { j += 2; continue; } if (raw[j] === quote) { j += 1; break; } j += 1; }
          valueOut += spanToken("tok-string", raw.slice(i, j)); i = j; continue;
        }
        const num = raw.slice(i).match(/^(?:#?[0-9A-Fa-f]{3,8}|\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|s|ms)?)/);
        if (num) { valueOut += spanToken("tok-number", num[0]); i += num[0].length; continue; }
        const ident = raw.slice(i).match(/^[A-Za-z_-][\w-]*/);
        if (ident) {
          const word = ident[0];
          const fn = raw[i + word.length] === "(";
          valueOut += spanToken(fn ? "tok-function" : "tok-variable", word);
          i += word.length; continue;
        }
        const op = raw.slice(i).match(/^(::|[,:;()\/+-])/);
        if (op) { valueOut += spanToken("tok-punctuation", op[0]); i += op[0].length; continue; }
        valueOut += escapeToken(raw[i++]);
      }
      return valueOut;
    }
    if (!raw) return "";
    if (language === "html") return highlightHtml(raw);

    const keywords = new Set((CODE_KEYWORDS[language] || "").split(/\s+/).filter(Boolean));
    const types = CODE_TYPES[language] || new Set();
    const builtins = CODE_BUILTINS[language] || new Set();
    const caseInsensitive = language === "sql";
    const isKeyword = token => caseInsensitive ? keywords.has(token.toUpperCase()) : keywords.has(token);
    const isType = token => types.has(token) || (caseInsensitive && types.has(token.toUpperCase()));
    const isBuiltin = token => builtins.has(token);
    const nextNonSpace = index => {
      let j = index;
      while (j < raw.length && /\s/.test(raw[j])) j += 1;
      return raw[j] || "";
    };

    let out = "";
    let i = 0;
    let expectingFunctionName = false;
    let expectingTypeName = false;

    while (i < raw.length) {
      const ch = raw[i];

      const lineComment = (language === "python" || language === "ruby" || language === "shell") && ch === "#";
      const dashComment = language === "sql" && raw.startsWith("--", i);
      const slashComment = (language === "javascript" || language === "typescript" || language === "java" || language === "c" || language === "cpp" || language === "csharp" || language === "go" || language === "rust" || language === "kotlin" || language === "swift" || language === "dart") && raw.startsWith("//", i);
      const blockComment = raw.startsWith("/*", i) && ["javascript", "typescript", "java", "c", "cpp", "csharp", "php", "go", "rust", "kotlin", "swift", "dart"].includes(language);
      if (lineComment || dashComment || slashComment) {
        let end = raw.indexOf("\n", i);
        if (end === -1) end = raw.length;
        out += spanToken("tok-comment", raw.slice(i, end));
        i = end;
        continue;
      }
      if (blockComment) {
        const end = raw.indexOf("*/", i + 2);
        const endPos = end === -1 ? raw.length : end + 2;
        out += spanToken("tok-comment", raw.slice(i, endPos));
        i = endPos;
        continue;
      }

      if (ch === '"' || ch === "'" || ch === "`") {
        const quote = ch;
        let j = i + 1;
        while (j < raw.length) {
          if (raw[j] === "\\") { j += 2; continue; }
          if (raw[j] === quote) { j += 1; break; }
          j += 1;
        }
        out += spanToken("tok-string", raw.slice(i, j));
        i = j;
        continue;
      }

      if (/\d/.test(ch) && (i === 0 || !/[A-Za-z_$]/.test(raw[i - 1]))) {
        const m = raw.slice(i).match(/^(?:0[xX][0-9A-Fa-f]+|0[bB][01]+|\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/);
        if (m) {
          out += spanToken("tok-number", m[0]);
          i += m[0].length;
          continue;
        }
      }

      if (language === "php" && ch === "$" && /[A-Za-z_]/.test(raw[i + 1] || "")) {
        const m = raw.slice(i).match(/^\$[A-Za-z_][\w]*/);
        out += spanToken("tok-variable", m[0]);
        i += m[0].length;
        continue;
      }

      if (/[A-Za-z_$]/.test(ch)) {
        const m = raw.slice(i).match(/^[A-Za-z_$][\w$]*/);
        const word = m[0];
        const next = nextNonSpace(i + word.length);
        if (isKeyword(word)) {
          out += spanToken("tok-keyword", word);
          expectingFunctionName = ["function", "def", "func", "fun"].includes(word.toLowerCase());
          expectingTypeName = ["class", "struct", "enum", "interface", "trait", "type"].includes(word.toLowerCase());
        } else if (expectingFunctionName || next === "(") {
          out += spanToken("tok-function", word);
          expectingFunctionName = false;
        } else if (expectingTypeName || isType(word)) {
          out += spanToken("tok-type", word);
          expectingTypeName = false;
        } else if (isBuiltin(word)) {
          out += spanToken("tok-builtin", word);
        } else if (/^[A-Z][A-Za-z0-9_$]*$/.test(word)) {
          out += spanToken("tok-class", word);
        } else {
          out += spanToken("tok-variable", word);
        }
        i += word.length;
        continue;
      }

      const operator = raw.slice(i).match(/^(===|!==|=>|==|!=|<=|>=|\+\+|--|&&|\|\||\+=|-=|\*=|\/=|%=|::|->|\?\?|\?\.|\*\*|\+|\-|\*|\/|%|=|<|>|!|&|\||\?|:)/);
      if (operator) {
        out += spanToken("tok-operator", operator[0]);
        i += operator[0].length;
        continue;
      }

      if (/^[()[\]{}.,;]/.test(ch)) {
        out += spanToken("tok-punctuation", ch);
        i += 1;
        continue;
      }

      out += escapeToken(ch);
      i += 1;
    }
    return out;
  };

  const make = (key, title, kicker, subtitle, icon, purpose, concepts, how, code, when, note) => ({
    key, title, kicker, subtitle, icon, purpose, concepts, how, code, when, note
  });

  const lessons = [
    make("html", "HTML", "WEB FOUNDATION", "Struktur halaman dan makna setiap bagian di dalam dokumen web.", "</>",
      "HTML (HyperText Markup Language) adalah bahasa markup untuk menyusun isi sebuah halaman. HTML memberi browser struktur dan makna: mana judul, paragraf, tautan, gambar, navigasi, formulir, artikel, hingga bagian utama halaman.",
      [
        "Elemen membentuk struktur seperti h1, p, a, img, button, form, dan section.",
        "Attribute memberi informasi tambahan seperti href, src, alt, id, class, name, type, dan value.",
        "Semantic HTML memakai elemen sesuai maknanya agar struktur lebih mudah dipahami manusia, mesin pencari, dan teknologi bantu.",
        "Form terdiri dari label, input, select, textarea, dan button untuk menerima data pengguna.",
        "Accessibility membutuhkan heading yang logis, label yang jelas, alt pada gambar bermakna, serta navigasi keyboard.",
        "DOM adalah bentuk struktur HTML yang dipahami browser dan dapat diakses JavaScript."
      ],
      ["Dokumen dibaca", "DOM dibentuk", "CSS dirender", "JavaScript berinteraksi"],
      "<main>\n  <h1>RPL 5</h1>\n  <p>Belajar membuat produk digital.</p>\n</main>",
      "Landing page, portfolio, dokumentasi, formulir, berita, dashboard, dan antarmuka web.",
      "HTML menjawab pertanyaan: apa isi dan struktur halaman ini?"
    ),
    make("css", "CSS", "VISUAL SYSTEM", "Mengatur tampilan, layout, jarak, ukuran, responsive, dan gerakan antarmuka.", "#",
      "CSS (Cascading Style Sheets) mengatur bagaimana struktur HTML terlihat dan menempati ruang. CSS tidak mengubah data aplikasi; CSS menentukan presentasi visual seperti warna, ukuran, posisi, layout, state, dan animasi.",
      [
        "Selector memilih elemen yang ingin diberi aturan.",
        "Cascade dan specificity menentukan aturan mana yang digunakan ketika beberapa aturan bertemu.",
        "Box model terdiri dari content, padding, border, dan margin.",
        "Flexbox mengatur layout satu arah; Grid cocok untuk baris dan kolom.",
        "Responsive design menyesuaikan layout dengan ukuran layar dan kemampuan perangkat.",
        "Transition, animation, transform, dan pseudo-class membuat antarmuka terasa hidup."
      ],
      ["Pilih elemen", "Tentukan aturan", "Hitung layout", "Render ke layar"],
      ".card {\n  display: grid;\n  gap: 16px;\n  padding: 24px;\n  border-radius: 20px;\n  background: #fff;\n}",
      "Design system, website responsive, dashboard, komponen UI, landing page, dan animasi.",
      "CSS menjawab pertanyaan: bagaimana sesuatu ditampilkan dan bagaimana ruangnya diatur?"
    ),
    make("javascript", "JavaScript", "APPLICATION LOGIC", "Mengatur logika, state, event, data, DOM, timer, dan perilaku aplikasi.", "JS",
      "JavaScript membuat halaman menjadi aplikasi interaktif. Ia dapat menerima input pengguna, menyimpan state, menghitung data, mengubah DOM, bekerja dengan timer, storage, network, dan API browser.",
      [
        "Variable dan constant menyimpan nilai; data dapat berupa string, number, boolean, object, array, dan lainnya.",
        "Function membungkus pekerjaan agar bisa dipanggil ulang dengan parameter dan return value.",
        "Condition dan loop mengatur keputusan dan pekerjaan yang berulang.",
        "DOM memungkinkan JavaScript membaca dan mengubah elemen HTML.",
        "Event membuat aplikasi merespons click, input, submit, keyboard, pointer, dan interaksi lainnya.",
        "Web API seperti localStorage, fetch, URL, History, dan timer memperluas kemampuan aplikasi."
      ],
      ["Terima input", "Ubah state", "Proses data", "Perbarui UI"],
      "let score = 0;\nbutton.addEventListener(\"click\", () => {\n  score += 1;\n  scoreElement.textContent = score;\n});",
      "Mini game, form, filter, search, dashboard, aplikasi web, dan interaksi UI.",
      "JavaScript menjawab pertanyaan: apa yang terjadi ketika pengguna melakukan sesuatu?"
    ),
    make("programming", "Dasar Pemrograman", "PROGRAMMING LOGIC", "Mempelajari cara memecahkan masalah sebelum memilih sintaks bahasa.", "<>" ,
      "Dasar pemrograman adalah cara berpikir untuk mengubah masalah menjadi langkah yang jelas, data yang terstruktur, algoritma yang dapat diuji, lalu implementasi di dalam bahasa tertentu. Konsepnya berlaku di Python, JavaScript, C++, dan bahasa lain.",
      [
        "Problem: pahami apa yang sebenarnya harus diselesaikan.",
        "Requirement: tentukan input, output, aturan, batasan, dan kondisi berhasil.",
        "Algorithm: susun langkah penyelesaian sebelum menulis kode.",
        "Data dan state: tentukan informasi apa yang disimpan dan bagaimana nilainya berubah.",
        "Testing: buktikan bahwa program benar pada kasus normal, batas, dan input yang salah.",
        "Refactoring: rapikan struktur kode tanpa mengubah hasil yang diharapkan."
      ],
      ["Masalah", "Algoritma", "Implementasi", "Uji hasil"],
      "function luasPersegi(panjang, lebar) {\n  return panjang * lebar;\n}",
      "Semua bidang programming dan semua bahasa pemrograman.",
      "Sintaks bisa berubah, tetapi cara memecahkan masalah tetap menjadi fondasi."
    ),
    make("functions", "Fungsi", "REUSABLE LOGIC", "Memecah pekerjaan menjadi unit kecil yang menerima input dan menghasilkan hasil.", "ƒ",
      "Fungsi adalah blok kode yang dirancang melakukan satu pekerjaan. Fungsi membuat program lebih mudah dibaca, diuji, digunakan ulang, dan dipelihara.",
      [
        "Parameter adalah nama data yang diterima fungsi; argument adalah nilai nyata yang dikirim saat pemanggilan.",
        "Return mengirim hasil kembali kepada pemanggil fungsi.",
        "Scope menentukan dari mana variable dapat diakses.",
        "Pure function menghasilkan output berdasarkan input tanpa mengubah keadaan luar.",
        "Side effect terjadi ketika fungsi mengubah DOM, storage, network, file, database, atau state bersama.",
        "Fungsi kecil dengan tanggung jawab jelas lebih mudah di-debug dan diuji."
      ],
      ["Input", "Process", "Return", "Side effect bila diperlukan"],
      "function hitungTotal(harga, jumlah) {\n  return harga * jumlah;\n}\n\nconst total = hitungTotal(15000, 2);",
      "Perhitungan, validasi, UI, API, penyimpanan data, dan logika game.",
      "Idealnya satu fungsi memiliki tanggung jawab yang jelas dan tidak diam-diam melakukan terlalu banyak pekerjaan."
    ),
    make("roots", "Akar Teknologi", "FROM CODE TO MACHINE", "Melihat perjalanan software dari source code sampai dijalankan hardware.", "CPU",
      "Program berjalan melalui banyak lapisan. Source code diproses oleh compiler, interpreter, VM, atau runtime; sistem operasi menyediakan layanan; CPU dan memory menjalankan instruction; pada level paling rendah semuanya direpresentasikan sebagai bit dan logika digital.",
      [
        "Source code adalah bentuk yang dibaca manusia.",
        "Compiler, interpreter, VM, dan runtime menentukan bagaimana program dieksekusi.",
        "Operating system menyediakan proses, memory, file, network, device, dan permission.",
        "CPU mengeksekusi instruction melalui register, cache, dan unit pemrosesan.",
        "Memory menyimpan data dan instruction yang sedang dibutuhkan.",
        "Bit, Boolean logic, dan rangkaian digital menjadi dasar representasi informasi di hardware."
      ],
      ["Source code", "Runtime / compiler", "Operating system", "CPU + memory"],
      "Source code → compiler / interpreter / runtime → instruction → OS + memory → CPU → hasil.",
      "Membantu memahami eksekusi program, performa, memory, deployment, dan perbedaan karakter bahasa.",
      "Semakin ke bawah, abstraksi semakin dekat dengan hardware."
    )
  ];

  const languageProfiles = {
    python: {
      name: "Python",
      icon: "PY",
      subtitle: "AI, data, automation, backend",
      purpose: "Python adalah bahasa pemrograman general-purpose yang mengutamakan keterbacaan dan produktivitas. Program Python biasanya dijalankan melalui interpreter/runtime Python, dan ekosistem paketnya sangat luas.",
      when: "AI, data science, automation, scripting, backend, testing, tooling",
      note: "Python menonjol pada keterbacaan dan kecepatan pengembangan, sehingga sering dipakai ketika developer ingin menguji ide atau membangun solusi dengan cepat.",
      code: "name = \"RPL 5\"\nscore = 90\nprint(f\"{name}: {score}\")",
      topics: [
        ["syntax", "Sintaks dan struktur program", "Python menggunakan indentation untuk membentuk blok kode sehingga tata letak program menjadi bagian dari sintaks.", ["Blok if, for, while, function, dan class ditentukan oleh indentation.", "Tidak ada kurung kurawal untuk menandai blok seperti pada C-style languages.", "Nama variable dan function sebaiknya jelas dan konsisten dengan style Python.", "Komentar diawali dengan # dan docstring biasa dipakai untuk mendokumentasikan function atau module."], "if score >= 75:\n    print(\"Lulus\")"],
        ["data", "Variable, object, dan tipe data", "Di Python, nama variable menunjuk ke object. Object memiliki tipe seperti int, float, str, bool, list, tuple, set, dan dict.", ["Assignment mengikat nama ke sebuah object; Python bersifat dynamically typed.", "list dapat diubah, sedangkan tuple biasanya dipakai sebagai koleksi yang tidak diubah.", "dict menyimpan pasangan key-value dan sering dipakai untuk data terstruktur.", "Perubahan pada object mutable dapat terlihat oleh beberapa reference yang menunjuk object yang sama."], "student = {\n    \"name\": \"Alya\",\n    \"score\": 90\n}"],
        ["control", "Condition, loop, dan comprehension", "Kontrol alur menentukan keputusan dan pengulangan. Python juga menyediakan comprehension untuk membuat koleksi secara ringkas.", ["if, elif, dan else dipakai untuk percabangan.", "for digunakan untuk mengiterasi iterable; while untuk pengulangan berbasis kondisi.", "break menghentikan loop dan continue melewati iterasi saat ini.", "list/set/dict comprehension cocok untuk transformasi sederhana yang tetap mudah dibaca."], "scores = [70, 88, 91]\nlulus = [s for s in scores if s >= 75]"],
        ["function", "Function dan module", "Function membungkus perilaku agar dapat dipanggil ulang, sedangkan module memecah program menjadi file yang dapat diimpor.", ["def digunakan untuk mendefinisikan function.", "Parameter dapat memiliki default value dan function dapat mengembalikan nilai dengan return.", "import menghubungkan module lain ke program.", "Package mengelompokkan module untuk proyek yang lebih besar."], "def hitung_total(harga, jumlah):\n    return harga * jumlah\n\ntotal = hitung_total(15000, 2)"],
        ["oop", "Class dan object-oriented programming", "Class mendefinisikan struktur dan perilaku object. Python mendukung inheritance, composition, property, dan method.", ["__init__ biasanya dipakai untuk menyiapkan state object.", "Method menerima self untuk mengakses instance.", "Composition sering lebih sederhana daripada inheritance berlapis-lapis.", "Dataclass dapat membantu membuat object data tanpa banyak boilerplate."], "class Student:\n    def __init__(self, name):\n        self.name = name"],
        ["errors", "Exception dan error handling", "Exception adalah mekanisme Python untuk memberi tahu bahwa operasi mengalami kondisi yang tidak dapat dilanjutkan secara normal.", ["try menandai kode yang mungkin gagal.", "except menangani jenis exception tertentu.", "finally cocok untuk cleanup yang harus dilakukan.", "Jangan menangkap Exception terlalu luas jika error sebenarnya perlu diketahui."], "try:\n    score = int(input(\"Score: \"))\nexcept ValueError:\n    print(\"Input harus berupa angka\")"],
        ["packages", "Package, virtual environment, dan tooling", "Proyek Python biasanya memisahkan dependency agar setiap aplikasi memiliki lingkungan yang konsisten.", ["venv membuat virtual environment lokal.", "pip memasang dan mengelola package dari package index.", "requirements atau pyproject dipakai untuk mendeskripsikan dependency proyek.", "Formatter, linter, dan test runner membantu menjaga kualitas codebase."], "python -m venv .venv\npython -m pip install requests"],
        ["execution", "Cara program Python berjalan", "File Python dibaca oleh runtime Python. Pada implementasi umum, source diproses menjadi representasi yang kemudian dieksekusi oleh virtual machine Python.", ["Interpreter/runtime menyediakan environment untuk menjalankan program.", "Import membuat module lain dimuat dan dieksekusi sesuai kebutuhan.", "Garbage collector membantu mengelola object yang tidak lagi digunakan.", "Untuk aplikasi nyata, dependency dan versi runtime harus dikendalikan agar hasil konsisten."], "python app.py"]
      ]
    },
    javascript: {
      name: "JavaScript",
      icon: "JS",
      subtitle: "Website dan aplikasi web",
      purpose: "JavaScript adalah bahasa pemrograman yang sangat penting untuk web. Di browser, JavaScript berinteraksi dengan DOM dan Web API; di luar browser, runtime seperti Node.js digunakan untuk server, tooling, dan aplikasi lain.",
      when: "UI web, frontend, full-stack web, game web, server Node.js, tooling",
      note: "JavaScript memakai event loop untuk mengelola pekerjaan asynchronous. Memahami Promise, task queue, dan state sangat penting untuk menghindari race condition dan UI yang sulit diprediksi.",
      code: "const total = harga * jumlah;\ndocument.querySelector(\"#total\").textContent = total;",
      topics: [
        ["syntax", "Sintaks dan declaration", "JavaScript memiliki statement, expression, block, operator, dan beberapa cara untuk mendeklarasikan nilai.", ["const dipakai untuk binding yang tidak perlu di-reassign; let untuk binding yang nilainya dapat berubah.", "String, number, boolean, null, undefined, bigint, symbol, object, dan function adalah bagian penting dari model data.", "Semicolon dapat bersifat otomatis, tetapi style konsisten tetap penting.", "Scope block membuat let dan const lebih aman daripada variable global."], "const name = \"RPL 5\";\nlet score = 0;"],
        ["objects", "Object, array, dan reference", "Object menyimpan data berdasarkan property, sedangkan array menyimpan kumpulan nilai terurut.", ["Property dapat berupa data atau function.", "Array memiliki method seperti map, filter, find, reduce, dan some.", "Object dan array adalah reference value sehingga assignment dapat menunjuk object yang sama.", "Destructuring membantu mengambil property atau item secara ringkas."], "const student = { name: \"Alya\", score: 90 };\nconst { name } = student;"],
        ["control", "Condition dan loop", "Control flow menentukan bagian kode mana yang dijalankan dan berapa kali.", ["if/else cocok untuk keputusan kondisi.", "for...of dan array methods cocok untuk iterasi data.", "switch berguna untuk beberapa pilihan diskrit.", "Hindari loop yang tidak memiliki kondisi terminasi yang jelas."], "for (const student of students) {\n  console.log(student.name);\n}"],
        ["function", "Function, closure, dan module", "Function dapat menyimpan perilaku dan dapat membentuk closure, yaitu function yang tetap memiliki akses ke lexical scope tempat ia dibuat.", ["Function declaration, expression, dan arrow function memiliki kegunaan berbeda.", "Parameter menerima input dan return mengembalikan hasil.", "Closure banyak dipakai untuk private state dan callback.", "ES module memakai export dan import untuk membagi codebase."], "function buatCounter() {\n  let count = 0;\n  return () => ++count;\n}"],
        ["dom", "DOM dan event", "DOM adalah object representation dari dokumen HTML. JavaScript bisa membaca, membuat, mengubah, dan menghapus node.", ["querySelector memilih element berdasarkan selector.", "addEventListener mendaftarkan handler pada event.", "Event bubbling memungkinkan delegation pada parent.", "Update UI sebaiknya dilakukan dari state yang jelas agar perubahan mudah dilacak."], "button.addEventListener(\"click\", () => {\n  output.textContent = \"Berhasil\";\n});"],
        ["async", "Promise, async, dan await", "Pekerjaan asynchronous memungkinkan program tetap responsif ketika menunggu network, timer, atau operasi lain.", ["Promise mewakili hasil yang belum tersedia.", "then/catch dapat digunakan untuk chaining.", "async membuat function mengembalikan Promise dan await menunggu hasil tanpa nested callback.", "Error asynchronous perlu ditangani dengan try/catch atau rejection handler."], "async function loadData() {\n  const response = await fetch(\"/api/students\");\n  return response.json();\n}"],
        ["runtime", "Runtime dan Web API", "JavaScript sendiri adalah bahasanya; browser atau runtime lain menyediakan API tambahan seperti DOM, fetch, storage, dan timer.", ["Browser memberikan document, window, fetch, localStorage, History, dan banyak API lain.", "Node.js menyediakan API file system, network, process, dan module server-side.", "Global API berbeda menurut runtime sehingga kode browser tidak selalu bisa langsung dijalankan di Node.js.", "Gunakan feature detection atau dokumentasi runtime saat memakai API khusus."], "localStorage.setItem(\"bestScore\", String(score));"],
        ["errors", "Error, debugging, dan tooling", "Error bisa berasal dari syntax, runtime, data, atau logika. Debugging adalah proses menemukan penyebabnya.", ["Gunakan console, breakpoint, dan stack trace.", "Validasi input sebelum diproses.", "Linting dan testing membantu menemukan masalah sebelum runtime.", "Pisahkan state, UI, dan side effect agar penyebab bug lebih mudah dilacak."], "try {\n  JSON.parse(input);\n} catch (error) {\n  console.error(error);\n}"]
      ]
    },
    typescript: {
      name: "TypeScript",
      icon: "TS",
      subtitle: "Website/aplikasi besar, versi JavaScript yang lebih terstruktur",
      purpose: "TypeScript adalah superset JavaScript yang menambahkan static type system. Type checking dilakukan saat development/build, lalu kode biasanya ditransformasikan menjadi JavaScript untuk dijalankan oleh runtime JavaScript.",
      when: "frontend besar, backend, library, monorepo, aplikasi yang dikerjakan banyak developer",
      note: "TypeScript tidak menghapus runtime behavior JavaScript. Type system membantu memeriksa kontrak program sebelum runtime, tetapi validasi data dari luar program tetap diperlukan.",
      code: "type Student = { name: string; score: number };\n\nconst student: Student = { name: \"Alya\", score: 90 };",
      topics: [
        ["types", "Type annotation dan inference", "TypeScript dapat menyimpulkan tipe dari nilai atau menerima annotation eksplisit ketika informasi perlu diperjelas.", ["string, number, boolean, array, tuple, object, dan literal adalah tipe dasar yang sering dipakai.", "Type inference mengurangi penulisan tipe yang tidak perlu.", "Annotation berguna pada function parameter, return, public API, dan data kompleks.", "strict mode membuat pemeriksaan tipe lebih ketat."], "let score: number = 90;\nconst name = \"RPL 5\";"],
        ["object", "Interface dan type alias", "Interface dan type alias dipakai untuk mendeskripsikan bentuk data dan kontrak object.", ["Interface sangat umum untuk bentuk object yang dapat diperluas.", "Type alias dapat menggabungkan union, tuple, primitive, dan struktur lain.", "Optional property memakai tanda ?.", "Readonly dapat membantu mencegah perubahan yang tidak diinginkan saat compile time."], "interface Student {\n  name: string;\n  score: number;\n}"],
        ["union", "Union, narrowing, dan generics", "TypeScript memungkinkan satu variable memiliki beberapa tipe yang valid dengan union, lalu mempersempit tipe melalui narrowing.", ["typeof, in, instanceof, dan type predicate dapat dipakai untuk narrowing.", "Generic membuat function atau class bekerja pada banyak tipe tanpa kehilangan informasi tipe.", "Union cocok untuk state yang memiliki beberapa bentuk.", "Hindari any ketika type yang lebih spesifik bisa dibuat."], "function first<T>(items: T[]): T | undefined {\n  return items[0];\n}"],
        ["function", "Function dan typed API", "Function di TypeScript dapat mendeskripsikan tipe parameter, return value, callback, dan overload.", ["Parameter yang diberi tipe membantu editor menangkap error lebih awal.", "Return type eksplisit berguna pada function public atau logic penting.", "Callback dapat diberi signature sehingga data yang dikirim jelas.", "Generic function menjaga hubungan antar input dan output."], "function hitungTotal(harga: number, jumlah: number): number {\n  return harga * jumlah;\n}"],
        ["class", "Class, access modifier, dan abstraction", "TypeScript mendukung class dengan access modifier dan contract interface untuk pemodelan object.", ["public dapat diakses dari luar; private dan protected membatasi akses pada level type checking.", "implements memastikan class memenuhi sebuah interface.", "abstract class dapat menjadi dasar class lain.", "Tetap pertimbangkan composition ketika inheritance tidak diperlukan."], "class Cart {\n  private total = 0;\n  add(price: number) {\n    this.total += price;\n  }\n}"],
        ["modules", "Module dan compiler", "TypeScript memakai module JavaScript yang sama melalui import/export, kemudian compiler menyesuaikan output sesuai target runtime.", ["tsconfig mengatur target, module, strictness, source map, dan opsi build.", "Type checker memeriksa hubungan antar file.", "Build tool dapat menggabungkan, mentransformasi, dan mengoptimalkan output.", "Declaration file .d.ts mendeskripsikan tipe library tanpa implementasi runtime."], "export function greet(name: string) {\n  return `Halo ${name}`;\n}"],
        ["runtime", "Type erasure dan runtime validation", "Sebagian besar anotasi tipe TypeScript hilang setelah ditransformasi menjadi JavaScript, sehingga tipe tidak otomatis memvalidasi input runtime.", ["Data dari form, API, atau storage harus divalidasi saat runtime.", "TypeScript membantu developer, bukan pengganti validation.", "Source map membantu debugging source TypeScript dari hasil JavaScript.", "Kontrak compile-time dan validasi runtime adalah dua lapisan berbeda."], "const raw = JSON.parse(input);\n// Validasi raw sebelum dipakai sebagai Student"],
        ["tooling", "Tooling dan skala codebase", "Kekuatan TypeScript sangat terasa saat codebase bertambah besar dan membutuhkan editor tooling yang kuat.", ["Autocomplete dan rename symbol mengikuti informasi tipe.", "Compiler dapat menangkap banyak kesalahan sebelum aplikasi dijalankan.", "ESLint dan formatter menjaga konsistensi style.", "Type declaration membantu penggunaan library pihak ketiga."], "npm run typecheck"]
      ]
    },
    java: {
      name: "Java",
      icon: "JA",
      subtitle: "Backend, Android, aplikasi perusahaan",
      purpose: "Java adalah bahasa general-purpose yang dikompilasi menjadi bytecode dan biasanya dijalankan pada Java Virtual Machine (JVM). Ekosistemnya luas untuk backend dan aplikasi enterprise.",
      when: "backend enterprise, service, sistem berskala besar, aplikasi JVM, tooling",
      note: "Model JVM memberikan portability dan runtime services seperti garbage collection, tetapi startup time, memory footprint, dan konfigurasi runtime perlu diperhatikan pada deployment tertentu.",
      code: "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Halo RPL 5\");\n  }\n}",
      topics: [
        ["syntax", "Class dan method", "Program Java diorganisir ke dalam class. Method mendefinisikan operasi yang dapat dilakukan object atau class.", ["Entry point tradisional adalah method main.", "Tipe parameter dan return value harus dideklarasikan.", "File source umumnya menggunakan ekstensi .java.", "Package mengelompokkan class berdasarkan namespace."], "public static int tambah(int a, int b) {\n  return a + b;\n}"],
        ["types", "Primitive dan reference type", "Java membedakan primitive seperti int dan boolean dari reference type seperti String, array, dan object.", ["Primitive menyimpan nilai dasar.", "Reference menunjuk object di heap.", "Wrapper seperti Integer dibutuhkan dalam banyak API collection.", "Autoboxing mempermudah perpindahan primitive dan wrapper."], "int score = 90;\nString name = \"RPL 5\";"],
        ["flow", "Condition dan loop", "Java menyediakan if, switch, for, while, dan enhanced for untuk mengontrol alur program.", ["switch modern dapat menghasilkan expression.", "for-each nyaman untuk collection.", "break dan continue mengubah alur loop.", "Pastikan kondisi loop akhirnya berubah agar tidak infinite."], "for (int score : scores) {\n  if (score >= 75) pass++;\n}"],
        ["oop", "Object-oriented programming", "Java sangat berorientasi object: class menggabungkan data dan behavior, sementara inheritance dan interface membantu abstraction.", ["Encapsulation membatasi akses langsung pada state.", "Interface mendeskripsikan contract.", "Inheritance dipakai untuk hubungan is-a yang benar-benar masuk akal.", "Composition sering lebih fleksibel untuk sistem besar."], "class Student {\n  private String name;\n  public String getName() { return name; }\n}"],
        ["collections", "Collection dan generic", "Collection Framework menyediakan struktur data seperti List, Set, dan Map.", ["List menjaga urutan.", "Set menekankan uniqueness.", "Map menyimpan pasangan key-value.", "Generic menjaga tipe elemen saat compile."], "List<String> names = List.of(\"Alya\", \"Bima\");"],
        ["errors", "Exception dan resource handling", "Java menggunakan exception untuk menangani kondisi error dan memiliki try-with-resources untuk resource yang harus ditutup.", ["Checked exception harus ditangani atau dideklarasikan pada API tertentu.", "Runtime exception sering menunjukkan masalah input atau program.", "try-with-resources menutup resource secara otomatis.", "Jangan menggunakan exception sebagai alur normal jika kondisi dapat dicek dengan jelas."], "try (BufferedReader reader = Files.newBufferedReader(path)) {\n  return reader.readLine();\n}"],
        ["jvm", "JVM, bytecode, dan garbage collection", "Source Java dikompilasi menjadi bytecode, kemudian JVM memuat dan menjalankannya.", ["JVM menyediakan class loading, memory management, dan JIT compilation.", "Garbage collector menemukan object yang tidak lagi terjangkau.", "JIT dapat mengoptimalkan kode yang sering dijalankan.", "Monitoring heap dan GC penting pada aplikasi besar."], "javac Main.java\njava Main"],
        ["backend", "Java pada backend", "Framework seperti Spring menyediakan pola untuk HTTP API, dependency injection, database access, dan security.", ["Controller menerima request.", "Service berisi aturan bisnis.", "Repository mengakses persistence layer.", "DTO membantu memisahkan bentuk data API dari entity internal."], "@GetMapping(\"/students\")\npublic List<StudentDto> students() {\n  return service.findAll();\n}"]
      ]
    },
    c: {
      name: "C",
      icon: "C",
      subtitle: "Sistem operasi, embedded, hardware",
      purpose: "C adalah bahasa compiled yang memberi kontrol dekat terhadap memory dan hardware dengan runtime yang relatif kecil. Banyak software sistem dan firmware dibangun menggunakan C.",
      when: "embedded, firmware, OS components, driver, native library, software sistem",
      note: "Kelebihan kontrol C datang bersama tanggung jawab: pointer, lifetime, buffer, dan memory allocation harus dikelola dengan benar agar tidak terjadi undefined behavior.",
      code: "int hitungTotal(int harga, int jumlah) {\n    return harga * jumlah;\n}",
      topics: [
        ["types", "Tipe data dan memory", "C menyediakan primitive type dan struct untuk membentuk data, tetapi developer harus memahami ukuran serta representasi memory.", ["char, int, float, double, dan tipe integer bertanda/tak bertanda adalah dasar.", "sizeof membantu mengetahui ukuran tipe/object di target compiler.", "Alignment dan padding dapat memengaruhi ukuran struct.", "Signed overflow dan akses memory yang salah dapat menghasilkan undefined behavior."], "struct Student {\n    char name[32];\n    int score;\n};"],
        ["pointer", "Pointer dan address", "Pointer menyimpan address object dan menjadi dasar penting untuk array, dynamic memory, dan API low-level.", ["& mengambil address; * dereference pointer.", "Pointer harus menunjuk ke memory yang valid sebelum dereference.", "NULL/null pointer perlu diperiksa pada API yang memungkinkan nil.", "Pointer arithmetic harus tetap berada pada objek yang valid."], "int score = 90;\nint *ptr = &score;\nprintf(\"%d\", *ptr);"],
        ["function", "Function, parameter, dan header", "C menggunakan function declaration/definition dan header file untuk membagi interface dengan implementation.", ["Parameter C secara default dipass by value.", "Pointer dipakai ketika function perlu memodifikasi object milik caller.", "static dapat membatasi symbol pada translation unit tertentu.", "Prototype sebaiknya tersedia sebelum function dipanggil."], "int tambah(int a, int b);\n\nint tambah(int a, int b) {\n    return a + b;\n}"],
        ["memory", "Stack, heap, dan allocation", "Program C dapat menggunakan automatic storage maupun dynamic storage yang dikelola manual.", ["Variable lokal biasanya memiliki automatic storage duration.", "malloc/calloc/realloc mengalokasikan heap memory.", "free harus dipanggil tepat sekali pada memory yang tidak lagi dipakai.", "Memory leak, double free, dan use-after-free adalah bug penting di C."], "int *scores = malloc(3 * sizeof *scores);\nfree(scores);"],
        ["array", "Array, string, dan buffer", "Array adalah blok elemen berurutan. String C biasanya berupa array char yang diakhiri null character.", ["Array tidak menyimpan panjang secara otomatis.", "Buffer harus memiliki kapasitas cukup sebelum menulis.", "strlen menghitung panjang string hingga null terminator.", "Fungsi string yang tidak aman dapat menyebabkan buffer overflow."], "char name[16] = \"RPL 5\";"],
        ["compile", "Compile dan link", "Program C biasanya melewati preprocessor, compiler, assembler, lalu linker sebelum menjadi executable atau library.", ["#include memproses header sebelum compilation.", "Compiler memeriksa syntax dan menghasilkan object code.", "Linker menggabungkan object file dan library.", "Flag compiler seperti warnings dan sanitizers membantu menemukan bug."], "gcc -Wall -Wextra main.c -o main\n./main"],
        ["embedded", "C pada embedded", "C sering dipakai untuk firmware karena developer perlu mengendalikan register, memory, interrupt, dan peripheral.", ["Memory-mapped register memungkinkan code mengontrol hardware.", "Interrupt handler harus cepat dan aman.", "Ukuran binary dan penggunaan RAM sering sangat terbatas.", "Konfigurasi compiler dan linker script menentukan layout program."], "volatile unsigned int *GPIO = (unsigned int*)0x40000000;\n*GPIO = 1;"],
        ["safety", "Debugging dan keamanan memory", "Sebagian besar bug sulit C berhubungan dengan batas buffer, lifetime, pointer, dan konkurensi.", ["Compiler warning sebaiknya diperlakukan serius.", "AddressSanitizer dan UndefinedBehaviorSanitizer membantu menemukan bug tertentu.", "Gunakan unit test untuk fungsi yang dapat diuji secara terisolasi.", "Hindari API yang rentan buffer overflow bila ada alternatif yang aman."], "gcc -fsanitize=address,undefined main.c -o main"]
      ]
    },
    cpp: {
      name: "C++",
      icon: "C++",
      subtitle: "Game, software, sistem performa tinggi",
      purpose: "C++ menyediakan abstraction tingkat tinggi sekaligus kontrol dekat terhadap resource. Bahasa ini berkembang dari C dengan class, template, STL, RAII, dan fitur modern lainnya.",
      when: "game engine, graphics, simulation, desktop, high-performance software, system components",
      note: "C++ menawarkan banyak pilihan desain. Modern C++ biasanya memanfaatkan RAII, smart pointer, value semantics, dan STL daripada mengelola resource secara manual tanpa alasan.",
      code: "int hitungTotal(int harga, int jumlah) {\n    return harga * jumlah;\n}",
      topics: [
        ["types", "Type, reference, dan value", "C++ memiliki primitive, class, struct, reference, pointer, dan banyak abstraction library.", ["Reference dapat menjadi alias object.", "const membantu mendokumentasikan data yang tidak dimodifikasi.", "Value semantics sering menghasilkan code yang lebih mudah dipahami.", "Move semantics dapat mengurangi copy pada object yang mahal dipindahkan."], "const std::string name = \"RPL 5\";\nstd::string copy = name;"],
        ["oop", "Class dan encapsulation", "Class menggabungkan state dan behavior serta dapat menyediakan invariant yang harus dipenuhi object.", ["public, private, dan protected mengatur akses.", "Constructor menyiapkan object.", "Destructor membersihkan resource melalui pola RAII.", "Composition sering dipakai agar object tidak terlalu terikat pada inheritance."], "class Student {\npublic:\n    explicit Student(std::string name) : name_(std::move(name)) {}\nprivate:\n    std::string name_;\n};"],
        ["stl", "STL: vector, map, algorithm", "Standard Template Library menyediakan container dan algorithm generik sehingga developer tidak perlu membuat struktur data dasar dari nol.", ["std::vector untuk array dinamis yang kontigu.", "std::unordered_map untuk lookup berbasis hash.", "std::sort dan algoritma lain bekerja dengan iterator/range.", "Pemilihan container memengaruhi kompleksitas dan performa."], "std::vector<int> scores{70, 88, 91};\nstd::sort(scores.begin(), scores.end());"],
        ["template", "Template dan generic programming", "Template memungkinkan code ditulis untuk banyak tipe dengan pemeriksaan compiler.", ["Function template membuat operasi generik.", "Class template menjadi dasar banyak STL container.", "Concepts pada C++ modern dapat membatasi tipe yang memenuhi syarat tertentu.", "Template yang terlalu kompleks dapat memperbesar compile time dan error message."], "template <typename T>\nT maksimum(T a, T b) {\n    return a > b ? a : b;\n}"],
        ["memory", "RAII dan smart pointer", "RAII mengikat lifetime resource pada lifetime object sehingga cleanup terjadi otomatis ketika scope berakhir.", ["std::unique_ptr menyatakan ownership tunggal.", "std::shared_ptr dipakai ketika ownership memang dibagi.", "std::weak_ptr membantu menghindari cycle pada shared ownership.", "new/delete manual sebaiknya dihindari ketika smart pointer atau value object cukup."], "auto student = std::make_unique<Student>(\"Alya\");"],
        ["concurrency", "Thread dan concurrency", "C++ menyediakan thread, mutex, atomic, future, dan fasilitas concurrency lainnya.", ["Data race adalah bug ketika beberapa thread mengakses data tanpa sinkronisasi yang benar.", "std::mutex melindungi critical section.", "std::atomic cocok untuk operasi tertentu tanpa mutex penuh.", "Desain ownership dan message passing dapat mengurangi shared mutable state."], "std::atomic<int> score{0};\nscore.fetch_add(1);"],
        ["compile", "Compile, link, dan build system", "C++ code biasanya diproses menjadi object file lalu di-link bersama library. Proyek besar memakai build system seperti CMake.", ["Header berisi declaration yang dibaca translation unit lain.", "Compiler menghasilkan object code.", "Linker menyelesaikan symbol antar object dan library.", "Build system menjaga dependency dan konfigurasi platform."], "cmake -S . -B build\ncmake --build build"],
        ["game", "C++ untuk game dan graphics", "C++ sering dipilih ketika engine membutuhkan kontrol memory, rendering, physics, asset pipeline, dan performa real-time.", ["Game loop harus menjaga frame time tetap stabil.", "Object lifetime dan allocation pattern memengaruhi frame pacing.", "Math types seperti vector dan matrix sangat umum.", "Profiling lebih penting daripada menebak optimasi."], "while (running) {\n    update(deltaTime);\n    render();\n}"]
      ]
    },
    csharp: {
      name: "C#",
      icon: "C#",
      subtitle: "Game Unity, aplikasi Windows, backend",
      purpose: "C# adalah bahasa modern pada ekosistem .NET. C# menyediakan type system kuat, garbage collection, LINQ, async/await, dan tooling untuk berbagai jenis aplikasi.",
      when: "Unity, ASP.NET backend, desktop Windows, tooling, service .NET",
      note: "Runtime .NET menangani banyak detail memory dan menyediakan library besar. Developer tetap perlu memahami allocation, async, cancellation, dan lifetime resource pada aplikasi yang kompleks.",
      code: "int HitungTotal(int harga, int jumlah)\n{\n    return harga * jumlah;\n}",
      topics: [
        ["syntax", "Type dan property", "C# sangat typed dan memiliki syntax untuk field, property, method, record, dan pattern matching.", ["Property menyediakan cara terkontrol membaca/menulis data.", "var tetap bertipe statis; compiler menyimpulkan tipe dari expression.", "Nullable reference types membantu menemukan kemungkinan null.", "Namespace mengatur struktur codebase."], "public class Student\n{\n    public string Name { get; set; } = \"\";\n}"],
        ["oop", "Class, interface, dan record", "C# mendukung object-oriented programming dan memiliki record untuk data-centric model.", ["Interface mendeskripsikan contract.", "Inheritance cocok untuk hubungan yang benar-benar mewakili subtype.", "record menyederhanakan value-like data model.", "Dependency injection banyak dipakai pada aplikasi .NET."], "public record Student(string Name, int Score);"],
        ["collections", "Collection dan LINQ", "Collection .NET dan LINQ menyediakan cara deklaratif untuk memfilter, memetakan, mengurutkan, dan mengagregasi data.", ["List<T> menyimpan urutan data.", "Dictionary<TKey,TValue> menyimpan key-value.", "Where memfilter; Select memetakan; GroupBy mengelompokkan.", "Perhatikan deferred execution pada sebagian query LINQ."], "var passed = students\n    .Where(s => s.Score >= 75)\n    .ToList();"],
        ["async", "async/await dan Task", "C# menggunakan Task untuk merepresentasikan operasi asynchronous.", ["await tidak sama dengan membuat thread baru secara otomatis.", "Async cocok untuk I/O seperti network atau file.", "CancellationToken membantu membatalkan operasi yang panjang.", "Exception dari async Task perlu diamati/ditangani."], "async Task<string> LoadAsync(HttpClient client)\n{\n    return await client.GetStringAsync(url);\n}"],
        ["memory", "Garbage collection dan IDisposable", ".NET memiliki garbage collector untuk object managed, tetapi resource eksternal seperti file/stream harus dikelola dengan benar.", ["GC membersihkan object managed yang tidak terjangkau.", "IDisposable menandakan resource yang perlu di-dispose.", "using memastikan Dispose dipanggil.", "Allocation berlebihan dapat meningkatkan GC pressure."], "using var file = File.OpenRead(\"data.txt\");"],
        ["unity", "C# pada Unity", "Unity menggunakan C# untuk behaviour, input, physics, UI, dan logic game.", ["MonoBehaviour menyediakan lifecycle seperti Awake, Start, Update.", "Update dipanggil per frame; FixedUpdate untuk langkah physics tertentu.", "Reference component sebaiknya disimpan dengan jelas dan divalidasi.", "Allocation di Update perlu diwaspadai pada game real-time."], "void Update()\n{\n    transform.Translate(Vector3.forward * speed * Time.deltaTime);\n}"],
        ["backend", "ASP.NET dan backend", "Ekosistem ASP.NET menyediakan routing, middleware, dependency injection, authentication, dan HTTP API.", ["Controller atau endpoint menerima HTTP request.", "Middleware membentuk pipeline request/response.", "Service layer memuat aturan bisnis.", "ORM seperti Entity Framework Core menghubungkan model dengan database."], "app.MapGet(\"/students\", async (StudentService service) =>\n    await service.GetAllAsync());"],
        ["tooling", "Project, package, dan build", ".NET memakai project file untuk target framework, dependency, dan build setting.", ["dotnet restore mengambil dependency.", "dotnet build mengompilasi proyek.", "dotnet test menjalankan test.", "NuGet adalah ekosistem package .NET."], "dotnet new webapi\ndotnet build"]
      ]
    },
    php: {
      name: "PHP",
      icon: "PH",
      subtitle: "Website dan backend",
      purpose: "PHP adalah bahasa server-side yang banyak dipakai untuk menghasilkan response web, memproses form, membuat API, dan menjalankan aplikasi backend.",
      when: "website server-rendered, CMS, API, backend web, form processing",
      note: "PHP berjalan di server; browser tidak menerima source PHP. Browser hanya menerima response yang dibuat server, misalnya HTML, JSON, redirect, atau file.",
      code: "<?php\n$name = $_POST['name'] ?? '';\necho htmlspecialchars($name, ENT_QUOTES, 'UTF-8');",
      topics: [
        ["syntax", "Sintaks dan variable", "PHP menyisipkan logic server-side dan menggunakan tanda $ untuk variable.", ["String dapat memakai single quote atau double quote dengan perilaku interpolasi berbeda.", "Array PHP bersifat fleksibel dan dapat berfungsi sebagai list maupun map.", "Type declaration dapat digunakan untuk parameter dan return.", "Strict typing dapat diaktifkan per file dengan declare(strict_types=1)."], "$name = \"RPL 5\";\n$score = 90;"],
        ["function", "Function dan scope", "Function PHP dapat menerima parameter, return value, default value, dan type declaration.", ["Gunakan return type untuk mendokumentasikan kontrak.", "Variable lokal memiliki scope function.", "Closure dan arrow function berguna untuk callback.", "Namespace mencegah benturan nama pada proyek besar."], "function hitungTotal(int $harga, int $jumlah): int\n{\n    return $harga * $jumlah;\n}"],
        ["array", "Array dan data terstruktur", "Array PHP adalah struktur fleksibel yang mendukung key integer atau string.", ["[] membuat array.", "foreach mengiterasi value atau key/value.", "array_map, array_filter, array_reduce membantu transformasi data.", "Memilih bentuk data yang konsisten mengurangi bug pada aplikasi."], "$scores = [70, 88, 91];\n$passed = array_filter($scores, fn($s) => $s >= 75);"],
        ["http", "Request, response, dan form", "PHP sering digunakan sebagai backend HTTP yang membaca request lalu menghasilkan response.", ["GET umum untuk membaca resource; POST untuk mengirim data.", "Input dari user harus divalidasi.", "Output HTML perlu di-escape ketika menampilkan data yang tidak dipercaya.", "HTTP status code membantu client memahami hasil operasi."], "$name = $_POST['name'] ?? '';\n$name = trim($name);"],
        ["session", "Session, cookie, dan authentication", "Session menyimpan state server-side yang dihubungkan dengan browser melalui cookie atau mekanisme identitas lain.", ["Cookie berada di client dan perlu diatur secure, HttpOnly, dan SameSite sesuai kebutuhan.", "Password harus di-hash dengan password_hash/password_verify.", "Authentication membuktikan identitas; authorization menentukan hak akses.", "Session ID harus dilindungi dan di-regenerate pada momen penting."], "session_start();\n$_SESSION['user_id'] = $userId;"],
        ["database", "Database dan prepared statement", "Aplikasi PHP biasanya berinteraksi dengan database untuk menyimpan data permanen.", ["PDO menyediakan abstraction untuk banyak database.", "Prepared statement membantu mencegah SQL injection.", "Transaction menjaga beberapa operasi database tetap konsisten.", "Validasi input tetap diperlukan walaupun query sudah prepared."], "$stmt = $pdo->prepare('SELECT * FROM students WHERE id = ?');\n$stmt->execute([$id]);"],
        ["oop", "Class, interface, dan dependency", "PHP mendukung object-oriented programming untuk mengorganisir logic backend.", ["Class dapat memiliki property dan method.", "Interface menetapkan contract.", "Constructor injection membantu dependency jelas.", "Autoloading melalui Composer menghindari require manual di banyak file."], "final class StudentService\n{\n    public function __construct(private StudentRepository $repo) {}\n}"],
        ["composer", "Composer dan deployment", "Composer mengelola dependency PHP dan membantu autoloading package.", ["composer.json mendeskripsikan dependency.", "composer install memasang dependency sesuai lock file.", "Environment variable sering dipakai untuk configuration yang berbeda tiap environment.", "Production deployment sebaiknya memisahkan secret dari source code."], "composer install\nphp -S localhost:8000 -t public"]
      ]
    },
    go: {
      name: "Go",
      icon: "GO",
      subtitle: "Server, backend, cloud",
      purpose: "Go adalah bahasa compiled yang dirancang dengan syntax sederhana, build tool terpadu, dan model concurrency yang praktis melalui goroutine dan channel.",
      when: "API, microservice, CLI, cloud infrastructure, network service",
      note: "Go menekankan kesederhanaan. Error handling eksplisit dan struktur package yang sederhana membantu codebase tetap mudah dipelihara ketika service bertambah besar.",
      code: "func hitungTotal(harga, jumlah int) int {\n\treturn harga * jumlah\n}",
      topics: [
        ["syntax", "Package dan declaration", "Program Go dibagi menjadi package dan menggunakan import untuk mengakses package lain.", ["main package dengan main function menjadi titik masuk executable.", "go fmt membantu format resmi code.", "Exported identifier biasanya diawali huruf kapital.", "Go sengaja menghindari banyak fitur syntax yang dianggap menambah kompleksitas."], "package main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"RPL 5\")\n}"],
        ["types", "Struct, slice, map, dan interface", "Go memakai struct untuk data dan interface untuk mendeskripsikan behavior.", ["slice adalah view fleksibel terhadap array underlying.", "map menyimpan key-value.", "struct mengelompokkan field.", "interface dipenuhi secara implisit oleh type yang memiliki method yang sesuai."], "type Student struct {\n    Name string\n    Score int\n}"],
        ["function", "Function dan multiple return", "Go function dapat mengembalikan lebih dari satu value, pola yang sering dipakai bersama error.", ["Parameter dan return type dideklarasikan eksplisit.", "Named return ada tetapi sebaiknya digunakan ketika membantu keterbacaan.", "defer menjadwalkan pekerjaan cleanup.", "Higher-order function didukung melalui function value."], "func hitungTotal(harga, jumlah int) int {\n    return harga * jumlah\n}"],
        ["errors", "Error handling", "Go tidak menggunakan exception sebagai mekanisme utama error aplikasi. Function sering mengembalikan value dan error.", ["Caller memeriksa error secara eksplisit.", "fmt.Errorf dengan %w dapat membungkus error.", "errors.Is dan errors.As membantu pemeriksaan error.", "Panic biasanya dipakai untuk kondisi program yang benar-benar tidak dapat dilanjutkan, bukan kesalahan input biasa."], "data, err := loadData()\nif err != nil {\n    return err\n}"],
        ["concurrency", "Goroutine dan channel", "Goroutine adalah unit eksekusi ringan dan channel menjadi alat komunikasi antar goroutine.", ["go function() memulai goroutine.", "Channel dapat mengirim dan menerima value.", "select menunggu beberapa operasi channel.", "Shared memory tetap membutuhkan synchronization yang benar."], "jobs := make(chan int)\ngo worker(jobs)\njobs <- 1"],
        ["http", "HTTP server dan client", "Library standard Go memiliki package net/http untuk membangun server dan client.", ["Handler menerima ResponseWriter dan Request.", "Context membawa deadline, cancellation, dan request-scoped values.", "Client timeout penting agar request tidak menggantung tanpa batas.", "Middleware dapat membungkus handler untuk logging, auth, atau metrics."], "http.HandleFunc(\"/students\", func(w http.ResponseWriter, r *http.Request) {\n    w.Write([]byte(\"RPL 5\"))\n})"],
        ["modules", "Module dan dependency", "Go Modules mengatur module path dan dependency version.", ["go.mod mendeskripsikan module.", "go mod tidy merapikan dependency.", "Standard library Go sangat besar sehingga banyak kebutuhan dasar tidak perlu package tambahan.", "Build menghasilkan binary yang mudah didistribusikan."], "go mod init example.com/rpl5\ngo mod tidy"],
        ["tooling", "Testing, linting, dan deployment", "Tooling Go terintegrasi kuat sehingga workflow build/test relatif sederhana.", ["go test menjalankan unit test.", "go vet menemukan pola masalah tertentu.", "Race detector membantu menemukan data race.", "Cross compilation memudahkan build untuk target berbeda."], "go test ./...\ngo test -race ./..."]
      ]
    },
    rust: {
      name: "Rust",
      icon: "RS",
      subtitle: "Sistem dan software performa tinggi",
      purpose: "Rust adalah bahasa sistem yang menekankan memory safety tanpa garbage collector tradisional. Compiler menggunakan ownership, borrowing, dan lifetimes untuk memeriksa banyak kesalahan sebelum program dijalankan.",
      when: "system software, CLI, service performa tinggi, embedded, tooling",
      note: "Rust memiliki learning curve yang lebih curam karena aturan ownership. Setelah modelnya dipahami, compiler menjadi partner kuat untuk menjaga lifetime dan concurrency tetap aman.",
      code: "fn hitung_total(harga: i32, jumlah: i32) -> i32 {\n    harga * jumlah\n}",
      topics: [
        ["types", "Variable, mutability, dan type", "Rust menggunakan type system kuat dan variable immutable secara default.", ["let membuat binding immutable secara default.", "mut diperlukan ketika nilai akan diubah.", "String berbeda dari &str dalam ownership dan storage.", "enum dan struct menjadi fondasi model domain."], "let mut score = 90;\nscore += 5;"],
        ["ownership", "Ownership", "Setiap value Rust memiliki owner dan ketika owner keluar scope, resource dibersihkan secara otomatis.", ["Satu value memiliki satu owner pada satu waktu.", "Assignment tertentu memindahkan ownership.", "Clone membuat salinan eksplisit ketika diperlukan.", "Ownership membantu mencegah double free dan use-after-free."], "let name = String::from(\"RPL 5\");\nlet moved = name;"],
        ["borrow", "Borrowing dan reference", "Reference memungkinkan function meminjam data tanpa mengambil ownership.", ["&T adalah shared borrow.", "&mut T adalah mutable borrow.", "Aturan borrow membatasi kombinasi mutable dan immutable reference yang konflik.", "Compiler memeriksa lifetime relationship saat compile."], "fn panjang(text: &str) -> usize {\n    text.len()\n}"],
        ["enum", "Enum dan match", "Enum memungkinkan satu nilai memiliki beberapa variant yang membawa data berbeda.", ["match memaksa branch menangani kemungkinan yang relevan.", "Option<T> menggantikan banyak penggunaan null.", "Result<T, E> mewakili hasil sukses atau error.", "Pattern matching membuat alur state eksplisit."], "let score: Option<i32> = Some(90);\nmatch score {\n    Some(value) => println!(\"{value}\"),\n    None => println!(\"Tidak ada\"),\n}"],
        ["traits", "Trait dan generic", "Trait mendeskripsikan kemampuan yang dapat dimiliki type, mirip contract behavior.", ["Generic membuat code reusable untuk berbagai type.", "Trait bound membatasi generic pada kemampuan tertentu.", "Derive dapat menghasilkan implementation umum untuk trait tertentu.", "Composition lewat trait membantu abstraction tanpa inheritance class."], "fn tampilkan<T: std::fmt::Display>(value: T) {\n    println!(\"{value}\");\n}"],
        ["errors", "Result dan error handling", "Rust biasanya menangani error yang dapat dipulihkan melalui Result, bukan exception.", ["? meneruskan error ke caller dengan ringkas.", "unwrap/expect berguna saat kondisi memang dijamin, tetapi dapat panic jika asumsi salah.", "Custom error type membantu API library/backend.", "Error context penting agar troubleshooting lebih mudah."], "fn load() -> Result<String, std::io::Error> {\n    let text = std::fs::read_to_string(\"data.txt\")?;\n    Ok(text)\n}"],
        ["cargo", "Cargo dan module", "Cargo adalah package manager dan build system utama Rust.", ["cargo new membuat project.", "Cargo.toml mendeskripsikan dependency.", "cargo build dan cargo test menjalankan build/test.", "Module system membantu memisahkan public API dari implementation detail."], "cargo new rpl5_app\ncd rpl5_app\ncargo run"],
        ["concurrency", "Concurrency yang memory-safe", "Rust menggunakan ownership dan type system untuk membantu mencegah data race pada concurrency.", ["std::thread membuat thread.", "Send dan Sync membantu menentukan type yang aman dikirim/dibagi antar thread.", "Channel dan message passing dapat mengurangi shared state.", "Async ecosystem memakai Future dan runtime seperti Tokio."], "let handle = std::thread::spawn(|| {\n    println!(\"worker\");\n});\nhandle.join().unwrap();"],
        ["performance", "Performa dan low-level control", "Rust dapat menghasilkan binary native dengan kontrol memory yang dekat dengan hardware.", ["Zero-cost abstraction adalah prinsip penting: abstraction seharusnya tidak menambah biaya jika tidak diperlukan.", "Profiling tetap diperlukan sebelum optimasi.", "Allocation dan data layout memengaruhi cache performance.", "Unsafe memungkinkan operasi low-level tertentu tetapi melewati sebagian jaminan compiler."], "cargo build --release"]
      ]
    },
    kotlin: {
      name: "Kotlin",
      icon: "KT",
      subtitle: "Android, backend JVM, multiplatform",
      purpose: "Kotlin adalah bahasa modern untuk JVM yang terkenal dengan syntax ringkas, null-safety, extension function, dan coroutine. Kotlin dapat berinteroperasi dengan Java.",
      when: "Android, backend JVM, Kotlin Multiplatform, tooling",
      note: "Null-safety dan coroutine adalah dua konsep penting Kotlin. Kode tetap perlu memahami lifecycle dan cancellation agar asynchronous work tidak terus berjalan setelah komponen sudah tidak dibutuhkan.",
      code: "fun hitungTotal(harga: Int, jumlah: Int): Int {\n    return harga * jumlah\n}",
      topics: [
        ["syntax", "val, var, dan type inference", "Kotlin menggunakan val untuk binding yang tidak di-reassign dan var untuk binding yang dapat berubah.", ["Compiler sering dapat menyimpulkan tipe.", "String template memudahkan penyusunan teks.", "Expression body dapat membuat function singkat lebih ringkas.", "Kotlin memiliki syntax untuk range dan collection."], "val name = \"RPL 5\"\nvar score = 90"],
        ["null", "Null-safety", "Type Kotlin default tidak menerima null. Type nullable menggunakan tanda ?. ", ["safe call ?. mengakses property jika nilai tidak null.", "Elvis ?: memberi fallback.", "!! memaksa non-null dan dapat menyebabkan exception jika asumsi salah.", "Smart cast membantu setelah compiler yakin nilai sudah tidak null."], "val name: String? = null\nval length = name?.length ?: 0"],
        ["data", "Data class dan collection", "Data class cocok untuk model data dan Kotlin menyediakan collection API yang ekspresif.", ["data class menghasilkan equals/hashCode/toString/component.", "map, filter, firstOrNull, groupBy sering dipakai untuk transformasi.", "List, Set, Map memiliki interface yang jelas.", "Gunakan mutable collection hanya ketika mutation memang diperlukan."], "data class Student(val name: String, val score: Int)"],
        ["function", "Function dan extension", "Kotlin mendukung function biasa, higher-order function, lambda, dan extension function.", ["Parameter dapat memiliki default value dan named argument.", "Lambda digunakan sebagai value atau callback.", "Extension menambahkan API pada type tanpa mengubah class aslinya.", "Scope function seperti let/apply/run harus dipakai saat meningkatkan keterbacaan, bukan sekadar style."], "fun String.initial(): String = take(1).uppercase()"],
        ["class", "Class, interface, dan sealed class", "Kotlin menyediakan class, interface, data class, object, dan sealed class untuk pemodelan domain.", ["Constructor utama dapat ditulis langsung pada deklarasi class.", "Interface dapat memiliki implementasi default.", "sealed class cocok untuk state terbatas.", "object membuat singleton object declaration."], "sealed interface UiState\nobject Loading : UiState\ndata class Success(val data: String) : UiState"],
        ["coroutine", "Coroutine dan suspend", "Coroutine menyediakan model asynchronous yang ringan dan terstruktur.", ["suspend function dapat menangguhkan coroutine tanpa memblokir thread dengan pola yang benar.", "CoroutineScope mengikat lifetime coroutine.", "Dispatcher menentukan konteks eksekusi.", "Cancellation harus dihormati agar pekerjaan tidak terus berjalan tanpa tujuan."], "suspend fun loadStudent(): Student {\n    return repository.fetchStudent()\n}"],
        ["android", "Kotlin pada Android", "Kotlin adalah bahasa utama untuk pengembangan Android modern dan bekerja dengan Android SDK serta Jetpack.", ["Activity/Fragment memiliki lifecycle.", "ViewModel menyimpan state yang harus bertahan dari perubahan configuration tertentu.", "Compose memakai Kotlin untuk deklarasi UI.", "Coroutine dan Flow sering dipakai untuk asynchronous data."], "@Composable\nfun StudentCard(student: Student) {\n    Text(student.name)\n}"],
        ["jvm", "Interoperability dan build", "Kotlin dapat memanggil class Java dan dikompilasi ke bytecode JVM.", ["Java library dapat digunakan dari Kotlin.", "Gradle Kotlin DSL sering dipakai pada proyek Android/JVM.", "Kotlin compiler menghasilkan bytecode yang dijalankan oleh JVM.", "Java interoperability perlu memperhatikan nullability yang tidak dinyatakan di Java."], "./gradlew test"]
      ]
    },
    swift: {
      name: "Swift",
      icon: "SW",
      subtitle: "iPhone/iOS, macOS, ekosistem Apple",
      purpose: "Swift adalah bahasa modern Apple dengan strong type system, value types, optionals, protocol-oriented design, dan dukungan concurrency.",
      when: "iOS, iPadOS, macOS, watchOS, tvOS, visionOS",
      note: "Swift menekankan safety melalui type checking, optionals, dan value semantics. Pada aplikasi UI, lifecycle dan concurrency tetap penting supaya state serta pekerjaan asynchronous tetap konsisten.",
      code: "func hitungTotal(harga: Int, jumlah: Int) -> Int {\n    return harga * jumlah\n}",
      topics: [
        ["syntax", "let, var, dan type inference", "Swift memakai let untuk constant dan var untuk variable yang dapat berubah.", ["Compiler sering menyimpulkan tipe.", "String interpolation menggunakan \\(value).", "Swift punya tuple dan enum yang kuat.", "Semicolon jarang diperlukan."], "let name = \"RPL 5\"\nvar score = 90"],
        ["optionals", "Optional dan safe unwrapping", "Optional menyatakan bahwa sebuah value mungkin tidak ada.", ["Tipe optional ditulis dengan ?.", "if let dan guard let membuka optional dengan aman.", "Nil-coalescing operator ?? memberi nilai cadangan.", "Force unwrap ! sebaiknya digunakan hanya jika invariant benar-benar terjamin."], "let name: String? = nil\nlet length = name?.count ?? 0"],
        ["struct", "Struct, class, dan value semantics", "Swift banyak memakai struct sebagai value type dan class sebagai reference type.", ["struct disalin berdasarkan value semantics.", "class memakai reference semantics.", "mutating diperlukan saat method struct mengubah state.", "Pilih struct sebagai default ketika identity/reference sharing tidak diperlukan."], "struct Student {\n    var name: String\n    var score: Int\n}"],
        ["enum", "Enum dan associated value", "Swift enum dapat memiliki associated value dan menjadi alat kuat untuk merepresentasikan state.", ["switch harus menangani semua case atau menggunakan default.", "Associated value dapat membawa data terkait state.", "Raw value dapat digunakan untuk representasi tertentu.", "Pattern matching membantu membaca state domain."], "enum ResultState {\n    case loading\n    case success([Student])\n    case failure(String)\n}"],
        ["protocol", "Protocol dan generics", "Protocol mendeskripsikan kemampuan yang harus disediakan type, sementara generic menjaga hubungan tipe antar input/output.", ["Protocol dapat digunakan sebagai dependency abstraction.", "Extension dapat menambahkan default implementation.", "Associatedtype mendukung abstract type tertentu.", "Protocol composition menggabungkan beberapa kemampuan."], "protocol Scorable {\n    var score: Int { get }\n}"],
        ["concurrency", "async/await dan actor", "Swift concurrency membantu menjalankan asynchronous task dengan struktur yang lebih jelas.", ["async function dapat ditangguhkan.", "await menunggu hasil asynchronous.", "Task mengelola pekerjaan async.", "actor membantu melindungi state yang diakses dari concurrency tertentu."], "func loadStudent() async throws -> Student {\n    return try await api.fetchStudent()\n}"],
        ["ui", "SwiftUI dan state", "SwiftUI menggunakan deklarasi UI berbasis state, sehingga tampilan dipengaruhi oleh data yang sedang diamati.", ["State adalah sumber kebenaran untuk UI.", "View dibuat sebagai fungsi dari state.", "Binding memungkinkan child view mengubah state yang dimiliki parent.", "Observation perlu mengikuti lifecycle agar object tidak dibuat ulang tanpa alasan."], "struct StudentView: View {\n    let student: Student\n    var body: some View {\n        Text(student.name)\n    }\n}"],
        ["memory", "ARC dan lifetime object", "Class reference dikelola oleh Automatic Reference Counting.", ["Strong reference mempertahankan object tetap hidup.", "weak digunakan agar reference tidak mempertahankan lifetime object pada pola yang membutuhkan itu.", "unowned menyatakan asumsi object selalu tersedia dan harus digunakan hati-hati.", "Reference cycle dapat dicegah dengan desain ownership yang jelas."], "weak var delegate: StudentDelegate? "]
      ]
    },
    dart: {
      name: "Dart",
      icon: "DA",
      subtitle: "Flutter, Android/iOS/web/desktop",
      purpose: "Dart adalah bahasa yang digunakan sebagai fondasi utama Flutter. Dart memiliki null-safety, Future, Stream, class, mixin, dan async/await.",
      when: "Flutter, Android, iOS, web, desktop, aplikasi cross-platform",
      note: "Pada Flutter, pemahaman state, widget lifecycle, Future/Stream, dan rebuild sangat penting agar aplikasi tetap responsif dan tidak melakukan pekerjaan mahal terlalu sering.",
      code: "int hitungTotal(int harga, int jumlah) {\n  return harga * jumlah;\n}",
      topics: [
        ["syntax", "Variable dan type inference", "Dart menyediakan var, final, const, dan tipe eksplisit untuk deklarasi nilai.", ["final tidak dapat di-assign ulang setelah diinisialisasi.", "const adalah compile-time constant.", "var meminta compiler menyimpulkan tipe.", "String interpolation memakai $variable atau ${expression}."], "final name = 'RPL 5';\nvar score = 90;"],
        ["null", "Null-safety", "Dart menggunakan sound null safety sehingga type non-nullable tidak dapat menerima null tanpa penanda nullable.", ["String? berarti string boleh null.", "?? memberi fallback.", "! melakukan null assertion dan harus dipakai ketika yakin.", "Flow analysis dapat membantu compiler mengetahui value sudah non-null."], "String? name;\nfinal length = name?.length ?? 0;"],
        ["collection", "List, Set, Map, dan collection methods", "Collection Dart digunakan untuk menyimpan dan mentransformasi data aplikasi.", ["List mempertahankan urutan.", "Set menekankan uniqueness.", "Map menyimpan key-value.", "where, map, reduce, dan fold membantu transformasi data."], "final scores = [70, 88, 91];\nfinal passed = scores.where((s) => s >= 75).toList();"],
        ["function", "Function, lambda, dan extension", "Function Dart adalah object dan dapat dikirim sebagai value.", ["Function dapat memiliki optional positional dan named parameter.", "Arrow syntax cocok untuk expression sederhana.", "Anonymous function banyak dipakai sebagai callback.", "Extension method menambahkan API ke type yang sudah ada."], "int tambah(int a, int b) => a + b;"],
        ["class", "Class, mixin, dan factory", "Dart menyediakan class, abstract class, mixin, interface behavior, dan factory constructor.", ["Constructor menyiapkan object.", "named constructor menyediakan beberapa cara membuat object.", "factory cocok ketika pembuatan object perlu logika khusus.", "mixin berbagi behavior tanpa inheritance class tradisional."], "class Student {\n  final String name;\n  Student(this.name);\n}"],
        ["async", "Future, async, await, dan Stream", "Future merepresentasikan hasil asynchronous di masa depan, sedangkan Stream merepresentasikan sequence of events.", ["async function biasanya mengembalikan Future.", "await menunggu Future tanpa callback nesting.", "Stream cocok untuk event atau data yang datang bertahap.", "Error Future/Stream harus ditangani agar tidak menjadi unhandled error."], "Future<Student> loadStudent() async {\n  return await api.fetchStudent();\n}"],
        ["flutter", "Flutter dan widget", "Flutter membangun UI dari widget yang dapat disusun menjadi tree.", ["StatelessWidget cocok untuk widget tanpa local mutable state.", "StatefulWidget menyimpan state melalui State object.", "build() harus fokus membentuk UI dan sebaiknya ringan.", "Key membantu Flutter menjaga identity widget pada kasus tertentu."], "class StudentCard extends StatelessWidget {\n  final String name;\n  const StudentCard({super.key, required this.name});\n\n  @override\n  Widget build(BuildContext context) => Text(name);\n}"],
        ["state", "State management dan rebuild", "Flutter memperbarui UI ketika state yang menjadi sumber tampilan berubah.", ["State lokal bisa menggunakan setState.", "State bersama dapat memakai provider, Riverpod, Bloc, atau pola lain.", "Pisahkan domain state dari widget ketika kompleksitas meningkat.", "Hindari side effect berat di build karena build dapat dipanggil berulang."], "setState(() {\n  score += 1;\n});"],
        ["tooling", "pub, build, dan deployment", "Dart dan Flutter memakai pub untuk dependency serta tool CLI untuk run, test, analyze, dan build.", ["pubspec.yaml mendeskripsikan package.", "flutter pub get mengambil dependency.", "flutter test menjalankan test.", "flutter build menghasilkan artifact untuk target platform."], "flutter pub get\nflutter test\nflutter build web"]
      ]
    },
    ruby: {
      name: "Ruby",
      icon: "RB",
      subtitle: "Website/backend, terutama Ruby on Rails",
      purpose: "Ruby adalah bahasa dinamis yang menekankan readability dan developer happiness. Semua data diperlakukan sebagai object dan block/iterator menjadi bagian penting dari gaya pemrogramannya.",
      when: "web application, Ruby on Rails, prototype, automation, scripting",
      note: "Ruby membuat code bisnis dapat terlihat ringkas. Pada aplikasi besar, struktur project, testing, query database, dan observability tetap penting agar abstraction framework tidak menyembunyikan masalah.",
      code: "def hitung_total(harga, jumlah)\n  harga * jumlah\nend",
      topics: [
        ["object", "Everything is an object", "Ruby memperlakukan angka, string, class, dan function-like method sebagai object dalam model object-oriented-nya.", ["Object memiliki class dan method.", "nil, true, dan false adalah object dengan perilaku masing-masing.", "Symbol sering dipakai sebagai identifier ringan.", "Metaprogramming tersedia tetapi sebaiknya dipakai secara terukur."], "score = 90\nputs score.class"],
        ["syntax", "Variable, string, dan collection", "Ruby menggunakan syntax ringkas untuk variable dan collection seperti Array dan Hash.", ["Variable lokal biasanya diberi nama snake_case.", "String mendukung interpolation melalui #{expression}.", "Array menyimpan urutan; Hash menyimpan key-value.", "Enumerable menyediakan banyak operation untuk koleksi."], "student = { name: \"Alya\", score: 90 }\nputs \"#{student[:name]}\""],
        ["block", "Block, yield, dan iterator", "Block memungkinkan logic dikirim ke method dan merupakan pola penting Ruby.", ["do...end dan { } digunakan untuk block.", "each mengiterasi collection.", "map mentransformasi collection.", "yield meneruskan kontrol ke block yang diterima method."], "[1, 2, 3].map { |n| n * 2 }"],
        ["method", "Method, keyword argument, dan return", "Method Ruby bisa menerima positional argument, keyword argument, default value, dan mengembalikan expression terakhir.", ["return eksplisit tersedia tetapi tidak selalu diperlukan.", "Keyword argument membantu API lebih jelas.", "Method private dapat menyembunyikan detail implementation.", "Nama method sebaiknya menjelaskan aksi atau pertanyaan yang diberikan."], "def lulus?(score, batas: 75)\n  score >= batas\nend"],
        ["class", "Class, module, dan mixin", "Class membentuk object, sedangkan module dapat dipakai untuk berbagi behavior melalui include/extend.", ["initialize menyiapkan instance.", "attr_reader/attr_accessor membuat accessor dengan ringkas.", "Module membantu composition behavior.", "Inheritance tersedia tetapi composition sering lebih mudah dirawat."], "class Student\n  attr_reader :name\n\n  def initialize(name)\n    @name = name\n  end\nend"],
        ["rails", "Ruby on Rails", "Rails adalah framework web convention-over-configuration yang menyediakan routing, MVC, ORM, migration, validation, dan banyak default aplikasi.", ["Model biasanya merepresentasikan persistence/domain data.", "Controller menangani request dan response.", "View menghasilkan presentation ketika memakai server-rendered HTML.", "Migration mengelola perubahan schema database."], "class StudentsController < ApplicationController\n  def show\n    @student = Student.find(params[:id])\n  end\nend"],
        ["errors", "Exception dan debugging", "Ruby memakai exception untuk kondisi error dan menyediakan tooling interactive yang kuat.", ["begin/rescue/ensure menangani error dan cleanup.", "raise membuat exception secara eksplisit.", "Backtrace menunjukkan jalur eksekusi saat error.", "Testing membantu membedakan bug logic dan bug environment."], "begin\n  score = Integer(input)\nrescue ArgumentError\n  score = 0\nend"],
        ["gems", "Gem, Bundler, dan deployment", "Gem adalah package Ruby. Bundler mengunci dependency agar environment lebih konsisten.", ["Gemfile mendeskripsikan dependency.", "Gemfile.lock mengunci versi yang dipakai.", "bundle exec menjalankan command dengan dependency project.", "Production deployment harus mengatur secrets, cache, database, dan logging dengan benar."], "bundle install\nbundle exec ruby app.rb"]
      ]
    },
    sql: {
      name: "SQL",
      icon: "SQL",
      subtitle: "Database dan pengolahan data relasional",
      purpose: "SQL adalah bahasa deklaratif untuk bekerja dengan database relasional. SQL dipakai untuk mendefinisikan struktur, membaca data, mengubah data, menggabungkan tabel, dan mengontrol transaksi sesuai kemampuan engine database.",
      when: "database query, reporting, analytics, CRUD, aggregation, relational data",
      note: "SQL tidak mengatur UI atau aplikasi secara keseluruhan. SQL menyatakan data apa yang diperlukan; database engine memilih execution plan untuk mendapatkannya. Detail syntax dan fitur tertentu dapat berbeda antar PostgreSQL, MySQL, SQLite, SQL Server, dan engine lain.",
      code: "SELECT name, score\nFROM students\nWHERE score >= 80\nORDER BY score DESC;",
      topics: [
        ["select", "SELECT, WHERE, ORDER BY", "SELECT memilih kolom, WHERE menyaring row, dan ORDER BY menentukan urutan hasil.", ["SELECT * meminta semua kolom tetapi sering lebih baik memilih kolom yang benar-benar dibutuhkan.", "WHERE diterapkan sebelum hasil dikembalikan.", "ORDER BY dapat memakai satu atau beberapa kolom.", "LIMIT/FETCH dapat membatasi jumlah hasil sesuai engine."], "SELECT name, score\nFROM students\nWHERE score >= 80\nORDER BY score DESC;"],
        ["join", "JOIN antar tabel", "JOIN menggabungkan data dari beberapa tabel berdasarkan hubungan antar kolom.", ["INNER JOIN hanya mengambil pasangan yang cocok.", "LEFT JOIN mempertahankan semua row dari tabel kiri.", "JOIN condition yang salah dapat menggandakan jumlah row.", "Index pada kolom join dapat membantu performa sesuai execution plan."], "SELECT s.name, c.name AS class_name\nFROM students s\nJOIN classes c ON c.id = s.class_id;"],
        ["aggregate", "GROUP BY dan agregasi", "Agregasi mengubah banyak row menjadi ringkasan seperti count, sum, average, min, dan max.", ["GROUP BY menentukan kelompok.", "HAVING menyaring hasil setelah aggregation.", "COUNT(*) menghitung row; COUNT(column) punya perilaku terhadap NULL.", "Memahami grain data penting agar hasil tidak salah hitung."], "SELECT class_id, AVG(score) AS avg_score\nFROM students\nGROUP BY class_id;"],
        ["write", "INSERT, UPDATE, DELETE", "SQL tidak hanya membaca data; DML juga mengubah isi tabel.", ["INSERT menambah row.", "UPDATE mengubah row yang memenuhi condition.", "DELETE menghapus row yang memenuhi condition.", "WHERE sangat penting pada UPDATE/DELETE agar tidak mengubah seluruh tabel tanpa sengaja."], "UPDATE students\nSET score = 95\nWHERE id = 7;"],
        ["schema", "Table, primary key, foreign key", "Schema mendeskripsikan bentuk data dan hubungan antar tabel.", ["Primary key mengidentifikasi row secara unik.", "Foreign key menghubungkan satu tabel ke tabel lain.", "NOT NULL memastikan kolom wajib memiliki nilai.", "UNIQUE menjaga nilai tertentu tidak duplikat sesuai kebutuhan domain."], "CREATE TABLE classes (\n  id INTEGER PRIMARY KEY,\n  name VARCHAR(100) NOT NULL\n);"],
        ["index", "Index dan query performance", "Index membantu database menemukan data tanpa membaca seluruh tabel pada banyak pola query.", ["Index menambah storage dan biaya saat data berubah.", "Index sebaiknya mengikuti query nyata, bukan dibuat untuk semua kolom.", "Composite index memperhatikan urutan kolom.", "EXPLAIN/EXPLAIN ANALYZE membantu melihat execution plan pada engine tertentu."], "CREATE INDEX idx_students_class_id\nON students(class_id);"],
        ["transaction", "Transaction dan ACID", "Transaction mengelompokkan beberapa perubahan agar diperlakukan sebagai satu unit sesuai aturan database.", ["COMMIT menyimpan perubahan.", "ROLLBACK membatalkan perubahan yang belum di-commit.", "Atomicity, consistency, isolation, durability adalah konsep ACID.", "Isolation level memengaruhi interaksi transaksi yang berjalan bersamaan."], "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;"],
        ["security", "SQL injection dan parameterized query", "Query harus dipisahkan dari input pengguna agar nilai tidak dapat mengubah struktur SQL secara tidak sah.", ["Jangan membangun query dengan concatenation input mentah.", "Gunakan prepared statement/parameterized query dari driver aplikasi.", "Permission database sebaiknya mengikuti least privilege.", "Validation tetap diperlukan untuk aturan bisnis."], "SELECT * FROM students WHERE id = ?;"],
        ["design", "Normalisasi dan model data", "Desain schema menentukan bagaimana data disimpan, dihubungkan, dan diperbarui.", ["Normalisasi mengurangi pengulangan data dan anomaly update.", "Denormalisasi kadang dipakai untuk kebutuhan performa tertentu.", "Nama tabel dan kolom sebaiknya konsisten.", "Model data harus mengikuti aturan domain dan pola query nyata."], "students(id, name, class_id)\nclasses(id, name)", "SQL adalah bahasa database; detail implementasi dan syntax tambahan dapat berbeda antar engine."]
      ]
    }
  };

  const practiceProfiles = {
    html: {
      file: "index.html",
      run: "Simpan sebagai index.html, lalu buka file tersebut di browser.",
      output: "Halaman menampilkan judul RPL 5 dan satu paragraf.",
      code: `<main>\n  <h1>RPL 5</h1>\n  <p>Belajar web dimulai dari struktur yang jelas.</p>\n</main>`
    },
    css: {
      file: "index.html + style.css",
      run: "Simpan dua file dalam folder yang sama, lalu buka index.html di browser.",
      output: "Kartu tampil dengan jarak, sudut membulat, dan warna latar putih.",
      code: `<!-- index.html -->\n<div class="card">Belajar CSS</div>\n\n<!-- style.css -->\n.card {\n  padding: 20px;\n  border: 1px solid #dbe7ee;\n  border-radius: 16px;\n  background: white;\n}`
    },
    javascript: {
      file: "index.html",
      run: "Simpan sebagai index.html, buka di browser, lalu lihat Console (F12).",
      output: "Console menampilkan: RPL 5 sudah siap belajar.",
      code: `<button id="start">Mulai</button>\n<script>\n  const button = document.querySelector("#start");\n\n  button.addEventListener("click", () => {\n    console.log("RPL 5 sudah siap belajar.");\n  });\n</script>`
    },
    python: {
      file: "main.py",
      run: "Jalankan: python main.py",
      output: "RPL 5: 90",
      code: `name = "RPL 5"\nscore = 90\n\nprint(f"{name}: {score}")`
    },
    typescript: {
      file: "main.ts",
      run: "Jalankan: npx tsc main.ts --target ES2020 --module commonjs && node main.js",
      output: "RPL 5: 90",
      code: `export {};\n\nconst className: string = "RPL 5";\nconst score: number = 90;\n\nconsole.log(className + ": " + score);`
    },
    java: {
      file: "Main.java",
      run: "Jalankan: javac Main.java && java Main",
      output: "RPL 5: 90",
      code: `public class Main {\n    public static void main(String[] args) {\n        String name = "RPL 5";\n        int score = 90;\n        System.out.println(name + ": " + score);\n    }\n}`
    },
    c: {
      file: "main.c",
      run: "Jalankan: gcc -std=c11 -Wall -Wextra main.c -o main && ./main",
      output: "RPL 5: 90",
      code: `#include <stdio.h>\n\nint main(void) {\n    const char *name = "RPL 5";\n    int score = 90;\n    printf("%s: %d\\n", name, score);\n    return 0;\n}`
    },
    cpp: {
      file: "main.cpp",
      run: "Jalankan: g++ -std=c++17 -Wall -Wextra main.cpp -o main && ./main",
      output: "RPL 5: 90",
      code: `#include <iostream>\n#include <string>\n\nint main() {\n    const std::string name = "RPL 5";\n    const int score = 90;\n    std::cout << name << ": " << score << '\\n';\n    return 0;\n}`
    },
    csharp: {
      file: "Program.cs",
      run: "Dengan .NET: dotnet new console -n RPL5Practice, ganti Program.cs, lalu dotnet run.",
      output: "RPL 5: 90",
      code: `using System;\n\nclass Program\n{\n    static void Main()\n    {\n        string name = "RPL 5";\n        int score = 90;\n        Console.WriteLine($"{name}: {score}");\n    }\n}`
    },
    php: {
      file: "main.php",
      run: "Jalankan: php main.php",
      output: "RPL 5: 90",
      code: `<?php\n\n$name = "RPL 5";\n$score = 90;\n\necho $name . ": " . $score . PHP_EOL;`
    },
    go: {
      file: "main.go",
      run: "Jalankan: go run main.go",
      output: "RPL 5: 90",
      code: `package main\n\nimport "fmt"\n\nfunc main() {\n    name := "RPL 5"\n    score := 90\n    fmt.Printf("%s: %d\\n", name, score)\n}`
    },
    rust: {
      file: "src/main.rs",
      run: "Buat project: cargo new rpl5_practice, ganti src/main.rs, lalu cargo run. Rust/Cargo perlu terpasang.",
      output: "RPL 5: 90",
      code: `fn main() {\n    let name = "RPL 5";\n    let score = 90;\n    println!("{}: {}", name, score);\n}`
    },
    kotlin: {
      file: "Main.kt",
      run: "Jalankan: kotlinc Main.kt -include-runtime -d main.jar && java -jar main.jar",
      output: "RPL 5: 90",
      code: `fun main() {\n    val name = "RPL 5"\n    val score = 90\n    println("$name: $score")\n}`
    },
    swift: {
      file: "main.swift",
      run: "Jalankan: swiftc main.swift -o main && ./main",
      output: "RPL 5: 90",
      code: `let name = "RPL 5"\nlet score = 90\n\nprint("\\(name): \\(score)")`
    },
    dart: {
      file: "main.dart",
      run: "Jalankan: dart run main.dart. Dart SDK perlu terpasang.",
      output: "RPL 5: 90",
      code: `void main() {\n  final name = 'RPL 5';\n  final score = 90;\n  print('$name: $score');\n}`
    },
    ruby: {
      file: "main.rb",
      run: "Jalankan: ruby main.rb",
      output: "RPL 5: 90",
      code: `name = "RPL 5"\nscore = 90\n\nputs "#{name}: #{score}"`
    },
    sql: {
      file: "main.sql",
      run: "Jalankan di SQLite/PostgreSQL/MySQL setelah menyesuaikan dialect jika diperlukan. Contoh ini memakai SQL dasar yang umum.",
      output: "RPL 5 | 90",
      code: `CREATE TABLE students (\n  name VARCHAR(100),\n  score INTEGER\n);\n\nINSERT INTO students (name, score)\nVALUES ('RPL 5', 90);\n\nSELECT name, score\nFROM students;`
    }
  };

  const foundationPractice = {
    programming: {
      file: "pseudocode.txt",
      run: "Pseudocode belum terikat pada satu bahasa. Setelah logikanya benar, terjemahkan ke bahasa pilihan.",
      output: "Untuk harga 15000 dan jumlah 2, hasil total adalah 30000.",
      code: `INPUT harga\nINPUT jumlah\nSET total = harga * jumlah\nOUTPUT total`
    },
    functions: {
      file: "main.js",
      run: "Simpan sebagai main.js lalu jalankan: node main.js",
      output: "Total: 30000",
      code: `function hitungTotal(harga, jumlah) {\n  return harga * jumlah;\n}\n\nconst total = hitungTotal(15000, 2);\nconsole.log("Total:", total);`
    },
    roots: {
      file: "concept-map.txt",
      run: "Ini peta konsep, bukan source code yang dijalankan.",
      output: "Source code → compiler/interpreter/runtime → OS → CPU & memory → hasil.",
      code: `Source code\n    ↓\nCompiler / Interpreter / Runtime\n    ↓\nInstruction yang dijalankan\n    ↓\nOperating System\n    ↓\nCPU + Memory\n    ↓\nOutput program`
    }
  };

  // C++ key dipisah dari nama bahasa agar mudah dirujuk sebagai identifier JS.
  const languageOrder = ["python", "javascript", "typescript", "java", "c", "cpp", "csharp", "php", "go", "rust", "kotlin", "swift", "dart", "ruby", "sql"];

  const languageDetails = Object.fromEntries(
    languageOrder.map(key => {
      const profile = languageProfiles[key];
      const icon = profile.icon;
      return [profile.name, [key, profile.name, profile.subtitle, profile.purpose, profile.topics.map(topic => topic[1]), [profile.when], profile.code, profile.note, profile.when, profile.topics]];
    })
  );


  const allLessons = [...lessons];
  Object.entries(languageProfiles).forEach(([key, profile]) => {
    allLessons.push({
      key,
      title: profile.name,
      kicker: "BAHASA PEMROGRAMAN",
      subtitle: profile.subtitle,
      icon: profile.icon,
      purpose: profile.purpose,
      concepts: profile.topics.map(topic => topic[1]),
      how: ["Tulis source code", "Build / runtime", "Program berjalan", "Hasil dan state berubah"],
      code: profile.code,
      when: profile.when,
      note: profile.note,
      topics: profile.topics
    });
  });

  const topicCatalog = {
    html: [
      ["struktur", "Struktur dokumen", "HTML menyusun halaman dari elemen yang memiliki hubungan parent dan child. Browser membaca urutan elemen lalu membentuk DOM.", ["Gunakan satu h1 utama yang menjelaskan halaman.", "Kelompokkan bagian dengan main, section, article, nav, header, dan footer.", "Jaga nesting agar elemen berada di parent yang logis."], "<main>\n  <h1>Judul halaman</h1>\n  <p>Isi halaman.</p>\n</main>"],
      ["element", "Elemen dan atribut", "Elemen adalah unit pembangun halaman. Atribut memberi informasi tambahan atau mengubah perilaku elemen.", ["<a href=...> menentukan tujuan tautan.", "<img src=... alt=...> menentukan sumber dan teks alternatif.", "class dipakai sebagai hook styling/logic; id sebaiknya unik."], "<a href=\"about.html\">Tentang kelas</a>"],
      ["semantic", "Semantic HTML", "Elemen semantic menjelaskan makna sebuah bagian, bukan sekadar bentuk visualnya.", ["nav untuk navigasi.", "main untuk konten utama.", "article untuk konten mandiri.", "section untuk kelompok konten yang memiliki tema."], "<article>\n  <h2>Proyek RPL 5</h2>\n</article>"],
      ["form", "Form dan input", "Form mengumpulkan data pengguna. Label, type, name, value, dan validasi menentukan kualitas pengalaman dan data yang diterima.", ["Pasangkan label dengan input.", "Gunakan type sesuai data: email, number, password, date, dan sebagainya.", "Validasi client membantu UX, tetapi server tetap harus memvalidasi data."], "<label for=\"email\">Email</label>\n<input id=\"email\" name=\"email\" type=\"email\">"],
      ["accessibility", "Accessibility", "Accessibility membuat halaman dapat digunakan oleh lebih banyak orang, termasuk pengguna keyboard dan teknologi pembaca layar.", ["Urutkan heading secara logis.", "Sediakan fokus keyboard yang terlihat.", "Gunakan alt untuk gambar yang bermakna dan alt kosong untuk gambar dekoratif.", "Jangan menggunakan warna saja sebagai satu-satunya penanda."], "<img src=\"kelas.jpg\" alt=\"Siswa RPL 5 berfoto bersama\">"],
      ["browser", "HTML sampai DOM", "Browser membaca HTML dan membentuk Document Object Model. DOM kemudian menjadi titik temu untuk CSS dan JavaScript.", ["HTML dibaca menjadi node.", "Node membentuk tree.", "CSS memilih node untuk styling.", "JavaScript dapat mencari dan mengubah node."], "document.querySelector(\"h1\").textContent = \"RPL 5\";"],
    ],
    css: [
      ["selector", "Selector", "Selector menentukan elemen mana yang menerima aturan CSS.", ["Element selector menargetkan semua elemen sejenis.", "Class cocok untuk komponen yang dipakai berulang.", "Pseudo-class seperti :hover dan :focus menggambarkan state."], ".card:hover {\n  transform: translateY(-2px);\n}"],
      ["cascade", "Cascade dan specificity", "Ketika beberapa aturan cocok, browser menentukan aturan pemenang berdasarkan sumber, cascade layer, specificity, dan urutan deklarasi.", ["Hindari specificity yang terlalu tinggi.", "Gunakan class sebagai pola utama komponen.", "Simpan pengecualian sejarang mungkin."], ".button { color: #426f8c; }\n.button.primary { color: #244f6d; }"],
      ["box", "Box model", "Setiap elemen dapat dipahami sebagai content, padding, border, dan margin.", ["padding memberi ruang di dalam box.", "margin memberi jarak di luar box.", "box-sizing: border-box membuat width/height lebih mudah diprediksi."], "*, *::before, *::after {\n  box-sizing: border-box;\n}"],
      ["layout", "Flexbox dan Grid", "Flexbox bagus untuk satu arah; Grid bagus untuk struktur dua dimensi.", ["Gunakan gap untuk jarak antar item.", "Gunakan align-items dan justify-content untuk alignment.", "Gunakan grid-template-columns untuk membangun kolom yang terkontrol."], ".cards {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 16px;\n}"],
      ["responsive", "Responsive design", "Responsive design membuat UI tetap terbaca dan nyaman pada berbagai ukuran layar.", ["Utamakan layout fluid.", "Gunakan media query untuk perubahan struktur yang memang diperlukan.", "Gunakan clamp(), minmax(), %, rem, dan fr untuk skala yang fleksibel."], "@media (max-width: 720px) {\n  .cards { grid-template-columns: 1fr; }\n}"],
      ["motion", "Transition dan animation", "Motion memberi feedback dan membantu pengguna memahami perubahan state tanpa membuat interaksi terasa berat.", ["Transition cocok untuk perubahan state sederhana.", "Animation cocok untuk rangkaian gerak yang lebih kompleks.", "Hormati prefers-reduced-motion untuk pengguna yang mengurangi animasi."], ".card {\n  transition: transform .2s ease, box-shadow .2s ease;\n}"],
    ],
    javascript: [
      ["data", "Data dan variable", "Variable menyimpan data yang akan dipakai program. Pilihan struktur data memengaruhi cara program bekerja.", ["const dipakai untuk binding yang tidak diganti.", "let dipakai ketika nilai binding perlu berubah.", "Array cocok untuk kumpulan terurut; object untuk data berbasis properti."], "const student = {\n  name: \"RPL 5\",\n  score: 90\n};"],
      ["function", "Function", "Function membungkus langkah yang memiliki tujuan jelas dan dapat dipakai kembali.", ["Gunakan parameter untuk input.", "Gunakan return untuk hasil.", "Pisahkan fungsi yang memiliki tanggung jawab berbeda."], "function tambah(a, b) {\n  return a + b;\n}"],
      ["control", "Condition dan loop", "Condition menentukan cabang keputusan; loop mengulang pekerjaan sesuai aturan.", ["if cocok untuk keputusan.", "for atau for...of cocok untuk iterasi.", "Jaga kondisi loop agar selalu bisa berhenti."], "if (score >= 80) {\n  status = \"Lulus\";\n}"],
      ["dom", "DOM dan event", "DOM adalah representasi dokumen yang dapat diubah. Event menjadi sinyal bahwa pengguna atau browser melakukan sesuatu.", ["Cari elemen dengan querySelector.", "Tambahkan event listener pada target yang tepat.", "Update hanya bagian UI yang memang berubah."], "button.addEventListener(\"click\", () => {\n  title.textContent = \"Diklik\";\n});"],
      ["api", "Web API dan storage", "Browser menyediakan API untuk timer, storage, URL, history, network, dan fitur perangkat.", ["localStorage cocok untuk data sederhana yang tersimpan di browser.", "fetch dipakai untuk request HTTP.", "Timer harus dihentikan ketika komponen atau game selesai."], "localStorage.setItem(\"bestScore\", String(score));"],
      ["state", "State aplikasi", "State adalah data yang mewakili kondisi saat ini. UI seharusnya mengikuti state yang benar.", ["Simpan sumber kebenaran state di satu tempat.", "Ketika state berubah, perbarui UI sesuai state terbaru.", "Hindari dua variable berbeda yang menyimpan fakta yang sama."], "let gameState = {\n  score: 0,\n  timeLeft: 30,\n  level: 1\n};"],
    ],
    programming: [
      ["problem", "Problem", "Problem adalah kondisi yang ingin diselesaikan. Sebelum coding, kita harus memastikan bahwa masalahnya benar-benar dipahami.", ["Siapa pengguna yang mengalami masalah?", "Apa hasil yang diinginkan?", "Apa batasan atau aturan yang harus dipatuhi?"], "Contoh: siswa ingin melihat daftar nilai secara cepat dan jelas."],
      ["requirement", "Requirement", "Requirement menerjemahkan kebutuhan menjadi aturan yang dapat diuji.", ["Input: data apa yang masuk?", "Process: aturan apa yang berlaku?", "Output: hasil apa yang harus terlihat?", "Constraint: kondisi apa yang harus ditolak?"], "Input: harga dan jumlah\nOutput: total harga\nConstraint: jumlah tidak boleh negatif"],
      ["algorithm", "Algorithm", "Algoritma adalah urutan langkah untuk menghasilkan solusi. Algoritma dapat ditulis sebagai daftar langkah atau pseudocode sebelum menjadi kode.", ["Buat langkah yang berurutan.", "Tentukan percabangan yang diperlukan.", "Pastikan setiap langkah dapat dilakukan atau diuji."], "1. Ambil harga\n2. Ambil jumlah\n3. Kalikan\n4. Tampilkan total"],
      ["data", "Data dan state", "Data adalah informasi yang diproses. State adalah keadaan data pada satu titik waktu dalam program.", ["Number untuk angka.", "String untuk teks.", "Boolean untuk true/false.", "Array dan object untuk struktur data yang lebih kaya."], "const game = { score: 120, level: 2, running: true };"],
      ["language", "Programming language", "Bahasa pemrograman adalah cara menuliskan algoritma dengan aturan sintaks yang dapat diproses oleh toolchain dan runtime tertentu.", ["Pilih bahasa berdasarkan kebutuhan platform, ekosistem, performa, keamanan, dan kemampuan tim.", "Sintaks adalah bentuk penulisan; konsep algoritmanya dapat tetap sama di banyak bahasa.", "Satu bahasa tidak harus dipakai untuk semua bagian sebuah produk."], `const bahasa = "Python";\nconsole.log("Bahasa yang dipilih:", bahasa);`],
      ["testing", "Testing dan debugging", "Testing membuktikan perilaku yang diharapkan; debugging mencari penyebab ketika hasil aktual berbeda.", ["Uji kasus normal.", "Uji batas minimum dan maksimum.", "Uji input salah atau kosong.", "Gunakan log, breakpoint, dan langkah reproduksi yang jelas."], "Input: jumlah = 2\nExpected: total = 30000\nActual: total = 30000"],
      ["refactoring", "Refactoring", "Refactoring memperbaiki struktur internal kode tanpa mengubah perilaku yang disepakati.", ["Hilangkan pengulangan yang tidak perlu.", "Beri nama variable dan function dengan jelas.", "Pecah function yang terlalu besar.", "Jangan refactor tanpa memahami perilaku yang sedang berjalan."], `function isLulus(score) {\n  return score >= 75;\n}\n\nconsole.log(isLulus(90));`]
    ],
    functions: [
      ["parameter", "Parameter dan argument", "Parameter adalah nama yang disiapkan fungsi. Argument adalah nilai yang dikirim saat fungsi dipanggil.", ["Parameter berada di definisi function.", "Argument berada di pemanggilan.", "Nama parameter sebaiknya menjelaskan makna data."], "function hitungLuas(panjang, lebar) {\n  return panjang * lebar;\n}\nhitungLuas(10, 5);"],
      ["return", "Return", "Return mengembalikan nilai sehingga hasil fungsi dapat digunakan oleh kode lain.", ["Return bisa berupa angka, string, object, array, atau nilai lain.", "Setelah return dieksekusi, fungsi selesai pada jalur tersebut.", "Tidak semua fungsi harus memiliki return."], "function kali(a, b) {\n  return a * b;\n}"],
      ["scope", "Scope", "Scope menentukan bagian program yang boleh mengakses sebuah variable.", ["Variable di dalam function biasanya bersifat lokal.", "Scope yang jelas mengurangi perubahan tak sengaja.", "Gunakan const/let daripada variable global yang tidak perlu."], "function demo() {\n  const message = \"lokal\";\n  console.log(message);\n}"],
      ["pure", "Pure function", "Pure function memberi output yang dapat diprediksi dari input dan tidak mengubah data di luar dirinya.", ["Input sama menghasilkan output sama, dengan asumsi tidak bergantung pada sumber eksternal.", "Pure function mudah diuji.", "Perhitungan matematika sering cocok menjadi pure function."], "function diskon(harga, persen) {\n  return harga - (harga * persen / 100);\n}"],
      ["process", "Process", "Process adalah bagian pekerjaan fungsi setelah menerima input: melakukan perhitungan, validasi, transformasi, atau aturan bisnis.", ["Buat proses mudah dibaca.", "Hindari mencampur proses yang berbeda dalam satu fungsi besar.", "Pisahkan perhitungan dari perubahan UI jika pemisahan itu membuat kode lebih mudah diuji."], "function hitungTotal(harga, jumlah) {\n  return harga * jumlah;\n}"],
      ["side", "Side effect", "Side effect terjadi ketika fungsi mengubah sesuatu di luar nilai return-nya.", ["Mengubah DOM adalah side effect.", "Menulis localStorage adalah side effect.", "Request network dan mutasi state bersama juga termasuk side effect."], "function tampilkanNama(name) {\n  title.textContent = name;\n}"],
      ["design", "Membagi tanggung jawab", "Fungsi yang kecil dan fokus membuat perubahan lebih aman karena setiap bagian memiliki tanggung jawab yang jelas.", ["Satu function sebaiknya punya tujuan yang mudah dijelaskan.", "Pisahkan perhitungan dari update UI bila memungkinkan.", "Gunakan nama yang dapat dibaca tanpa komentar panjang."], "const total = hitungTotal(harga, jumlah);\nrenderTotal(total);"],
    ],
    roots: [
      ["source", "Source code", "Source code adalah bentuk program yang dirancang untuk dibaca dan ditulis manusia.", ["Mengandung aturan, data, dan instruksi.", "Ditulis menggunakan sintaks sebuah bahasa.", "Belum tentu dapat dijalankan hardware secara langsung."], "const score = 100;"],
      ["runtime", "Compiler, interpreter, dan runtime", "Ada bahasa dan platform yang mengompilasi program, menafsirkan instruksi, menjalankannya melalui VM, atau menggabungkan beberapa pendekatan.", ["Compiler menerjemahkan program sebelum atau saat proses build.", "Interpreter mengeksekusi representasi program.", "Runtime menyediakan lingkungan dan layanan saat program berjalan."], "Source code → compiler / interpreter / runtime"],
      ["os", "Operating system", "OS menghubungkan aplikasi dengan hardware dan menyediakan layanan sistem.", ["Mengatur proses.", "Mengelola memory dan file.", "Mengatur device, network, permission, dan scheduling."], "Application → OS services → Hardware"],
      ["cpu", "CPU dan memory", "CPU mengeksekusi instruction, sedangkan memory menyimpan data dan instruction yang sedang digunakan.", ["Register sangat dekat dengan CPU.", "Cache menyimpan data yang sering dipakai.", "RAM menyimpan data aktif yang dibutuhkan program."], "CPU ← register / cache ← RAM"],
      ["binary", "Binary", "Komputer pada level hardware bekerja dengan bit. Nilai 0 dan 1 dipakai untuk merepresentasikan keadaan digital.", ["8 bit dapat membentuk satu byte.", "Angka, teks, gambar, dan data lain memiliki representasi digital.", "Binary adalah representasi, bukan bahasa pemrograman tingkat tinggi."], "01001000 01101001"],
      ["logic", "Digital logic", "Gerbang logika seperti AND, OR, NOT, dan XOR membangun operasi logis pada rangkaian digital.", ["AND bernilai benar jika kedua input benar.", "OR bernilai benar jika salah satu input benar.", "NOT membalik nilai logika.", "Kombinasi gerbang membentuk rangkaian yang lebih kompleks."], "AND(1, 1) = 1\nAND(1, 0) = 0"],
    ]
  };


  const languageRows = root.querySelectorAll(".language-table tbody tr");

  const foundationKeyFromCard = card => {
    if (card.classList.contains("learning-card-html")) return "html";
    if (card.classList.contains("learning-card-css")) return "css";
    if (card.classList.contains("learning-card-js")) return "javascript";
    return null;
  };

  const languageKeyFromRow = row => {
    const text = row.querySelector("th")?.textContent.trim() || "";
    const normalized = text.replace(/^(PY|JS|TS|JV|C\+\+|C#|C|PHP|GO|RS|KT|SW|D|RB|SQL)\s*/i, "").trim();
    const found = Object.entries(languageProfiles).find(([, profile]) => profile.name === normalized);
    return found ? found[0] : null;
  };

  const getTopics = lesson => {
    if (topicCatalog[lesson.key]) return topicCatalog[lesson.key];
    if (lesson.topics?.length) return lesson.topics;
    return lesson.concepts.map((concept, index) => [
      `concept-${index}`,
      concept.split(":")[0].replace(/\.$/, ""),
      concept,
      ["Fokus konsep", "Contoh penggunaan", "Hubungan dengan bagian lain"],
      lesson.code
    ]);
  };

  const modal = document.createElement("div");
  modal.className = "learning-detail-modal";
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="learning-detail-dialog" role="dialog" aria-modal="true" aria-labelledby="learningDetailTitle">
      <header class="learning-detail-topbar">
        <div class="learning-detail-heading">
          <div class="learning-detail-icon" id="learningDetailIcon" aria-hidden="true"></div>
          <div>
            <div class="learning-detail-kicker" id="learningDetailKicker"></div>
            <h3 class="learning-detail-title" id="learningDetailTitle"></h3>
            <p class="learning-detail-subtitle" id="learningDetailSubtitle"></p>
          </div>
        </div>
        <button class="learning-detail-close" id="learningDetailClose" type="button" aria-label="Tutup materi">×</button>
      </header>

      <div class="learning-detail-body">
        <div class="learning-detail-topic-bar" id="learningDetailTopicBar" aria-label="Bagian materi"></div>
        <div class="learning-detail-content">
          <div class="learning-detail-hero-copy">
            <span class="learning-detail-label">MATERI</span>
            <h4 id="learningTopicTitle"></h4>
            <p id="learningTopicSummary"></p>
          </div>

          <section class="learning-detail-section learning-explanation-card">
            <div class="learning-section-head">
              <div>
                <span class="learning-detail-label">PENJELASAN</span>
                <h5 id="learningDefinitionHeading">Apa itu?</h5>
              </div>
            </div>
            <div class="learning-simple-definition" id="learningDetailPoints"></div>
          </section>

          <section class="learning-detail-section learning-code-section learning-single-example">
            <div class="learning-section-head">
              <div>
                <span class="learning-detail-label">CONTOH KODE</span>
                <h5 id="learningCodeTitle">Contoh untuk materi ini</h5>
              </div>
              <button type="button" class="learning-copy-button" id="learningConceptCopy">Salin kode</button>
            </div>
            <p class="learning-code-caption" id="learningConceptCaption"></p>
            <pre class="learning-detail-code" id="learningDetailCode"></pre>
            <div class="learning-code-explain" id="learningCodeExplain"></div>
          </section>

          <section class="learning-detail-section learning-overview-section learning-memory-card">
            <span class="learning-detail-label">INGAT</span>
            <p class="learning-detail-note" id="learningDetailNote"></p>
          </section>
        </div>
      </div>
    </div>`;
  document.body.appendChild(modal);

  const iconEl = modal.querySelector("#learningDetailIcon");
  const titleEl = modal.querySelector("#learningDetailTitle");
  const kickerEl = modal.querySelector("#learningDetailKicker");
  const subtitleEl = modal.querySelector("#learningDetailSubtitle");
  const pointsEl = modal.querySelector("#learningDetailPoints");
  const codeEl = modal.querySelector("#learningDetailCode");
  const conceptCopyButton = modal.querySelector("#learningConceptCopy");
  const conceptCaptionEl = modal.querySelector("#learningConceptCaption");
  const noteEl = modal.querySelector("#learningDetailNote");
  const topicTitleEl = modal.querySelector("#learningTopicTitle");
  const definitionHeadingEl = modal.querySelector("#learningDefinitionHeading");
  const topicSummaryEl = modal.querySelector("#learningTopicSummary");
  const codeTitleEl = modal.querySelector("#learningCodeTitle");
  const codeExplainEl = modal.querySelector("#learningCodeExplain");
  const topicBar = modal.querySelector("#learningDetailTopicBar");
  const closeButton = modal.querySelector("#learningDetailClose");

  const renderIcon = lesson => {
    const safe = escapeHtml(lesson.icon);
    iconEl.innerHTML = `<span>${safe}</span>`;
  };

  let activeKey = "html";
  let activeTopicKey = null;

  const renderTopics = lesson => {
    const topics = getTopics(lesson);
    topicBar.innerHTML = topics.map(topic => `
      <button type="button" class="learning-topic-button" data-topic-key="${escapeHtml(topic[0])}">
        <span>${escapeHtml(topic[1])}</span>
      </button>`).join("");
    topicBar.querySelectorAll(".learning-topic-button").forEach(button => {
      button.addEventListener("click", () => renderTopic(lesson, button.dataset.topicKey));
    });
    return topics;
  };

  const safeCopy = async (text, button) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      const original = button.textContent;
      button.textContent = "Tersalin";
      setTimeout(() => { button.textContent = original; }, 1100);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      const original = button.textContent;
      button.textContent = "Tersalin";
      setTimeout(() => { button.textContent = original; }, 1100);
    }
  };

  const simpleTopicExplanations = {
    // Web foundation
    html: {
      struktur: ["Struktur dokumen digunakan untuk menyusun bagian halaman dalam urutan yang jelas dari bagian utama sampai isi di dalamnya.", "Ibaratnya seperti kerangka rumah: sebelum dihias, kita menentukan ruangan dan hubungan antar bagiannya."],
      element: ["Elemen adalah bagian penyusun HTML, sedangkan atribut memberi keterangan tambahan pada elemen tersebut.", "Ibaratnya seperti benda berlabel: elemennya adalah bendanya, atributnya adalah keterangan yang ditempelkan."],
      semantic: ["Semantic HTML digunakan untuk memilih tag berdasarkan maknanya, misalnya nav untuk navigasi dan article untuk isi yang berdiri sendiri.", "Ibaratnya seperti memberi nama ruangan sesuai fungsinya, bukan hanya berdasarkan bentuknya."],
      form: ["Form digunakan untuk menerima data dari pengguna melalui input, label, tombol, dan aturan validasi.", "Ibaratnya seperti formulir pendaftaran: pengguna mengisi kolom lalu data dikirim untuk diproses."],
      accessibility: ["Accessibility digunakan agar halaman dapat dipakai oleh lebih banyak orang, termasuk pengguna keyboard dan pembaca layar.", "Ibaratnya seperti membuat pintu yang tidak hanya bisa dibuka dengan satu cara, tetapi menyediakan akses yang sesuai untuk berbagai orang."],
      browser: ["Browser membaca HTML lalu membentuk DOM, yaitu struktur elemen yang bisa dipakai CSS dan JavaScript.", "Ibaratnya seperti penerjemah: browser mengubah tulisan HTML menjadi struktur yang bisa dipahami dan ditampilkan."],

      selector: ["Selector digunakan untuk memilih elemen HTML yang akan diberi aturan CSS.", "Ibaratnya seperti menunjuk kelompok orang tertentu sebelum memberi mereka instruksi."],
      cascade: ["Cascade dan specificity menentukan aturan CSS mana yang dipakai ketika beberapa aturan mengenai elemen yang sama.", "Ibaratnya seperti menentukan instruksi mana yang paling berhak berlaku ketika ada beberapa instruksi sekaligus."],
      box: ["Box model digunakan untuk memahami ruang sebuah elemen melalui content, padding, border, dan margin.", "Ibaratnya seperti sebuah paket: barangnya adalah content, bantalan adalah padding, pembungkusnya border, dan jarak antar paket adalah margin."],
      layout: ["Flexbox dan Grid digunakan untuk menyusun posisi beberapa elemen agar rapi dan teratur.", "Ibaratnya seperti menata kursi di ruangan: Flexbox cocok untuk satu arah, Grid cocok untuk susunan baris dan kolom."],
      responsive: ["Responsive design digunakan agar tata letak tetap nyaman ketika ukuran layar berubah.", "Ibaratnya seperti meja yang dapat disesuaikan ukurannya agar tetap pas di ruangan kecil maupun besar."],
      motion: ["Transition dan animation digunakan untuk membuat perubahan tampilan bergerak secara halus dan memberi feedback kepada pengguna.", "Ibaratnya seperti pintu yang dibuka perlahan, bukan tiba-tiba berpindah dari tertutup menjadi terbuka."],

      dom: ["DOM digunakan JavaScript untuk menemukan, membaca, dan mengubah elemen HTML setelah halaman dimuat.", "Ibaratnya seperti daftar isi rumah yang memungkinkan kita menemukan kamar tertentu lalu mengubah isinya."],
      api: ["Web API digunakan JavaScript untuk memakai kemampuan yang disediakan browser, seperti storage, timer, network, dan history.", "Ibaratnya seperti meminjam alat dari browser: aplikasinya meminta alat tertentu lalu memakai hasilnya."],
      state: ["State adalah data yang menggambarkan kondisi aplikasi saat ini dan menjadi acuan tampilan.", "Ibaratnya seperti papan skor yang selalu menunjukkan keadaan terbaru permainan."],

      // Programming foundations
      problem: ["Problem adalah masalah yang ingin diselesaikan program, jadi kita harus memahami tujuan sebelum menulis kode.", "Ibaratnya seperti mengetahui kerusakan mobil sebelum memilih alat untuk memperbaikinya."],
      requirement: ["Requirement digunakan untuk mengubah kebutuhan menjadi aturan yang jelas, termasuk input, output, dan batasan.", "Ibaratnya seperti daftar pesanan: sebelum membuat sesuatu, kita harus tahu apa yang diminta dan apa yang tidak boleh dilanggar."],
      algorithm: ["Algorithm adalah urutan langkah logis untuk mengubah input menjadi hasil yang diinginkan.", "Ibaratnya seperti resep memasak: langkahnya diikuti satu per satu sampai makanan selesai."],
      testing: ["Testing digunakan untuk memeriksa apakah program menghasilkan hasil yang benar pada kondisi normal, batas, dan kondisi yang salah.", "Ibaratnya seperti mencoba kunci pada beberapa pintu sebelum memastikan kunci itu benar-benar bekerja."],
      refactoring: ["Refactoring digunakan untuk merapikan struktur kode tanpa mengubah hasil yang seharusnya diterima pengguna.", "Ibaratnya seperti merapikan kamar tanpa mengganti barang-barang yang ada di dalamnya."],
      language: ["Programming language digunakan untuk menuliskan algoritma dalam aturan sintaks yang bisa diproses oleh compiler, interpreter, atau runtime.", "Ibaratnya seperti bahasa komunikasi antara developer dan komputer: aturan bahasanya berbeda, tetapi tujuan programnya bisa sama."],

      // Function concepts
      parameter: ["Parameter digunakan sebagai tempat menerima data yang dibutuhkan sebuah function ketika function didefinisikan.", "Ibaratnya seperti kolom pada formulir: kolomnya sudah disiapkan sebelum nilai diisi."],
      process: ["Process adalah pekerjaan utama yang dilakukan function terhadap data yang diterimanya.", "Ibaratnya seperti langkah memasak setelah bahan dimasukkan ke dapur."],
      return: ["Return digunakan untuk mengirim hasil dari sebuah function kembali kepada kode yang memanggilnya.", "Ibaratnya seperti kasir memberikan struk setelah perhitungan selesai."],
      scope: ["Scope menentukan di bagian mana sebuah variable boleh digunakan oleh program.", "Ibaratnya seperti kartu akses: kartu tertentu hanya bisa membuka ruangan yang menjadi wilayahnya."],
      pure: ["Pure function adalah function yang hasilnya ditentukan oleh input dan tidak mengubah keadaan di luar function.", "Ibaratnya seperti mesin hitung: angka yang sama dimasukkan, hasilnya sama, dan mesin tidak mengubah benda lain."],
      side: ["Side effect adalah perubahan yang dilakukan function di luar nilai yang dikembalikannya, misalnya mengubah DOM atau storage.", "Ibaratnya seperti kasir yang bukan hanya menghitung total, tetapi juga memperbarui stok barang."],
      design: ["Membagi tanggung jawab digunakan untuk memisahkan pekerjaan program agar setiap bagian memiliki tugas yang mudah dijelaskan.", "Ibaratnya seperti kerja kelompok: setiap orang memegang tugas yang jelas, bukan semua pekerjaan dikerjakan oleh satu orang."],

      // Roots
      source: ["Source code adalah kode yang ditulis developer sebelum diproses menjadi bentuk yang dijalankan komputer.", "Ibaratnya seperti resep asli sebelum resep itu diproses menjadi makanan."],
      runtime: ["Compiler, interpreter, atau runtime adalah lapisan yang membantu mengubah atau menjalankan program sehingga instruksi dapat dieksekusi.", "Ibaratnya seperti penerjemah dan pelaksana yang mengubah instruksi manusia menjadi pekerjaan yang bisa dijalankan."],
      os: ["Operating system menyediakan layanan seperti proses, memory, file, network, dan perangkat agar aplikasi dapat bekerja.", "Ibaratnya seperti pengelola sebuah gedung yang mengatur ruangan, listrik, akses, dan fasilitas untuk setiap penghuni."],
      cpu: ["CPU mengeksekusi instruksi, sedangkan memory menyimpan data dan instruksi yang sedang diperlukan program.", "Ibaratnya seperti pekerja dan meja kerja: CPU mengerjakan tugas, memory menyediakan bahan yang sedang dipakai."],
      binary: ["Binary menggunakan bit 0 dan 1 untuk merepresentasikan informasi pada tingkat digital.", "Ibaratnya seperti sakelar yang hanya memiliki dua keadaan, mati atau menyala."],
      logic: ["Digital logic menggunakan operasi seperti AND, OR, dan NOT untuk membentuk keputusan logis pada rangkaian digital.", "Ibaratnya seperti aturan sederhana: dua syarat harus benar, salah satu harus benar, atau nilai harus dibalik."],

      // Common language concepts
      syntax: ["Sintaks digunakan untuk menulis instruksi dengan aturan yang dimengerti oleh bahasa tersebut.", "Ibaratnya seperti tata bahasa: kata yang sama bisa bermakna berbeda kalau susunan penulisannya salah."],
      data: ["Data dan variable digunakan untuk menyimpan nilai yang akan dipakai atau diubah oleh program.", "Ibaratnya seperti kotak yang memiliki label supaya kita tahu nilai apa yang disimpan di dalamnya."],
      types: ["Tipe data digunakan untuk menjelaskan bentuk nilai yang sedang dipakai, misalnya angka, teks, boolean, atau object.", "Ibaratnya seperti label pada kotak: kotak makanan tidak diperlakukan sama dengan kotak alat."],
      objects: ["Object digunakan untuk menggabungkan beberapa data yang saling berhubungan dalam bentuk property dan nilai.", "Ibaratnya seperti kartu identitas yang memiliki beberapa kolom, misalnya nama, kelas, dan nilai."],
      object: ["Object digunakan untuk menyimpan data yang memiliki nama property dan nilai yang saling berhubungan.", "Ibaratnya seperti satu lemari dengan laci bernama: setiap laci menyimpan informasi yang berbeda."],
      control: ["Condition dan loop digunakan untuk mengatur keputusan serta pekerjaan yang harus diulang oleh program.", "Ibaratnya seperti petunjuk jalan: jika menemui kondisi tertentu, pilih jalur tertentu; jika perlu, ulangi langkah."],
      flow: ["Program flow digunakan untuk menentukan urutan langkah, percabangan, dan pengulangan yang terjadi saat program berjalan.", "Ibaratnya seperti jalur perjalanan yang menentukan kita harus lewat mana dan kapan harus mengulang."],
      function: ["Function digunakan untuk mengumpulkan pekerjaan tertentu agar bisa dipanggil kembali dengan input yang diperlukan.", "Ibaratnya seperti tombol pada mesin: tekan tombolnya, pekerjaan yang sudah disiapkan dijalankan."],
      functions: ["Function digunakan untuk membagi program menjadi pekerjaan-pekerjaan kecil yang lebih mudah dipakai ulang.", "Ibaratnya seperti membagi pekerjaan rumah menjadi tugas menyapu, mencuci, dan merapikan."],
      oop: ["Object-oriented programming digunakan untuk mengatur data dan perilaku dalam object, class, serta hubungan antar object.", "Ibaratnya seperti membuat cetakan benda: class menjadi cetakan, object menjadi hasil benda yang dibuat dari cetakan itu."],
      class: ["Class digunakan sebagai cetakan untuk membuat object yang memiliki data dan perilaku tertentu.", "Ibaratnya seperti cetakan kartu siswa: satu cetakan bisa menghasilkan banyak kartu dengan data yang berbeda."],
      errors: ["Error handling digunakan untuk menghadapi kondisi ketika operasi program gagal atau menerima keadaan yang tidak sesuai harapan.", "Ibaratnya seperti rencana cadangan ketika jalan utama ditutup."],
      packages: ["Package digunakan untuk mengelompokkan dan membagikan kode agar fitur yang sudah dibuat dapat dipakai kembali.", "Ibaratnya seperti kotak alat yang berisi perlengkapan siap pakai."],
      modules: ["Module digunakan untuk membagi kode menjadi file atau unit yang lebih kecil sehingga lebih mudah dirawat dan digunakan kembali.", "Ibaratnya seperti membagi buku besar menjadi beberapa bab agar mudah dicari dan dikelola."],
      execution: ["Execution menjelaskan bagaimana program diproses lalu dijalankan oleh environment bahasa yang digunakan.", "Ibaratnya seperti resep yang dibaca langkah demi langkah sampai makanan benar-benar dibuat."],
      async: ["Asynchronous programming digunakan ketika pekerjaan tidak harus selesai sebelum bagian program lain melanjutkan tugasnya.", "Ibaratnya seperti mengambil nomor antrean: kita bisa melakukan hal lain sambil menunggu giliran."],
      runtime: ["Runtime menyediakan lingkungan dan layanan yang dibutuhkan program saat program sedang berjalan.", "Ibaratnya seperti tempat kerja lengkap yang menyediakan alat yang diperlukan selama pekerjaan berlangsung."],
      tooling: ["Tooling adalah kumpulan alat untuk menulis, memeriksa, membangun, menguji, dan merawat project.", "Ibaratnya seperti kotak perkakas developer: editor, compiler, formatter, debugger, dan test runner memiliki tugas masing-masing."],
      memory: ["Memory menjelaskan bagaimana data disimpan selama program berjalan dan bagaimana ruang tersebut dikelola.", "Ibaratnya seperti meja kerja: data yang sedang dipakai diletakkan di tempat yang bisa dijangkau saat bekerja."],
      pointer: ["Pointer digunakan untuk menyimpan alamat memory sehingga program dapat mengakses data melalui alamat tersebut.", "Ibaratnya seperti menulis alamat rumah seseorang, bukan membawa rumahnya ke tempat lain."],
      array: ["Array atau collection digunakan untuk menyimpan beberapa nilai dalam satu kumpulan yang dapat diakses menurut aturan struktur tersebut.", "Ibaratnya seperti deretan loker: setiap loker menyimpan satu nilai dan memiliki posisi tertentu."],
      compile: ["Compile digunakan untuk memproses source code menjadi bentuk yang dapat dipahami tahap berikutnya, misalnya object code atau executable.", "Ibaratnya seperti menerjemahkan buku sebelum diberikan kepada orang yang hanya memahami bahasa hasil terjemahan."],
      embedded: ["Embedded programming digunakan untuk menjalankan program pada perangkat yang bekerja dekat dengan hardware dan sumber daya terbatas.", "Ibaratnya seperti memberi instruksi langsung kepada alat elektronik kecil yang memiliki tugas khusus."],
      safety: ["Safety digunakan untuk mengurangi bug dan perilaku berbahaya, terutama ketika program bekerja dengan memory atau input yang tidak dipercaya.", "Ibaratnya seperti memasang pagar dan pemeriksaan sebelum sesuatu yang berisiko digunakan."],
      stl: ["STL menyediakan collection dan algoritma siap pakai di C++ agar developer tidak perlu membuat semuanya dari awal.", "Ibaratnya seperti memiliki rak perkakas yang sudah berisi alat ukur dan alat kerja siap digunakan."],
      template: ["Template digunakan untuk membuat kode generik yang dapat bekerja pada beberapa tipe data tanpa menulis ulang logika yang sama.", "Ibaratnya seperti cetakan yang bisa dipakai untuk membuat beberapa ukuran benda selama bentuk dasarnya sama."],
      concurrency: ["Concurrency digunakan untuk menangani beberapa pekerjaan yang dapat berlangsung saling bersamaan atau saling tumpang tindih.", "Ibaratnya seperti beberapa orang bekerja dalam satu proyek, tetapi mereka harus mengatur pembagian pekerjaan agar tidak saling bertabrakan."],
      unity: ["Unity pada C# digunakan untuk membuat perilaku object, input, physics, UI, dan logic di dalam game.", "Ibaratnya seperti memberi aturan kepada karakter di dalam dunia game tentang apa yang harus dilakukan setiap saat."],
      backend: ["Backend digunakan untuk menerima request, menjalankan aturan bisnis, mengakses data, lalu mengirim response.", "Ibaratnya seperti dapur restoran: pelanggan meminta sesuatu, dapur memprosesnya, lalu hasilnya dikirim kembali."],
      composer: ["Composer digunakan untuk mengelola dependency PHP dan membantu project menemukan package yang dibutuhkan.", "Ibaratnya seperti daftar belanja otomatis yang memastikan semua bahan project tersedia pada versi yang sesuai."],
      http: ["HTTP digunakan sebagai aturan komunikasi antara client dan server untuk mengirim request dan menerima response.", "Ibaratnya seperti percakapan resmi: satu pihak mengirim permintaan, pihak lain memberikan jawaban beserta statusnya."],
      session: ["Session digunakan untuk menjaga informasi pengguna selama beberapa request, misalnya status login.", "Ibaratnya seperti kartu tanda masuk yang tetap dikenali petugas ketika seseorang berpindah ruangan."],
      database: ["Database digunakan untuk menyimpan dan mengambil data secara terstruktur agar dapat dipakai kembali oleh aplikasi.", "Ibaratnya seperti lemari arsip yang menyimpan data dengan susunan yang bisa dicari kembali."],
      rails: ["Ruby on Rails digunakan sebagai framework untuk membangun aplikasi web Ruby dengan struktur dan pola yang sudah disediakan.", "Ibaratnya seperti rumah yang sudah memiliki denah dan fondasi sehingga developer fokus mengisi kebutuhan aplikasinya."],
      gems: ["Gem dan Bundler digunakan untuk memasang serta mengelola library Ruby yang dibutuhkan sebuah project.", "Ibaratnya seperti paket-paket alat yang dicatat dalam daftar agar semua anggota tim memakai versi yang sama."],
      select: ["SELECT digunakan untuk memilih data atau kolom tertentu dari tabel database.", "Ibaratnya seperti memilih beberapa berkas dari lemari arsip tanpa mengambil seluruh isinya."],
      join: ["JOIN digunakan untuk menggabungkan data dari beberapa tabel berdasarkan hubungan yang dimiliki data tersebut.", "Ibaratnya seperti menyatukan daftar siswa dengan tabel nilai menggunakan nomor siswa yang sama."],
      aggregate: ["Aggregate digunakan untuk merangkum banyak baris menjadi nilai seperti jumlah, rata-rata, minimum, atau maksimum.", "Ibaratnya seperti menghitung rekap nilai satu kelas dari semua nilai siswa."],
      write: ["Operasi write digunakan untuk menambah, mengubah, atau menghapus data di database.", "Ibaratnya seperti memperbarui isi buku catatan: menulis halaman baru, memperbaiki tulisan, atau menghapus catatan."],
      schema: ["Schema digunakan untuk menentukan bentuk tabel, kolom, tipe data, key, dan hubungan antar tabel.", "Ibaratnya seperti denah lemari arsip yang menentukan laci apa saja yang tersedia dan hubungan antar berkas."],
      index: ["Index digunakan untuk membantu database menemukan data lebih cepat pada pola pencarian tertentu.", "Ibaratnya seperti indeks di belakang buku yang membantu menemukan halaman tanpa membaca semuanya."],
      transaction: ["Transaction digunakan untuk mengelompokkan beberapa perubahan database agar dapat disimpan bersama atau dibatalkan bersama.", "Ibaratnya seperti menulis beberapa perubahan di kertas rancangan lalu memilih menyimpan semuanya atau membatalkan semuanya."],
      security: ["Security digunakan untuk mencegah input atau akses yang tidak aman merusak aplikasi atau data.", "Ibaratnya seperti pintu dengan kunci dan pemeriksaan sebelum orang boleh masuk."],
      union: ["Union dan narrowing digunakan untuk menangani nilai yang boleh memiliki beberapa kemungkinan tipe lalu memastikan tipe yang sedang dipakai aman.", "Ibaratnya seperti satu kotak yang boleh berisi buku atau pensil, tetapi sebelum dipakai kita memeriksa isinya terlebih dahulu."],
      optionals: ["Optional digunakan untuk menyatakan bahwa sebuah nilai bisa ada atau bisa tidak ada.", "Ibaratnya seperti kotak yang mungkin kosong: sebelum mengambil isinya, kita memastikan ada barang di dalamnya."],
      null: ["Null-safety digunakan untuk mencegah program memakai nilai yang sebenarnya tidak ada atau bernilai null tanpa pemeriksaan.", "Ibaratnya seperti memeriksa apakah kursi tersedia sebelum menyuruh seseorang duduk."],
      jvm: ["JVM adalah lingkungan Java yang memuat bytecode dan menyediakan layanan seperti memory management serta garbage collection.", "Ibaratnya seperti mesin virtual yang menyediakan tempat standar agar program Java dapat berjalan."],
      android: ["Kotlin pada Android digunakan untuk membuat logic aplikasi, mengelola lifecycle, state, dan interaksi pada perangkat Android.", "Ibaratnya seperti aturan kerja sebuah aplikasi ponsel dari saat dibuka sampai berpindah layar."],
      coroutine: ["Coroutine digunakan Kotlin untuk menjalankan pekerjaan asynchronous dengan cara yang lebih terstruktur dan mudah dibaca.", "Ibaratnya seperti memberi tugas yang bisa berhenti sementara tanpa membuat pekerja utama ikut berhenti total."],
      swift: ["Swift menggunakan type, optional, struct, class, protocol, dan concurrency untuk membangun aplikasi Apple dengan aman dan ekspresif.", "Ibaratnya seperti toolkit yang dirancang khusus untuk membuat aplikasi pada ekosistem Apple."],
      struct: ["Struct digunakan untuk membuat tipe data yang biasanya diperlakukan sebagai value, sehingga menyalin struct berarti menyalin nilainya.", "Ibaratnya seperti fotokopi formulir: membuat salinan menghasilkan lembar sendiri."],
      protocol: ["Protocol digunakan untuk menentukan kemampuan atau aturan yang harus dipenuhi sebuah tipe.", "Ibaratnya seperti kontrak kerja: siapa pun yang menandatangani harus memenuhi isi kontrak."],
      ui: ["UI digunakan untuk menggambarkan tampilan yang dilihat pengguna dan cara tampilan itu mengikuti state aplikasi.", "Ibaratnya seperti layar informasi yang selalu diperbarui ketika keadaan sistem berubah."],
      object: ["Object digunakan untuk menyimpan data yang saling berhubungan dan diakses melalui property atau method.", "Ibaratnya seperti satu benda dengan beberapa bagian yang masing-masing memiliki informasi atau perilaku."],
      block: ["Block digunakan Ruby untuk mengirim potongan pekerjaan ke method seperti each, map, atau select.", "Ibaratnya seperti memberikan satu instruksi kerja yang bisa dipanggil oleh mesin pada setiap item."],
      method: ["Method adalah function yang berada pada object atau class dan biasanya bekerja dengan data milik object tersebut.", "Ibaratnya seperti kemampuan sebuah benda: mobil punya kemampuan bergerak, siswa punya kemampuan belajar."],
      collection: ["Collection digunakan untuk menyimpan banyak nilai dan menyediakan operasi untuk mencari, mengubah, atau mengelompokkan data.", "Ibaratnya seperti satu rak berisi banyak buku yang dapat disortir atau dipilih sesuai kebutuhan."],
      flutter: ["Flutter digunakan untuk membangun antarmuka lintas platform dengan widget yang dirender oleh framework Flutter.", "Ibaratnya seperti menyusun layar dari balok-balok UI yang sudah memiliki perilaku tertentu."],
      state: ["State management digunakan untuk menjaga data keadaan aplikasi agar UI dapat menampilkan kondisi yang benar.", "Ibaratnya seperti papan informasi pusat yang menjadi sumber kondisi terbaru bagi beberapa bagian tampilan."],
      rails: ["Rails digunakan untuk menyediakan struktur aplikasi web Ruby melalui convention, routing, controller, model, dan view.", "Ibaratnya seperti kerangka proyek yang sudah menentukan letak ruang utama agar pekerjaan lebih terarah."],
      gems: ["Gem digunakan untuk membagikan library Ruby, sedangkan Bundler memastikan dependency project terpasang sesuai daftar dan versinya.", "Ibaratnya seperti paket alat yang dipesan sesuai daftar agar seluruh tim menerima perlengkapan yang sama."],
      // C/C++/C# specifics that need a clear definition
      pointers: ["Pointer pada C atau C++ digunakan untuk menyimpan alamat memory agar program dapat mengakses data secara tidak langsung.", "Ibaratnya seperti alamat sebuah rumah: kita menyimpan alamatnya supaya tahu lokasi data yang ingin didatangi."],
      asyncawait: ["async/await digunakan untuk menulis alur pekerjaan asynchronous dengan cara yang lebih mudah dibaca.", "Ibaratnya seperti menitipkan pekerjaan lalu menunggu hasilnya ketika memang diperlukan."],
    },
    language: {}
  };

  const foundationSimpleOverrides = {
    programming: {
      problem: ["Problem digunakan untuk menentukan masalah yang benar-benar ingin diselesaikan sebelum kita memikirkan kode.", "Ibaratnya seperti mencari tahu bagian mana yang rusak sebelum memilih cara memperbaikinya."],
      requirement: ["Requirement digunakan untuk menjelaskan apa yang harus diterima program, apa yang harus diproses, dan hasil apa yang harus diberikan.", "Ibaratnya seperti daftar pesanan: kita menulis apa yang diminta sebelum mulai membuatnya."],
      algorithm: ["Algorithm digunakan untuk menyusun langkah penyelesaian dari awal sampai hasil agar program tidak dibuat dengan menebak-nebak.", "Ibaratnya seperti resep: bahan dan langkahnya sudah disusun sebelum memasak."],
      data: ["Data dan state digunakan untuk menyimpan informasi yang dibutuhkan program dan keadaan yang sedang terjadi.", "Ibaratnya seperti papan catatan yang selalu diperbarui ketika keadaan berubah."],
      language: ["Programming language digunakan untuk menerjemahkan langkah logis menjadi sintaks yang dapat diproses komputer.", "Ibaratnya seperti memilih bahasa komunikasi yang punya aturan sendiri tetapi dapat menyampaikan tujuan yang sama."],
      testing: ["Testing digunakan untuk memastikan program menghasilkan hasil yang benar ketika diberi input dan kondisi yang berbeda.", "Ibaratnya seperti mencoba produk berkali-kali sebelum diberikan kepada orang lain."],
      refactoring: ["Refactoring digunakan untuk merapikan struktur kode tanpa mengubah hasil yang seharusnya diberikan program.", "Ibaratnya seperti merapikan isi lemari: barangnya tetap sama, tetapi susunannya menjadi lebih mudah dicari."],
    },
    functions: {
      parameter: ["Parameter digunakan sebagai tempat untuk menerima data ketika function didefinisikan.", "Ibaratnya seperti kolom kosong pada formulir yang nanti akan diisi nilai."],
      process: ["Process adalah langkah utama yang dilakukan function setelah menerima input.", "Ibaratnya seperti dapur yang mengolah bahan menjadi makanan."],
      return: ["Return digunakan untuk mengirim hasil function kembali kepada bagian program yang memanggilnya.", "Ibaratnya seperti kasir mengembalikan hasil perhitungan setelah transaksi selesai."],
      scope: ["Scope menentukan di mana sebuah variable dapat digunakan oleh program.", "Ibaratnya seperti ruangan dengan akses tertentu: tidak semua orang boleh masuk ke semua ruangan."],
      pure: ["Pure function menghasilkan nilai berdasarkan input tanpa mengubah keadaan di luar function.", "Ibaratnya seperti mesin hitung yang tidak mengubah barang lain ketika dipakai."],
      side: ["Side effect adalah perubahan yang dilakukan function di luar nilai return, misalnya mengubah tampilan atau penyimpanan.", "Ibaratnya seperti kasir yang bukan hanya menghitung total tetapi juga mengubah stok."],
      design: ["Membagi tanggung jawab membuat setiap function atau bagian program memiliki pekerjaan yang jelas dan tidak saling tumpang tindih.", "Ibaratnya seperti kerja tim dengan tugas yang dibagi jelas."],
    },
    roots: {
      source: ["Source code adalah tulisan kode yang dibuat developer dan dibaca manusia sebelum diproses oleh sistem.", "Ibaratnya seperti resep yang ditulis koki sebelum makanan dibuat."],
      runtime: ["Compiler, interpreter, dan runtime membantu memproses atau menjalankan source code sehingga instruksinya dapat dieksekusi.", "Ibaratnya seperti penerjemah yang membuat instruksi bisa dipahami oleh pelaksana."],
      os: ["Operating system mengatur sumber daya komputer dan menyediakan layanan yang dibutuhkan aplikasi.", "Ibaratnya seperti pengelola gedung yang mengatur ruangan, listrik, akses, dan fasilitas."],
      cpu: ["CPU mengeksekusi instruction, sedangkan memory menyimpan data dan instruction yang sedang dibutuhkan.", "Ibaratnya seperti pekerja dan meja kerja: CPU mengerjakan, memory menyediakan bahan yang sedang dipakai."],
      binary: ["Binary menggunakan 0 dan 1 sebagai representasi dasar data digital.", "Ibaratnya seperti sakelar yang hanya memiliki dua keadaan, mati atau menyala."],
      logic: ["Digital logic menggunakan gerbang seperti AND, OR, dan NOT untuk membentuk keputusan pada rangkaian digital.", "Ibaratnya seperti aturan sederhana yang menentukan hasil berdasarkan beberapa kondisi."],
    }
  };

  Object.assign(simpleTopicExplanations, {
    syntax: ["Sintaks digunakan untuk menulis kode dengan aturan yang dimengerti oleh bahasa pemrograman yang dipakai.", "Ibaratnya seperti tata bahasa: kata dan tanda harus disusun pada tempat yang benar."],
    game: ["Game programming menggunakan bahasa dan engine untuk mengatur input, update, physics, dan tampilan yang berjalan berulang kali.", "Ibaratnya seperti sutradara yang terus mengatur apa yang harus terjadi pada setiap frame."],
    ownership: ["Ownership di Rust menentukan siapa yang bertanggung jawab atas sebuah nilai dan kapan nilai tersebut boleh dibuang.", "Ibaratnya seperti satu kunci rumah yang memiliki satu pemegang utama."],
    borrow: ["Borrowing di Rust memungkinkan kode memakai sebuah nilai tanpa mengambil ownership-nya, selama aturan borrow tetap dipatuhi.", "Ibaratnya seperti meminjam buku: kamu boleh membaca, tetapi kepemilikannya tetap pada pemilik asli."],
    enum: ["Enum digunakan untuk membuat satu tipe yang memiliki beberapa pilihan bentuk atau keadaan yang sudah ditentukan.", "Ibaratnya seperti memilih satu status dari daftar: aktif, selesai, atau dibatalkan."],
    traits: ["Trait di Rust digunakan untuk menentukan perilaku yang harus disediakan oleh sebuah tipe.", "Ibaratnya seperti kontrak: siapa pun yang memakai kontrak itu harus menyediakan kemampuan yang disepakati."],
    cargo: ["Cargo digunakan Rust untuk membuat project, mengelola dependency, menjalankan build, dan menjalankan test.", "Ibaratnya seperti pengelola proyek yang mengurus bahan, proses pembangunan, dan pemeriksaan hasil."],
    performance: ["Performa dan low-level control di Rust digunakan ketika developer perlu mengontrol penggunaan memory dan biaya eksekusi dengan tetap memanfaatkan pemeriksaan compile-time.", "Ibaratnya seperti mengatur mesin dengan detail sambil tetap memakai panel pengaman."],
    collections: ["Collection digunakan untuk menyimpan banyak nilai dengan cara yang sesuai kebutuhan, misalnya urutan, pencarian key, atau nilai unik.", "Ibaratnya seperti memilih jenis rak yang berbeda berdasarkan cara barang akan dicari dan disusun."],
    ownership: ["Ownership digunakan untuk menentukan aturan kepemilikan dan lifetime data.", "Ibaratnya seperti satu kartu kepemilikan yang menentukan siapa yang bertanggung jawab atas sebuah benda."],
    borrow: ["Borrowing digunakan untuk meminjam akses ke data tanpa memindahkan kepemilikan data tersebut.", "Ibaratnya seperti meminjam buku tanpa membawa pulang status kepemilikannya."],
    traits: ["Trait digunakan untuk menentukan kemampuan atau perilaku yang dapat dimiliki beberapa tipe.", "Ibaratnya seperti sertifikat kemampuan yang harus dipenuhi oleh siapa pun yang menggunakannya."],
    cargo: ["Cargo digunakan untuk mengelola project dan dependency Rust serta menjalankan build dan test.", "Ibaratnya seperti pengurus proyek yang memastikan semua bahan dan proses pembangunan siap."],
    performance: ["Low-level control digunakan untuk mengatur biaya memory dan eksekusi ketika performa menjadi perhatian utama.", "Ibaratnya seperti menyetel mesin sampai cara kerjanya efisien tanpa kehilangan kendali."],
  });

  const languageSimpleOverrides = {
    python: {
      syntax: ["if digunakan untuk membuat keputusan logis: program menjalankan blok di dalamnya ketika syarat bernilai benar. Di Python, indentation menunjukkan blok yang termasuk di dalam if.", "Ibaratnya seperti kata jika: jika nilai memenuhi syarat, lakukan perintah yang ada di dalam blok."],
      data: ["Variable Python adalah nama yang menunjuk ke object, sedangkan tipe object menentukan data yang sedang kita gunakan.", "Ibaratnya seperti label pada kotak; labelnya bisa dipindahkan untuk menunjuk ke barang yang berbeda."],
      control: ["if, elif, else, for, while, dan comprehension digunakan Python untuk memilih atau mengulang pekerjaan.", "Ibaratnya seperti aturan: jika kondisi ini terjadi, lakukan A; kalau tidak, pilih jalur lain; untuk data yang banyak, ulangi."],
      function: ["def digunakan untuk membuat function Python yang dapat menerima parameter dan mengembalikan hasil dengan return.", "Ibaratnya seperti resep kecil yang diberi bahan, diproses, lalu menghasilkan sesuatu."],
      oop: ["class digunakan Python sebagai cetakan object yang memiliki data dan method, sedangkan __init__ menyiapkan state awal object.", "Ibaratnya seperti formulir kosong yang digunakan untuk membuat banyak object dengan struktur yang sama."],
      errors: ["try dan except digunakan Python untuk menangani error tertentu agar program dapat memberikan respons yang terkontrol.", "Ibaratnya seperti menyiapkan jalur cadangan ketika langkah utama gagal."],
      packages: ["venv, pip, dan package membantu Python memisahkan dependency dan memakai library dari project tanpa mencampurnya dengan project lain.", "Ibaratnya seperti kotak alat terpisah untuk setiap proyek agar perlengkapannya tidak saling bercampur."],
      execution: ["Interpreter/runtime Python membaca dan menjalankan program melalui environment Python yang tersedia.", "Ibaratnya seperti penerjemah yang membaca instruksi Python lalu menjalankan pekerjaannya di dalam runtime."],
    },
    javascript: {
      syntax: ["const dan let digunakan untuk membuat binding data di JavaScript, sedangkan tipe nilai seperti string, number, boolean, object, dan function menentukan bentuk data yang dipakai.", "Ibaratnya seperti memberi nama pada kotak; const berarti nama tersebut tidak dipindahkan ke nilai lain, sedangkan let boleh diubah."],
      objects: ["Object dan array digunakan JavaScript untuk menyimpan data yang memiliki property atau urutan nilai yang bisa diproses dengan method.", "Ibaratnya seperti satu kartu data untuk object dan satu daftar berurutan untuk array."],
      control: ["if, for...of, dan method array digunakan JavaScript untuk memilih keputusan atau mengulang pekerjaan pada data.", "Ibaratnya seperti petugas yang memeriksa setiap barang lalu memutuskan apa yang harus dilakukan."],
      function: ["Function JavaScript digunakan untuk membungkus pekerjaan agar dapat dipanggil kembali dengan parameter dan return value.", "Ibaratnya seperti tombol pada alat: ketika ditekan dengan input yang tepat, pekerjaan yang sudah disiapkan dijalankan."],
      dom: ["querySelector dan addEventListener digunakan JavaScript untuk menemukan elemen HTML dan merespons event dari pengguna.", "Ibaratnya seperti menunjuk tombol tertentu lalu memasang aturan apa yang terjadi ketika tombol itu ditekan."],
      async: ["Promise, async, dan await digunakan untuk mengelola pekerjaan yang hasilnya datang kemudian, seperti request network.", "Ibaratnya seperti memesan makanan: pesanan dibuat sekarang, tetapi hasilnya diterima beberapa saat kemudian."],
      runtime: ["Browser runtime dan Web API menyediakan document, fetch, localStorage, History, timer, dan fitur lain yang dapat dipakai JavaScript.", "Ibaratnya seperti lingkungan kerja yang sudah menyediakan alat-alat khusus untuk aplikasi web."],
      errors: ["Console, breakpoint, dan stack trace digunakan JavaScript untuk mencari penyebab error dan mengikuti jalur kode yang bermasalah.", "Ibaratnya seperti memeriksa rekaman perjalanan untuk menemukan titik tempat masalah terjadi."],
    },
    typescript: {
      types: ["Type annotation dan inference digunakan TypeScript untuk memberi informasi tipe sehingga kesalahan tertentu dapat ditemukan sebelum program dijalankan.", "Ibaratnya seperti menempelkan label isi pada kotak sebelum barang dipakai agar kesalahan pengisian mudah terlihat."],
      object: ["Interface dan type alias digunakan untuk menjelaskan bentuk object atau tipe data yang boleh digunakan dalam program TypeScript.", "Ibaratnya seperti cetak biru yang menjelaskan kolom apa saja yang harus dimiliki sebuah data."],
      union: ["Union dan narrowing digunakan ketika satu nilai boleh memiliki beberapa tipe, lalu program memeriksa tipe yang sedang benar sebelum memakainya.", "Ibaratnya seperti satu kotak yang boleh berisi buku atau pensil, tetapi kita cek isinya sebelum mengambil tindakan."],
      function: ["Typed function API menggunakan tipe pada parameter dan return agar kontrak function lebih jelas dan error bisa ditemukan lebih awal.", "Ibaratnya seperti formulir yang sudah menentukan jenis jawaban untuk setiap kolom."],
      class: ["Class, access modifier, dan abstraction digunakan untuk membuat object dengan aturan akses yang lebih jelas di TypeScript.", "Ibaratnya seperti gedung dengan pintu publik dan ruang khusus yang tidak boleh dimasuki sembarang orang."],
      modules: ["Module dan compiler TypeScript membantu membagi project menjadi file yang teratur lalu memeriksa hubungan tipe antar file.", "Ibaratnya seperti beberapa bab buku yang saling memiliki referensi dan diperiksa agar tidak salah sambung."],
      runtime: ["TypeScript menghapus informasi tipe saat menjadi JavaScript, sehingga data dari API, form, atau storage tetap perlu divalidasi saat runtime.", "Ibaratnya seperti label pada paket yang membantu petugas sebelum pengiriman, tetapi isi paket tetap harus diperiksa ketika diterima."],
      tooling: ["Compiler dan tooling TypeScript membantu editor memberi autocomplete, memeriksa tipe, dan menemukan kesalahan sebelum aplikasi dijalankan.", "Ibaratnya seperti pemeriksa ejaan yang juga memahami struktur kalimat sebelum naskah diterbitkan."],
    },
    java: {
      syntax: ["Class dan method menjadi bentuk dasar struktur Java, sedangkan main biasanya menjadi titik masuk program yang dijalankan.", "Ibaratnya seperti gedung yang memiliki ruang-ruang kerja, lalu main menjadi pintu masuknya."],
      types: ["Java membedakan primitive type seperti int dan boolean dari reference type yang menunjuk object.", "Ibaratnya seperti menyimpan angka langsung di kotak dibanding menyimpan alamat menuju sebuah benda."],
      flow: ["if, switch, dan loop digunakan Java untuk mengatur pilihan serta pengulangan langkah program.", "Ibaratnya seperti aturan perjalanan: pilih jalan berdasarkan kondisi lalu ulangi perjalanan untuk setiap data."],
      oop: ["Encapsulation, class, dan interface digunakan Java untuk mengatur data serta perilaku object dan contract antar class.", "Ibaratnya seperti organisasi dengan anggota yang memiliki tugas dan aturan akses yang jelas."],
      collections: ["List, Set, dan Map digunakan Java untuk menyimpan kumpulan data dengan kebutuhan akses yang berbeda.", "Ibaratnya seperti daftar berurutan, kotak tanpa duplikat, dan kamus key-value."],
      errors: ["Exception handling digunakan Java untuk menghadapi kondisi gagal melalui try, catch, finally, dan aturan exception pada API.", "Ibaratnya seperti jalur darurat ketika pekerjaan utama menemui masalah."],
      jvm: ["JVM menjalankan bytecode Java dan menyediakan layanan seperti class loading, JIT, memory management, dan garbage collection.", "Ibaratnya seperti mesin virtual standar yang menjadi tempat program Java bekerja."],
      backend: ["Pada backend Java, controller menerima request dan service menjalankan aturan bisnis sebelum response dikirim kembali.", "Ibaratnya seperti restoran: front counter menerima pesanan, dapur menjalankan aturan, lalu hasil diberikan ke pelanggan."],
    },
  };

  const simpleTermByKey = {
    struktur: "struktur",
    structure: "struktur",
    syntax: "syntax",
    element: "element",
    semantic: "semantic HTML",
    form: "form",
    accessibility: "accessibility",
    browser: "DOM",
    selector: "selector",
    cascade: "cascade",
    box: "box model",
    layout: "Flexbox / Grid",
    responsive: "responsive",
    motion: "transition / animation",
    data: "variable",
    types: "tipe data",
    objects: "object / array",
    object: "object",
    control: "condition / loop",
    collections: "collection",
    flow: "alur program",
    function: "function",
    async: "async / await",
    functions: "function",
    class: "class",
    enum: "enum",
    oop: "OOP",
    errors: "error handling",
    packages: "package",
    modules: "module",
    execution: "execution",
    dom: "DOM",
    api: "Web API",
    state: "state",
    problem: "problem",
    requirement: "requirement",
    algorithm: "algorithm",
    testing: "testing",
    refactoring: "refactoring",
    language: "programming language",
    parameter: "parameter",
    process: "process",
    return: "return",
    scope: "scope",
    pure: "pure function",
    side: "side effect",
    design: "tanggung jawab",
    source: "source code",
    runtime: "runtime",
    os: "operating system",
    cpu: "CPU + memory",
    binary: "binary",
    logic: "digital logic",
    pointer: "pointer",
    memory: "memory",
    array: "array / collection",
    compile: "compiler / build",
    embedded: "embedded",
    safety: "memory safety",
    game: "game loop",
    ownership: "ownership",
    borrow: "borrow",
    traits: "trait",
    cargo: "Cargo",
    performance: "low-level control",
    stl: "STL",
    template: "template",
    concurrency: "concurrency",
    unity: "Unity + C#",
    backend: "backend",
    composer: "Composer",
    tooling: "tooling",
    http: "HTTP",
    session: "session",
    database: "database",
    rails: "Rails",
    gems: "Gem / Bundler",
    select: "SELECT",
    join: "JOIN",
    aggregate: "GROUP BY / aggregate",
    write: "INSERT / UPDATE / DELETE",
    schema: "schema",
    index: "index",
    transaction: "transaction",
    security: "parameterized query",
    union: "union + narrowing",
    optionals: "optional",
    null: "null-safety",
    jvm: "JVM",
    android: "Android",
    coroutine: "coroutine",
    struct: "struct",
    protocol: "protocol",
    ui: "UI state",
    block: "block",
    method: "method",
    collection: "collection",
    flutter: "Flutter",
    state: "state"
  };

  function getSimpleExplanation(lesson, topic) {
    const [key, title] = topic;
    const term = simpleTermByKey[key] || title;
    const byFoundation = foundationSimpleOverrides[lesson.key]?.[key];
    if (byFoundation) return { term, definition: byFoundation[0], analogy: byFoundation[1] };
    const byLanguage = languageSimpleOverrides[lesson.key]?.[key];
    if (byLanguage) return { term: lesson.key === "python" && key === "syntax" ? "if" : term, definition: byLanguage[0], analogy: byLanguage[1] };
    const generic = simpleTopicExplanations[lesson.key]?.[key] || simpleTopicExplanations[key] || simpleTopicExplanations.language?.[key];
    if (generic) {
      const definition = lesson.kicker === "BAHASA PEMROGRAMAN"
        ? `Dalam ${lesson.title}, ${generic[0].charAt(0).toLowerCase()}${generic[0].slice(1)}`
        : generic[0];
      return { term, definition, analogy: generic[1] };
    }
    const titleLower = String(title).toLowerCase();
    const languageName = lesson.title;
    if (titleLower.includes("function") || titleLower.includes("method") || key === "function") {
      return { term, definition: `Dalam ${languageName}, materi ini membahas cara membuat pekerjaan tertentu yang dapat dipanggil kembali dengan data yang dibutuhkan.`, analogy: "Ibaratnya seperti tombol yang menjalankan satu pekerjaan yang sudah disiapkan." };
    }
    if (titleLower.includes("class") || titleLower.includes("object")) {
      return { term, definition: `Dalam ${languageName}, materi ini membahas cara menyusun data dan perilaku ke dalam bentuk yang dapat digunakan kembali.`, analogy: "Ibaratnya seperti cetakan yang dapat dipakai untuk membuat beberapa benda dengan bentuk dasar yang sama." };
    }
    return { term, definition: `${term} digunakan untuk ${String(topic[2] || "konsep ini").replace(/\.$/, "").replace(/^./, c => c.toLowerCase())}.`, analogy: "Ibaratnya seperti alat khusus yang dipakai untuk satu pekerjaan tertentu agar langkahnya lebih mudah dipahami." };
  }

  const nonEmptyCodeLines = code => String(code || "")
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(Boolean);

  const shortValue = text => String(text || "")
    .replace(/^[`'"]+|[`'"]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();

  const describeFocusedCode = (lesson, topic) => {
    const [, title, summary, rawPoints, code] = topic;
    const source = String(code || lesson.code || "").trim();
    const lines = nonEmptyCodeLines(source);
    const lower = source.toLowerCase();
    const out = [];
    const language = lesson.title;

    if (/^<[^>]+>/.test(source) || /<\/?(main|div|article|section|a|img|label|input|button|h1|p)\b/i.test(source)) {
      const tags = [...source.matchAll(/<([a-z0-9-]+)/gi)].map(m => m[1].toLowerCase());
      const uniqueTags = [...new Set(tags)].slice(0, 4);
      out.push(`Contoh ini memakai elemen ${uniqueTags.map(tag => `<${tag}>`).join(", ")} untuk membentuk bagian halaman yang sedang dibahas.`);
      const attr = source.match(/\b(href|src|alt|id|name|type|class)=/i);
      if (attr) out.push(`Atribut ${attr[1]} memberi informasi tambahan pada elemen sehingga browser tahu tujuan atau sifat elemen tersebut.`);
      out.push(`Jalankan file HTML ini di browser dan perhatikan bagian yang dibuat oleh elemen pada kode.`);
    } else if (/\bgrid-template-columns|display:\s*(grid|flex)|@media|transition:|box-sizing:|transform:/.test(source)) {
      const props = [...source.matchAll(/([a-z-]+)\s*:/gi)].map(m => m[1]).filter(p => !/^https?$/i.test(p));
      const uniqueProps = [...new Set(props)].slice(0, 4);
      out.push(`Contoh ini mengatur ${uniqueProps.join(", ")} agar tampilan mengikuti konsep ${title.toLowerCase()}.`);
      if (/@media/i.test(source)) out.push("Blok @media hanya menerapkan aturan ketika kondisi ukuran layar yang ditentukan terpenuhi.");
      else if (/grid-template-columns/i.test(source)) out.push("grid-template-columns menentukan bagaimana kolom disusun pada elemen yang memakai display: grid.");
      else if (/transition:/i.test(source)) out.push("transition membuat perubahan nilai CSS terjadi secara bertahap, bukan langsung berubah.");
      out.push("Ubah satu nilai CSS pada contoh lalu lihat perubahan visualnya di browser.");
    } else if (/\b(select|insert|update|delete|create table)\b/i.test(source)) {
      const command = source.match(/^(select|insert|update|delete|create table)\b/i)?.[1]?.toUpperCase() || "SQL";
      out.push(`Query ini memakai ${command} untuk melakukan operasi database yang menjadi fokus materi ${title.toLowerCase()}.`);
      const clauses = [...source.matchAll(/\b(FROM|WHERE|ORDER BY|VALUES|SET|JOIN|GROUP BY|HAVING)\b/gi)].map(m => m[1].toUpperCase());
      if (clauses.length) out.push(`Bagian query yang terlihat adalah ${[...new Set(clauses)].join(", ")}; masing-masing memberi aturan pada data yang diproses.`);
      out.push("Jalankan query pada database latihan dan bandingkan hasilnya dengan data yang ada.");
    } else if (/^source code|^application\s*→|^cpu\s*←|^and\(|^010[01]/i.test(source)) {
      if (/^010[01]/.test(source)) {
        out.push("Angka 0 dan 1 pada contoh ini menunjukkan bit yang dipakai untuk merepresentasikan data secara digital.");
        out.push("Kelompok bit dibaca sebagai pola, bukan sebagai syntax bahasa pemrograman.");
      } else if (/^and\(/i.test(source)) {
        out.push("Contoh ini menunjukkan operasi AND: hasilnya 1 hanya ketika kedua input bernilai 1.");
        out.push("Ketika salah satu input bernilai 0, hasil AND menjadi 0.");
      } else {
        out.push(`Urutan pada contoh menunjukkan hubungan ${title.toLowerCase()} dari satu lapisan ke lapisan berikutnya.`);
        out.push("Bacalah arah panah dari atas ke bawah untuk melihat perubahan bentuk program atau data.");
      }
      out.push("Tujuan contoh adalah memahami hubungan antarbagian, bukan menjalankan teks ini sebagai program biasa.");
    } else if (/^(composer|go |dotnet |cmake |\.\/gradlew|php -s)/m.test(source)) {
      const cmdLines = lines.slice(0, 3).map(shortValue);
      out.push(`Contoh ini berisi perintah tool untuk pekerjaan ${title.toLowerCase()}.`);
      out.push(`Perintah yang dipakai: ${cmdLines.join(" ; ")}.`);
      out.push("Jalankan dari terminal pada folder project yang sesuai dan perhatikan hasil command-nya.");
    } else if (/\b(if|elif|else if|else)\b/.test(lower) && !/\bfor\b/.test(lower)) {
      const condition = source.match(/\bif\s*\(([^)]+)\)|\bif\s+(.+):/)?.[1] || source.match(/\bif\s+(.+):/)?.[1] || "kondisi";
      out.push(`Program memeriksa kondisi ${shortValue(condition)}. Jika kondisi benar, blok di dalam if dijalankan.`);
      if (/else\s*\{?|else:/i.test(source)) out.push("Bagian else menjadi jalur lain ketika kondisi utama tidak terpenuhi.");
      else out.push("Karena contoh hanya memiliki satu jalur, tidak ada aksi lain saat kondisi false.");
      out.push("Coba ubah nilai input agar kamu melihat kapan kondisi berubah dari benar menjadi salah.");
    } else if (/\b(for|foreach|forEach|while)\b/.test(lower)) {
      const loopWord = lower.match(/\b(foreach|foreach|foreach|for|while|foreach)\b/)?.[1] || "loop";
      out.push(`Contoh ini menggunakan ${loopWord} untuk mengulang pekerjaan pada data atau kondisi yang ditentukan.`);
      out.push("Bagian di dalam blok pengulangan dijalankan berkali-kali sesuai aturan loop.");
      out.push("Perhatikan kondisi berhenti agar loop tidak berjalan tanpa akhir.");
    } else if (/\b(function|fn |func |fun |def |public .*\(|private .*\(|static .*\(|async .*\(|=>)\b/.test(source)) {
      const fnMatch = source.match(/(?:function|def|func|fn|fun)\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)/);
      const fnName = fnMatch?.[1] || title.toLowerCase();
      const params = fnMatch?.[2]?.trim();
      out.push(`Contoh ini membuat function ${fnName}${params ? ` dengan parameter ${params}` : " tanpa parameter"}.`);
      if (/\breturn\b/.test(lower)) out.push("Nilai setelah return menjadi hasil yang dikirim kembali kepada kode yang memanggil function.");
      else out.push("Isi function menjadi tempat pekerjaan yang ingin dipakai kembali.");
      out.push("Panggil function dengan data yang sesuai lalu lihat hasil yang dikembalikan atau perubahan yang terjadi.");
    } else if (/\b(class|struct|record|interface|enum)\b/.test(lower)) {
      const typeMatch = source.match(/\b(class|struct|record|interface|enum)\s+([A-Za-z_][\w]*)/i);
      const kind = typeMatch?.[1] || "type";
      const name = typeMatch?.[2] || "data";
      out.push(`Contoh ini membuat ${kind} ${name} sebagai bentuk data atau perilaku yang sedang dibahas.`);
      if (/\b(public|private|protected)\b/.test(lower)) out.push("Kata public/private/protected pada contoh mengatur siapa yang boleh mengakses bagian tersebut.");
      if (/\b(get|set)\b/.test(lower)) out.push("get dan set pada contoh mengatur cara property dibaca atau diubah.");
      out.push("Buat satu object dari type tersebut lalu gunakan property atau method sesuai contoh.");
    } else if (/\b(import|include|using |require\(|package )/i.test(source)) {
      const imported = lines.find(line => /^(import|#include|using |require\(|package )/i.test(line)) || lines[0] || "";
      out.push(`Baris ${shortValue(imported)} menyiapkan package, library, atau namespace yang dibutuhkan contoh.`);
      out.push("Setelah dependensi tersedia, bagian berikutnya dapat memakai nama atau fitur yang disediakan oleh library tersebut.");
      out.push("Pastikan package atau compiler yang diperlukan sudah tersedia sebelum menjalankan contoh.");
    } else if (/\b(const|let|var|int|float|double|string|String|bool|boolean|final|val|auto|:=)\b/.test(source) && /=/.test(source)) {
      const assignment = lines.find(line => /=/.test(line) && !/==|>=|<=|=>/.test(line)) || lines[0] || "";
      out.push(`Contoh ini menyimpan nilai menggunakan deklarasi seperti: ${shortValue(assignment)}.`);
      out.push("Nama di sebelah kiri menjadi tempat program menyimpan atau merujuk nilai tersebut.");
      out.push("Ubah nilai yang disimpan lalu jalankan kembali untuk melihat bagaimana output ikut berubah.");
    } else if (/\b(console\.log|print\(|printf\(|println!|println\(|System\.out\.println|echo |puts |fmt\.)/.test(source)) {
      out.push("Baris output pada contoh mengirim nilai ke console atau terminal agar hasil program dapat dilihat.");
      out.push("Nilai yang ditampilkan berasal dari data atau proses yang ada di baris sebelumnya.");
      out.push("Jalankan contoh dan cocokkan output dengan nilai yang diberikan pada kode.");
    } else if (/\busing\s+var\b/i.test(source)) {
      out.push(`Contoh ini menunjukkan cara ${language} membuka resource memakai using var pada ${title.toLowerCase()}.`);
      out.push("Ketika blok selesai, resource yang mendukung IDisposable akan di-dispose otomatis.");
      out.push("Coba ganti nama file atau operasi pembuka resource, lalu perhatikan bahwa pola pengelolaannya tetap sama.");
    } else if (/\b(try|catch|except|rescue)\b/i.test(source)) {
      out.push(`Contoh ini menunjukkan penanganan kesalahan pada ${title.toLowerCase()}.`);
      out.push("Bagian try menjalankan pekerjaan yang berpotensi gagal, sedangkan catch/except/rescue menangani keadaan ketika error terjadi.");
      out.push("Ubah input agar kondisi error benar-benar terjadi dan lihat bagaimana alurnya berpindah ke bagian penanganan.");
    } else if (/\b(async|await)\b/i.test(source)) {
      out.push(`Contoh ini menggunakan async/await untuk menunggu hasil pekerjaan yang selesai belakangan.`);
      out.push("await membuat alur fungsi menunggu hasil operasi asynchronous sebelum melanjutkan ke baris berikutnya.");
      out.push("Jalankan contoh pada environment ${language} yang mendukung asynchronous API yang dipakai.");
    } else if (/\b(fetch|axios|HttpClient|requests\.|URLSession|http\.Get|net\/http)\b/i.test(source)) {
      out.push(`Contoh ini melakukan komunikasi data lewat HTTP untuk topik ${title.toLowerCase()}.`);
      out.push("Program menyiapkan request atau client, lalu menerima data dari endpoint yang dipanggil.");
      out.push("Saat praktik, gunakan endpoint latihan yang kamu miliki dan periksa response sebelum mengolah datanya.");
    } else if (/\b(channel|chan |goroutine|atomic|mutex|thread|Task)\b/i.test(source)) {
      out.push(`Contoh ini menunjukkan mekanisme ${title.toLowerCase()} yang disediakan oleh ${language}.`);
      out.push("Perhatikan bagian yang membuat pekerjaan atau data dapat diproses secara bersamaan dan bagaimana hasilnya dikelola.");
      out.push("Uji dengan satu data terlebih dahulu sebelum menambah pekerjaan agar perubahan perilaku mudah diamati.");
    } else {
      const first = shortValue(lines[0] || source);
      const last = shortValue(lines[lines.length - 1] || source);
      out.push(`Contoh ini fokus pada ${title.toLowerCase()} dan dimulai dengan ${first}.`);
      out.push(`Bagian akhirnya adalah ${last}; baca perubahan dari baris awal sampai baris akhir untuk melihat hubungan langsung dengan materi.`);
      out.push(`Kode dibuat singkat agar kamu dapat mengubah satu bagian, menjalankannya lagi, lalu melihat hasil perubahannya pada ${language}.`);
    }

    return out.slice(0, 3);
  };

  const buildAlignedSummary = (lesson, topic) => {
    const [, title] = topic;
    const details = describeFocusedCode(lesson, topic);
    return `${details[0]} ${details[1] || "Perhatikan setiap bagian kode secara berurutan."}`;
  };

  const buildTopicAbout = (lesson, topic) => {
    const [, title] = topic;
    return `Fokus materi: ${title}. Penjelasan di bagian ini hanya membahas apa yang benar-benar dilakukan oleh contoh kode di bawah.`;
  };

  const buildTopicNote = (lesson, topic) => {
    const [, title] = topic;
    return `Setelah mencoba contoh ${title.toLowerCase()}, ubah satu nilai kecil dan jalankan lagi. Perubahan hasil membantu melihat hubungan antara kode dan konsep.`;
  };

  const buildCodeCaption = (lesson, topic) => {
    const [, title] = topic;
    return `Satu contoh yang fokus pada ${title.toLowerCase()}. Tidak ada contoh kedua agar hubungan materi dan kode tetap mudah diikuti.`;
  };


  const humanizeIdentifier = (name) => {
    const raw = String(name || '').replace(/^[$@]/, '').replace(/[_-]+/g, ' ').trim();
    if (!raw) return 'nilai tersebut';
    const known = {
      score: 'skor', total: 'total', harga: 'harga', jumlah: 'jumlah', name: 'nama', age: 'umur',
      value: 'nilai', result: 'hasil', resultat: 'hasil', student: 'data siswa', students: 'data siswa',
      names: 'nama-nama', scores: 'daftar skor', path: 'lokasi/path', reader: 'pembaca', data: 'data',
      user: 'pengguna', username: 'nama pengguna', email: 'email', count: 'jumlah hitungan',
      x: 'nilai x', y: 'nilai y', a: 'nilai a', b: 'nilai b', i: 'indeks/perulangan', index: 'indeks'
    };
    if (known[raw.toLowerCase()]) return known[raw.toLowerCase()];
    return raw.replace(/\b\w/g, c => c.toUpperCase()).replace(/\b/g, '').toLowerCase();
  };

  const literalDescription = (value) => {
    const v = String(value || '').trim();
    if (!v) return 'nilai yang diberikan';
    if (/^['"`]/.test(v)) return `teks ${v}`;
    if (/^(true|false)$/i.test(v)) return `boolean ${v}`;
    if (/^-?\d+(?:\.\d+)?$/.test(v)) return `angka ${v}`;
    if (/^\[.*\]$/.test(v)) return 'sebuah array/list';
    if (/^\{.*\}$/.test(v)) return 'sebuah object/dictionary';
    return `nilai dari ${v}`;
  };

  const explainOutputLine = (line) => {
    const clean = line.trim();
    let m = clean.match(/^print\((.*)\)$/);
    if (m) return `\`print()\` digunakan untuk menampilkan ${literalDescription(m[1])} ke terminal. Jadi program memperlihatkan nilai yang ada di dalam tanda kurung.`;
    m = clean.match(/^System\.out\.println\((.*)\);?$/);
    if (m) return `\`System.out.println()\` digunakan Java untuk menampilkan ${literalDescription(m[1])} ke console, lalu pindah ke baris berikutnya.`;
    m = clean.match(/^console\.log\((.*)\);?$/);
    if (m) return `\`console.log()\` digunakan JavaScript untuk menampilkan ${literalDescription(m[1])} ke console browser/Node.js.`;
    m = clean.match(/^printf\((.*)\);?$/);
    if (m) return `\`printf()\` digunakan C/C++ untuk menampilkan teks atau nilai ke terminal. Isi dalam kurung menentukan data yang dicetak.`;
    m = clean.match(/^println!?\((.*)\)$/);
    if (m) return `Fungsi output pada baris ini menampilkan ${literalDescription(m[1])} ke console/terminal.`;
    m = clean.match(/^echo\s+(.+);?$/i);
    if (m) return `\`echo\` pada PHP digunakan untuk mengirim ${literalDescription(m[1].replace(/;$/,''))} sebagai output.`;
    m = clean.match(/^puts\s+(.+)$/);
    if (m) return `\`puts\` pada Ruby menampilkan ${literalDescription(m[1])} ke terminal dan biasanya menambahkan baris baru.`;
    return null;
  };

  const explainAssignment = (lesson, clean) => {
    let m = clean.match(/^(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*(.+);?$/);
    if (!m) m = clean.match(/^(?:final|val|var)\s+([A-Za-z_][\w]*)\s*=\s*(.+)$/);
    if (!m) m = clean.match(/^(?:int|float|double|char|String|string|bool|boolean|long|short|byte|auto)\s+([A-Za-z_][\w]*)\s*=\s*(.+);?$/i);
    if (!m) m = clean.match(/^(?:let\s+(?:mut\s+)?)?([A-Za-z_][\w]*)\s*:=\s*(.+)$/);
    if (!m) m = clean.match(/^(?!if\b|for\b|while\b|return\b|function\b|def\b|class\b|func\b|fn\b|fun\b)(\$?[A-Za-z_][\w$]*)\s*=\s*(.+)$/);
    if (!m) return null;
    const name = m[1];
    const rhs = m[2].replace(/;$/, '').trim();
    const label = humanizeIdentifier(name);
    const call = rhs.match(/^([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\((.*)\)$/);
    if (call) {
      const args = call[2].trim();
      const fnName = call[1];
      const argText = args ? args.split(',').map((arg, i) => `argumen ${i + 1} (${literalDescription(arg.trim())})`).join(', ') : 'tanpa argumen';
      return `\`${name}\` digunakan untuk menyimpan hasil yang dikembalikan oleh pemanggilan \`${fnName}()\`. Function dipanggil dengan ${argText}, lalu hasilnya disimpan pada ${label}.`;
    }
    return `\`${name}\` digunakan untuk menyimpan ${label}. Nilai yang diberikan adalah ${literalDescription(rhs)}; bagian kanan tanda \`=\` menjadi nilai yang disimpan.`;
  };

  const explainFunctionDefinition = (clean, lesson) => {
    let m = clean.match(/^(?:async\s+)?function\s+([A-Za-z_][\w$]*)\s*\(([^)]*)\)/);
    if (!m) m = clean.match(/^def\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)/);
    if (!m) m = clean.match(/^func\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)/);
    if (!m) m = clean.match(/^fun\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)/);
    if (!m) m = clean.match(/^fn\s+([A-Za-z_][\w]*)\s*\(([^)]*)\)/);
    if (!m) m = clean.match(/^(?:public\s+|private\s+|protected\s+|static\s+|async\s+)*(?:[A-Za-z_][\w<>,.?\[\]]*\s+)?([A-Za-z_][\w]*)\s*\(([^)]*)\)\s*(?:\{|=>|$)/);
    if (!m) return null;
    const fn = m[1];
    const params = m[2].trim();
    const p = params ? params.split(',').map(s => s.trim()).filter(Boolean).join(', ') : 'tanpa parameter';
    return `\`${fn}\` adalah nama function/method yang dibuat. Parameter yang terlihat adalah ${p}; parameter menjadi tempat menerima data saat function dipanggil.`;
  };

  const explainReturn = (clean) => {
    const m = clean.match(/^return\s+(.+?);?$/);
    if (!m) return null;
    return `\`return\` digunakan untuk mengirim kembali ${literalDescription(m[1].replace(/;$/, ''))} dari function kepada bagian program yang memanggilnya.`;
  };

  const explainCondition = (clean, language) => {
    let m = clean.match(/^if\s*\((.+)\)\s*\{?$/);
    if (!m) m = clean.match(/^if\s+(.+):?$/);
    if (!m) m = clean.match(/^if\s*\((.+)\)\s*then$/i);
    if (!m) return null;
    const cond = m[1].replace(/\{$/, '').trim();
    const score = cond.match(/\b(score|nilai)\s*([<>!=]+)\s*(\d+(?:\.\d+)?)/i);
    if (score) {
      const opWord = { '>': 'lebih besar dari', '>=': 'minimal atau sama dengan', '<': 'lebih kecil dari', '<=': 'maksimal atau sama dengan', '==': 'sama dengan', '===': 'sama persis dengan', '!=': 'tidak sama dengan' }[score[2]] || `memenuhi operator ${score[2]}`;
      return `\`if\` berarti “jika”. Program memeriksa ${humanizeIdentifier(score[1])}; kondisi \`${cond}\` berarti ${humanizeIdentifier(score[1])} harus ${opWord} ${score[3]}. Jika benar, blok setelahnya dijalankan.`;
    }
    return `\`if\` berarti “jika”. Program memeriksa kondisi \`${cond}\`; hanya jika kondisi tersebut benar, blok di dalamnya dijalankan.`;
  };

  const explainLoop = (clean, language) => {
    let m = clean.match(/^(?:for|foreach)\s*\((.+)\)\s*\{?/i);
    if (!m) m = clean.match(/^(?:for|foreach)\s+(.+?):?$/i);
    if (m) return `Kata \`for/foreach\` digunakan untuk mengulang pekerjaan berdasarkan ${m[1].trim()}. Setiap putaran menjalankan blok yang berada di dalam loop.`;
    m = clean.match(/^while\s*\((.+)\)\s*\{?$/i) || clean.match(/^while\s+(.+):?$/i);
    if (m) return `\`while\` digunakan untuk mengulang blok selama kondisi \`${m[1].trim()}\` masih benar. Ketika kondisi menjadi salah, pengulangan berhenti.`;
    return null;
  };

  const explainClass = (clean, lesson) => {
    const m = clean.match(/\b(class|struct|interface|enum|record)\s+([A-Za-z_][\w]*)/i);
    if (!m) return null;
    const kind = m[1].toLowerCase();
    const name = m[2];
    const map = { class: 'class', struct: 'struct', interface: 'interface', enum: 'enum', record: 'record' };
    return `Kata \`${map[kind] || kind}\` membuat bentuk bernama \`${name}\`. Bentuk ini menjadi tempat mendefinisikan data, aturan, atau perilaku yang akan digunakan oleh bagian program lain.`;
  };

  const explainWebLine = (clean, lesson) => {
    const tags = [...clean.matchAll(/<\/?([a-z][\w-]*)\b/gi)].map(m => m[1].toLowerCase());
    if (tags.length) {
      const unique = [...new Set(tags)];
      const detail = unique.map(t => `<${t}>`).join(', ');
      const attrs = [...clean.matchAll(/\b(alt|href|src|class|id|type|name|for)=['"]?([^'"\s>]+)['"]?/gi)];
      const attrText = attrs.length ? ` Atribut ${attrs.map(a => `\`${a[1]}\``).join(', ')} memberi informasi tambahan pada elemen.` : '';
      return `Elemen ${detail} dipakai untuk membentuk bagian HTML pada baris ini.${attrText}`;
    }
    return null;
  };

  const explainCssLine = (clean) => {
    const m = clean.match(/^([a-z-]+)\s*:\s*(.+);?$/i);
    if (!m) return null;
    const prop = m[1];
    const val = m[2].replace(/;$/, '').trim();
    const meanings = {
      display: 'menentukan model layout elemen', gap: 'mengatur jarak antar item', padding: 'mengatur jarak di dalam batas elemen',
      margin: 'mengatur jarak di luar batas elemen', color: 'menentukan warna teks', background: 'menentukan latar belakang',
      'background-color': 'menentukan warna latar belakang', width: 'mengatur lebar', height: 'mengatur tinggi',
      'grid-template-columns': 'menentukan susunan kolom pada CSS Grid', 'justify-content': 'mengatur penyebaran item pada sumbu utama',
      'align-items': 'mengatur posisi item pada sumbu silang', 'border-radius': 'membuat sudut elemen melengkung',
      transition: 'membuat perubahan style berlangsung bertahap', transform: 'mengubah posisi, ukuran, atau bentuk elemen'
    };
    return `Property \`${prop}\` digunakan untuk ${meanings[prop] || 'mengatur bagian visual elemen'}. Nilai \`${val}\` adalah aturan yang diterapkan browser.`;
  };

  const explainSqlLine = (clean) => {
    const upper = clean.toUpperCase();
    if (/^SELECT\b/.test(upper)) return `\`SELECT\` digunakan untuk memilih kolom/data yang ingin diambil dari database. Bagian setelah SELECT menentukan data yang akan ditampilkan.`;
    if (/^FROM\b/.test(upper)) return `\`FROM\` menentukan table sumber data yang akan dibaca oleh query.`;
    if (/^WHERE\b/.test(upper)) return `\`WHERE\` membatasi baris berdasarkan kondisi, sehingga tidak semua data ikut diproses.`;
    if (/^JOIN\b/.test(upper)) return `\`JOIN\` menggabungkan data dari table lain berdasarkan kondisi hubungan yang ditentukan.`;
    if (/^GROUP BY\b/.test(upper)) return `\`GROUP BY\` mengelompokkan baris berdasarkan kolom tertentu agar aggregate seperti COUNT atau SUM dapat dihitung per kelompok.`;
    if (/^ORDER BY\b/.test(upper)) return `\`ORDER BY\` mengatur urutan hasil query berdasarkan kolom atau expression yang ditulis setelahnya.`;
    if (/^INSERT\b/.test(upper)) return `\`INSERT\` digunakan untuk menambahkan baris baru ke dalam table.`;
    if (/^UPDATE\b/.test(upper)) return `\`UPDATE\` digunakan untuk mengubah data yang sudah ada; bagian WHERE biasanya menentukan baris yang boleh diubah.`;
    if (/^DELETE\b/.test(upper)) return `\`DELETE\` digunakan untuk menghapus baris dari table, biasanya dengan WHERE agar targetnya jelas.`;
    return null;
  };

  const explainSpecial = (lesson, topic, clean) => {
    const key = topic[0];
    const language = lesson.title;
    if (language === 'Python') {
      if (/^#/.test(clean)) return '`#` menandai komentar pada Python; baris ini dibaca manusia dan tidak dijalankan sebagai instruksi program.';
      if (/^import\s+/.test(clean)) return '`import` memasukkan module agar fungsi atau data dari module tersebut dapat digunakan di file ini.';
      if (/^from\s+.+\s+import\s+/.test(clean)) return '`from ... import ...` mengambil nama tertentu dari module sehingga dapat dipakai langsung.';
    }
    if (language === 'JavaScript' || language === 'TypeScript') {
      if (/addEventListener\s*\(/.test(clean)) return '`addEventListener()` memasang fungsi yang akan dijalankan ketika event tertentu, misalnya click, terjadi pada elemen.';
      if (/querySelector\s*\(/.test(clean)) return '`querySelector()` mencari satu elemen DOM berdasarkan selector CSS lalu mengembalikan elemen yang ditemukan.';
      if (/document\./.test(clean) && /textContent/.test(clean)) return '`textContent` mengubah atau membaca teks yang terlihat dari elemen DOM tersebut.';
      if (/^(import|export)\b/.test(clean)) return 'Baris ini mengatur module: `import` mengambil nilai dari file lain, sedangkan `export` membuat nilai tersedia untuk file lain.';
    }
    if (language === 'PHP') {
      if (/^<\?php/.test(clean)) return '`<?php` menandai awal blok kode PHP pada file yang sedang diproses server.';
      if (/^\$[A-Za-z_]/.test(clean) && /=/.test(clean)) return explainAssignment(lesson, clean);
    }
    if (language === 'Go') {
      if (/^package\s+/.test(clean)) return '`package` menentukan package tempat source file ini berada.';
      if (/^import\s+/.test(clean)) return '`import` memasukkan package yang dibutuhkan oleh kode pada file ini.';
      if (/^go\s+\w+\(/.test(clean)) return 'Kata `go` menjalankan function secara concurrent menggunakan goroutine sehingga pekerjaan dapat berjalan terpisah dari alur pemanggil.';
      if (/^defer\b/.test(clean)) return '`defer` menjadwalkan pemanggilan function sampai function saat ini selesai.';
    }
    if (language === 'Rust') {
      if (/^use\s+/.test(clean)) return '`use` membawa nama atau module tertentu ke scope agar dapat dipakai lebih singkat.';
      if (/^let\b/.test(clean)) return '`let` membuat binding baru. Jika ada `mut`, nilainya boleh diubah setelah dibuat.';
      if (/^match\b/.test(clean)) return '`match` memilih satu pola yang cocok dari beberapa kemungkinan dan memaksa setiap pola yang diperlukan ditangani.';
      if (/^impl\b/.test(clean)) return '`impl` berisi method atau trait implementation untuk type yang disebutkan.';
    }
    if (language === 'Kotlin') {
      if (/^data\s+class\b/.test(clean)) return '`data class` membuat class yang terutama dipakai untuk membawa data dan otomatis menyediakan beberapa fungsi seperti `toString()` dan `copy()`.';
      if (/^suspend\s+/.test(clean)) return '`suspend` menandai function yang dapat berhenti sementara dalam coroutine tanpa memblokir thread dengan cara yang sama seperti blocking call biasa.';
    }
    if (language === 'Swift') {
      if (/^guard\b/.test(clean)) return '`guard` memastikan sebuah syarat benar; jika tidak, program harus keluar dari scope saat itu.';
      if (/^if let\b/.test(clean)) return '`if let` membuka optional hanya ketika nilainya memang tersedia.';
      if (/^protocol\b/.test(clean)) return '`protocol` mendefinisikan kemampuan/kontrak yang harus dipenuhi oleh type yang mengadopsinya.';
    }
    if (language === 'Dart') {
      if (/^Future</.test(clean)) return '`Future` mewakili hasil yang akan tersedia setelah pekerjaan asynchronous selesai.';
      if (/^Stream</.test(clean)) return '`Stream` mewakili aliran banyak nilai yang bisa datang secara bertahap dari waktu ke waktu.';
      if (/^Widget\b|extends\s+(StatelessWidget|StatefulWidget)/.test(clean)) return 'Baris ini membentuk widget Flutter, yaitu bagian penyusun interface yang dapat memiliki tampilan dan perilaku tertentu.';
    }
    if (language === 'Ruby') {
      if (/^require\s+/.test(clean)) return '`require` memuat file atau library Ruby agar kode di dalamnya tersedia untuk dipakai.';
      if (/\.each\s+do/.test(clean)) return '`each` mengulang setiap item pada collection dan mengirim item itu ke block setelah `do`.';
      if (/^def\s+/.test(clean)) return 'Kata `def` mendefinisikan method Ruby yang dapat dipanggil lagi dengan nama yang dibuat.';
    }
    if (language === 'Java') {
      if (/^import\s+/.test(clean)) return '`import` membuat class/package tertentu dapat dipakai tanpa menuliskan nama lengkapnya setiap kali.';
      if (/try\s*\(/.test(clean)) return '`try-with-resources` membuka resource lalu menutupnya otomatis ketika blok selesai.';
      if (/new\s+/.test(clean)) return '`new` membuat object baru dari class yang dituliskan setelahnya.';
    }
    if (language === 'C#') {
      if (/using\s+/.test(clean)) return '`using` dapat memasukkan namespace atau memastikan resource tertentu di-dispose sesuai pola yang digunakan.';
      if (/async\s+/.test(clean)) return '`async` menandai method yang dapat bekerja dengan operasi asynchronous dan biasanya dipasangkan dengan `await`.';
      if (/await\s+/.test(clean)) return '`await` menunggu hasil operasi asynchronous tanpa harus menulis callback manual.';
    }
    if (language === 'C') {
      if (/\*\s*[A-Za-z_]/.test(clean) && /=/.test(clean)) return 'Tanda `*` pada deklarasi ini menunjukkan pointer. Pointer menyimpan alamat memory dari data yang dirujuk.';
      if (/malloc\s*\(/.test(clean)) return '`malloc()` meminta memory dinamis dari heap dan mengembalikan alamat area memory tersebut.';
      if (/free\s*\(/.test(clean)) return '`free()` mengembalikan memory heap yang sebelumnya dialokasikan agar tidak terjadi memory leak.';
      if (/^#include\s+/.test(clean)) return '`#include` meminta preprocessor memasukkan deklarasi dari header yang disebut sebelum proses compile.';
    }
    if (language === 'C++') {
      if (/std::vector/.test(clean)) return '`std::vector` adalah container array dinamis yang menyimpan elemen secara berurutan dan dapat bertambah ukurannya.';
      if (/std::unique_ptr/.test(clean) || /make_unique/.test(clean)) return '`std::unique_ptr` menyatakan ownership tunggal terhadap object; `make_unique` membuat object dengan pengelolaan lifetime otomatis.';
      if (/template\s*</.test(clean)) return '`template` membuat code generik yang dapat bekerja untuk beberapa tipe dan diperiksa oleh compiler.';
    }
    return null;
  };

  const explainLine = (lesson, topic, line, index) => {
    const clean = line.trim();
    if (!clean) return null;
    const special = explainSpecial(lesson, topic, clean);
    if (special) return special;
    const output = explainOutputLine(clean);
    if (output) return output;
    const web = explainWebLine(clean, lesson);
    if (web) return web;
    const sql = explainSqlLine(clean);
    if (sql) return sql;
    const cond = explainCondition(clean, lesson.title);
    if (cond) return cond;
    const loop = explainLoop(clean, lesson.title);
    if (loop) return loop;
    const fn = explainFunctionDefinition(clean, lesson);
    if (fn) return fn;
    const ret = explainReturn(clean);
    if (ret) return ret;
    const cls = explainClass(clean, lesson);
    if (cls) return cls;
    const cssLine = explainCssLine(clean);
    if (cssLine) return cssLine;
    const assign = explainAssignment(lesson, clean);
    if (assign) return assign;
    if (/^\s*(\/\/|#|--|\/\*|\*\*?|<!--)/.test(clean)) return 'Baris ini adalah komentar atau catatan untuk manusia. Program tidak memakai isinya sebagai langkah utama eksekusi.';
    if (/^(gcc|g\+\+|javac|java |python |python3 |node |npm |npx |go |cargo |rustc |dotnet |swift |flutter |ruby |bundle |composer |php )/i.test(clean)) {
      return `Perintah terminal ini digunakan untuk menjalankan atau menyiapkan project ${lesson.title}. Jalankan dari folder project yang sesuai agar tool menemukan file yang diperlukan.`;
    }
    if (/^(public|private|protected|static|final|abstract|virtual|override)\b/.test(clean)) {
      return `Kata kunci pada awal baris ini mengatur sifat atau akses dari deklarasi ${lesson.title}. Setelah kata kunci tersebut, bagian berikutnya menentukan item yang sedang dibuat.`;
    }
    // Fallback: tie the literal line and active topic together without inventing semantics.
    const title = topic[1] || 'materi';
    return `Baris ini adalah bagian dari contoh untuk materi “${title}”. Bacalah dari kiri ke kanan: nama, operator, atau kata kunci yang tertulis di baris ini menentukan data atau tindakan yang sedang dibahas.`;
  };


  const contextDescription = (lesson, topic) => {
    const title = topic[1] || "materi ini";
    return `${title.toLowerCase()} pada ${lesson.title}`;
  };

  const languageTokenRoles = {
    python: {
      if: "kata kunci untuk membuat keputusan; program menjalankan bloknya jika kondisi benar",
      elif: "kata kunci untuk memeriksa kondisi lain setelah kondisi sebelumnya tidak terpenuhi",
      else: "kata kunci untuk jalur yang dijalankan ketika kondisi sebelumnya tidak terpenuhi",
      for: "kata kunci untuk mengulang blok pada setiap item atau rentang nilai",
      while: "kata kunci untuk mengulang blok selama kondisi masih benar",
      def: "kata kunci untuk mendefinisikan sebuah function",
      return: "kata kunci untuk mengembalikan hasil dari function",
      class: "kata kunci untuk membuat cetak biru class",
      import: "kata kunci untuk mengambil module atau package agar dapat dipakai",
      from: "kata kunci untuk mengambil nama tertentu dari module",
      try: "kata kunci untuk mencoba menjalankan kode yang mungkin menghasilkan error",
      except: "kata kunci untuk menangani error yang terjadi pada blok try",
      print: "fungsi bawaan untuk menampilkan nilai ke output",
      input: "fungsi bawaan untuk membaca masukan dari pengguna",
      range: "fungsi bawaan untuk membuat rentang angka yang sering dipakai pada loop",
      True: "nilai boolean yang berarti benar",
      False: "nilai boolean yang berarti salah",
      None: "nilai yang menunjukkan tidak ada object atau nilai yang diberikan"
    },
    javascript: {
      if: "kata kunci untuk membuat percabangan berdasarkan kondisi",
      else: "kata kunci untuk jalur alternatif ketika kondisi if tidak terpenuhi",
      for: "kata kunci untuk membuat perulangan",
      while: "kata kunci untuk mengulang selama kondisi bernilai benar",
      const: "kata kunci untuk membuat binding yang tidak diarahkan ulang ke nilai lain",
      let: "kata kunci untuk membuat variable yang nilainya dapat diganti",
      function: "kata kunci untuk mendefinisikan function",
      return: "kata kunci untuk mengirim hasil dari function",
      class: "kata kunci untuk mendefinisikan class",
      import: "kata kunci untuk mengambil export dari module lain",
      async: "kata kunci untuk menandai function yang menghasilkan Promise",
      await: "kata kunci untuk menunggu hasil Promise di dalam function async",
      console: "object yang disediakan environment untuk menulis informasi ke console",
      log: "method console untuk menampilkan nilai ke console",
      print: "bukan keyword JavaScript; pada contoh JavaScript gunakan console.log untuk output"
    },
    typescript: {
      interface: "kata kunci untuk mendefinisikan bentuk object yang harus dipenuhi",
      type: "kata kunci untuk membuat alias atau bentuk tipe",
      const: "kata kunci untuk membuat binding yang tidak diarahkan ulang",
      let: "kata kunci untuk membuat variable yang dapat diubah",
      function: "kata kunci untuk mendefinisikan function",
      return: "kata kunci untuk mengembalikan nilai dari function",
      string: "tipe data untuk nilai teks",
      number: "tipe data untuk nilai numerik",
      boolean: "tipe data untuk true atau false",
      unknown: "tipe yang menyatakan nilai belum diketahui dan perlu diperiksa sebelum digunakan",
      as: "syntax assertion untuk memberi tahu compiler bagaimana sebuah nilai diperlakukan pada tipe tertentu"
    },
    java: {
      public: "kata kunci akses yang membuat anggota dapat diakses dari class yang diizinkan",
      private: "kata kunci akses yang membatasi anggota pada class tempatnya didefinisikan",
      class: "kata kunci untuk mendefinisikan class",
      static: "kata kunci yang membuat anggota terkait dengan class, bukan object tertentu",
      final: "kata kunci yang mencegah perubahan atau pewarisan pada konteks yang sesuai",
      void: "tipe return yang berarti method tidak mengembalikan nilai",
      int: "tipe data bilangan bulat",
      if: "kata kunci untuk memilih aksi berdasarkan kondisi",
      for: "kata kunci untuk membuat perulangan",
      return: "kata kunci untuk mengembalikan nilai dari method",
      new: "kata kunci untuk membuat object baru",
      System: "class standar Java yang menyediakan akses ke layanan sistem seperti output console",
      println: "method untuk menampilkan teks lalu pindah ke baris berikutnya"
    },
    c: {
      include: "directive preprocessor untuk memasukkan isi header sebelum proses compile",
      int: "tipe data untuk bilangan bulat",
      char: "tipe data untuk satu karakter atau penyimpanan byte tergantung penggunaannya",
      void: "menunjukkan tidak ada nilai return pada function",
      if: "kata kunci untuk memilih aksi berdasarkan kondisi",
      for: "kata kunci untuk membuat perulangan",
      return: "kata kunci untuk mengirim nilai kembali dari function",
      const: "penanda bahwa nilai melalui nama tersebut tidak boleh diubah setelah inisialisasi",
      printf: "fungsi standar C untuk memformat dan menampilkan data ke output",
      sizeof: "operator yang memberi ukuran dalam byte dari type atau expression"
    },
    cpp: {
      include: "directive preprocessor untuk memasukkan header yang dibutuhkan",
      int: "tipe data untuk bilangan bulat",
      string: "class string dari library standard C++",
      const: "penanda bahwa object atau variable tidak boleh diubah melalui nama tersebut",
      std: "namespace standard library C++",
      cout: "object stream untuk mengirim output ke console",
      endl: "manipulator untuk membuat baris baru dan flush stream",
      class: "kata kunci untuk mendefinisikan class",
      template: "kata kunci untuk membuat code generik yang dapat bekerja pada banyak tipe",
      return: "kata kunci untuk mengembalikan nilai dari function"
    },
    csharp: {
      using: "kata kunci untuk menggunakan namespace atau resource tertentu",
      namespace: "kata kunci untuk mengelompokkan type berdasarkan nama",
      class: "kata kunci untuk mendefinisikan class",
      public: "modifier akses yang mengizinkan akses dari luar class sesuai aturan bahasa",
      private: "modifier akses yang membatasi anggota agar tidak diakses langsung dari luar",
      static: "modifier yang membuat anggota terkait dengan class",
      string: "tipe data untuk teks",
      int: "tipe data untuk bilangan bulat",
      Console: "class .NET yang dipakai untuk berinteraksi dengan console",
      WriteLine: "method Console untuk menampilkan teks lalu berpindah baris"
    },
    php: {
      php: "penanda awal blok kode PHP pada file PHP",
      echo: "construct untuk mengirim nilai ke output",
      function: "kata kunci untuk mendefinisikan function",
      return: "kata kunci untuk mengembalikan nilai dari function",
      if: "kata kunci untuk memilih aksi berdasarkan kondisi",
      foreach: "kata kunci untuk mengulang setiap item collection",
      class: "kata kunci untuk mendefinisikan class",
      count: "fungsi untuk menghitung jumlah item pada data yang didukung"
    },
    go: {
      package: "kata kunci untuk menyatakan package tempat file berada",
      import: "kata kunci untuk memakai package lain",
      func: "kata kunci untuk mendefinisikan function",
      return: "kata kunci untuk mengembalikan hasil function",
      var: "kata kunci untuk mendeklarasikan variable secara eksplisit",
      const: "kata kunci untuk mendeklarasikan nilai konstan",
      type: "kata kunci untuk mendefinisikan type baru atau bentuk type",
      if: "kata kunci untuk percabangan",
      for: "kata kunci utama untuk perulangan di Go",
      go: "kata kunci untuk menjalankan function secara concurrent",
      fmt: "package standard untuk formatting dan output",
      Println: "fungsi fmt untuk mencetak nilai lalu membuat baris baru"
    },
    rust: {
      fn: "kata kunci untuk mendefinisikan function",
      let: "kata kunci untuk membuat binding variable",
      mut: "penanda bahwa binding dapat diubah",
      struct: "kata kunci untuk membuat type yang berisi beberapa field",
      enum: "kata kunci untuk membuat type dengan beberapa varian",
      impl: "kata kunci untuk menambahkan implementasi method atau trait pada type",
      pub: "modifier untuk membuat item dapat diakses dari module lain",
      match: "kata kunci untuk mencocokkan nilai terhadap beberapa pola",
      return: "kata kunci untuk mengembalikan hasil function",
      println: "macro untuk mencetak teks dan membuat baris baru",
      Some: "varian Option yang berarti ada nilai",
      None: "varian Option yang berarti tidak ada nilai"
    },
    kotlin: {
      val: "kata kunci untuk membuat read-only reference",
      var: "kata kunci untuk membuat variable yang dapat diubah",
      fun: "kata kunci untuk mendefinisikan function",
      class: "kata kunci untuk mendefinisikan class",
      data: "modifier untuk membuat data class yang berfokus pada penyimpanan data",
      sealed: "modifier untuk membatasi subclass dalam hirarki yang diketahui compiler",
      if: "kata kunci untuk percabangan",
      when: "kata kunci untuk memilih hasil berdasarkan beberapa kondisi atau pola",
      return: "kata kunci untuk mengembalikan nilai function",
      println: "fungsi untuk menampilkan nilai ke console",
      null: "nilai yang menyatakan tidak ada object"
    },
    swift: {
      let: "kata kunci untuk membuat nilai yang tidak diubah setelah inisialisasi",
      var: "kata kunci untuk membuat variable yang nilainya dapat berubah",
      func: "kata kunci untuk mendefinisikan function",
      class: "kata kunci untuk mendefinisikan class",
      struct: "kata kunci untuk mendefinisikan value type berbentuk struct",
      enum: "kata kunci untuk mendefinisikan kumpulan case dalam satu type",
      protocol: "kata kunci untuk mendefinisikan kontrak kemampuan yang dapat dipenuhi type",
      guard: "kata kunci untuk memastikan kondisi terpenuhi sebelum melanjutkan",
      async: "penanda function yang dapat melakukan pekerjaan asynchronous",
      await: "kata kunci untuk menunggu hasil operasi asynchronous",
      print: "fungsi standar Swift untuk menampilkan nilai ke console"
    },
    dart: {
      void: "tipe return yang berarti function tidak mengembalikan nilai",
      var: "kata kunci untuk deklarasi variable dengan inferensi tipe",
      final: "penanda bahwa binding hanya diisi sekali",
      const: "kata kunci untuk nilai compile-time constant",
      class: "kata kunci untuk mendefinisikan class",
      mixin: "kata kunci untuk membuat kumpulan perilaku yang dapat dipakai beberapa class",
      extends: "kata kunci untuk membuat subclass dari class lain",
      async: "penanda function yang menghasilkan Future",
      await: "kata kunci untuk menunggu Future selesai",
      Future: "type yang merepresentasikan hasil yang tersedia kemudian",
      Stream: "type yang merepresentasikan rangkaian nilai yang datang dari waktu ke waktu",
      print: "fungsi untuk menampilkan teks atau nilai ke output"
    },
    ruby: {
      def: "kata kunci untuk mendefinisikan method",
      class: "kata kunci untuk mendefinisikan class",
      module: "kata kunci untuk membuat module namespace atau kumpulan perilaku",
      end: "kata kunci untuk menutup block pada banyak construct Ruby",
      if: "kata kunci untuk percabangan kondisi",
      unless: "kata kunci untuk menjalankan block ketika kondisi bernilai false",
      each: "method untuk mengiterasi setiap item pada collection yang mendukungnya",
      return: "kata kunci untuk mengembalikan hasil method",
      puts: "method Kernel untuk menampilkan nilai lalu membuat baris baru"
    },
    sql: {
      SELECT: "kata kunci untuk memilih kolom atau expression yang ingin ditampilkan",
      FROM: "kata kunci untuk menentukan tabel atau sumber data",
      WHERE: "kata kunci untuk menyaring baris berdasarkan kondisi",
      JOIN: "kata kunci untuk menggabungkan baris dari tabel yang berhubungan",
      ON: "kata kunci untuk menentukan kondisi hubungan saat JOIN",
      GROUP: "bagian sintaks GROUP BY untuk mengelompokkan baris sebelum agregasi",
      BY: "bagian sintaks yang menentukan kolom pengelompokan atau pengurutan",
      ORDER: "bagian sintaks ORDER BY untuk mengurutkan hasil",
      INSERT: "kata kunci untuk menambahkan baris baru ke tabel",
      UPDATE: "kata kunci untuk mengubah data yang sudah ada",
      DELETE: "kata kunci untuk menghapus baris yang memenuhi kondisi",
      CREATE: "kata kunci untuk membuat object database seperti table",
      TABLE: "kata kunci yang menyatakan object database berbentuk tabel"
    }
  };

  const commonTokenRoles = {
    "=": "operator assignment untuk memberi nilai ke variable atau binding",
    "==": "operator perbandingan kesetaraan nilai sesuai bahasa yang digunakan",
    "===": "operator perbandingan strict pada JavaScript/TypeScript",
    "!=": "operator untuk mengecek apakah dua nilai berbeda",
    "!==": "operator strict yang mengecek nilai atau tipe berbeda pada JavaScript/TypeScript",
    ">=": "operator yang berarti lebih besar atau sama dengan",
    "<=": "operator yang berarti lebih kecil atau sama dengan",
    ">": "operator perbandingan yang berarti lebih besar",
    "<": "operator perbandingan yang berarti lebih kecil",
    "+": "operator penjumlahan atau penggabungan sesuai tipe data dan bahasa",
    "-": "operator pengurangan atau tanda negatif sesuai konteks",
    "*": "operator perkalian atau dereference/wildcard sesuai bahasa dan konteks",
    "/": "operator pembagian pada expression numerik",
    "%": "operator modulus untuk mendapatkan sisa pembagian",
    "&&": "operator logika AND pada bahasa yang mendukung syntax ini",
    "||": "operator logika OR pada bahasa yang mendukung syntax ini",
    "=>": "operator atau syntax khusus untuk lambda/arrow function pada bahasa tertentu",
    ":": "tanda baca yang pada konteks berbeda dapat memisahkan tipe, label, pasangan key-value, atau membuka blok",
    ",": "tanda baca untuk memisahkan item, argument, atau parameter",
    ".": "tanda akses property atau method pada object/module",
    "(": "kurung buka untuk memulai parameter, argument, atau grouping",
    ")": "kurung tutup untuk menutup parameter, argument, atau grouping",
    "{": "kurung kurawal buka untuk memulai block atau object literal sesuai bahasa",
    "}": "kurung kurawal tutup untuk mengakhiri block atau object literal sesuai bahasa",
    "[": "kurung siku buka untuk array/list atau akses indeks",
    "]": "kurung siku tutup untuk array/list atau akses indeks",
    ";": "tanda akhir statement pada bahasa yang menggunakan semicolon",
    "#": "tanda yang memiliki fungsi khusus, misalnya komentar atau directive, tergantung bahasa"
  };

  const tokenizeGenericCode = (source) => {
    const tokens = [];
    const input = String(source || "");
    let i = 0;
    const push = (text, kind) => { if (text) tokens.push({ text, kind }); };
    while (i < input.length) {
      const ch = input[i];
      if (/\s/.test(ch)) { i += 1; continue; }
      if ((ch === '"' || ch === "'" || ch === '`')) {
        const quote = ch; let j = i + 1;
        while (j < input.length) {
          if (input[j] === '\\') { j += 2; continue; }
          if (input[j] === quote) { j += 1; break; }
          j += 1;
        }
        push(input.slice(i, j), "string"); i = j; continue;
      }
      if (/\d/.test(ch)) {
        const m = input.slice(i).match(/^(?:0[xX][0-9A-Fa-f]+|0[bB][01]+|\d+(?:\.\d+)?)/);
        if (m) { push(m[0], "number"); i += m[0].length; continue; }
      }
      const op = input.slice(i).match(/^(===|!==|==|!=|>=|<=|&&|\|\||=>|:=|::|->|\+\+|--|[=+\-*\/%<>!?:])/);
      if (op) { push(op[0], "operator"); i += op[0].length; continue; }
      if (/^[(){}\[\],.;:#]/.test(ch)) { push(ch, "punctuation"); i += 1; continue; }
      if (/[A-Za-z_$@]/.test(ch)) {
        const m = input.slice(i).match(/^[A-Za-z_$@][\w$-]*/);
        if (m) { push(m[0], "identifier"); i += m[0].length; continue; }
      }
      i += 1;
    }
    return tokens;
  };

  const classifyGenericTokens = (lesson, topic, source) => {
    const language = codeLanguageFor(lesson);
    if (language === "text") return [];
    if (language === "html") return [];
    if (language === "css") return [];
    if (language === "sql") return [];
    const tokens = tokenizeGenericCode(source);
    const keywords = new Set((CODE_KEYWORDS[language] || "").split(/\s+/).filter(Boolean));
    const types = CODE_TYPES[language] || new Set();
    const builtins = CODE_BUILTINS[language] || new Set();
    const out = [];
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      if (token.kind !== "identifier") { out.push(token); continue; }
      const word = token.text;
      const next = tokens[i + 1]?.text || "";
      const prev = tokens[i - 1]?.text || "";
      if ((language === "python" || language === "ruby") && word.startsWith("#")) { token.kind = "comment"; out.push(token); continue; }
      if (keywords.has(word) || (language === "sql" && keywords.has(word.toUpperCase()))) { token.kind = "keyword"; out.push(token); continue; }
      if (types.has(word) || (language === "sql" && types.has(word.toUpperCase()))) { token.kind = "type"; out.push(token); continue; }
      if (builtins.has(word)) { token.kind = "builtin"; out.push(token); continue; }
      if (["function", "def", "func", "fn", "fun"].includes(prev) || next === "(") { token.kind = "function"; out.push(token); continue; }
      if (["class", "struct", "enum", "interface", "trait", "type"].includes(prev)) { token.kind = "class"; out.push(token); continue; }
      if (prev === ".") { token.kind = next === "(" ? "function" : "property"; out.push(token); continue; }
      if (prev === "const" || prev === "let" || prev === "var" || prev === "val" || prev === "mut" || prev === "final" || prev === ":=") { token.kind = "variable"; out.push(token); continue; }
      if (next === ":" && (language === "javascript" || language === "typescript" || language === "dart" || language === "swift" || language === "kotlin")) { token.kind = "property"; out.push(token); continue; }
      if (prev === "int" || prev === "string" || prev === "String" || prev === "float" || prev === "double" || prev === "bool" || prev === "boolean" || prev === "char" || prev === "long" || prev === "short" || prev === "auto") { token.kind = "variable"; out.push(token); continue; }
      token.kind = "variable";
      out.push(token);
    }
    return out;
  };

  const addUniqueGuide = (items, seen, token, explanation, label = token) => {
    const key = `${label}::${explanation}`;
    if (!token || seen.has(key)) return;
    seen.add(key);
    items.push({ token, explanation });
  };

  const explainLiteral = (token, lesson) => {
    if (token.startsWith('$')) return `variabel ${token} menyimpan nilai yang digunakan oleh program ${lesson.title}`;
    if (/^['"`]/.test(token)) return `string yang berisi teks literal ${token}`;
    return `angka literal ${token} yang dipakai sebagai nilai numerik pada contoh`;
  };

  const explainGenericIdentifier = (token, kind, lesson, topic) => {
    const language = lesson.title;
    const context = contextDescription(lesson, topic);
    const lower = token.toLowerCase();
    const known = {
      score: "variabel untuk menyimpan nilai skor yang sedang diperiksa",
      harga: "variabel untuk menyimpan harga barang",
      jumlah: "variabel untuk menyimpan banyaknya item",
      total: "variabel untuk menyimpan hasil perhitungan total",
      name: "variabel untuk menyimpan nama",
      classname: "variabel untuk menyimpan nama kelas atau label",
      message: "variabel untuk menyimpan teks pesan",
      value: "variabel untuk menyimpan sebuah nilai",
      result: "variabel untuk menyimpan hasil sebuah proses",
      student: "variabel atau object yang mewakili data siswa",
      students: "nama data yang mewakili kumpulan siswa",
      button: "variabel yang menyimpan referensi elemen tombol",
      title: "variabel yang menyimpan referensi judul atau elemen title",
      game: "object atau variable yang menyimpan keadaan permainan",
      level: "variabel yang menyimpan tingkat permainan",
      running: "variabel yang menunjukkan apakah proses sedang berjalan",
      totalprice: "variabel untuk menyimpan total harga",
    };
    if (known[lower]) return `${known[lower]} dalam contoh ${context}.`;
    if (kind === "function") return `nama function ${token} yang dipakai untuk menjalankan pekerjaan yang dibahas pada ${context}.`;
    if (kind === "property") return `nama property ${token} yang menyimpan satu bagian data di dalam object pada ${context}.`;
    if (kind === "class") return `nama type/class ${token} yang menjadi bentuk data atau perilaku pada ${context}.`;
    if (kind === "type") return `tipe ${token} yang menentukan bentuk nilai yang digunakan pada ${context}.`;
    return `identifier ${token} yang dipakai sebagai nama data atau referensi pada ${context}.`;
  };

  const buildCodePartGuide = (lesson, topic, source) => {
    const language = codeLanguageFor(lesson);
    const items = [];
    const seen = new Set();
    const specific = languageTokenRoles[language] || {};

    if (language === "html") {
      const tagRe = /<\/?([A-Za-z][\w:-]*)([^>]*)>/g;
      let m;
      while ((m = tagRe.exec(source))) {
        const tag = m[1].toLowerCase();
        const tagMap = {
          main: "elemen semantic untuk menandai isi utama halaman",
          h1: "heading tingkat utama yang biasanya menjadi judul utama halaman",
          h2: "heading tingkat kedua untuk membagi subbagian",
          p: "elemen paragraf untuk menampilkan teks",
          a: "elemen link untuk membuat tautan ke tujuan lain",
          img: "elemen untuk menampilkan gambar",
          label: "elemen label yang menjelaskan field form",
          input: "elemen untuk menerima input dari pengguna",
          button: "elemen tombol yang dapat dipakai untuk aksi",
          article: "elemen semantic untuk konten yang dapat berdiri sendiri",
          section: "elemen untuk mengelompokkan konten berdasarkan tema"
        };
        addUniqueGuide(items, seen, `<${tag}>`, `${tagMap[tag] || `elemen HTML ${tag} digunakan untuk menyusun bagian halaman yang dibahas pada ${contextDescription(lesson, topic)}.`}`);
        const attrs = m[2] || "";
        const attrRe = /\b([A-Za-z_:][\w:.-]*)(?:\s*=\s*)?("[^"]*"|'[^']*')?/g;
        let a;
        while ((a = attrRe.exec(attrs))) {
          const name = a[1];
          if (!name) continue;
          const attrMap = {
            href: "menentukan tujuan tautan",
            src: "menentukan lokasi sumber gambar atau resource",
            alt: "memberi teks alternatif untuk gambar",
            id: "memberi identitas unik pada elemen",
            class: "memberi nama class yang dapat dipakai CSS atau JavaScript",
            type: "menentukan jenis input atau perilaku tertentu",
            name: "memberi nama field saat data form dikirim"
          };
          addUniqueGuide(items, seen, name, attrMap[name] || `atribut yang memberi informasi tambahan pada elemen <${tag}>.`);
          if (a[2]) addUniqueGuide(items, seen, a[2], `nilai atribut ${name} yang memberi isi konkret sesuai contoh.`);
        }
      }
    } else if (language === "css") {
      const propRe = /([A-Za-z_-][\w-]*)\s*:/g;
      let p;
      while ((p = propRe.exec(source))) {
        const prop = p[1];
        const propMap = {
          display: "property untuk menentukan jenis layout elemen",
          padding: "property untuk memberi jarak di dalam batas elemen",
          margin: "property untuk memberi jarak di luar batas elemen",
          border: "property untuk memberi garis pada batas elemen",
          "border-radius": "property untuk membulatkan sudut elemen",
          color: "property untuk menentukan warna teks",
          background: "property untuk mengatur latar belakang",
          "grid-template-columns": "property untuk menentukan susunan kolom pada CSS Grid",
          "transition": "property untuk membuat perubahan nilai berjalan secara halus",
          transform: "property untuk mengubah posisi, skala, rotasi, atau bentuk visual elemen"
        };
        addUniqueGuide(items, seen, prop, propMap[prop] || `property CSS ${prop} untuk mengatur tampilan pada ${contextDescription(lesson, topic)}.`);
      }
      const selectors = String(source).split(/\{/)[0].trim();
      if (selectors) addUniqueGuide(items, seen, selectors.split(/\n/)[0].trim(), `selector yang memilih elemen target sebelum aturan CSS diterapkan.`);
      const vals = source.match(/#[0-9A-Fa-f]{3,8}|\b\d+(?:\.\d+)?(?:px|rem|em|%|fr|s|ms|vh|vw)?\b/g) || [];
      vals.slice(0, 6).forEach(v => addUniqueGuide(items, seen, v, `nilai CSS yang dipakai untuk mengatur ukuran, warna, atau durasi pada contoh.`));
    } else if (language === "sql") {
      const words = String(source).match(/[A-Za-z_][A-Za-z0-9_]*/g) || [];
      const unique = [];
      for (const word of words) if (!unique.some(w => w.toUpperCase() === word.toUpperCase())) unique.push(word);
      unique.slice(0, 12).forEach(word => {
        const up = word.toUpperCase();
        const desc = specific[up] || (specific[word] ? specific[word] : null) || `identifier SQL ${word} yang menjadi bagian data atau struktur query pada ${contextDescription(lesson, topic)}.`;
        addUniqueGuide(items, seen, word, desc);
      });
      const nums = String(source).match(/\b\d+(?:\.\d+)?\b/g) || [];
      nums.slice(0, 3).forEach(n => addUniqueGuide(items, seen, n, `literal angka ${n} yang dipakai sebagai nilai filter atau data pada query.`));
    } else if (language === "pseudocode") {
      const pseudoMap = {
        INPUT: "perintah untuk meminta atau menerima data masukan",
        OUTPUT: "perintah untuk menampilkan hasil kepada pengguna",
        SET: "perintah untuk memberikan nilai pada variable",
        IF: "perintah keputusan yang dapat dibaca seperti kata jika",
        THEN: "penanda bagian langkah yang dijalankan ketika kondisi benar",
        END: "penanda akhir sebuah blok atau proses",
        FOR: "perintah untuk mengulang langkah",
        WHILE: "perintah untuk mengulang selama kondisi benar",
        FUNCTION: "perintah untuk mendefinisikan pekerjaan yang dapat dipanggil kembali",
        RETURN: "perintah untuk mengembalikan hasil"
      };
      const words = String(source).match(/[A-Z][A-Z_&]*/g) || [];
      [...new Set(words)].slice(0, 10).forEach(word => {
        addUniqueGuide(items, seen, word, pseudoMap[word] || `kata perintah pseudocode yang membantu menjelaskan alur ${contextDescription(lesson, topic)}.`);
      });
    } else if (language === "text") {
      const parts = String(source).split(/\s*(→|←|\+|\n)\s*/).filter(Boolean).slice(0, 12);
      parts.forEach(part => {
        if (part === "→") addUniqueGuide(items, seen, part, "tanda panah yang menunjukkan hubungan atau aliran proses ke bagian berikutnya");
        else if (part === "←") addUniqueGuide(items, seen, part, "tanda panah yang menunjukkan hubungan data atau arah dari memory menuju CPU pada peta konsep");
        else addUniqueGuide(items, seen, part, `nama lapisan ${part} pada urutan proses yang sedang dijelaskan.`);
      });
    } else {
      const tokens = classifyGenericTokens(lesson, topic, source);
      for (const token of tokens) {
        let explanation = null;
        if (token.kind === "keyword" || token.kind === "builtin") {
          explanation = `${specific[token.text] || specific[token.text.toUpperCase()] || `kata kunci/fungsi bawaan ${token.text} yang menjalankan peran pada ${contextDescription(lesson, topic)}.`} pada contoh ini.`;
        } else if (token.kind === "type") {
          explanation = `${specific[token.text] || `tipe ${token.text} digunakan untuk menentukan bentuk nilai pada ${contextDescription(lesson, topic)}.`} Pada contoh ini, tipe tersebut dipakai pada bagian yang sedang dibahas.`;
        } else if (token.kind === "function") {
          const named = specific[token.text] || specific[token.text.toUpperCase()];
          explanation = named ? `${named} pada contoh ${contextDescription(lesson, topic)}.` : `nama function ${token.text} yang dipakai untuk menjalankan pekerjaan pada ${contextDescription(lesson, topic)}.`;
        } else if (token.kind === "variable" || token.kind === "property" || token.kind === "class") {
          const named = specific[token.text] || specific[token.text.toUpperCase()];
          explanation = named ? `${named} pada contoh ${contextDescription(lesson, topic)}.` : explainGenericIdentifier(token.text, token.kind, lesson, topic);
        } else if (token.kind === "string" || token.kind === "number") {
          explanation = explainLiteral(token.text, lesson);
        } else if (token.kind === "operator") {
          let opRole = commonTokenRoles[token.text] || `operator ${token.text} yang menghubungkan atau mengubah nilai pada expression.`;
          if (lesson.key === "python" && token.text === ":") opRole = "tanda baca yang menandai awal blok setelah kondisi, function, class, atau struktur lain yang membutuhkan blok berindentasi";
          if (["javascript", "typescript"].includes(lesson.key) && token.text === "=") opRole = "operator assignment untuk memberikan nilai ke variable atau binding";
          if (["javascript", "typescript"].includes(lesson.key) && token.text === "===") opRole = "operator strict equality untuk membandingkan nilai dan tipe";
          if (["cpp", "c"].includes(lesson.key) && token.text === "<<") opRole = "operator stream insertion pada contoh output C++";
          if (lesson.key === "python" && token.text === "=") opRole = "operator assignment untuk memberikan nilai ke variable";
          explanation = `${opRole} pada contoh ${contextDescription(lesson, topic)}.`;
        } else if (token.kind === "punctuation") {
          let punctuation = commonTokenRoles[token.text] || `tanda baca ${token.text} untuk menyusun syntax ${lesson.title}.`;
          if (["javascript", "typescript", "java", "c", "cpp", "csharp", "go", "rust", "kotlin", "swift", "dart"].includes(lesson.key) && token.text === ";") punctuation = "tanda baca yang menandai akhir satu statement pada contoh ini";
          if (lesson.key === "javascript" && token.text === ".") punctuation = "tanda untuk mengakses property atau method dari sebuah object";
          if (lesson.key === "python" && token.text === "(") punctuation = "kurung buka untuk menampung argument atau parameter function pada contoh";
          if (lesson.key === "python" && token.text === ")") punctuation = "kurung tutup untuk mengakhiri daftar argument atau parameter function pada contoh";
          explanation = `${punctuation}.`;
        }
        if (explanation) addUniqueGuide(items, seen, token.text, explanation);
      }
    }

    // Pastikan topik selalu punya minimal tiga bagian yang langsung berkaitan dengan kode.
    if (items.length < 3) {
      const sourceWords = String(source).match(/[A-Za-z_][\w-]*/g) || [];
      [...new Set(sourceWords)].slice(0, 6).forEach(word => {
        if (items.length >= 6) return;
        addUniqueGuide(items, seen, word, `bagian kode ${word} yang digunakan dalam contoh untuk ${contextDescription(lesson, topic)}.`);
      });
    }
    return items.slice(0, 12);
  };
  const buildLineBreakdown = (lesson, topic, code) => {
    const lines = String(code || '').split(/\r?\n/).filter(line => line.trim());
    const items = lines.map((line, index) => ({ line, explanation: explainLine(lesson, topic, line, index) })).filter(item => item.explanation);
    return items;
  };

  const renderTopic = (lesson, topicKey) => {
    const topics = getTopics(lesson);
    const topic = topics.find(item => item[0] === topicKey) || topics[0];
    if (!topic) return;

    activeTopicKey = topic[0];
    const title = topic[1] || "Materi";
    const simple = getSimpleExplanation(lesson, topic);
    const exampleCode = topic[4] || lesson.code || "// Contoh belum tersedia untuk topik ini.";

    topicTitleEl.textContent = title;
    definitionHeadingEl.textContent = `Apa itu ${simple.term}?`;
    topicSummaryEl.textContent = simple.definition;
    pointsEl.innerHTML = `
      <article class="learning-definition-row">
        <div class="learning-definition-term"><code>${escapeHtml(simple.term)}</code></div>
        <p>${escapeHtml(simple.definition)}</p>
      </article>
      <article class="learning-definition-row learning-definition-analogy">
        <div class="learning-definition-term"><span>ibarat</span></div>
        <p>${escapeHtml(simple.analogy.replace(/^Ibaratnya\s*/i, ""))}</p>
      </article>`;

    const codeLanguage = codeLanguageFor(lesson);
    codeEl.className = `learning-detail-code language-${codeLanguage}`;
    codeEl.innerHTML = highlightCode(exampleCode, codeLanguage);
    conceptCopyButton.dataset.copyText = exampleCode;
    codeTitleEl.textContent = `Contoh ${title}`;
    conceptCaptionEl.textContent = `Contoh ini hanya membahas ${title.toLowerCase()}. Setiap baris di bawah dijelaskan sesuai kode yang benar-benar terlihat.`;

    const partGuide = buildCodePartGuide(lesson, topic, exampleCode);
    codeExplainEl.innerHTML = `
      <div class="learning-code-guide-heading">Pahami bagian kode</div>
      <p class="learning-code-guide-intro">Setiap bagian di bawah cocok langsung dengan contoh kode di atas.</p>
      <ol class="learning-code-part-list">
        ${partGuide.map((item, index) => `
          <li class="learning-code-part-item">
            <div class="learning-code-part-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</div>
            <div class="learning-code-part-content">
              <code class="learning-code-part-token">${highlightCode(item.token, codeLanguageFor(lesson))}</code>
              <p class="learning-code-part-description">${escapeHtml(item.explanation)}</p>
            </div>
          </li>`).join('')}
      </ol>`;

    noteEl.textContent = `Intinya: ${simple.definition}`;

    topicBar.querySelectorAll(".learning-topic-button").forEach(button => {
      button.classList.toggle("is-active", button.dataset.topicKey === activeTopicKey);
    });
  };

  function openLesson(key, topicKey = null) {
    const lesson = allLessons.find(item => item.key === key);
    if (!lesson) return;
    activeKey = key;
    renderIcon(lesson);
    titleEl.textContent = lesson.title;
    kickerEl.textContent = lesson.kicker;
    subtitleEl.textContent = lesson.subtitle;
    const topics = renderTopics(lesson);
    renderTopic(lesson, topicKey || topics[0]?.[0]);
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    closeButton.focus();
  }

  function closeLesson() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    const arcadeOpen = document.getElementById("gameOverlay")?.classList.contains("open");
    document.body.classList.toggle("no-scroll", Boolean(arcadeOpen));
  }

  conceptCopyButton.addEventListener("click", () => safeCopy(conceptCopyButton.dataset.copyText || "", conceptCopyButton));
  closeButton.addEventListener("click", closeLesson);
  modal.addEventListener("click", event => {
    if (event.target === modal) closeLesson();
  });
  document.addEventListener("keydown", event => {
    if (!modal.hidden && event.key === "Escape") closeLesson();
  });

  root.querySelectorAll(".learning-foundation-card").forEach(card => {
    const key = foundationKeyFromCard(card);
    if (!key) return;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.addEventListener("click", () => openLesson(key));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLesson(key);
      }
    });
  });

  root.querySelectorAll("[data-learning-open]").forEach(card => {
    if (card.classList.contains("learning-foundation-card")) return;
    const key = card.dataset.learningOpen;
    if (!key) return;
    card.addEventListener("click", () => openLesson(key));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLesson(key);
      }
    });
  });

  const clickableRootSteps = root.querySelectorAll(".learning-root-detail-v2 > div");
  clickableRootSteps.forEach(step => {
    const label = step.querySelector("b")?.textContent.replace(/^\d+\.\s*/, "").trim() || "";
    const map = {
      "Problem": "problem",
      "Requirement": "requirement",
      "Algorithm": "algorithm",
      "Data & State": "data",
      "Data dan State": "data",
      "Programming Language": "language",
      "Compiler / Interpreter / Runtime": "runtime",
      "Operating System": "os",
      "CPU & Memory": "cpu",
      "Binary Representation": "binary",
      "Digital Logic": "logic"
    };
    const topicKey = map[label];
    if (!topicKey) return;
    step.dataset.learningTopic = topicKey;
    step.setAttribute("role", "button");
    step.setAttribute("tabindex", "0");
    step.addEventListener("click", event => {
      event.stopPropagation();
      openLesson("programming", topicKey);
    });
    step.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
        openLesson("programming", topicKey);
      }
    });
  });

  root.querySelectorAll(".learning-function-map .function-map-grid > div").forEach(card => {
    const label = card.querySelector("b")?.textContent.trim() || "";
    const key = {
      "Input / parameter": "parameter",
      "Process": "process",
      "Return output": "return",
      "Side effect bila perlu": "side"
    }[label];
    if (!key) return;
    card.dataset.learningTopic = key;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    const activate = event => {
      event.stopPropagation();
      openLesson("functions", key);
    };
    card.addEventListener("click", activate);
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate(event);
      }
    });
  });

  const tableWrap = root.querySelector(".language-table-wrap");
  if (tableWrap) {
    let pointerX = 0;
    let suppressRowClick = false;
    let moved = false;
    tableWrap.addEventListener("pointerdown", event => {
      pointerX = event.clientX;
      moved = false;
    }, { passive: true });
    tableWrap.addEventListener("pointermove", event => {
      if (Math.abs(event.clientX - pointerX) > 8) moved = true;
    }, { passive: true });
    tableWrap.addEventListener("pointerup", () => {
      if (moved) {
        suppressRowClick = true;
        setTimeout(() => { suppressRowClick = false; }, 150);
      }
      moved = false;
    }, { passive: true });
    tableWrap.addEventListener("pointercancel", () => {
      moved = false;
      suppressRowClick = false;
    }, { passive: true });

    languageRows.forEach(row => {
      const key = languageKeyFromRow(row);
      if (!key) return;
      row.setAttribute("role", "button");
      row.setAttribute("tabindex", "0");
      row.addEventListener("click", event => {
        if (suppressRowClick) {
          event.preventDefault();
          suppressRowClick = false;
          return;
        }
        openLesson(key);
      });
      row.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLesson(key);
        }
      });
    });
  }
})();
