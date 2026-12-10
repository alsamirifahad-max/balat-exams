/* ===================== 🏆 ملف الإنجاز — الحزمة الحادية عشرة =====================
   ١ معايير التقويم المدرسي: مواءمة كل برنامج وشاهد مع مؤشرات المعايير تلقائياً (مع تحكم يدوي كامل)،
     وتغطية المؤشرات وفجواتها وأولويات رفع التقييم (داخلياً فقط)، وصفحة «المعايير وشواهدها» الإيجابية للمقيّم
     — إطار المؤشرات عام منشور؛ درجات المدرسة تُدخَل أو تُستورد داخل التطبيق فقط ولا تُحفظ في الشيفرة
   ٢ تتبّع الأثر عبر الفصول: منحنيات تطور من نسخ الفصول المحفوظة
   ٣ التقرير الوصفي لكل مجال: فقرة تُكتب تلقائياً من الشواهد الفعلية فقط، قابلة للتحرير
   ٤ فهم الصور: كشف الصور المكررة بصرياً (بصمة إدراكية) وتمييز صور المستندات من صور التنفيذ الميداني */

/* ---------- ١) إطار مؤشرات التقويم المدرسي (نصوص عامة — بلا أي درجات) ---------- */
const PF_STD = [
  { k: 'adm', d: 'الإدارة المدرسية', c: '#1d4ed8', ic: '🏫', S: [
    { s: 'التخطيط', I: [
      { id: 'a11', t: 'خطة تشغيلية شاملة وفق أهداف تطويرية محددة', f: 'تضع المدرسة خطة تشغيلية شاملة وفق أهداف تطويرية محددة', rx: /خطه تشغيليه|الخطه التشغيليه|التشغيليه|اهداف تطويريه|الخطه المدرسيه|خطه المدرسه|الخطه السنويه|مؤشرات الاداء/, e: 'الخطة التشغيلية المعتمدة بمؤشراتها، ومحضر إشراك المنسوبين في بنائها' },
      { id: 'a12', t: 'متابعة تنفيذ الخطة التشغيلية وتطويرها', f: 'تتابع المدرسة تنفيذ خطتها التشغيلية وتطورها بما يضمن تحقيق أهدافها', rx: /متابعه تنفيذ|متابعه الخطه|تقرير انجاز|تقارير انجاز|تقارير الانجاز|تقرير الانجاز|لجنه التميز|نسبه الانجاز|تقويم الخطه/, e: 'تقارير الإنجاز الفصلية، ومحاضر لجنة التميز، ونسبة تنفيذ الخطة' }] },
    { s: 'قيادة العملية التعليمية', I: [
      { id: 'a21', t: 'تعزيز القيم الإسلامية والهوية الوطنية', f: 'تعزز المدرسة القيم الإسلامية والهوية الوطنية', rx: /اليوم الوطني|يوم التاسيس|يوم العلم|يوم الوطن|الهويه الوطنيه|القيم الاسلاميه|المواطنه|الانتماء|الولاء|القران الكريم|حلقات التحفيظ|رمضان|العيد الوطني|بيعه/, e: 'خطة برامج القيم والهوية، وصور الفعاليات الوطنية، وقياس أثرها على الطلاب' },
      { id: 'a22', t: 'تطبيق قيم مهنة التعليم وأخلاقياتها', f: 'تطبق المدرسة قيم مهنة التعليم وأخلاقياتها وتتابع الالتزام بها', rx: /اخلاقيات|ميثاق|مهنه التعليم|قيم المهنه|الالتزام المهني|الانضباط الوظيفي|المنسوبين المتميزين|تكريم المنسوبين/, e: 'لقاء التعريف بميثاق أخلاقيات المهنة، وسجل المتابعة، وتكريم المتميزين' },
      { id: 'a23', t: 'إجراءات داعمة للانضباط المدرسي', f: 'تطبق المدرسة إجراءات محددة لدعم الانضباط المدرسي وتتابع الالتزام بها', rx: /الانضباط|المواظبه|قواعد السلوك|الحضور المبكر|التاخر الصباحي|التاخر|الغياب|نسبه الحضور|الفصل المنضبط|الاستيذان/, e: 'قواعد السلوك والمواظبة المنشورة، ورصد الحضور، وأثر الانضباط على التحصيل' },
      { id: 'a24', t: 'برامج داعمة للسلوك الإيجابي', f: 'تنفذ المدرسة برامج وأنشطة تربوية داعمة للسلوك الإيجابي لدى المتعلمين ومنهم ذوو الإعاقة والموهوبون', rx: /السلوك الايجابي|السلوك المتميز|تعديل السلوك|دراسه حاله|دراسه الحاله|برنامج وقايي|برامج وقاييه|وقاييه|علاجيه سلوك|الارشاد الطلابي|التوجيه الطلابي|لقاء ارشادي|لقاءات ارشاديه/, e: 'برامج وقائية وعلاجية، ودراسات الحالة، ومتابعة أثرها' },
      { id: 'a25', t: 'برامج إثرائية لتطوير المواهب وتهيئة المتعلمين للمستقبل', f: 'تنفذ المدرسة برامج وأنشطة إثرائية لتطوير مواهب المتعلمين وتهيئهم للمستقبل', rx: /موهب|موهوب|اولمبياد|ابداع|مسابقه|مسابقات|النادي|نادي|الانديه|ريادة|رياده الاعمال|المسارات المهنيه|الارشاد المهني|التخصص الجامعي/, e: 'ترشيحات مقياس موهبة، والمشاركات والجوائز في المسابقات، والأندية' }] },
    { s: 'المجتمع المدرسي', I: [
      { id: 'a31', t: 'بناء العلاقات الإيجابية والتعاون', f: 'تعزز المدرسة بناء العلاقات الإيجابية والتعاون في المجتمع المدرسي', rx: /روح الفريق|فرق عمل|فريق عمل|العمل الجماعي للمنسوبين|المناخ المدرسي|لقاء اجتماعي|لقاءات اجتماعيه|التواصل الفعال|العلاقات الايجابيه|ملتقي المنسوبين/, e: 'لقاءات المنسوبين، وفرق العمل، ونتائج استبانة المناخ المدرسي' },
      { id: 'a32', t: 'مشاركة الأسرة في تعلم أبنائها', f: 'تعزز المدرسة مشاركة الأسرة في تعلم أبنائهم والتحضير لمستقبلهم', rx: /اولياء الامور|ولي الامر|ولاه الامور|الاسره|الاسر|مجلس الاباء|مجلس اولياء|الشراكه مع الاسره|اليوم المفتوح/, e: 'لقاءات أولياء الأمور، ومجلس الآباء، واستبانات رضا الأسر' },
      { id: 'a33', t: 'الشراكة المجتمعية لدعم التعلم', f: 'تعزز المدرسة الشراكة المجتمعية لدعم التعلم والتأثير الإيجابي في المجتمع', rx: /شراكه|شراكات|الشراكه المجتمعيه|اتفاقيه|مذكره تفاهم|زياره ميدانيه|زيارات ميدانيه|الجامعه|جامعه|الدفاع المدني|الهلال الاحمر|الغرفه التجاريه|جهات خارجيه/, e: 'اتفاقيات الشراكة، والزيارات الميدانية، والفعاليات المشتركة مع الجهات' }] },
    { s: 'التطوير المؤسسي', I: [
      { id: 'a41', t: 'دعم المنسوبين للحصول على الرخصة المهنية', f: 'تدعم المدرسة منسوبيها للحصول على الرخصة المهنية وتتابعها', rx: /الرخصه المهنيه|رخصه مهنيه|الرخص المهنيه|الرتب|رتبه متقدم|رتبه خبير|اختبار الرخصه/, e: 'حصر الحاصلين على الرخصة والرتب، وبرنامج التهيئة، والاختبارات التجريبية' },
      { id: 'a42', t: 'التطوير المهني وفق الاحتياجات ونتائج التقويم', f: 'تدعم المدرسة التطوير المهني لمنسوبيها وفقاً لنتائج التقويم وتحليل احتياجاتهم', rx: /التطوير المهني|تدريب|تدريبيه|تدريبي|ورشه|ورش|مجتمعات التعلم|مجتمع تعلم|مجتمعات تعلم|زيارات تبادليه|زياره تبادليه|دوره|دورات|الاحتياجات التدريبيه|المدرب المعتمد/, e: 'خطة التطوير المهني، وورش ومجتمعات التعلم، وقياس انتقال أثر التدريب' },
      { id: 'a43', t: 'تطبيق التقويم الذاتي المبني على المعايير', f: 'تطبق المدرسة التقويم الذاتي المبني على المعايير المعتمدة بشكل مستمر', rx: /التقويم الذاتي|التقويم المدرسي|فريق التقويم|معايير التقويم|منصه تميز|ملف الشواهد/, e: 'تشكيل فريق التقويم الذاتي، وملف الشواهد، ومشاركة النتائج مع المنسوبين' },
      { id: 'a44', t: 'تنفيذ خطة التحسين ومتابعتها', f: 'تنفذ المدرسة خطة التحسين بناء على نتائج التقويم المدرسي وتتابعها', rx: /خطه التحسين|خطه تحسين|خطط التحسين|خطط تحسين|اولويات التحسين|تحسين الاداء المدرسي/, e: 'خطة التحسين المعتمدة، وتوزيع المسؤوليات، وتقارير متابعة تنفيذها' }] },
    { s: 'حقوق المتعلم وحمايته', I: [
      { id: 'a51', t: 'المحافظة على حقوق المتعلمين وحمايتهم', f: 'تلتزم المدرسة بالمحافظة على حقوق المتعلمين وحمايتهم', rx: /حقوق الطالب|حقوق المتعلم|حقوق الطلاب|حمايه الطفل|جهات الحمايه|الحمايه|العنف|الايذاء|خط مساند/, e: 'التوعية بالحقوق، ونشر بيانات جهات الحماية، وسجل الحالات ومعالجتها' },
      { id: 'a52', t: 'مناخ آمن للتعلم والنمو نفسياً واجتماعياً', f: 'توفر المدرسة مناخاً آمناً للتعلم والنمو نفسياً واجتماعياً', rx: /التنمر|تنمر|مناخ امن|المناخ الامن|الصحه النفسيه|نفسيا|الامن النفسي|الدعم النفسي|اجتماعيا/, e: 'برامج الوقاية من التنمر، ومتابعة الحالات، وقياس الأثر' },
      { id: 'x1', x: 1, t: 'التقييم الشامل للمتعلمين ذوي الإعاقة', f: 'تطبق المدرسة التقييم الشامل للمتعلمين ذوي الإعاقة', rx: /التقييم الشامل|تشخيص|التشخيص|القياس والتشخيص/, e: 'ملفات التقييم الشامل والتشخيص لكل متعلم' },
      { id: 'x2', x: 1, t: 'الدمج الشامل وفق البرامج التربوية الفردية', f: 'تطبق المدرسة الدمج الشامل وفق البرامج التربوية الفردية', rx: /الدمج|دمج|الخطه الفرديه|الخطط الفرديه|البرنامج التربوي الفردي|البرامج التربويه الفرديه/, e: 'البرامج التربوية الفردية، وصور أنشطة الدمج، ومتابعة التقدم' },
      { id: 'x3', x: 1, t: 'فريق متخصص للتربية الخاصة', f: 'توفر المدرسة الكوادر المتخصصة لخدمة المتعلمين ذوي الإعاقة', rx: /التربيه الخاصه|معلم التربيه الخاصه|اخصايي|الاخصايي|فريق متعدد التخصصات/, e: 'تشكيل الفريق المتخصص، ومؤهلاته، واجتماعاته' },
      { id: 'x4', x: 1, t: 'الانتقال والتهيئة للمتعلمين ذوي الإعاقة', f: 'تنفذ المدرسة خطط الانتقال والتهيئة للمتعلمين ذوي الإعاقة', rx: /الانتقال|خطه الانتقال|التهييه|تهييه/, e: 'خطط الانتقال والتهيئة وتقارير متابعتها' }] }] },
  { k: 'tl', d: 'التعليم والتعلم', c: '#0f766e', ic: '📚', S: [
    { s: 'بناء خبرات التعلم', I: [
      { id: 'b11', t: 'فرص تعلم متكافئة لذوي الإعاقة والموهوبين', f: 'تقدم المدرسة فرص تعلم متكافئة للمتعلمين ومنهم ذوو الإعاقة والموهوبون', rx: /ذوي الاعاقه|ذوو الاعاقه|ذوي الاحتياجات|صعوبات التعلم|الفروق الفرديه|التعليم المتمايز|بطء التعلم|المتعثرين|الدمج/, e: 'خطط التعليم المتمايز، وبرامج صعوبات التعلم والموهوبين' },
      { id: 'b12', t: 'تنفيذ المناهج وفق الخطط الدراسية', f: 'تنفذ المدرسة المناهج وفق الخطط الدراسية المعتمدة', rx: /المنهج|المناهج|توزيع المنهج|الخطه الفصليه|تحضير الدروس|تخطيط الدروس|خطه الماده|نظام المسارات|المسارات/, e: 'توزيع المناهج، ومتابعة تنفيذها، وخطط الدروس' },
      { id: 'b13', t: 'تنوع استراتيجيات التدريس', f: 'تنوع المدرسة استراتيجيات التدريس بما يلبي احتياجات المتعلمين', rx: /استراتيجي|التعلم النشط|التعلم التعاوني|زياره صفيه|زيارات صفيه|دروس تطبيقيه|درس تطبيقي|درس نموذجي|الصف المقلوب|التدريس الفعال/, e: 'الدروس التطبيقية، والزيارات الصفية، وتنوع الاستراتيجيات' },
      { id: 'b14', t: 'توظيف التعلم الإلكتروني', f: 'توظف المدرسة التعلم الإلكتروني في عمليات التعليم والتعلم', rx: /منصه مدرستي|مدرستي|التعلم الالكتروني|التعليم الالكتروني|الفصول الافتراضيه|منصات تعليميه|منصه عين|التعليم الرقمي|السبوره الذكيه/, e: 'تقارير منصة مدرستي، ونماذج المحتوى الرقمي وتفاعل الطلاب' },
      { id: 'b15', t: 'أنشطة تطبيقية مرتبطة بالحياة', f: 'تنفذ المدرسة أنشطة تطبيقية تربط التعلم بالحياة', rx: /مرتبطه بالحياه|بالحياه|التعلم بالمشروع|مشاريع|المشاريع|تجارب عمليه|التجارب العمليه|ستيم|steam|stem|تطبيقات حياتيه|المعرض العلمي/, e: 'المشاريع والتجارب العملية والمعارض المرتبطة بالحياة' },
      { id: 'b16', t: 'تنمية المهارات القرائية والعددية', f: 'تنمي المدرسة المهارات القرائية والكتابية والعددية', rx: /القراءه|قراءه|القراييه|الكتابه|الاملاء|العدديه|الحساب|نافس|الطلاقه/, e: 'برامج القراءة والكتابة والمهارات العددية ونتائجها' },
      { id: 'b17', t: 'تنمية مهارات التفكير العليا', f: 'تنمي المدرسة مهارات التفكير العليا لدى المتعلمين', rx: /التفكير|الناقد|حل المشكلات|الابداعي|البحث العلمي|العصف الذهني|مهارات عليا/, e: 'أنشطة التفكير الناقد وحل المشكلات والبحث العلمي' },
      { id: 'b18', t: 'تنمية المهارات العاطفية والاجتماعية', f: 'تنمي المدرسة المهارات العاطفية والاجتماعية لدى المتعلمين', rx: /الذكاء العاطفي|المهارات الاجتماعيه|مهارات الحياه|مهارات التواصل|الحوار|القياده الطلابيه|مهارات القياده|العمل الجماعي|ضبط الانفعال/, e: 'برامج مهارات الحياة والحوار والقيادة والعمل الجماعي' },
      { id: 'b19', t: 'تنمية المهارات الرقمية', f: 'تنمي المدرسة المهارات الرقمية لدى المتعلمين', rx: /المهارات الرقميه|البرمجه|الروبوت|الذكاء الاصطناعي|الامن السيبراني|الحاسب الالي|التقنيه الرقميه|الرقميه/, e: 'أندية البرمجة والروبوت، ومسابقات المهارات الرقمية' },
      { id: 'b110', t: 'تعزيز دافعية التعلم', f: 'تعزز المدرسة دافعية المتعلمين للتعلم', rx: /التحفيز|تحفيزي|تحفيزيه|الدافعيه|حوافز|تكريم المتفوقين|لوحه الشرف|المتفوقين|التميز الدراسي|التكريم|تكريم الطلاب/, e: 'برامج التحفيز وتكريم المتفوقين ولوحات الشرف' }] },
    { s: 'تقويم التعلم', I: [
      { id: 'b21', t: 'أساليب تقويم متنوعة', f: 'تطبق المدرسة أساليب تقويم متنوعة', rx: /التقويم البنايي|التقويم التكويني|اساليب التقويم|ادوات التقويم|اختبار قصير|اختبارات قصيره|اختبارات تشخيصيه|اختبار تشخيصي|بنك الاسيله|الاختبارات الفتريه|اختبارات محاكيه|اختبار محاكي/, e: 'نماذج أدوات التقويم المتنوعة والاختبارات التشخيصية' },
      { id: 'b22', t: 'تحليل نتائج التقويم وتوظيفها', f: 'تحلل المدرسة نتائج التقويم وتوظفها في تحسين التعلم', rx: /تحليل النتايج|تحليل نتايج|نتايج الاختبارات|تحليل الاختبارات|نتايج الطلاب|خطه علاجيه|الخطط العلاجيه|خطط علاجيه|برنامج علاجي|البرامج العلاجيه/, e: 'تقارير تحليل النتائج، والخطط العلاجية والإثرائية المبنية عليها' },
      { id: 'b23', t: 'تقديم التغذية الراجعة', f: 'تقدم المدرسة التغذية الراجعة للمتعلمين وأسرهم', rx: /التغذيه الراجعه|تغذيه راجعه|تقارير الطلاب|اشعارات|التقارير الدوريه|تقرير اداء الطالب/, e: 'نماذج التغذية الراجعة والتقارير الدورية للطلاب والأسر' }] }] },
  { k: 'out', d: 'نواتج التعلم', c: '#7c3aed', ic: '🎯', S: [
    { s: 'التحصيل التعليمي', I: [
      { id: 'c11', t: 'نتائج الاختبارات التحصيلية', f: 'يحقق المتعلمون نتائج متقدمة في الاختبارات التحصيلية', rx: /التحصيلي|تحصيلي|الاختبار التحصيلي|الاختبارات الوطنيه|اختبارات نافس|نتايج الاختبارات النهاييه|معدلات التحصيل|التحصيل الدراسي|لجنه التحصيل/, e: 'نتائج التحصيلي ومقارنتها، وبرامج الاستعداد للاختبارات' },
      { id: 'c12', t: 'نتائج اختبارات القدرات', f: 'يحقق المتعلمون نتائج متقدمة في اختبارات القدرات', rx: /القدرات|قدرات/, e: 'نتائج القدرات ومقارنتها، وبرامج التهيئة لها' }] },
    { s: 'التطور الشخصي والصحي والاجتماعي', I: [
      { id: 'c21', t: 'الاعتزاز بالقيم والهوية الوطنية', f: 'يعتز المتعلمون بالقيم الإسلامية والهوية الوطنية', rx: /الاعتزاز|الهويه|الولاء|الانتماء|المواطنه|اليوم الوطني|يوم التاسيس/, e: 'مشاركات الطلاب في المناسبات الوطنية وقياس أثرها' },
      { id: 'c22', t: 'اتجاهات إيجابية نحو الذات', f: 'يظهر المتعلمون اتجاهات إيجابية نحو ذواتهم', rx: /تقدير الذات|الثقه بالنفس|بناء الذات|تطوير الذات|الاتجاهات الايجابيه|الطموح/, e: 'برامج تقدير الذات وبناء الثقة وقياس أثرها' },
      { id: 'c23', t: 'الممارسات الصحية', f: 'يلتزم المتعلمون بالممارسات الصحية', rx: /الصحه|صحيه|التغذيه|الموجه الصحي|التوعيه الصحيه|التدخين|اللياقه|النشاط البدني|الرياضه|بطوله|الوزن/, e: 'برامج التوعية الصحية والنشاط البدني وقياساتها' },
      { id: 'c24', t: 'المشاركة في الأنشطة المجتمعية والتطوعية', f: 'يشارك المتعلمون في الأنشطة المجتمعية والتطوعية', rx: /تطوع|التطوعي|التطوعيه|خدمه المجتمع|مبادره مجتمعيه|مبادرات مجتمعيه|ساعات التطوع|العمل التطوعي/, e: 'المبادرات التطوعية وساعات التطوع المسجلة' },
      { id: 'c25', t: 'الالتزام بالسلوك والانضباط', f: 'يلتزم المتعلمون بالسلوك الإيجابي والانضباط', rx: /الانضباط|المواظبه|السلوك الايجابي|نسبه الحضور|الفصل المنضبط|الحضور/, e: 'نسب الحضور والانضباط وتطورها' },
      { id: 'c26', t: 'البحث والتعلم الذاتي', f: 'يمارس المتعلمون البحث والتعلم الذاتي', rx: /التعلم الذاتي|البحث العلمي|بحوث|القراءه الحره|المكتبه|مصادر التعلم/, e: 'البحوث الطلابية ومشاريع التعلم الذاتي' },
      { id: 'c27', t: 'الاعتزاز بالثقافة واحترام التنوع', f: 'يعتز المتعلمون بثقافتهم ويحترمون التنوع', rx: /الثقافه|التنوع|التسامح|التعايش|احترام الاخر|الحوار/, e: 'برامج التسامح والحوار والتعايش' }] }] },
  { k: 'env', d: 'البيئة المدرسية', c: '#ca8a04', ic: '🌿', S: [
    { s: 'المبنى المدرسي', I: [
      { id: 'd11', t: 'تنظيم المبنى المدرسي وملاءمته', f: 'المبنى المدرسي منظم وملائم للتعلم', rx: /المبني|الممرات|الساحه|الساحات|اللوحات الارشاديه|لوحات ارشاديه|تجميل|تشجير|الهويه البصريه|البييه المدرسيه|بييه جاذبه/, e: 'صور تنظيم المبنى واللوحات الإرشادية والتجميل' },
      { id: 'd12', t: 'فصول ومعامل ملائمة', f: 'الفصول والمعامل ملائمة ومجهزة للتعلم', rx: /المعامل|معمل|مختبر|المختبرات|غرفه المصادر|مصادر التعلم|التجهيزات|التكييف|الاضاءه|الفصول الدراسيه|تجهيز الفصول/, e: 'صور الفصول والمعامل وتجهيزاتها' },
      { id: 'd13', t: 'المرافق والخدمات المساندة', f: 'المرافق والخدمات المساندة متوفرة وملائمة', rx: /المرافق|المقصف|دورات المياه|المصلي|المسجد|الملعب|الصاله|العياده|المكتبه|غرفه الانتظار/, e: 'صور المرافق والخدمات المساندة وجاهزيتها' }] },
    { s: 'الأمن والسلامة', I: [
      { id: 'd21', t: 'متطلبات الأمن والسلامة', f: 'تطبق المدرسة متطلبات الأمن والسلامة', rx: /الامن والسلامه|السلامه|الاخلاء|اخلاء|الحريق|طفايات|طفايه|الدفاع المدني|احتماء|الاحتماء|الطواري|الانذار|الاسعافات|خطه الاخلاء|فريق السلامه/, e: 'خطة الإخلاء والتجارب الوهمية، وفحص أدوات السلامة، وتدريب فريق السلامة' },
      { id: 'd22', t: 'الصيانة الدورية', f: 'تنفذ المدرسة الصيانة الدورية للمبنى والتجهيزات', rx: /صيانه|الصيانه|ترميم|اصلاح|اعطال/, e: 'سجل الصيانة الدورية وصور قبل وبعد' },
      { id: 'd23', t: 'النظافة', f: 'تحافظ المدرسة على نظافة المبنى والمرافق', rx: /النظافه|نظافه|التعقيم|تعقيم|نظيف/, e: 'جداول النظافة ومتابعتها وصور المرافق' }] }] }
];
const PF_STD_LV = v => v >= 90 ? ['التميز', '#16a34a'] : v >= 75 ? ['التقدم', '#0ea5e9'] : v >= 50 ? ['الانطلاق', '#f59e0b'] : ['التهيئة', '#dc2626'];
function pfStdCfg() { const P = PO(); if (!P.std || typeof P.std !== 'object') P.std = {}; const C = P.std; ['sc', 'on', 'off'].forEach(k => { if (!C[k] || typeof C[k] !== 'object') C[k] = {}; }); if (!C.tr) C.tr = 'gen'; return C; }
function pfStdList() { const tr = pfStdCfg().tr; return PF_STD.map(D => ({ D, S: D.S.map(S => ({ s: S.s, I: S.I.filter(i => !i.x || tr === 'dmj') })).filter(S => S.I.length) })); }
const pfStdAll = () => pfStdList().flatMap(x => x.S.flatMap(S => S.I.map(I => Object.assign({ D: x.D, s: S.s }, I))));
const pfStdNum = v => { const n = parseFloat(toWestern(String(v == null ? '' : v)).replace(/[٫,]/g, '.').replace(/[^\d.]/g, '')); return isFinite(n) && n >= 0 && n <= 100 ? Math.round(n * 100) / 100 : null; };

