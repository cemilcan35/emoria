// Texte der Seite "Über uns" (alle 9 Sprachen).
// Deutsch ist die Vorlage. Die anderen Sprachen sind sinngemäß übersetzt, nicht Wort für Wort.
// Zwei Sternchen um einen Satzteil (**so**) machen ihn fett.
// TODO Prüfung: Übersetzungen von Muttersprachlerinnen und Muttersprachlern gegenlesen lassen.

export interface UeberContent {
  eyebrow: string;
  headline: string;
  a1: string;
  a2: string;
  bLabel: string;
  b1: string;
  b2: string;
  b3: string;
  qLead: string; // Anfang der zentralen Frage
  qEm: string; // hervorgehobenes Ende der Frage
  cLabel: string;
  c: string;
  dLabel: string;
  d: string;
  dCta: string;
  dBadge: string;
  outlook: string;
  closing1: string;
  closing2: string;
  sciTitle: string;
  sciIntro: string;
  sciStudy: string; // Linktext zur Studie (DOI)
  sciFree: string; // Linktext zur frei zugänglichen Fassung
  sciNote: string;
  sciMore: string;
  moreEmoria: string;
  alts: { telescope: string; butterfly: string; lumoria: string; wheel: string; wink: string };
}

const DE: UeberContent = {
  eyebrow: 'Über uns',
  headline: 'Eine bessere Zukunft beginnt damit, dass wir Kinder verstehen.',
  a1: 'EMORIA entsteht in Berlin aus mehr als zehn Jahren Erfahrung in unterschiedlichen sozialen und pädagogischen Arbeitsfeldern. Der Gründer sammelte Erfahrungen in Integrationskitas, Schulen und Förderschulen, intensivpädagogischen Wohngruppen, Beratungsstellen sowie in der Jugend- und Familienhilfe.',
  a2: 'Dabei wurde eines immer deutlicher: **Gefühle begleiten uns ein Leben lang.** Sie beeinflussen unsere Entscheidungen, unsere Beziehungen und den Umgang mit Konflikten. Trotzdem fällt es vielen Menschen schwer, eigene Gefühle zu erkennen, auszudrücken oder die Gefühle anderer zu verstehen. Was wir selbst nicht gelernt haben, können wir oft nur schwer an die nächste Generation weitergeben.',
  bLabel: 'Warum Gefühle wichtig sind',
  b1: 'Kinder wachsen heute in einer Welt auf, die sich schnell verändert. Die Erfahrungen während der Corona-Pandemie, die zunehmende Nutzung digitaler Medien und gesellschaftliche Unsicherheiten stellen Familien und pädagogische Einrichtungen vor neue Herausforderungen. Auch das familiäre Umfeld, die Beziehung zu Bezugspersonen und der alltägliche Umgang mit Gefühlen prägen die emotionale Entwicklung von Kindern. Wissenschaftliche Untersuchungen unterstreichen, wie wichtig soziale und emotionale Kompetenzen für das Wohlbefinden, das Lernen und das Zusammenleben sind.',
  b2: 'Gleichzeitig werden in Deutschland weniger Kinder geboren als noch vor einigen Jahren. Für uns stellt sich deshalb umso mehr die Frage, welche Bildung und welche Werte wir der kommenden Generation mitgeben möchten. **Nicht nur Wissen und Leistung sollten im Mittelpunkt stehen, sondern auch Empathie, Selbstvertrauen und die Fähigkeit, sich selbst und andere zu verstehen.**',
  b3: 'Jedes Kind sollte die Möglichkeit haben, seine Gefühle kennenzulernen und offen darüber sprechen zu dürfen. Unabhängig davon, wo es aufwächst, welche Erfahrungen es mitbringt oder welche Bildungseinrichtung es besucht.',
  qLead: 'Wenn Kinder es nicht in der Kita, in der Schule oder im Elternhaus lernen, ',
  qEm: 'wo dann?',
  cLabel: 'Die Entstehung von EMORIA',
  c: 'Aus dieser Überzeugung entstand EMORIA. Ein fantasievolles Universum voller Planeten, Figuren und Abenteuer, in dem Kinder ihre Gefühle spielerisch erforschen können.',
  dLabel: 'Unser erstes Spiel',
  d: 'Mit unserem ersten Spiel **„Yubuus Gefühlsrad“** möchten wir Kindern ermöglichen, Gefühle zu entdecken, unterschiedliche Perspektiven kennenzulernen und eigene Bedürfnisse in Worte zu fassen. Dabei gibt es kein Richtig oder Falsch. Die Kinder sind die Experten ihrer eigenen Gefühlswelt.',
  dCta: 'Yubuus Gefühlsrad entdecken',
  dBadge: 'In Vorbereitung',
  outlook: 'EMORIA soll langfristig eine Welt aus pädagogischen Spielen, Geschichten und Lernmaterialien werden, die Kinder, Familien und pädagogische Fachkräfte begleitet. Eine Welt, in der Neugier, Fantasie und gegenseitiges Verständnis zusammenkommen.',
  closing1: 'Denn jedes Gefühl verdient Aufmerksamkeit.',
  closing2: 'Und jedes Kind verdient es, gehört zu werden.',
  sciTitle: 'Wissenschaftlicher Hintergrund',
  sciIntro: 'Diese beiden großen Übersichtsarbeiten zum sozialen und emotionalen Lernen in der Schule geben den wissenschaftlichen Hintergrund.',
  sciStudy: 'Zur Studie',
  sciFree: 'Frei zugängliche Fassung',
  sciNote: 'Eine eigene Wirksamkeitsstudie zu Yubuus Gefühlsrad gibt es noch nicht.',
  sciMore: 'Wissenschaftlichen Hintergrund ausführlich lesen',
  moreEmoria: 'Mehr über EMORIA',
  alts: {
    telescope: 'Yubuu sitzt zwischen alten Sternkarten und schaut durch ein Fernrohr.',
    butterfly: 'Yubuu lächelt, ein Schmetterling sitzt ganz nah.',
    lumoria: 'Yubuu winkt von einem Hügel auf dem Planeten Lumoria, um Yubuu schweben kleine Lichter.',
    wheel: 'Yubuus Gefühlsrad: ein Holzrad mit zwölf runden Magnetköpfen, die Yubuus Gesicht mit verschiedenen Gefühlen zeigen.',
    wink: 'Yubuu winkt von einem kleinen Grashügel.',
  },
};

