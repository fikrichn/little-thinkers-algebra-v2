import { useState } from "react";
import MarkerLayer from "./components/MarkerLayer";

type Language = "en" | "id";

const copy = {
  en: {
    tagline: "Play · Learn · Grow",
    today: "Today’s big idea",
    profile: "Open profile",
    eyebrow: "Tiny algebra · A visual guide",
    titleStart: "A box can hide a",
    titleAccent: "number!",
    intro:
      "Algebra starts with a simple idea: a shape can stand for something we do not know yet. We can use counting to uncover it.",
    motto: "Look, count, and understand",
    sticker: "Let’s learn together",
    storyLabel: "A tiny apple story",
    storyTitle: "Meet the mystery box",
    readAloud: "Read aloud",
    boxEquals: "box = 2",
    step1Title: "Count the first basket.",
    step1Text: "It has three apples.",
    step2Title: "Look at the other side.",
    step2Text: "One apple is already there.",
    step3Title: "Add two more.",
    step3Text: "Now both sides have three!",
    algebraTitle: "That is algebra!",
    algebraText: "The box held the number 2. We used what we knew to explain what was hidden.",
    basicsEyebrow: "The big ideas",
    basicsTitle: "Three tiny ideas to say out loud",
    basicsIntro:
      "Keep the words simple. Algebra for little learners is about matching, noticing, and talking—not memorizing rules.",
    hiddenTitle: "A shape can hold a number",
    hiddenText:
      "The box is like a covered cup. There is still something inside, even when we cannot see it.",
    equalTitle: "Equal means “the same”",
    equalText:
      "The equals sign tells us both groups have the same amount. Three apples here, three apples there.",
    uncoverTitle: "We uncover, not guess",
    uncoverText: "We count what we can see, then find what is needed to make both groups match.",
    equalCaption: "the same amount",
    scriptEyebrow: "Try saying this",
    scriptTitle: "A slow, simple read-aloud",
    script1: "“Here are three apples. Let’s touch and count them: one, two, three.”",
    script2: "“On this side, we can see one apple. We want this side to have three too.”",
    script3: "“One… then two more makes three. So our mystery box is holding two!”",
    scriptTip:
      "Pause after each sentence. Let your child point, move objects, or repeat the numbers.",
    everydayEyebrow: "Bring it into playtime",
    everydayTitle: "Algebra is already all around us",
    blocksTitle: "Building blocks",
    blocksText: "Make two towers the same height. Cover the extra blocks with your hand.",
    socksTitle: "Matching socks",
    socksText: "Put three socks on one side and one on the other. Ask how many join it.",
    snacksTitle: "Snack time",
    snacksText: "Share crackers so two plates have the same number.",
    footer1Title: "Count together",
    footer1Text: "Point to every object and say each number aloud.",
    footer2Title: "Name the mystery",
    footer2Text: "Say: “The box is just a number we cannot see yet.”",
    footer3Title: "Keep it playful",
    footer3Text: "Use blocks, buttons, fruit, or favorite little toys.",
    // --- NEW: marker + brainrot ---
    marker: "Marker",
    markerTip: "Draw anywhere!",
    brainrot: "Brainrot",
    brainrotOn: "Brainrot: ON",
    brainrotOff: "Brainrot: OFF",
    heroBrainrot: "POV: the box is holding a 2. Aura +1000. No cap. 🧠",
    heroBrainrot2: "Skibidi? Nah — this is algebra, fr fr.",
    stepBrainrot: [
      "3 apples. Zero cap. All real. 🍎🍎🍎",
      "Only 1 apple here? Bro is missing 2. Kinda sus. 🤨",
      "1 + 2 = 3. Let him cook. The math is mathing. 🔥",
    ],
    algebraBrainrot: "Translation: the box was a sigma all along. Quiet, mysterious, holding a 2. 💅",
    basicsBrainrot: [
      "Brainrot: the box is a sigma. Quiet kid, secret number, aura +1000.",
      "Brainrot: left = right. No debate. Fr fr.",
      "Brainrot: we don’t guess, we investigate. Detective mode: ON. 🕵️",
    ],
    scriptBrainrotTitle: "Now say it the brainrot way 😭",
    scriptBrainrot1: "“Yo, 3 apples. Count ’em. One, two, three. No cap.”",
    scriptBrainrot2: "“This side only got 1? Nah, that’s not fair. We need 3 too.”",
    scriptBrainrot3: "“1 plus 2 is 3. The box was holding a 2 the whole time. Let him cook!”",
    dictEyebrow: "Gen Alpha dictionary · No cap edition",
    dictTitle: "Algebra Brainrot Dictionary",
    dictIntro:
      "Same math, translated into meme language so it actually sticks in a kid’s brain. Still learning — just way more fun. Turn it off with the 🧠 button up top if you want the calm version.",
    dictCards: [
      ["📦", "x / Mystery Box", "The sigma. Quiet kid holding a secret number. Aura +1000.", "A shape that stands for a number we don’t know yet."],
      ["=", "Equals =", "No cap. Left and right are literally the same. Fr fr.", "Both sides have the same amount."],
      ["+", "Plus +", "Adding to the squad. More = more aura.", "Put groups together to make a bigger group."],
      ["🍎", "3 apples", "3 apples, 0 cap, full real. Tung Tung Sahur is jealous.", "Count them: 1, 2, 3."],
      ["🔥", "1 + 2 = 3", "Let him cook. The math is mathing.", "One plus two more makes three."],
      ["🕵️", "Algebra", "Detective mode for numbers. Skibidi but smart.", "Using what we know to find what’s hidden."],
    ] as [string, string, string, string][],
    memeChips: ["🪵 Tung Tung Sahur", "🦈 Tralalero Tralala", "🐊 Bombardiro Crocodilo", "😎 Chill Guy", "💪 Sigma Boy", "🚽 Skibidi"],
    everydayBrainrot: [
      "Brainrot: two towers, same height, no cap. Sigma builder.",
      "Brainrot: sock check. 3 vs 1? Missing 2, that’s sus.",
      "Brainrot: share the snacks fairly or it’s fanum tax. 😭",
    ],
    footerBrainrot: "Made it to the end? Aura +1000. You’re officially a math sigma. 🧠✨",
  },
  id: {
    tagline: "Bermain · Belajar · Tumbuh",
    today: "Ide besar hari ini",
    profile: "Buka profil",
    eyebrow: "Aljabar mini · Panduan visual",
    titleStart: "Kotak bisa menyimpan",
    titleAccent: "angka!",
    intro:
      "Aljabar dimulai dari ide sederhana: sebuah bentuk bisa mewakili sesuatu yang belum kita ketahui. Kita bisa berhitung untuk menemukannya.",
    motto: "Lihat, hitung, dan pahami",
    sticker: "Ayo belajar bersama",
    storyLabel: "Cerita apel kecil",
    storyTitle: "Kenalan dengan kotak misteri",
    readAloud: "Baca bersama",
    boxEquals: "kotak = 2",
    step1Title: "Hitung keranjang pertama.",
    step1Text: "Ada tiga buah apel.",
    step2Title: "Lihat sisi sebelahnya.",
    step2Text: "Sudah ada satu apel.",
    step3Title: "Tambahkan dua lagi.",
    step3Text: "Sekarang kedua sisi punya tiga!",
    algebraTitle: "Itulah aljabar!",
    algebraText:
      "Kotak itu menyimpan angka 2. Kita memakai yang sudah diketahui untuk menjelaskan yang tersembunyi.",
    basicsEyebrow: "Ide utamanya",
    basicsTitle: "Tiga ide kecil untuk diucapkan",
    basicsIntro:
      "Gunakan kata-kata sederhana. Aljabar untuk anak kecil adalah tentang mencocokkan, memperhatikan, dan bercerita—bukan menghafal rumus.",
    hiddenTitle: "Bentuk bisa menyimpan angka",
    hiddenText:
      "Kotak ini seperti gelas yang ditutup. Tetap ada sesuatu di dalamnya, walau kita belum bisa melihatnya.",
    equalTitle: "Sama dengan berarti “jumlahnya sama”",
    equalText:
      "Tanda sama dengan memberi tahu bahwa kedua kelompok punya jumlah yang sama. Tiga apel di sini, tiga apel di sana.",
    uncoverTitle: "Kita mencari tahu, bukan menebak",
    uncoverText:
      "Kita hitung benda yang terlihat, lalu mencari jumlah yang dibutuhkan agar kedua kelompok cocok.",
    equalCaption: "jumlah yang sama",
    scriptEyebrow: "Coba katakan",
    scriptTitle: "Bacakan perlahan dan sederhana",
    script1: "“Di sini ada tiga apel. Ayo sentuh dan hitung: satu, dua, tiga.”",
    script2: "“Di sisi ini, kita bisa melihat satu apel. Kita ingin sisi ini juga punya tiga.”",
    script3: "“Satu… lalu tambah dua menjadi tiga. Jadi, kotak misteri kita menyimpan angka dua!”",
    scriptTip:
      "Berhenti sebentar setelah setiap kalimat. Biarkan anak menunjuk, memindahkan benda, atau mengulang angkanya.",
    everydayEyebrow: "Bawa ke waktu bermain",
    everydayTitle: "Aljabar sudah ada di sekitar kita",
    blocksTitle: "Balok mainan",
    blocksText: "Buat dua menara sama tinggi. Tutupi balok tambahan dengan tangan.",
    socksTitle: "Memasangkan kaus kaki",
    socksText:
      "Letakkan tiga kaus kaki di satu sisi dan satu di sisi lain. Cari berapa yang perlu ditambah.",
    snacksTitle: "Waktu camilan",
    snacksText: "Bagikan biskuit agar dua piring memiliki jumlah yang sama.",
    footer1Title: "Hitung bersama",
    footer1Text: "Tunjuk setiap benda dan ucapkan angkanya.",
    footer2Title: "Beri nama misterinya",
    footer2Text: "Katakan: “Kotak ini hanya angka yang belum kita lihat.”",
    footer3Title: "Tetap menyenangkan",
    footer3Text: "Gunakan balok, kancing, buah, atau mainan kesukaan.",
    // --- NEW: marker + brainrot ---
    marker: "Marker",
    markerTip: "Gambar di mana saja!",
    brainrot: "Brainrot",
    brainrotOn: "Brainrot: ON",
    brainrotOff: "Brainrot: OFF",
    heroBrainrot: "POV: kotak misteri nyimpen angka 2. Aura +1000, no cap. 🧠",
    heroBrainrot2: "Skibidi? Bukan — ini aljabar, fr fr.",
    stepBrainrot: [
      "3 apel, 0 cap, real semua. 🍎🍎🍎",
      "Cuma 1 apel di sini? Kurang 2, sus banget. 🤨",
      "1 + 2 = 3. Let him cook, matematikanya gacor. 🔥",
    ],
    algebraBrainrot: "Artinya: kotaknya sigma dari dulu. Diam-diam, misterius, nyimpen angka 2. 💅",
    basicsBrainrot: [
      "Brainrot: kotaknya sigma. Anak pendiam, nyimpen angka rahasia, aura +1000.",
      "Brainrot: kiri = kanan. No debat, fr fr.",
      "Brainrot: kita bukan nebak, kita detektif. Mode detektif: ON. 🕵️",
    ],
    scriptBrainrotTitle: "Sekarang coba versi brainrot-nya 😭",
    scriptBrainrot1: "“Woy, 3 apel. Hitung dong. Satu, dua, tiga. No cap.”",
    scriptBrainrot2: "“Sisi ini cuma ada 1? Nggak adil dong. Harus 3 juga.”",
    scriptBrainrot3: "“1 tambah 2 sama dengan 3. Kotaknya dari tadi nyimpen angka 2. Let him cook!”",
    dictEyebrow: "Kamus Gen Alpha · Edisi no cap",
    dictTitle: "Kamus Brainrot Aljabar",
    dictIntro:
      "Matematikanya sama, diterjemahin ke bahasa meme biar nempel di otak anak. Tetap belajar — cuma jauh lebih seru. Mau versi kalem? Matikan lewat tombol 🧠 di atas.",
    dictCards: [
      ["📦", "x / Kotak Misteri", "Si sigma. Anak pendiam yang nyimpen angka rahasia. Aura +1000.", "Bentuk yang mewakili angka yang belum kita ketahui."],
      ["=", "Sama dengan =", "No cap. Kiri dan kanan literally sama. Fr fr.", "Kedua sisi punya jumlah yang sama."],
      ["+", "Tambah +", "Nambah squad. Makin banyak, makin aura.", "Menggabungkan kelompok jadi kelompok yang lebih besar."],
      ["🍎", "3 apel", "3 apel, 0 cap, real semua. Tung Tung Sahur aja iri.", "Hitung: 1, 2, 3."],
      ["🔥", "1 + 2 = 3", "Let him cook. Matematikanya lagi mathing.", "Satu tambah dua jadi tiga."],
      ["🕵️", "Aljabar", "Mode detektif angka. Skibidi tapi pinter.", "Memakai yang diketahui untuk menemukan yang tersembunyi."],
    ] as [string, string, string, string][],
    memeChips: ["🪵 Tung Tung Sahur", "🦈 Tralalero Tralala", "🐊 Bombardiro Crocodilo", "😎 Chill Guy", "💪 Sigma Boy", "🚽 Skibidi"],
    everydayBrainrot: [
      "Brainrot: dua menara sama tinggi, no cap. Sigma builder.",
      "Brainrot: cek kaus kaki. 3 vs 1? Kurang 2, sus.",
      "Brainrot: bagi camilan yang adil, kalau nggak kena fanum tax. 😭",
    ],
    footerBrainrot: "Sampai sini? Aura +1000. Kamu resmi jadi sigma matematika. 🧠✨",
  },
};

