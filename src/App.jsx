import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const DISPLAY_NAME = "مريم";
const SITE_PASSWORD = "192008";
const ACQUAINTANCE_DATE = "2019-01-20T00:00:00";

function TypingText({ text, speed = 35, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className={className}>{displayed}</p>;
}

function formatTime(value) {
  if (!Number.isFinite(value)) return "00:00";
  const total = Math.floor(value);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
}

export default function App() {
  const musicRef = useRef(null);
  const voiceRef = useRef(null);

  const [enteredPassword, setEnteredPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [error, setError] = useState("");
  const [showLoader, setShowLoader] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showLastWords, setShowLastWords] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);

  const [musicProgress, setMusicProgress] = useState({
    current: 0,
    duration: 0,
  });

  const [voiceProgress, setVoiceProgress] = useState({
    current: 0,
    duration: 0,
  });

  const [counter, setCounter] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const content = useMemo(
    () => ({
      heroName: DISPLAY_NAME,
      heroSub:
        "من أول يوم شوفتك فيه... وأنا حاسس إنك مش شخص عادي، إنتِ حكاية بدأت في قلبي ومكملتش غير بيكي ♥️",
      heroText:
        "هذا المكان ليس مجرد صفحة... بل مساحة صغيرة معمولة مخصوص لمريم. كل تفصيلة هنا بتحكي عن إحساس حقيقي، وعن بداية من يوم 17 / 1 / 2019، يوم شوفتك لأول مرة، واليوم اللي فضل محفور جوايا كأنه بداية حاجة جميلة جدًا.",
      meetTitle: "أول يوم شوفتك فيه ❤️",
      meetDate: "17 / 1 / 2019",
      timerTitle: "من أول مرة اعترفتيلي بمشاعرك ❤️",
      timerDate: "20 / 1 / 2019",
      timerText:
        "في يوم 20 / 1 / 2019 بدأت حكاية مختلفة... أول مرة اعترفتيلي بمشاعرك، ومن اللحظة دي بقي في القلب معنى أكبر من الكلام. الوقت عدى، لكن اليوم ده لسه له مكانته، ولسه الإحساس بيه حاضر كأنه امبارح.",
      longMessage:
        "يا مريم، أنا لا أكتب لكِ اليوم مجرد كلام جميل، أنا بكتب لأن في حاجات جوا القلب بتفضل عايشة مهما عدّى الوقت. من أول يوم شوفتك فيه يوم 17 / 1 / 2019، وبعدها يوم 20 / 1 / 2019 لما اعترفتيلي بمشاعرك، وأنا عارف إن وجودك مش تفصيلة عادية في حياتي. إنتِ كنتِ وما زلتِ معنى جميل، وذكرى دافية، ومكانة صعب أي حاجة تاخد مكانها.",
      cuteText:
        "رسالة كُتبت لمريم بحب كبير... وبإحساس صادق... وبذكرى عمرها ما هتتنسي.",
      finalText:
        "أنا لا أكتب هذا الكلام لأعيد الماضي كما كان، بل لأقول إن بعض البدايات تستحق أن تُحفظ، وبعض القلوب تستحق فرصة جديدة أجمل وأنضج. يا مريم، لو كان في العمر نصيب جميل، فأنا أتمنى أن يكون معكِ أنتِ... بنفس الصدق، وبقلب أهدى، وبطريقة تليق بكل ما بيننا من ذكريات ومشاعر ❤️",
      lastWords:
        "ولو سألتيني عن آخر ما أود قوله... فسأقول إن يوم 17 / 1 / 2019 كان بداية رؤيتك، ويوم 20 / 1 / 2019 كان بداية إحساس عمره ما خرج من قلبي. يا مريم، بعض الأشخاص لا يمرون مرورًا عاديًا، وإنتِ كنتِ وما زلتِ الاستثناء الأجمل في قلبي.",
      prayerText:
        "أسأل الله أن يرزق قلبكِ يا مريم طمأنينة تشبه صفاء روحكِ، وأن يكتب لكِ سعادة تليق بجمالك، وأن يجعل لكِ في كل خطوة نورًا، وفي كل أمنية فرحًا، وفي كل يوم راحة لا تنقطع. وإن كان في القرب خير لنا، فليأتِ به الله في أجمل صورة، وبأصدق نية.",
    }),
    []
  );

  const memoryCards = useMemo(
    () => [
      {
        id: 1,
        title: "أول مرة شوفتك",
        image: "/1.jpg",
        date: "17 / 1 / 2019",
        text: "اليوم اللي شوفتك فيه لأول مرة يا مريم... كان بداية إحساس مختلف، وذكرى فضلت محفورة في القلب.",
      },
      {
        id: 2,
        title: "أول اعتراف",
        image: "/2.jpg",
        date: "20 / 1 / 2019",
        text: "أول مرة اعترفتيلي بمشاعرك... لحظة بسيطة في شكلها، لكنها كبيرة جدًا في معناها ومكانتها.",
      },
      {
        id: 3,
        title: "ضحكتك",
        image: "/3.jpg",
        date: "تفصيلة لا تُنسى",
        text: "ضحكتك يا مريم لم تكن مجرد ضحكة... كانت راحة، وونس، وحاجة بتخلي اليوم أخف وأجمل.",
      },
      {
        id: 4,
        title: "وجودك",
        image: "/4.jpg",
        date: "أثر جميل",
        text: "وجودك في حياتي كان دائمًا له أثر مختلف... كأنكِ بتخلي كل حاجة حواليا أهدى وأحن.",
      },
      {
        id: 5,
        title: "صوتك",
        image: "/5.jpg",
        date: "سكينة",
        text: "في صوتك شيء يشبه الطمأنينة... حاجة بتوصل للقلب قبل الكلام وبتفضل ساكنة فيه.",
      },
      {
        id: 6,
        title: "عيونك",
        image: "/6.jpg",
        date: "نظرة واحدة",
        text: "يكفي من عينيكِ نظرة واحدة... عشان القلب يفتكر كل حاجة جميلة عاشها معاكي.",
      },
      {
        id: 7,
        title: "الونس",
        image: "/7.jpg",
        date: "أحلى شعور",
        text: "إنتِ يا مريم من الناس اللي وجودهم ونس... حتى لو الكلام قليل، الإحساس بيبقى كبير.",
      },
      {
        id: 8,
        title: "الاشتياق",
        image: "/8.jpg",
        date: "بعد المسافة",
        text: "المسافة لم تقلل مكانتك... بالعكس، خلتني أفهم أكتر إنك مش مجرد ذكرى، إنتِ مكانة.",
      },
      {
        id: 9,
        title: "الأمل",
        image: "/9.jpg",
        date: "لسه موجود",
        text: "لسه في القلب أمل هادئ... إن كل حاجة جميلة ممكن ترجع بشكل أجمل، وأصدق، وأنضج.",
      },
      {
        id: 10,
        title: "تفاصيلك",
        image: "/10.jpg",
        date: "حاجات صغيرة",
        text: "تفاصيلك الصغيرة يا مريم ليها مكان كبير... طريقة كلامك، هدوءك، وملامحك اللي بتفضل في الذاكرة.",
      },
      {
        id: 11,
        title: "قلبك",
        image: "/11.jpg",
        date: "أجمل ما فيكِ",
        text: "قلبك كان دايمًا أجمل حاجة فيكِ... قلب حنين، صادق، ووجوده بيطمن من غير كلام كتير.",
      },
      {
        id: 12,
        title: "ذكرياتنا",
        image: "/12.jpg",
        date: "أيام ما تتنسيش",
        text: "في ذكريات مهما الوقت يعدي عليها، بتفضل حية جوا القلب... وذكرياتي معاكي من النوع ده.",
      },
      {
        id: 13,
        title: "حنينك",
        image: "/13.jpg",
        date: "إحساس دافي",
        text: "فيكِ حنين غريب... يخلي الواحد يحس إن الدنيا لسه فيها حاجات جميلة تستاهل نتمسك بيها.",
      },
      {
        id: 14,
        title: "مكانك",
        image: "/14.jpg",
        date: "ثابت جدًا",
        text: "مكانك يا مريم مش حاجة اتغيرت مع الوقت... ده مكان ثابت، مهما الأيام عدت ومهما المسافات كبرت.",
      },
      {
        id: 15,
        title: "الحكاية لسه",
        image: "/15.jpg",
        date: "بإذن الله أجمل",
        text: "يمكن الحكاية لسه فيها فصل أجمل... فصل أهدى، أصدق، وأنضج، يليق بكل اللي كان بينا.",
      },
    ],
    []
  );

  const timelineItems = useMemo(
    () => [
      {
        title: "أول يوم شوفتك",
        date: "17 / 1 / 2019",
        text: "اليوم اللي بدأت فيه الحكاية من غير ما نحس... يوم شوفتك يا مريم لأول مرة.",
      },
      {
        title: "أول اعتراف بالمشاعر",
        date: "20 / 1 / 2019",
        text: "اليوم اللي اعترفتيلي فيه بمشاعرك، ومن وقتها بقي للتاريخ ده مكانة خاصة جدًا.",
      },
      {
        title: "المسافة",
        date: "مرحلة صعبة",
        text: "البعد بيكشف أحيانًا حجم المكانة... ووقتها فهمت إنك أكبر من مجرد ذكرى.",
      },
      {
        title: "النهارده",
        date: "دلوقتي",
        text: "أنا لسه هنا... بنفس الصدق، لكن بقلب أهدى، وكلام أنضج، ونية أوضح.",
      },
    ],
    []
  );

  const cuteFacts = useMemo(
    () => [
      { title: "اسم اللي في قلبي", value: DISPLAY_NAME },
      { title: "أول يوم شوفتك", value: "17 / 1 / 2019" },
      { title: "أول اعتراف", value: "20 / 1 / 2019" },
      { title: "عدد الصور", value: "15" },
    ],
    []
  );

  const reasons = useMemo(
    () => [
      "ضحكتك",
      "صوتك",
      "رقتك",
      "هدوءك",
      "طيبتك",
      "تفاصيلك",
      "حضورك",
      "الأمان معاكي",
    ],
    []
  );

  const differentReasons = useMemo(
    () => [
      {
        title: "فيكِ سكينة",
        text: "في حضورك يا مريم شيء هادئ يجعل القلب يطمئن دون أن يعرف كيف يشرح ذلك.",
      },
      {
        title: "فيكِ أمان",
        text: "بعض الأشخاص يمنحون شعورًا نادرًا بالراحة... وإنتِ كنتِ من أندرهم.",
      },
      {
        title: "فيكِ رِقّة",
        text: "في طريقتك، وفي ملامحك، وفي حضورك، نعومة تجعل كل شيء يبدو ألطف.",
      },
      {
        title: "فيكِ طيبة",
        text: "طيبتك ليست شيئًا يُرى فقط، بل شيئًا يُحس بسرعة ويستقر في القلب.",
      },
      {
        title: "فيكِ حضور",
        text: "حتى وسط الزحام، يبقى حضورك أوضح من أي شيء، وأقرب إلى القلب من كل شيء.",
      },
      {
        title: "فيكِ جمال خاص",
        text: "ليس جمال الشكل وحده... بل جمال الروح، والهدوء، والملامح، والتفاصيل كلها معًا.",
      },
    ],
    []
  );

  const loveParagraphs = useMemo(
    () => [
      "يا مريم، أنا لا أجيد دائمًا وصف ما بداخلي، لكني أجيد الإحساس به... وأجيد جدًا الاعتراف بأنكِ من القلائل الذين كان لحضورهم أثر حقيقي، عميق، وباقٍ في القلب.",
      "إنتِ لستِ مجرد شخص عزيز بالنسبة لي... إنتِ حالة جميلة كاملة. تفصيلة صغيرة منكِ قادرة تغيّر مزاج يوم كامل، وذكرى واحدة مرتبطة بيكي تكفي ترجع للقلب إحساسه القديم.",
      "من أول يوم شوفتك فيه يوم 17 / 1 / 2019، صار للأيام شكل مختلف، وبعد يوم 20 / 1 / 2019 صار للإحساس معنى أوضح وأصدق.",
      "وأكثر ما يدهشني... أن المكانة لم تقل، وأن الإحساس لم يبهت، وأنكِ كلما مررتِ في الذاكرة، مررتِ كما لو أنكِ أول جمال اختاره القلب ثم لم يتراجع عنه أبدًا.",
    ],
    []
  );

  const scatteredMessages = useMemo(
    () => [
      "بعض الأرواح لا تُنسى... بل تسكن.",
      "وفي القلب أماكن لا يدخلها إلا الصادقون.",
      "السكينة أحيانًا تكون على هيئة شخص.",
      "هناك حضورٌ إذا مرّ... ترك أثرًا لا يرحل.",
    ],
    []
  );

  const dreamMoments = useMemo(
    () => [
      "جلسة هادئة نتكلم فيها دون خوف أو ثِقل",
      "ضحكة صافية خارجة من القلب فعلًا",
      "بداية جديدة أكثر نضجًا وطمأنينة",
      "لحظة راحة نشعر فيها أن كل شيء صار أهدأ",
      "مشي طويل وكلام صادق لا يشبه المجاملة",
      "أيام بسيطة جدًا... لكنها ممتلئة بالسكينة",
    ],
    []
  );

  const selectedCard =
    selectedIndex !== null ? memoryCards[selectedIndex] : null;

  useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), 2400);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const startDate = new Date(ACQUAINTANCE_DATE);

    const updateCounter = () => {
      const now = new Date().getTime();
      const start = startDate.getTime();
      const difference = now - start;

      if (difference <= 0) {
        setCounter({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCounter({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    const music = musicRef.current;
    if (!music) return;

    const playMusic = async () => {
      try {
        await music.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playMusic();
  }, [hasStarted]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
        setShowLastWords(false);
      }

      if (selectedIndex !== null) {
        if (e.key === "ArrowRight") {
          setSelectedIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + memoryCards.length) % memoryCards.length
          );
        }
        if (e.key === "ArrowLeft") {
          setSelectedIndex((prev) =>
            prev === null ? 0 : (prev + 1) % memoryCards.length
          );
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, memoryCards.length]);

  const handleUnlock = (e) => {
    e.preventDefault();

    if (enteredPassword === SITE_PASSWORD) {
      setIsUnlocked(true);
      setError("");
    } else {
      setError(`الباسورد غلط يا ${DISPLAY_NAME} 🤍`);
    }
  };

  const startExperience = () => {
    setHasStarted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleMusic = async () => {
    const audio = musicRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const toggleVoice = async () => {
    const audio = voiceRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsVoicePlaying(true);
      } catch {
        setIsVoicePlaying(false);
      }
    } else {
      audio.pause();
      setIsVoicePlaying(false);
    }
  };

  const openCard = (index) => setSelectedIndex(index);
  const closeCard = () => setSelectedIndex(null);

  const nextCard = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % memoryCards.length
    );
  };

  const prevCard = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + memoryCards.length) % memoryCards.length
    );
  };

  const musicPercent = musicProgress.duration
    ? (musicProgress.current / musicProgress.duration) * 100
    : 0;

  const voicePercent = voiceProgress.duration
    ? (voiceProgress.current / voiceProgress.duration) * 100
    : 0;

  if (showLoader) {
    return (
      <div className="loader-page" dir="rtl">
        <div className="loader-stars" aria-hidden="true">
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
        </div>
        <div className="loader-circle"></div>
        <h1>جارِ تجهيز شيء جميل جدًا... مخصوص لـ {DISPLAY_NAME} 👑</h1>
        <p className="loader-subtitle">
          لحظات من الذوق... ورسالة من القلب... وتصميم معمول بعناية
        </p>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="password-page" dir="rtl">
        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <div className="floating-hearts" aria-hidden="true">
          <span>✦</span>
          <span>❀</span>
          <span>✿</span>
          <span>✨</span>
          <span>❀</span>
          <span>✦</span>
        </div>

        <div className="password-card glass">
          <div className="password-top-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="password-image-overlay"></div>
          </div>

          <div className="lock-icon">🔐</div>
          <div className="cute-badge">👑 رسالة أنيقة ومميزة جدًا</div>

          <h1>اكتبي كلمة السر يا {DISPLAY_NAME}</h1>

          <p className="password-subtext">
            هذه ليست مجرد صفحة خلف كلمة سر... هذه مساحة صغيرة فيها كلام مختار
            بعناية، ومشاعر هادئة، وتفاصيل جميلة معمول حسابها مخصوص عشان توصلك
            بشكل مختلف ومميز.
          </p>

          <form onSubmit={handleUnlock} className="password-form">
            <input
              type="password"
              placeholder="اكتبي كلمة السر هنا"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
            />
            <button type="submit">افتحي الرسالة 👑</button>
          </form>

          {error && <div className="error-text">{error}</div>}
        </div>
      </div>
    );
  }

  if (!hasStarted) {
    return (
      <div className="cinematic-screen" dir="rtl">
        <div className="cinematic-bg"></div>
        <div className="cinematic-overlay"></div>

        <div className="cinematic-card glass">
          <span className="small-badge">✨ افتتاحية الحكاية</span>
          <h1>{DISPLAY_NAME}</h1>
          <TypingText
            text="بعض الأسماء لا تمرّ عادي... بل تترك في القلب أثرًا لا يزول."
            className="cinematic-typing"
            speed={28}
          />
          <p>
            قبل ما تبدأي، خدي نفس هادي... لأن اللي جاي مش مجرد كلام، لكنه مساحة
            صغيرة معمول فيها كل شيء بإحساس كبير.
          </p>
          <button className="cinematic-btn" onClick={startExperience}>
            ابدئي الحكاية
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page" dir="rtl">
      <audio
        ref={musicRef}
        loop
        preload="auto"
        onTimeUpdate={() =>
          setMusicProgress({
            current: musicRef.current?.currentTime || 0,
            duration: musicRef.current?.duration || 0,
          })
        }
        onLoadedMetadata={() =>
          setMusicProgress({
            current: musicRef.current?.currentTime || 0,
            duration: musicRef.current?.duration || 0,
          })
        }
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      <audio
        ref={voiceRef}
        preload="auto"
        onTimeUpdate={() =>
          setVoiceProgress({
            current: voiceRef.current?.currentTime || 0,
            duration: voiceRef.current?.duration || 0,
          })
        }
        onLoadedMetadata={() =>
          setVoiceProgress({
            current: voiceRef.current?.currentTime || 0,
            duration: voiceRef.current?.duration || 0,
          })
        }
        onPlay={() => setIsVoicePlaying(true)}
        onPause={() => setIsVoicePlaying(false)}
      >
        <source src="/voice-message.mp3" type="audio/mpeg" />
      </audio>

      <div className="progress-line">
        <span style={{ width: `${scrollProgress}%` }}></span>
      </div>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div className="floating-hearts" aria-hidden="true">
        <span>✦</span>
        <span>❀</span>
        <span>✿</span>
        <span>✨</span>
        <span>❀</span>
        <span>✦</span>
        <span>✿</span>
        <span>✨</span>
      </div>

      <div className="particles" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      <main className="container">
        <section className="opening-note glass fade-up">
          <span className="opening-note-badge">✨ أول ما تفتحي</span>
          <h2>أهلًا بيكي يا {DISPLAY_NAME}...</h2>
          <p>
            قبل أي شيء، حبيت يكون أول إحساس يوصلك هنا هو الهدوء... لأن بعض
            الكلام لا يحتاج ضجيجًا كي يكون صادقًا، وبعض المشاعر يكفيها أن تصل
            بلطف، وهذا المكان معمول فقط ليحمل لكِ شعورًا يليق بكِ وبمكانتك.
          </p>
        </section>

        <section className="hero-banner glass fade-up">
          <div className="hero-banner-text">
            <span className="small-badge">👑 رسالة متكتبة بكل الحب ليكي</span>

            <h1>
              {content.heroName}
              <span>{content.heroSub}</span>
            </h1>

            <TypingText text={content.cuteText} className="typing-line" />
            <p>{content.heroText}</p>

            <div className="top-actions">
              <button className="btn btn-primary" onClick={toggleMusic}>
                {isPlaying ? "إيقاف الأغنية" : "تشغيل الأغنية"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  document
                    .getElementById("gallerySection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                شوفي الصور
              </button>

              <button
                className="btn btn-outline"
                onClick={() => setShowLastWords(true)}
              >
                آخر كلام
              </button>
            </div>
          </div>

          <div className="hero-banner-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="hero-banner-overlay"></div>
          </div>
        </section>

        <div className="section-divider fade-up">
          <span>{scatteredMessages[0]}</span>
        </div>

        <section className="stats-grid fade-up">
          <div className="stat-card glass">
            <strong>{counter.days}</strong>
            <span>يوم من أول اعتراف</span>
          </div>

          <div className="stat-card glass cute-counter-card">
            <div className="pulse-ring"></div>
            <strong>{counter.hours}</strong>
            <span>ساعة شوق</span>
          </div>

          <div className="stat-card glass">
            <strong>{memoryCards.length}</strong>
            <span>صورة</span>
          </div>

          <div className="stat-card glass">
            <strong>∞</strong>
            <span>إحساس</span>
          </div>
        </section>

        <section className="cute-facts-grid fade-up">
          {cuteFacts.map((item, index) => (
            <div className="cute-fact-card glass" key={index}>
              <h4>{item.title}</h4>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="full-cover-section glass fade-up">
          <div className="full-cover-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="full-cover-overlay"></div>
          </div>

          <div className="full-cover-content">
            <div className="scene-pill">{content.meetTitle}</div>
            <div className="scene-date">{content.meetDate}</div>
            <h2>{content.heroName}</h2>
            <h3>{content.heroSub}</h3>
            <p>{content.heroText}</p>
          </div>
        </section>

        <section className="huge-counter-section glass fade-up" id="counterSection">
          <span className="small-badge">⏳ عداد القلب</span>
          <h2>{content.timerTitle}</h2>
          <div className="scene-date">{content.timerDate}</div>
          <p>{content.timerText}</p>

          <div className="huge-counter-grid">
            <div className="huge-counter-box animated-counter">
              <strong>{counter.days}</strong>
              <span>يوم</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.hours}</strong>
              <span>ساعة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.minutes}</strong>
              <span>دقيقة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.seconds}</strong>
              <span>ثانية</span>
            </div>
          </div>

          <div className="music-player-card">
            <div className="music-head">
              <div className="music-title-wrap">
                <div className={`disc ${isPlaying ? "spin" : ""}`}>🎵</div>
                <div>
                  <strong>أغنيتنا</strong>
                  <small>مشغل موسيقى صغير بشكل أفخم</small>
                </div>
              </div>

              <button className="mini-play-btn" onClick={toggleMusic}>
                {isPlaying ? "Pause" : "Play"}
              </button>
            </div>

            <div className="player-bar">
              <span style={{ width: `${musicPercent}%` }}></span>
            </div>

            <div className="player-time">
              <small>{formatTime(musicProgress.current)}</small>
              <small>{formatTime(musicProgress.duration)}</small>
            </div>
          </div>
        </section>

        <div className="section-divider fade-up">
          <span>{scatteredMessages[1]}</span>
        </div>

        <section className="voice-section glass fade-up">
          <div className="voice-left">
            <span className="small-badge">🎙️ رسالة صوتية</span>
            <h2>اسمعي رسالتي</h2>
            <p>
              ولو حبيتي تخلي التجربة أعمق، تقدري تضيفي ملف صوتي حقيقي في المسار{" "}
              <strong>/voice-message.mp3</strong>، وهيشتغل هنا بنفس الشكل ده.
            </p>
          </div>

          <div className="voice-player">
            <div className="voice-top">
              <div className="voice-wave">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <button className="voice-btn" onClick={toggleVoice}>
                {isVoicePlaying ? "إيقاف" : "تشغيل"}
              </button>
            </div>

            <div className="player-bar voice-bar">
              <span style={{ width: `${voicePercent}%` }}></span>
            </div>

            <div className="player-time">
              <small>{formatTime(voiceProgress.current)}</small>
              <small>{formatTime(voiceProgress.duration)}</small>
            </div>
          </div>
        </section>

        <section className="different-section fade-up">
          <div className="section-head centered-head">
            <div>
              <h3>ليه إنتِ مختلفة؟</h3>
              <p>أسباب صغيرة... لكنها كفاية تخلي أي إحساس يبقى أكبر</p>
            </div>
          </div>

          <div className="different-grid">
            {differentReasons.map((item, index) => (
              <div className="different-card glass" key={index}>
                <span className="different-number">0{index + 1}</span>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="wide-message glass fade-up">
          <span className="small-badge">💌 كلام من قلبي</span>
          <h2>الكلام اللي كان لازم يوصلك</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="extra-love-section fade-up">
          {loveParagraphs.map((paragraph, index) => (
            <div className="extra-love-card glass" key={index}>
              <h3>رسالة {index + 1}</h3>
              <p>{paragraph}</p>
            </div>
          ))}
        </section>

        <div className="section-divider fade-up">
          <span>{scatteredMessages[2]}</span>
        </div>

        <section className="love-columns fade-up">
          <div className="love-column-card glass">
            <h3>حاجات بحبها فيكي</h3>
            <ul>
              {reasons.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>أنا لما بفتكرك</h3>
            <ul>
              <li>ببتسم لوحدي</li>
              <li>بفتكر أول يوم شوفتك فيه</li>
              <li>بفتكر يوم 20 / 1 / 2019</li>
              <li>بحس بوجودك حتى في الغياب</li>
              <li>بشتاق لتفاصيلك</li>
              <li>وبتأكد إن مكانك كبير عندي</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass fade-up">
          <div className="section-head">
            <div>
              <h3>Timeline الحكاية</h3>
              <p>مشوار صغير في الزمن... كبير جدًا في القلب</p>
            </div>
          </div>

          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reels-section glass fade-up" id="gallerySection">
          <div className="section-head slider-head">
            <div>
              <h3>15 صورة... وورا كل واحدة إحساس</h3>
              <p>كل صورة شايلة معنى، وذكرى، وتفصيلة جميلة مرتبطة باسمك</p>
            </div>

            <div className="slider-buttons">
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: 360, behavior: "smooth" });
                }}
              >
                ←
              </button>
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: -360, behavior: "smooth" });
                }}
              >
                →
              </button>
            </div>
          </div>

          <div className="cards-slider" id="cardsSlider">
            {memoryCards.map((card, index) => (
              <button
                key={card.id}
                className="animated-text-card"
                onClick={() => openCard(index)}
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="animated-card-image">
                  <img src={card.image} alt={card.title} />
                </div>

                <div className="animated-card-body">
                  <small>{card.date}</small>
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="gallery-grid-section glass fade-up">
          <div className="section-head">
            <div>
              <h3>جاليري {DISPLAY_NAME}</h3>
              <p>الـ 15 صورة بشكل أكبر وأوضح وأفخم</p>
            </div>
          </div>

          <div className="big-gallery-grid">
            {memoryCards.map((item, index) => (
              <button
                key={item.id}
                className="big-gallery-card"
                onClick={() => openCard(index)}
              >
                <img src={item.image} alt={item.title} />
                <div className="big-gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <div className="section-divider fade-up">
          <span>{scatteredMessages[3]}</span>
        </div>

        <section className="wish-section fade-up">
          <div className="section-head centered-head">
            <div>
              <h3>لحظات أتمنى نعيشها</h3>
              <p>أمنيات بسيطة... لكن فيها راحة كبيرة</p>
            </div>
          </div>

          <div className="wish-grid">
            {dreamMoments.map((item, index) => (
              <div className="wish-card glass" key={index}>
                <span>✦</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="big-quotes-section fade-up">
          <div className="quote-box glass">
            <span className="quote-badge">❝</span>
            <p>وفي بعض الأرواح جمالٌ لا يُفسَّر... بل يُحَسّ فقط.</p>
          </div>
          <div className="quote-box glass">
            <span className="quote-badge">❝</span>
            <p>ليس كل حضورٍ يُنسى... فبعضهم إذا مرّ، بقي في القلب عمرًا كاملًا.</p>
          </div>
          <div className="quote-box glass">
            <span className="quote-badge">❝</span>
            <p>
              ما بين كل الوجوه، يبقى وجهٌ واحد فقط قادرًا على إرباك القلب بالجمال
              والحنين ♥️
            </p>
          </div>
          <div className="quote-box glass">
            <span className="quote-badge">❝</span>
            <p>لقياكِ ليست لحظة... بل راحة، وبهجة، وطمأنينة لا تشبه أحدًا.</p>
          </div>
        </section>

        <section className="prayer-section glass fade-up">
          <span className="small-badge">🤲 أمنية ودعاء</span>
          <h2>دعوة صادقة من قلبي</h2>
          <p>{content.prayerText}</p>
        </section>

        <section className="extra-love-section fade-up">
          <div className="extra-love-card glass">
            <h3>بحبك يا مريم</h3>
            <p>
              ليس حبًا عابرًا يُقال وينتهي... بل إحساسًا هادئًا، عميقًا، يزداد
              قيمة كلما مرّ الوقت.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>نفسي نرجع</h3>
            <p>
              لكن نرجع بشكل يليق بالقلوب حين تنضج... بوضوح أكبر، وهدوء أكثر،
              ورحمة أصدق.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>والقرار ليكي</h3>
            <p>
              أنا هنا بكل الصدق، ومن غير أي ضغط... فقط أضع مشاعري في مكان يليق
              باحترامي الكبير ليكي.
            </p>
          </div>
        </section>

        <section className="final-cute-section glass fade-up">
          <span className="small-badge">🤍 كلمة أخيرة</span>
          <h2>وفي الآخر…</h2>
          <p>{content.finalText}</p>

          <div className="final-promise">
            <p>
              أنا مش بطلب غير فرصة تتشاف فيها نيتي بوضوح... فرصة صغيرة نتكلم
              فيها بهدوء، ونسيب كل شيء بين إيدين ربنا، ويمكن وقتها نكتشف إن اللي
              بينا كان يستحق فرصة أجمل من البداية للنهاية.
            </p>
          </div>

          <div className="final-actions">
            <button
              className="btn btn-primary"
              onClick={() => setShowLastWords(true)}
            >
              افتحي آخر كلام
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              ارجعي للبداية
            </button>
          </div>
        </section>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>

      {selectedCard && (
        <div className="modal" onClick={closeCard}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeCard}>
              ×
            </button>

            <button className="modal-nav modal-prev" onClick={prevCard}>
              ‹
            </button>
            <button className="modal-nav modal-next" onClick={nextCard}>
              ›
            </button>

            <div className="modal-image">
              <img src={selectedCard.image} alt={selectedCard.title} />
            </div>

            <div className="modal-content">
              <span className="modal-chip">💌 ذكرى مختارة</span>
              <small>
                {selectedIndex + 1} / {memoryCards.length}
              </small>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.text}</p>
            </div>
          </div>
        </div>
      )}

      {showLastWords && (
        <div
          className="last-words-overlay"
          onClick={() => setShowLastWords(false)}
        >
          <div
            className="last-words-card glass"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setShowLastWords(false)}
            >
              ×
            </button>
            <span className="small-badge">💌 آخر كلام</span>
            <h2>الكلام اللي كنت عايز أوصله في النهاية</h2>
            <p>{content.lastWords}</p>
          </div>
        </div>
      )}
    </div>
  );
}