/* ---------- المواءمة: البرنامج يرتبط بالمؤشر من عنوانه/أثره، والشاهد من اسمه ونصه — وتحكمك اليدوي يعلو كل شيء ---------- */
let PF_STDC = null, PF_STDK = '';
function pfStd() {
  const P = PO(), D = portDoms(), C = pfStdCfg(), I = pfIntel();
  const key = I.n + '|' + P.files.map(f => f.id.slice(0, 5) + f.dom + f.prog + (f.txt ? String(f.txt).length : 0)).join(',') + '|' + D.map(d => d.id + d.pr.map(p => (p.t || '') + (p.imp || '').length).join('.')).join(',') + '|' + JSON.stringify([C.tr, C.on, C.off, C.sc]);
  if (PF_STDC && PF_STDK === key) return PF_STDC;
  const progs = []; D.forEach(d => d.pr.forEach((p, pi) => { if ((p.t || '').trim()) progs.push({ d, p, pi, k: d.id + '|' + pi, tx: normName(p.t + ' ' + (p.imp || '') + ' ' + (p.tgt || '')), F: P.files.filter(f => f.dom === d.id && f.prog === pi) }); }));
  const ftx = {}; P.files.forEach(f => { ftx[f.id] = normName(String(f.name || '').replace(/\.[^.]+$/, '').replace(/[_\-]+/g, ' ') + ' ' + String(f.txt || '').slice(0, 1500)); });
  const L = pfStdAll().map(x => {
    const on = new Set(C.on[x.id] || []), off = new Set(C.off[x.id] || []);
    const auto = progs.filter(o => x.rx.test(o.tx) || o.F.filter(f => x.rx.test(ftx[f.id])).length >= 2).map(o => o.k);
    const keys = new Set([...auto.filter(k => !off.has(k)), ...[...on].filter(k => progs.some(o => o.k === k))]);
    const PR = progs.filter(o => keys.has(o.k)), ev = new Set(PR.flatMap(o => o.F));
    P.files.forEach(f => { if (f.dom === 'gen' || ev.has(f) || off.has(f.dom + '|' + f.prog)) return; if (D.some(d => d.id === f.dom) && x.rx.test(ftx[f.id])) ev.add(f); });
    const E = [...ev].sort((a, b) => ((I.S[b.id] || {}).s || 0) - ((I.S[a.id] || {}).s || 0)), best = E.length ? ((I.S[E[0].id] || {}).s || 0) : 0, ks = new Set(E.flatMap(f => (I.S[f.id] || {}).K || []));
    const lv = !E.length && !PR.length ? 0 : E.length >= 3 && (ks.has('qyas') || best >= 70) ? 3 : E.length >= 2 || best >= 50 ? 2 : 1;
    const sc = pfStdNum(C.sc[x.id]);
    return Object.assign({}, x, { PR, E, auto: new Set(auto), lv, best, ks, sc, gap: sc != null && sc < 90 ? +(90 - sc).toFixed(2) : 0 });
  });
  const byD = pfStdList().map(z => { const Li = L.filter(x => x.D === z.D), sc = Li.filter(x => x.sc != null); return { D: z.D, L: Li, cov: Li.filter(x => x.E.length).length, avg: sc.length ? Math.round(sc.reduce((a, x) => a + x.sc, 0) / sc.length * 100) / 100 : null }; });
  /* أولويات داخلية: الفجوة عن «التميز» أولاً، ثم المؤشر بلا شاهد، ثم الضعيف التوثيق */
  const pri = L.map(x => ({ x, w: x.gap * 3 + (x.lv === 0 ? 30 : x.lv === 1 ? 12 : 0) + (x.sc != null && x.sc < 75 ? 20 : 0) })).filter(z => z.w > 0).sort((a, b) => b.w - a.w);
  PF_STDC = { L, byD, progs, pri, cov: L.filter(x => x.E.length).length, tot: L.length, nsc: L.filter(x => x.sc != null).length }; PF_STDK = key; return PF_STDC;
}
const pfStdCut = (t, n) => { t = String(t || ''); return t.length > n ? t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : t; };