function Star() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
      <path
        d="m12 2.8 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 2.8Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Apple({ className = "" }: { className?: string }) {
  return (
    <span className={`apple ${className}`} aria-hidden="true">
      <span className="apple-leaf" />
    </span>
  );
}

export default function App() {
  const [language, setLanguage] = useState<Language>("id");
  const [markerActive, setMarkerActive] = useState(false);
  const [brainrotOn, setBrainrotOn] = useState(true);
  const t = copy[language];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fffaf1] text-[#25364b]">
      {/* Marker layer — canvas gambar di mana saja, di atas konten, di bawah toolbar */}
      <MarkerLayer active={markerActive} onClose={() => setMarkerActive(false)} lang={language} />

      <header className="relative z-10 border-b border-[#eadfce] bg-[#fffdf8]/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="Little Thinkers home">
            <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#fdc85c] shadow-[0_3px_0_#dda235]">
              <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
                <path d="M8 18c0-6 3-10 8-10s8 4 8 10v7H8v-7Z" fill="#fff8e9" />
                <circle cx="13" cy="17" r="1.5" fill="#25364b" />
                <circle cx="20" cy="17" r="1.5" fill="#25364b" />
                <path
                  d="M13 21c2 1.5 4 1.5 6 0"
                  fill="none"
                  stroke="#25364b"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="m10 10-2-4m12 4 3-4"
                  stroke="#25364b"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="hidden sm:block">
              <span className="block text-lg font-extrabold leading-none tracking-[-0.03em]">
                Little Thinkers
              </span>
              <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#718096]">
                {t.tagline}
              </span>
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-2 rounded-full bg-[#fff3d6] px-4 py-2 text-sm font-extrabold text-[#9a6512] md:flex">
              <Star />
              <span>{t.today}</span>
            </div>

            {/* Brainrot toggle */}
            <button
              type="button"
              onClick={() => setBrainrotOn((v) => !v)}
              className={`brainrot-toggle ${brainrotOn ? "on" : ""}`}
              aria-pressed={brainrotOn}
              title={brainrotOn ? t.brainrotOn : t.brainrotOff}
            >
              🧠 {t.brainrot} {brainrotOn ? "ON" : "OFF"}
            </button>

            {/* Marker toggle */}
            <button
              type="button"
              onClick={() => setMarkerActive((v) => !v)}
              className={`marker-btn ${markerActive ? "active" : ""}`}
              aria-pressed={markerActive}
              title={t.markerTip}
            >
              🖍️ {t.marker}
            </button>

            <div className="language-switch" aria-label="Choose language">
              <button
                className={language === "en" ? "active" : ""}
                onClick={() => setLanguage("en")}
              >
                EN
              </button>
              <button
                className={language === "id" ? "active" : ""}
                onClick={() => setLanguage("id")}
              >
                ID
              </button>
            </div>
            <button
              className="hidden h-11 w-11 place-items-center rounded-full border-2 border-[#d8e4e3] bg-[#eaf5f3] text-sm font-black text-[#34756d] sm:grid"
              aria-label={t.profile}
            >
              ME
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-[1]">
        <section className="relative mx-auto max-w-7xl px-5 pb-14 pt-9 sm:px-8 lg:pt-14">
          <div className="pointer-events-none absolute -left-16 top-16 h-48 w-48 rounded-full bg-[#ffe9b2]/45 blur-2xl" />
          <div className="pointer-events-none absolute right-0 top-8 h-56 w-56 rounded-full bg-[#cdece6]/50 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#b9ddd6] bg-[#eaf7f4] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#34756d]">
                <span className="h-2 w-2 rounded-full bg-[#56a99b]" />
                {t.eyebrow}
              </div>
              <h1 className="max-w-xl text-[clamp(2.8rem,7vw,5.8rem)] font-black leading-[0.94] tracking-[-0.065em]">
                {t.titleStart}{" "}
                <span className="relative whitespace-nowrap text-[#ef7959]">
                  {t.titleAccent}
                  <span className="absolute -bottom-2 left-1 h-2 w-[96%] rounded-full bg-[#fdcf69]/70" />
                </span>
              </h1>
              <p className="mt-7 max-w-lg text-lg font-semibold leading-relaxed text-[#657185] sm:text-xl">
                {t.intro}
              </p>

              {brainrotOn && (
                <div className="mt-5 space-y-2">
                  <p className="brainrot-chip">🧠 {t.heroBrainrot}</p>
                  <p className="brainrot-chip alt">{t.heroBrainrot2}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {t.memeChips.map((chip) => (
                      <span key={chip} className="meme-chip">{chip}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex items-center gap-4">
                <div className="flex gap-1.5 text-[#f4b83f]" aria-hidden="true">
                  <Star />
                  <Star />
                  <Star />
                </div>
                <span className="text-sm font-bold text-[#8893a2]">{t.motto}</span>
              </div>

              {/* Marker hint card */}
              <button
                type="button"
                onClick={() => setMarkerActive(true)}
                className="marker-cta"
              >
                <span className="text-2xl">🖍️</span>
                <span>
                  <strong>{t.marker} — {t.markerTip}</strong>
                  <span>{language === "id" ? "Klik di sini, lalu coret / lingkari apa saja di halaman ini. Ada warna, stabilo, penghapus, undo, dan simpan PNG." : "Click here, then scribble / circle anything on this page. Colors, highlighter, eraser, undo, and save as PNG."}</span>
                </span>
                <span aria-hidden>→</span>
              </button>
            </div>

            <div className="relative">
              <div className="absolute -right-3 -top-5 hidden rotate-6 rounded-full bg-[#fdcf69] px-4 py-2 text-xs font-black uppercase tracking-wider text-[#75500d] shadow-[0_4px_0_#dea73b] sm:block">
                {t.sticker}
              </div>
              <div className="lesson-card rounded-[32px] border-2 border-[#eadfce] bg-white p-5 shadow-[0_18px_50px_rgba(62,76,92,0.12)] sm:p-8">
                <div className="flex items-center justify-between border-b-2 border-dashed border-[#ece4d8] pb-5">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#ef7959]">
                      {t.storyLabel}
                    </p>
                    <h2 className="mt-1 text-2xl font-black tracking-[-0.03em]">{t.storyTitle}</h2>
                  </div>
                  <span className="rounded-2xl bg-[#f1f7ff] px-3 py-2 text-sm font-black text-[#4d78a8]">
                    {t.readAloud}
                  </span>
                </div>

                <div className="my-7 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                  <div className="basket-group" aria-label="Three apples">
                    <div className="flex items-end gap-1">
                      <Apple />
                      <Apple className="-translate-y-3" />
                      <Apple />
                    </div>
                    <div className="basket">
                      <span />
                    </div>
                  </div>
                  <span className="text-4xl font-black text-[#9aa6b5]">=</span>
                  <div className="basket-group" aria-label="One apple plus two">
                    <div className="flex items-center gap-3">
                      <Apple className="-translate-y-1" />
                      <span className="text-3xl font-black text-[#9aa6b5]">+</span>
                      <div className="relative">
                        <div className="mystery-box correct">2</div>
                        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-black uppercase tracking-wider text-[#2f7f74]">
                          {t.boxEquals}
                        </span>
                      </div>
                    </div>
                    <div className="basket wide">
                      <span />
                    </div>
                  </div>
                </div>

                <div className="rounded-[22px] bg-[#f8f5ef] p-4 sm:p-5">
                  {[
                    [t.step1Title, t.step1Text, "3", "bg-[#ef7959]", "text-[#ef7959]"],
                    [t.step2Title, t.step2Text, "1", "bg-[#55a99b]", "text-[#55a99b]"],
                    [t.step3Title, t.step3Text, "1 + 2 = 3", "bg-[#e3ac3b]", "text-[#8c6018]"],
                  ].map((step, index) => (
                    <div key={step[0]}>
                      {index > 0 && (
                        <div className="my-3 border-t-2 border-dashed border-[#e3dbcf]" />
                      )}
                      <div className="explain-step">
                        <span className={`explain-number ${step[3]}`}>{index + 1}</span>
                        <p>
                          <strong>{step[0]}</strong>
                          <span> {step[1]}</span>
                          {brainrotOn && (
                            <span className="brainrot-line">🧠 {t.stepBrainrot[index]}</span>
                          )}
                        </p>
                        <span
                          className={`ml-auto whitespace-nowrap rounded-xl bg-white px-3 py-1.5 text-lg font-black ${step[4]}`}
                        >
                          {step[2]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-3 rounded-[18px] bg-[#dff3ee] px-4 py-3 text-[#276b62]">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/70 font-black">
                    ✓
                  </span>
                  <div>
                    <p className="font-black">{t.algebraTitle}</p>
                    <p className="text-sm font-semibold opacity-80">{t.algebraText}</p>
                    {brainrotOn && <p className="brainrot-line mt-1">{t.algebraBrainrot}</p>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f1f7f5] px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="section-eyebrow text-[#34756d]">{t.basicsEyebrow}</p>
              <h2 className="section-title">{t.basicsTitle}</h2>
              <p className="section-intro">{t.basicsIntro}</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <article className="concept-card">
                <div className="grid h-24 place-items-center rounded-[22px] bg-[#fff0ec]">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl border-4 border-dashed border-[#ef7959] text-4xl font-black text-[#ef7959]">
                    ?
                  </span>
                </div>
                <span className="concept-index bg-[#ef7959]">1</span>
                <h3>{t.hiddenTitle}</h3>
                <p>{t.hiddenText}</p>
                {brainrotOn && <p className="brainrot-line mt-3">{t.basicsBrainrot[0]}</p>}
              </article>
              <article className="concept-card">
                <div className="grid h-24 place-items-center rounded-[22px] bg-[#fff4d8]">
                  <div className="text-center">
                    <span className="text-5xl font-black text-[#d49a29]">=</span>
                    <p className="mt-1 text-[10px] font-black uppercase tracking-widest text-[#9a6c19]">
                      {t.equalCaption}
                    </p>
                  </div>
                </div>
                <span className="concept-index bg-[#e3ac3b]">2</span>
                <h3>{t.equalTitle}</h3>
                <p>{t.equalText}</p>
                {brainrotOn && <p className="brainrot-line mt-3">{t.basicsBrainrot[1]}</p>}
              </article>
              <article className="concept-card">
                <div className="flex h-24 items-center justify-center gap-3 rounded-[22px] bg-[#e6f6f2]">
                  <span className="grid h-12 w-12 place-items-center rounded-xl border-2 border-dashed border-[#55a99b] text-2xl font-black text-[#55a99b]">
                    ?
                  </span>
                  <span className="text-2xl font-black text-[#8fa6a2]">→</span>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#55a99b] text-2xl font-black text-white">
                    2
                  </span>
                </div>
                <span className="concept-index bg-[#55a99b]">3</span>
                <h3>{t.uncoverTitle}</h3>
                <p>{t.uncoverText}</p>
                {brainrotOn && <p className="brainrot-line mt-3">{t.basicsBrainrot[2]}</p>}
              </article>
            </div>
          </div>
        </section>

        {/* NEW: Kamus Brainrot */}
        {brainrotOn && (
          <section className="brainrot-section px-5 py-16 sm:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mx-auto max-w-2xl text-center">
                <p className="section-eyebrow text-[#7c3aed]">{t.dictEyebrow}</p>
                <h2 className="section-title">🧠 {t.dictTitle}</h2>
                <p className="section-intro">{t.dictIntro}</p>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {t.dictCards.map((card) => (
                  <article key={card[1]} className="dict-card">
                    <span className="dict-emoji">{card[0]}</span>
                    <h3>{card[1]}</h3>
                    <p className="dict-brainrot">{card[2]}</p>
                    <p className="dict-normal">↳ {card[3]}</p>
                  </article>
                ))}
              </div>
              <p className="mt-8 text-center text-sm font-bold text-[#7c3aed]">
                {language === "id"
                  ? "Tips guru: suruh anak menebak dulu versi brainrot-nya, baru baca arti aslinya. Dijamin nempel. 😭"
                  : "Teacher tip: let kids guess the brainrot version first, then read the real meaning. It sticks. 😭"}
              </p>
            </div>
          </section>
        )}

        <section className="px-5 py-16 sm:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="section-eyebrow text-[#ef7959]">{t.scriptEyebrow}</p>
              <h2 className="section-title">{t.scriptTitle}</h2>
              <div className="mt-6 rounded-[24px] border-2 border-[#f1d7cb] bg-[#fff7f2] p-5">
                <p className="text-sm font-bold leading-relaxed text-[#8b6355]">{t.scriptTip}</p>
              </div>
              {brainrotOn && (
                <div className="mt-4 rounded-[24px] border-2 border-dashed border-[#c4b5fd] bg-[#f5f3ff] p-5">
                  <p className="font-black text-[#6d28d9]">{t.scriptBrainrotTitle}</p>
                  <p className="mt-2 text-sm font-bold leading-relaxed text-[#6b5b95]">
                    {t.scriptBrainrot1} {t.scriptBrainrot2} {t.scriptBrainrot3}
                  </p>
                </div>
              )}
            </div>
            <div className="space-y-4">
              {[t.script1, t.script2, t.script3].map((line, index) => (
                <div className="read-aloud-line" key={line}>
                  <span>{index + 1}</span>
                  <div>
                    <p>{line}</p>
                    {brainrotOn && (
                      <p className="brainrot-line mt-2">
                        {[t.scriptBrainrot1, t.scriptBrainrot2, t.scriptBrainrot3][index]}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#fff0d3] px-5 py-16 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="section-eyebrow text-[#9a6512]">{t.everydayEyebrow}</p>
            <h2 className="section-title max-w-2xl">{t.everydayTitle}</h2>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {[
                ["▦", t.blocksTitle, t.blocksText, "bg-[#e9dfff] text-[#7358a8]"],
                ["◒", t.socksTitle, t.socksText, "bg-[#dff3ee] text-[#34756d]"],
                ["○", t.snacksTitle, t.snacksText, "bg-[#ffe1d8] text-[#c8583e]"],
              ].map((item, i) => (
                <article className="everyday-card" key={item[1]}>
                  <span className={`everyday-icon ${item[3]}`}>{item[0]}</span>
                  <div>
                    <h3>{item[1]}</h3>
                    <p>{item[2]}</p>
                    {brainrotOn && <p className="brainrot-line mt-2">{t.everydayBrainrot[i]}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#eadfce] bg-[#f4eee3]">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 py-7 sm:grid-cols-3 sm:px-8">
            {[
              [t.footer1Title, t.footer1Text, "bg-[#ef7959]"],
              [t.footer2Title, t.footer2Text, "bg-[#55a99b]"],
              [t.footer3Title, t.footer3Text, "bg-[#e3ac3b]"],
            ].map((item, index) => (
              <div className="tip-card" key={item[0]}>
                <span className={`tip-number ${item[2]}`}>{index + 1}</span>
                <div>
                  <h3>{item[0]}</h3>
                  <p>{item[1]}</p>
                </div>
              </div>
            ))}
          </div>
          {brainrotOn && (
            <p className="pb-7 text-center text-sm font-black text-[#7c3aed]">{t.footerBrainrot}</p>
          )}
        </section>
      </main>

      {/* Floating marker button — always visible so you can draw from anywhere */}
      {!markerActive && (
        <button
          type="button"
          onClick={() => setMarkerActive(true)}
          className="marker-fab"
          aria-label={t.markerTip}
          title={t.markerTip}
        >
          🖍️
        </button>
      )}
    </div>
  );
}
