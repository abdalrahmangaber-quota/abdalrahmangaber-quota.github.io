/* ==========================================================================
   0xΛBDØ_, content data
   Everything a visitor reads about the work lives here. Add a project by
   adding an object to DATA.projects; the interface builds itself.
   Each text field is an object with `en` and `ar`.
   ========================================================================== */

const DATA = {
  meta: {
    name: "Abdalrahman Gaber",
    handle: "0xΛBDØ_",
    email: "abdalrahmangaber2@gmail.com",
    github: "https://github.com/abdalrahmangaber",
    linkedin: "", // placeholder, paste the profile URL here
    cv: "",       // placeholder, put a PDF in /assets and set its filename
    availability: "open", // open | limited | closed, controls the hero indicator
    availabilityNote: { en: "Available for internships & freelance", ar: "متاح للتدريب والعمل الحر" }
  },

  /* ---------------------------------------------------------------- projects */
  projects: [
    {
      id: "spyant", num: 1, name: "SPYANT", cats: ["security", "mobile", "embedded"], status: "dev",
      platforms: ["Android", "ESP32"], github: "", demo: "", featured: true,
      stack: ["Flutter", "Dart", "ESP32", "PN532", "SQLite"], art: "orbit",
      en: {
        tag: "A cybersecurity companion for an ESP32 field kit",
        overview: "An Android app for wireless security work: Wi-Fi, Bluetooth and NFC analysis on one device, with a case file and a report for every assessment.",
        problem: "Field findings get lost on paper. A security check needs one place to record what was scanned, what was found, and what to do about it.",
        idea: "Treat every assessment as a case: open it, run the scans, keep each case's evidence separate, close it with a report.",
        features: [
          "Case management with per-case data isolation and SQLite storage",
          "NFC reader, writer and analyser tabs driven by an ESP32 + PN532 board over Wi-Fi TCP",
          "PDF and JSON reports with findings and recommendations after every scan"
        ],
        architecture: "Flutter front end, SQLite per-case storage, JSON import and export, and a Wi-Fi TCP link to the ESP32 board."
      },
      ar: {
        tag: "رفيق أمن سيبراني لعدة ESP32 الميدانية",
        overview: "تطبيق أندرويد لعمل أمن الشبكات اللاسلكية: تحليل واي فاي وبلوتوث وNFC من جهاز واحد، مع ملف قضية وتقرير لكل عملية.",
        problem: "نتائج الفحص في الميدان تتوه لو اتسجلت على ورق. محتاج مكان واحد يسجل اللي اتفحص واللي اتلقى والتوصية.",
        idea: "كل فحص قضية: تفتحها، تشغل الفحوصات، بيانات كل قضية معزولة، وتقفلها بتقرير.",
        features: [
          "إدارة قضايا بعزل بيانات كل قضية وتخزين SQLite",
          "تبويبات قراءة وكتابة وتحليل NFC عبر لوحة ESP32 وPN532 على Wi-Fi TCP",
          "تقرير PDF وJSON بالمشاكل والتوصيات بعد كل فحص"
        ],
        architecture: "واجهة Flutter، تخزين SQLite لكل قضية، استيراد وتصدير JSON، واتصال TCP مع لوحة ESP32."
      }
    },
    {
      id: "quotamate", num: 2, name: "QuotaMate", cats: ["security", "mobile", "web"], status: "live",
      platforms: ["Android", "Web", "Node"], github: "", demo: "", featured: true,
      stack: ["Node.js", "React Native", "Render"], art: "grid",
      en: {
        tag: "Fair sharing of one shared internet package",
        overview: "A quota and expense manager for people who split one internet package: every resident gets an equal share of GB, and the admin sees who used what.",
        problem: "A shared data package that should last a month dies in a week, and nobody knows who spent it.",
        idea: "Split the package into equal shares, show each resident their own usage, and apply a clear policy when a share runs out.",
        features: [
          "Admin creates a package and splits it into equal GB shares",
          "Per-resident usage tracking with a block or throttle policy on overuse",
          "Android app for residents and a web admin panel for the owner"
        ],
        architecture: "Node backend and admin panel on Render, React Native app for residents, router drivers for MikroTik and OpenWrt tested against simulators only."
      },
      ar: {
        tag: "تقسيم عادل لباقة إنترنت مشتركة",
        overview: "منصة لإدارة الكوتا والمصاريف لمن يشتركون في باقة إنترنت واحدة: كل ساكن له نصيب متساوٍ من الجيجابايت، والأدمن يشوف مين استهلك إيه.",
        problem: "باقة المفروض تكفي شهر تخلص في أسبوع، ومحدش عارف مين سحبها.",
        idea: "قسّم الباقة لأنصبة متساوية، ورّي كل ساكن استهلاكه، وطبّق سياسة واضحة لما نصيبه يخلص.",
        features: [
          "الأدمن ينشئ الباقة ويقسمها لأنصبة متساوية",
          "تتبع استهلاك كل ساكن مع سياسة حجب أو تقييد عند التجاوز",
          "تطبيق أندرويد للسكان ولوحة تحكم ويب للمالك"
        ],
        architecture: "باك إند Node ولوحة تحكم على Render، تطبيق React Native للسكان، ودرايفرات راوتر لـ MikroTik وOpenWrt اتجربت على محاكيات بس."
      }
    },
    {
      id: "smartscale", num: 3, name: "SmartScale", cats: ["embedded", "mobile"], status: "test",
      platforms: ["ESP32", "Android"], github: "", demo: "", featured: false,
      stack: ["ESP32", "HX711", "Arduino C++", "Kotlin"], art: "pulse",
      en: {
        tag: "An ESP32 load-cell scale that logs grip force",
        overview: "A smart scale for physiotherapy: the patient squeezes a sensor, the app records the force, and a 14-day chart shows whether the hand is getting stronger.",
        problem: "Physiotherapy progress is judged by feel. A number per session makes improvement visible.",
        idea: "Keep the hardware dead simple and let the phone do the thinking: one load cell, one ESP32, one chart.",
        features: [
          "ESP32 DevKit V1 with an HX711 amplifier and a 1 kg straight-bar load cell",
          "The board runs its own hotspot at 192.168.4.1, so it needs no router",
          "Squeeze mode with max per session, best per day and a 14-day chart"
        ],
        architecture: "ESP32 firmware reading the HX711 over two GPIO pins, a Wi-Fi access point, and an Android app that polls the board and keeps the history."
      },
      ar: {
        tag: "ميزان ESP32 يقيس قوة القبضة ويسجلها",
        overview: "ميزان ذكي للعلاج الطبيعي: المريض يضغط على الحساس، والتطبيق يسجل القوة، ورسم بياني لـ14 يوم يوضح إذا كانت اليد بتتحسن.",
        problem: "تقدم العلاج الطبيعي بيتقدر بالإحساس. رقم في كل جلسة يخلي التحسن واضح.",
        idea: "الهاردوير أبسط ما يكون والتفكير في الموبايل: خلية حمل واحدة، ESP32 واحد، ورسم واحد.",
        features: [
          "ESP32 DevKit V1 مع مضخم HX711 وخلية حمل 1 كجم",
          "اللوحة بتعمل هوت سبوت خاصة على 192.168.4.1 فمش محتاجة راوتر",
          "وضع الضغط: أقصى قيمة في الجلسة، وأفضل قيمة في اليوم، ورسم 14 يوم"
        ],
        architecture: "فيرموير ESP32 يقرأ HX711 على طرفين، نقطة وصول واي فاي، وتطبيق أندرويد يسأل اللوحة ويحفظ السجل."
      }
    },
    {
      id: "sonic-trace", num: 4, name: "SONIC TRACE", cats: ["mobile", "security"], status: "test",
      platforms: ["Android"], github: "", demo: "", featured: false,
      stack: ["Flutter", "Dart", "SHA-256"], art: "wave",
      en: {
        tag: "On-device audio forensics",
        overview: "An audio forensics app that runs on the phone: evidence hashing, metadata inspection, tamper checks and reports, with no cloud round trip.",
        problem: "Audio evidence is easy to alter and hard to trust. Analysis needs to be repeatable and the original file has to stay untouched.",
        idea: "Bring a lab workflow to a phone: hash the evidence, analyse a copy, grade every finding, and never invent confidence.",
        features: [
          "SHA-256 evidence hashing with a chain of custody per item",
          "Splice, copy-move and ENF checks with graded findings instead of invented percentages",
          "PDF and JSON reports, and an enhancement lab that never modifies the original"
        ],
        architecture: "A Python analysis engine ported to Dart so analysis runs on device, with the original audio kept read-only."
      },
      ar: {
        tag: "تحليل صوت جنائي على الجهاز",
        overview: "تطبيق تحليل صوت جنائي يشتغل على الموبايل: بصمة الملف، فحص الميتاداتا، كشف التلاعب، وتقارير، من غير أي رفع للسحابة.",
        problem: "الدليل الصوتي سهل التعديل وصعب الثقة فيه. التحليل لازم يكون قابل للتكرار والملف الأصلي يفضل زي ما هو.",
        idea: "انقل شغل المعمل للموبايل: بصمة للدليل، تحليل على نسخة، ودرجة لكل نتيجة، ومن غير نسب ثقة مخترعة.",
        features: [
          "بصمة SHA-256 مع سلسلة حفظ لكل دليل",
          "فحوصات قص ولصق ونسخ ونقل وENF بنتائج متدرجة بدل نسب مخترعة",
          "تقارير PDF وJSON، ومعمل تحسين ما بيلمسش الملف الأصلي"
        ],
        architecture: "محرك تحليل بايثون اتحول لـ Dart عشان يشتغل على الجهاز، والصوت الأصلي للقراءة فقط."
      }
    },
    {
      id: "geometry-wars", num: 5, name: "GEOMETRY WARS", cats: ["games", "desktop"], status: "done",
      platforms: ["Windows", "Android"], github: "", demo: "", featured: true,
      stack: ["C#", ".NET 8", "WinForms"], art: "poly",
      en: {
        tag: "An arcade shooter drawn by a software rasterizer",
        overview: "A 2D arcade survival shooter where nothing is drawn by the GPU: lines, circles, fills and clipping are all my own code writing into a pixel buffer.",
        problem: "A computer graphics course project that had to prove the algorithms, not hide behind a graphics API.",
        idea: "Write the rasterizer first and the game on top of it, then expose the algorithms inside the game itself.",
        features: [
          "DDA and Bresenham lines, midpoint circles and ellipses, scanline and boundary fill, Cohen-Sutherland clipping, 3×3 transforms",
          "A 1280×720 software pixel buffer presented by a plain Windows Form",
          "An in-game Graphics Lab that demonstrates each algorithm, plus an Android port with orientation switching"
        ],
        architecture: "C# on .NET 8, Windows Forms hosting a custom rasterizer with no DirectX or OpenGL, sound generated in code."
      },
      ar: {
        tag: "لعبة آركيد كل خط فيها مرسوم بكودي",
        overview: "لعبة آركيد ثنائية الأبعاد مفيش فيها حاجة مرسومة بالـGPU: الخطوط والدواير والتعبئة والقص كلها كودي بيكتب في بافر بيكسل.",
        problem: "مشروع مادة جرافيكس كان لازم يثبت الخوارزميات، مش يستخبى ورا مكتبة رسم.",
        idea: "اكتب الراستر الأول واللعبة فوقه، وبعدين اعرض الخوارزميات جوه اللعبة نفسها.",
        features: [
          "خطوط DDA وBresenham، دواير وأهليلجات بالنقطة الوسطى، تعبئة scanline وحدود، قص Cohen-Sutherland، وتحويلات 3×3",
          "بافر بيكسل 1280×720 مكتوب بالسوفتوير ويتعرض في Windows Form عادي",
          "معمل جرافيكس داخل اللعبة يشرح كل خوارزمية، ونسخة أندرويد بتغيير اتجاه الشاشة"
        ],
        architecture: "C# على .NET 8 وWindows Forms تستضيف راستر مكتوب من الصفر، من غير DirectX أو OpenGL، والصوت مولّد بالكود."
      }
    },
    {
      id: "remote-link", num: 6, name: "REMOTE LINK", cats: ["security", "desktop", "mobile"], status: "dev",
      platforms: ["Android", "Windows"], github: "", demo: "", featured: false,
      stack: ["WebRTC", "Node.js", "Kotlin", "ECDSA"], art: "link",
      en: {
        tag: "Control your laptop from your phone",
        overview: "A remote control system with three parts: a Windows agent on the laptop, an Android controller, and a backend you host yourself.",
        problem: "Remote desktop tools want an account on someone else's server. This one keeps the server in your hands.",
        idea: "Pair the phone with the laptop once, then let them talk directly over WebRTC with a fallback that always works.",
        features: [
          "One-time pairing code with a fingerprint confirmation, and sessions that need approval on the laptop",
          "WebRTC with H.264 as the primary transport, WebSocket screen streaming as a switchable fallback",
          "Wake-on-LAN, an audit log, and short-lived TURN credentials"
        ],
        architecture: "Self-hosted Node backend with rotating JWT refresh tokens and ECDSA device identity, a Windows agent capturing the screen, and an Android controller."
      },
      ar: {
        tag: "تحكم في اللابتوب من الموبايل",
        overview: "نظام تحكم عن بُعد من ثلاث قطع: وكيل ويندوز على اللابتوب، كونترولر أندرويد، وباك إند إنت اللي بتستضيفه.",
        problem: "أدوات التحكم عن بُعد محتاجة حساب على سيرفر تبع حد تاني، وده سيرفرك إنت.",
        idea: "قرن الموبايل باللابتوب مرة واحدة، وبعدها يتكلموا مباشرة على WebRTC مع بديل يشتغل دايمًا.",
        features: [
          "كود قرن لمرة واحدة مع تأكيد بصمة، وجلسات محتاجة موافقة على اللابتوب",
          "WebRTC بـH.264 كالناقل الأساسي، وبث شاشة WebSocket كبديل احتياطي",
          "Wake-on-LAN، وسجل عمليات، وبيانات TURN قصيرة العمر"
        ],
        architecture: "باك إند Node مستضاف ذاتيًا مع JWT متجدد وهوية أجهزة ECDSA، ووكيل ويندوز يلتقط الشاشة، وكونترولر أندرويد."
      }
    },
    {
      id: "aya-voice", num: 7, name: "AYA VOICE", cats: ["mobile", "ai"], status: "test",
      platforms: ["Android"], github: "", demo: "", featured: false,
      stack: ["Kotlin", "sherpa-onnx", "On-device ML"], art: "pulse",
      en: {
        tag: "A hands-free Salawat counter that runs offline",
        overview: "An Android counter that listens for Salawat in Arabic and counts each complete recitation once, with no network connection at all.",
        problem: "Counting on a tasbih takes a hand. Counting by tapping takes attention away from the recitation.",
        idea: "Recognise speech on the device, and be strict about what counts as a new recitation so a repeated callback never doubles the number.",
        features: [
          "On-device Arabic speech recognition: a 323 MB model downloaded once, then fully offline",
          "Foreground service and wakelock so counting survives a locked screen",
          "Confirmed, uncertain and rejected states instead of a raw recogniser callback"
        ],
        architecture: "Kotlin app with sherpa-onnx and an on-device Arabic acoustic model, a listening state machine, and a foreground service."
      },
      ar: {
        tag: "عدّاد صلوات بالصوت يشتغل بدون إنترنت",
        overview: "تطبيق أندرويد بيسمع الصلاة على النبي بالعربي ويعد كل مرة كاملة مرة واحدة، من غير أي اتصال بالإنترنت.",
        problem: "العد على السبحة بياخد إيد، والعد باللمس بيسحب التركيز من الذكر.",
        idea: "تعرف صوت على الجهاز، وصرامة في تعريف (مرة جديدة) عشان التكرار ما يضاعفش العدد.",
        features: [
          "تعرف صوت عربي على الجهاز: موديل 323 ميجا يتحمل مرة واحدة وبعدها أوفلاين",
          "خدمة أمامية وwakelock عشان العد يكمل والشاشة مقفولة",
          "حالات مؤكد وغير مؤكد ومرفوض بدل ما تعتمد على رد خام من محرك التعرف"
        ],
        architecture: "تطبيق Kotlin مع sherpa-onnx وموديل صوتي عربي على الجهاز، وماكينة حالات للاستماع، وخدمة أمامية."
      }
    },
    {
      id: "e3raf-nabeak", num: 8, name: "E3RAF NABEAK", cats: ["web", "mobile"], status: "live",
      platforms: ["Web", "Android"], github: "", demo: "https://e3raf-nabeak.onrender.com", featured: true,
      stack: ["Node.js", "SQLite", "Capacitor"], art: "arch",
      en: {
        tag: "A seerah app where every hadith carries its source",
        overview: "An Islamic education app with five pillars: the Prophet's seerah, a Salawat counter, family competitions, quizzes and a profile, and a verification status on every religious item.",
        problem: "Religious content online is copied without sources. A reader has no way to tell a sound narration from a weak one.",
        idea: "Nothing gets published without a traceable source, a book, a number and a grade. Unverified content stays invisible.",
        features: [
          "Every hadith and seerah event carries its reference and a status: verified, under review, disputed, weak or unverified",
          "Salawat counter, family competitions and quizzes built on the same verified content",
          "A web app wrapped as an Android build, with an offline mode"
        ],
        architecture: "Node and SQLite server, a web front end wrapped with Capacitor for Android, and an admin area for content review."
      },
      ar: {
        tag: "تطبيق سيرة كل حديث فيه بمصدره",
        overview: "تطبيق تعليمي إسلامي بخمسة أركان: السيرة، عدّاد صلوات، مسابقات عائلية، اختبارات، وملف شخصي، وحالة توثيق على كل محتوى ديني.",
        problem: "المحتوى الديني على الإنترنت بيتنقل بدون مصادر، والقارئ مش قادر يفرق بين الصحيح والضعيف.",
        idea: "مفيش نشر بدون مصدر متتبَّع وكتاب ورقم ودرجة. المحتوى غير الموثق يفضل مخفي.",
        features: [
          "كل حديث وحدث في السيرة معاه مرجعه وحالته: موثق، تحت المراجعة، مختلف عليه، ضعيف، أو غير موثق",
          "عدّاد صلوات ومسابقات عائلية واختبارات مبنية على نفس المحتوى الموثق",
          "تطبيق ويب متغلف كنسخة أندرويد، مع وضع يعمل بدون إنترنت"
        ],
        architecture: "سيرفر Node وSQLite، واجهة ويب متغلفة بـCapacitor لأندرويد، ولوحة إدارة لمراجعة المحتوى."
      }
    },
    {
      id: "aya3d", num: 9, name: "Aya3D", cats: ["ai", "web"], status: "live",
      platforms: ["Web"], github: "", demo: "", featured: true,
      stack: ["Node.js", "Python", "GPU worker", "GLB/OBJ/FBX"], art: "cube",
      en: {
        tag: "Photos of furniture into editable 3D models",
        overview: "A studio that turns multi-angle photos of a real piece of furniture into a 3D model an interior designer can open and edit.",
        problem: "Measuring and modelling furniture by hand is slow, and the cheap AI services are paid per model.",
        idea: "A free-first pipeline: the app works with no GPU, and a GPU worker you run yourself handles the heavy reconstruction.",
        features: [
          "Multi-angle input (front, back, sides, top, close-ups) built for geometric accuracy rather than speed",
          "A separate GPU worker connected over a token API, with a status page for the worker",
          "Exports GLB, OBJ and FBX for 3ds Max; the base flow runs without a GPU at all"
        ],
        architecture: "Node web app, a Python mesh engine, and a separate GPU worker (Colab or an NVIDIA machine) reached over a secured token API."
      },
      ar: {
        tag: "صور أثاث تتحول لموديلات ثلاثية الأبعاد قابلة للتعديل",
        overview: "استوديو بيحوّل صور قطعة أثاث حقيقية من زوايا متعددة لموديل ثلاثي الأبعاد يقدر مصمم الديكور يفتحه ويعدله.",
        problem: "رسم وقياس الأثاث بالإيد بطيء، وخدمات الذكاء الاصطناعي المدفوعة بتكلفة لكل موديل.",
        idea: "خط إنتاج مجاني أولًا: التطبيق يشتغل بدون كارت شاشة، وعامل GPU إنت اللي بتشغّله يتولى إعادة البناء التقيلة.",
        features: [
          "إدخال من زوايا متعددة (أمامي، خلفي، جانبي، أعلى، وتفاصيل) بهدف الدقة الهندسية مش السرعة",
          "عامل GPU منفصل متصل عبر API بتوكن، وصفحة حالة للعامل",
          "تصدير GLB وOBJ وFBX لـ3ds Max، والمسار الأساسي يشتغل بدون GPU"
        ],
        architecture: "تطبيق ويب Node، ومحرك شبكات بايثون، وعامل GPU منفصل (Colab أو جهاز NVIDIA) بيتوصل عبر API بتوكن."
      }
    },
    {
      id: "wifi-scanner", num: 10, name: "WiFi Scanner", cats: ["mobile", "security"], status: "test",
      platforms: ["Android"], github: "", demo: "", featured: false,
      stack: ["Kotlin", "Jetpack Compose", "Hilt", "Room"], art: "signal",
      en: {
        tag: "A Wi-Fi analyzer that only shows real scans",
        overview: "An Android Wi-Fi analysis app: network table, a 2.4 and 5 GHz spectrum, vendor lookup from the IEEE OUI registry, and exports.",
        problem: "Most Wi-Fi apps fill the gaps with invented networks and fake signal graphs.",
        idea: "Show only what the device actually returned, and say so when Android throttles scanning.",
        features: [
          "Kotlin and Jetpack Compose with MVVM, Hilt and Room",
          "Vendor lookup against the IEEE OUI registry, CSV and PDF export, and a speed test",
          "No fabricated network data: when a scan is throttled, the app shows what it really has"
        ],
        architecture: "Kotlin, Jetpack Compose, MVVM with Hilt for injection and Room for history."
      },
      ar: {
        tag: "محلل واي فاي بيعرض الفحص الحقيقي بس",
        overview: "تطبيق تحليل واي فاي لأندرويد: جدول الشبكات، طيف 2.4 و5 جيجاهرتز، بحث عن الشركة المصنعة من سجل IEEE، وتصدير.",
        problem: "معظم تطبيقات الواي فاي بتملى الفراغات بشبكات مخترعة ورسومات إشارة وهمية.",
        idea: "اعرض اللي الجهاز رجّعه فعلًا، وقول بصراحة لما أندرويد يقيّد الفحص.",
        features: [
          "Kotlin وJetpack Compose مع MVVM وHilt وRoom",
          "بحث الشركة المصنعة من سجل IEEE، تصدير CSV وPDF، واختبار سرعة",
          "مفيش بيانات شبكات مخترعة: لو الفحص اتقيد، التطبيق يعرض اللي عنده فعلًا"
        ],
        architecture: "Kotlin وJetpack Compose، وMVVM مع Hilt للحقن وRoom للسجل."
      }
    },
    {
      id: "web2app", num: 11, name: "WEB2APP", cats: ["mobile", "web"], status: "proto",
      platforms: ["Android"], github: "", demo: "", featured: false,
      stack: ["Kotlin", "WebView"], art: "grid",
      en: {
        tag: "Any website into an APK, built on the phone",
        overview: "An Android tool that generates a standalone APK from a URL without a cloud build server or a computer.",
        problem: "Wrapping a site as an app normally needs a build machine, a toolchain and a signing key.",
        idea: "Move the whole generation onto the phone: analyse the URL, customise the shell, build locally, install.",
        features: [
          "Local APK generation from a template: URL, analyse, customise, build, install",
          "Two exports only, the APK, or the APK plus an editable Android Studio project",
          "The signing key never leaves the phone, which is also why clearing app data costs you future updates"
        ],
        architecture: "Kotlin app that assembles and signs an APK from a local template, with no backend involved."
      },
      ar: {
        tag: "أي موقع يتحول APK والبناء على الموبايل",
        overview: "أداة أندرويد بتولّد APK مستقل من رابط موقع، من غير سيرفر بناء أو كمبيوتر.",
        problem: "تغليف موقع كتطبيق عادة محتاج جهاز بناء وتولتشين ومفتاح توقيع.",
        idea: "انقل التوليد كله على الموبايل: حلل الرابط، خصص القالب، ابنِ محليًا، نصب.",
        features: [
          "توليد APK محلي من قالب: رابط، تحليل، تخصيص، بناء، تثبيت",
          "تصديرين بس: الـAPK، أو الـAPK مع مشروع أندرويد ستوديو قابل للتعديل",
          "مفتاح التوقيع ما يخرجش من الموبايل، وعشان كده مسح بيانات التطبيق بيضيع تحديثاتك"
        ],
        architecture: "تطبيق Kotlin بيجمّع ويوقّع APK من قالب محلي، من غير أي باك إند."
      }
    },
    {
      id: "dimensions", num: 12, name: "DIMENSIONS", cats: ["mobile", "web"], status: "done",
      platforms: ["Android", "Web"], github: "", demo: "", featured: false,
      stack: ["Kotlin", "ARCore", "Web"], art: "cube",
      en: {
        tag: "Measure a room with a camera",
        overview: "An AR measuring app for Android plus a responsive web version: point, mark two points, get a distance, keep the history.",
        problem: "A tape measure needs a second person and a free hand. A phone is already in the room.",
        idea: "One measuring core, two surfaces: AR where ARCore exists, photo-based measuring against a known reference where it does not.",
        features: [
          "ARCore measuring on supported phones, and photo-based measuring with a known reference on the rest",
          "History, a calculator and export so a measurement survives the session",
          "A simulation mode that is labelled as simulated, never presented as a real measurement"
        ],
        architecture: "Kotlin with ARCore for the app, and a responsive web build of the same measuring model."
      },
      ar: {
        tag: "قيس الأوضة بالكاميرا",
        overview: "تطبيق قياس بالواقع المعزز لأندرويد ونسخة ويب متجاوبة: تشاور، تحدد نقطتين، تطلع مسافة، وتحفظ السجل.",
        problem: "شريط القياس محتاج إيد تانية، والموبايل أصلًا في إيدك.",
        idea: "نواة قياس واحدة وواجهتين: AR لما ARCore موجود، وقياس بالصور على مرجع معروف لما مش موجود.",
        features: [
          "قياس بالواقع المعزز على الأجهزة المدعومة، وقياس بالصور على مرجع معروف للباقي",
          "سجل وحاسبة وتصدير عشان القياس يفضل بعد الجلسة",
          "وضع محاكاة مكتوب عليه إنه محاكاة، ومش بيتقدم كقياس حقيقي"
        ],
        architecture: "Kotlin مع ARCore للتطبيق، ونسخة ويب متجاوبة لنفس نموذج القياس."
      }
    },
    {
      id: "ag-studio", num: 13, name: "AG STUDIO", cats: ["mobile"], status: "paused",
      platforms: ["Android"], github: "", demo: "", featured: false,
      stack: ["Android", "Media APIs"], art: "wave",
      en: {
        tag: "A video editor built around one demand",
        overview: "An Android video editor built because the one I used every day kept exporting softer video than the footage going in.",
        problem: "Mobile editors trade export quality for convenience, and the loss is invisible until you look closely.",
        idea: "Same editing feel as the tool it replaces, with export quality treated as the feature rather than an afterthought.",
        features: [
          "Editing timeline and export path designed around source-quality output",
          "Its own code and identity rather than a copy of an existing app",
          "Paused on purpose, it resumes when there is a clear week for it"
        ]
      },
      ar: {
        tag: "محرر فيديو مبني على مطلب واحد",
        overview: "محرر فيديو لأندرويد اتعمل لأن المحرر اللي بستخدمه كل يوم كان بيصدّر جودة أقل من الأصل.",
        problem: "محررات الموبايل بتضحي بجودة التصدير مقابل السهولة، والخسارة مش باينة غير لما تبص قريب.",
        idea: "نفس إحساس التحرير في الأداة اللي بيحل محلها، وجودة التصدير هي الميزة الأساسية مش حاجة على الهامش.",
        features: [
          "خط زمني ومسار تصدير مبنيين على إخراج بجودة المصدر",
          "كود وهوية خاصة، مش نسخة من تطبيق موجود",
          "متوقف باختياري، ويرجع لما يبقى فيه أسبوع فاضي"
        ]
      }
    },
    {
      id: "shadow-run", num: 14, name: "SHADOW//RUN", cats: ["games", "desktop"], status: "done",
      platforms: ["Windows"], github: "", demo: "", featured: false,
      stack: ["C#", ".NET 8", "WinForms"], art: "poly",
      en: {
        tag: "A 2D parkour escape game in C#",
        overview: "A parkour escape game built from my own design document: movement, collision and level flow first, rendering tricks later.",
        problem: "The first phase of a graphics project had to be a game that plays, not a demo that renders.",
        idea: "Build the movement and the levels before the visuals, so the game is fun before it is pretty.",
        features: [
          "Three playable levels with movement, collision and level flow",
          "Windows Forms on .NET 8, with the level design taken from the design document",
          "The foundation the later graphics work builds on"
        ]
      },
      ar: {
        tag: "لعبة هروب باركور ثنائية الأبعاد بـC#",
        overview: "لعبة هروب باركور مبنية من مستند تصميم كتبته بنفسي: الحركة والتصادم وتدفق المراحل الأول، والحاجات البصرية بعدين.",
        problem: "المرحلة الأولى من مشروع جرافيكس لازم تكون لعبة بتتلعب، مش ديمو بيرندر.",
        idea: "ابنِ الحركة والمراحل قبل الشكل، عشان اللعبة تبقى ممتعة قبل ما تبقى حلوة.",
        features: [
          "ثلاث مراحل قابلة للعب مع حركة وتصادم وتدفق مستويات",
          "Windows Forms على .NET 8، وتصميم المراحل من مستند التصميم",
          "الأساس اللي شغل الجرافيكس اللي بعده اتبنى عليه"
        ]
      }
    },
    {
      id: "barberly", num: 15, name: "BARBERLY", cats: ["web"], status: "proto",
      platforms: ["Web"], github: "", demo: "", featured: false,
      stack: ["HTML/CSS/JS", "NestJS", "Prisma"], art: "grid",
      en: {
        tag: "Barbershop booking with approvals",
        overview: "A booking platform for barbershops: barbers, customers, booking approval, reviews and chat, in Arabic and English.",
        problem: "Small barbershops run bookings through phone calls and messages, and lose track of both.",
        idea: "Start from a full product blueprint, then cut it down to something that can actually be hosted for free.",
        features: [
          "Booking flow with barber approval and cancellation rules",
          "Reviews, notifications and chat between barber and customer",
          "Arabic and English, right-to-left and left-to-right, from the same components"
        ],
        architecture: "A full blueprint (NestJS, Prisma, Postgres, Next.js) now reduced to a static build with in-browser booking for free hosting."
      },
      ar: {
        tag: "حجز حلاق مع موافقة الطلبات",
        overview: "منصة حجز لمحلات الحلاقة: حلاقين، عملاء، موافقة على الحجز، تقييمات، ومحادثة، بالعربي والإنجليزي.",
        problem: "المحلات الصغيرة بتدير الحجز بالتليفون والرسايل، وبتفقد الاتنين.",
        idea: "ابدأ من مخطط منتج كامل، وبعدين اختصره لحاجة تنفع تتستضاف مجانًا فعلًا.",
        features: [
          "مسار حجز بموافقة الحلاق وقواعد إلغاء",
          "تقييمات وإشعارات ومحادثة بين الحلاق والعميل",
          "عربي وإنجليزي، من اليمين ومن الشمال، من نفس المكونات"
        ],
        architecture: "مخطط كامل (NestJS وPrisma وPostgres وNext.js) اتختصر لنسخة ثابتة بحجز داخل المتصفح لاستضافة مجانية."
      }
    },
    {
      id: "chess-vision", num: 16, name: "CHESS VISION AI", cats: ["ai", "web"], status: "done",
      platforms: ["Web"], github: "", demo: "", featured: false,
      stack: ["JavaScript", "Stockfish", "Chess.js"], art: "grid",
      en: {
        tag: "Read a chess position through the camera",
        overview: "A web app that takes a photo or a camera frame of a board, turns it into a position, and asks Stockfish what it thinks.",
        problem: "Setting a position up by hand to analyse it is slow, and wrong pieces give wrong advice.",
        idea: "Let the app read the board, let the user correct it, and be honest about which parts are automatic.",
        features: [
          "Camera, image-scan and manual board modes",
          "Stockfish running in a Web Worker, so analysis happens on the visitor's machine",
          "Manual correction instead of pretending piece recognition is perfect"
        ]
      },
      ar: {
        tag: "اقرأ وضع الشطرنج من الكاميرا",
        overview: "تطبيق ويب بياخد صورة أو فريم كاميرا للرقعة، يحوّلها لوضع شطرنج، ويسأل Stockfish رأيه.",
        problem: "ترتيب الوضع بالإيد عشان تحلله بطيء، وقطعة غلط تعطي نصيحة غلط.",
        idea: "خلي التطبيق يقرأ الرقعة، والمستخدم يصحح، وخلّي واضح إيه اللي أوتوماتيك وإيه لأ.",
        features: [
          "أوضاع كاميرا وفحص صورة ورقعة يدوية",
          "Stockfish شغال في Web Worker، فالتحليل على جهاز الزائر",
          "تصحيح يدوي بدل الادعاء إن التعرف على القطع مثالي"
        ]
      }
    },
    {
      id: "x-ray-mirror", num: 17, name: "X-RAY MIRROR", cats: ["web", "academic"], status: "live",
      platforms: ["Web"], github: "", demo: "https://abdalrahmangaber.github.io/X-Ray-Mirror/", featured: false,
      stack: ["JavaScript", "Canvas"], art: "orbit",
      link: { url: "https://abdalrahmangaber.github.io/X-Ray-Mirror/", label: "Open the live site" },
      en: {
        tag: "A camera X-ray overlay in the browser",
        overview: "A browser toy that layers an X-ray effect over the live camera feed, with a hand-bone view, on phone or desktop.",
        problem: "A camera demo that needs an install is a demo nobody opens.",
        idea: "One static page, one permission prompt, and the effect is running.",
        features: [
          "Layered overlay on the live camera feed with a skeleton view for hands",
          "Works on phone and desktop from the same static build",
          "Hosted on GitHub Pages, so it opens from a link with no install"
        ]
      },
      ar: {
        tag: "أشعة إكس على الكاميرا في المتصفح",
        overview: "لعبة متصفح بتحط تأثير أشعة إكس فوق بث الكاميرا، مع عرض عظام اليد، على الموبايل والكمبيوتر.",
        problem: "ديمو كاميرا محتاج تثبيت هو ديمو محدش هيفتحه.",
        idea: "صفحة ثابتة واحدة، إذن كاميرا واحد، والتأثير شغال.",
        features: [
          "طبقات فوق بث الكاميرا مع عرض هيكل عظمي لليد",
          "بيشتغل على الموبايل والكمبيوتر من نفس البناء الثابت",
          "مستضاف على GitHub Pages، بيفتح من رابط بدون تثبيت"
        ]
      }
    },
    {
      id: "documed", num: 18, name: "DocuMed", cats: ["ai", "web"], status: "verify",
      platforms: ["Web"], github: "", demo: "", featured: true,
      stack: ["AI integration", "PDF export"], art: "grid",
      en: {
        tag: "Official device documentation, with a generated guide beside it",
        overview: "A documentation builder for medical devices: identify the device, verify the model, pull the official manufacturer documents, and generate an operating guide next to them.",
        problem: "A medical device arrives with a manual nobody reads and a model number that is easy to get wrong. Operating it safely starts with finding the right official document.",
        idea: "Keep the official document and the generated guide apart on purpose. The guide is built on top of the manufacturer's documentation and never replaces or rewrites it.",
        features: [
          "Medical device identification and model verification",
          "Official manufacturer documentation pulled in and kept as its own document",
          "AI-generated operating guides built on top of that documentation",
          "Visual device documentation with image galleries",
          "Editable guide text, editable images and captions",
          "Chapter and page reordering, and layout editing",
          "PDF export, plus an optional ZIP containing both documents"
        ],
        architecture: ""
      },
      ar: {
        tag: "وثائق الجهاز الرسمية، وجنبها دليل مولّد",
        overview: "منصة لبناء توثيق الأجهزة الطبية: تعرّف على الجهاز، تحقق من الموديل، اسحب وثائق الشركة المصنعة الرسمية، وولّد دليل تشغيل جنبها.",
        problem: "الجهاز الطبي بييجي مع كتالوج محدش بيقراه ورقم موديل سهل يتكتب غلط. التشغيل الآمن بيبدأ من إنك تلاقي الوثيقة الرسمية الصح.",
        idea: "الوثيقة الرسمية والدليل المولّد منفصلين عن بعض بقصد. الدليل بيتبني فوق وثائق الشركة المصنعة، ومش بديل عنها ولا بيعيد كتابتها.",
        features: [
          "التعرف على الجهاز الطبي والتحقق من الموديل",
          "وثائق الشركة المصنعة الرسمية، وبتتحفظ كوثيقة مستقلة",
          "أدلة تشغيل مولّدة بالذكاء الاصطناعي فوق نفس الوثائق",
          "توثيق بصري للجهاز مع معرض صور",
          "تعديل نص الدليل، وتعديل الصور والتعليقات",
          "إعادة ترتيب الفصول والصفحات، وتعديل التصميم",
          "تصدير PDF، واختيار ملف ZIP فيه الوثيقتين"
        ],
        architecture: ""
      },
      note: { en: "Built from the project brief. The stack and hosting still need confirming.", ar: "مبني على بريف المشروع. التقنيات والاستضافة لسه محتاجين تأكيد." }
    },
    {
      id: "free", num: 19, name: "FREE", cats: ["mobile", "security"], status: "verify",
      platforms: ["Android"], github: "", demo: "", featured: false,
      stack: [], art: "orbit",
      en: {
        tag: "A redesigned VPN and tunnelling client for Android",
        overview: "A redesign of the Hamo Tunnel Plus VPN and tunnelling app: a new dark interface, a cyan infinity-loop mark, and the connection and tunnel screens rebuilt around the state of the tunnel.",
        problem: "Tunnelling clients usually show one big button and very little else, so you cannot tell what is configured, what is connected, and what is still waiting.",
        idea: "Build the screens around connection state instead of around a connect button.",
        features: [
          "Modern Android interface with a premium dark design",
          "Cyan glowing infinity-loop logo as the app mark",
          "Connection management and tunnel configuration",
          "Connection status kept visible while the tunnel runs",
          "The whole app experience redesigned on top of the Hamo Tunnel Plus base"
        ],
        architecture: "Not documented yet. Built on the Hamo Tunnel Plus app as the base."
      },
      ar: {
        tag: "عميل VPN وأنفاق أندرويد بتصميم جديد",
        overview: "إعادة تصميم لتطبيق Hamo Tunnel Plus للـVPN والأنفاق: واجهة داكنة جديدة، وشعار لانهاية سماوي، وشاشات الاتصال والنفق مبنية من جديد حوالين حالة النفق.",
        problem: "تطبيقات الأنفاق عادةً بتعرض زرار كبير وبس، فمش بتعرف إيه المتظبط، وإيه المتوصل، وإيه اللي لسه مستني.",
        idea: "الشاشات تتبني حوالين حالة الاتصال بدل ما تتبني حوالين زرار.",
        features: [
          "واجهة أندرويد حديثة بتصميم داكن",
          "شعار اللانهاية السماوي علامة للتطبيق",
          "إدارة الاتصال وإعداد النفق",
          "حالة الاتصال ظاهرة طول ما النفق شغال",
          "التجربة كلها معاد تصميمها فوق أساس Hamo Tunnel Plus"
        ],
        architecture: "لسه مش موثّق. التطبيق مبني على Hamo Tunnel Plus كأساس."
      },
      note: { en: "Built from the project brief. No server infrastructure or protocol support is claimed here.", ar: "مبني على بريف المشروع. مفيش أي ادعاء بسيرفرات أو بروتوكولات غير موثقة." }
    },
    {
      id: "salawat", num: 20, name: "صلِّ على النبي ﷺ", latin: "SALLI ALA AL-NABI", cats: ["mobile"], status: "verify",
      platforms: ["Android"], github: "", demo: "", featured: false,
      stack: [], art: "grid",
      en: {
        tag: "A standalone Arabic Islamic app, in its own right",
        overview: "A standalone Arabic app: salawat, morning and evening adhkar, more daily adhkar, a digital tasbeeh, a Quran section, adhan, and automatic reminders.",
        problem: "Daily remembrance is spread across several apps, and the reminder sound is always someone else's voice.",
        idea: "One app for the daily routine, and the salawat reminder can play a recording in the user's own voice.",
        features: [
          "Salawat with its own counter",
          "Morning and evening adhkar, plus more daily adhkar",
          "Digital tasbeeh",
          "Quran section",
          "Adhan",
          "Automatic reminders",
          "Text with optional audio playback",
          "The user's own voice recording as the primary audio for salawat reminders"
        ],
        architecture: ""
      },
      ar: {
        tag: "تطبيق إسلامي عربي مستقل بحاله",
        overview: "تطبيق عربي مستقل: صلاة على النبي، وأذكار الصباح والمساء، وأذكار يومية تانية، ومسبحة رقمية، وقسم للقرآن، وأذان، وتنبيهات تلقائية.",
        problem: "الورد اليومي متفرق على كذا تطبيق، وصوت التنبيه دايمًا صوت حد تاني.",
        idea: "تطبيق واحد للورد اليومي، وتنبيه الصلاة على النبي يقدر يشتغل بتسجيل بصوت صاحبه.",
        features: [
          "الصلاة على النبي مع عدّاد خاص بيها",
          "أذكار الصباح والمساء، وأذكار يومية إضافية",
          "مسبحة رقمية",
          "قسم القرآن",
          "الأذان",
          "تنبيهات تلقائية",
          "نص مع تشغيل صوتي اختياري",
          "تسجيل صوت المستخدم نفسه كصوت أساسي لتنبيهات الصلاة على النبي"
        ],
        architecture: ""
      },
      note: { en: "Standalone app, separate from AYA VOICE. Built from the project brief; the stack still needs confirming.", ar: "تطبيق مستقل، منفصل عن AYA VOICE. مبني على بريف المشروع، والتقنيات لسه محتاجة تأكيد." }
    },
    {
      id: "silo-tech", num: 21, name: "Silo Tech", cats: ["academic", "web"], status: "verify",
      platforms: ["Web"], github: "", demo: "", featured: false,
      stack: [], art: "orbit",
      en: {
        tag: "NASA Challenge 7, website design with Silotech Crew",
        overview: "A NASA Challenge 7 project built with Silotech Crew. My documented contribution on it is the website design.",
        problem: "A challenge team needs somewhere to present the work that reads as the project, not as a template.",
        idea: "Design the site around the team's challenge entry.",
        features: [
          "Website design for the NASA Challenge 7 project",
          "Team: Silotech Crew"
        ],
        architecture: ""
      },
      ar: {
        tag: "تحدي ناسا السابع، تصميم الموقع مع Silotech Crew",
        overview: "مشروع في تحدي ناسا السابع مع فريق Silotech Crew. المساهمة الموثقة فيه هي تصميم الموقع.",
        problem: "فريق في تحدي محتاج مكان يعرض بيه الشغل، ويبان إنه هو المشروع مش قالب جاهز.",
        idea: "تصميم الموقع حوالين مشاركة الفريق في التحدي.",
        features: [
          "تصميم موقع مشروع تحدي ناسا السابع",
          "الفريق: Silotech Crew"
        ],
        architecture: ""
      },
      note: { en: "Challenge participation only. No NASA employment, endorsement or undocumented deliverables are claimed.", ar: "مشاركة في التحدي وبس. مفيش أي ادعاء بتوظيف في ناسا أو دعم منها أو مساهمات غير موثقة." }
    },
    {
      id: "qareeb", num: 22, name: "Qareeb", cats: [], status: "verify",
      platforms: [], github: "", demo: "", featured: false,
      stack: [], art: "grid",
      en: {
        tag: "Details under verification",
        overview: "An independent project. The records available so far do not establish its functionality, platform or stack, so this entry stays empty until they do.",
        problem: "",
        idea: "",
        features: [],
        architecture: ""
      },
      ar: {
        tag: "البيانات قيد التحقق",
        overview: "مشروع مستقل. المعلومات المتاحة لحد الآن مش بتحدد وظايفه ولا منصته ولا تقنياته، فالخانة دي فاضية لحد ما تتأكد.",
        problem: "",
        idea: "",
        features: [],
        architecture: ""
      },
      note: { en: "Editable entry, awaiting verification. Nothing is filled in yet.", ar: "مدخل قابل للتعديل، بانتظار التحقق. مفيش أي تفاصيل متسجلة لسه." }
    }
  ],

  /* ------------------------------------------------------------------ stack */
  stack: [
    {
      id: "languages",
      title: { en: "Languages", ar: "اللغات" },
      items: [
        { name: "Dart", ids: ["spyant", "sonic-trace"] },
        { name: "Kotlin", ids: ["smartscale", "aya-voice", "wifi-scanner", "web2app", "dimensions"] },
        { name: "C#", ids: ["geometry-wars", "shadow-run"] },
        { name: "Python", ids: ["aya3d", "sonic-trace"] },
        { name: "JavaScript", ids: ["quotamate", "chess-vision", "x-ray-mirror", "barberly"] },
        { name: "C++ (ESP32)", ids: ["smartscale", "spyant"] }
      ]
    },
    {
      id: "mobile",
      title: { en: "Mobile", ar: "الموبايل" },
      items: [
        { name: "Flutter", ids: ["spyant", "sonic-trace"] },
        { name: "Android", ids: ["ag-studio", "web2app", "dimensions"] },
        { name: "Jetpack Compose", ids: ["wifi-scanner"] },
        { name: "MVVM + Hilt + Room", ids: ["wifi-scanner"] },
        { name: "Capacitor", ids: ["e3raf-nabeak"] },
        { name: "ARCore", ids: ["dimensions"] }
      ]
    },
    {
      id: "backend",
      title: { en: "Backend & web", ar: "الباك إند والويب" },
      items: [
        { name: "Node.js", ids: ["quotamate", "e3raf-nabeak", "aya3d", "remote-link"] },
        { name: "NestJS + Prisma", ids: ["barberly"] },
        { name: "REST APIs", ids: ["quotamate", "e3raf-nabeak", "aya3d"] },
        { name: "SQLite", ids: ["spyant", "e3raf-nabeak"] },
        { name: "PostgreSQL", ids: ["quotamate", "barberly", "remote-link"] },
        { name: "WebRTC", ids: ["remote-link"] }
      ]
    },
    {
      id: "embedded",
      title: { en: "Embedded", ar: "الأنظمة المدمجة" },
      items: [
        { name: "ESP32", ids: ["smartscale", "spyant"] },
        { name: "Arduino C++", ids: ["smartscale"] },
        { name: "HX711 load cell", ids: ["smartscale"] },
        { name: "PN532 NFC", ids: ["spyant"] },
        { name: "UART / BLE / Wi-Fi TCP", ids: ["smartscale", "spyant"] }
      ]
    },
    {
      id: "other",
      title: { en: "Other", ar: "أدوات تانية" },
      items: [
        { name: "Computer graphics algorithms", ids: ["geometry-wars"] },
        { name: "Software rasterization", ids: ["geometry-wars"] },
        { name: "On-device ML", ids: ["aya-voice"] },
        { name: "Stockfish", ids: ["chess-vision"] },
        { name: "Hardware integration", ids: ["smartscale", "spyant"] },
        { name: "SHA-256 evidence hashing", ids: ["sonic-trace"] }
      ]
    }
  ],

  /* --------------------------------------------------------------- timeline */
  timeline: [
    { date: "2026-12-11", ids: ["aya-voice"], en: "AYA VOICE 2.1، offline Arabic speech recognition on the phone", ar: "AYA VOICE 2.1، تعرف صوت عربي على الموبايل بدون إنترنت" },
    { date: "2026-12-09", ids: ["aya3d"], en: "Aya3D، furniture photos into editable 3D models, live", ar: "Aya3D، صور أثاث تتحول لموديلات 3D قابلة للتعديل، ومتاح أونلاين" },
    { date: "2026-12-08", ids: ["e3raf-nabeak"], en: "E3RAF NABEAK، a seerah app where every hadith carries its source", ar: "E3RAF NABEAK، تطبيق سيرة كل حديث فيه بمصدره" },
    { date: "2026-12-04", ids: ["wifi-scanner", "web2app"], en: "WiFi Scanner + WEB2APP، real Wi-Fi analysis, and APKs built on the phone", ar: "WiFi Scanner + WEB2APP، تحليل واي فاي حقيقي، وبناء APK على الموبايل" },
    { date: "2026-12-03", ids: ["geometry-wars", "remote-link"], en: "GEOMETRY WARS + REMOTE LINK، a software rasterizer, and my phone driving my laptop", ar: "GEOMETRY WARS + REMOTE LINK، راستر مكتوب بالسوفتوير، وموبايلي بيدير اللابتوب" },
    { date: "2026-12-01", ids: ["sonic-trace", "smartscale"], en: "SONIC TRACE + SmartScale، audio forensics on device, and an ESP32 load cell", ar: "SONIC TRACE + SmartScale، تحليل صوت على الجهاز، وخلية حمل ESP32" },
    { date: "2026-11-30", ids: ["quotamate", "dimensions"], en: "QuotaMate + DIMENSIONS، a shared package split fairly, and measuring with a camera", ar: "QuotaMate + DIMENSIONS، باقة مشتركة مقسومة بالعدل، وقياس بالكاميرا" },
    { date: "2026-11-29", ids: ["spyant"], en: "SPYANT، a Flutter security companion for an ESP32 field kit", ar: "SPYANT، رفيق أمني بـFlutter لعدة ESP32 الميدانية" },
    { date: "2026-11-28", ids: ["ag-studio", "x-ray-mirror"], en: "AG STUDIO + X-RAY MIRROR، a video editor, and a camera X-ray overlay", ar: "AG STUDIO + X-RAY MIRROR، محرر فيديو، وتأثير أشعة إكس على الكاميرا" },
    { date: "2026-11-27", ids: ["barberly", "chess-vision"], en: "BARBERLY + CHESS VISION AI، booking with approvals, and a board read through the lens", ar: "BARBERLY + CHESS VISION AI، حجز بموافقات، ورقعة شطرنج تتقرأ من الكاميرا" },
    { date: "2026-11-26", ids: ["shadow-run"], en: "SHADOW//RUN، a C# parkour game, three levels", ar: "SHADOW//RUN، لعبة باركور بـC#، ثلاث مراحل" }
  ],

  /* ------------------------------------------------------------- taxonomy */
  /* Nine categories from the catalog brief. A project may sit in several. */
  cats: [
    { id: "all", key: "filter_all" },
    { id: "mobile", key: "cat_mobile" },
    { id: "web", key: "cat_web" },
    { id: "ai", key: "cat_ai" },
    { id: "desktop", key: "cat_desktop" },
    { id: "games", key: "cat_games" },
    { id: "security", key: "cat_security" },
    { id: "embedded", key: "cat_embedded" },
    { id: "academic", key: "cat_academic" }
  ],

  /* Statuses are only the ones a project actually reports. */
  statuses: [
    { id: "all", key: "filter_all" },
    { id: "live", key: "status_live" },
    { id: "done", key: "status_done" },
    { id: "dev", key: "status_dev" },
    { id: "proto", key: "status_proto" },
    { id: "test", key: "status_test" },
    { id: "paused", key: "status_paused" },
    { id: "verify", key: "status_verify" }
  ],

  /* ------------------------------------------------------------------ teams */
  teams: [
    {
      name: "Palimpsest BUF",
      role: { en: "Member", ar: "عضو" },
      body: {
        en: "A cybersecurity and networking team. My security habits come from here: hash the evidence, never invent scan data, never print a confidence score that means nothing.",
        ar: "فريق أمن سيبراني وشبكات. عادات الأمن عندي جاية من هنا: بصمة للدليل، ومفيش بيانات فحص مخترعة، ومفيش نسبة ثقة مالهاش معنى."
      },
      mine: { en: "Team membership.", ar: "عضوية في الفريق." },
      ids: []
    },
    {
      name: "Silotech Crew",
      role: { en: "Team", ar: "فريق" },
      body: {
        en: "The team I worked with on the NASA Challenge 7 project.",
        ar: "الفريق اللي اشتغلت معاه على مشروع تحدي ناسا السابع."
      },
      mine: { en: "Website design on the challenge project.", ar: "تصميم الموقع في مشروع التحدي." },
      ids: ["silo-tech"]
    },
    {
      name: "NASA Challenge 7",
      role: { en: "Participation through Silotech Crew", ar: "مشاركة مع Silotech Crew" },
      body: {
        en: "Challenge participation only. No NASA employment, endorsement or undocumented deliverable is claimed anywhere on this site.",
        ar: "مشاركة في التحدي وبس. مفيش في الموقع أي ادعاء بتوظيف في ناسا، ولا بدعم منها، ولا بمساهمات غير موثقة."
      },
      mine: { en: "Website design.", ar: "تصميم الموقع." },
      ids: ["silo-tech"]
    }
  ],

  /* --------------------------------------------------------------- versions
     Major versions and editions, grouped under the project they belong to so
     they never count as separate entries. Keyed by project id. */
  versions: {
    spyant: [
      {
        label: { en: "Case platform, V8", ar: "منصة القضايا، V8" },
        en: [
          "Every assessment runs inside its own case, an isolated workspace with its own data",
          "Wi-Fi, jamming, sub-GHz, NFC and Bluetooth modules side by side in one case",
          "NFC reader and writer against an ESP32 field kit",
          "Local storage per case, with a scan report for each company and network recorded",
          "Activity log, and copy buttons on every technical value",
          "The existing cybersecurity visual identity kept intact through the change"
        ],
        ar: [
          "كل فحص جوه قضية لوحدها، مساحة عمل معزولة ببياناتها",
          "وحدات واي فاي وتشويش وsub-GHz وNFC وبلوتوث جنب بعض في نفس القضية",
          "قارئ وكاتب NFC على عدة ESP32 الميدانية",
          "تخزين محلي لكل قضية، وتقرير فحص لكل شركة وشبكة بتتسجل",
          "سجل نشاط، وزرار نسخ على كل قيمة تقنية",
          "نفس الهوية البصرية الأمنية محفوظة بعد التغيير"
        ]
      }
    ],
    quotamate: [
      {
        label: { en: "Major update, shared network management", ar: "تحديث كبير، إدارة شبكة مشتركة" },
        en: [
          "Shared quota allocation across the residents",
          "Per-resident quota monitoring, with multiple devices per resident",
          "Full block or speed throttling, enforced by the admin",
          "Emergency data requests",
          "Shared expense management and package prediction",
          "Fair usage mode, anti-bypass protection, live network monitoring",
          "Household activity log"
        ],
        ar: [
          "توزيع الحصة المشتركة على السكان",
          "متابعة استهلاك كل ساكن، وأكتر من جهاز للساكن الواحد",
          "حجب كامل أو تقليل سرعة، والتنفيذ بإيد الأدمن",
          "طلبات بيانات طارئة",
          "إدارة المصاريف المشتركة وتوقع نفاد الباقة",
          "وضع استخدام عادل، وحماية من التحايل، ومراقبة الشبكة مباشرة",
          "سجل نشاط البيت"
        ]
      }
    ],
    "remote-link": [
      {
        label: { en: "Major update, hybrid connection", ar: "تحديث كبير، اتصال هجين" },
        en: [
          "Android controller app and a Windows agent",
          "Hybrid connection: direct when it works, relay as the fallback",
          "Self-hosted server architecture, the user runs it",
          "Multi-device management",
          "Wake-on-LAN from sleep",
          "Remote application and process management",
          "Session and connection management"
        ],
        ar: [
          "تطبيق تحكم على أندرويد ووكيل على ويندوز",
          "اتصال هجين: مباشر لما يشتغل، وريلاي كاحتياطي",
          "سيرفر مستضاف عند المستخدم نفسه",
          "إدارة أكتر من جهاز",
          "تشغيل الجهاز من السكون (Wake-on-LAN)",
          "إدارة التطبيقات والعمليات عن بُعد",
          "إدارة الجلسات والاتصالات"
        ]
      }
    ],
    web2app: [
      {
        label: { en: "Major update, local build pipeline", ar: "تحديث كبير، خط بناء محلي" },
        en: [
          "Website to APK conversion, entirely on the phone",
          "Ordinary websites and PWAs",
          "A local APK build workflow, no server and no cloud build",
          "APK-only export as the default",
          "APK plus source code export",
          "No AAB export option at all"
        ],
        ar: [
          "تحويل الموقع إلى APK على الموبايل نفسه بالكامل",
          "مواقع عادية وPWAs",
          "خط بناء محلي للـAPK، بدون سيرفر وبدون بناء سحابي",
          "تصدير APK فقط كخيار افتراضي",
          "تصدير APK مع الكود المصدري",
          "مفيش خيار AAB خالص"
        ]
      }
    ],
    "wifi-scanner": [
      {
        label: { en: "Major update, analysis and performance", ar: "تحديث كبير، تحليل وأداء" },
        en: [
          "Android Wi-Fi scanning",
          "Network analysis and performance monitoring",
          "Speed-test style performance graph",
          "Technical APK and application analysis"
        ],
        ar: [
          "فحص شبكات الواي فاي على أندرويد",
          "تحليل الشبكات ومتابعة الأداء",
          "رسم بياني للأداء على شكل اختبار سرعة",
          "تحليل تقني للـAPK والتطبيقات"
        ]
      }
    ],
    "geometry-wars": [
      {
        label: { en: "Android Edition", ar: "نسخة أندرويد" },
        en: [
          "Native Android build on .NET 8, sharing GeometryWars.Core with the PC game",
          "The original C# PC build stays Windows Forms with its own software rasterizer, no GPU",
          "Portrait, landscape, automatic orientation, and portrait or landscape lock",
          "Switching orientation mid-game keeps the run alive, nothing restarts",
          "Touch controls, with the original visual identity and game mechanics kept"
        ],
        ar: [
          "بناء أندرويد أصلي على .NET 8 بيشارك GeometryWars.Core مع نسخة الكمبيوتر",
          "نسخة الكمبيوتر الأصلية فضلت C# وWindows Forms براستر مكتوب بالسوفتوير، من غير GPU",
          "طولي، عرضي، توجيه تلقائي، وقفل طولي أو عرضي",
          "تغيير الاتجاه في نص اللعب بيكمل من غير ما الجولة تبدأ من الأول",
          "تحكم باللمس، مع الحفاظ على الهوية البصرية وميكانيكا اللعب الأصلية"
        ]
      }
    ],
    "aya-voice": [
      {
        label: { en: "AYA VOICE 2.4.0", ar: "AYA VOICE 2.4.0" },
        en: [
          "Offline operation, no network needed while counting",
          "Voice-based salawat counting on the phone",
          "Salawat tracking",
          "Manual local backup",
          "Offline restore from that backup",
          "Android implementation"
        ],
        ar: [
          "شغل بدون إنترنت، مش محتاج شبكة وهو بيعد",
          "عدّ الصلاة على النبي بالصوت على الموبايل",
          "متابعة العدّ",
          "نسخة احتياطية محلية بالإيد",
          "استرجاع النسخة الاحتياطية بدون إنترنت",
          "تنفيذ على أندرويد"
        ]
      }
    ]
  }
};