/* ---------- بطاقة «معايير التقويم» داخل التطبيق (للمدرسة) ---------- */
let PF_STD_OPEN = '';
function portStdCard() {
  const C = pfStdCfg(), X = pfStd(), r = 34, Lc = 2 * Math.PI * r, pc = X.tot ? Math.round(X.cov / X.tot * 100) : 0, lc = pc >= 85 ? '#16a34a' : pc >= 65 ? '#0ea5e9' : pc >= 45 ? '#f59e0b' : '#dc2626';
  const hd = `<div class="pst-hd"><div class="pin-ring"><svg viewBox="0 0 84 84" width="104" height="104"><circle cx="42" cy="42" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="9"/><circle cx="42" cy="42" r="${r}" fill="none" stroke="${lc}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${Lc * pc / 100} ${Lc}" transform="rotate(-90 42 42)"/></svg><b>${X.cov}</b><small style="color:${lc}">من ${X.tot} مؤشراً</small></div>
    <div><b>مواءمة الملف مع معايير التقويم المدرسي</b><p>كل برنامج وشاهد يُربط تلقائياً بمؤشره في المعايير. صحّح أي ربط بزر 🔗، وأدخل درجة المدرسة في كل مؤشر (من تقرير التقويم أو خطة التحسين) لتظهر الفجوة عن «التميز» وأولويات رفعها.</p>
    <label class="pst-tr">المؤشرات: <select class="in" data-pa="stdTr"><option value="gen"${C.tr === 'gen' ? ' selected' : ''}>المؤشرات العامة</option><option value="dmj"${C.tr === 'dmj' ? ' selected' : ''}>العامة + مؤشرات برامج الدمج</option></select></label>
    <div class="pst-db">${X.byD.map(z => `<div><span>${z.D.ic} ${z.D.d}</span><i><em style="width:${Math.max(3, z.L.length ? z.cov / z.L.length * 100 : 0)}%;background:${z.D.c}"></em></i><b>${z.cov}/${z.L.length}</b>${z.avg != null ? `<em class="pst-av" style="background:${PF_STD_LV(z.avg)[1]}" title="متوسط الدرجات التي أدخلتها">${z.avg}%</em>` : ''}</div>`).join('')}</div></div></div>`;
  const pri = X.pri.length ? `<div class="pin-sec pin-pri"><h4>🎯 أولويات رفع التقييم <small>(تظهر لك فقط — لا تظهر في الملف المسلَّم)</small></h4>${X.pri.slice(0, 6).map((z, i) => { const x = z.x; return `<div><i>${i + 1}</i><p><b>${esc(x.t)}</b><small>${x.sc != null ? `درجته ${x.sc}% «${PF_STD_LV(x.sc)[0]}»${x.gap ? ` — الفجوة ${x.gap} نقطة عن التميز (90%)` : ''} · ` : ''}${x.lv === 0 ? 'لا شاهد مرتبط بعد · ' : x.lv === 1 ? 'توثيقه ضعيف · ' : ''}الشواهد المقترحة: ${esc(x.e)}</small></p><button type="button" class="btn sm ghost" data-pa="stdLk" data-id="${x.id}">🔗 ربط</button></div>`; }).join('')}</div>` : '<div class="pin-sec"><h4>✅ كل المؤشرات موثّقة — ولا فجوات في الدرجات المدخلة</h4></div>';
  const st = x => x.lv ? `<span class="pst-s l${x.lv}" title="${x.E.length} ${pfW(x.E.length, 'شاهد')} · ${x.PR.length} ${pfW(x.PR.length, 'برنامج')}">${x.E.length ? `${x.lv === 3 ? '★' : '✓'} ${x.E.length}` : '<small>بلا شاهد</small>'}</span>` : '<span class="pst-s l0" title="لا شاهد مرتبط">—</span>';
  const lk = x => { if (PF_STD_OPEN !== x.id) return ''; const ks = new Set(x.PR.map(o => o.k));
    return `<div class="pst-lk"><small>لمسة على أي برنامج تربطه بهذا المؤشر أو تفكّه (✓ = مرتبط · 🪄 = اقترحه النظام) — تعديلك يُحفظ ولا يُلغى:</small>${X.progs.length ? portDoms().filter(d => X.progs.some(o => o.d === d)).map(d => `<div class="pst-pg"><b style="color:${d.c}">${d.ic} ${esc(d.t)}</b><div>${X.progs.filter(o => o.d === d).map(o => `<button type="button" class="pst-ch${ks.has(o.k) ? ' on' : ''}" style="--c:${d.c}" data-pa="stdPr" data-id="${x.id}" data-k="${o.k}" aria-pressed="${ks.has(o.k)}">${ks.has(o.k) ? '✓ ' : '+ '}${esc(o.p.t)}${o.F.length ? ` <small>📎${o.F.length}</small>` : ''}${x.auto.has(o.k) ? ' <small>🪄</small>' : ''}</button>`).join('')}</div></div>`).join('') : '<p class="hint">أضف برامج في مرحلة «المجالات والبرامج» أولاً.</p>'}
      ${x.E.length ? `<p class="pst-ev"><b>الشواهد الداعمة (${x.E.length}):</b> ${x.E.slice(0, 8).map(f => `<button type="button" class="pst-f" data-pa="intelOpen" data-id="${f.id}">${esc(pfStdCut(String(f.name || '').replace(/\.[^.]+$/, ''), 28))}</button>`).join('')}${x.E.length > 8 ? ` <small>+${x.E.length - 8}</small>` : ''}</p>` : ''}
      <p class="pst-sg">💡 شواهد يقوّي بها المقيّم هذا المؤشر: ${esc(x.e)}</p></div>`; };
  const list = X.byD.map((z, di) => `<details class="pst-d"${di === 0 || z.L.some(x => x.id === PF_STD_OPEN) ? ' open' : ''}><summary style="--c:${z.D.c}">${z.D.ic} ${z.D.d} <small>${z.cov} من ${z.L.length} مغطّى</small></summary>
    ${pfStdList().find(q => q.D === z.D).S.map(S => `<h5>${esc(S.s)}</h5>${S.I.map(i => { const x = z.L.find(y => y.id === i.id); return `<div class="pst-r${PF_STD_OPEN === x.id ? ' op' : ''}">${st(x)}<b>${esc(x.t)}</b><input class="in pst-sc" data-pa="stdSc" data-id="${x.id}" inputmode="decimal" placeholder="%" value="${x.sc == null ? '' : x.sc}" aria-label="درجة المؤشر"${x.sc != null ? ` style="border-color:${PF_STD_LV(x.sc)[1]};color:${PF_STD_LV(x.sc)[1]}"` : ''}><button type="button" class="pst-lb" data-pa="stdLk" data-id="${x.id}" aria-label="ربط البرامج">🔗</button></div>${lk(x)}`; }).join('')}`).join('')}</details>`).join('');
  const imp = `<details class="pst-im"${X.nsc ? '' : ' open'}><summary>📥 استيراد درجات المؤشرات</summary><p class="hint">ارفع ملف <b>خطة التحسين</b> أو تقرير التقويم (PDF من منصة تميز) — يقرأه النظام ويتعرّف على كل مؤشر ونسبته تلقائياً. أو الصق نصه في الخانة. الدرجات تُحفظ في بيانات مدرستك فقط.</p><label class="btn pri pst-up">📄 ارفع ملف PDF<input type="file" accept="application/pdf,.pdf" data-pa="stdPdf" hidden></label><textarea class="in" id="pfStdPaste" rows="3" placeholder="مثال: تدعم المدرسة منسوبيها للحصول على الرخصة المهنية … حقق المؤشر نسبة 75.25%"></textarea><div class="acts"><button type="button" class="btn sm" data-pa="stdImp">📥 استيراد النص الملصق</button>${X.nsc ? `<button type="button" class="btn sm ghost" data-pa="stdClr">مسح الدرجات (${X.nsc})</button>` : ''}</div></details>`;
  const rp = `<div class="pst-rp"><button type="button" class="btn pri" data-pa="stdRep" data-g="1">🖨️ تقرير المؤشرات التي تحتاج شواهد</button><button type="button" class="btn" data-pa="stdRep" data-g="0">📑 التقرير التفصيلي الكامل</button><small>معاينة ثم PDF أو Word أو طباعة أو إرسال — للاستخدام الداخلي</small></div>`;
  return `<div class="pin pst">${hd}${rp}${pri}<div class="pin-sec"><h4>📋 المؤشرات وشواهدها <small>★ قوي · ✓ موثّق · — بلا شاهد</small></h4>${list}</div>${imp}</div>`;
}