const EN: UeberContent = {
  eyebrow: 'About us',
  headline: 'A better future begins when we understand children.',
  a1: 'EMORIA is being created in Berlin, drawing on more than ten years of experience in a wide range of social and educational fields. The founder has worked in inclusive kindergartens, schools and special needs schools, intensive residential care groups, counselling centres, and in youth and family services.',
  a2: 'One thing became clearer and clearer: **feelings stay with us for life.** They shape our decisions, our relationships and the way we handle conflict. Even so, many people find it hard to recognise their own feelings, to express them, or to understand how others feel. What we have never learned ourselves is often hard to pass on to the next generation.',
  bLabel: 'Why feelings matter',
  b1: 'Children today grow up in a world that is changing fast. The experience of the Covid pandemic, the growing use of digital media and wider uncertainty in society bring new challenges for families and educational settings. The family environment, the bond with the people closest to a child and the everyday way feelings are handled at home also shape how children develop emotionally. Research highlights how important social and emotional skills are for wellbeing, learning and living together.',
  b2: 'At the same time, fewer children are being born in Germany than a few years ago. All the more, we ask ourselves what kind of education and which values we want to hand on to the next generation. **Knowledge and achievement should not be the only focus. Empathy, self-confidence and the ability to understand yourself and others matter just as much.**',
  b3: 'Every child should have the chance to get to know their feelings and to talk about them openly, no matter where they grow up, what experiences they bring with them or which educational setting they attend.',
  qLead: 'If children don’t learn it in kindergarten, at school or at home, ',
  qEm: 'where will they?',
  cLabel: 'How EMORIA began',
  c: 'This conviction is where EMORIA began: an imaginative universe full of planets, characters and adventures, where children can explore their feelings through play.',
  dLabel: 'Our first game',
  d: 'With our first game, **“Yubuu’s Feeling Wheel”**, we want to give children the chance to discover feelings, to see things from different perspectives and to put their own needs into words. There is no right or wrong here. Children are the experts on their own emotional world.',
  dCta: 'Discover Yubuu’s Feeling Wheel',
  dBadge: 'Coming soon',
  outlook: 'In the long run, EMORIA is meant to grow into a world of educational games, stories and learning materials that accompanies children, families and educators. A world where curiosity, imagination and mutual understanding come together.',
  closing1: 'Because every feeling deserves attention.',
  closing2: 'And every child deserves to be heard.',
  sciTitle: 'Scientific background',
  sciIntro: 'These two large reviews of social and emotional learning in schools provide the scientific background.',
  sciStudy: 'View study',
  sciFree: 'Free version',
  sciNote: 'There is not yet a study on the effectiveness of Yubuu’s Feeling Wheel itself.',
  sciMore: 'Read the scientific background in detail',
  moreEmoria: 'More about EMORIA',
  alts: {
    telescope: 'Yubuu sits among old star charts and looks through a telescope.',
    butterfly: 'Yubuu smiles, with a butterfly resting close by.',
    lumoria: 'Yubuu waves from a hill on the planet Lumoria, with small lights floating around.',
    wheel: 'Yubuu’s Feeling Wheel: a wooden wheel with twelve round magnetic heads showing Yubuu’s face with different feelings.',
    wink: 'Yubuu waves from a small grassy hill.',
  },
};

