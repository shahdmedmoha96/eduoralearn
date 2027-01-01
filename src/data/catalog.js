// Demo content. Photo slots are described in IMAGE_ASSETS.md. A missing file shows a "photo pending" tile.
import content from './lessonContent.json';

const person = (id, name, nameAr, role, roleAr, file) => ({
  _id: id, name, nameAr, role, roleAr, avatar: `/images/teachers/${file}.webp`,
});

export const instructors = [
  person('i0', 'Mr. Ahmed Hassan', 'أ. أحمد حسن', 'Arabic teacher', 'مدرس اللغة العربية', 'ahmed-hassan'),
  person('i1', 'Ms. Sara Adel', 'أ. سارة عادل', 'English teacher', 'مدرسة اللغة الإنجليزية', 'sara-adel'),
  person('i2', 'Mr. Omar Nabil', 'أ. عمر نبيل', 'Mathematics teacher', 'مدرس الرياضيات', 'omar-nabil'),
  person('i3', 'Mr. Karim Fares', 'أ. كريم فارس', 'Physics teacher', 'مدرس الفيزياء', 'karim-fares'),
  person('i4', 'Ms. Mona Samir', 'أ. منى سمير', 'Chemistry teacher', 'مدرسة الكيمياء', 'mona-samir'),
  person('i5', 'Ms. Lina Haddad', 'أ. لينا حداد', 'Biology teacher', 'مدرسة الأحياء', 'lina-haddad'),
];

const rows = [
  ['arabic-grammar', 'arabic', 'beginner', 200, 12, 'Arabic: Grammar and Rhetoric', 'اللغة العربية: النحو والبلاغة', ['Parts of the sentence', 'Cases and endings', 'Rhetoric basics'], ['أقسام الجملة', 'الإعراب', 'أساسيات البلاغة'], 'Grammar and rhetoric explained with worked examples.', 'شرح النحو والبلاغة بأمثلة تطبيقية واضحة خطوة بخطوة.'],
  ['english-skills', 'english', 'beginner', 250, 14, 'English: Grammar and Writing', 'اللغة الإنجليزية: القواعد والكتابة', ['Tenses', 'Reading comprehension', 'Paragraph writing'], ['الأزمنة', 'فهم النصوص', 'كتابة الفقرة'], 'Build tenses, vocabulary and writing step by step.', 'ابنِ الأزمنة والمفردات ومهارات الكتابة خطوة بخطوة.'],
  ['math-algebra', 'math', 'intermediate', 300, 16, 'Mathematics: Algebra and Calculus', 'الرياضيات: الجبر والتفاضل', ['Functions', 'Limits', 'Derivatives'], ['الدوال', 'النهايات', 'المشتقات'], 'Clear solutions, from functions to derivatives.', 'حلول واضحة ومبسطة من الدوال حتى المشتقات.'],
  ['physics-mechanics', 'physics', 'intermediate', 300, 15, 'Physics: Motion and Electricity', 'الفيزياء: الحركة والكهرباء', ['Motion', 'Newton’s laws', 'Electric circuits'], ['الحركة', 'قوانين نيوتن', 'الدوائر الكهربية'], 'Understand the laws, then solve problems with them.', 'افهم القوانين الفيزيائية ثم طبّقها على مسائل متنوعة.'],
  ['chemistry-basics', 'chemistry', 'beginner', 250, 11, 'Chemistry: Atoms and Reactions', 'الكيمياء: الذرة والتفاعلات', ['Atomic structure', 'Bonding', 'Reactions'], ['تركيب الذرة', 'الروابط', 'التفاعلات'], 'From the atom to balancing equations.', 'من تركيب الذرة حتى موازنة المعادلات الكيميائية.'],
  ['biology-cells', 'biology', 'beginner', 250, 10, 'Biology: Cells and Genetics', 'الأحياء: الخلية والوراثة', ['The cell', 'DNA', 'Heredity'], ['الخلية', 'الحمض النووي', 'الوراثة'], 'Diagrams and short lessons on life’s building blocks.', 'رسوم توضيحية ودروس قصيرة عن أساسيات الحياة.'],
];

export const courses = rows.map(
  ([
    slug, category, level, price, hours, title, titleAr,
    lessons, lessonsAr, description, descriptionAr,
  ], i) => ({
    _id: `c${i}`,
    id: `c${i}`,
    slug,
    title,
    titleAr,
    shortDescription: description,
    shortDescriptionAr: descriptionAr,
    description,
    descriptionAr,
    lessonsAr,
    category,
    level,
    price,
    thumbnail: { url: `/images/courses/${slug}.webp` },
    instructor: instructors[i],
    totalLessons: lessons.length + 1,
    totalDuration: hours * 3600,
    enrollmentCount: 320 + ((i * 437) % 1900),
    status: 'published',
    sections: [{
      _id: `s${i}`,
      title: 'Course content',
      titleAr: 'محتوى الكورس',
      lessons: [...lessons.map((t, n) => ({
        _id: `l${i}-${n}`,
        title: t,
        titleAr: lessonsAr[n],
        type: 'video',
        videoUrl: '/videos/demo.mp4',
        duration: 60,
        hasQuiz: true,
        quizId: `q${i}-${n}`,
        order: n,
        isFreePreview: n === 0,
      })), {
        _id: `l${i}-${lessons.length}`,
        title: 'Summary and review',
        titleAr: 'ملخص ومراجعة',
        type: 'text',
        content: content[i].summary,
        duration: 300,
        order: lessons.length,
      }],
    }],
  }),
);