/* ---------- استيراد الدرجات من نص منسوخ (يتحمّل أخطاء النسخ من PDF) ---------- */
const pfBig = s => { const t = normName(String(s || '')).replace(/[^ء-ي]/g, ''), B = new Set(); for (let i = 0; i < t.length - 1; i++) B.add(t.slice(i, i + 2)); return B; };
const pfDice = (A, B) => { if (!A.size || !B.size) return 0; let n = 0; A.forEach(x => { if (B.has(x)) n++; }); return 2 * n / (A.size + B.size); };
function pfStdParse(txt) {
  const L = pfStdAll(), FB = L.map(x => [x, pfBig(x.f), pfBig(x.t)]), out = {};
  const lines = toWestern(String(txt || '')).replace(/[٫]/g, '.').split(/\n+|(?=الإجراء\s*\d)|(?=اإلجراء\s*\d)/).map(s => s.trim()).filter(Boolean);
  let cur = null;
  lines.forEach(ln => {
    const B = pfBig(ln.replace(/\d+(\.\d+)?\s*%|%\s*\d+(\.\d+)?/g, ' ')); let best = null, bs = 0;
    const B2 = pfBig([...ln].reverse().join(''));
    if (B.size >= 8) FB.forEach(([x, f, t]) => { const s = Math.max(pfDice(B, f), pfDice(B, t) * .96, pfDice(B2, f), pfDice(B2, t) * .96); if (s > bs) { bs = s; best = x; } });
    if (best && bs >= .6) cur = best;
    const m = ln.match(/(?:نسب[ةه]|نسبه|المؤشر|درج[ةه])?[^%\d]{0,25}?%\s*(\d{1,3}(?:\.\d+)?)|(\d{1,3}(?:\.\d+)?)\s*%/);
    if (m && cur) { const v = pfStdNum(m[1] || m[2]); if (v != null && out[cur.id] == null) { out[cur.id] = v; cur = null; } }
  });
  return out;
}