const TR: UeberContent = {
  eyebrow: 'Hakkımızda',
  headline: 'Daha iyi bir gelecek, çocukları anlamakla başlar.',
  a1: 'EMORIA, Berlin’de, farklı sosyal ve pedagojik alanlarda edinilmiş on yılı aşkın deneyimden doğuyor. Kurucusu; kaynaştırma anaokullarında, özel eğitim okulları dahil okullarda, yoğun destekli yaşam gruplarında, danışma merkezlerinde, ayrıca gençlik ve aile hizmetlerinde çalıştı.',
  a2: 'Zamanla bir şey giderek netleşti: **Duygular bizimle ömür boyu yaşar.** Kararlarımızı, ilişkilerimizi ve çatışmalarla başa çıkış biçimimizi etkilerler. Yine de birçok insan kendi duygularını tanımakta, ifade etmekte ya da başkalarının duygularını anlamakta zorlanıyor. Kendimizin öğrenemediğini bir sonraki nesle aktarmak çoğu zaman kolay olmuyor.',
  bLabel: 'Duygular neden önemli?',
  b1: 'Çocuklar bugün hızla değişen bir dünyada büyüyor. Pandemi dönemi, dijital medyanın giderek artan kullanımı ve toplumdaki belirsizlikler, aileleri ve eğitim kurumlarını yeni zorluklarla karşı karşıya bırakıyor. Aile ortamı, çocuğun bakım verenlerle ilişkisi ve evde duyguların günlük olarak nasıl ele alındığı da çocukların duygusal gelişimini şekillendiriyor. Bilimsel araştırmalar, sosyal ve duygusal becerilerin esenlik, öğrenme ve birlikte yaşam için ne kadar önemli olduğunu vurguluyor.',
  b2: 'Aynı zamanda Almanya’da birkaç yıl öncesine göre daha az çocuk doğuyor. Bu da bizim için şu soruyu daha da önemli kılıyor: Gelecek nesle nasıl bir eğitim ve hangi değerleri bırakmak istiyoruz? **Yalnızca bilgi ve başarı değil, empati, özgüven ve kendini ve başkalarını anlayabilme becerisi de merkezde olmalı.**',
  b3: 'Her çocuğun, nerede büyürse büyüsün, hangi deneyimlerle gelirse gelsin ve hangi eğitim kurumuna giderse gitsin, duygularını tanıma ve onlar hakkında açıkça konuşma imkânı olmalı.',
  qLead: 'Çocuklar bunu anaokulunda, okulda ya da evde öğrenemezse, ',
  qEm: 'nerede öğrenecek?',
  cLabel: 'EMORIA’nın doğuşu',
  c: 'EMORIA bu inançtan doğdu: Gezegenlerle, karakterlerle ve maceralarla dolu, çocukların duygularını oyun yoluyla keşfedebildiği hayal gücü dolu bir evren.',
  dLabel: 'İlk oyunumuz',
  d: 'İlk oyunumuz **“Yubuu’nun Duygu Çarkı”** ile çocukların duyguları keşfetmesini, farklı bakış açılarını tanımasını ve kendi ihtiyaçlarını kelimelere dökmesini istiyoruz. Burada doğru ya da yanlış yok. Çocuklar kendi duygu dünyalarının uzmanları.',
  dCta: 'Yubuu’nun Duygu Çarkı’nı keşfet',
  dBadge: 'Yakında',
  outlook: 'EMORIA’nın uzun vadede; çocuklara, ailelere ve eğitimcilere eşlik eden pedagojik oyunlardan, hikâyelerden ve öğrenme materyallerinden oluşan bir dünyaya dönüşmesini istiyoruz. Merakın, hayal gücünün ve karşılıklı anlayışın bir araya geldiği bir dünya.',
  closing1: 'Çünkü her duygu ilgiyi hak eder.',
  closing2: 'Ve her çocuk, sesinin duyulmasını hak eder.',
  sciTitle: 'Bilimsel arka plan',
  sciIntro: 'Okulda sosyal ve duygusal öğrenmeye dair bu iki büyük derleme çalışma, bilimsel arka planı sunuyor.',
  sciStudy: 'Çalışmaya git',
  sciFree: 'Ücretsiz sürüm',
  sciNote: 'Yubuu’nun Duygu Çarkı için henüz kendi etkililik çalışmamız yok.',
  sciMore: 'Bilimsel arka planı ayrıntılı oku',
  moreEmoria: 'EMORIA hakkında daha fazlası',
  alts: {
    telescope: 'Yubuu eski yıldız haritalarının arasında oturup teleskopla bakıyor.',
    butterfly: 'Yubuu gülümsüyor, çok yakınında bir kelebek duruyor.',
    lumoria: 'Yubuu, Lumoria gezegenindeki bir tepeden el sallıyor, çevresinde küçük ışıklar uçuşuyor.',
    wheel: 'Yubuu’nun Duygu Çarkı: Yubuu’nun yüzünü farklı duygularla gösteren on iki yuvarlak mıknatıs kafalı ahşap bir çark.',
    wink: 'Yubuu küçük bir çimenlik tepeden el sallıyor.',
  },
};

