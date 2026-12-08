// Authentic Moroccan Card Deck for "Chnu Ana?" (شنو أنا؟)
// Categories: animals, food, celebrities, objects

export const CATEGORIES = [
  {
    id: 'animals',
    color: '#0D9488',
    accent: '#F59E0B',
    icon: '🐪',
    coverImage: '/cards/animals.jpg',
    label: {
      en: 'Animals of Morocco',
      fr: 'Animaux du Maroc',
      ma: 'حيوانات المغرب (7ayawanat)',
    },
  },
  {
    id: 'food',
    color: '#D97706',
    accent: '#10B981',
    icon: '🍲',
    coverImage: '/cards/food.jpg',
    label: {
      en: 'Moroccan Food',
      fr: 'Cuisine Marocaine',
      ma: 'الماكلة المغربية (Makla)',
    },
  },
  {
    id: 'celebrities',
    color: '#E11D48',
    accent: '#FBBF24',
    icon: '⭐',
    coverImage: '/cards/celebrities.jpg',
    label: {
      en: 'Moroccan Celebrities',
      fr: 'Célébrités Marocaines',
      ma: 'مشاهير المغرب (Machahir)',
    },
  },
  {
    id: 'objects',
    color: '#2563EB',
    accent: '#F59E0B',
    icon: '🫖',
    coverImage: '/cards/objects.jpg',
    label: {
      en: 'Moroccan Objects',
      fr: 'Objets Marocains',
      ma: 'حوايج مغربية (7wayej)',
    },
  },
  {
    id: 'landmarks',
    color: '#7C3AED',
    accent: '#F59E0B',
    icon: '🕌',
    coverImage: '/cards/photos/chefchaouen.jpg',
    label: {
      en: 'Moroccan Landmarks',
      fr: 'Monuments du Maroc',
      ma: 'بلايص مغربية مشهورة (Blaiss)',
    },
  },
];