/* ---------- صفحة الملف (PDF/طباعة) «المعايير وشواهدها» — إيجابية فقط: ما وُثّق فعلاً ---------- */
function portStdRows() { const X = pfStd(); return X.byD.map(z => ({ D: z.D, R: z.L.filter(x => x.lv && x.E.length) })).filter(z => z.R.length); }
function portStdSlides() {
  const G = portStdRows(); if (!G.length) return []; const tot = G.reduce((a, z) => a + z.R.length, 0), nE = new Set(G.flatMap(z => z.R.flatMap(x => x.E.map(f => f.id)))).size;
  const pages = [], cap = 24; let cur = [], u = 0;
  G.forEach(z => { let R = z.R.slice(); while (R.length) { const room = Math.max(2, Math.floor(cap - u - 1.6)); if (u && room < 3) { pages.push(cur); cur = []; u = 0; continue; } const part = R.slice(0, cap - u - 1.6 < R.length ? room : R.length); cur.push({ D: z.D, R: part, c: R.length < z.R.length }); u += part.length + 1.6; R = R.slice(part.length); if (R.length) { pages.push(cur); cur = []; u = 0; } } });
  if (cur.length) pages.push(cur);
  const blk = b => `<div class="pstx-d" style="--c:${b.D.c}"><h4>${b.D.ic} ${b.D.d}${b.c ? ' <small>(تابع)</small>' : ''}</h4>${b.R.map(x => `<div class="pstx-r"><i>${x.lv === 3 ? '★' : '✓'}</i><b>${esc(x.t)}</b><span>${esc(x.PR.slice(0, 2).map(o => pfStdCut(o.p.t, 34)).join(' · ') || pfStdCut(pfPlace(x.E[0]), 34))}</span><em>📎 ${x.E.length}</em></div>`).join('')}</div>`;
  return pages.map((pg, pi) => `<h2 class="ps-h">المعايير وشواهدها${pi ? ' <small>(تابع)</small>' : ''}</h2>${pi ? '' : `<p class="ps-sub">مواءمة برامج المدرسة وشواهدها مع مؤشرات معايير التقويم المدرسي — ${tot} ${pfW(tot, 'مؤشر')} مدعوماً بـ${pfNum(nE)} ${pfW(nE, 'شاهد')}</p>`}
    <div class="pstx">${(() => { const A = [], B = []; let a = 0, b = 0; pg.forEach(x => { const w = x.R.length + 1.6; if (a <= b) { A.push(x); a += w; } else { B.push(x); b += w; } }); return [A, B].map(col => `<div class="pstx-col">${col.map(blk).join('')}</div>`).join(''); })()}</div>`);
}
const portStdWeb = () => { const G = portStdRows(); if (!G.length) return null; return G.map(z => ({ t: z.D.d, ic: z.D.ic, c: z.D.c, R: z.R.map(x => ({ t: x.t, s: x.s, q: x.lv === 3 ? 1 : 0, n: x.E.length, p: x.PR.slice(0, 3).map(o => o.p.t) })) })); };

