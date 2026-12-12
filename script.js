// =========================================================================
    // Default Seed Data & Application State
    // =========================================================================
    const DEFAULT_DAILY_MESSAGE = `«إن الله لا يضيع أجر من أحسن عملاً.. اجتهد واستعن بالله، فكل دقيقة تدرسها تقربك من حلمك ومستقبلك المشرق!»`;
    const DEFAULT_DAILY_REMINDER = `حافظ على أذكار الصباح والمساء وابدأ يومك بالاستعانة بالله`;

    const INITIAL_ROOMS = [
      { id: 1, name: `غرفة 1`, track: `عام`, desc: `مذاكرة صامتة وتركيز عميق (بومودورو ٥٠/١٠)`, students: 0, capacity: 30 },
      { id: 2, name: `غرفة 2`, track: `علمي`, desc: `شعبة علمي علوم — مراجعة الأحياء والجيولوجيا`, students: 0, capacity: 25 },
      { id: 3, name: `غرفة 3`, track: `علمي`, desc: `شعبة علمي رياضة — حل مسائل التفاضل والتكامل`, students: 0, capacity: 25 },
      { id: 4, name: `غرفة 4`, track: `أدبي`, desc: `الشعبة الأدبية — مراجعة التاريخ والجغرافيا`, students: 0, capacity: 25 },
      { id: 5, name: `غرفة 5`, track: `علمي`, desc: `معسكر الفيزياء الحديثة والكهربية`, students: 0, capacity: 30 },
      { id: 6, name: `غرفة 6`, track: `علمي`, desc: `الكيمياء العضوية والتحليل الكيميائي`, students: 0, capacity: 25 },
      { id: 7, name: `غرفة 7`, track: `عام`, desc: `تحدي اللغة العربية — النحو والبلاغة`, students: 0, capacity: 30 },
      { id: 8, name: `غرفة 8`, track: `عام`, desc: `اللغات الأجنبية (إنجليزي / فرنسي / ألماني)`, students: 0, capacity: 25 },
      { id: 9, name: `غرفة 9`, track: `أدبي`, desc: `الفلسفة والمنطق وعلم النفس والاجتماع`, students: 0, capacity: 25 },
      { id: 10, name: `غرفة 10`, track: `عام`, desc: `غرفة حل الامتحانات الشاملة (بابل شيت)`, students: 0, capacity: 30 },
      { id: 11, name: `غرفة 11`, track: `علمي`, desc: `مذاكرة الفجر والمراجعة المبكرة`, students: 0, capacity: 20 },
      { id: 12, name: `غرفة 12`, track: `عام`, desc: `غرفة إنجاز الواجبات المتراكمة`, students: 0, capacity: 25 },
      { id: 13, name: `غرفة 13`, track: `أدبي`, desc: `تلخيص الخرائط والشخصيات التاريخية`, students: 0, capacity: 20 },
      { id: 14, name: `غرفة 14`, track: `علمي`, desc: `الديناميكا والاستاتيكا — حل بنوك الأسئلة`, students: 0, capacity: 20 },
      { id: 15, name: `غرفة 15`, track: `عام`, desc: `غرفة الهدوء التام — سبرينت ٣ ساعات متواصلة`, students: 0, capacity: 20 }
    ];

    const PRAYER_SCHEDULE = [
      { name: `الفجر`, time: `0:15 ص`, status: `الصلاة القادمة` },
      { name: `الشروق`, time: `06:34 ص`, status: `قادمة` },
      { name: `الظهر`, time: `11:51 ص`, status: `قادمة` },
      { name: `العصر`, time: `02:38 م`, status: `قادمة` },
      { name: `المغرب`, time: `04:56 م`, status: `قادمة` },
      { name: `العشاء`, time: `06:18 م`, status: `قادمة` }
    ];

    const ADHKAR_DATA = {
      study: [
        { id: `s1`, title: `دعاء قبل المذاكرة`, text: `اللهم إني أسألك فهم النبيين، وحفظ المرسلين، والملائكة المقربين، اللهم اجعل ألسنتنا عامرة بذكرك، وقلوبنا بخشيتك، وأسرارنا بطاعتك، إنك على كل شيء قدير.`, target: 1 },
        { id: `s2`, title: `دعاء التيسير عند الصعوبة`, text: `اللهم لا سهل إلا ما جعلته سهلاً، وأنت تجعل الحزن إذا شئت سهلاً، اللهم افتح عليّ فتوح العارفين بحكمتك.`, target: 3 },
        { id: `s3`, title: `دعاء عند نسيان المعلومة`, text: `اللهم يا جامع الناس ليوم لا ريب فيه اجمع عليّ ضالتي، وردّ إليّ ما نسيت عند حاجتي إليه.`, target: 3 },
        { id: `s4`, title: `دعاء بعد الانتهاء من المذاكرة`, text: `اللهم إني أستودعك ما قرأت وما حفظت وما تعلمت، فردّه عند حاجتي إليه، إنك على كل شيء قدير، حسبنا الله ونعم الوكيل.`, target: 1 }
      ],
      morning: [
        { id: `m1`, title: `سيد الاستغفار`, text: `اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك عليّ، وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت.`, target: 1 },
        { id: `m2`, title: `أصبحنا وأصبح الملك لله`, text: `أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير، رب أسألك خير ما في هذا اليوم وخير ما بعده.`, target: 1 },
        { id: `m3`, title: `حسبي الله`, text: `حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم.`, target: 7 },
        { id: `m4`, title: `بسم الله الذي لا يضر مع اسمه شيء`, text: `بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم.`, target: 3 }
      ],
      evening: [
        { id: `e1`, title: `أمسينا وأمسى الملك لله`, text: `أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.`, target: 1 },
        { id: `e2`, title: `التحصين المسائي`, text: `أعوذ بكلمات الله التامات من شر ما خلق.`, target: 3 },
        { id: `e3`, title: `الرضا والتسليم`, text: `رضيت بالله رباً، وبالإسلام ديناً، وبمحمد صلى الله عليه وسلم نبياً.`, target: 3 },
        { id: `e4`, title: `يا حي يا قيوم`, text: `يا حي يا قيوم برحمتك أستغيث أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين.`, target: 1 }
      ]
    };

    const KAHF_SECTIONS = [
      {
        id: 0,
        title: `المقطع ١: فاتحة السورة وقصة أصحاب الكهف`,
        verses: `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ الَّذِي أَنزَلَ عَلَىٰ عَبْدِهِ الْكِتَابَ وَلَمْ يَجْعَل لَّهُ عِوَجًا ۜ ۝ قَيِّمًا لِّيُنذِرَ بَأْسًا شَدِيدًا مِّن لَّدُنْهُ وَيُبَشِّرَ الْمُؤْمِنِينَ الَّذِينَ يَعْمَلُونَ الصَّالِحَاتِ أَنَّ لَهُمْ أَجْرًا حَسَنًا ۝ ... إِذْ أَوَى الْفِتْيَةُ إِلَى الْكَهْفِ فَقَالُوا رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا ۝`
      },
      {
        id: 1,
        title: `المقطع ٢: الصبر مع الصالحين ومثل الجنتين`,
        verses: `وَاصْبِرْ نَفْسَكَ مَعَ الَّذِينَ يَدْعُونَ رَبَّهُم بِالْغَدَاةِ وَالْعَشِيِّ يُرِيدُونَ وَجْهَهُ ۖ وَلَا تَعْدُ عَيْنَاكَ عَنْهُمْ تُرِيدُ زِينَةَ الْحَيَاةِ الدُّنْيَا ۖ ... وَاضْرِبْ لَهُم مَّثَلَ الْحَيَاةِ الدُّنْيَا كَمَاءٍ أَنزَلْنَاهُ مِنَ السَّمَاءِ فَاخْتَلَطَ بِهِ نَبَاتُ الْأَرْضِ فَأَصْبَحَ هَشِيمًا تَذْرُوهُ الرِّيَاحُ ۗ وَكَانَ اللَّهُ عَلَىٰ كُلِّ شَيْءٍ مُّقْتَدِرًا ۝`
      },
      {
        id: 2,
        title: `المقطع ٣: رحلة موسى عليه السلام والخضر`,
        verses: `وَإِذْ قَالَ مُوسَىٰ لِفَتَاهُ لَا أَبْرَحُ حَتَّىٰ أَبْلُغَ مَجْمَعَ الْبَحْرَيْنِ أَوْ أَمْضِيَ حُقُبًا ۝ ... قَالَ لَهُ مُوسَىٰ هَلْ أَتَّبِعُكَ عَلَىٰ أَن تُعَلِّمَنِ مِمَّا عُلِّمْتَ رُشْدًا ۝ قَالَ إِنَّكَ لَن تَسْتَطِيعَ مَعِيَ صَبْرًا ۝ وَكَيْفَ تَصْبِرُ عَلَىٰ مَا لَمْ تُحِطْ بِهِ خُبْرًا ۝`
      },
      {
        id: 3,
        title: `المقطع ٤: ذو القرنين وخاتمة السورة`,
        verses: `وَيَسْأَلُونَكَ عَن ذِي الْقَرْنَيْنِ ۖ قُلْ سَأَتْلُو عَلَيْكُم مِّنْهُ ذِكْرًا ۝ إِنَّا مَكَّنَّا لَهُ فِي الْأَرْضِ وَآتَيْنَاهُ مِن كُلِّ شَيْءٍ سَبَبًا ۝ ... قُل لَّوْ كَانَ الْبَحْرُ مِدَادًا لِّكَلِمَاتِ رَبِّي لَنَفِدَ الْبَحْرُ قَبْلَ أَن تَنفَدَ كَلِمَاتُ رَبِّي وَلَوْ جِئْنَا بِمِثْلِهِ مَدَدًا ۝ قُلْ إِنَّمَا أَنَا بَشَرٌ مِّثْلُكُمْ يُوحَىٰ إِلَيَّ أَنَّمَا إِلَٰهُكُمْ إِلَٰهٌ وَاحِدٌ ۖ فَمَن كَانَ يَرْجُو لِقَاءَ رَبِّهِ فَلْيَعْمَلْ عَمَلًا صَالِحًا وَلَا يُشْرِكْ بِعِبَادَةِ رَبِّهِ أَحَدًا ۝`
      }
    ];

    const INITIAL_LEADERBOARD = [];

    const INITIAL_POSTS = [
      {
        id: `p1`,
        author: `مريم محمود`,
        subject: `الفيزياء`,
        time: `منذ ساعتين`,
        body: `يا شباب في الفصل الثالث (الحث الكهرومغناطيسي)، إزاي نفرق بسرعة بين قاعدة لينز وقاعدة فلمنج لليد اليمنى في المسائل المرسومة؟`,
        likes: 14,
        replies: [
          { author: `د. يحيى محمود`, text: `فلمنج لليد اليمنى لتحديد اتجاه التيار المستحث في سلك مستقيم يتحرك في مجال، أما قاعدة لينز فهي لتحديد اتجاه التيار المستحث في ملف يتغير الفيض خلاله بحيث يعاكس التغير المسبب له.` }
        ]
      },
      {
        id: `p2`,
        author: `يوسف طارق`,
        subject: `نصائح المذاكرة`,
        time: `منذ ٥ ساعات`,
        body: `تجربتي مع غرف التركيز هنا فرقت جداً: بكتب ٣ مهام فقط في قائمة «ما تريد إنجازه اليوم» وأدخل غرفة ١٠ بنظام ٥٠ دقيقة تركيز، خلصت ضعف كميتي المعتادة!`,
        likes: 23,
        replies: []
      },
      {
        id: `p3`,
        author: `أحمد عبد الرحمن`,
        subject: `الكيمياء`,
        time: `أمس`,
        body: `ملخص سريع للتمييز بين الألكانات والألكينات: ماء البروم الأحمر يزول لونه مع الألكين والالكاين ولا يتأثر بالألكان.`,
        likes: 19,
        replies: []
      }
    ];

    const INITIAL_SCHEDULE = [
      { id: `sc1`, day: `السبت`, time: `05:00 مساءً`, title: `محاضرة الفيزياء — التيار المتردد`, type: `محاضرة مباشرة`, done: false, custom: false },
      { id: `sc2`, day: `الأحد`, time: `07:00 مساءً`, title: `حل نموذج شامل لغة عربية (بلاغة ونحو)`, type: `تطبيق عملي`, done: false, custom: false },
      { id: `sc3`, day: `الإثنين`, time: `06:00 مساءً`, title: `الكيمياء العضوية — تسمية الألكينات`, type: `محاضرة مسجلة`, done: true, custom: false },
      { id: `sc4`, day: `الثلاثاء`, time: `08:00 مساءً`, title: `مراجعة الأحياء — الدعامة والحركة`, type: `مراجعة`, done: false, custom: false },
      { id: `sc5`, day: `الأربعاء`, time: `05:30 مساءً`, title: `تقييم أسبوعي وامتحان إلكتروني`, type: `امتحان`, done: false, custom: false },
      { id: `sc6`, day: `الخميس`, time: `04:00 عصراً`, title: `تجميع الملاحظات وتثبيت القوانين`, type: `مذاكرة فردية`, done: false, custom: false },
      { id: `sc7`, day: `الجمعة`, time: `10:00 صباحاً`, title: `قراءة سورة الكهف + تعويض المتراكم`, type: `خطة أسبوعية`, done: false, custom: false }
    ];

    const INITIAL_OMITTED = [
      { id: `o1`, subject: `اللغة العربية`, topic: `بعض النصوص الإثرائية نهاية الوحدات`, detail: `غير مقررة بالامتحان — مخصصة للقراءة الحرة فقط.`, status: `للاطلاع فقط` },
      { id: `o2`, subject: `الفيزياء`, topic: `ملحقات الإثراء العلمي في الفصل الثامن (البوابات المتقدمة الإضافية)`, detail: `المقرر الأساسي هو البوابات المنطقية القياسية AND / OR / NOT.`, status: `للاطلاع فقط` },
      { id: `o3`, subject: `الكيمياء`, topic: `تطبيقات صناعية إضافية خارج نواتج التعلم (الباب الرابع)`, detail: `يرجى الاكتفاء بالمعادلات المقررة بالكتاب المدرسي.`, status: `ملغي بالكامل` },
      { id: `o4`, subject: `الأحياء`, topic: `فقرات المعلومات الإثرائية في المناعة والـ DNA`, detail: `غير مطالَب بها الطالب في أسئلة الاختيار من متعدد.`, status: `للاطلاع فقط` },
      { id: `o5`, subject: `التاريخ`, topic: `تفاصيل الجداول الإحصائية الفرعية بالفصل السابع`, detail: `التركيز على الأحداث والمعاهدات والنتائج السياسية.`, status: `للاطلاع فقط` },
      { id: `o6`, subject: `الرياضيات`, topic: `الإثباتات الطويلة للنظريات بدون تطبيقات حسابية`, detail: `الامتحان يركز على استخدام القوانين في حل المسائل.`, status: `ملغي بالكامل` }
    ];

    const INITIAL_LECTURES = [
      { id: `l1`, subject: `الفيزياء`, title: `قوانين كيرشوف وتحليل الدوائر الكهربية`, duration: `٥٨ دقيقة`, notes: `تطبيق قانون حفظ الشحنة عند العقدة وحفظ الطاقة في المسار المغلق مع مراعاة إشارات القوة الدافعة.`, completed: true },
      { id: `l2`, subject: `الفيزياء`, title: `التأثير المغناطيسي للتيار — السلك والملف الدائري`, duration: `٦٤ دقيقة`, notes: `حساب كثافة الفيض المغناطيسي وتحديد نقطة التعادل بين سلكين متوازيين.`, completed: false },
      { id: `l3`, subject: `الكيمياء`, title: `الحديد وأكاسيده وسبائكه (الباب الأول)`, duration: `٥٢ دقيقة`, notes: `تفاعلات الأكسدة والاختزال لأكاسيد الحديد باختلاف درجات الحرارة، وأنواع السبائك البينية والاستبدالبة والإنترفلزية.`, completed: true },
      { id: `l4`, subject: `اللغة العربية`, title: `الممنوع من الصرف وحالات الجر`, duration: `٤٥ دقيقة`, notes: `يجر الممنوع من الصرف بالفتحة نيابة عن الكسرة إذا خلا من (أل) والإضافة.`, completed: false },
      { id: `l5`, subject: `الأحياء`, title: `التنسيق الهرموني في الكائنات الحية`, duration: `٦٠ دقيقة`, notes: `دور الغدة النخامية كمايسترو للغدد الصماء وآلية التغذية الراجعة السلبية.`, completed: false },
      { id: `l6`, subject: `الرياضيات`, title: `التفاضل — القيم العظمى والصغرى المحلية والمطلقة`, duration: `٧٠ دقيقة`, notes: `إيجاد النقط الحرجة وفحص إشارة المشتقة الأولى والمشتقة الثانية.`, completed: false }
    ];

    const EXAMS_BANK = [
      {
        id: `ex1`,
        subject: `الفيزياء`,
        title: `اختبار سريع: الكهربية والمقاومات`,
        durationText: `١٠ دقائق`,
        questions: [
          { q: `عند مضاعفة طول سلك موصل مع ثبوت مساحة مقطعه ونوع مادته، فإن مقاومته النوعية:`, options: [`تزداد للضعف`, `تقل للنصف`, `تظل ثابتة`, `تزداد أربع مرات`], correct: 2, exp: `المقاومة النوعية خاصية فيزيائية للمادة تتوقف على نوع المادة ودرجة الحرارة فقط.` },
          { q: `توصل الأجهزة المنزلية في المنازل على:`, options: [`التوالي لتقليل التيار`, `التوازي ليظل فرق الجهد ثابتاً`, `التوالي ثم التوازي`, `التوازي لزيادة المقاومة الكلية`], correct: 1, exp: `التوصيل على التوازي يجعل كل جهاز يعمل على نفس فرق جهد المصدر، وإذا تعطل جهاز لا تتوقف باقي الأجهزة.` },
          { q: `وحدة قياس شدة التيار الكهربي هي:`, options: [`الفولت`, `الأوم`, `الأمبير`, `الواط`], correct: 2, exp: `تقاس شدة التيار بوحدة الأمبير (كولوم / ثانية).` }
        ]
      },
      {
        id: `ex2`,
        subject: `اللغة العربية`,
        title: `تدريب النحو: الوحدة الأولى والثانية`,
        durationText: `١٠ دقائق`,
        questions: [
          { q: `«الطالبُ المجتهدُ محمودٌ سلوكُه» — إعراب كلمة (سلوكُه):`, options: [`فاعل مرفوع`, `نائب فاعل مرفوع`, `مفعول به منصوب`, `مبتدأ ثانٍ`], correct: 1, exp: `(محمود) اسم مفعول عامل، وما بعده يعرب نائب فاعل مرفوع.` },
          { q: `الهمزة في كلمة (استغفار) همزة:`, options: [`قطع لأنها مصدر رباعي`, `وصل لأنها مصدر سداسي`, `قطع لأنها مصدر ثلاثي`, `وصل لأنها مصدر خماسي`], correct: 1, exp: `مصدر الفعل السداسي (استغفر — استغفار) همزته همزة وصل دائماً.` },
          { q: `نوع الأسلوب في «ما أجملَ الاجتهادَ!»:`, options: [`مدح`, `تعجب قياسي`, `تفضيل`, `اختصاص`], correct: 1, exp: `صيغة (ما أفعلَ) من صيغ التعجب القياسية.` }
        ]
      },
      {
        id: `ex3`,
        subject: `الكيمياء`,
        title: `اختبار العناصر الانتقالية (الباب الأول)`,
        durationText: `٨ دقائق`,
        questions: [
          { q: `تقع العناصر الانتقالية الرئيسية في وسط الجدول الدوري وتبدأ من الدورة:`, options: [`الثالثة`, `الرابعة`, `الخامسة`, `السادسة`], correct: 1, exp: `تبدأ السلسلة الانتقالية الأولى بعنصر السكانديوم في الدورة الرابعة.` },
          { q: `أكثر حالات التأكسد شيوعاً لعناصر السلسلة الانتقالية الأولى هي:`, options: [`+1`, `+2`, `+5`, `+7`], correct: 1, exp: `تفقد معظم العناصر الانتقالية إلكتروني المستوى الفرعي 4s لتعطي حالة التأكسد +2.` }
        ]
      }
    ];

    function buildDefaultState() {
      return {
        currentChannel: `home`,
        dailyMessage: DEFAULT_DAILY_MESSAGE,
        dailyReminder: DEFAULT_DAILY_REMINDER,
        joinedRoomId: null,
        todos: [
          { id: `t1`, title: `مراجعة قوانين الفصل الأول في الفيزياء`, subject: `الفيزياء`, done: false },
          { id: `t2`, title: `حل ٢٠ سؤال نحو على المشتقات`, subject: `اللغة العربية`, done: true }
        ],
        timerMinutesCompleted: 0,
        timerSessionsCompleted: 0,
        adhkarProgress: {},
        tasbeehCount: 0,
        tasbeehPhrase: `سبحان الله`,
        posts: JSON.parse(JSON.stringify(INITIAL_POSTS)),
        schedule: JSON.parse(JSON.stringify(INITIAL_SCHEDULE)),
        omitted: JSON.parse(JSON.stringify(INITIAL_OMITTED)),
        lectures: JSON.parse(JSON.stringify(INITIAL_LECTURES)),
        wirdPage: 1,
        wirdTarget: 4,
        wirdStreak: 1,
        kahfSectionIndex: 0,
        kahfReadSections: [],
        examScores: {},
        userBonusPoints: 0,
        quranFontSizePx: 23
      };
    }

    let appState = buildDefaultState();
    let currentTodoFilter = `all`;
    let currentRoomFilter = `all`;
    let currentAdhkarCategory = `study`;
    let currentCommunityFilter = `all`;
    let currentScheduleDay = `all`;
    let activeExamId = null;

    // Timer & Audio State
    let timerDurationSec = 25 * 60;
    let timerRemainingSec = 25 * 60;
    let timerInterval = null;
    let timerRunning = false;
    let roomSessionSeconds = 0;
    let roomClockInterval = null;
    let audioCtx = null;
    let ambientSource = null;
    let ambientActive = false;
    let doctorChartInstance = null;

    // =========================================================================
    // Persistence Helpers (notebookAppApi)
    // =========================================================================
    async function persistState() {
      try {
        if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === `function`) {
          await window.notebookAppApi.setAppState(appState);
        }
      } catch (err) {
        // Silent safe guard inside sandbox
      }
    }

    async function loadPersistedState() {
      try {
        if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === `function`) {
          const saved = await window.notebookAppApi.getAppState();
          if (saved && typeof saved === `object`) {
            appState = Object.assign(buildDefaultState(), saved);
          }
        }
      } catch (err) {
        appState = buildDefaultState();
      }
    }

    // =========================================================================
    // UI Helpers
    // =========================================================================
    function showToast(message) {
      const box = document.getElementById(`status-toast`);
      const text = document.getElementById(`status-toast-text`);
      if (!box || !text) return;
      text.textContent = message;
      box.classList.add(`is-shown`);
    }

    function hideToast() {
      const box = document.getElementById(`status-toast`);
      if (box) box.classList.remove(`is-shown`);
    }

    function refreshIcons() {
      if (window.lucide && typeof window.lucide.createIcons === `function`) {
        window.lucide.createIcons();
      }
    }

    function getCssToken(name) {
      return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, `&amp;`)
        .replace(/</g, `&lt;`)
        .replace(/>/g, `&gt;`)
        .replace(/"/g, `&quot;`)
        .replace(/'/g, `&#39;`);
    }

    // =========================================================================
    // Channel Navigation
    // =========================================================================
    function switchChannel(channelId) {
      appState.currentChannel = channelId;
      const views = document.querySelectorAll(`.channel-view`);
      views.forEach((view) => {
        if (view.id === `channel-${channelId}`) {
          view.classList.add(`is-visible`);
        } else {
          view.classList.remove(`is-visible`);
        }
      });

      const buttons = document.querySelectorAll(`.channel-btn`);
      buttons.forEach((btn) => {
        if (btn.getAttribute(`data-channel`) === channelId) {
          btn.classList.add(`is-active`);
        } else {
          btn.classList.remove(`is-active`);
        }
      });

      if (channelId === `doctor`) {
        renderDoctorAnalyticsChart();
      }

      persistState();
      window.scrollTo({ top: 0, behavior: `smooth` });
    }

    // =========================================================================
    // Home Rendering & Prayer Countdown
    // =========================================================================
    function renderHome() {
      const msgEl = document.getElementById(`home-daily-message`);
      const remEl = document.getElementById(`header-daily-reminder`);
      if (msgEl) msgEl.textContent = appState.dailyMessage;
      if (remEl) remEl.textContent = appState.dailyReminder;

      const docMsg = document.getElementById(`doc-daily-message`);
      const docRem = document.getElementById(`doc-daily-reminder`);
      if (docMsg && document.activeElement !== docMsg) docMsg.value = appState.dailyMessage;
      if (docRem && document.activeElement !== docRem) docRem.value = appState.dailyReminder;

      const totalRoomStudents = INITIAL_ROOMS.reduce((sum, r) => sum + r.students + (appState.joinedRoomId === r.id ? 1 : 0), 0);
      const activeCountEl = document.getElementById(`home-active-students-count`);
      if (activeCountEl) activeCountEl.textContent = String(totalRoomStudents);

      const minEl = document.getElementById(`home-kpi-minutes`);
      if (minEl) minEl.textContent = String(appState.timerMinutesCompleted);

      const doneTasks = appState.todos.filter((t) => t.done).length;
      const tasksEl = document.getElementById(`home-kpi-tasks`);
      if (tasksEl) tasksEl.textContent = `${doneTasks} / ${appState.todos.length}`;

      const doneLectures = appState.lectures.filter((l) => l.completed).length;
      const lecEl = document.getElementById(`home-kpi-lectures`);
      if (lecEl) lecEl.textContent = `${doneLectures} / ${appState.lectures.length}`;

      const totalPoints = 1420 + appState.userBonusPoints + (doneTasks * 15) + (appState.timerSessionsCompleted * 25);
      const ptsEl = document.getElementById(`home-kpi-points`);
      if (ptsEl) ptsEl.textContent = String(totalPoints);

      const sortedRankList = getComputedLeaderboard();
      const userRankIndex = sortedRankList.findIndex((item) => item.isUser);
      const rankEl = document.getElementById(`home-kpi-rank`);
      if (rankEl && userRankIndex !== -1) {
        rankEl.textContent = `المركز الحالي: ${userRankIndex + 1}`;
      }

      const prayerTbody = document.getElementById(`prayer-times-tbody`);
      if (prayerTbody) {
        prayerTbody.innerHTML = PRAYER_SCHEDULE.map((p, idx) => `
          <tr>
            <td><strong>${p.name}</strong></td>
            <td class="mono"><bdi dir="ltr">${p.time}</bdi></td>
            <td><span class="tag ${idx === 0 ? `tag-success` : ``}">${p.status}</span></td>
          </tr>
        `).join(``);
      }

      const upcomingEl = document.getElementById(`home-upcoming-list`);
      if (upcomingEl) {
        const upcoming = appState.schedule.filter((s) => !s.done).slice(0, 4);
        if (upcoming.length === 0) {
          upcomingEl.innerHTML = `<div class="empty-state">أتممت كل المواعيد المجدولة! يمكنك إضافة موعد جديد من قناة جدولي.</div>`;
        } else {
          upcomingEl.innerHTML = upcoming.map((s) => `
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;border:var(--bronze-rule);background:var(--background);">
              <div>
                <strong>${escapeHtml(s.title)}</strong>
                <div class="muted">${escapeHtml(s.day)} — <bdi dir="ltr">${escapeHtml(s.time)}</bdi></div>
              </div>
              <span class="tag">${escapeHtml(s.type)}</span>
            </div>
          `).join(``);
        }
      }
    }

    function startPrayerCountdownTick() {
      let secondsLeft = 4 * 3600 + 18 * 60 + 12;
      setInterval(() => {
        secondsLeft = secondsLeft > 0 ? secondsLeft - 1 : 24 * 3600;
        const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, `0`);
        const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, `0`);
        const secs = String(secondsLeft % 60).padStart(2, `0`);
        const el = document.getElementById(`header-prayer-countdown`);
        if (el) el.textContent = `${hrs}:${mins}:${secs}`;
      }, 1000);
    }

    // =========================================================================
    // Focus Room: To-Do List ("ما تريد إنجازه اليوم") & 15 Rooms
    // =========================================================================
    function addTodoTask(event) {
      event.preventDefault();
      const input = document.getElementById(`todo-input-title`);
      const subj = document.getElementById(`todo-input-subject`);
      if (!input || !subj) return;
      const title = input.value.trim();
      if (!title) return;

      appState.todos.unshift({
        id: `t_${Date.now()}`,
        title: title,
        subject: subj.value,
        done: false
      });
      input.value = ``;
      persistState();
      renderTodos();
      renderHome();
      showToast(`تمت إضافة المهمة إلى قائمة اليوم`);
    }

    function toggleTodoDone(id) {
      const item = appState.todos.find((t) => t.id === id);
      if (!item) return;
      item.done = !item.done;
      persistState();
      renderTodos();
      renderHome();
      renderLeaderboard();
    }

    function deleteTodoTask(id) {
      appState.todos = appState.todos.filter((t) => t.id !== id);
      persistState();
      renderTodos();
      renderHome();
      renderLeaderboard();
    }

    function setTodoFilter(filterVal) {
      currentTodoFilter = filterVal;
      document.querySelectorAll(`[data-todo-filter]`).forEach((btn) => {
        btn.classList.toggle(`is-selected`, btn.getAttribute(`data-todo-filter`) === filterVal);
      });
      renderTodos();
    }

    function renderTodos() {
      const container = document.getElementById(`todo-list-container`);
      const progText = document.getElementById(`todo-progress-text`);
      const progBar = document.getElementById(`todo-progress-bar`);
      if (!container) return;

      const total = appState.todos.length;
      const completed = appState.todos.filter((t) => t.done).length;
      const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
      if (progText) progText.textContent = `${pct}% منجز (${completed} من ${total})`;
      if (progBar) progBar.style.width = `${pct}%`;

      const filtered = appState.todos.filter((t) => {
        if (currentTodoFilter === `active`) return !t.done;
        if (currentTodoFilter === `done`) return t.done;
        return true;
      });

      if (filtered.length === 0) {
        container.innerHTML = `<li class="empty-state">لا توجد مهام في هذا القسم حالياً. اكتب هدفك بالأعلى وابدأ الإنجاز!</li>`;
        return;
      }

      container.innerHTML = filtered.map((t) => `
        <li class="todo-item ${t.done ? `is-done` : ``}">
          <label class="todo-check-label">
            <input type="checkbox" class="todo-checkbox" ${t.done ? `checked` : ``} onchange="toggleTodoDone('${t.id}')">
            <span class="todo-title">${escapeHtml(t.title)}</span>
          </label>
          <div style="display:flex;align-items:center;gap:var(--space-sm);">
            <span class="tag">${escapeHtml(t.subject)}</span>
            <button type="button" class="btn btn-ghost" style="min-height:36px;padding:2px 10px;" onclick="deleteTodoTask('${t.id}')" aria-label="حذف المهمة">حذف</button>
          </div>
        </li>
      `).join(``);
    }

    function setRoomFilter(filterVal) {
      currentRoomFilter = filterVal;
      document.querySelectorAll(`[data-room-filter]`).forEach((btn) => {
        btn.classList.toggle(`is-selected`, btn.getAttribute(`data-room-filter`) === filterVal);
      });
      renderRooms();
    }

    function joinFocusRoom(roomId) {
      if (appState.joinedRoomId === roomId) {
        leaveCurrentRoom();
        return;
      }
      appState.joinedRoomId = roomId;
      roomSessionSeconds = 0;
      startRoomSessionClock();
      const room = INITIAL_ROOMS.find((r) => r.id === roomId);
      persistState();
      renderRooms();
      renderHome();
      if (room) showToast(`تم انضمامك إلى ${room.name} بنجاح — بالتوفيق في مذاكرتك!`);
    }

    function leaveCurrentRoom() {
      const gainedMins = Math.floor(roomSessionSeconds / 60);
      if (gainedMins > 0) {
        appState.timerMinutesCompleted += gainedMins;
      }
      appState.joinedRoomId = null;
      stopRoomSessionClock();
      stopAmbientSound();
      persistState();
      renderRooms();
      renderHome();
      showToast(`تم تسجيل خروجك من غرفة التركيز`);
    }

    function startRoomSessionClock() {
      stopRoomSessionClock();
      roomClockInterval = setInterval(() => {
        roomSessionSeconds += 1;
        const mins = String(Math.floor(roomSessionSeconds / 60)).padStart(2, `0`);
        const secs = String(roomSessionSeconds % 60).padStart(2, `0`);
        const clockEl = document.getElementById(`room-session-clock`);
        if (clockEl) clockEl.textContent = `${mins}:${secs}`;
      }, 1000);
    }

    function stopRoomSessionClock() {
      if (roomClockInterval) {
        clearInterval(roomClockInterval);
        roomClockInterval = null;
      }
    }

    function toggleAmbientSound() {
      if (ambientActive) {
        stopAmbientSound();
      } else {
        startRainAmbientSound();
      }
    }

    function startRainAmbientSound() {
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) {
          showToast(`متصفحك لا يدعم توليد الصوت الهادئ`);
          return;
        }
        if (!audioCtx) audioCtx = new AudioContextClass();
        const bufferSize = 2 * audioCtx.sampleRate;
        const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 0.35;
        }
        const whiteNoise = audioCtx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = audioCtx.createBiquadFilter();
        filter.type = `lowpass`;
        filter.frequency.value = 650;

        const gainNode = audioCtx.createGain();
        gainNode.gain.value = 0.25;

        whiteNoise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        whiteNoise.start(0);

        ambientSource = whiteNoise;
        ambientActive = true;
        const btn = document.getElementById(`ambient-toggle-btn`);
        if (btn) btn.textContent = `إيقاف صوت المطر 🔇`;
      } catch (err) {
        showToast(`تعذر تشغيل الصوت الهادئ`);
      }
    }

    function stopAmbientSound() {
      if (ambientSource) {
        try {
          ambientSource.stop();
        } catch (err) {}
        ambientSource = null;
      }
      ambientActive = false;
      const btn = document.getElementById(`ambient-toggle-btn`);
      if (btn) btn.textContent = `تشغيل صوت مطر هادئ 🌧️`;
    }

    function renderRooms() {
      const grid = document.getElementById(`rooms-grid-container`);
      const banner = document.getElementById(`active-room-banner`);
      const bannerTitle = document.getElementById(`active-room-title`);
      const bannerDesc = document.getElementById(`active-room-desc`);
      if (!grid) return;

      if (appState.joinedRoomId) {
        const activeRoom = INITIAL_ROOMS.find((r) => r.id === appState.joinedRoomId);
        if (banner && activeRoom) {
          banner.style.display = `flex`;
          if (bannerTitle) bannerTitle.textContent = `${activeRoom.name} (${activeRoom.students + 1} / ${activeRoom.capacity} طالب)`;
          if (bannerDesc) bannerDesc.textContent = activeRoom.desc;
        }
      } else if (banner) {
        banner.style.display = `none`;
      }

      const filtered = INITIAL_ROOMS.filter((r) => currentRoomFilter === `all` || r.track === currentRoomFilter);
      grid.innerHTML = filtered.map((room) => {
        const isJoined = appState.joinedRoomId === room.id;
        const displayStudents = room.students + (isJoined ? 1 : 0);
        return `
          <article class="room-card ${isJoined ? `is-joined` : ``}">
            <div>
              <div class="room-head">
                <h4 class="room-name">${room.name}</h4>
                <span class="room-count-badge">${displayStudents} / ${room.capacity} طالب</span>
              </div>
              <p class="muted" style="margin: var(--space-xs) 0 var(--space-sm);">${room.desc}</p>
              <span class="tag">${room.track}</span>
            </div>
            <button type="button" class="btn ${isJoined ? `btn-danger` : `btn-primary`}" onclick="joinFocusRoom(${room.id})">
              ${isJoined ? `داخل الغرفة الآن — مغادرة` : `انضمام للغرفة ←`}
            </button>
          </article>
        `;
      }).join(``);
    }

    // =========================================================================
    // Pomodoro Timer Channel
    // =========================================================================
    function updateTimerUI() {
      const display = document.getElementById(`timer-display`);
      const bar = document.getElementById(`timer-progress-bar`);
      const startBtn = document.getElementById(`timer-start-btn`);
      const sessEl = document.getElementById(`timer-sessions-count`);
      const minEl = document.getElementById(`timer-total-minutes`);

      const mins = String(Math.floor(timerRemainingSec / 60)).padStart(2, `0`);
      const secs = String(timerRemainingSec % 60).padStart(2, `0`);
      if (display) display.textContent = `${mins}:${secs}`;

      const pct = timerDurationSec > 0 ? Math.max(0, Math.round((timerRemainingSec / timerDurationSec) * 100)) : 0;
      if (bar) bar.style.width = `${pct}%`;

      if (startBtn) startBtn.textContent = timerRunning ? `إيقاف مؤقت` : `بدء الجلسة`;
      if (sessEl) sessEl.textContent = String(appState.timerSessionsCompleted);
      if (minEl) minEl.textContent = String(appState.timerMinutesCompleted);
    }

    function playChime() {
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        const ctx = audioCtx || new AudioContextClass();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = `sine`;
        osc.frequency.setValueAtTime(528, ctx.currentTime);
        gain.gain.setValueAtTime(0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.8);
      } catch (err) {}
    }

    function toggleTimer() {
      if (timerRunning) {
        clearInterval(timerInterval);
        timerRunning = false;
        updateTimerUI();
        return;
      }
      timerRunning = true;
      updateTimerUI();
      timerInterval = setInterval(() => {
        if (timerRemainingSec > 0) {
          timerRemainingSec -= 1;
          updateTimerUI();
        } else {
          clearInterval(timerInterval);
          timerRunning = false;
          completeTimerNow();
        }
      }, 1000);
    }

    function resetTimer() {
      clearInterval(timerInterval);
      timerRunning = false;
      timerRemainingSec = timerDurationSec;
      updateTimerUI();
    }

    function completeTimerNow() {
      clearInterval(timerInterval);
      timerRunning = false;
      const minsAdded = Math.max(1, Math.round(timerDurationSec / 60));
      appState.timerSessionsCompleted += 1;
      appState.timerMinutesCompleted += minsAdded;
      timerRemainingSec = timerDurationSec;
      playChime();
      persistState();
      updateTimerUI();
      renderHome();
      renderLeaderboard();
      showToast(`ممتاز! تم تسجيل جلسة تركيز (${minsAdded} دقيقة) وإضافة ٢٥ نقطة لرصيدك.`);
    }

    function selectTimerPreset(minutes, labelText, btnEl) {
      clearInterval(timerInterval);
      timerRunning = false;
      timerDurationSec = minutes * 60;
      timerRemainingSec = timerDurationSec;
      const labelEl = document.getElementById(`timer-mode-label`);
      if (labelEl) labelEl.textContent = labelText;
      document.querySelectorAll(`[data-preset]`).forEach((b) => b.classList.remove(`is-selected`));
      if (btnEl) btnEl.classList.add(`is-selected`);
      updateTimerUI();
    }

    function applyCustomTimer() {
      const input = document.getElementById(`custom-timer-minutes`);
      if (!input) return;
      const mins = Math.min(180, Math.max(1, parseInt(input.value, 10) || 25));
      selectTimerPreset(mins, `جلسة مخصصة — ${mins} دقيقة`, null);
      showToast(`تم ضبط المؤقت على ${mins} دقيقة`);
    }

    // =========================================================================
    // Adhkar & Tasbeeh Channel
    // =========================================================================
    function setAdhkarCategory(cat) {
      currentAdhkarCategory = cat;
      document.querySelectorAll(`[data-adhkar-cat]`).forEach((b) => {
        b.classList.toggle(`is-selected`, b.getAttribute(`data-adhkar-cat`) === cat);
      });
      renderAdhkar();
    }

    function tapDhikr(id, target) {
      const current = appState.adhkarProgress[id] || 0;
      if (current < target) {
        appState.adhkarProgress[id] = current + 1;
        persistState();
        renderAdhkar();
      }
    }

    function resetAdhkarCounts() {
      appState.adhkarProgress = {};
      appState.tasbeehCount = 0;
      persistState();
      renderAdhkar();
      showToast(`تم تصفير عداد الأذكار والسبحة`);
    }

    function changeTasbeehPhrase() {
      const sel = document.getElementById(`tasbeeh-phrase-select`);
      if (!sel) return;
      appState.tasbeehPhrase = sel.value;
      persistState();
    }

    function incrementTasbeeh() {
      appState.tasbeehCount += 1;
      persistState();
      const el = document.getElementById(`tasbeeh-count-display`);
      if (el) el.textContent = String(appState.tasbeehCount);
    }

    function renderAdhkar() {
      const tasbeehEl = document.getElementById(`tasbeeh-count-display`);
      const phraseSel = document.getElementById(`tasbeeh-phrase-select`);
      if (tasbeehEl) tasbeehEl.textContent = String(appState.tasbeehCount);
      if (phraseSel) phraseSel.value = appState.tasbeehPhrase;

      const container = document.getElementById(`adhkar-cards-container`);
      if (!container) return;
      const list = ADHKAR_DATA[currentAdhkarCategory] || [];
      container.innerHTML = list.map((item) => {
        const doneCount = appState.adhkarProgress[item.id] || 0;
        const isDone = doneCount >= item.target;
        const pct = Math.min(100, Math.round((doneCount / item.target) * 100));
        return `
          <article class="dhikr-card ${isDone ? `is-complete` : ``}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <strong style="color:var(--primary);">${item.title}</strong>
              <span class="tag ${isDone ? `tag-success` : ``} mono">${doneCount} / ${item.target}</span>
            </div>
            <p class="quran-text" style="font-size:1.3rem;margin:0;">${item.text}</p>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
            <button type="button" class="btn ${isDone ? `btn-secondary` : `btn-primary`}" onclick="tapDhikr('${item.id}', ${item.target})" ${isDone ? `disabled` : ``}>
              ${isDone ? `تمت القراءة ✓` : `تسجيل تكرار (${item.target - doneCount} متبقي)`}
            </button>
          </article>
        `;
      }).join(``);
    }

    // =========================================================================
    // Leaderboard Channel
    // =========================================================================
    function getComputedLeaderboard() {
      const doneTasks = appState.todos.filter((t) => t.done).length;
      const userExtraHours = Math.round(appState.timerMinutesCompleted / 60);
      const userExtraExams = Object.keys(appState.examScores).length;
      const userPoints = 1420 + appState.userBonusPoints + (doneTasks * 15) + (appState.timerSessionsCompleted * 25);

      return INITIAL_LEADERBOARD.map((entry) => {
        if (!entry.isUser) return Object.assign({}, entry);
        return {
          name: entry.name,
          division: entry.division,
          hours: entry.hours + userExtraHours,
          exams: entry.exams + userExtraExams,
          points: userPoints,
          isUser: true
        };
      }).sort((a, b) => b.points - a.points);
    }

    function renderLeaderboard() {
      const ranked = getComputedLeaderboard();
      const podium = document.getElementById(`leaderboard-podium`);
      if (podium) {
        const medals = [`المركز الأول 🥇`, `المركز الثاني 🥈`, `المركز الثالث 🥉`];
        podium.innerHTML = ranked.slice(0, 3).map((st, idx) => `
          <div class="kpi-card" style="${idx === 0 ? `border-color: var(--primary); background: var(--surface-container);` : ``}">
            <span class="kpi-label">${medals[idx]}</span>
            <span class="kpi-value" style="font-size:1.35rem;">${st.name}</span>
            <span class="kpi-note">${st.division} — <bdi dir="ltr" class="mono">${st.points}</bdi> نقطة</span>
          </div>
        `).join(``);
      }

      const divFilter = document.getElementById(`leaderboard-division`) ? document.getElementById(`leaderboard-division`).value : `all`;
      const searchQ = document.getElementById(`leaderboard-search`) ? document.getElementById(`leaderboard-search`).value.trim() : ``;

      const tbody = document.getElementById(`leaderboard-tbody`);
      if (!tbody) return;
      const filtered = ranked
        .map((st, idx) => Object.assign({ rank: idx + 1 }, st))
        .filter((st) => (divFilter === `all` || st.division === divFilter) && (!searchQ || st.name.includes(searchQ)));

      tbody.innerHTML = filtered.map((st) => `
        <tr class="${st.isUser ? `is-user-row` : ``}">
          <td class="mono">${st.rank}</td>
          <td>${st.name}</td>
          <td><span class="tag">${st.division}</span></td>
          <td class="mono">${st.hours} ساعة</td>
          <td class="mono">${st.exams}</td>
          <td class="mono" style="color:var(--primary);font-weight:700;">${st.points}</td>
        </tr>
      `).join(``);
    }

    // =========================================================================
    // Community Channel
    // =========================================================================
    function setCommunityFilter(subj) {
      currentCommunityFilter = subj;
      document.querySelectorAll(`[data-comm-filter]`).forEach((b) => {
        b.classList.toggle(`is-selected`, b.getAttribute(`data-comm-filter`) === subj);
      });
      renderCommunity();
    }

    function addCommunityPost(event) {
      event.preventDefault();
      const authorEl = document.getElementById(`post-author-input`);
      const subjEl = document.getElementById(`post-subject-input`);
      const bodyEl = document.getElementById(`post-body-input`);
      if (!authorEl || !subjEl || !bodyEl) return;

      const body = bodyEl.value.trim();
      if (!body) return;

      appState.posts.unshift({
        id: `p_${Date.now()}`,
        author: authorEl.value.trim() || `طالب مجتهد`,
        subject: subjEl.value,
        time: `الآن`,
        body: body,
        likes: 1,
        replies: []
      });
      bodyEl.value = ``;
      persistState();
      renderCommunity();
      showToast(`تم نشر سؤالك في مجتمع الطلاب`);
    }

    function likeCommunityPost(id) {
      const post = appState.posts.find((p) => p.id === id);
      if (!post) return;
      post.likes += 1;
      persistState();
      renderCommunity();
    }

    function addPostReply(event, postId) {
      event.preventDefault();
      const input = document.getElementById(`reply-input-${postId}`);
      if (!input) return;
      const text = input.value.trim();
      if (!text) return;
      const post = appState.posts.find((p) => p.id === postId);
      if (!post) return;
      post.replies.push({ author: `طالب المنصة`, text: text });
      persistState();
      renderCommunity();
      showToast(`تمت إضافة ردك`);
    }

    function renderCommunity() {
      const container = document.getElementById(`community-posts-container`);
      if (!container) return;
      const list = appState.posts.filter((p) => currentCommunityFilter === `all` || p.subject === currentCommunityFilter);
      if (list.length === 0) {
        container.innerHTML = `<div class="empty-state">لا توجد منشورات في هذا القسم بعد. كن أول من يطرح سؤالاً!</div>`;
        return;
      }
      container.innerHTML = list.map((p) => `
        <article class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <strong style="color:var(--primary);">${escapeHtml(p.author)}</strong>
              <span class="muted"> • ${escapeHtml(p.time)}</span>
            </div>
            <span class="tag">${escapeHtml(p.subject)}</span>
          </div>
          <p style="margin:0;">${escapeHtml(p.body)}</p>
          <div style="display:flex;align-items:center;gap:var(--space-sm);flex-wrap:wrap;">
            <button type="button" class="btn btn-ghost" style="min-height:36px;padding:4px 12px;" onclick="likeCommunityPost('${p.id}')">مفيد 👍 (${p.likes})</button>
            <span class="muted">${p.replies.length} ردود</span>
          </div>
          ${p.replies.length > 0 ? `
            <div style="border-right:2px solid var(--outline);padding-right:var(--space-md);display:grid;gap:var(--space-xs);">
              ${p.replies.map((r) => `<div><strong style="color:var(--secondary);">${escapeHtml(r.author)}:</strong> <span>${escapeHtml(r.text)}</span></div>`).join(``)}
            </div>
          ` : ``}
          <form onsubmit="addPostReply(event, '${p.id}')" style="display:flex;gap:var(--space-sm);flex-wrap:wrap;align-items:end;">
            <div class="field" style="flex:1 1 220px;">
              <label for="reply-input-${p.id}">أضف رداً أو إجابة</label>
              <input type="text" id="reply-input-${p.id}" class="input" placeholder="اكتب مشاركتك هنا..." required>
            </div>
            <button type="submit" class="btn btn-secondary">إرسال الرد</button>
          </form>
        </article>
      `).join(``);
    }

    // =========================================================================
    // Schedule Channel
    // =========================================================================
    function setScheduleDayFilter(day) {
      currentScheduleDay = day;
      document.querySelectorAll(`[data-day-filter]`).forEach((b) => {
        b.classList.toggle(`is-selected`, b.getAttribute(`data-day-filter`) === day);
      });
      renderSchedule();
    }

    function addScheduleItem(event) {
      event.preventDefault();
      const dayEl = document.getElementById(`sched-day`);
      const timeEl = document.getElementById(`sched-time`);
      const titleEl = document.getElementById(`sched-title`);
      if (!dayEl || !timeEl || !titleEl) return;

      appState.schedule.push({
        id: `sc_${Date.now()}`,
        day: dayEl.value,
        time: timeEl.value.trim(),
        title: titleEl.value.trim(),
        type: `موعد شخصي`,
        done: false,
        custom: true
      });
      timeEl.value = ``;
      titleEl.value = ``;
      persistState();
      renderSchedule();
      renderHome();
      showToast(`تمت إضافة الموعد لجدولك`);
    }

    function toggleScheduleDone(id) {
      const item = appState.schedule.find((s) => s.id === id);
      if (!item) return;
      item.done = !item.done;
      persistState();
      renderSchedule();
      renderHome();
    }

    function deleteScheduleItem(id) {
      appState.schedule = appState.schedule.filter((s) => s.id !== id);
      persistState();
      renderSchedule();
      renderHome();
    }

    function renderSchedule() {
      const tbody = document.getElementById(`schedule-tbody`);
      if (!tbody) return;
      const list = appState.schedule.filter((s) => currentScheduleDay === `all` || s.day === currentScheduleDay);
      if (list.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;">لا توجد مواعيد مسجلة لهذا اليوم.</td></tr>`;
        return;
      }
      tbody.innerHTML = list.map((s) => `
        <tr>
          <td><strong>${escapeHtml(s.day)}</strong></td>
          <td class="mono"><bdi dir="ltr">${escapeHtml(s.time)}</bdi></td>
          <td style="${s.done ? `text-decoration:line-through;color:var(--on-surface-variant);` : ``}">${escapeHtml(s.title)}</td>
          <td><span class="tag">${escapeHtml(s.type)}</span></td>
          <td><span class="tag ${s.done ? `tag-success` : `tag-warning`}">${s.done ? `منجز` : `قادم`}</span></td>
          <td style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-ghost" style="min-height:36px;padding:2px 10px;" onclick="toggleScheduleDone('${s.id}')">${s.done ? `تراجع` : `تم ✓`}</button>
            ${s.custom ? `<button type="button" class="btn btn-danger" style="min-height:36px;padding:2px 10px;" onclick="deleteScheduleItem('${s.id}')">حذف</button>` : ``}
          </td>
        </tr>
      `).join(``);
    }

    // =========================================================================
    // Omitted Curriculum Channel
    // =========================================================================
    function renderOmitted() {
      const container = document.getElementById(`omitted-cards-container`);
      if (!container) return;
      const subj = document.getElementById(`omitted-subject-filter`) ? document.getElementById(`omitted-subject-filter`).value : `all`;
      const query = document.getElementById(`omitted-search-input`) ? document.getElementById(`omitted-search-input`).value.trim() : ``;

      const list = appState.omitted.filter((item) => {
        const matchSubj = subj === `all` || item.subject === subj;
        const matchQuery = !query || item.topic.includes(query) || item.detail.includes(query);
        return matchSubj && matchQuery;
      });

      if (list.length === 0) {
        container.innerHTML = `<div class="empty-state">لا توجد نتائج مطابقة لبحثك في قائمة الأجزاء الملغية.</div>`;
        return;
      }

      container.innerHTML = list.map((item) => `
        <article class="panel-filled">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong style="color:var(--primary);">${escapeHtml(item.subject)}</strong>
            <span class="tag tag-danger">${escapeHtml(item.status)}</span>
          </div>
          <h4 style="margin:0;color:var(--on-surface);">${escapeHtml(item.topic)}</h4>
          <p class="muted" style="margin:0;">${escapeHtml(item.detail)}</p>
        </article>
      `).join(``);
    }

    // =========================================================================
    // Daily Wird & Surah Al-Kahf Channel
    // =========================================================================
    function updateWirdTarget(val) {
      appState.wirdTarget = parseInt(val, 10) || 4;
      persistState();
      renderWird();
    }

    function advanceWirdPages(count) {
      appState.wirdPage = Math.min(604, appState.wirdPage + count);
      persistState();
      renderWird();
    }

    function completeDailyWird() {
      appState.wirdPage = Math.min(604, appState.wirdPage + appState.wirdTarget);
      appState.wirdStreak += 1;
      appState.userBonusPoints += 20;
      persistState();
      renderWird();
      renderHome();
      renderLeaderboard();
      showToast(`بارك الله فيك! تم تسجيل إتمام ورد اليوم (+${appState.wirdTarget} صفحات).`);
    }

    function selectKahfSection(idx) {
      appState.kahfSectionIndex = idx;
      persistState();
      renderWird();
    }

    function markKahfSectionRead() {
      const idx = appState.kahfSectionIndex;
      if (!appState.kahfReadSections.includes(idx)) {
        appState.kahfReadSections.push(idx);
        appState.userBonusPoints += 15;
      }
      if (idx < KAHF_SECTIONS.length - 1) {
        appState.kahfSectionIndex = idx + 1;
      }
      persistState();
      renderWird();
      renderHome();
      showToast(`تم تسجيل قراءة المقطع من سورة الكهف ✓`);
    }

    function adjustQuranFont(delta) {
      appState.quranFontSizePx = Math.min(34, Math.max(18, appState.quranFontSizePx + delta));
      persistState();
      renderWird();
    }

    function renderWird() {
      const pageEl = document.getElementById(`wird-current-page`);
      const streakEl = document.getElementById(`wird-streak-count`);
      const targetEl = document.getElementById(`wird-target-pages`);
      const selEl = document.getElementById(`wird-target-select`);
      if (pageEl) pageEl.textContent = String(appState.wirdPage);
      if (streakEl) streakEl.textContent = `${appState.wirdStreak} يوم`;
      if (targetEl) targetEl.textContent = `${appState.wirdTarget} صفحات`;
      if (selEl) selEl.value = String(appState.wirdTarget);

      const tabs = document.getElementById(`kahf-sections-tabs`);
      const reader = document.getElementById(`kahf-reader-box`);
      const statusLabel = document.getElementById(`kahf-status-label`);

      if (tabs) {
        tabs.innerHTML = KAHF_SECTIONS.map((sec, idx) => {
          const isRead = appState.kahfReadSections.includes(idx);
          const isSelected = appState.kahfSectionIndex === idx;
          return `
            <button type="button" class="filter-chip ${isSelected ? `is-selected` : ``}" onclick="selectKahfSection(${idx})">
              ${isRead ? `✓ ` : ``}${sec.title}
            </button>
          `;
        }).join(``);
      }

      const currentSec = KAHF_SECTIONS[appState.kahfSectionIndex] || KAHF_SECTIONS[0];
      if (reader) {
        reader.style.fontSize = `${appState.quranFontSizePx}px`;
        reader.textContent = currentSec.verses;
      }
      if (statusLabel) {
        statusLabel.textContent = `المقطع الحالي: ${appState.kahfSectionIndex + 1} من ${KAHF_SECTIONS.length} (تمت قراءة ${appState.kahfReadSections.length} مقاطع)`;
      }
    }

    // =========================================================================
    // Exams Channel
    // =========================================================================
    function startExam(examId) {
      activeExamId = examId;
      const exam = EXAMS_BANK.find((e) => e.id === examId);
      if (!exam) return;

      const listView = document.getElementById(`exams-list-view`);
      const runnerView = document.getElementById(`exam-runner-view`);
      const titleEl = document.getElementById(`runner-exam-title`);
      const metaEl = document.getElementById(`runner-exam-meta`);
      const qContainer = document.getElementById(`runner-questions-container`);
      const resultBox = document.getElementById(`runner-result-box`);
      const submitBtn = document.getElementById(`runner-submit-btn`);

      if (listView) listView.style.display = `none`;
      if (runnerView) runnerView.style.display = `grid`;
      if (resultBox) resultBox.style.display = `none`;
      if (submitBtn) submitBtn.disabled = false;
      if (titleEl) titleEl.textContent = exam.title;
      if (metaEl) metaEl.textContent = `${exam.subject} — ${exam.questions.length} أسئلة — المدة: ${exam.durationText}`;

      if (qContainer) {
        qContainer.innerHTML = exam.questions.map((item, qIdx) => `
          <div class="panel" id="exam-q-block-${qIdx}">
            <strong>سؤال ${qIdx + 1}: ${item.q}</strong>
            <div style="display:grid;gap:var(--space-xs);">
              ${item.options.map((opt, oIdx) => `
                <label style="display:flex;align-items:center;gap:var(--space-sm);min-height:44px;padding:6px 10px;border:var(--bronze-rule);background:var(--background);cursor:pointer;">
                  <input type="radio" name="exam-q-${qIdx}" value="${oIdx}" style="accent-color:var(--primary);width:18px;height:18px;">
                  <span>${opt}</span>
                </label>
              `).join(``)}
            </div>
            <div class="muted" id="exam-q-exp-${qIdx}" style="display:none;"></div>
          </div>
        `).join(``);
      }
    }

    function submitExamAnswers() {
      const exam = EXAMS_BANK.find((e) => e.id === activeExamId);
      if (!exam) return;

      let score = 0;
      exam.questions.forEach((item, qIdx) => {
        const chosen = document.querySelector(`input[name="exam-q-${qIdx}"]:checked`);
        const expEl = document.getElementById(`exam-q-exp-${qIdx}`);
        const blockEl = document.getElementById(`exam-q-block-${qIdx}`);
        const chosenIdx = chosen ? parseInt(chosen.value, 10) : -1;
        const isCorrect = chosenIdx === item.correct;
        if (isCorrect) score += 1;

        if (expEl) {
          expEl.style.display = `block`;
          expEl.style.color = isCorrect ? `var(--positive)` : `var(--error)`;
          expEl.textContent = `${isCorrect ? `إجابة صحيحة ✓` : `إجابة غير صحيحة — الصواب: ${item.options[item.correct]}`} | ${item.exp}`;
        }
        if (blockEl) {
          blockEl.style.borderColor = isCorrect ? `var(--positive)` : `var(--error)`;
        }
      });

      const pct = Math.round((score / exam.questions.length) * 100);
      appState.examScores[exam.id] = `${score}/${exam.questions.length} (${pct}%)`;
      appState.userBonusPoints += score * 20;
      persistState();
      renderExamsList();
      renderLeaderboard();
      renderHome();

      const resultBox = document.getElementById(`runner-result-box`);
      const submitBtn = document.getElementById(`runner-submit-btn`);
      if (submitBtn) submitBtn.disabled = true;
      if (resultBox) {
        resultBox.style.display = `grid`;
        resultBox.innerHTML = `
          <h4 style="margin:0;color:var(--primary);">نتيجة الامتحان: ${score} من ${exam.questions.length} (${pct}%)</h4>
          <p style="margin:0;">تم إضافة ${score * 20} نقطة إلى رصيدك في لوحة الشرف. راجع التفسيرات أسفل كل سؤال.</p>
        `;
      }
      showToast(`تم تصحيح الامتحان — نتيجتك ${pct}%`);
    }

    function closeExamRunner() {
      activeExamId = null;
      const listView = document.getElementById(`exams-list-view`);
      const runnerView = document.getElementById(`exam-runner-view`);
      if (listView) listView.style.display = `grid`;
      if (runnerView) runnerView.style.display = `none`;
    }

    function renderExamsList() {
      const container = document.getElementById(`exams-list-view`);
      if (!container) return;
      container.innerHTML = EXAMS_BANK.map((ex) => {
        const prevScore = appState.examScores[ex.id];
        return `
          <article class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span class="tag">${ex.subject}</span>
              ${prevScore ? `<span class="tag tag-success">آخر درجة: ${prevScore}</span>` : `<span class="tag tag-warning">لم يُحل بعد</span>`}
            </div>
            <h3 style="margin:0;color:var(--on-surface);">${ex.title}</h3>
            <p class="muted" style="margin:0;">عدد الأسئلة: ${ex.questions.length} • المدة المقترحة: ${ex.durationText}</p>
            <button type="button" class="btn btn-primary" onclick="startExam('${ex.id}')">${prevScore ? `إعادة الامتحان` : `ابدأ الامتحان ←`}</button>
          </article>
        `;
      }).join(``);
    }

    // =========================================================================
    // Lectures Channel
    // =========================================================================
    function toggleLectureComplete(id) {
      const lec = appState.lectures.find((l) => l.id === id);
      if (!lec) return;
      lec.completed = !lec.completed;
      persistState();
      renderLectures();
      renderHome();
      if (lec.completed) showToast(`تم تحديد المحاضرة كمكتملة ✓`);
    }

    function toggleLectureNotes(id) {
      const el = document.getElementById(`lec-notes-${id}`);
      if (!el) return;
      el.style.display = el.style.display === `none` ? `block` : `none`;
    }

    function renderLectures() {
      const container = document.getElementById(`lectures-grid-container`);
      if (!container) return;
      const subj = document.getElementById(`lectures-subject-filter`) ? document.getElementById(`lectures-subject-filter`).value : `all`;
      const stat = document.getElementById(`lectures-status-filter`) ? document.getElementById(`lectures-status-filter`).value : `all`;

      const list = appState.lectures.filter((l) => {
        const mSubj = subj === `all` || l.subject === subj;
        const mStat = stat === `all` || (stat === `completed` ? l.completed : !l.completed);
        return mSubj && mStat;
      });

      if (list.length === 0) {
        container.innerHTML = `<div class="empty-state">لا توجد محاضرات مطابقة للتصفية الحالية.</div>`;
        return;
      }

      container.innerHTML = list.map((lec) => `
        <article class="panel-filled">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="tag">${escapeHtml(lec.subject)}</span>
            <span class="tag ${lec.completed ? `tag-success` : ``}">${lec.completed ? `مكتملة ✓` : escapeHtml(lec.duration)}</span>
          </div>
          <h4 style="margin:0;color:var(--on-surface);">${escapeHtml(lec.title)}</h4>
          <div id="lec-notes-${lec.id}" style="display:none;padding:var(--space-sm);border-right:2px solid var(--outline);background:var(--background);" class="muted">
            ${escapeHtml(lec.notes)}
          </div>
          <div style="display:flex;gap:var(--space-sm);flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary" style="flex:1;" onclick="toggleLectureNotes('${lec.id}')">ملخص المحاضرة</button>
            <button type="button" class="btn ${lec.completed ? `btn-ghost` : `btn-primary`}" style="flex:1;" onclick="toggleLectureComplete('${lec.id}')">
              ${lec.completed ? `تمت المشاهدة` : `تحديد كمكتملة ✓`}
            </button>
          </div>
        </article>
      `).join(``);
    }

    // =========================================================================
    // Doctor Control Panel & Analytics Chart
    // =========================================================================
    function saveDoctorMessage(event) {
      event.preventDefault();
      const msgInput = document.getElementById(`doc-daily-message`);
      const remInput = document.getElementById(`doc-daily-reminder`);
      if (!msgInput || !remInput) return;
      appState.dailyMessage = msgInput.value.trim() || DEFAULT_DAILY_MESSAGE;
      appState.dailyReminder = remInput.value.trim() || DEFAULT_DAILY_REMINDER;
      persistState();
      renderHome();
      showToast(`تم تحديث رسالة اليوم والتذكير اليومي على المنصة`);
    }

    function restoreDefaultDoctorMessage() {
      appState.dailyMessage = DEFAULT_DAILY_MESSAGE;
      appState.dailyReminder = DEFAULT_DAILY_REMINDER;
      persistState();
      renderHome();
      showToast(`تمت استعادة رسالة اليوم الافتراضية`);
    }

    function publishNewLecture(event) {
      event.preventDefault();
      const title = document.getElementById(`doc-lec-title`);
      const subj = document.getElementById(`doc-lec-subject`);
      const dur = document.getElementById(`doc-lec-duration`);
      const notes = document.getElementById(`doc-lec-notes`);
      if (!title || !subj || !dur || !notes) return;

      appState.lectures.unshift({
        id: `l_${Date.now()}`,
        subject: subj.value,
        title: title.value.trim(),
        duration: dur.value.trim(),
        notes: notes.value.trim(),
        completed: false
      });
      title.value = ``;
      dur.value = ``;
      notes.value = ``;
      persistState();
      renderLectures();
      renderHome();
      renderDoctorAnalyticsChart();
      showToast(`تم نشر المحاضرة الجديدة في مكتبة المحاضرات`);
    }

    function addOmittedTopic(event) {
      event.preventDefault();
      const subj = document.getElementById(`doc-omit-subject`);
      const stat = document.getElementById(`doc-omit-status`);
      const topic = document.getElementById(`doc-omit-topic`);
      if (!subj || !stat || !topic) return;

      appState.omitted.unshift({
        id: `o_${Date.now()}`,
        subject: subj.value,
        topic: topic.value.trim(),
        detail: `مضاف عبر لوحة الدكتور يحيى محمود للمتابعة.`,
        status: stat.value
      });
      topic.value = ``;
      persistState();
      renderOmitted();
      showToast(`تمت إضافة الموضوع إلى قائمة المنهج الملغي`);
    }

    function exportStudentData() {
      const jsonStr = JSON.stringify(appState, null, 2);
      if (window.notebookAppApi && typeof window.notebookAppApi.triggerFileDownload === `function`) {
        window.notebookAppApi.triggerFileDownload({
          content: jsonStr,
          contentType: `text/plain`,
          encoding: `UTF-8`,
          filename: `dr-yahya-student-progress.json`
        });
        showToast(`تم تصدير ملف تقدمك الدراسي`);
      }
    }

    function resetPlatformData(btn) {
      if (btn.dataset.armed !== `true`) {
        btn.dataset.armed = `true`;
        btn.textContent = `اضغط مرة أخرى للتأكيد`;
        return;
      }
      btn.dataset.armed = `false`;
      btn.textContent = `إعادة ضبط بياناتي`;
      stopRoomSessionClock();
      stopAmbientSound();
      appState = buildDefaultState();
      persistState();
      renderAll();
      switchChannel(`home`);
      showToast(`تمت إعادة ضبط بيانات المنصة إلى الوضع الافتراضي`);
    }

    function renderDoctorAnalyticsChart() {
      const canvas = document.getElementById(`doctor-analytics-chart`);
      if (!canvas || typeof window.Chart === `undefined`) return;

      const subjects = [`الفيزياء`, `الكيمياء`, `اللغة العربية`, `الأحياء`, `الرياضيات`];
      const lectureCounts = subjects.map((s) => appState.lectures.filter((l) => l.subject === s).length);
      const completedCounts = subjects.map((s) => appState.lectures.filter((l) => l.subject === s && l.completed).length);

      if (doctorChartInstance) {
        doctorChartInstance.destroy();
      }

      const gold = getCssToken(`--data-1`);
      const jade = getCssToken(`--data-2`);
      const ink = getCssToken(`--on-surface`);
      const gridColor = getCssToken(`--outline-variant`);

      doctorChartInstance = new window.Chart(canvas.getContext(`2d`), {
        type: `bar`,
        data: {
          labels: subjects,
          datasets: [
            {
              label: `إجمالي المحاضرات`,
              data: lectureCounts,
              backgroundColor: gold
            },
            {
              label: `المحاضرات المكتملة`,
              data: completedCounts,
              backgroundColor: jade
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: { color: ink, font: { family: `Cairo`, size: 13 } }
            }
          },
          scales: {
            x: {
              ticks: { color: ink, font: { family: `Cairo`, size: 12 } },
              grid: { color: gridColor }
            },
            y: {
              beginAtZero: true,
              ticks: { stepSize: 1, color: ink, font: { family: `IBM Plex Mono`, size: 12 } },
              grid: { color: gridColor }
            }
          }
        }
      });
    }

    // =========================================================================
    // Initialization
    // =========================================================================
    function renderAll() {
      renderHome();
      renderTodos();
      renderRooms();
      updateTimerUI();
      renderAdhkar();
      renderLeaderboard();
      renderCommunity();
      renderSchedule();
      renderOmitted();
      renderWird();
      renderExamsList();
      renderLectures();
      refreshIcons();
    }

    async function initPlatform() {
      await loadPersistedState();
      renderAll();
      if (appState.joinedRoomId) {
        startRoomSessionClock();
      }
      if (appState.currentChannel && document.getElementById(`channel-${appState.currentChannel}`)) {
        switchChannel(appState.currentChannel);
      }
      startPrayerCountdownTick();
      if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === `function`) {
        window.notebookAppApi.notifyAppReady();
      }
    }

    document.addEventListener(`DOMContentLoaded`, initPlatform);