const FR: UeberContent = {
  eyebrow: 'À propos',
  headline: 'Un avenir meilleur commence quand on comprend les enfants.',
  a1: 'EMORIA naît à Berlin de plus de dix ans d’expérience dans différents domaines sociaux et pédagogiques. Le fondateur a travaillé dans des crèches d’intégration, des écoles et des écoles spécialisées, des groupes de vie à encadrement renforcé, des services de conseil, ainsi que dans l’aide à la jeunesse et aux familles.',
  a2: 'Une chose est devenue de plus en plus évidente : **les émotions nous accompagnent toute la vie.** Elles influencent nos décisions, nos relations et la façon dont nous gérons les conflits. Pourtant, beaucoup de personnes ont du mal à reconnaître leurs propres émotions, à les exprimer ou à comprendre celles des autres. Ce que nous n’avons pas appris nous-mêmes, nous avons souvent du mal à le transmettre à la génération suivante.',
  bLabel: 'Pourquoi les émotions comptent',
  b1: 'Aujourd’hui, les enfants grandissent dans un monde qui change vite. Les années de pandémie, l’usage croissant des écrans et les incertitudes de la société posent de nouveaux défis aux familles et aux structures éducatives. L’environnement familial, la relation avec les personnes de référence et la façon dont on parle des émotions au quotidien marquent aussi le développement émotionnel des enfants. Des recherches scientifiques soulignent à quel point les compétences sociales et émotionnelles comptent pour le bien-être, l’apprentissage et la vie en commun.',
  b2: 'Parallèlement, il naît moins d’enfants en Allemagne qu’il y a quelques années. Raison de plus pour nous demander quelle éducation et quelles valeurs nous voulons transmettre à la génération qui vient. **L’important n’est pas seulement le savoir et la réussite, mais aussi l’empathie, la confiance en soi et la capacité de se comprendre soi-même et de comprendre les autres.**',
  b3: 'Chaque enfant devrait pouvoir apprendre à connaître ses émotions et en parler librement, peu importe où il grandit, quelle est son histoire ou quel établissement il fréquente.',
  qLead: 'Si les enfants ne l’apprennent ni à la crèche, ni à l’école, ni à la maison, ',
  qEm: 'où alors ?',
  cLabel: 'La naissance d’EMORIA',
  c: 'C’est de cette conviction qu’est née EMORIA : un univers imaginaire peuplé de planètes, de personnages et d’aventures, où les enfants explorent leurs émotions en jouant.',
  dLabel: 'Notre premier jeu',
  d: 'Avec notre premier jeu, **« la roue des émotions de Yubuu »**, nous voulons permettre aux enfants de découvrir les émotions, de rencontrer d’autres points de vue et de mettre des mots sur leurs besoins. Il n’y a ni bonne ni mauvaise réponse. Les enfants sont les experts de leur propre monde émotionnel.',
  dCta: 'Découvrir la roue des émotions de Yubuu',
  dBadge: 'Bientôt disponible',
  outlook: 'À long terme, EMORIA doit devenir un monde de jeux pédagogiques, d’histoires et de supports d’apprentissage qui accompagne les enfants, les familles et les professionnels de l’éducation. Un monde où la curiosité, l’imagination et la compréhension mutuelle se rencontrent.',
  closing1: 'Car chaque émotion mérite de l’attention.',
  closing2: 'Et chaque enfant mérite d’être entendu.',
  sciTitle: 'Contexte scientifique',
  sciIntro: 'Ces deux grandes synthèses de recherche sur l’apprentissage social et émotionnel à l’école donnent le contexte scientifique.',
  sciStudy: 'Voir l’étude',
  sciFree: 'Version en accès libre',
  sciNote: 'Il n’existe pas encore d’étude d’efficacité propre à la roue des émotions de Yubuu.',
  sciMore: 'Lire le contexte scientifique en détail',
  moreEmoria: 'En savoir plus sur EMORIA',
  alts: {
    telescope: 'Yubuu est assis parmi de vieilles cartes du ciel et regarde dans une lunette.',
    butterfly: 'Yubuu sourit, un papillon se tient tout près.',
    lumoria: 'Yubuu fait coucou depuis une colline de la planète Lumoria, de petites lumières flottent autour.',
    wheel: 'La roue des émotions de Yubuu : une roue en bois avec douze têtes magnétiques rondes qui montrent le visage de Yubuu avec différentes émotions.',
    wink: 'Yubuu fait coucou depuis une petite colline couverte d’herbe.',
  },
};