export const CARDS = [
  // ==================== ANIMALS (15) ====================
  {
    id: 'barbary-macaque',
    category: 'animals',
    image: '/cards/photos/barbary-macaque.jpg',
    artKey: 'macaque',
    palette: ['#1D4ED8', '#EA580C', '#FDE68A'],
    names: {
      en: 'Barbary Macaque',
      fr: 'Macaque de Barbarie',
      ma: 'زعطوط الأطلس (Za3tout)',
    },
    aliases: ['macaque', 'barbary macaque', 'monkey', 'atlas monkey', 'singe', 'za3tout', 'zaatout', 'qerd', 'قرد', 'زعطوط'],
    traits: { living: true, human: false, edible: false, desert: false, mountain: true, flies: false, size: 'medium' },
    clues: {
      en: ['Lives in the cedar forests of Azrou & Ifrane', 'Loves stealing peanuts from tourists', 'Tailless primate native to the Atlas Mountains'],
      fr: ['Vit dans les forêts de cèdres d’Azrou et Ifrane', 'Adore voler des cacahuètes aux visiteurs', 'Singe sans queue des montagnes de l’Atlas'],
      ma: ['عايش فغابات الأرز ديال أزرو وإفران', 'كيحماق على الكاوكاو مع السياح', 'قرد بلا قزازب فجبال الأطلس'],
    },
  },
  {
    id: 'dromedary-camel',
    category: 'animals',
    image: '/cards/photos/dromedary-camel.jpg',
    artKey: 'camel',
    palette: ['#D97706', '#9A3412', '#FEF3C7'],
    names: {
      en: 'Sahara Camel (Dromedary)',
      fr: 'Dromadaire du Sahara',
      ma: 'الجمل الصحراوي (Jmel)',
    },
    aliases: ['camel', 'dromedary', 'sahara camel', 'chameau', 'dromadaire', 'jmel', 'jmal', 'جمل', 'الجمل'],
    traits: { living: true, human: false, edible: true, desert: true, mountain: false, flies: false, size: 'large' },
    clues: {
      en: ['Has one single hump and walks Merzouga dunes', 'Known as the Ship of the Desert', 'Can go days without drinking water'],
      fr: ['Possède une seule bosse dans les dunes de Merzouga', 'Surnommé le vaisseau du désert', 'Peut marcher des jours sans boire'],
      ma: ['عندو ذروة وحدة فكثبان مرزوكة', 'كيتسمى سفينة الصحراء', 'كيصبر بزاف على العطش'],
    },
  },
  {
    id: 'fennec-fox',
    category: 'animals',
    image: '/cards/photos/fennec-fox.jpg',
    artKey: 'fennec',
    palette: ['#EA580C', '#0D9488', '#FFEDD5'],
    names: {
      en: 'Fennec Fox',
      fr: 'Fennec du Désert',
      ma: 'الفنك الصحراوي (Fennek)',
    },
    aliases: ['fennec', 'fennec fox', 'desert fox', 'renard', 'fennek', 'فنك', 'الفنك'],
    traits: { living: true, human: false, edible: false, desert: true, mountain: false, flies: false, size: 'small' },
    clues: {
      en: ['Tiny nocturnal desert animal with huge ears', 'Hunts at night in the Moroccan Sahara', 'Smallest fox species in the world'],
      fr: ['Petit animal nocturne aux grandes oreilles', 'Vit dans le Sahara marocain la nuit', 'Le plus petit renard du monde'],
      ma: ['صغيور وعندو وذنين كبار بزاف', 'كيخرج بالليل فصحراء المغرب', 'أصغر ثعلب فالعالم'],
    },
  },
  {
    id: 'tree-climbing-goat',
    category: 'animals',
    image: '/cards/photos/tree-climbing-goat.jpg',
    artKey: 'goat',
    palette: ['#059669', '#D97706', '#ECFDF5'],
    names: {
      en: 'Argan Tree Goat',
      fr: 'Chèvre des Arganiers',
      ma: 'المعزة ديال أركان (Ma3za)',
    },
    aliases: ['goat', 'argan goat', 'tree goat', 'chevre', 'chèvre', 'ma3za', 'maaza', 'معزة', 'المعزة'],
    traits: { living: true, human: false, edible: true, desert: false, mountain: true, flies: false, size: 'medium' },
    clues: {
      en: ['Famous on the road to Essaouira & Souss', 'Climbs high up thorny branches to eat fruit', 'Helps produce Morocco’s liquid gold oil'],
      fr: ['Célèbre sur la route d’Essaouira et du Souss', 'Grimpe tout en haut des arbres épineux', 'Adore manger les fruits d’argan'],
      ma: ['مشهورة فطريق الصويرة وسوس', 'كطلع فوق الشجر باش تاكل أركان', 'حيوان عندو الكرون وكيبغي العلو'],
    },
  },
  {
    id: 'atlas-lion',
    category: 'animals',
    image: '/cards/photos/atlas-lion.jpg',
    artKey: 'lion',
    palette: ['#B91C1C', '#F59E0B', '#FEF2F2'],
    names: {
      en: 'Atlas Lion',
      fr: 'Lion de l’Atlas',
      ma: 'سبع الأطلس (Sbe3)',
    },
    aliases: ['lion', 'atlas lion', 'barbary lion', 'lion de l atlas', 'sbe3', 'sbaa', 'سبع', 'أسد الأطلس', 'السبع'],
    traits: { living: true, human: false, edible: false, desert: false, mountain: true, flies: false, size: 'large' },
    clues: {
      en: ['Royal symbol of Morocco & nickname of the national team', 'Famous for its thick dark majestic mane', 'King of the Atlas beasts'],
      fr: ['Symbole royal et surnom de l’équipe nationale', 'Célèbre pour sa crinière sombre majestueuse', 'Le roi légendaire de l’Atlas'],
      ma: ['رمز المنتخب الوطني المغربي', 'عندو شعر كثيف ومهيب وكيزأر', 'ملك الغابة فجبال الأطلس'],
    },
  },
  {
    id: 'white-stork',
    category: 'animals',
    artKey: 'stork',
    image: '/cards/photos/white-stork.jpg',
    palette: ['#0284C7', '#E11D48', '#F0F9FF'],
    names: {
      en: 'Moroccan White Stork',
      fr: 'Cigogne Blanche (Bellarj)',
      ma: 'بلارج (Bellarj)',
    },
    aliases: ['stork', 'white stork', 'cigogne', 'bellarj', 'blarj', 'بلارج'],
    traits: { living: true, human: false, edible: false, desert: false, mountain: false, flies: true, size: 'medium' },
    clues: {
      en: ['Builds giant nests atop Chellah ruins & minarets', 'Long orange beak that clatters loudly', 'Beloved white-and-black bird called Bellarj'],
      fr: ['Construit d’immenses nids sur les remparts de Chellah', 'Long bec rouge-orangé qui claque fort', 'Oiseau blanc et noir porte-bonheur'],
      ma: ['كيبني العش ديالو فوق الصوامع وشالة', 'عندو منقار طويل برتقالي ورجلين طوال', 'طير أبيض وكحل محبوب فالمغرب'],
    },
  },
  {
    id: 'essaouira-seagull',
    category: 'animals',
    artKey: 'seagull',
    image: '/cards/photos/essaouira-seagull.jpg',
    palette: ['#1D4ED8', '#0EA5E9', '#EFF6FF'],
    names: {
      en: 'Essaouira Seagull',
      fr: 'Mouette d’Essaouira',
      ma: 'النورس ديال الصويرة (Nawras)',
    },
    aliases: ['seagull', 'gull', 'mouette', 'goeland', 'nawras', 'نورس', 'النورس'],
    traits: { living: true, human: false, edible: false, desert: false, mountain: false, flies: true, size: 'small' },
    clues: {
      en: ['Circles above blue fishing boats at Sqala port', 'Loves fresh sardines by the Atlantic breeze', 'Noisy white coastal bird of Mogador'],
      fr: ['Plane au-dessus des barques bleues de la Sqala', 'Adore chiper les sardines fraîches au port', 'Oiseau marin bruyant de Mogador'],
      ma: ['كيطير فوق الفلايك الزرقين فمرسى الصويرة', 'كيتسنى السردين فالشط مع الريح', 'طير البحر أبيض كيغوت بزاف'],
    },
  },
  {
    id: 'barb-horse',
    category: 'animals',
    artKey: 'horse',
    image: '/cards/photos/barb-horse.jpg',
    palette: ['#7C2D12', '#F59E0B', '#FFFBEB'],
    names: {
      en: 'Tbourida Barb Horse',
      fr: 'Cheval Barbe de Tbourida',
      ma: 'عود التبوريدة (3awd)',
    },
    aliases: ['horse', 'barb horse', 'tbourida horse', 'cheval', '3awd', 'aawd', 'عود', 'فرس', 'حصان'],
    traits: { living: true, human: false, edible: false, desert: false, mountain: false, flies: false, size: 'large' },
    clues: {
      en: ['Gallops at full speed in Moroccan Fantasia festivals', 'Wears embroidered silk saddles & silver stirrups', 'Noble North African steed'],
      fr: ['Galope à pleine vitesse lors des moussems de Tbourida', 'Porte une selle brodée d’or et de soie', 'Noble monture traditionnelle nord-africaine'],
      ma: ['كيجري فالمحرك ديال التبوريدة والمواسم', 'مسرج بالحرير والركاب الفضي', 'خيل أصيل ديال الفروسية المغربية'],
    },
  },
  {
    id: 'spur-tortoise',
    category: 'animals',
    artKey: 'tortoise',
    image: '/cards/photos/spur-tortoise.jpg',
    palette: ['#15803D', '#CA8A04', '#F0FDF4'],
    names: {
      en: 'Moroccan Garden Tortoise',
      fr: 'Tortue Grecque (Fekroun)',
      ma: 'الفكرون البلدي (Fekroun)',
    },
    aliases: ['tortoise', 'turtle', 'tortue', 'fekroun', 'fkroun', 'فكرون', 'الفكرون', 'سلحفاة'],
    traits: { living: true, human: false, edible: false, desert: false, mountain: false, flies: false, size: 'small' },
    clues: {
      en: ['Carries its patterned house on its back', 'Moves very slowly eating lettuce and prickly pear', 'Found in Moroccan gardens and valleys'],
      fr: ['Porte sa maison géométrique sur son dos', 'Marche tout doucement et adore la laitue', 'Petit reptile paisible des jardins marocains'],
      ma: ['هاز دارو فوق ظهرو وفين ما مشى معاه', 'كيتمشى بشوية وكياكل الخس والربيع', 'حيوان مسالم معروف فالجرادي'],
    },
  },
  {
    id: 'atlantic-sardine',
    category: 'animals',
    artKey: 'sardine',
    image: '/cards/photos/atlantic-sardine.jpg',
    palette: ['#0369A1', '#38BDF8', '#E0F2FE'],
    names: {
      en: 'Moroccan Atlantic Sardine',
      fr: 'Sardine de l’Atlantique',
      ma: 'السردين المغربي (Sardine)',
    },
    aliases: ['sardine', 'fish', 'sardines', 'poisson', 'sardin', 'hout', 'سردين', 'السردين'],
    traits: { living: true, human: false, edible: true, desert: false, mountain: false, flies: false, size: 'small' },
    clues: {
      en: ['Morocco is the #1 exporter of this shiny silver swimmer', 'Swims in massive schools off Safi & Agadir', 'Often stuffed with chermoula when cooked!'],
      fr: ['Le Maroc en est le premier exportateur mondial', 'Nage en grands bancs argentés à Safi et Agadir', 'Petit poisson brillant de l’océan Atlantique'],
      ma: ['حوت فضي صغير مشهور فآسفي وأكادير', 'المغرب هو الأول فالعالم فالتصدير ديالو', 'كيعوم فالبحر وكيدار مقلي ولا كواري'],
    },
  },
  {
    id: 'flamingo',
    category: 'animals',
    image: '/cards/photos/flamingo.jpg',
    artKey: 'flamingo',
    palette: ['#DB2777', '#F472B6', '#FFF1F2'],
    names: {
      en: 'Greater Flamingo',
      fr: 'Flamant Rose',
      ma: 'الفلامنغو الوردي (Flamingo)',
    },
    aliases: ['flamingo', 'flamant', 'flamant rose', 'pink flamingo', 'فلامنغو', 'الفلامنغو', 'فلامينغو'],
    traits: { living: true, human: false, edible: false, desert: false, mountain: false, flies: true, size: 'large' },
    clues: {
      en: ['Stands on one long pink leg in the Dakhla & Oualidia lagoons', 'Gets its rosy color from eating pink brine shrimp', 'Flies in a long neck-stretched V formation over the Atlantic coast'],
      fr: ['Se tient sur une patte rose dans les lagunes de Dakhla et Oualidia', 'Doit sa couleur rose aux crevettes roses qu’il mange', 'Oiseau migrateur immense et gracieux des côtes atlantiques'],
      ma: ['كيوقف على ساق وحدة وردية فبحيرة الداخلة وأواليدية', 'اللون الوردي كيجيه من أكل القمرون', 'طير مهاجر طويل الرقبة وكيطير على شكل V'],
    },
  },
  {
    id: 'sous-mule',
    category: 'animals',
    artKey: 'mule',
    image: '/cards/photos/sous-mule.jpg',
    palette: ['#78716C', '#A16207', '#FAFAF9'],
    names: {
      en: 'Sous Valley Mule (Bghal)',
      fr: 'Mule de la Vallée du Souss (Bghal)',
      ma: 'البغل السوسي (Bghal)',
    },
    aliases: ['mule', 'bghal', 'baaghal', 'sous mule', 'mulet', 'بغل', 'البغل'],
    traits: { living: true, human: false, edible: false, desert: false, mountain: true, flies: false, size: 'large' },
    clues: {
      en: ['Sure-footed work animal carrying sacks up Tizi n’Test paths', 'Hybrid of a donkey and a horse, beloved in the Souss & Atlas', 'Hauls harvests to the weekly souk (market)'],
      fr: ['Animal de labeur au pied sûr sur les sentiers du Tizi n’Test', 'Hybride du cheval et de l’âne, emblématique du Souss', 'Porte les récoltes jusqu’au souk hebdomadaire'],
      ma: ['حيوان كيحمل الحملان فمسار تيزي نتيست', 'هجين بين الحصان والحمار ومعروف فسوس والأطلس', 'كيوصل المنتوج للسوق الأسبوعي'],
    },
  },
  {
    id: 'northern-bald-ibis',
    category: 'animals',
    artKey: 'ibis',
    image: '/cards/photos/northern-bald-ibis.jpg',
    palette: ['#0D9488', '#7C3AED', '#ECFDF5'],
    names: {
      en: 'Northern Bald Ibis',
      fr: 'Ibis Chauve du Maroc',
      ma: 'الطير أصلع (Ibis)',
    },
    aliases: ['ibis', 'bald ibis', 'northern bald ibis', 'ibis chauve', 'طير أصلع', 'إيبيس'],
    traits: { living: true, human: false, edible: false, desert: false, mountain: false, flies: true, size: 'medium' },
    clues: {
      en: ['Rare black bird with a bald red face nesting on Souss-Massa cliffs', 'One of the rarest birds on Earth, saved by Moroccan rangers', 'Has a long curved beak and glossy green feathers'],
      fr: ['Oiseau noir rare au visage rouge et chauve des falaises du Souss-Massa', 'L’un des oiseaux les plus rares au monde, protégé au Maroc', 'Long bec recourbé et reflets verts métalliques'],
      ma: ['طير نادر بكحل ووجه أحمر أصلع فصخور سوس ماسة', 'من أندر الطيور فالعالم ومحمي فالمغرب', 'منقار طويل مقوس وريش لامع'],
    },
  },
  {
    id: 'dakhla-oyster',
    category: 'animals',
    artKey: 'oyster',
    image: '/cards/photos/dakhla-oyster.jpg',
    palette: ['#0E7490', '#CBD5E1', '#F0FDFA'],
    names: {
      en: 'Dakhla Oyster',
      fr: 'Huître de Dakhla',
      ma: 'بوزروق الداخلة (Oyster)',
    },
    aliases: ['oyster', 'huitre', 'huître', 'dakhla oyster', 'bouzroug', 'buzruq', 'بوزروق', 'المحار'],
    traits: { living: true, human: false, edible: true, desert: false, mountain: false, flies: false, size: 'small' },
    clues: {
      en: ['Grown in the pristine lagoon of Dakhla in southern Morocco', 'Hard shell hiding a salty pearl-white delicacy', 'Served fresh with lemon at the Atlantic oyster farms'],
      fr: ['Élevée dans la lagune préservée de Dakhla au sud du Maroc', 'Coquille dure abritant une chair nacrée et iodée', 'Dégustée fraîche avec du citron sur les fermes de l’Atlantique'],
      ma: ['كتربى فبحيرة الداخلة النقية فجنوب المغرب', 'قشرة قاصحة وفيها حاجة بيضا طرية', 'كيتكال حي مع الحامض فمزارع المحار'],
    },
  },
  {
    id: 'ouarzazate-scorpion',
    category: 'animals',
    artKey: 'scorpion',
    image: '/cards/photos/ouarzazate-scorpion.jpg',
    palette: ['#B45309', '#0F172A', '#FEF3C7'],
    names: {
      en: 'Sahara Scorpion',
      fr: 'Scorpion du Sahara',
      ma: 'العقرب الصحراوي (3aqrab)',
    },
    aliases: ['scorpion', 'sahara scorpion', 'عقرب', 'العقرب', 'scorpion jaune'],
    traits: { living: true, human: false, edible: false, desert: true, mountain: false, flies: false, size: 'small' },
    clues: {
      en: ['Glows bright green under an ultraviolet torch', 'Hides under rocks in the Sahara near Merzouga', 'Has a curved stinger tail and pincers'],
      fr: ['Brille en vert sous une lampe ultraviolette', 'Se cache sous les pierres du Sahara près de Merzouga', 'Queue recourbée avec un dard et deux pinces'],
      ma: ['كيضيء باللون الأخضر تحت الضو البنفسجي', 'كيتخبى تحت الحجر فصحراء مرزوكة', 'عندو زنقة مسمومة وقريصات'],
    },
  },

  // ==================== MOROCCAN FOOD (15) ====================
  {
    id: 'chicken-tagine',
    category: 'food',
    image: '/cards/photos/chicken-tagine.jpg',
    artKey: 'tagine',
    palette: ['#EA580C', '#15803D', '#FEF3C7'],
    names: {
      en: 'Chicken Tagine with Preserved Lemon',
      fr: 'Tajine Poulet Citron Confit',
      ma: 'طاجين الدجاج بالمسير والزيتون',
    },
    aliases: ['tagine', 'tajine', 'chicken tagine', 'طاجين', 'الطاجين'],
    traits: { living: false, human: false, edible: true, sweet: false, drink: false, hot: true, friday: false },
    clues: {
      en: ['Slow-cooked in a conical clay pot over charcoal', 'Topped with tangy preserved lemon & green olives', 'Eaten straight from the dish with warm khobz'],
      fr: ['Mijoté lentement dans un plat conique en terre cuite', 'Servi avec des olives vertes et du citron confit', 'Se déguste chaud avec du bon pain khobz'],
      ma: ['كيطيب على الفاخر فإناء ديال الطين', 'فيه الحامض مصير والزيتون والدغمرية', 'أشهر أكلة مغربية كتغمس بالخبز'],
    },
  },
  {
    id: 'friday-couscous',
    category: 'food',
    image: '/cards/photos/friday-couscous.jpg',
    artKey: 'couscous',
    palette: ['#D97706', '#047857', '#FFFBEB'],
    names: {
      en: 'Friday Seven-Veg Couscous',
      fr: 'Couscous Royal aux 7 Légumes',
      ma: 'كسكسو ديال الجمعة (Seksu)',
    },
    aliases: ['couscous', 'seksu', 'kuskus', 'كسكس', 'كسكسو', 'سكسو'],
    traits: { living: false, human: false, edible: true, sweet: false, drink: false, hot: true, friday: true },
    clues: {
      en: ['Sacred Friday family lunch after Dhuhr prayer', 'Steamed semolina with 7 vegetables & caramelized tfaya', 'Best paired with a cold glass of Lben!'],
      fr: ['Le grand repas sacré du vendredi en famille', 'Semoule roulée à la main avec sept légumes ou tfaya', 'S’accompagne souvent d’un verre de lben frais'],
      ma: ['الغدا الرسمي ديال نهار الجمعة مع العائلة', 'فيه سبعة خضاري ولا التفاية والحمص', 'كيتشرب معاه كاس ديال اللبن بارد'],
    },
  },
  {
    id: 'pastilla',
    category: 'food',
    image: '/cards/photos/pastilla.jpg',
    artKey: 'pastilla',
    palette: ['#B45309', '#065F46', '#FEF9C3'],
    names: {
      en: 'Moroccan Pastilla (Bastilla)',
      fr: 'Pastilla Fassi Sucrée-Salée',
      ma: 'البسطيلة المغربية (Bastilla)',
    },
    aliases: ['pastilla', 'bastilla', 'bstilla', 'bestilla', 'بسطيلة', 'البسطيلة'],
    traits: { living: false, human: false, edible: true, sweet: true, drink: false, hot: true, friday: false },
    clues: {
      en: ['Crispy warqa pastry combining sweet and savory', 'Dusted with white powdered sugar & cinnamon', 'Star dish at Moroccan weddings and celebrations'],
      fr: ['Feuilleté croustillant de warqa sucré-salé ou fruits de mer', 'Saupoudré de sucre glace et de cannelle', 'Plat royal incontournable des mariages marocains'],
      ma: ['مصاوبة بالورقة ومقرمشة فالعراس', 'كتكون حلوة ومالحة باللوز والقرفة ولا بالحوت', 'طبق ملكي ديال المناسبات لكبار'],
    },
  },
  {
    id: 'harira-soup',
    category: 'food',
    image: '/cards/photos/harira-soup.jpg',
    artKey: 'harira',
    palette: ['#B91C1C', '#D97706', '#FEE2E2'],
    names: {
      en: 'Harira Soup',
      fr: 'Soupe Harira du Ramadan',
      ma: 'الحريرة المغربية (7rira)',
    },
    aliases: ['harira', '7rira', 'hrira', 'حريرة', 'الحريرة'],
    traits: { living: false, human: false, edible: true, sweet: false, drink: false, hot: true, friday: false },
    clues: {
      en: ['Rich tomato, lentil, chickpea & herb soup', 'Essential at sunset Iftar during Ramadan', 'Served in a zaffa bowl alongside dates & chebakia'],
      fr: ['Soupe veloutée aux tomates, pois chiches, lentilles et coriandre', 'Reine de la table du Ftour pendant le Ramadan', 'Servie dans une zلافة avec dattes et chebakia'],
      ma: ['ملكة الفطور فشهر رمضان', 'فيها الحمص والعدس والقزبر والكرافس', 'كتشرب فالزلافة مع التمر والشباكية'],
    },
  },
  {
    id: 'tanjia-marrakchia',
    category: 'food',
    artKey: 'tanjia',
    image: '/cards/photos/tanjia-marrakchia.jpg',
    palette: ['#9A3412', '#EA580C', '#FFEDD5'],
    names: {
      en: 'Tanjia Marrakchia',
      fr: 'Tanjia Marrakchia',
      ma: 'الطنجية المراكشية (Tanjia)',
    },
    aliases: ['tanjia', 'tangia', 'طنجية', 'الطنجية'],
    traits: { living: false, human: false, edible: true, sweet: false, drink: false, hot: true, friday: false },
    clues: {
      en: ['Iconic beef dish of Marrakech artisans', 'Cooked overnight in the hot ashes of a hammam furnace (farnatchi)', 'Seasoned with smen, saffron, garlic & preserved lemon'],
      fr: ['Spécialité mythique des artisans de Marrakech', 'Cuite des heures sous les braises du four de hammam (farnatchi)', 'Parfumée au smen, safran, cumin et citron confit'],
      ma: ['الأكلة الرسمية ديال مراكش والنزاهة', 'كتطيب فالرماد ديال الفرناطشي (الحمام)', 'قوشة ديال الطين فيها اللحم والسمن والكمون'],
    },
  },
  {
    id: 'msemen',
    category: 'food',
    artKey: 'msemen',
    image: '/cards/photos/msemen.jpg',
    palette: ['#CA8A04', '#EA580C', '#FEF9C3'],
    names: {
      en: 'Msemen (Flaky Flatbread)',
      fr: 'Msemen / Rghaif au Miel',
      ma: 'المسمن / الرغايف (Msemen)',
    },
    aliases: ['msemen', 'msmen', 'rghaif', 'meloui', 'مسمن', 'المسمن', 'رغايف'],
    traits: { living: false, human: false, edible: true, sweet: true, drink: false, hot: true, friday: false },
    clues: {
      en: ['Square folded pan-fried Moroccan flatbread', 'Drizzled with warm butter and honey at tea time (Kaskrout)', 'Crispy outside, soft flaky layers inside'],
      fr: ['Crêpe feuilletée carrée dorée sur la maqla', 'Délicieuse au goûter avec beurre fondu, miel ou amlou', 'Incontournable avec un verre d’atay à la menthe'],
      ma: ['مربع ومورق وكيطيب فالمقلة', 'كيتكال فالفطور والكاسكروط بالزبدة والعسل', 'أحسن صاحب لكاس أتاي بالنعناع'],
    },
  },
  {
    id: 'rfissa',
    category: 'food',
    artKey: 'rfissa',
    image: '/cards/photos/rfissa.jpg',
    palette: ['#A16207', '#15803D', '#FEF3C7'],
    names: {
      en: 'Rfissa with Chicken & Lentils',
      fr: 'Rfissa au Poulet Beldi & Fenugrec',
      ma: 'الرفيسة بالدجاج البلدي (Rfissa)',
    },
    aliases: ['rfissa', 'trid', 'رفيسة', 'الرفيسة'],
    traits: { living: false, human: false, edible: true, sweet: false, drink: false, hot: true, friday: false },
    clues: {
      en: ['Shredded trid pastry soaked in fragrant ras el hanout broth', 'Famous for fenugrec (helba), lentils & free-range chicken', 'Traditionally prepared when welcoming a newborn baby'],
      fr: ['Fines feuilles de trid arrosées d’un bouillon au ras el hanout', 'Préparée avec poulet beldi, lentilles et fenugrec (helba)', 'Plat traditionnel servi lors d’une naissance'],
      ma: ['مصاوبة بالتريد والعدس والحلبي والمساخن', 'بالدجاج البلدي ورأس الحانوت', 'كتدار بزاف فالأسبوع والنفاس والبرد'],
    },
  },
  {
    id: 'chebakia',
    category: 'food',
    image: '/cards/photos/chebakia.jpg',
    artKey: 'chebakia',
    palette: ['#B45309', '#F59E0B', '#FFFBEB'],
    names: {
      en: 'Chebakia (Honey Sesame Pastry)',
      fr: 'Chebakia au Miel & Sésame',
      ma: 'الشباكية (Chebakia)',
    },
    aliases: ['chebakia', 'chbakia', 'shebakia', 'شباكية', 'الشباكية'],
    traits: { living: false, human: false, edible: true, sweet: true, drink: false, hot: false, friday: false },
    clues: {
      en: ['Flower-shaped fried dough drenched in orange-blossom honey', 'Sprinkled generously with toasted sesame seeds', 'Best companion to a hot bowl of Harira'],
      fr: ['Pâtisserie tressée en fleur plongée dans le miel', 'Parsemée de graines de sésame grillées et eau de fleur d’oranger', 'Indispensable à côté du bol de Harira'],
      ma: ['حلوة مشبكة مقلية ومطفية فالعسل', 'مرشوشة بالزنجلان وريحة ماء الزهر', 'حاضرة فكل مائدة رمضانية حدا الحريرة'],
    },
  },
  {
    id: 'moroccan-mint-tea',
    category: 'food',
    artKey: 'atay',
    image: '/cards/photos/moroccan-mint-tea.jpg',
    palette: ['#059669', '#D97706', '#ECFDF5'],
    names: {
      en: 'Moroccan Mint Tea (Atay)',
      fr: 'Thé à la Menthe Marocain (Atay)',
      ma: 'أتاي بالنعناع والرزة (Atay)',
    },
    aliases: ['mint tea', 'tea', 'atay', 'moroccan tea', 'the a la menthe', 'thé', 'أتاي', 'اتاي', 'الشاي'],
    traits: { living: false, human: false, edible: true, sweet: true, drink: true, hot: true, friday: false },
    clues: {
      en: ['Poured from high up to create a frothy crown (rezza)', 'Made with gunpowder green tea, fresh mint & sugar', 'Symbol of Moroccan hospitality anytime of day'],
      fr: ['Servi de très haut pour former une belle mousse (rezza)', 'Infusé avec du thé vert, de la menthe fraîche ou chiba', 'La boisson nationale de l’hospitalité marocaine'],
      ma: ['مشروب الضيافة الأول فكل دار مغربية', 'كيتكب من الفوق باش يدير الكشكوشة (الرزة)', 'منعنع ولا مشحر بالشيبة فالبرد'],
    },
  },
  {
    id: 'sfenj',
    category: 'food',
    artKey: 'sfenj',
    image: '/cards/photos/sfenj.jpg',
    palette: ['#D97706', '#92400E', '#FEF3C7'],
    names: {
      en: 'Sfenj (Moroccan Donuts)',
      fr: 'Sfenj Chaud du Matin',
      ma: 'السفنج المغربي (Sfenj)',
    },
    aliases: ['sfenj', 'sfnj', 'moroccan donut', 'beignet', 'سفنج', 'السفنج'],
    traits: { living: false, human: false, edible: true, sweet: false, drink: false, hot: true, friday: false },
    clues: {
      en: ['Golden crispy-chewy ring fritters fried fresh in the medina', 'Traditionally threaded onto a palm frond string to carry home', 'Crispy outside, airy bubbles inside!'],
      fr: ['Beignets dorés et croustillants frits minute dans la médina', 'Enfilés traditionnellement sur un brin de palmier doum', 'Délicieux tout chaud au petit-déjeuner avec du thé'],
      ma: ['مقلي ومقرمش ومثقوب من الوسط', 'كيتباع سخون فالشريط ديال الدوم فالصباح', 'ألد فطور شعبي مع كاس ديال أتاي'],
    },
  },
  {
    id: 'mechoui-lamb',
    category: 'food',
    image: '/cards/photos/mechoui-lamb.jpg',
    artKey: 'mechoui',
    palette: ['#92400E', '#F59E0B', '#FFFBEB'],
    names: {
      en: 'Mechoui (Roast Lamb)',
      fr: 'Mechoui (Agneau Rôti)',
      ma: 'المشوي (Mechoui)',
    },
    aliases: ['mechoui', 'meshwi', 'roast lamb', 'lamb', 'agneau', 'mchoui', 'مشوي', 'المشوي', 'خروف مشوي'],
    traits: { living: false, human: false, edible: true, sweet: false, drink: false, hot: true, meat: true, festive: true },
    clues: {
      en: ['Whole lamb slow-roasted for hours in a clay pit or charcoal oven', 'Served with cumin and salt at big Moroccan weddings and Eid', 'Golden skin, meltingly tender meat, and smoky aroma'],
      fr: ['Agneau entier rôti lentement des heures dans un four à charbon', 'Mangé avec du cumin et du sel lors des fêtes et de l’Aïd', 'Peau dorée et chair fondante au parfum de fumée'],
      ma: ['خروف كامل كيطيب ببطء ساعات فالفرن ولا فالأرض', 'كيتكال مع الكمون والملحة فالأعراس والعيد', 'جلدة ذهبية ولحم طري وريحة الدخان'],
    },
  },
  {
    id: 'bissara',
    category: 'food',
    artKey: 'bissara',
    image: '/cards/photos/bissara.jpg',
    palette: ['#65A30D', '#FCD34D', '#F7FEE7'],
    names: {
      en: 'Bissara (Fava Bean Soup)',
      fr: 'Bissara (Soupe de Fèves)',
      ma: 'البيصارة (Bissara)',
    },
    aliases: ['bissara', 'bessara', 'fava bean soup', 'foul', 'بيصارة', 'البيصارة'],
    traits: { living: false, human: false, edible: true, sweet: false, drink: false, hot: true, soup: true },
    clues: {
      en: ['Thick green fava-bean purée drizzled with olive oil and cumin', 'The classic cold-winter breakfast in Fès and Casablanca', 'Eaten with fresh bread straight from a steaming clay bowl'],
      fr: ['Purée épaisse de fèves vertes à l’huile d’olive et au cumin', 'Le petit-déjeuner d’hiver emblématique de Fès et Casablanca', 'Se mange avec du pain chaud dans un bol en terre'],
      ma: ['فول مطحون سخون مع زيت الزيتون والكمون', 'الفطور ديال البرد ففاس والدار البيضاء', 'كيتكال بالخبز السخون فقصعة ديال الطين'],
    },
  },
  {
    id: 'seffa-medfouna',
    category: 'food',
    artKey: 'seffa',
    image: '/cards/photos/seffa-medfouna.jpg',
    palette: ['#F59E0B', '#7C2D12', '#FFF7ED'],
    names: {
      en: 'Seffa Medfouna',
      fr: 'Seffa Medfouna',
      ma: 'السفة المدفونة (Seffa)',
    },
    aliases: ['seffa', 'seffa medfouna', 'medfouna', 'vermicelli', 'سفة', 'السفة', 'مدفونة'],
    traits: { living: false, human: false, edible: true, sweet: true, drink: false, hot: true, festive: true },
    clues: {
      en: ['Pile of steamed vermicelli with chicken buried underneath', 'Crowned with cinnamon, toasted almonds and powdered sugar', 'The sweet-savory centerpiece of Eid and newborn celebrations'],
      fr: ['Montagne de vermicelles vapeur avec du poulet enterré dessous', 'Couronnée de cannelle, d’amandes grillées et de sucre glace', 'Plat sucré-salé des Aïds et naissances marocaines'],
      ma: ['كومة ديال الشعرية بالبخار وفوقها اللوز والقرفة', 'كيجي فيها الدجاج مدفون تحت الشعرية', 'الطبق الحلو المالح ديال العيد والزردة'],
    },
  },
  {
    id: 'batbout',
    category: 'food',
    artKey: 'batbout',
    image: '/cards/photos/batbout.jpg',
    palette: ['#CA8A04', '#78350F', '#FEFCE8'],
    names: {
      en: 'Batbout (Moroccan Pita)',
      fr: 'Batbout (Pain Marocain)',
      ma: 'البتبوط (Batbout)',
    },
    aliases: ['batbout', 'batbot', 'moroccan pita', 'pain marocain', 'mkhamer', 'بتبوط', 'البتبوط', 'مخمر'],
    traits: { living: false, human: false, edible: true, sweet: false, drink: false, hot: true, bread: true },
    clues: {
      en: ['Soft round pan-bread that puffs up like a pillow', 'Often stuffed with kefta or cheese and grilled on the streets', 'Cooked on a flat griddle instead of a clay oven'],
      fr: ['Galette ronde et moelleuse qui gonfle comme un coussin', 'Souvent farcie de kefta ou de fromage et grillée en rue', 'Cuite sur une plaque plate plutôt que dans un four'],
      ma: ['خبزة دائرية طرية كتنتفخ بحال المخدة', 'كتتعمر بالكفتة ولا الجبن وكيتشوى فزنقة', 'كيطيب فوق الطاجين ولا المقلة المسطحة'],
    },
  },
  {
    id: 'orange-blossom',
    category: 'food',
    artKey: 'orangeblossom',
    image: '/cards/photos/orange-blossom.jpg',
    palette: ['#F97316', '#FDE68A', '#FFFBEB'],
    names: {
      en: 'Orange Blossom Water (Ma Zahra)',
      fr: 'Eau de Fleur d’Oranger (Ma Zahra)',
      ma: 'ماء الزهر (Ma Zahra)',
    },
    aliases: ['orange blossom', 'orange blossom water', 'ma zahra', 'mazhar', 'fleur d oranger', 'ماء الزهر', 'الزهر'],
    traits: { living: false, human: false, edible: true, sweet: true, drink: true, hot: false },
    clues: {
      en: ['Fragrant distilled water from bitter-orange blossoms in May', 'Splash of it flavors Moroccan pastries like chebakia and ghriba', 'Poured over guests’ hands as a welcome blessing'],
      fr: ['Eau distillée parfumée des fleurs d’oranger amer en mai', 'Parfume pâtisseries marocaines comme la chebakia et la ghriba', 'Versée sur les mains des invités pour les accueillir'],
      ma: ['مقطر من زهر البرتقال فشهر ماي', 'كيضاف للحلويات المغربية بحال الشباكية والغريبة', 'كيتصب على يدين الضيوف للترحيب'],
    },
  },
  // ==================== MOROCCAN CELEBRITIES (15) ====================
  {
    id: 'achraf-hakimi',
    category: 'celebrities',
    image: '/cards/photos/achraf-hakimi.jpg',
    artKey: 'hakimi',
    palette: ['#E11D48', '#047857', '#FFE4E6'],
    names: {
      en: 'Achraf Hakimi',
      fr: 'Achraf Hakimi',
      ma: 'أشرف حكيمي',
    },
    aliases: ['hakimi', 'achraf hakimi', 'أشرف حكيمي', 'حكيمي'],
    traits: { living: true, human: true, sport: true, music: false, comedy: false, gender: 'male' },
    clues: {
      en: ['Star #2 right-back of the Atlas Lions & PSG', 'Scored the iconic Panenka penalty vs Spain in Qatar 2022', 'Famous for his penguin dance & deep bond with his mother'],
      fr: ['Latéral droit vedette des Lions de l’Atlas et du PSG', 'A marqué la célèbre Panenka contre l’Espagne en 2022', 'Connu pour sa vitesse fulgurante et l’amour pour sa maman'],
      ma: ['نجم المنتخب الوطني رقم 2 وظهير عالمي', 'ماركا البانينكا التاريخية ضد إسبانيا فالمونديال', 'معروف بالسرعة ديالو وبرضى الواليدة'],
    },
  },
  {
    id: 'yassine-bounou',
    category: 'celebrities',
    artKey: 'bounou',
    image: '/cards/photos/yassine-bounou.jpg',
    palette: ['#059669', '#E11D48', '#D1FAE5'],
    names: {
      en: 'Yassine Bounou (Bono)',
      fr: 'Yassine Bounou (Bono)',
      ma: 'ياسين بونو (مول الضحيكة)',
    },
    aliases: ['bounou', 'bono', 'yassine bounou', 'بونو', 'ياسين بونو'],
    traits: { living: true, human: true, sport: true, music: false, comedy: false, gender: 'male' },
    clues: {
      en: ['Hero goalkeeper of Morocco’s historic World Cup semi-final run', 'Saved every penalty in the shootout vs Spain while smiling!', 'Nicknamed "Moul D7ika" (The Smiling Wall)'],
      fr: ['Gardien héros de l’épopée historique en Coupe du Monde', 'A arrêté les tirs au but espagnols avec un grand sourire', 'Surnommé affectueusement « Moul D7ika »'],
      ma: ['حارس العرين ديال أسود الأطلس', 'صد ضربات الجزاء فالمونديال وهو ضاحك', 'كيعيطو ليه المغاربة مول الضحيكة'],
    },
  },
  {
    id: 'walid-regragui',
    category: 'celebrities',
    artKey: 'regragui',
    image: '/cards/photos/walid-regragui.jpg',
    palette: ['#B91C1C', '#15803D', '#FEE2E2'],
    names: {
      en: 'Walid Regragui',
      fr: 'Walid Regragui',
      ma: 'وليد الركراكي (راس لافوكا)',
    },
    aliases: ['regragui', 'walid regragui', 'rass lavoca', 'الركراكي', 'وليد الركراكي'],
    traits: { living: true, human: true, sport: true, music: false, comedy: false, gender: 'male' },
    clues: {
      en: ['Coach who led Morocco to 4th place at the World Cup', 'Famous catchphrase: "Dir Niya!" (Have good faith)', 'Playfully nicknamed "Rass l’Avoca" (Avocado Head)'],
      fr: ['Sélectionneur qui a mené le Maroc en demi-finale mondiale', 'Célèbre pour sa devise culte : « Dir Niya ! »', 'Surnommé avec humour « Rass l’Avoca »'],
      ma: ['المدرب لي وصل المغرب لنصف نهائي المونديال', 'صاحب المقولة الشهيرة: دير النية!', 'ملقب عند الجمهور براس لافوكا'],
    },
  },
  {
    id: 'gad-elmaleh',
    category: 'celebrities',
    artKey: 'gad',
    image: '/cards/photos/gad-elmaleh.jpg',
    palette: ['#4F46E5', '#F59E0B', '#EEF2FF'],
    names: {
      en: 'Gad Elmaleh',
      fr: 'Gad Elmaleh',
      ma: 'جاد المالح',
    },
    aliases: ['gad', 'gad elmaleh', 'elmaleh', 'جاد المالح'],
    traits: { living: true, human: true, sport: false, music: false, comedy: true, gender: 'male' },
    clues: {
      en: ['Casablanca-born international stand-up comedian & actor', 'Creator of beloved character "Chouchou"', 'Performs comedy in French, Darija, and English'],
      fr: ['Humoriste et acteur international né à Casablanca', 'Créateur du personnage culte « Chouchou »', 'Joue ses spectacles en français, darija et anglais'],
      ma: ['كوميدي وممثل عالمي ولد الدار البيضاء', 'مشهور بشخصية شوشو والعروض الكوميدية', 'كيهضر بالدارجة والفرنسية والإنجليزية فالمسرح'],
    },
  },
  {
    id: 'jamal-debbouze',
    category: 'celebrities',
    artKey: 'jamal',
    image: '/cards/photos/jamal-debbouze.jpg',
    palette: ['#D97706', '#DC2626', '#FEF3C7'],
    names: {
      en: 'Jamel Debbouze',
      fr: 'Jamel Debbouze',
      ma: 'جمال الدبوز',
    },
    aliases: ['jamel', 'jamal debbouze', 'jamel debbouze', 'debbouze', 'جمال الدبوز', 'الدبوز'],
    traits: { living: true, human: true, sport: false, music: false, comedy: true, gender: 'male' },
    clues: {
      en: ['Founder of the famous Marrakech du Rire comedy festival', 'Played Numerobis the architect in Asterix & Obelix: Mission Cleopatra', 'Iconic fast-talking Franco-Moroccan comedian'],
      fr: ['Fondateur du célèbre festival Marrakech du Rire', 'Inoubliable Numérobis dans Astérix & Obélix : Mission Cléopâtre', 'Humoriste franco-marocain à l’énergie légendaire'],
      ma: ['مؤسس مهرجان مراكش للضحك', 'مثل دور المهندس نميروبيس ففيلم أستيريكس', 'فنان كوميدي مغربي معروف بخفة الدم'],
    },
  },
  {
    id: 'saad-lamjarred',
    category: 'celebrities',
    artKey: 'saad',
    image: '/cards/photos/saad-lamjarred.jpg',
    palette: ['#7C3AED', '#EC4899', '#F5F3FF'],
    names: {
      en: 'Saad Lamjarred',
      fr: 'Saad Lamjarred',
      ma: 'سعد لمجرد (المعلم)',
    },
    aliases: ['saad', 'saad lamjarred', 'lamjarred', 'lm3allem', 'سعد لمجرد', 'لمجرد'],
    traits: { living: true, human: true, sport: false, music: true, comedy: false, gender: 'male' },
    clues: {
      en: ['Moroccan pop singer behind billion-view hit "Lm3allem"', 'Brought Moroccan Darija pop music to global charts', 'Known for bold fashion, sunglasses & dance moves'],
      fr: ['Chanteur pop marocain de l’immense tube « Lm3allem »', 'A popularisé la pop en darija dans tout le monde arabe', 'Connu pour son style excentrique et ses chorégraphies'],
      ma: ['مغني مغربي مول أغنية أنت معلم', 'دار ملايير المشاهدات فاليوتيوب بالدارجة', 'معروف باللباس العصري والنظارات فالخشبة'],
    },
  },
{
    id: 'hakim-ziyech',
    category: 'celebrities',
    artKey: 'ziyech',
    image: '/cards/photos/hakim-ziyech.jpg',
    palette: ['#B91C1C', '#0D9488', '#FEF2F2'],
    names: {
      en: 'Hakim Ziyech',
      fr: 'Hakim Ziyech',
      ma: 'حكيم زياش (Ziyech)',
    },
    aliases: ['ziyech', 'hakim ziyech', 'حكيم زياش', 'زياش'],
    traits: { living: true, human: true, sport: true, music: false, comedy: false, gender: 'male' },
    clues: {
      en: ['Left-footed winger famous for his silky crosses', 'Nicknamed “The Wizard” by Chelsea fans', 'Born in Dronten, chose Morocco and dazzled at the World Cup'],
      fr: ['Ailier gaucher célèbre pour ses centres soyeux', 'Surnommé « le Magicien » par les fans de Chelsea', 'Né à Dronten, a choisi le Maroc et brillé en Coupe du monde'],
      ma: ['لاعب جنوبي عندو رجل يسرى ذهبية', 'كيتسمى الساحر فتشيلسي', 'ختار المغرب وبدع فالمونديال'],
    },
  },
{
    id: 'sofia-boutella',
    category: 'celebrities',
    artKey: 'boutella',
    image: '/cards/photos/sofia-boutella.jpg',
    palette: ['#7C3AED', '#F59E0B', '#F5F3FF'],
    names: {
      en: 'Sofia Boutella',
      fr: 'Sofia Boutella',
      ma: 'صوفيا بوتلة (Boutella)',
    },
    aliases: ['sofia boutella', 'boutella', 'sofia', 'صوفيا بوتلة'],
    traits: { living: true, human: true, sport: false, music: false, comedy: false, gender: 'female' },
    clues: {
      en: ['Algerian-French dancer turned Hollywood action star', 'Played the blade-legged assassin in Kingsman', 'Trained in rhythmic gymnastics before film fame'],
      fr: ['Danseuse franco-algérienne devenue star hollywoodienne', 'A joué l’assassine aux jambes-lames dans Kingsman', 'Ancienne gymnaste rythmique de haut niveau'],
      ma: ['راقصة جزائرية-فرنسية ولّات نجمة هوليوود', 'لعبت دور القاتلة ففيلم Kingsman', 'كانت لاعبة جمباز قبل السينما'],
    },
  },
  {
    id: 'nawal-el-moutawakel',
    category: 'celebrities',
    artKey: 'nawal',
    image: '/cards/photos/nawal-el-moutawakel.jpg',
    palette: ['#DC2626', '#059669', '#FEF2F2'],
    names: {
      en: 'Nawal El Moutawakel',
      fr: 'Nawal El Moutawakel',
      ma: 'نوال المتوكل',
    },
    aliases: ['nawal', 'nawal el moutawakel', 'moutawakel', 'نوال المتوكل', 'المتوكل'],
    traits: { living: true, human: true, sport: true, music: false, comedy: false, gender: 'female' },
    clues: {
      en: ['Won Olympic Gold in 400m hurdles at Los Angeles 1984', 'First Muslim & African woman to win an Olympic gold medal', 'Pioneering Moroccan sports icon & IOC member'],
      fr: ['Championne olympique du 400m haies à Los Angeles 1984', 'Première femme africaine et arabe médaillée d’or olympique', 'Icône historique du sport marocain'],
      ma: ['بطلة أولمبية ربحات الذهب فلوس أنجلوس 1984', 'أول امرأة مغربية وعربية وإفريقية كتربح ذهب أولمبي', 'عداءة تاريخية فسباق 400 متر حواجز'],
    },
  },
{
    id: 'leila-slimani',
    category: 'celebrities',
    artKey: 'slimani',
    image: '/cards/photos/leila-slimani.jpg',
    palette: ['#0F766E', '#E11D48', '#F0FDFA'],
    names: {
      en: 'Leïla Slimani',
      fr: 'Leïla Slimani',
      ma: 'ليلى سليماني (Slimani)',
    },
    aliases: ['leila slimani', 'slimani', 'ليلى سليماني'],
    traits: { living: true, human: true, sport: false, music: false, comedy: false, gender: 'female' },
    clues: {
      en: ['Won the Prix Goncourt for “Chanson douce”', 'Franco-Moroccan novelist born in Rabat', 'Her book “Lullaby” became a global bestseller'],
      fr: ['A remporté le Prix Goncourt pour « Chanson douce »', 'Romancière franco-marocaine née à Rabat', 'Traduite dans plus de quarante langues'],
      ma: ['ربحت جائزة غونكور على رواية Chanson douce', 'كاتبة مغربية-فرنسية أصلها من الرباط', 'كتبها مترجمة لأكثر من 40 لغة'],
    },
  },
{
    id: 'hicham-el-guerrouj',
    category: 'celebrities',
    artKey: 'guerrouj',
    image: '/cards/photos/hicham-el-guerrouj.jpg',
    palette: ['#1D4ED8', '#F59E0B', '#EFF6FF'],
    names: {
      en: 'Hicham El Guerrouj',
      fr: 'Hicham El Guerrouj',
      ma: 'هشام الكروج (El Guerrouj)',
    },
    aliases: ['el guerrouj', 'guerrouj', 'hicham', 'الكروج', 'هشام الكروج'],
    traits: { living: true, human: true, sport: true, music: false, comedy: false, gender: 'male' },
    clues: {
      en: ['“King of the Mile” from Berkane', 'Won 1500m & 5000m gold at Athens 2004', 'Still holds the 1500m world record'],
      fr: ['« Roi du mile » originaire de Berkane', 'Double champion olympique à Athènes 2004', 'Détient toujours le record du monde du 1500 m'],
      ma: ['ملك المايل من بركان', 'جاب الذهب ف1500 و5000 متر فأثينا 2004', 'مازال عندو الرقم القياسي العالمي ف1500'],
    },
  },
{
    id: 'nora-fatehi',
    category: 'celebrities',
    artKey: 'nora',
    image: '/cards/photos/nora-fatehi.jpg',
    palette: ['#BE123C', '#F59E0B', '#FFF1F2'],
    names: {
      en: 'Nora Fatehi',
      fr: 'Nora Fatehi',
      ma: 'نورا فتحي (Nora Fatehi)',
    },
    aliases: ['nora fatehi', 'nora', 'fatehi', 'نورا فتحي'],
    traits: { living: true, human: true, sport: false, music: true, comedy: false, gender: 'female' },
    clues: {
      en: ['Casablanca-born dancer who became a Bollywood idol', 'Famous for the hit song “Dilbar”', 'Judges dance shows in India today'],
      fr: ['Danseuse née à Casablanca devenue idole de Bollywood', 'Connue pour le tube « Dilbar »', 'Juge aujourd’hui des émissions de danse en Inde'],
      ma: ['راقصة من الدار البيضاء ولّات نجمة بوليوود', 'شهيرة بأغنية Dilbar', 'دابا كتحكم فبرامج الرقص فالهند'],
    },
  },
  {
    id: 'rachid-el-ouali',
    category: 'celebrities',
    artKey: 'ouali',
    image: '/cards/photos/rachid-el-ouali.jpg',
    palette: ['#1E3A8A', '#FBBF24', '#EFF6FF'],
    names: {
      en: 'Rachid El Ouali',
      fr: 'Rachid El Ouali',
      ma: 'رشيد الوالي',
    },
    aliases: ['rachid el ouali', 'el ouali', 'ouali', 'رشيد الوالي', 'الوالي'],
    traits: { living: true, human: true, sport: false, music: false, comedy: true, gender: 'male' },
    clues: {
      en: ['Moroccan actor famous for the hit sitcom “Lalla Fatima”', 'Known for sharp comedy and a famously expressive face', 'A fixture of Moroccan TV and Ramadan series'],
      fr: ['Acteur marocain célèbre pour la série « Lalla Fatima »', 'Connu pour son humour incisif et son jeu expressif', 'Figure incontournable des séries du Ramadan'],
      ma: ['ممثل مغربي مشهور بمسلسل لالة فاطمة', 'معروف بالضحك والتعبيرات ديال وجهو', 'من نجوم الدراما المغربية فرمضان'],
    },
  },
  {
    id: 'tahar-ben-jelloun',
    category: 'celebrities',
    artKey: 'tahar',
    image: '/cards/photos/tahar-ben-jelloun.jpg',
    palette: ['#78350F', '#0D9488', '#FFFBEB'],
    names: {
      en: 'Tahar Ben Jelloun',
      fr: 'Tahar Ben Jelloun',
      ma: 'الطاهر بن جلون',
    },
    aliases: ['tahar ben jelloun', 'ben jelloun', 'tahar', 'الطاهر بن جلون', 'بن جلون'],
    traits: { living: true, human: true, sport: false, music: false, comedy: false, gender: 'male', writer: true },
    clues: {
      en: ['Moroccan novelist awarded France’s prestigious Prix Goncourt', 'Wrote “The Sand Child” and “This Blinding Absence of Light”', 'Brings Moroccan storytelling to readers worldwide'],
      fr: ['Écrivain marocain couronné par le prestigieux Prix Goncourt', 'Auteur de « L’Enfant de sable » et « Cette aveuglante absence de lumière »', 'Voix majeure de la littérature marocaine dans le monde'],
      ma: ['روائي مغربي ربح جائزة غونكور الفرنسية', 'مول كتاب الطفل الرملي وذاك الضوء الأعمى', 'كيوصل الحكاية المغربية للعالم كامل'],
    },
  },
  {
    id: 'ibtissam-tiskat',
    category: 'celebrities',
    artKey: 'tiskat',
    image: '/cards/photos/ibtissam-tiskat.jpg',
    palette: ['#BE123C', '#FBBF24', '#FFF1F2'],
    names: {
      en: 'Ibtissam Tiskat',
      fr: 'Ibtissam Tiskat',
      ma: 'ابتسام تسكت',
    },
    aliases: ['ibtissam tiskat', 'tiskat', 'ibtisam', 'ابتسام تسكت', 'تسكت'],
    traits: { living: true, human: true, sport: false, music: true, comedy: false, gender: 'female' },
    clues: {
      en: ['Moroccan pop singer who rose to fame on “Arab Idol”', 'Loved for her romantic ballads and big stage smile', 'Blends Moroccan and Khaliji pop styles'],
      fr: ['Chanteuse pop marocaine révélée par « Arab Idol »', 'Adorée pour ses ballades romantiques et son sourire', 'Mélange pop marocaine et khaliji'],
      ma: ['مغنية بوب مغربية برزت فبرنامج أراب أيدول', 'معروفة بأغانيها الرومانسية وضحكتها', 'كتخلط البوب المغربي مع الخليجي'],
    },
  },

  // ==================== INANIMATE OBJECTS (15) ====================
  {
    id: 'berrad-teapot',
    category: 'objects',
    image: '/cards/photos/berrad-teapot.jpg',
    artKey: 'berrad',
    palette: ['#1D4ED8', '#F59E0B', '#EFF6FF'],
    names: {
      en: 'Moroccan Berrad (Silver Teapot)',
      fr: 'Berrad Marocain (Théière)',
      ma: 'البراد المغربي (Berrad)',
    },
    aliases: ['berrad', 'brad', 'teapot', 'moroccan teapot', 'theiere', 'théière', 'براد', 'البراد'],
    traits: { living: false, human: false, edible: false, wearable: false, metal: true, household: true },
    clues: {
      en: ['Engraved silver vessel with a long curved spout & pointed lid', 'Sits proudly on a brass siniya tray surrounded by colorful glasses', 'Gets super hot on the stove — hold the handle with a cloth!'],
      fr: ['Théière ciselée en métal argenté au long bec courbé', 'Trône au centre de la siniya entourée de verres colorés', 'Sert à infuser et verser le thé de très haut'],
      ma: ['إناء فضي منقوش عندو عنق طويل وغطا مقمقم', 'كيكون وسط الصينية دايرين بيه الكيسان', 'كيطيب فيه أتاي وكيتكب من الفوق'],
    },
  },
  {
    id: 'babouche-belgha',
    category: 'objects',
    image: '/cards/photos/babouche-belgha.jpg',
    artKey: 'belgha',
    palette: ['#EAB308', '#1D4ED8', '#FEFCE8'],
    names: {
      en: 'Yellow Leather Babouche (Belgha)',
      fr: 'Babouches Marocaines (Belgha)',
      ma: 'البلغة الصفرا (Belgha)',
    },
    aliases: ['babouche', 'babouches', 'belgha', 'blgha', 'slippers', 'بلغة', 'البلغة'],
    traits: { living: false, human: false, edible: false, wearable: true, metal: false, household: false },
    clues: {
      en: ['Pointed handcrafted leather slippers from Fes & Marrakech souks', 'Classic canary-yellow color worn with a traditional Jellaba', 'Has no heel strap — slide right in!'],
      fr: ['Chaussons pointus en cuir souple fabriqués dans les souks de Fès', 'Couleur jaune canari emblématique portée avec la djellaba', 'Se porte aux pieds lors des fêtes et du vendredi'],
      ma: ['صباط تقليدي ديال الجلد مقمقم من القدام', 'مشهورة باللون الأصفر الفاسي مع الجلابة', 'كتلبس فالرجلين فالمناسبات والجمعة'],
    },
  },
  {
    id: 'tarbouche-fez',
    category: 'objects',
    image: '/cards/photos/tarbouche-fez.jpg',
    artKey: 'tarbouche',
    palette: ['#B91C1C', '#111827', '#FEE2E2'],
    names: {
      en: 'Red Moroccan Tarbouche (Fez Hat)',
      fr: 'Tarbouche Rouge de Fès',
      ma: 'الطربوش الفاسي الأحمر (Tarbouche)',
    },
    aliases: ['tarbouche', 'fez', 'fez hat', 'red hat', 'طربوش', 'الطربوش'],
    traits: { living: false, human: false, edible: false, wearable: true, metal: false, household: false },
    clues: {
      en: ['Crimson felt cylindrical hat named after the city of Fes', 'Topped with a dangling black silk tassel (choucha)', 'Worn at royal ceremonies, weddings & Andalusian orchestras'],
      fr: ['Chapeau cylindrique en feutre rouge originaire de Fès', 'Orné d’un pompon de fils de soie noire (choucha)', 'Porté lors des cérémonies officielles et concerts andalous'],
      ma: ['قبعة حمراء تقليدية فيها شوشة كحلة', 'مرتبطة بمدينة فاس وجوق الطرب الأندلسي', 'كتلبس فوق الراس فالأعياد والمناسبات الرسمية'],
    },
  },
  {
    id: 'fanous-lantern',
    category: 'objects',
    image: '/cards/photos/fanous-lantern.jpg',
    artKey: 'fanous',
    palette: ['#D97706', '#7C3AED', '#FEF3C7'],
    names: {
      en: 'Pierced Brass Lantern (Fanous)',
      fr: 'Lanterne Marocaine Ciselée (Fanous)',
      ma: 'الفانوس النحاسي المنقوش (Fanous)',
    },
    aliases: ['lantern', 'fanous', 'lamp', 'moroccan lamp', 'lanterne', 'فانوس', 'الفانوس', 'مصباح'],
    traits: { living: false, human: false, edible: false, wearable: false, metal: true, household: true },
    clues: {
      en: ['Hand-chiseled brass lamp from Place Seffarine artisans', 'Projects thousands of starry geometric shadows onto riad walls', 'Often fitted with colored jewel glass panels'],
      fr: ['Lampe en cuivre ciselé à la main par les maâlems', 'Projette des ombres étoilées magiques sur les murs des riads', 'Souvent ornée de verres multicolores'],
      ma: ['مصباح ديال النحاس منقوش بيد المعلم', 'كيطلق خيالات ديال النجوم والزواق فالحايط', 'معلق فالرياضات والقصور المغربية'],
    },
  },
  {
    id: 'jellaba',
    category: 'objects',
    artKey: 'jellaba',
    image: '/cards/photos/jellaba.jpg',
    palette: ['#0F766E', '#F59E0B', '#F0FDFA'],
    names: {
      en: 'Moroccan Hooded Jellaba',
      fr: 'Djellaba Marocaine à Capuche',
      ma: 'الجلابة المغربية بالقب (Jellaba)',
    },
    aliases: ['jellaba', 'djellaba', 'jlaba', 'جلابة', 'الجلابة'],
    traits: { living: false, human: false, edible: false, wearable: true, metal: false, household: false },
    clues: {
      en: ['Flowing traditional robe featuring a distinctive pointed hood (Qob)', 'Trimmed down the front with braided silk sfifa and aakad buttons', 'Worn proudly by both men and women across Morocco'],
      fr: ['Longue tunique traditionnelle dotée d’un capuchon pointu (Qob)', 'Brodée de sfifa et de petits boutons tressés (aâkad)', 'Vêtement emblématique porté par les hommes et les femmes'],
      ma: ['لباس تقليدي طويل عندو القب من اللور', 'مخيط بالسفيفة والعقاد باليد', 'كيلبسوه الرجال والعيالات فالجمعة والأعياد'],
    },
  },
  {
    id: 'khatem-zellige',
    category: 'objects',
    artKey: 'zellige',
    image: '/cards/photos/khatem-zellige.jpg',
    palette: ['#1D4ED8', '#059669', '#EFF6FF'],
    names: {
      en: 'Zellige Mosaic Star Tile',
      fr: 'Étoile de Zellige de Fès',
      ma: 'الزليج الفاسي البلدي (Zellige)',
    },
    aliases: ['zellige', 'zellij', 'tile', 'mosaic', 'زليج', 'الزليج'],
    traits: { living: false, human: false, edible: false, wearable: false, metal: false, household: true },
    clues: {
      en: ['Hand-cut glazed terracotta geometric mosaic pieces', 'Arranged face-down like a mathematical puzzle by Fassi masters', 'Decorates fountains, mosques, and palaces across Morocco'],
      fr: ['Mosaïque géométrique en terre cuite émaillée taillée au marteau', 'Assemblage mathématique en étoile sur les fontaines et palais', 'Savoir-faire ancestral emblématique de Fès'],
      ma: ['مربعات ونجوم ديال الفخار الملون مقطعة بالمنقاش', 'كيزين السقايات والرياضات والمساجد', 'صنعة تقليدية فاسية مشهورة فالعالم كامل'],
    },
  },
  {
    id: 'hammam-kessa',
    category: 'objects',
    artKey: 'kessa',
    image: '/cards/photos/hammam-kessa.jpg',
    palette: ['#1F2937', '#E11D48', '#F3F4F6'],
    names: {
      en: 'Hammam Scrubbing Glove (Kiis / Kessa)',
      fr: 'Gant Kessa du Hammam (Kiis)',
      ma: 'الكيس ديال الحمام (El-Kiis)',
    },
    aliases: ['kessa', 'kiis', 'kis', 'hammam glove', 'scrub glove', 'gant', 'كيس', 'الكيس'],
    traits: { living: false, human: false, edible: false, wearable: true, metal: false, household: true },
    clues: {
      en: ['Rough textured exfoliating mitt used after Saboun Beldi', 'Every Moroccan fears how hard the Tayaba scrubs with this!', 'Essential inside a steamy neighborhood Hammam alongside a stal bucket'],
      fr: ['Gant rugueux exfoliant utilisé après le savon noir (saboun beldi)', 'Redouté quand la tayaba frotte de toutes ses forces !', 'Indispensable au hammam à côté du seau (stal)'],
      ma: ['كيتلبس فليد باش تحك بيه فالحمام مورا الصابون البلدي', 'معروف مع السطل والطاسة والطيابة', 'كيخرج الوسخ وكيرجع الجلد كيشعل!'],
    },
  },
  {
    id: 'amazigh-zarbia',
    category: 'objects',
    artKey: 'zarbia',
    image: '/cards/photos/amazigh-zarbia.jpg',
    palette: ['#DC2626', '#F59E0B', '#FEF2F2'],
    names: {
      en: 'Amazigh Wool Carpet (Zarbia)',
      fr: 'Tapis Amazigh (Zarbia)',
      ma: 'الزربية الأمازيغية (Zarbia)',
    },
    aliases: ['zarbia', 'carpet', 'rug', 'berber rug', 'tapis', 'زربية', 'الزربية'],
    traits: { living: false, human: false, edible: false, wearable: false, metal: false, household: true },
    clues: {
      en: ['Hand-knotted sheep wool rug woven on vertical looms in the Atlas', 'Covered in diamond & Tifinagh-inspired geometric symbols', 'Keeps the Moroccan salon warm and colorful'],
      fr: ['Tapis en laine noué à la main par les tisseuses de l’Atlas', 'Orné de losanges et symboles géométriques amazighs', 'Réchauffe le salon marocain avec ses couleurs vives'],
      ma: ['منسوجة بالصوف واليد فجبال الأطلس والرباط', 'فيها رسوم هندسية وألوان زاهية وتاريخية', 'كتفرش فالأرض وسط الصالون المغربي'],
    },
  },
  {
    id: 'guembri-sintir',
    category: 'objects',
    image: '/cards/photos/guembri-sintir.jpg',
    artKey: 'guembri',
    palette: ['#78350F', '#0284C7', '#FEF3C7'],
    names: {
      en: 'Gnawa Guembri (3-String Bass Lute)',
      fr: 'Guembri Gnawa (Hajhouj)',
      ma: 'الكمبري / الهجهوج الكناوي (Guembri)',
    },
    aliases: ['guembri', 'gimbri', 'sintir', 'hajhouj', 'كمبري', 'الكمبري', 'هجهوج'],
    traits: { living: false, human: false, edible: false, wearable: false, metal: false, household: false },
    clues: {
      en: ['Deep acoustic bass lute played by a Gnawa Maâlem in Essaouira', 'Three strings stretched over camel skin with metal sersera rattle', 'Played alongside clacking metal Qraqeb castanets'],
      fr: ['Luth basse à trois cordes joué par le Maâlem Gnawa à Essaouira', 'Caisse recouverte de peau de dromadaire au son hypnotique', 'Accompagné par le claquement métallique des qraqeb'],
      ma: ['آلة موسيقية بـ 3 أوتار كيعزف بيها المعلم الكناوي', 'رفيق القراقب فمهرجان كناوة فالصويرة', 'صوتها غليظ وكيجذب فـ الليلة الكناوية'],
    },
  },
  {
    id: 'mbikhra-censer',
    category: 'objects',
    artKey: 'mbikhra',
    image: '/cards/photos/mbikhra-censer.jpg',
    palette: ['#B45309', '#7C2D12', '#FFFBEB'],
    names: {
      en: 'Moroccan Incense Burner (Mbikhra)',
      fr: 'Encensoir Marocain (Mbikhra)',
      ma: 'المبخرة بالعود القماري (Mbikhra)',
    },
    aliases: ['mbikhra', 'mabkhara', 'incense burner', 'censer', 'bakhoor', 'مبخرة', 'المبخرة'],
    traits: { living: false, human: false, edible: false, wearable: false, metal: true, household: true },
    clues: {
      en: ['Ornate chalice holding glowing charcoal and fragrant Oud wood', 'Fills the salon with sweet smoke on Fridays and weddings', 'Passed around guests to perfume clothes and welcome visitors'],
      fr: ['Calice ciselé où brûle le bois d’oud (bkhour) sur des braises', 'Parfume le salon le vendredi et lors des mariages', 'Symbole raffiné d’accueil dans les maisons marocaines'],
      ma: ['كيتحط فيها الفاخر والعود القماري ولا السرغينة', 'كتطلق ريحة زوينة فالدار نهار الجمعة والفراح', 'منحوتة بالنحاس ولا الفضة ومثقبة من الفوق'],
    },
  },
  {
    id: 'doum-palm-hat',
    category: 'objects',
    artKey: 'palmhat',
    image: '/cards/photos/doum-palm-hat.jpg',
    palette: ['#A16207', '#84CC16', '#FEFCE8'],
    names: {
      en: 'Doum Palm Woven Hat',
      fr: 'Chapeau Tressé en Palmier Doum',
      ma: 'القبعة المخيطة بالدوم (Palm Hat)',
    },
    aliases: ['palm hat', 'doum hat', 'straw hat', 'chapeau', 'قبعة', 'القبعة', 'دوم'],
    traits: { living: false, human: false, edible: false, wearable: true, metal: false, household: false },
    clues: {
      en: ['Wide sun hat hand-woven from doum palm leaves in the south', 'Worn by farmers while working the fields under the Atlas sun', 'Keeps the sun off your face during a Marrakech summer'],
      fr: ['Grand chapeau de soleil tissé à la main en feuilles de palmier doum', 'Porté par les paysans sous le soleil de l’Atlas', 'Protège du soleil de plomb de Marrakech en été'],
      ma: ['قبعة كبيرة مضفورة بالدوم فجنوب المغرب', 'كيلبسوها الفلاحة فالضو والحرّ', 'كتحمي من شمش مراكش الحارقة'],
    },
  },
  {
    id: 'beldi-couscous-plate',
    category: 'objects',
    artKey: 'coussousplate',
    image: '/cards/photos/beldi-couscous-plate.jpg',
    palette: ['#0EA5E9', '#F59E0B', '#F0F9FF'],
    names: {
      en: 'Beldi Couscous Steamer (Kisksu)',
      fr: 'Couscoussier Beldi (Kisksu)',
      ma: 'الكِسكسو البلدي (Kisksu)',
    },
    aliases: ['couscous steamer', 'couscoussier', 'kisksu', 'borma', 'برمة', 'كسكاس'],
    traits: { living: false, human: false, edible: false, wearable: false, metal: false, household: true, kitchen: true },
    clues: {
      en: ['Two-part clay or metal pot for steaming Friday couscous', 'The bottom simmers the stew while the top steams the grain', 'Proud centerpiece of every Moroccan kitchen'],
      fr: ['Marmite à deux étages pour cuire le couscous du vendredi', 'La base mijote la sauce, le haut cuit la semoule à la vapeur', 'Pièce maîtresse de toutes les cuisines marocaines'],
      ma: ['برمة ديال الطين ولا النحاس بجوج طوابق', 'التحت كيطيب المرقة والفوق كيطيب الكسكس بالبخار', 'مولات الكوزينة المغربية كيعتازو بيها'],
    },
  },
  {
    id: 'hammam-bucket',
    category: 'objects',
    artKey: 'baltahammam',
    image: '/cards/photos/hammam-bucket.jpg',
    palette: ['#0891B2', '#F97316', '#ECFEFF'],
    names: {
      en: 'Hammam Bucket (Baltat El Hammam)',
      fr: 'Seau du Hammam (Balta)',
      ma: 'بلطة الحمام (Balta)',
    },
    aliases: ['hammam bucket', 'bucket', 'balta', 'baltat', 'seau', 'بلطة', 'الحمام'],
    traits: { living: false, human: false, edible: false, wearable: false, metal: false, household: true, plastic: true },
    clues: {
      en: ['Bright plastic bucket used to pour hot water at the hammam', 'Sold in rainbow stacks in every souk', 'Partners the kessa glove on steam-room benches'],
      fr: ['Seau en plastique coloré pour verser l’eau chaude au hammam', 'Vendu en piles arc-en-ciel dans tous les souks', 'Accompagne le gant kessa sur les bancs du hammam'],
      ma: ['بلطة بلاستيكية زاهية كتستعمل فالحمام', 'كتباع بألوان كثيرة فالسوق', 'رفيقة الكيس فقاعة الحمام'],
    },
  },
  {
    id: 'chacha-glass',
    category: 'objects',
    artKey: 'chacha',
    image: '/cards/photos/chacha-glass.jpg',
    palette: ['#0369A1', '#FDE047', '#F0F9FF'],
    names: {
      en: 'Moroccan Tea Glass (Charb Aatay)',
      fr: 'Verre à Thé Marocain (Charb)',
      ma: 'كأس الأتاي (Charb)',
    },
    aliases: ['charb', 'glass', 'verre', 'verre a the', 'كاس اتاي'],
    traits: { living: false, human: false, edible: false, wearable: false, metal: false, household: true, glass: true },
    clues: {
      en: ['Small painted glass filled with amber mint tea', 'Held high and poured from a great height to make foam', 'Ornate gold motifs wrap around its rim'],
      fr: ['Petit verre peint rempli de thé à la menthe ambré', 'Tenue en hauteur pour verser et créer la mousse', 'Décoré de motifs dorés autour du bord'],
      ma: ['كاس صغير مزوق كيتعمر بالأتاي والنيعة', 'كيتصب من عالي باش يطلع الريز', 'مزوق بالذهبي من الفوق'],
    },
  },
  {
    id: 'jadida-water-jar',
    category: 'objects',
    artKey: 'jar',
    image: '/cards/photos/jadida-water-jar.jpg',
    palette: ['#B45309', '#0D9488', '#FFFBEB'],
    names: {
      en: 'Clay Water Jar (Khabia)',
      fr: 'Jarre à Eau en Terre (Khabia)',
      ma: 'الخابية ديال الماء (Khabia)',
    },
    aliases: ['clay jar', 'water jar', 'khabia', 'jarra', 'terre cuite', 'خابية', 'الخابية', 'جرة'],
    traits: { living: false, human: false, edible: false, wearable: false, metal: false, household: true, clay: true },
    clues: {
      en: ['Earthenware jar that keeps drinking water naturally cool', 'Found in Moroccan courtyards and rural kitchens', 'Covered with a painted ceramic lid and a cup'],
      fr: ['Jarre en terre cuite qui garde l’eau naturellement fraîche', 'Présente dans les patios et cuisines rurales marocaines', 'Surmontée d’un couvercle peint et d’un gobelet'],
      ma: ['خابية ديال الطين كتحافظ على برودة الماء', 'كتلقاها فالأحواش والكوزينات القروية', 'مغطاة بغطاء مزوق وكأس'],
    },
  },

  // ==================== LANDMARKS (8) ====================
  {
    id: 'hassan-ii-mosque-plaza',
    category: 'landmarks',
    artKey: 'moroccoplaza',
    image: '/cards/photos/chellah.jpg',
    palette: ['#0D9488', '#F59E0B', '#F0FDFA'],
    names: {
      en: 'Chellah Necropolis (Rabat)',
      fr: 'Nécropole de Chellah (Rabat)',
      ma: 'شالة (Chellah)',
    },
    aliases: ['chellah', 'chella', 'necropolis', 'rabat ruins', 'شالة'],
    traits: { living: false, human: false, edible: false, natural: false, historic: true, water: false },
    clues: {
      en: ['Ancient Roman & Merinid ruins inside Rabat', 'White storks nest on its crumbling towers', 'A peaceful walled city of the dead'],
      fr: ['Ruines romaines et mérinides à Rabat', 'Les cigognes nichent sur ses tours', 'Cité des morts paisible et fortifiée'],
      ma: ['خراب روماني ومريني وسط الرباط', 'البلارج كيعشش فوق البروج ديالو', 'مدينة الأموات الهادية'],
    },
  },
  {
    id: 'jemaa-el-fna-souk',
    category: 'landmarks',
    artKey: 'fnasquare',
    image: '/cards/photos/jemaa-el-fna.jpg',
    palette: ['#EA580C', '#F59E0B', '#FFF7ED'],
    names: {
      en: 'Jemaa el-Fnaa (Marrakech)',
      fr: 'Jemaa el-Fna (Marrakech)',
      ma: 'جامع الفنا (Jemaa el-Fna)',
    },
    aliases: ['jemaa el fna', 'jamaa el fna', 'fna', 'marrakech square', 'جامع الفنا'],
    traits: { living: false, human: false, edible: false, natural: false, historic: true, water: false },
    clues: {
      en: ['Giant square in the heart of Marrakech', 'Storytellers, snake charmers and juice stalls', 'UNESCO-listed living open-air theatre'],
      fr: ['Immense place au cœur de Marrakech', 'Conteurs, charmeurs de serpents et jus d’orange', 'Théâtre à ciel ouvert classé UNESCO'],
      ma: ['ساحة كبيرة فقلب مراكش', 'الحكايات والحوايش وعصير البرتقال', 'مسرح فالهواء الطلق مسجل فاليونسكو'],
    },
  },
  {
    id: 'chefchaouen-blue',
    category: 'landmarks',
    artKey: 'bluecity',
    image: '/cards/photos/chefchaouen.jpg',
    palette: ['#1D4ED8', '#38BDF8', '#EFF6FF'],
    names: {
      en: 'Chefchaouen (The Blue City)',
      fr: 'Chefchaouen (La Ville Bleue)',
      ma: 'شفشاون (المدينة الزرقاء)',
    },
    aliases: ['chefchaouen', 'chaouen', 'blue city', 'شفشاون', 'المدينة الزرقاء'],
    traits: { living: false, human: false, edible: false, natural: false, historic: true, water: false },
    clues: {
      en: ['Rif mountain town painted every shade of blue', 'Instagram-famous painted stairways', 'Founded by a Berber tribe in the Rif'],
      fr: ['Ville du Rif peinte dans tous les bleus', 'Escaliers colorés célèbres sur Instagram', 'Fondée par une tribu berbère du Rif'],
      ma: ['مدينة فجبال الريف مصبوغة بالزرق', 'الدروج الزرقين المشهورين فأنستغرام', 'تأسست من طرف قبيلة أمازيغية فالريف'],
    },
  },
  {
    id: 'ait-benhaddou-ksar',
    category: 'landmarks',
    artKey: 'ksar',
    image: '/cards/photos/ait-benhaddou.jpg',
    palette: ['#C2410C', '#D97706', '#FFF7ED'],
    names: {
      en: 'Aït Benhaddou Kasbah',
      fr: 'Ksar d’Aït Benhaddou',
      ma: 'قصر آيت بن حدو (Ait Benhaddou)',
    },
    aliases: ['ait benhaddou', 'ait ben haddou', 'ksar', 'kasbah', 'ايت بن حدو'],
    traits: { living: false, human: false, edible: false, natural: false, historic: true, water: false },
    clues: {
      en: ['Mud-brick fortified village on the road to Ouarzazate', 'Film set for Gladiator and Game of Thrones', 'A earthen ksar on UNESCO’s list'],
      fr: ['Village fortifié en pisé près d’Ouarzazate', 'Décor de Gladiator et Game of Thrones', 'Ksar en terre classé UNESCO'],
      ma: ['قصر مبني بالطين فطريق ورزازات', 'تصورو فيه أفلام بحال Gladiator', 'قصر ترابي مسجل فاليونسكو'],
    },
  },
  {
    id: 'volubilis-mosaics',
    category: 'landmarks',
    artKey: 'romans',
    image: '/cards/photos/volubilis.jpg',
    palette: ['#78716C', '#0D9488', '#FAFAF9'],
    names: {
      en: 'Volubilis Roman Ruins',
      fr: 'Site romain de Volubilis',
      ma: 'وليلي الرومانية (Volubilis)',
    },
    aliases: ['volubilis', 'roman ruins', 'وليلي', 'وليلي الرومانية'],
    traits: { living: false, human: false, edible: false, natural: false, historic: true, water: false },
    clues: {
      en: ['Roman capital near Meknes with intact mosaics', 'Basilica arches stand in open countryside', 'Once the capital of Roman Mauretania'],
      fr: ['Capitale romaine près de Meknès aux mosaïques intactes', 'Arcs de basilique en pleine campagne', 'Ancienne capitale de la Maurétanie romaine'],
      ma: ['عاصمة رومانية قرب مكناس وفيها موزاييك', 'قوس بازيليك واقف فالطبيعة', 'كانت عاصمة موريتانيا الرومانية'],
    },
  },
  {
    id: 'koutoubia-minaret',
    category: 'landmarks',
    artKey: 'koutoubia',
    image: '/cards/photos/koutoubia.jpg',
    palette: ['#B45309', '#0D9488', '#FFFBEB'],
    names: {
      en: 'Koutoubia Minaret (Marrakech)',
      fr: 'Minaret de la Koutoubia (Marrakech)',
      ma: 'صومعة الكتبية (Koutoubia)',
    },
    aliases: ['koutoubia', 'kutubiyya', 'minaret', 'الكتبية', 'صومعة الكتبية'],
    traits: { living: false, human: false, edible: false, natural: false, historic: true, water: false },
    clues: {
      en: ['Tallest building in Marrakech at 77 metres', 'Its square tower inspired Seville’s Giralda', 'Name means “the booksellers’ mosque”'],
      fr: ['Plus haut monument de Marrakech (77 m)', 'Sa tour carrée a inspiré la Giralda de Séville', 'Son nom signifie « la mosquée des libraires »'],
      ma: ['أعلى بناء فمراكش بـ77 متر', 'الصومعة ديالها ألهمات جيرالدا فإشبيلية', 'سميتها كتعني جامع الكتبيين'],
    },
  },
  {
    id: 'todgha-canyon',
    category: 'landmarks',
    artKey: 'canyon',
    image: '/cards/photos/todgha-gorge.jpg',
    palette: ['#9A3412', '#F59E0B', '#FFFBEB'],
    names: {
      en: 'Todgha Gorge',
      fr: 'Gorges du Todgha',
      ma: 'واد تودغا (Todgha)',
    },
    aliases: ['todgha', 'todra', 'gorge', 'canyon', 'تودغا'],
    traits: { living: false, human: false, edible: false, natural: true, historic: false, water: true },
    clues: {
      en: ['Sheer 300-metre canyon cliffs near Tinghir', 'Rock climbers’ paradise in the High Atlas', 'A river runs through its narrow walls'],
      fr: ['Falaises de 300 m près de Tinghir', 'Paradis de l’escalade dans le Haut Atlas', 'Une rivière traverse ses parois étroites'],
      ma: ['جروف بـ300 متر قرب تنغير', 'جنة متسلقي الصخور فالأطلس الكبير', 'واد كيدوز بين الجروف الضيقين'],
    },
  },
  {
    id: 'chouara-tannery',
    category: 'landmarks',
    artKey: 'tannery',
    image: '/cards/photos/fes-tannery.jpg',
    palette: ['#B45309', '#EAB308', '#FEFCE8'],
    names: {
      en: 'Chouara Tannery (Fes)',
      fr: 'Tannerie Chouara (Fès)',
      ma: 'الدباغة ديال الشعارة (Chouara)',
    },
    aliases: ['tannery', 'chouara', 'fes tannery', 'دباغة', 'الشعارة'],
    traits: { living: false, human: false, edible: false, natural: false, historic: true, water: false },
    clues: {
      en: ['Honeycomb vats of dye in the Fes medina', 'Men colour leather in stone pits by hand', 'Famous for that mint-leaf smell test'],
      fr: ['Cuves colorées en nid d’abeille à Fès', 'Le cuir est teint à la main dans des fosses', 'Célèbre pour son odeur… et la menthe offerte'],
      ma: ['الحفر الملونة بحال خلية النحل ففاس', 'الجلد كيتصبغ باليد فالحفر', 'معروفة بالريحة والنعناع اللي كيعطيوك'],
    },
  },
  {
    id: 'legzira-arches',
    category: 'landmarks',
    artKey: 'legzira',
    image: '/cards/photos/legzira-beach.jpg',
    palette: ['#B91C1C', '#0EA5E9', '#FEF2F2'],
    names: {
      en: 'Legzira Beach Arches',
      fr: 'Arches de Legzira',
      ma: 'الأقواس ديال لكزيرة (Legzira)',
    },
    aliases: ['legzira', 'legzira beach', 'arch', 'لكزيرة'],
    traits: { living: false, human: false, edible: false, natural: true, historic: false, water: true },
    clues: {
      en: ['Giant red rock arches on the Atlantic coast', 'Near Sidi Ifni in the south', 'One of its famous arches collapsed in 2016'],
      fr: ['Arches de roche rouge sur l’Atlantique', 'Près de Sidi Ifni dans le sud', 'Une de ses arches s’est effondrée en 2016'],
      ma: ['أقواس حمرا كبار على المحيط الأطلسي', 'قرب سيدي إفني فالجنوب', 'واحد من الأقواس طاح فـ2016'],
    },
  },
  {
    id: 'erg-chebbi-dunes',
    category: 'landmarks',
    artKey: 'dunes',
    image: '/cards/photos/erg-chebbi.jpg',
    palette: ['#C2410C', '#F59E0B', '#FFFBEB'],
    names: {
      en: 'Erg Chebbi Dunes (Merzouga)',
      fr: 'Dunes de l’Erg Chebbi (Merzouga)',
      ma: 'كثبان مرزوكة (Merzouga)',
    },
    aliases: ['erg chebbi', 'merzouga', 'dunes', 'مرزوكة', 'كثبان'],
    traits: { living: false, human: false, edible: false, natural: true, historic: false, water: false },
    clues: {
      en: ['Orange sand dunes up to 150 metres high', 'Camel treks and desert camps at Merzouga', 'The Sahara’s most famous Moroccan dunes'],
      fr: ['Dunes orangées hautes de 150 m', 'Méharées et campements à Merzouga', 'Les dunes marocaines les plus célèbres'],
      ma: ['كثبان رملية برتقالية بـ150 متر علو', 'الجمال والخيام فمرزوكة', 'أشهر كثبان مغربية فالصحراء'],
    },
  },
  {
    id: 'bab-mansour-gate',
    category: 'landmarks',
    artKey: 'bab',
    image: '/cards/photos/bab-mansour.jpg',
    palette: ['#0F766E', '#F59E0B', '#F0FDFA'],
    names: {
      en: 'Bab Mansour Gate (Meknes)',
      fr: 'Porte Bab Mansour (Meknès)',
      ma: 'باب المنصور (Bab Mansour)',
    },
    aliases: ['bab mansour', 'meknes gate', 'meknes', 'باب المنصور'],
    traits: { living: false, human: false, edible: false, natural: false, historic: true, water: false },
    clues: {
      en: ['Grandest gate in Morocco, in imperial Meknes', 'Zellige and marble columns frame the arch', 'Built under Sultan Moulay Ismail'],
      fr: ['La plus belle porte du Maroc, à Meknès', 'Zellige et colonnes de marbre autour de l’arche', 'Édifiée sous Moulay Ismaïl'],
      ma: ['أكبر باب فالمغرب فمكناس', 'الزليج وأعمدة الرخام حول القوس', 'تبنى فعهد مولاي إسماعيل'],
    },
  },
  {
    id: 'kasbah-oudayas-rabat',
    category: 'landmarks',
    artKey: 'oudayas',
    image: '/cards/photos/kasbah-oudayas.jpg',
    palette: ['#1D4ED8', '#F8FAFC', '#EFF6FF'],
    names: {
      en: 'Kasbah of the Udayas (Rabat)',
      fr: 'Kasbah des Oudayas (Rabat)',
      ma: 'قصبة الأوداية (Oudayas)',
    },
    aliases: ['kasbah oudayas', 'oudayas', 'rabat kasbah', 'الأوداية'],
    traits: { living: false, human: false, edible: false, natural: false, historic: true, water: true },
    clues: {
      en: ['Blue-and-white kasbah above the Bouregreg river', 'Almohad gate and Andalusian garden inside', 'Rabat’s most photogenic fortress'],
      fr: ['Kasbah bleue et blanche au-dessus du Bouregreg', 'Porte almohade et jardin andalou', 'La forteresse la plus photogénique de Rabat'],
      ma: ['قصبة زرقا وبيضا فوق واد بورقراق', 'باب موحدي وجardin أندلسي لداخل', 'أكثر حصن مصور فالرباط'],
    },
  },
  {
    id: 'bahia-palace-marrakech',
    category: 'landmarks',
    artKey: 'bahia',
    image: '/cards/photos/bahia-palace.jpg',
    palette: ['#0D9488', '#F59E0B', '#F0FDFA'],
    names: {
      en: 'Bahia Palace (Marrakech)',
      fr: 'Palais Bahia (Marrakech)',
      ma: 'قصر الباهية (Bahia)',
    },
    aliases: ['bahia', 'bahia palace', 'palace marrakech', 'الباهية'],
    traits: { living: false, human: false, edible: false, natural: false, historic: true, water: false },
    clues: {
      en: ['19th-century palace meaning “the brilliant one”', 'Painted cedar ceilings and zellige courtyards', 'Built for a grand vizier’s favourite wife'],
      fr: ['Palais du XIXe siècle, « la brillante »', 'Plafonds de cèdre peints et patios en zellige', 'Bâti pour la favorite d’un grand vizir'],
      ma: ['قصر من القرن 19 ومعنا الاسم الزاهية', 'سقفان من الأرز مصبوغة وساحات زليج', 'تبنى لزوجة وزير كبير'],
    },
  },

  // ==================== EXTRA CELEBRITIES (3) ====================
  {
    id: 'faudel-singer',
    category: 'celebrities',
    artKey: 'faudel',
    image: '/cards/photos/faudel.jpg',
    palette: ['#B45309', '#0D9488', '#FFFBEB'],
    names: {
      en: 'Faudel',
      fr: 'Faudel',
      ma: 'فوديل (Faudel)',
    },
    aliases: ['faudel', 'فوديل', 'fodel', 'faoudel'],
    traits: { living: true, human: true, sport: false, music: true, comedy: false, gender: 'male' },
    clues: {
      en: ['“Little Prince of Raï” born in France to Algerian parents', 'Star of the hit song “Mon pays”', 'Part of the famous 1,2,3 Soleils trio'],
      fr: ['« Petit Prince du Raï » né de parents algériens', 'Interprète du tube « Mon pays »', 'Membre du trio culte 1,2,3 Soleils'],
      ma: ['أمير الراي الصغير مولود ففرنسا من أصول جزائرية', 'صاحب أغنية Mon pays', 'كان مع فرقة 1,2,3 Soleils'],
    },
  },
  {
    id: 'amel-bent-singer',
    category: 'celebrities',
    artKey: 'amel',
    image: '/cards/photos/amel-bent.jpg',
    palette: ['#BE185D', '#F59E0B', '#FFF1F2'],
    names: {
      en: 'Amel Bent',
      fr: 'Amel Bent',
      ma: 'أمل بنت (Amel Bent)',
    },
    aliases: ['amel bent', 'amel', 'أمل بنت'],
    traits: { living: true, human: true, sport: false, music: true, comedy: false, gender: 'female' },
    clues: {
      en: ['French pop–R&B singer of Algerian-Moroccan roots', 'Rose to fame on “Nouvelle Star”', 'Voice coach on The Voice France'],
      fr: ['Chanteuse pop-R&B franco-algéro-marocaine', 'Révélée à la « Nouvelle Star »', 'Coach emblématique de The Voice'],
      ma: ['مغنية بوب وR&B من أصول جزائرية ومغربية', 'شهرتها بدات من Nouvelle Star', 'مدربة فبرنامج The Voice فرنسا'],
    },
  },
  {
    id: 'mustapha-haddaoui',
    category: 'celebrities',
    artKey: 'haddaoui',
    image: '/cards/photos/mustapha-el-haddaoui.jpg',
    palette: ['#15803D', '#F59E0B', '#F0FDF4'],
    names: {
      en: 'Mustapha El Haddaoui',
      fr: 'Mustapha El Haddaoui',
      ma: 'مصطفى الحداوي (El Haddaoui)',
    },
    aliases: ['el haddaoui', 'haddaoui', 'mustapha haddaoui', 'الحداوي'],
    traits: { living: true, human: true, sport: true, music: false, comedy: false, gender: 'male' },
    clues: {
      en: ['Lions of the Atlas midfielder of the 1980s', 'First Moroccan goalscorer at a World Cup (1986)', 'Played for Raja Casablanca and the national team'],
      fr: ['Milieu des Lions de l’Atlas des années 80', 'Premier buteur marocain en Coupe du monde (1986)', 'Ancien joueur du Raja et des Lions'],
      ma: ['وسط ميدان ديال أسود الأطلس فالتمانينات', 'أول مغربي يسجل هدف فالمونديال (1986)', 'لعب للرجاء والمنتخب الوطني'],
    },
  },

  // ==================== EXTRA OBJECTS (3) ====================
  {
    id: 'berber-jewelry',
    category: 'objects',
    artKey: 'jewelry',
    image: '/cards/photos/berber-jewellery.jpg',
    palette: ['#0F766E', '#E11D48', '#F0FDFA'],
    names: {
      en: 'Amazigh Silver Jewellery',
      fr: 'Bijoux berbères en argent',
      ma: 'الحلي الأمازيغية (Hlay)',
    },
    aliases: ['jewellery', 'jewelry', 'berber silver', 'amazigh jewelry', 'حلي', 'فضة'],
    traits: { living: false, human: false, edible: false, wearable: true, metal: true, household: false },
    clues: {
      en: ['Silver and coral pieces worn by Amazigh women', 'Big fibula pins hold traditional robes', 'Hand-shaped khamsa wards off the evil eye'],
      fr: ['Parures d’argent et de corail des femmes amazighes', 'Les grandes fibules retiennent les vêtements', 'La khamsa en forme de main éloigne le mauvais œil'],
      ma: ['حلي من الفضة والمرجان كتلبسهم النساء الأمازيغيات', 'الخلالات الكبار كيشدوا الجلابة', 'الخميسة كتحمي من العين'],
    },
  },
  {
    id: 'argan-oil-gold',
    category: 'objects',
    artKey: 'arganoil',
    image: '/cards/photos/argan-oil.jpg',
    palette: ['#CA8A04', '#0D9488', '#FEFCE8'],
    names: {
      en: 'Argan Oil (“Liquid Gold”)',
      fr: 'Huile d’argan (« l’or liquide »)',
      ma: 'زيت أركان (Zit Argan)',
    },
    aliases: ['argan', 'argan oil', 'liquid gold', 'زيت أركان', 'أركان'],
    traits: { living: false, human: false, edible: true, natural: true, liquid: true, household: true },
    clues: {
      en: ['Presses from a tree that only grows in Morocco', 'Goats climb the trees to eat its fruit', 'Used in cooking and in hair and skin care'],
      fr: ['Extraite d’un arbre qui ne pousse qu’au Maroc', 'Les chèvres grimpent y manger les fruits', 'Sert en cuisine et en cosmétique'],
      ma: ['كتستخرج من شجرة كتنبت غير فالمغرب', 'المعيز كيطلعو ياكلو الفاكية ديالها', 'كتستعمل فالماكلة وفالشعر والجلد'],
    },
  },
  {
    id: 'ramadan-lanterns',
    category: 'objects',
    artKey: 'ramadan',
    image: '/cards/photos/ramadan-lantern.jpg',
    palette: ['#B45309', '#7C3AED', '#FFFBEB'],
    names: {
      en: 'Ramadan Nights Lanterns',
      fr: 'Lanternes des nuits de Ramadan',
      ma: 'قناديل ليالي رمضان',
    },
    aliases: ['ramadan lanterns', 'ramadan fanous', 'قناديل ليالي رمضان', 'قنديل رمضان'],
    traits: { living: false, human: false, edible: false, household: true, metal: true, light: true },
    clues: {
      en: ['Rows of them light up souks during Ramadan', 'Punched metal and coloured glass', 'Hung from ceilings and balconies at night'],
      fr: ['Des rangées illuminent les souks pendant Ramadan', 'Métal ajouré et verre coloré', 'Suspendues aux plafonds et balcons la nuit'],
      ma: ['صفوف منهم كيضويو الأسواق فرمضان', 'معدن مثقوب وزجاج ملون', 'كيتعلقو فالسقفان والبلكونات بالليل'],
    },
  },
];