/* ---------- ٣) التقرير الوصفي لكل مجال: من بياناتك وشواهدك الفعلية فقط ---------- */
const pfAcc = (n, one, two, k) => n === 1 ? one : n === 2 ? two : `${pfNum(n)} ${pfW(n, k)}`;
function pfRepGen(d) {
  const I = pfIntel(), P = PO(), O = I.progs.filter(o => o.d.id === d.id); if (!O.length) return '';
  const n = O.length, exe = portProgN(d), F = P.files.filter(f => f.dom === d.id), R = F.filter(f => ((I.S[f.id] || {}).K || []).includes('rasmi')).length;
  const ben = d.pr.reduce((a, p) => a + ((p.t || '').trim() && !p.benOff ? pfBen(p) : 0), 0);
  let t = `نفّذت المدرسة في مجال «${d.t}» ${pfAcc(n, 'برنامجاً واحداً', 'برنامجين', 'برنامج')}${exe > n ? ` بواقع ${pfNum(exe)} ${pfW(exe, 'تنفيذ')}` : ''}`;
  if (ben) t += `، استفاد منها ${pfNum(ben)} ${ben === 1 ? 'مستفيد' : ben === 2 ? 'مستفيدان' : ben % 100 >= 3 && ben % 100 <= 10 ? 'مستفيدين' : 'مستفيداً'}`;
  if (F.length) t += `، ووُثّقت ${F.length === 1 ? 'بشاهد واحد' : F.length === 2 ? 'بشاهدين' : `بـ${pfNum(F.length)} ${pfW(F.length, 'شاهد')}`}${R ? ` منها ${R === 1 ? 'شاهد رسمي' : R === 2 ? 'شاهدان رسميان' : `${R} ${R % 100 >= 3 && R % 100 <= 10 ? 'شواهد رسمية' : 'شاهداً رسمياً'}`}` : ''}`;
  t += '.';
  const top = O.slice().sort((a, b) => b.sc - a.sc || b.F.length - a.F.length).slice(0, 3).map(o => `«${o.p.t.trim()}»`);
  if (n > 1) t += ` ومن أبرزها: ${top.join('، و')}.`;
  const imp = O.map(o => (o.p.imp || '').trim()).filter(Boolean)[0]; if (imp) t += ` ${/[.!؟]$/.test(imp) ? imp : imp + '.'}`;
  const M = O.flatMap(o => o.M).filter(x => !(x.k === 'ab' && x.d < 0 && !/غياب|تاخر|تسرب|تنمر|مخالف|حوادث|اصابات/.test(normName(x.l || ''))) && x.k !== 'dn').slice(0, 2);
  if (M.length) t += ` وأظهرت الشواهد أثراً مقاساً: ${M.map(pfMetricTx).join('؛ ')}.`;
  const cy = O.filter(o => o.cyc.every(Boolean)).length; if (cy) t += ` واكتملت دورة التوثيق (تخطيط ← تنفيذ ← قياس أثر) في ${cy === n ? (n === 1 ? 'البرنامج' : 'جميع برامجه') : cy === 1 ? 'برنامج واحد' : cy === 2 ? 'برنامجين' : `${cy} ${pfW(cy, 'برنامج')}`}.`;
  try { const X = pfStd(), ks = new Set(O.map(o => o.d.id + '|' + o.pi)), S = X.L.filter(x => x.PR.some(o => ks.has(o.k))).map(x => `«${x.t}»`).slice(0, 3); if (S.length) t += ` وتدعم هذه البرامج من مؤشرات معايير التقويم المدرسي: ${S.join('، و')}.`; } catch (e) { }
  return t;
}
const pfRep = d => { const R = PO().rep || {}; return typeof R[d.id] === 'string' && R[d.id].trim() ? R[d.id] : pfRepGen(d); };
function portRepCard() {
  const D = portDoms().filter(d => portPrN(d)), R = PO().rep || {};
  if (!D.length) return '<p class="pf-hint">أضف برامج للمجالات وسيُكتب لكل مجال تقرير وصفي تلقائياً من شواهدك الفعلية.</p>';
  return `<p class="hint">فقرة لكل مجال تُكتب تلقائياً من بياناتك فقط (البرامج، مرات التنفيذ، المستفيدون، الشواهد، الأثر المقاس، المؤشرات المدعومة) — بلا أي رقم مختلَق. عدّل أي فقرة كما تشاء، أو أعدها للتوليد التلقائي.</p>${D.map(d => { const man = typeof R[d.id] === 'string' && R[d.id].trim(); return `<div class="prp" style="--c:${d.c}"><div class="prp-h"><b>${d.ic} ${esc(d.t)}</b>${man ? `<button type="button" class="btn sm ghost" data-pa="repGen" data-d="${d.id}">🪄 إعادة التوليد التلقائي</button>` : '<small>🪄 تلقائي — يتحدّث مع كل شاهد</small>'}</div><textarea class="in" rows="4" data-pa="repTx" data-d="${d.id}">${esc(pfRep(d))}</textarea></div>`; }).join('')}`;
}
function portRepSlides() {
  const D = portDoms().filter(d => portPrN(d) && pfRep(d)); if (!D.length) return []; const pages = []; let cur = [], u = 0;
  D.forEach(d => { const w = 128 + 50 * Math.ceil(pfRep(d).length / 185); if (cur.length && u + w > 940) { pages.push(cur); cur = []; u = 0; } cur.push(d); u += w; }); if (cur.length) pages.push(cur);
  return pages.map((L, i) => `<h2 class="ps-h">التقرير الوصفي للمجالات${i ? ' <small>(تابع)</small>' : ''}</h2><div class="prpx">${L.map(d => `<div class="prpx-c" style="--c:${d.c}"><h4>${d.ic} ${esc(d.t)}</h4><p data-pe="rep.${d.id}">${esc(pfRep(d))}</p></div>`).join('')}</div>`);
}

