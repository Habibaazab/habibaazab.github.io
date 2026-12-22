// All content comes from Habiba's portfolio and resume. Edit here to change the site.
window.SITE = {
  projects: [
    {
      id: 'mama-w-baba',
      title: 'Mama w Baba',
      ar: 'ماما وبابا',
      format: 'Feature film', arFormat: 'فيلم روائي طويل', year: '2025',
      role: 'Assistant Producer', arRole: 'مساعدة منتج',
      layout: 'tall',
      image: { src: 'img/mama-w-baba.jpg', alt: 'Official poster of the feature film Mama w Baba', kind: 'poster' },
      credits: [['Role', 'Assistant Producer'], ['Director', 'Ahmed Elkeiy'], ['Production', 'CinePro Film Productions'], ['Release', '2025 · Comedy · Theatrical']],
      summary: 'A theatrical comedy for CinePro Film Productions, directed by Ahmed Elkeiy.',
      highlights: [
        'Production coordination from prep through the shoot',
        'Scheduling and resource planning',
        'Vendor and stakeholder coordination',
        'Crew logistics and daily production operations',
        'Production documentation and reporting that kept the producers’ office current'
      ]
    },
    {
      id: 'sawiris-hassan-allam',
      title: 'Sawiris Foundation × Hassan Allam Holding',
      ar: 'مؤسسة ساويرس × حسن علام القابضة',
      format: 'Documentary', arFormat: 'فيلم وثائقي', year: '2026',
      role: 'Line Producer', arRole: 'مديرة إنتاج',
      layout: 'wide',
      image: { kind: 'logos', logos: [['img/sawiris-foundation.png', 'Sawiris Foundation logo'], ['img/hassan-allam.png', 'Hassan Allam Holding logo']] },
      credits: [['Role', 'Line Producer'], ['Format', 'Documentary'], ['Year', '2026'], ['For', 'Sawiris Foundation · Hassan Allam Holding']],
      summary: 'A documentary for Sawiris Foundation and Hassan Allam Holding.',
      highlights: [
        'Managed the documentary’s production operations',
        'Coordinated the shooting schedule, crew and logistics',
        'Delivered the final documentary'
      ],
      scope: true
    },
    {
      id: 'sawiris-25-years',
      title: 'Sawiris Foundation: 25 Years of Impact',
      ar: '25 عامًا من الأثر — مؤسسة ساويرس',
      format: 'Documentary', arFormat: 'فيلم وثائقي', year: '2026',
      role: 'Line Producer', arRole: 'مديرة إنتاج',
      layout: 'wide',
      image: { kind: 'logos', logos: [['img/sawiris-foundation.png', 'Sawiris Foundation, 25 Years of Impact logo']] },
      credits: [['Role', 'Line Producer'], ['Format', 'Documentary'], ['Year', '2026'], ['For', 'Sawiris Foundation']],
      summary: 'A documentary for Sawiris Foundation.',
      highlights: [
        'Led production planning for the documentary',
        'Managed resources and the production timeline',
        'Oversaw final delivery'
      ],
      scope: true
    },
    {
      id: 'television',
      title: 'Selected Television Productions',
      ar: 'الدراما التلفزيونية',
      format: 'Scripted television', arFormat: 'الدراما التلفزيونية', year: '2021–2024',
      role: 'Assistant director department', arRole: 'فريق الإخراج',
      layout: 'full',
      image: { kind: 'posters' },
      credits: [['Role', 'Assistant director department'], ['Series', 'Five'], ['Years', '2021–2024'], ['Companies', 'Eagle Films · Bulebee Production · KMedia · Together Production']],
      summary: 'Five Egyptian drama series, working inside the assistant director team. This is where I learned how a shooting day really runs.',
      highlights: [
        'Call sheets and scene breakdowns, the night before',
        'Cast availability and movement at call time',
        'Rehearsals and scene readiness before shooting',
        'Continuity and setup transitions while rolling',
        'Schedule updates across departments at the end of the day'
      ],
      series: [
        ['Waraa El Toot', 'ورق التوت', 'Assistant Director Trainee', '2021', 'Eagle Films', 'Dir. Hossam Ali', 'img/waraa-el-toot.jpg'],
        ['Monaataf Khatar', 'منعطف خطر', '2nd Assistant Director', '2021–22', 'Bulebee Production', 'Dir. Alsadeer Masoud', 'img/monaataf-khatar.jpg'],
        ['Maktoob Alaya', 'مكتوب عليا', '2nd Assistant Director', '2022', 'KMedia', 'Dir. Khaled Elhalafawy', 'img/maktoob-alaya.jpg'],
        ['Kamel El Adad', 'كامل العدد', '2nd Assistant Director', '2024', 'Eagle Films', 'Dir. Khaled Elhalafawy', 'img/kamel-el-adad.jpg'],
        ['Azmet Theka', 'أزمة ثقة', 'AD – Dialogue Script', '2024', 'Together Production', 'Dir. Wael Fahmy Abdelhamid', 'img/azmet-theka.jpg']
      ]
    },
    {
      id: 'sound-and-light',
      title: 'Sound & Light Experience',
      ar: 'تجربة الصوت والضوء',
      format: 'Live experience', arFormat: 'فعالية حية', year: '2025',
      role: 'Production Coordinator', arRole: 'منسقة إنتاج',
      layout: 'half',
      image: { kind: 'logos', logos: [['img/sound-light.png', 'Sound and Light Egypt logo']], light: true },
      credits: [['Role', 'Production Coordinator'], ['Year', '2025'], ['For', 'Orascom'], ['With', 'Tamschick Media+Space, Germany']],
      summary: 'For Orascom, working with the Tamschick Media+Space team from Germany.',
      highlights: [
        'Coordinated with the Tamschick Media+Space production team',
        'Managed on-site operations and supported the show’s execution',
        'Scheduling, call sheets and production reports',
        'Crew, client and vendor coordination',
        'Followed the project through to delivery'
      ],
      extraLogos: [['img/orascom.png', 'Orascom Construction logo'], ['img/tms.png', 'Tamschick Media+Space GmbH logo']]
    },
    {
      id: 'world-cities-day',
      title: 'World Cities Day',
      ar: 'اليوم العالمي للمدن',
      format: 'United Nations event', arFormat: 'فعالية للأمم المتحدة', year: '2024',
      role: 'Production Coordinator', arRole: 'منسقة إنتاج',
      layout: 'half',
      image: { kind: 'logos', logos: [['img/world-cities-day.png', 'World Cities Day 2024 logo: Better City, Better Life, October 31, 2024']], light: true },
      credits: [['Role', 'Production Coordinator'], ['For', 'United Nations'], ['Date', '31 October 2024']],
      summary: 'Production for the United Nations’ World Cities Day, 31 October 2024.',
      highlights: [
        'Coordinated the production with the UN team',
        'Managed crew and logistics',
        'Client coordination through to delivery',
        'Delivered the final content on schedule'
      ],
      extraLogos: [['img/un.png', 'United Nations emblem']]
    }
  ],

  scope: ['Production planning', 'Scheduling', 'Crew & logistics', 'Resources & timeline', 'Client & vendor coordination', 'Call sheets & reports', 'Final delivery'],

  journey: [
    { year: '2021', stage: 'Assistant Director Department', ar: 'فريق الإخراج', credits: [
      ['Waraa El Toot', 'Assistant Director Trainee · 2021', 'television'],
      ['Monaataf Khatar', '2nd Assistant Director · 2021–22', 'television'],
      ['Maktoob Alaya', '2nd Assistant Director · 2022', 'television'],
      ['Kamel El Adad', '2nd Assistant Director · 2024', 'television'],
      ['Azmet Theka', 'AD – Dialogue Script · 2024', 'television']
    ]},
    { year: '2024', stage: 'Production Coordination', ar: 'تنسيق الإنتاج', credits: [
      ['World Cities Day · UN', 'Production Coordinator · 2024', 'world-cities-day'],
      ['Sound & Light Experience', 'Production Coordinator · 2025', 'sound-and-light'],
      ['ON Sport event', 'Production Coordinator', '']
    ]},
    { year: '2025', stage: 'Assistant Producing', ar: 'المساعدة في الإنتاج', credits: [
      ['Mama w Baba', 'Assistant Producer · 2025', 'mama-w-baba']
    ]},
    { year: '2026', stage: 'Line Producing', ar: 'إدارة الإنتاج', credits: [
      ['Sawiris Foundation × Hassan Allam Holding', 'Line Producer · 2026', 'sawiris-hassan-allam'],
      ['Sawiris Foundation: 25 Years of Impact', 'Line Producer · 2026', 'sawiris-25-years'],
      ['CinePro Film Productions', 'Line Producer · current role', '']
    ]}
  ],

  production: [
    ['Line Producing', 'إدارة الإنتاج'], ['Production Coordination', 'تنسيق الإنتاج'], ['Assistant Producing', 'المساعدة في الإنتاج'],
    ['Production Planning', 'التخطيط للإنتاج'], ['Scheduling', 'الجدولة'], ['Crew & Logistics', 'الطاقم واللوجستيات'],
    ['Vendor & Stakeholder Coordination', 'التنسيق مع الموردين والجهات المعنية'], ['On-set Operations', 'عمليات موقع التصوير'], ['Post-production & Delivery', 'ما بعد الإنتاج والتسليم']
  ],

  development: [
    ['Feature Film Pitch Decks', 'عروض الأفلام الروائية', 'Story, tone and market case for financiers.'],
    ['Series Presentations', 'عروض المسلسلات', 'Format, arcs and characters for platforms.'],
    ['Production Books', 'كتب الإنتاج', 'One reference for the shoot: plan, people, places.'],
    ['PPM Presentations', 'عروض اجتماع ما قبل التصوير', 'Aligning client, agency and crew before the shoot.'],
    ['Sponsor Presentations', 'عروض الرعاية', 'Integration and visibility packages for brands.'],
    ['Client Presentations', 'عروض العملاء', 'Proposals and production approaches for clients.'],
    ['Visual Treatments', 'المعالجات البصرية', 'Mood, look and references for the visual language.'],
    ['Development Packages', 'ملفات تطوير المشاريع', 'Project materials assembled for a green-light decision.']
  ],

  clients: [
    ['img/un.png', 'United Nations', 'United Nations emblem'],
    ['img/sawiris-foundation.png', 'Sawiris Foundation', 'Sawiris Foundation logo'],
    ['img/hassan-allam.png', 'Hassan Allam Holding', 'Hassan Allam Holding logo'],
    ['img/orascom.png', 'Orascom', 'Orascom Construction logo'],
    ['img/tms.png', 'Tamschick Media+Space', 'Tamschick Media+Space GmbH logo'],
    ['img/on.png', 'ON', 'ON channel logo']
  ],

  formats: [
    ['Feature Film', 'الأفلام الروائية'], ['Scripted Television', 'الدراما التلفزيونية'], ['Documentary', 'الأفلام الوثائقية'],
    ['Live & International Productions', 'فعاليات وإنتاجات دولية'], ['Project Development', 'تطوير المشاريع']
  ],

  kinetic: [['Planning', 'التخطيط'], ['Scheduling', 'الجدولة'], ['Crew & Logistics', 'الطاقم واللوجستيات'], ['On Set', 'موقع التصوير'], ['Delivery', 'التسليم']],

  day: [
    ['01', 'Night before', 'Prep', 'التحضير', 'Call sheets & scene breakdowns', 'جداول العمل وتفريغ المشاهد'],
    ['02', 'Call time', 'Call', 'الحضور', 'Cast availability & movement', 'مواعيد الممثلين وتحركاتهم'],
    ['03', 'Pre-shoot', 'Rehearsal', 'البروفة', 'Rehearsals & scene readiness', 'البروفات وجاهزية المشهد'],
    ['04', 'Rolling', 'Shoot', 'التصوير', 'Continuity & setup transitions', 'الراكور والانتقال بين اللقطات'],
    ['05', 'End of day', 'Wrap', 'نهاية اليوم', 'Schedule updates across departments', 'تحديث الجدول بين الأقسام']
  ],

  companies: ['CinePro Film Productions', 'Eagle Films', 'KMedia', 'Together Production', 'Bulebee Production', 'MGR Production']
};