const ES: UeberContent = {
  eyebrow: 'Sobre nosotros',
  headline: 'Un futuro mejor empieza cuando entendemos a los niños.',
  a1: 'EMORIA nace en Berlín de más de diez años de experiencia en distintos ámbitos sociales y pedagógicos. El fundador ha trabajado en escuelas infantiles de integración, colegios y centros de educación especial, grupos residenciales de atención intensiva, servicios de orientación y en la ayuda a la juventud y a las familias.',
  a2: 'Algo se fue haciendo cada vez más claro: **las emociones nos acompañan toda la vida.** Influyen en nuestras decisiones, en nuestras relaciones y en cómo afrontamos los conflictos. Aun así, a muchas personas les cuesta reconocer sus propias emociones, expresarlas o entender las de los demás. Lo que nosotros mismos no hemos aprendido, a menudo nos resulta difícil transmitirlo a la siguiente generación.',
  bLabel: 'Por qué importan las emociones',
  b1: 'Hoy los niños crecen en un mundo que cambia deprisa. Lo vivido durante la pandemia, el uso cada vez mayor de los medios digitales y las incertidumbres de la sociedad plantean nuevos retos a las familias y a los centros educativos. También el entorno familiar, el vínculo con las personas de referencia y la forma cotidiana de tratar las emociones marcan el desarrollo emocional de los niños. Distintas investigaciones científicas subrayan lo importantes que son las competencias sociales y emocionales para el bienestar, el aprendizaje y la convivencia.',
  b2: 'Al mismo tiempo, en Alemania nacen menos niños que hace unos años. Por eso nos preguntamos con más razón qué educación y qué valores queremos transmitir a la próxima generación. **No solo los conocimientos y el rendimiento deberían estar en el centro, sino también la empatía, la confianza en uno mismo y la capacidad de entenderse a sí mismo y a los demás.**',
  b3: 'Todo niño debería tener la oportunidad de conocer sus emociones y de hablar de ellas con libertad. Da igual dónde crezca, qué experiencias lleve consigo o qué centro educativo frecuente.',
  qLead: 'Si los niños no lo aprenden en la guardería, en el colegio o en casa, ',
  qEm: '¿dónde entonces?',
  cLabel: 'El origen de EMORIA',
  c: 'De esta convicción nació EMORIA: un universo lleno de fantasía, con planetas, personajes y aventuras, en el que los niños exploran sus emociones jugando.',
  dLabel: 'Nuestro primer juego',
  d: 'Con nuestro primer juego, **«la rueda de las emociones de Yubuu»**, queremos que los niños descubran emociones, conozcan distintos puntos de vista y pongan en palabras sus propias necesidades. Aquí no hay respuestas correctas ni incorrectas. Los niños son los expertos de su propio mundo emocional.',
  dCta: 'Descubrir la rueda de las emociones de Yubuu',
  dBadge: 'Próximamente',
  outlook: 'A largo plazo, EMORIA quiere convertirse en un mundo de juegos pedagógicos, historias y materiales de aprendizaje que acompañe a niños, familias y profesionales de la educación. Un mundo donde se encuentran la curiosidad, la fantasía y la comprensión mutua.',
  closing1: 'Porque cada emoción merece atención.',
  closing2: 'Y cada niño merece ser escuchado.',
  sciTitle: 'Contexto científico',
  sciIntro: 'Estas dos grandes revisiones sobre el aprendizaje social y emocional en la escuela aportan el contexto científico.',
  sciStudy: 'Ver el estudio',
  sciFree: 'Versión de acceso libre',
  sciNote: 'Todavía no existe un estudio de eficacia propio sobre la rueda de las emociones de Yubuu.',
  sciMore: 'Leer el contexto científico en detalle',
  moreEmoria: 'Más sobre EMORIA',
  alts: {
    telescope: 'Yubuu está sentado entre antiguos mapas estelares y mira por un telescopio.',
    butterfly: 'Yubuu sonríe, con una mariposa muy cerca.',
    lumoria: 'Yubuu saluda desde una colina del planeta Lumoria, con pequeñas luces flotando alrededor.',
    wheel: 'La rueda de las emociones de Yubuu: una rueda de madera con doce cabezas magnéticas redondas que muestran la cara de Yubuu con distintas emociones.',
    wink: 'Yubuu saluda desde una pequeña colina cubierta de hierba.',
  },
};

const DA: UeberContent = {
  eyebrow: 'Om os',
  headline: 'En bedre fremtid begynder med, at vi forstår børn.',
  a1: 'EMORIA opstår i Berlin på baggrund af mere end ti års erfaring fra forskellige sociale og pædagogiske arbejdsfelter. Grundlæggeren har arbejdet i integrationsbørnehaver, skoler og specialskoler, intensive bofællesskaber, rådgivningstilbud og i børne- og familiehjælp.',
  a2: 'Én ting blev stadig tydeligere: **Følelser følger os hele livet.** De påvirker vores beslutninger, vores relationer og den måde, vi håndterer konflikter på. Alligevel er det svært for mange mennesker at genkende deres egne følelser, udtrykke dem eller forstå andres følelser. Det, vi ikke selv har lært, kan vi ofte kun vanskeligt give videre til den næste generation.',
  bLabel: 'Hvorfor følelser er vigtige',
  b1: 'I dag vokser børn op i en verden, der forandrer sig hurtigt. Erfaringerne fra coronapandemien, den stigende brug af digitale medier og samfundsmæssig usikkerhed stiller familier og pædagogiske institutioner over for nye udfordringer. Også familiens rammer, relationen til de nærmeste voksne og den daglige omgang med følelser præger børns følelsesmæssige udvikling. Videnskabelige undersøgelser understreger, hvor vigtige sociale og følelsesmæssige kompetencer er for trivsel, læring og det at leve sammen.',
  b2: 'Samtidig bliver der født færre børn i Tyskland end for nogle år siden. For os gør det spørgsmålet endnu mere påtrængende: Hvilken uddannelse og hvilke værdier vil vi give den kommende generation med? **Det skal ikke kun handle om viden og præstation, men også om empati, selvtillid og evnen til at forstå sig selv og andre.**',
  b3: 'Ethvert barn bør have mulighed for at lære sine følelser at kende og tale åbent om dem, uanset hvor det vokser op, hvilke erfaringer det har med sig, og hvilken institution det går i.',
  qLead: 'Hvis børn ikke lærer det i børnehaven, i skolen eller derhjemme, ',
  qEm: 'hvor så?',
  cLabel: 'Hvordan EMORIA opstod',
  c: 'Ud af den overbevisning opstod EMORIA: et fantasifuldt univers fuldt af planeter, figurer og eventyr, hvor børn kan udforske deres følelser gennem leg.',
  dLabel: 'Vores første spil',
  d: 'Med vores første spil, **»Yubuus følelseshjul«**, vil vi give børn mulighed for at opdage følelser, møde forskellige perspektiver og sætte ord på deres egne behov. Her findes hverken rigtigt eller forkert. Børnene er eksperterne i deres egen følelsesverden.',
  dCta: 'Opdag Yubuus følelseshjul',
  dBadge: 'Kommer snart',
  outlook: 'På sigt skal EMORIA vokse til en verden af pædagogiske spil, historier og læremidler, der følger børn, familier og pædagogisk personale. En verden, hvor nysgerrighed, fantasi og gensidig forståelse mødes.',
  closing1: 'For enhver følelse fortjener opmærksomhed.',
  closing2: 'Og ethvert barn fortjener at blive hørt.',
  sciTitle: 'Videnskabeligt grundlag',
  sciIntro: 'Disse to store oversigtsstudier om social og følelsesmæssig læring i skolen giver det videnskabelige udgangspunkt.',
  sciStudy: 'Til studiet',
  sciFree: 'Frit tilgængelig version',
  sciNote: 'Der findes endnu ikke et eget effektstudie af Yubuus følelseshjul.',
  sciMore: 'Læs det videnskabelige grundlag i detaljer',
  moreEmoria: 'Mere om EMORIA',
  alts: {
    telescope: 'Yubuu sidder blandt gamle stjernekort og kigger gennem en kikkert.',
    butterfly: 'Yubuu smiler, og en sommerfugl sidder tæt ved.',
    lumoria: 'Yubuu vinker fra en bakke på planeten Lumoria, og små lys svæver rundt omkring.',
    wheel: 'Yubuus følelseshjul: et træhjul med tolv runde magnethoveder, der viser Yubuus ansigt med forskellige følelser.',
    wink: 'Yubuu vinker fra en lille græsbakke.',
  },
};