/* --------------------------------------------------------------------------
   Interface strings. Add a key here and use data-i18n="key" in the markup.
   -------------------------------------------------------------------------- */
const I18N = {
  en: {
    dir: "ltr",
    skip: "Skip to content",
    strip_projects: "projects", strip_stacks: "stacks", strip_platforms: "platforms",
    lab_live: "working", lab_soon_tag: "not built yet",

    nav_home: "Home", nav_about: "About", nav_projects: "Projects", nav_stack: "Tech Stack",
    nav_journey: "Journey", nav_lab: "0x Lab", nav_contact: "Contact",
    nav_menu: "Menu", nav_close: "Close menu", nav_expand: "Expand sidebar", nav_collapse: "Collapse sidebar",
    theme_light: "Light mode", theme_dark: "Dark mode", lang_switch: "العربية", lang_label: "Language",
    hero_hello: "Hello, world. I'm", hero_headline_a: "I build software.", hero_headline_b: "I connect ideas to reality.",
    hero_desc: "Software developer and IT student building applications, engineering tools, games, web experiences and hardware-connected systems. My work moves between mobile development, backend engineering, computer graphics, embedded systems and cybersecurity.",
    cta_work: "Explore my work", cta_contact: "Let's collaborate",
    availability_open: "Available for internships & freelance",
    availability_limited: "Limited availability",
    availability_closed: "Not taking new work right now",
    scroll: "Scroll",
    about_meta: "Editorial", about_title: "A technical identity, not a résumé",
    about_p1: "I'm Abdalrahman Gaber, Abdo. I study Information Technology at Luxor University, and I build software the way I learned it: something breaks, you open the editor, you fix it.",
    about_p2: "Most of what I make sits where software meets hardware: Flutter and Kotlin apps that talk to an ESP32 over Wi-Fi or Bluetooth, a load-cell scale that records grip force for physiotherapy, an NFC field kit for security work. The rest is games and tools, a C# shooter where every line is drawn by my own rasterizer, a video editor built because the one I used exported badly, a chess app that reads the board through the camera.",
    about_quote: "I don't just build interfaces. I build systems that actually work.",
    about_p3: "That means the same project can start in Dart and end in C++ on a microcontroller, with a Node service in the middle. I care about the seam between the parts, the protocol, the retry, the thing that fails at 2am, more than about the screenshot.",
    about_p4: "I'm part of Palimpsest BUF, a cybersecurity and networking team, and the security habits show up in how I build: evidence hashing in an audio tool, no fabricated scan data in a Wi-Fi analyzer, no invented confidence scores anywhere.",
    about_team: "Team", about_sig: "Signature", about_focus: "Focus", about_study: "Studying", about_base: "Based in",
    about_focus_v: "Software · hardware · graphics",
    projects_meta: "22 projects", projects_title: "The work",
    projects_lede: "Applications, firmware, games and tools I designed, wrote and tested. Open any of them for what it does, the problem behind it and how far it got.",
    filter_all: "All", cat_android: "Android", cat_web: "Web", cat_backend: "Backend",
    cat_games: "Games", cat_firmware: "Firmware / Embedded", cat_systems: "Systems / Tools",
    view_details: "View details", close: "Close",
    detail_overview: "Overview", detail_problem: "The problem", detail_idea: "The idea",
    detail_features: "What it does", detail_architecture: "Architecture", detail_stack: "Technologies",
    detail_status: "Status", detail_links: "Links", no_links: "No public link for this one yet.",
    status_live: "Live", status_done: "Completed", status_dev: "In development",
    status_proto: "Prototype", status_test: "Awaiting testing", status_paused: "Paused",
    stack_meta: "Technology explorer", stack_title: "The toolkit, and what it built",
    stack_lede: "No percentage bars. Every technology here points at the projects that actually use it, tap one to see them.",
    stack_used_in: "Used in", stack_projects: "projects",
    journey_meta: "Build log", journey_title: "What left the editor",
    journey_lede: "A running record of what was finished, with the projects it produced. Real dates, not a highlight reel.",
    lab_meta: "Experiments", lab_title: "0x Lab",
    lab_lede: "Small things built to understand something: working demos, not screenshots. The two below run here in the page.",
    lab_term_title: "Terminal", lab_term_desc: "A working shell for this site. Try help, whoami, projects, stack, contact.",
    lab_ras_title: "Rasterizer bench", lab_ras_desc: "The Bresenham line and midpoint circle from GEOMETRY WARS, drawing here in the browser on a 2D canvas.",
    lab_ras_draw: "Draw again", lab_ras_note: "Working demo, the same algorithms as the C# renderer, re-implemented in JavaScript.",
    lab_soon_title: "In the workshop",
    lab_soon_desc: "An ESP32 telemetry bench: real board, real sensors, live plots. Not here yet, and not faked, this card appears when it runs.",
    contact_meta: "Contact", contact_title_a: "Have an idea?", contact_title_b: "Let's build it.",
    contact_lede: "Have a project, a technical challenge, or an idea that needs to become reality? Let's talk.",
    contact_copy: "Copy", contact_copied: "Copied", contact_email: "Email me",
    contact_github: "GitHub", contact_linkedin: "LinkedIn", contact_cv: "Download CV",
    contact_pending: "Add your profile URL in data.js", contact_pending_cv: "Add a PDF and set the filename in data.js",
    contact_form_title: "Or write it here",
    contact_form_name: "Name", contact_form_email: "Your email", contact_form_msg: "What are you building?",
    contact_form_send: "Send message",
    contact_form_note: "This form is not connected to a mail service yet, so it cannot send. It validates and shows what it would send, nothing is submitted. Use the email link above until it is wired up.",
    contact_form_err_name: "Add your name", contact_form_err_email: "Add a valid email",
    contact_form_err_msg: "A sentence or two, at least", contact_form_preview: "Would send:",
    footer_built: "Hand-written HTML, CSS and JS, no framework, no build step",
    footer_rights: "All rights reserved",
    statusbar_section: "Section", statusbar_theme: "Theme", statusbar_lang: "Language",
    progress: "Page progress",
    term_hint: "type a command",
    nav_teams: "Teams",
    search_label: "Search projects", search_ph: "Name, technology, platform", search_clear: "Clear search",
    search_empty: "Nothing matches that yet. Try another word, or reset the filters.",
    filter_cat: "Category", filter_status: "Status", filter_reset: "Reset",
    cat_mobile: "Mobile apps", cat_web: "Web platforms", cat_ai: "AI & intelligent systems",
    cat_desktop: "Desktop software", cat_games: "Games & graphics",
    cat_security: "Cybersecurity & networking", cat_embedded: "Embedded & hardware",
    cat_academic: "Academic & experimental", cat_unknown: "To be verified",
    status_verify: "Awaiting verification",
    detail_platform: "Platform", detail_objective: "Problem and objective",
    detail_history: "Development history", detail_versions: "Versions & editions",
    detail_media: "Screenshots & media", detail_github: "Repository", detail_demo: "Live demo",
    not_documented: "Not documented yet",
    no_repo: "No public repository for this one.",
    no_demo: "No public demo yet.",
    media_art: "Conceptual artwork generated for this page. Not an app screenshot.",
    media_none: "No verified screenshots yet.",
    no_history: "No dated milestones recorded for this project yet.",
    no_versions: "No separate versions recorded.",
    teams_meta: "Teams", teams_title: "Who I build with",
    teams_lede: "The teams and challenges I worked in, and exactly which part of the work is mine. Team-wide work is never presented as my own.",
    teams_role: "Role", teams_mine: "My documented part", teams_project: "Project",
    boot_loading: "Loading", note_generic: "Note",
    note_verify: "Awaiting verification. This entry stays open until the details are confirmed.",
    view_all: "All projects"
  },
  ar: {
    dir: "rtl",
    skip: "تخطى للمحتوى",
    strip_projects: "مشروع", strip_stacks: "مجموعات تقنيات", strip_platforms: "منصات",
    lab_live: "شغال", lab_soon_tag: "لسه مش مبني",

    nav_home: "الرئيسية", nav_about: "عني", nav_projects: "المشاريع", nav_stack: "التقنيات",
    nav_journey: "المسار", nav_lab: "معمل 0x", nav_contact: "تواصل",
    nav_menu: "القائمة", nav_close: "اقفل القائمة", nav_expand: "وسّع الشريط", nav_collapse: "اضم الشريط",
    theme_light: "الوضع الفاتح", theme_dark: "الوضع الداكن", lang_switch: "English", lang_label: "اللغة",
    hero_hello: "أهلًا يا عالم، أنا", hero_headline_a: "أنا ببني سوفتوير.", hero_headline_b: "وبوصّل الأفكار بالواقع.",
    hero_desc: "مطور سوفتوير وطالب تكنولوجيا المعلومات، ببني تطبيقات وأدوات هندسية وألعاب وتجارب ويب وأنظمة متصلة بهاردوير. شغلي بيتحرك بين تطوير الموبايل، والباك إند، وجرافيكس الكمبيوتر، والأنظمة المدمجة، والأمن السيبراني.",
    cta_work: "اتفرج على شغلي", cta_contact: "خلينا نتعاون",
    availability_open: "متاح للتدريب والعمل الحر",
    availability_limited: "متاح بشكل محدود",
    availability_closed: "مش باخد شغل جديد حاليًا",
    scroll: "انزل",
    about_meta: "تحريري", about_title: "هوية تقنية، مش سيرة ذاتية",
    about_p1: "أنا عبدالرحمن جابر، عبده. بدرس تكنولوجيا المعلومات في جامعة الأقصر، وببني السوفتوير بالطريقة اللي اتعلمتها: حاجة بتتكسر، تفتح الإديتور، تصلحها.",
    about_p2: "معظم اللي بعمله قاعد على الحد الفاصل بين السوفتوير والهاردوير: تطبيقات Flutter وKotlin بتتكلم مع ESP32 على واي فاي أو بلوتوث، وميزان بخلية حمل بيسجل قوة القبضة للعلاج الطبيعي، وعدة NFC للعمل الأمني. والباقي ألعاب وأدوات، لعبة C# كل خط فيها مرسوم بالراستر بتاعي، ومحرر فيديو عملته لأن اللي بستخدمه بيصدّر جودة أقل، وتطبيق شطرنج بيقرأ الرقعة من الكاميرا.",
    about_quote: "أنا مش ببني واجهات وبس. أنا ببني أنظمة بتشتغل فعلًا.",
    about_p3: "ده معناه إن نفس المشروع يبدأ بـDart وينتهي بـC++ على متحكم، وفي النص خدمة Node. بيهمني الحد الفاصل بين الأجزاء، البروتوكول، وإعادة المحاولة، والحاجة اللي بتفشل الساعة 2 بالليل، أكتر من الصورة النهائية.",
    about_p4: "أنا جزء من Palimpsest BUF، فريق أمن سيبراني وشبكات، وعادات الأمن باينة في طريقة بنائي: بصمة أدلة في أداة صوت، ومفيش بيانات فحص مخترعة في محلل واي فاي، ومفيش نسب ثقة مختلقة في أي حتة.",
    about_team: "الفريق", about_sig: "التوقيع", about_focus: "التركيز", about_study: "الدراسة", about_base: "المكان",
    about_focus_v: "سوفتوير · هاردوير · جرافيكس",
    projects_meta: "22 مشروع", projects_title: "الشغل",
    projects_lede: "تطبيقات وفيرموير وألعاب وأدوات صممتها وكتبتها وجربتها. افتح أي واحد تعرف بيعمل إيه، والمشكلة اللي وراه، ووصل لفين.",
    filter_all: "الكل", cat_android: "أندرويد", cat_web: "ويب", cat_backend: "باك إند",
    cat_games: "ألعاب", cat_firmware: "فيرموير / مدمج", cat_systems: "أنظمة / أدوات",
    view_details: "التفاصيل", close: "اقفل",
    detail_overview: "نظرة عامة", detail_problem: "المشكلة", detail_idea: "الفكرة",
    detail_features: "بيعمل إيه", detail_architecture: "المعمارية", detail_stack: "التقنيات",
    detail_status: "الحالة", detail_links: "روابط", no_links: "مفيش رابط عام للمشروع ده لحد الآن.",
    status_live: "متاح أونلاين", status_done: "مكتمل", status_dev: "قيد التطوير",
    status_proto: "نموذج أولي", status_test: "في انتظار التجربة", status_paused: "متوقف مؤقتًا",
    stack_meta: "مستكشف التقنيات", stack_title: "العدة، وهي بنت إيه",
    stack_lede: "مفيش نسب مئوية. كل تقنية هنا بتشاور على المشاريع اللي استخدمتها فعلًا، دوس على واحدة تشوفها.",
    stack_used_in: "استُخدمت في", stack_projects: "مشاريع",
    journey_meta: "سجل البناء", journey_title: "اللي خرج من الإديتور",
    journey_lede: "سجل مستمر للي اتعمل، بالمشاريع اللي طلعت منه. تواريخ حقيقية، مش ريل مختارات.",
    lab_meta: "تجارب", lab_title: "معمل 0x",
    lab_lede: "حاجات صغيرة اتعملت عشان أفهم حاجة: ديموهات شغالة، مش صور. الاتنين اللي تحت بيشتغلوا هنا في الصفحة.",
    lab_term_title: "التيرمنال", lab_term_desc: "شل شغال للموقع ده. جرب help أو whoami أو projects أو stack أو contact.",
    lab_ras_title: "بنش الراستر", lab_ras_desc: "خط Bresenham ودائرة النقطة الوسطى من GEOMETRY WARS، بيرسموا هنا في المتصفح على كانفس.",
    lab_ras_draw: "ارسم تاني", lab_ras_note: "ديمو شغال، نفس خوارزميات محرك C#، أعيدت كتابتها بـJavaScript.",
    lab_soon_title: "في الورشة",
    lab_soon_desc: "بنش تيليمتري ESP32: لوحة حقيقية وحساسات حقيقية ورسومات مباشرة. مش موجود هنا لسه، ومش هنقول إنه شغال، الكارت ده هيظهر لما يشتغل.",
    contact_meta: "تواصل", contact_title_a: "عندك فكرة؟", contact_title_b: "خلينا نبنيها.",
    contact_lede: "عندك مشروع، أو تحدي تقني، أو فكرة محتاجة تتحول لواقع؟ كلمني.",
    contact_copy: "انسخ", contact_copied: "اتنسخ", contact_email: "ابعت إيميل",
    contact_github: "جيتهاب", contact_linkedin: "لينكدإن", contact_cv: "حمّل السيرة",
    contact_pending: "ضيف رابط حسابك في data.js", contact_pending_cv: "ضيف ملف PDF واكتب اسمه في data.js",
    contact_form_title: "أو اكتبها هنا",
    contact_form_name: "الاسم", contact_form_email: "إيميلك", contact_form_msg: "بتبني إيه؟",
    contact_form_send: "ابعت الرسالة",
    contact_form_note: "الفورم ده مش متوصل بخدمة إيميل لحد الآن، فمش بيبعت فعلًا. بيتحقق من البيانات ويوريك اللي هيتبعت، من غير أي إرسال. استخدم رابط الإيميل فوق لحد ما يتوصل.",
    contact_form_err_name: "اكتب اسمك", contact_form_err_email: "اكتب إيميل صحيح",
    contact_form_err_msg: "جملة أو اتنين على الأقل", contact_form_preview: "هيتبعت:",
    footer_built: "HTML وCSS وJS مكتوبين بالإيد، من غير فريموورك ولا بناء",
    footer_rights: "كل الحقوق محفوظة",
    statusbar_section: "القسم", statusbar_theme: "الثيم", statusbar_lang: "اللغة",
    progress: "تقدم الصفحة",
    term_hint: "اكتب أمر",
    nav_teams: "الفرق",
    search_label: "ابحث في المشاريع", search_ph: "الاسم، التقنية، المنصة", search_clear: "امسح البحث",
    search_empty: "مفيش نتائج مطابقة. جرب كلمة تانية أو امسح الفلاتر.",
    filter_cat: "التصنيف", filter_status: "الحالة", filter_reset: "امسح الفلاتر",
    cat_mobile: "تطبيقات موبايل", cat_web: "منصات ويب", cat_ai: "ذكاء اصطناعي وأنظمة ذكية",
    cat_desktop: "برامج سطح المكتب", cat_games: "ألعاب وجرافيكس",
    cat_security: "أمن سيبراني وشبكات", cat_embedded: "أنظمة مدمجة وهاردوير",
    cat_academic: "أكاديمي وتجريبي", cat_unknown: "قيد التحقق",
    status_verify: "بانتظار التحقق",
    detail_platform: "المنصة", detail_objective: "المشكلة والهدف",
    detail_history: "تاريخ التطوير", detail_versions: "الإصدارات والنسخ",
    detail_media: "الصور والوسائط", detail_github: "المستودع", detail_demo: "ديمو مباشر",
    not_documented: "لسه مش موثّق",
    no_repo: "مفيش مستودع عام للمشروع ده.",
    no_demo: "مفيش ديمو مباشر لحد الآن.",
    media_art: "رسم توضيحي معمول للصفحة دي، مش صورة من التطبيق.",
    media_none: "مفيش صور موثقة لحد الآن.",
    no_history: "مفيش محطات بتاريخ مسجل للمشروع ده لحد الآن.",
    no_versions: "مفيش إصدارات منفصلة متسجلة.",
    teams_meta: "الفرق", teams_title: "مع مين ببني",
    teams_lede: "الفرق والتحديات اللي اشتغلت فيها، والجزء اللي هو شغلي بالظبط. شغل الفريق كله مبيتعرضش على إنه شغلي.",
    teams_role: "الدور", teams_mine: "الجزء الموثق", teams_project: "المشروع",
    boot_loading: "بيحمّل", note_generic: "ملاحظة",
    note_verify: "بانتظار التحقق. المدخل ده بيفضل مفتوح لحد ما التفاصيل تتأكد.",
    view_all: "كل المشاريع"
  }
};