/* ---------- ٢) تتبّع الأثر عبر الفصول (من نسخ الفصول المحفوظة) ---------- */
function pfTrendSeries() {
  const P = PO(), V = (P.snaps || []).slice().sort((a, b) => a.ts - b.ts).map(v => ({ n: v.name, s: v.sum || {} })); V.push({ n: 'الآن', s: portSum0(), now: 1 });
  const M = [['prog', 'البرامج', '#4338ca'], ['exe', 'مرات التنفيذ', '#7c3aed'], ['ev', 'الشواهد', '#0284c7'], ['ben', 'المستفيدون', '#16a34a'], ['rd', 'جاهزية الملف %', '#0f766e'], ['cov', 'مؤشرات المعايير المغطّاة', '#ca8a04'], ['idx', 'مؤشر جودة التوثيق', '#db2777'], ['t', 'التحصيلي', '#b45309'], ['q', 'القدرات', '#be123c']];
  return { V, M: M.map(([k, t, c]) => ({ k, t, c, v: V.map(x => { const y = x.s[k]; return y == null || y === '' || isNaN(+y) ? null : +y; }) })).filter(m => m.v.filter(v => v != null).length >= 2) };
}
function portTrendCard() {
  const T = pfTrendSeries(); if (T.V.length < 2) return '<p class="pf-hint">احفظ نسخة لكل فصل من «نسخ الفصول الدراسية» — وستظهر هنا منحنيات تطوّر مدرستك تلقائياً (البرامج، الشواهد، المستفيدون، تغطية المعايير، جودة التوثيق، نواتج التعلم).</p>';
  if (!T.M.length) return '<p class="pf-hint">لا توجد مؤشرات مشتركة كافية بين النسخ للمقارنة بعد.</p>';
  const sp = m => { const W = 220, H = 64, pts = m.v.map((v, i) => [i, v]).filter(p => p[1] != null), mn = Math.min(...pts.map(p => p[1])), mx = Math.max(...pts.map(p => p[1])), X = i => 10 + i * (W - 20) / Math.max(1, T.V.length - 1), Y = v => mx === mn ? H / 2 : H - 10 - (v - mn) / (mx - mn) * (H - 22);
    const a = pts[0][1], b = pts[pts.length - 1][1], dl = +(b - a).toFixed(2);
    return `<div class="ptr-c"><div class="ptr-h"><span>${m.t}</span><b style="color:${m.c}">${pfNum(b)}</b><em class="${dl > 0 ? 'up' : dl < 0 ? 'dn' : ''}">${dl ? `${dl > 0 ? '▲' : '▼'} <bdi dir="ltr">${dl > 0 ? '+' : '−'}${pfNum(Math.abs(dl))}</bdi>` : '='}</em></div><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><polyline fill="none" stroke="${m.c}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${pts.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}"/>${pts.map(p => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.4" fill="#fff" stroke="${m.c}" stroke-width="2"><title>${esc(T.V[p[0]].n)}: ${p[1]}</title></circle>`).join('')}</svg></div>`; };
  return `<p class="hint">من ${T.V.length - 1} ${pfW(T.V.length - 1, 'نسخة')} محفوظة حتى الآن: ${T.V.map(v => esc(v.n)).join(' ← ')}</p><div class="ptr">${T.M.map(sp).join('')}</div>`;
}
/* تُحفظ مع كل نسخة: تغطية المعايير ومؤشر جودة التوثيق — لتتبّعها عبر الفصول */
if (typeof portSum0 === 'function') { const _s0 = portSum0; portSum0 = function () { const o = _s0(); try { o.cov = pfStd().cov; o.idx = pfIntel().idx; } catch (e) { } return o; }; }

/* ---------- ٤) فهم الصور: بصمة إدراكية للتكرار البصري + تمييز صور المستندات ---------- */
const PF_VQ = new Set(); let PF_VRUN = false;
async function pfVisRun() {
  if (PF_VRUN) return; PF_VRUN = true; let ch = 0;
  try { const P = PO(), L = P.files.filter(f => pfIsImgRec(f) && !f.vh && !PF_VQ.has(f.id)).slice(0, 60);
    for (const f of L) { PF_VQ.add(f.id); const u = pfAnyImg(f.id); if (!u) continue; const im = new Image(); await new Promise(r => { im.onload = im.onerror = r; im.src = u; }); if (!im.naturalWidth) continue;
      const c = document.createElement('canvas'); c.width = 9; c.height = 8; const x = c.getContext('2d'); x.drawImage(im, 0, 0, 9, 8); const d = x.getImageData(0, 0, 9, 8).data, g = i => .299 * d[i * 4] + .587 * d[i * 4 + 1] + .114 * d[i * 4 + 2];
      let h = ''; for (let y = 0; y < 8; y++) { let n = 0; for (let k = 0; k < 8; k++) n = n * 2 + (g(y * 9 + k) > g(y * 9 + k + 1) ? 1 : 0); h += n.toString(16).padStart(2, '0'); }
      const c2 = document.createElement('canvas'); c2.width = c2.height = 32; const x2 = c2.getContext('2d'); x2.drawImage(im, 0, 0, 32, 32); const e = x2.getImageData(0, 0, 32, 32).data; let wh = 0, sat = 0;
      for (let i = 0; i < 1024; i++) { const r = e[i * 4], gg = e[i * 4 + 1], b = e[i * 4 + 2], mx = Math.max(r, gg, b), mn = Math.min(r, gg, b); if (mn > 205) wh++; sat += mx ? (mx - mn) / mx : 0; }
      f.vh = h; f.vd = wh / 1024 > .5 && sat / 1024 < .16 ? 1 : 0; ch++; }
  } catch (e) { }
  PF_VRUN = false; if (ch) { save(); if (TAB === 'port') { const y = scrollY; render(); scrollTo(0, y); } }
}
const pfHam = (a, b) => { let n = 0; for (let i = 0; i < 16; i++) { let x = parseInt(a[i], 16) ^ parseInt(b[i], 16); while (x) { n += x & 1; x >>= 1; } } return n; };
/* المكررات البصرية: نفس الصورة تقريباً (حتى بعد ضغط أو تغيير مقاس أو اسم) — تُبقى الأقوى وتُعلَّم النسخ */
function pfVisDup() { const L = PO().files.filter(f => f.vh && f.vh.length === 16), out = new Set();
  for (let i = 0; i < L.length; i++) for (let j = 0; j < i; j++) if (!out.has(L[j].id) && pfHam(L[i].vh, L[j].vh) <= 4) { out.add(L[i].id); break; } return out; }
/* تمييز الصور: ميداني أم مستند مصوّر — وتنبيه البرنامج الذي ليس فيه صورة تنفيذ ميدانية واحدة */
function pfVisStats() { const P = PO(), I = pfIntel(), im = P.files.filter(f => f.vh), doc = im.filter(f => f.vd).length;
  const onlyDoc = I.progs.filter(o => { const x = o.F.filter(f => f.vh); return x.length >= 2 && x.every(f => f.vd); }); return { n: im.length, doc, ph: im.length - doc, onlyDoc }; }

/* ---------- الربط بالأحداث ---------- */
document.addEventListener('change', e => { const el = e.target; if (TAB !== 'port' || !el.dataset) return; const a = el.dataset.pa; if (!/^(stdTr|stdSc)$/.test(a || '')) return; const C = pfStdCfg(), y = scrollY;
  if (a === 'stdTr') C.tr = el.value === 'dmj' ? 'dmj' : 'gen';
  if (a === 'stdSc') { const v = pfStdNum(el.value); if (v == null) delete C.sc[el.dataset.id]; else C.sc[el.dataset.id] = v; if (el.value.trim() && v == null) toast('أدخل نسبة بين 0 و 100', true); }
  PF_STDC = null; save(); render(); scrollTo(0, y); });
function pfStdToggle(el) { const C = pfStdCfg(), y = scrollY; { const id = el.dataset.id, k = el.dataset.k, X = pfStd(), x = X.L.find(z => z.id === id); if (!x) return; const on = new Set(C.on[id] || []), off = new Set(C.off[id] || []);
    if (el.getAttribute('aria-pressed') !== 'true') { off.delete(k); if (!x.auto.has(k)) on.add(k); } else { on.delete(k); if (x.auto.has(k)) off.add(k); } C.on[id] = [...on]; C.off[id] = [...off]; if (!C.on[id].length) delete C.on[id]; if (!C.off[id].length) delete C.off[id]; }
  PF_STDC = null; save(); render(); scrollTo(0, y); }
document.addEventListener('input', e => { const el = e.target; if (TAB !== 'port' || !el.dataset || el.dataset.pa !== 'repTx') return; const P = PO(); P.rep = P.rep || {}; const d = P.doms.find(z => z.id === el.dataset.d); if (!d) return;
  const v = el.value; if (v.trim() && v.trim() !== pfRepGen(d).trim()) P.rep[d.id] = v; else delete P.rep[d.id]; clearTimeout(window.PF_RPT); window.PF_RPT = setTimeout(() => save(), 500); });
document.addEventListener('click', e => { const b = e.target.closest('[data-pa="stdPr"],[data-pa="stdLk"],[data-pa="stdImp"],[data-pa="stdClr"],[data-pa="repGen"]'); if (!b || TAB !== 'port') return; const C = pfStdCfg(), a = b.dataset.pa;
  if (a === 'stdPr') return pfStdToggle(b);
  if (a === 'stdLk') { PF_STD_OPEN = PF_STD_OPEN === b.dataset.id ? '' : b.dataset.id; const inCard = !!b.closest('.pst-d'); render(); setTimeout(() => { const el = document.querySelector('.pst-r.op'); if (el) el.scrollIntoView({ behavior: inCard ? 'auto' : 'smooth', block: 'center' }); }, 60); return; }
  if (a === 'stdImp') { const t = (document.getElementById('pfStdPaste') || {}).value || ''; if (!t.trim()) return toast('الصق نص الخطة أو التقرير في الخانة أولاً — أو استخدم «ارفع ملف PDF»', true); const R = pfStdParse(t), n = Object.keys(R).length; if (!n) return toast('لم يُتعرَّف على مؤشرات بنسبها في النص — تأكد أنه يحوي عبارة المؤشر ونسبته', true); Object.assign(C.sc, R); PF_STDC = null; save(); render(); toast(`📥 استُوردت درجات ${n} ${pfW(n, 'مؤشر')}`); return; }
  if (a === 'stdClr') { C.sc = {}; PF_STDC = null; save(); render(); toast('مُسحت الدرجات'); return; }
  if (a === 'repGen') { const P = PO(); if (P.rep) delete P.rep[b.dataset.d]; save(); const y = scrollY; render(); scrollTo(0, y); toast('🪄 أُعيد التوليد التلقائي'); } });

/* ---------- PowerPoint: «المعايير وشواهدها» و«التقرير الوصفي» شرائح أصلية قابلة للتعديل ---------- */
function portPptx11(X) {
  const { px, T0, base, W, Hh, h } = X, hx = c => h(String(c || '#0f766e')), R = px.ShapeType.roundRect;
  return {
    std: async () => { if (!portSecOn('std')) return; const G = portStdRows(); if (!G.length) return; const rows = G.flatMap(z => [{ hd: z.D }, ...z.R.map(x => ({ x, D: z.D }))]), per = 13, y0 = 1.3, rh = (Hh - .55 - y0) / per;
      for (let k = 0; k < rows.length; k += per) { const part = rows.slice(k, k + per); if (part[part.length - 1].hd) part.pop(); const s = base('المعايير وشواهدها' + (k ? ' (تابع)' : '')); let y = y0;
        if (!k && part[0] && !part[0].hd) part.unshift({ hd: part[0].D });
        part.forEach(r => { if (r.hd) { T0(s, `${r.hd.ic} ${r.hd.d}`, .7, y + .04, W - 1.4, { h: rh - .08, fontSize: 13, bold: true, color: 'FFFFFF', fill: { color: hx(r.hd.c) }, shape: R, rectRadius: .08 }); y += rh; return; }
          const x = r.x; s.addShape(R, { x: .7, y: y + .03, w: W - 1.4, h: rh - .06, fill: { color: 'FFFFFF' }, line: { color: 'E2E8F0', width: .5 }, rectRadius: .06 }); s.addShape(px.ShapeType.rect, { x: W - .77, y: y + .03, w: .07, h: rh - .06, fill: { color: hx(r.D.c) } });
          T0(s, (x.lv === 3 ? '★ ' : '✓ ') + x.t, W / 2 - .2, y, W / 2 - .65, { h: rh, fontSize: 11, bold: true, color: '0F172A', fit: 'shrink' });
          T0(s, x.PR.slice(0, 2).map(o => o.p.t).join(' · ') || pfPlace(x.E[0]), 1.5, y, W / 2 - 1.75, { h: rh, fontSize: 9.5, color: '475569', fit: 'shrink' });
          T0(s, '📎 ' + x.E.length, .78, y, .7, { h: rh, fontSize: 10, bold: true, color: hx(r.D.c), align: 'left' }); y += rh; }); } },
    rep: async () => { if (!portSecOn('rep')) return; const D = portDoms().filter(d => portPrN(d) && pfRep(d)); for (let k = 0; k < D.length; k += 2) { const s = base('التقرير الوصفي للمجالات' + (k ? ' (تابع)' : '')), part = D.slice(k, k + 2), bh = (Hh - .55 - 1.3 - .2) / 2;
      part.forEach((d, i) => { const y = 1.3 + i * (bh + .2); s.addShape(R, { x: .7, y, w: W - 1.4, h: bh, fill: { color: 'FFFFFF' }, line: { color: hx(d.c), width: 1 }, rectRadius: .1 }); s.addShape(px.ShapeType.rect, { x: W - .82, y, w: .12, h: bh, fill: { color: hx(d.c) } });
        T0(s, `${d.ic} ${d.t}`, .9, y + .08, W - 1.9, { h: .42, fontSize: 15, bold: true, color: hx(d.c) }); T0(s, pfRep(d), .9, y + .52, W - 1.9, { h: bh - .62, fontSize: 12, color: '1E293B', valign: 'top', fit: 'shrink', lineSpacingMultiple: 1.15 }); }); } }
  };
}

/* قراءة ملف PDF (خطة التحسين/تقرير التقويم) واستخراج نصه سطراً سطراً */
async function pfStdPdfText(buf) {
  await ensurePdfJs(); const pdf = await pdfjsLib.getDocument({ data: buf, isEvalSupported: false }).promise, out = [];
  for (let pi = 1; pi <= pdf.numPages; pi++) { const its = (await (await pdf.getPage(pi)).getTextContent()).items.filter(t => t.str && t.str.trim()).map(t => ({ s: t.str, x: t.transform[4], y: t.transform[5] }));
    const L = []; its.sort((a, b) => b.y - a.y || b.x - a.x).forEach(t => { const r = L.find(r => Math.abs(r.y - t.y) < 3); if (r) r.it.push(t); else L.push({ y: t.y, it: [t] }); });
    L.sort((a, b) => b.y - a.y).forEach(r => out.push(actPdfFix(actFixTxt(r.it.sort((a, b) => b.x - a.x).map(t => t.s).join(' '))))); }
  return out.join('\n');
}
document.addEventListener('change', async e => { const el = e.target; if (TAB !== 'port' || !el.dataset || el.dataset.pa !== 'stdPdf' || !el.files || !el.files[0]) return; const f = el.files[0]; el.value = '';
  try { toast('⏳ جارٍ قراءة الملف…'); const t = await pfStdPdfText(await f.arrayBuffer()), R = pfStdParse(t), n = Object.keys(R).length;
    if (!n) return toast(t.replace(/\s/g, '').length < 200 ? 'الملف صور بلا نص قابل للقراءة — أدخل درجات المؤشرات يدوياً في خاناتها' : 'لم يُتعرَّف على مؤشرات بنسبها في هذا الملف', true);
    Object.assign(pfStdCfg().sc, R); PF_STDC = null; save(); render(); toast(`📥 استُوردت درجات ${n} ${pfW(n, 'مؤشر')} من «${f.name}»`); } catch (x) { toast('تعذّرت قراءة الملف: ' + (x.message || x), true); } });

/* ---------- 🖨️ تقرير فجوات الشواهد حسب معايير التقويم (داخلي — PDF / Word / طباعة) ---------- */
const PF_STD_ST = [['بلا شواهد', '#fee2e2', '#b91c1c'], ['يحتاج زيادة', '#fef3c7', '#92400e'], ['موثّق', '#e0f2fe', '#075985'], ['قوي', '#dcfce7', '#166534']];
function portStdReport(gapsOnly) {
  const X = pfStd(), P = PO(), I = pfIntel(), now = new Date().toLocaleDateString('ar-SA-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
  const stOf = x => x.lv === 0 || !x.E.length ? 0 : x.lv === 1 ? 1 : x.lv, ST = (k, x) => ({ v: PF_STD_ST[k][0], bg: PF_STD_ST[k][1], color: PF_STD_ST[k][2], b: true, al: 'center' });
  const need = x => stOf(x) <= 1 || (x.sc != null && x.sc < 90);
  const fnm = f => esc(String(f.name || '').replace(/\.[^.]+$/, '').slice(0, 42)), kinds = f => ((I.S[f.id] || {}).K || []).map(k => (PF_EVKM[k] || {}).t).filter(Boolean)[0] || '';
  const sub = `${esc(S.s.school || '')} — ${esc(P.year || S.s.yearTxt || '')} — أُعدّ بتاريخ ${now}`;
  /* الصفحة ١: الملخص والأولويات */
  const cnt = z => [0, 1, 2, 3].map(k => z.L.filter(x => stOf(x) === k).length);
  const sumRows = [[H('المجال'), H('عدد المؤشرات'), { v: 'قوي', bg: PF_STD_ST[3][1], b: true }, { v: 'موثّق', bg: PF_STD_ST[2][1], b: true }, { v: 'يحتاج زيادة', bg: PF_STD_ST[1][1], b: true }, { v: 'بلا شواهد', bg: PF_STD_ST[0][1], b: true }, H('نسبة التغطية'), H('متوسط الدرجة')]];
  X.byD.forEach(z => { const c = cnt(z); sumRows.push([{ v: `${z.D.ic} ${z.D.d}`, b: true, al: 'right' }, z.L.length, c[3], c[2], c[1], { v: c[0], b: !!c[0], color: c[0] ? '#b91c1c' : '' }, { v: Math.round((c[2] + c[3]) / Math.max(1, z.L.length) * 100) + '%', b: true }, z.avg != null ? z.avg + '%' : '—']); });
  const T0 = X.byD.reduce((a, z) => { const c = cnt(z); return a.map((v, i) => v + c[i]); }, [0, 0, 0, 0]);
  sumRows.push([H('المجموع'), H(String(X.tot)), H(String(T0[3])), H(String(T0[2])), H(String(T0[1])), H(String(T0[0])), H(Math.round((T0[2] + T0[3]) / Math.max(1, X.tot) * 100) + '%'), H('')]);
  const pr = X.pri.slice(0, 10).map((z, i) => { const x = z.x; return [i + 1, { v: esc(x.t), b: true, al: 'right' }, { v: `${esc(x.D.d)}<br><small>${esc(x.s)}</small>`, al: 'right' }, x.sc != null ? x.sc + '%' : '—', x.gap ? { v: x.gap, b: true, color: '#b91c1c' } : '—', ST(stOf(x)), { v: esc(x.e), al: 'right', fs: '9pt' }]; });
  const legend = `<p class="ds" style="text-align:right;font-size:9pt">تصنيف الحالة: <b style="color:${PF_STD_ST[3][2]}">قوي</b> = ثلاثة شواهد فأكثر بينها قياس أثر أو شاهد عالي القوة · <b style="color:${PF_STD_ST[2][2]}">موثّق</b> = شاهدان فأكثر أو شاهد جيد · <b style="color:${PF_STD_ST[1][2]}">يحتاج زيادة</b> = شاهد واحد ضعيف أو برنامج بلا شواهد · <b style="color:${PF_STD_ST[0][2]}">بلا شواهد</b> = لا يوجد شاهد مرتبط. الفجوة = المسافة عن مستوى «التميز» (90%).</p>`;
  const pages = [title(gapsOnly ? 'تقرير المؤشرات التي تحتاج شواهد' : 'التقرير التفصيلي لشواهد معايير التقويم المدرسي', sub) + sp(4) + `<p class="ds" style="text-align:right"><b>أولاً: ملخص تغطية المؤشرات بالشواهد</b></p>` + T(sumRows) + sp(6) + legend
    + (pr.length ? sp(6) + `<p class="ds" style="text-align:right"><b>ثانياً: أولويات العمل (مرتبة حسب الأهمية)</b></p>` + T([[H('م', { w: '4%' }), H('المؤشر', { w: '24%' }), H('المجال / المعيار', { w: '17%' }), H('الدرجة', { w: '8%' }), H('الفجوة', { w: '7%' }), H('الحالة', { w: '10%' }), H('الشواهد المقترحة', { w: '30%' })], ...pr], { st: 'table-layout:fixed' }) : '')];
  /* الصفحات التفصيلية: لكل مجال، مؤشراته مصنّفة بمعاييرها وشواهدها الموجودة */
  const hdr = [H('م', { w: '4%' }), H('المؤشر', { w: '22%' }), H('الحالة', { w: '9%' }), H('الدرجة', { w: '7%' }), H('عدد الشواهد', { w: '7%' }), H('البرامج المرتبطة', { w: '17%' }), H('الشواهد الموجودة', { w: '18%' }), H('المطلوب لتقويته', { w: '16%' })];
  let sec = gapsOnly ? 'ثالثاً' : 'ثالثاً';
  X.byD.forEach(z => { const S0 = pfStdList().find(q => q.D === z.D); let rows = [], n = 0, wgt = 0, pc = 0; const flush = () => { if (rows.length) pages.push(title(`${sec}: ${z.D.d}${pc++ ? ' (تابع)' : ''}`, sub) + T([hdr, ...rows], { st: 'table-layout:fixed' })); rows = []; wgt = 0; };
    S0.S.forEach(S1 => { const L = S1.I.map(i => z.L.find(y => y.id === i.id)).filter(x => !gapsOnly || need(x)); if (!L.length) return;
      if (wgt > 13) flush(); rows.push([{ v: `المعيار: ${esc(S1.s)}`, cs: 8, b: true, bg: '#eef2ff', al: 'right' }]); wgt += 1;
      L.forEach(x => { n++; const ev = x.E.slice(0, 4).map(f => `• ${fnm(f)}${kinds(f) ? ` <small>(${kinds(f)})</small>` : ''}`).join('<br>') + (x.E.length > 4 ? `<br><small>و${x.E.length - 4} أخرى</small>` : '');
        rows.push([n, { v: esc(x.t), b: true, al: 'right' }, ST(stOf(x)), x.sc != null ? { v: x.sc + '%', color: PF_STD_LV(x.sc)[1], b: true } : '—', { v: x.E.length, b: true }, { v: x.PR.slice(0, 4).map(o => '• ' + esc(o.p.t)).join('<br>') || '—', al: 'right', fs: '9pt' }, { v: ev || '<span style="color:#b91c1c">لا يوجد</span>', al: 'right', fs: '9pt' }, { v: stOf(x) >= 3 && !x.gap ? 'مكتمل — حافظ عليه بالتحديث' : esc(x.e), al: 'right', fs: '9pt' }]);
        wgt += 1 + Math.max(x.E.slice(0, 4).length, x.PR.slice(0, 4).length, 1) * .45; if (wgt > 13) flush(); }); });
    flush(); });
  if (pages.length === 1 && gapsOnly) pages.push(title('ثالثاً: التفاصيل', sub) + '<p class="ds">✅ جميع المؤشرات موثّقة بالشواهد ولا فجوات في الدرجات المدخلة.</p>');
  return [{ land: true, pages, t: 'تقرير شواهد المعايير' }];
}
document.addEventListener('click', e => { const b = e.target.closest('[data-pa="stdRep"]'); if (!b || TAB !== 'port') return; const g = !!+b.dataset.g;
  openPreview(portStdReport(g), fname(g ? 'تقرير المؤشرات التي تحتاج شواهد' : 'التقرير التفصيلي لشواهد المعايير')); });