const SV: UeberContent = {
  eyebrow: 'Om oss',
  headline: 'En bättre framtid börjar med att vi förstår barn.',
  a1: 'EMORIA växer fram i Berlin ur mer än tio års erfarenhet från olika sociala och pedagogiska arbetsfält. Grundaren har arbetat i integrationsförskolor, skolor och specialskolor, intensiva boendegrupper, rådgivningsmottagningar och inom barn- och familjehjälp.',
  a2: 'En sak blev allt tydligare: **känslor följer oss hela livet.** De påverkar våra beslut, våra relationer och hur vi hanterar konflikter. Ändå har många människor svårt att känna igen sina egna känslor, uttrycka dem eller förstå andras. Det vi inte själva har lärt oss kan vi ofta bara med svårighet föra vidare till nästa generation.',
  bLabel: 'Därför är känslor viktiga',
  b1: 'Barn växer i dag upp i en värld som förändras snabbt. Erfarenheterna från coronapandemin, den ökande användningen av digitala medier och samhällelig osäkerhet ställer familjer och pedagogiska verksamheter inför nya utmaningar. Även familjemiljön, relationen till närmaste vuxna och det dagliga sättet att hantera känslor präglar barns känslomässiga utveckling. Vetenskapliga studier understryker hur viktiga sociala och känslomässiga färdigheter är för välbefinnande, lärande och att leva tillsammans.',
  b2: 'Samtidigt föds det färre barn i Tyskland än för några år sedan. För oss gör det frågan ännu viktigare: Vilken utbildning och vilka värderingar vill vi ge den kommande generationen med sig? **Det ska inte bara handla om kunskap och prestation, utan också om empati, självförtroende och förmågan att förstå sig själv och andra.**',
  b3: 'Varje barn borde ha möjlighet att lära känna sina känslor och få prata öppet om dem, oavsett var det växer upp, vilka erfarenheter det bär med sig och vilken verksamhet det går i.',
  qLead: 'Om barn inte lär sig det i förskolan, i skolan eller hemma, ',
  qEm: 'var då?',
  cLabel: 'Så uppstod EMORIA',
  c: 'Ur den övertygelsen föddes EMORIA: ett fantasifullt universum fullt av planeter, figurer och äventyr, där barn får utforska sina känslor genom lek.',
  dLabel: 'Vårt första spel',
  d: 'Med vårt första spel, **”Yubuus känslohjul”**, vill vi göra det möjligt för barn att upptäcka känslor, lära känna olika perspektiv och sätta ord på sina egna behov. Här finns varken rätt eller fel. Barnen är experterna på sin egen känslovärld.',
  dCta: 'Upptäck Yubuus känslohjul',
  dBadge: 'Kommer snart',
  outlook: 'På sikt ska EMORIA bli en värld av pedagogiska spel, berättelser och läromedel som följer barn, familjer och pedagoger. En värld där nyfikenhet, fantasi och ömsesidig förståelse möts.',
  closing1: 'För varje känsla förtjänar uppmärksamhet.',
  closing2: 'Och varje barn förtjänar att bli hört.',
  sciTitle: 'Vetenskaplig bakgrund',
  sciIntro: 'Dessa två stora översiktsstudier om social och emotionell inlärning i skolan ger den vetenskapliga bakgrunden.',
  sciStudy: 'Till studien',
  sciFree: 'Fritt tillgänglig version',
  sciNote: 'Det finns ännu ingen egen effektstudie av Yubuus känslohjul.',
  sciMore: 'Läs den vetenskapliga bakgrunden i detalj',
  moreEmoria: 'Mer om EMORIA',
  alts: {
    telescope: 'Yubuu sitter bland gamla stjärnkartor och tittar genom en kikare.',
    butterfly: 'Yubuu ler, och en fjäril sitter alldeles intill.',
    lumoria: 'Yubuu vinkar från en kulle på planeten Lumoria, och små ljus svävar runt omkring.',
    wheel: 'Yubuus känslohjul: ett trähjul med tolv runda magnethuvuden som visar Yubuus ansikte med olika känslor.',
    wink: 'Yubuu vinkar från en liten gräskulle.',
  },
};