// Normalize text for forgiving multilingual fuzzy guess matching
export function normalizeGuess(str = '') {
  return String(str)
    .toLowerCase()
    .split(/\s+/)
    .map((token) => {
      if (/[\u0600-\u06FF]/.test(token)) {
        // Arabic script: strip harakat/tatweel and unify letter variants, but
        // never NFD-decompose (that would tear words like "أسد" apart).
        return token
          .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
          .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
          .replace(/\u0649/g, '\u064A')
          .replace(/\u0629/g, '\u0647');
      }
      return token.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    })
    .join(' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\b(el|al|le|la|les|un|une|the|a|an|moroccan|marocain|marocaine|du|de|des|d|l)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Levenshtein distance for typo tolerance (e.g., "hakimy" -> "hakimi", "tajin" -> "tagine")
function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

// Words that identify exactly one card in the whole deck. This keeps guesses
// unambiguous (e.g. "tarbouche" can never be mistaken for "babouche").
const STOPWORDS = new Set([
  'the', 'a', 'an', 'of', 'and', 'with', 'el', 'al', 'le', 'la', 'les', 'un', 'une',
  'du', 'de', 'des', 'd', 'l', 'moroccan', 'marocain', 'marocaine', 'marocains', 'au', 'aux',
]);

const uniqueWordIndex = (() => {
  const owners = new Map(); // word -> Set(cardId)
  for (const card of CARDS) {
    const texts = [card.names?.en, card.names?.fr, card.names?.ma, ...(card.aliases || [])];
    for (const text of texts) {
      for (const word of normalizeGuess(String(text || '')).split(' ')) {
        if (word.length < 3 || STOPWORDS.has(word)) continue;
        if (!owners.has(word)) owners.set(word, new Set());
        owners.get(word).add(card.id);
      }
    }
  }
  // Only words that identify exactly one card are safe to match on.
  return new Map(
    [...owners.entries()].filter(([, ids]) => ids.size === 1).map(([word, ids]) => [word, ids.values().next().value])
  );
})();

const wordsByLength = (() => {
  const buckets = new Map();
  for (const word of uniqueWordIndex.keys()) {
    if (!buckets.has(word.length)) buckets.set(word.length, []);
    buckets.get(word.length).push(word);
  }
  return buckets;
})();

function cardFullNames(card) {
  return [
    card.id.replace(/-/g, ' '),
    card.names?.en,
    card.names?.fr,
    card.names?.ma,
    ...(card.aliases || []),
  ]
    .map((n) => normalizeGuess(String(n || '')))
    .filter(Boolean);
}

function maxTypoDistance(word) {
  if (word.length >= 5) return 1;
  return 0;
}

export function checkCardGuess(card, rawGuess) {
  if (!card || !rawGuess) return { exact: false, close: false };
  const guess = normalizeGuess(rawGuess);
  if (!guess || guess.length < 3) return { exact: false, close: false };

  // 1) Exact full-name / alias match ("Chicken Tagine", "طاجين", "belgha"...)
  if (cardFullNames(card).includes(guess)) return { exact: true, close: false };

  const guessWords = guess.split(' ').filter((w) => w.length >= 3 && !STOPWORDS.has(w));
  if (!guessWords.length) return { exact: false, close: false };

  // 2) Direct hit on a word that uniquely identifies a card
  const hits = [];
  for (const gw of guessWords) {
    const id = uniqueWordIndex.get(gw);
    if (id) hits.push([id, 0, gw.length]);
  }

  // 3) Small typo allowance (1 edit) against unique words of a similar length
  for (const gw of guessWords) {
    const nearWords = [gw.length - 1, gw.length, gw.length + 1].flatMap((n) => wordsByLength.get(n) || []);
    for (const word of nearWords) {
      if (Math.abs(word.length - gw.length) > 1) continue;
      const id = uniqueWordIndex.get(word);
      if (!id) continue;
      const d = levenshtein(gw, word);
      if (d <= 1) hits.push([id, d, word.length]);
    }
  }

  if (hits.length) {
    // Prefer the closest spelling, then the more specific (longer) word, so a
    // guess like "hakimy" resolves to "hakimi" rather than the shorter "hakim".
    hits.sort((a, b) => a[1] - b[1] || b[2] - a[2]);
    const best = hits[0];
    const tied = hits.filter((h) => h[1] === best[1] && h[2] === best[2]);
    const bestIds = [...new Set(tied.map((h) => h[0]))];
    // Still ambiguous across equal candidates -> never count it as correct.
    if (bestIds.length > 1) return { exact: false, close: false };
    // A hit on a different card means this guess is simply wrong.
    return bestIds[0] === card.id ? { exact: true, close: false } : { exact: false, close: false };
  }

  // 4) Loose "so close" feedback, never for single words that could belong to many cards
  if (guessWords.length > 1) {
    for (const name of cardFullNames(card)) {
      if (name.length >= 6 && Math.abs(name.length - guess.length) <= 2 && levenshtein(name, guess) <= 2) {
        return { exact: false, close: true };
      }
    }
  }

  return { exact: false, close: false };
}

export function getCardById(id) {
  return CARDS.find((c) => c.id === id) || null;
}