const NO: UeberContent = {
  eyebrow: 'Om oss',
  headline: 'En bedre fremtid begynner med at vi forstår barn.',
  a1: 'EMORIA vokser fram i Berlin ut av mer enn ti års erfaring fra ulike sosiale og pedagogiske arbeidsfelt. Grunnleggeren har arbeidet i integreringsbarnehager, skoler og spesialskoler, intensive bofellesskap, rådgivningstjenester og innen barne- og familiehjelp.',
  a2: 'Én ting ble stadig tydeligere: **Følelser følger oss gjennom hele livet.** De påvirker valgene våre, relasjonene våre og hvordan vi håndterer konflikter. Likevel har mange mennesker vanskelig for å kjenne igjen egne følelser, uttrykke dem eller forstå andres følelser. Det vi ikke selv har lært, kan vi ofte bare med vanskelighet gi videre til neste generasjon.',
  bLabel: 'Hvorfor følelser er viktige',
  b1: 'Barn vokser i dag opp i en verden som forandrer seg raskt. Erfaringene fra koronapandemien, økende bruk av digitale medier og usikkerhet i samfunnet stiller familier og pedagogiske virksomheter overfor nye utfordringer. Også familiemiljøet, relasjonen til nære omsorgspersoner og den daglige omgangen med følelser preger barns følelsesmessige utvikling. Vitenskapelige undersøkelser understreker hvor viktige sosiale og emosjonelle ferdigheter er for trivsel, læring og det å leve sammen.',
  b2: 'Samtidig blir det født færre barn i Tyskland enn for noen år siden. For oss gjør det spørsmålet enda viktigere: Hvilken utdanning og hvilke verdier vil vi gi den kommende generasjonen med seg? **Det skal ikke bare handle om kunnskap og prestasjon, men også om empati, selvtillit og evnen til å forstå seg selv og andre.**',
  b3: 'Hvert barn bør ha mulighet til å bli kjent med følelsene sine og snakke åpent om dem, uansett hvor det vokser opp, hvilke erfaringer det har med seg og hvilken virksomhet det går i.',
  qLead: 'Hvis barn ikke lærer det i barnehagen, på skolen eller hjemme, ',
  qEm: 'hvor da?',
  cLabel: 'Slik ble EMORIA til',
  c: 'Ut av denne overbevisningen ble EMORIA til: et fantasifullt univers fullt av planeter, figurer og eventyr, der barn kan utforske følelsene sine gjennom lek.',
  dLabel: 'Vårt første spill',
  d: 'Med vårt første spill, **«Yubuus følelseshjul»**, vil vi gjøre det mulig for barn å oppdage følelser, bli kjent med ulike perspektiver og sette ord på egne behov. Her finnes verken rett eller galt. Barna er ekspertene på sin egen følelsesverden.',
  dCta: 'Oppdag Yubuus følelseshjul',
  dBadge: 'Kommer snart',
  outlook: 'På sikt skal EMORIA bli en verden av pedagogiske spill, fortellinger og læremidler som følger barn, familier og pedagoger. En verden der nysgjerrighet, fantasi og gjensidig forståelse møtes.',
  closing1: 'For hver følelse fortjener oppmerksomhet.',
  closing2: 'Og hvert barn fortjener å bli hørt.',
  sciTitle: 'Vitenskapelig bakgrunn',
  sciIntro: 'Disse to store oversiktsstudiene om sosial og emosjonell læring i skolen gir den vitenskapelige bakgrunnen.',
  sciStudy: 'Til studien',
  sciFree: 'Fritt tilgjengelig versjon',
  sciNote: 'Det finnes ennå ingen egen effektstudie av Yubuus følelseshjul.',
  sciMore: 'Les den vitenskapelige bakgrunnen i detalj',
  moreEmoria: 'Mer om EMORIA',
  alts: {
    telescope: 'Yubuu sitter blant gamle stjernekart og ser gjennom en kikkert.',
    butterfly: 'Yubuu smiler, og en sommerfugl sitter like ved.',
    lumoria: 'Yubuu vinker fra en bakke på planeten Lumoria, og små lys svever rundt.',
    wheel: 'Yubuus følelseshjul: et trehjul med tolv runde magnethoder som viser Yubuus ansikt med ulike følelser.',
    wink: 'Yubuu vinker fra en liten gresskledd bakke.',
  },
};

const FI: UeberContent = {
  eyebrow: 'Tietoa meistä',
  headline: 'Parempi tulevaisuus alkaa siitä, että ymmärrämme lapsia.',
  a1: 'EMORIA syntyy Berliinissä yli kymmenen vuoden kokemuksesta erilaisilta sosiaalisilta ja pedagogisilta aloilta. Perustaja on työskennellyt inklusiivisissa päiväkodeissa, kouluissa ja erityiskouluissa, tehostetuissa asumisyksiköissä, neuvontapalveluissa sekä lasten, nuorten ja perheiden tukityössä.',
  a2: 'Yksi asia kävi yhä selvemmäksi: **tunteet kulkevat mukanamme koko elämän.** Ne vaikuttavat päätöksiimme, ihmissuhteisiimme ja tapaamme käsitellä ristiriitoja. Silti monen on vaikea tunnistaa omia tunteitaan, ilmaista niitä tai ymmärtää toisten tunteita. Sitä, mitä emme ole itse oppineet, on usein vaikea välittää seuraavalle sukupolvelle.',
  bLabel: 'Miksi tunteilla on väliä',
  b1: 'Lapset kasvavat nykyään nopeasti muuttuvassa maailmassa. Koronapandemian kokemukset, digitaalisen median lisääntyvä käyttö ja yhteiskunnan epävarmuus asettavat perheet ja kasvatusyhteisöt uusien haasteiden eteen. Myös perheen ympäristö, suhde läheisiin aikuisiin ja tunteiden käsittely arjessa muovaavat lasten tunne-elämän kehitystä. Tutkimukset korostavat, miten tärkeitä sosiaaliset ja tunnetaidot ovat hyvinvoinnille, oppimiselle ja yhdessä elämiselle.',
  b2: 'Samaan aikaan Saksassa syntyy vähemmän lapsia kuin joitakin vuosia sitten. Siksi kysymys on meille entistä tärkeämpi: minkälaisen koulutuksen ja minkälaiset arvot haluamme antaa tulevalle sukupolvelle? **Keskiössä eivät saisi olla vain tieto ja suoritukset, vaan myös empatia, itseluottamus ja kyky ymmärtää itseä ja toisia.**',
  b3: 'Jokaisella lapsella pitäisi olla mahdollisuus tutustua tunteisiinsa ja puhua niistä avoimesti riippumatta siitä, missä hän kasvaa, minkälaisia kokemuksia hänellä on tai minkä yksikön piirissä hän on.',
  qLead: 'Jos lapset eivät opi sitä päiväkodissa, koulussa tai kotona, ',
  qEm: 'missä sitten?',
  cLabel: 'EMORIAn syntytarina',
  c: 'Tästä vakaumuksesta EMORIA syntyi: mielikuvituksellinen maailmankaikkeus täynnä planeettoja, hahmoja ja seikkailuja, jossa lapset voivat tutkia tunteitaan leikin kautta.',
  dLabel: 'Ensimmäinen pelimme',
  d: 'Ensimmäisellä pelillämme, **”Yubuun tunnepyörällä”**, haluamme antaa lapsille mahdollisuuden löytää tunteita, tutustua erilaisiin näkökulmiin ja pukea omat tarpeensa sanoiksi. Täällä ei ole oikeaa eikä väärää. Lapset ovat oman tunnemaailmansa asiantuntijoita.',
  dCta: 'Tutustu Yubuun tunnepyörään',
  dBadge: 'Tulossa pian',
  outlook: 'Pitkällä aikavälillä EMORIAsta on tarkoitus kasvaa kasvatuksellisten pelien, tarinoiden ja oppimateriaalien maailma, joka kulkee mukana lasten, perheiden ja kasvatusalan ammattilaisten arjessa. Maailma, jossa uteliaisuus, mielikuvitus ja molemminpuolinen ymmärrys kohtaavat.',
  closing1: 'Sillä jokainen tunne ansaitsee huomiota.',
  closing2: 'Ja jokainen lapsi ansaitsee tulla kuulluksi.',
  sciTitle: 'Tieteellinen tausta',
  sciIntro: 'Nämä kaksi laajaa katsausta sosiaalisesta ja emotionaalisesta oppimisesta koulussa antavat tieteellisen taustan.',
  sciStudy: 'Tutkimukseen',
  sciFree: 'Vapaasti saatavilla oleva versio',
  sciNote: 'Yubuun tunnepyörästä ei vielä ole omaa vaikuttavuustutkimusta.',
  sciMore: 'Lue tieteellinen tausta tarkemmin',
  moreEmoria: 'Lisää EMORIAsta',
  alts: {
    telescope: 'Yubuu istuu vanhojen tähtikarttojen keskellä ja katsoo kaukoputkella.',
    butterfly: 'Yubuu hymyilee, ja perhonen istuu aivan vieressä.',
    lumoria: 'Yubuu vilkuttaa Lumoria-planeetan kukkulalla, ja pieniä valoja leijuu ympärillä.',
    wheel: 'Yubuun tunnepyörä: puinen pyörä, jossa on kaksitoista pyöreää magneettipäätä, jotka näyttävät Yubuun kasvot eri tunteissa.',
    wink: 'Yubuu vilkuttaa pienellä ruohoisella kukkulalla.',
  },
};

const ALL: Record<string, UeberContent> = { de: DE, en: EN, tr: TR, fr: FR, es: ES, da: DA, sv: SV, no: NO, fi: FI };

export function getUeber(lang: string): UeberContent {
  return ALL[lang] ?? DE;
}
