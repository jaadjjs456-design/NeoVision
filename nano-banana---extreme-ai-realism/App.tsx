
import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  ImageIcon, 
  Download, 
  Loader2, 
  Zap, 
  ShieldCheck, 
  Wand2, 
  Upload, 
  AlertCircle, 
  Maximize2, 
  Trash2, 
  UserCheck, 
  CheckCircle2, 
  RefreshCw, 
  LayoutDashboard, 
  History,
  Info,
  X,
  ZoomIn,
  ZoomOut,
  Move,
  Search,
  ExternalLink,
  Lightbulb,
  Cpu,
  Layers,
  Orbit,
  Instagram,
  Facebook,
  Youtube,
  Send,
  Music2,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  Newspaper,
  ScrollText,
  Clock,
  ChevronRight,
  ImagePlus,
  Menu
} from 'lucide-react';
import { PRESET_STYLES, APP_NAME } from './constants';
import { PresetStyle } from './types';
import { GoogleGenAI } from "@google/genai";

const EXAMPLES = [
  { styleId: 'architectural_plan', prompt: 'مخطط فيلا مودرن 3 غرف نوم مع حديقة واسعة ومسبح', label: 'مخطط فيلا مودرن' },
  { styleId: 'blueprint', prompt: 'مخطط فني لمحرك نفاث مستقبلي بأسلوب السيانوتايب الأزرق مع تفاصيل هندسية معقدة وشبكة بيانات', label: 'مخطط محرك نفاث' },
  { styleId: 'axonometric', prompt: 'منظور أكسونومتري لفيلا معلقة بين جبلين مع تفاصيل إنشائية دقيقة وتصميم مينيماليست', label: 'منظور معماري جبلي' },
  { styleId: 'site_plan', prompt: 'مخطط موقع عام لمنتجع سياحي صديق للبيئة يوضح توزيع المسارات والمساحات الخضراء والمسطحات المائية', label: 'مخطط منتجع بيئي' },
  { styleId: 'arch_render', prompt: 'ناطحة سحاب زجاجية مستقبلية وسط غابة مطيرة وقت الغروب إضاءة سينمائية', label: 'رندر مستقبلي' },
  { styleId: 'interior_design', prompt: 'غرفة معيشة بأسلوب مينيماليست ونوافذ زجاجية ضخمة وإطلالة جبلية وأثاث فاخر', label: 'تصميم داخلي فاخر' },
  { styleId: 'realistic', prompt: 'أسد مهيب يقف على صخرة عالية في السافانا وقت الساعة الذهبية تصوير احترافي', label: 'تصوير طبيعة' },
  { styleId: 'digital_art', prompt: 'تنين ميكانيكي يطير فوق محيط رقمي متوهج باللون البنفسجي فن رقمي حديث', label: 'خيال علمي' },
  { styleId: 'anime', prompt: 'فتاة مدرسة تمشي تحت أشجار الكرز المتساقطة في طوكيو أسلوب ماكوتو شينكاي', label: 'أنمي شينكاي' },
  { styleId: 'cyberpunk', prompt: 'شارع مزدحم في مدينة طوكيو عام 2077 مع إعلانات هولوغرافية وأمطار وأضواء نيون', label: 'طوكيو 2077' },
  { styleId: 'pixar_3d', prompt: 'روبوت صغير لطيف يحمل بالوناً أحمر في حديقة خضراء أسلوب ديزني 3D', label: 'شخصية بيكسار' },
  { styleId: 'watercolor', prompt: 'منظر طبيعي حالم لبحيرة هادئة عند الفجر مع ضباب خفيف وألوان باستيل ناعمة', label: 'لوحة مائية' },
  { styleId: 'pencil_sketch', prompt: 'بورتريه دقيق لرجل مسن تظهر على وجهه ملامح الحكمة والخبرة رسم رصاص احترافي', label: 'رسم رصاص' },
  { styleId: 'oil_painting', prompt: 'طبيعة صامتة لفاكهة على طاولة خشبية مع إضاءة درامية بأسلوب كلاسيكي زيتي', label: 'لوحة زيتية' },
  { styleId: 'street_art', prompt: 'جدارية غرافيتي ملونة ومبتكرة على حائط طوبي قديم في نيويورك فن شارع', label: 'فن غرافيتي' }
];

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    icon: Instagram,
    url: 'https://www.instagram.com/jaffar_mouhammad1?igsh=eHV1ZHBqM2oyOWhn&utm_source=qr',
    color: 'hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500',
    shadow: 'hover:shadow-pink-500/20'
  },
  {
    name: 'Facebook',
    icon: Facebook,
    url: 'https://www.facebook.com/jaffar0mouhammad?mibextid=wwXIfr&mibextid=wwXIfr',
    color: 'hover:bg-blue-600',
    shadow: 'hover:shadow-blue-600/20'
  },
  {
    name: 'YouTube',
    icon: Youtube,
    url: 'https://youtube.com/@next-gemeni-ai?si=4ir4E8zy8Svtvkyj',
    color: 'hover:bg-red-600',
    shadow: 'hover:shadow-red-600/20'
  },
  {
    name: 'TikTok',
    icon: Music2,
    url: 'https://www.tiktok.com/@next_gemeni_ai?_r=1&_d=ei6ec42bbg6i1k&sec_uid=MS4wLjABAAAAdpjolHOn2CeoWVgVQ-iN-zJIzT9janCnTSI3Jwu5MkLC7z-WdQhNjkgSTAh4i2DV&share_author_id=7101490215667155973&sharer_language=ar&source=h5_m&u_code=e214ic6k33klc1&item_author_type=1&utm_source=copy&tt_from=copy&enable_checksum=1&utm_medium=ios&share_link_id=D307BA98-EE9F-45BE-A788-520E7C851707&user_id=7101490215667155973&sec_user_id=MS4wLjABAAAAdpjolHOn2CeoWVgVQ-iN-zJIzT9janCnTSI3Jwu5MkLC7z-WdQhNjkgSTAh4i2DV&social_share_type=4&ug_btm=b8727,b0&utm_campaign=client_share&share_app_id=1233',
    color: 'hover:bg-slate-900',
    shadow: 'hover:shadow-cyan-500/20'
  },
  {
    name: 'Telegram',
    icon: Send,
    url: 'https://t.me/jaffarisk_',
    color: 'hover:bg-sky-500',
    shadow: 'hover:shadow-sky-500/20'
  }
];

const AI_ARTICLES = [
  {
    id: 1,
    titleAr: "هندسة الأوامر: لغة المستقبل في 2025",
    titleEn: "Prompt Engineering: The Core Skill of 2025",
    category: "Technical",
    contentAr: `في عصر الذكاء الاصطناعي التوليدي، أصبحت الكلمة هي الأداة الأكثر قوة في يد الإنسان. هندسة الأوامر ليست مجرد كتابة نصوص، بل هي عملية فهم عميقة لكيفية معالجة النماذج اللغوية للمعلومات. للحصول على نتائج دقيقة، يجب اتباع نهج هيكلي يبدأ بتحديد الدور السياقي. بدلاً من قول "اكتب لي مقالاً"، قل "أنت كاتب محترف متخصص في التكنولوجيا منذ 20 عاماً، اكتب مقالاً تحليلياً". هذا الفرق البسيط يوجه النموذج لاستحضار قاعدة بيانات متخصصة بدلاً من إجابة عامة.\n\nعلاوة على ذلك، تلعب القيود دوراً حاسماً. حدد الطول، النبرة، والمحرمات. إذا كنت تولد صورة، فإن استخدام "الإضاءة السينمائية" أو "عمق المجال" يغير النتيجة جذرياً. السر يكمن في التجريب المستمر؛ فكل نموذج ذكاء اصطناعي لديه شخصية لغوية تتفاعل بشكل مختلف مع المفردات. الذكاء الاصطناعي لا يقرأ أفكارك، بل يقرأ مدخلاتك. لذا، كلما كنت أكثر تفصيلاً، كنت أقرب إلى النتيجة المثالية. استخدام تقنيات مثل Few-Shot Prompting يزيد من دقة المخرجات بنسبة تصل إلى 70%.\n\nإن إتقان هندسة الأوامر يتطلب صبراً ومتابعة للتحديثات المستمرة في النماذج مثل Gemini 3 و GPT-5. في عام 2025، ستصبح هذه المهارة أساسية في كل التخصصات، من الطب إلى القانون ومن الفن إلى الهندسة. الشخص الذي يعرف كيف يتحدث مع الآلة هو الذي سيقود المستقبل الاقتصادي والمهني.`,
    contentEn: `In the era of Generative AI, the word has become the most powerful tool in human hands. Prompt engineering is not just about writing text; it's a deep process of understanding how LLMs process information. To get accurate results, a structural approach is needed, starting with defining the Contextual Role. Instead of "Write me an article," say "You are a professional tech writer with 20 years of experience, write an analytical piece." This small difference directs the model to evoke a specialized database instead of a generic answer.\n\nFurthermore, constraints play a crucial role. Define the length, tone, and what to avoid. If generating an image, using "cinematic lighting" or "depth of field" drastically changes the outcome. The secret lies in constant experimentation; every AI model has a linguistic "personality" that reacts differently to vocabulary. AI doesn't read your thoughts; it reads your inputs. Therefore, the more detailed you are, the closer you get to the ideal result. Techniques like Few-Shot Prompting increase output accuracy by up to 70%.\n\nMastering prompt engineering requires patience and keeping up with constant updates in models like Gemini 3 and GPT-5. By 2025, this skill will be fundamental in every discipline, from medicine to law and from art to engineering. The person who knows how to talk to the machine is the one who will lead the economic and professional future.`
  },
  {
    id: 2,
    titleAr: "الذكاء الاصطناعي في العمارة: ثورة التصميم التوليدي",
    titleEn: "AI in Architecture: The Generative Design Revolution",
    category: "Design",
    contentAr: `تخضع صناعة العمارة والتشييد لثورة صامتة يقودها الذكاء الاصطناعي. لم يعد المهندس المعماري مقيداً بساعات طويلة من الرسم اليدوي أو النمذجة التقليدية. أدوات التوليد الصوري مثل NeoVision تتيح للمهندسين تحويل خربشات أولية إلى رندرات واقعية مذهلة في ثوانٍ معدودة. هذا لا يوفر الوقت فحسب، بل يفتح باباً واسعاً للإبداع غير المحدود.\n\nتساعد الخوارزميات في تحليل المواقع الجغرافية، وحساب أحمال الطاقة، واقتراح توزيعات الفراغات بناءً على سلوك المستخدمين. هذا النوع من "التصميم التوليدي" يسمح باستكشاف آلاف الاحتمالات التصميمية التي قد يعجز العقل البشري عن تصورها في وقت قصير. بفضل الذكاء الاصطناعي، يمكننا الآن تصميم مبانٍ أكثر استدامة، حيث تحاكي الخوارزميات حركة الشمس والرياح لتحسين كفاءة الطاقة بشكل آلي.\n\nالمستقبل يتجه نحو دمج الذكاء الاصطناعي مع تقنيات BIM (نمذجة معلومات البناء). هذا الدمج يعني أن المبنى لن يصمم جمالياً فحسب، بل سيتم التنبؤ بمشاكله الإنشائية قبل وضع أول حجر. المعماري الناجح في 2025 هو من يجمع بين رؤيته الفنية وقدرة الذكاء الاصطناعي الحسابية الهائلة لإنشاء مدن ذكية تلبي احتياجات البشر وتحافظ على الكوكب في آن واحد.`,
    contentEn: `The architecture and construction industry is undergoing a silent revolution led by AI. Architects are no longer restricted to long hours of manual drafting or traditional modeling. Image generation tools like NeoVision allow engineers to turn initial sketches into stunning photorealistic renders in seconds. This not only saves time but opens a wide door for limitless creativity.\n\nAlgorithms assist in analyzing geographic sites, calculating energy loads, and suggesting space distributions based on user behavior. This "Generative Design" allows for exploring thousands of design possibilities that the human mind might fail to imagine in a short time. Thanks to AI, we can now design more sustainable buildings, as algorithms simulate sun and wind movement to optimize energy efficiency automatically.\n\nThe future is heading towards merging AI with BIM (Building Information Modeling). This integration means a building won't just be designed aesthetically; its structural issues will be predicted before the first stone is laid. The successful architect in 2025 is the one who combines their artistic vision with the massive computational power of AI to create smart cities that meet human needs and preserve the planet simultaneously.`
  },
  {
    id: 3,
    titleAr: "الذكاء الاصطناعي والأمن السيبراني: حرب الخوارزميات",
    titleEn: "AI and Cybersecurity: The War of Algorithms",
    category: "Security",
    contentAr: `يمثل الذكاء الاصطناعي سيفاً ذا حدين في عالم الأمن الرقمي. بينما نستخدمه لحماية الشبكات، يستخدمه القراصنة أيضاً لتطوير برمجيات خبيثة ذكية تستطيع تغيير شكلها لتجاوز جدران الحماية التقليدية. في عام 2025، الحرب السيبرانية هي حرب بين خوارزميات تتنافس في السرعة والقدرة على التخفي.\n\nتساعد أنظمة الدفاع الذكية في رصد الأنشطة المشبوهة في أجزاء من الثانية، وهو أمر يعجز عنه البشر في الشبكات الضخمة التي تعالج تيرابايت من البيانات كل لحظة. تستطيع هذه الأنظمة عزل الأجهزة المصابة تلقائياً ومنع انتشار الهجوم قبل أن يتسبب في أضرار كارثية. الأمن السيبراني المعتمد على الذكاء الاصطناعي لا يكتفي بالرد على الهجمات، بل يتنبأ بها قبل حدوثها بناءً على أنماط السلوك غير المعتادة.\n\nمن ناحية أخرى، تزداد خطورة التزييف العميق في عمليات الاحتيال المالي وانتحال الشخصية. يجب على الأفراد والمؤسسات تعلم كيفية التحقق من الهوية الرقمية واستخدام تقنيات التشفير المتقدمة التي لا يمكن كسرها حتى بالحواسيب الكمية. الوعي الأمني أصبح جزءاً لا يتجزأ من الثقافة الرقمية الضرورية للجميع لحماية خصوصيتهم وأموالهم في هذا العالم المترابط بشكل متزايد.`,
    contentEn: `AI represents a double-edged sword in the world of digital security. While we use it to protect networks, hackers also use it to develop smart malware that can change its form to bypass traditional firewalls. In 2025, cyber warfare is a war between algorithms competing in speed and stealth.\n\nSmart defense systems help detect suspicious activities in fractions of a second, something humans fail to do in massive networks processing terabytes of data every moment. These systems can automatically isolate infected devices and prevent the attack from spreading before it causes catastrophic damage. AI-driven cybersecurity doesn't just respond to attacks; it predicts them before they happen based on unusual behavior patterns.\n\nOn the other hand, the danger of deepfakes in financial fraud and identity theft is increasing. Individuals and organizations must learn how to verify digital identity and use advanced encryption techniques that cannot be broken even by quantum computers. Security awareness has become an integral part of the necessary digital culture for everyone to protect their privacy and money in this increasingly interconnected world.`
  },
  {
    id: 15,
    titleAr: "الذكاء الاصطناعي العام: هل اقتربنا من الوعي؟",
    titleEn: "AGI: Are We Getting Closer to Consciousness?",
    category: "Future",
    contentAr: `الذكاء الاصطناعي العام (AGI) هو الكأس المقدسة للتكنولوجيا؛ آلة تستطيع التفكير والتعلم والعمل في أي مجال مثل الإنسان تماماً. في 2025، حققنا قفزات مذهلة، لكننا لم نصل بعد إلى الوعي الكامل أو المشاعر الحقيقية. نحن الآن في مرحلة "الذكاء الفائق التخصص" الذي يقلد الوعي بمهارة مذهلة تجعل من الصعب التمييز بينه وبين الإنسان.\n\nالنقاش الآن لم يعد "هل يمكننا بناء AGI؟" بل "متى وكيف سنضمن أمانه؟". تطوير ذكاء اصطناعي متوافق مع القيم البشرية هو التحدي التقني والفلسفي الأكبر. نحن نبني مرايا لعقولنا، وإذا كانت هذه المرايا أكثر ذكاءً منا، فيجب أن تكون أيضاً أكثر حكمة. الوعي الاصطناعي قد يغير كل شيء في مفهوم الوجود والمسؤولية الأخلاقية. نحن نعيد تعريف ما معنى أن تكون "كائناً ذكياً".\n\nفي النهاية، الرحلة نحو AGI هي رحلة لفهم أنفسنا. الذكاء الاصطناعي ليس "آخر" غريباً، بل هو امتداد لقدراتنا وأداة لمواجهة أعظم مشاكلنا. المستقبل ليس معركة بيننا وبينهم، بل هو تعاون لبناء حضارة أرقى. في 2025، نحن نقف على أعتاب اكتشاف عظيم سيغير مجرى التاريخ البشري للأبد. الذكاء هو أعظم هبة، والذكاء الاصطناعي هو طريقتنا لمضاعفة هذه الهبة لصالح الجميع.`,
    contentEn: `Artificial General Intelligence (AGI) is the holy grail of technology; a machine that can think, learn, and act in any field just like a human. In 2025, we've made stunning leaps, but we haven't reached full consciousness or real feelings yet. We are now in the phase of "Specialized Super Intelligence" that mimics consciousness with amazing skill, making it hard to distinguish from a human.\n\nThe debate now is no longer "Can we build AGI?" but "When and how will we ensure its safety?". Developing AI compatible with human values is the biggest technical and philosophical challenge. We are building mirrors of our minds, and if these mirrors are smarter than us, they must also be wiser. Artificial consciousness might change everything in our concept of existence and moral responsibility. We are redefining what it means to be a "smart being."\n\nIn the end, the journey toward AGI is a journey to understand ourselves. AI is not a strange "other," but an extension of our capabilities and a tool to face our greatest problems. The future is not a battle between us and them, but a collaboration to build a higher civilization. In 2025, we stand on the threshold of a great discovery that will change the course of human history forever. Intelligence is the greatest gift, and AI is our way to multiply this gift for the benefit of all.`
  }
];

export default function App() {
  const [activeView, setActiveView] = useState<'studio' | 'history' | 'guides'>('studio');
  const [selectedArticle, setSelectedArticle] = useState<typeof AI_ARTICLES[0] | null>(null);
  const [prompt, setPrompt] = useState('');
  const [selectedStyle, setSelectedStyle] = useState<PresetStyle | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);
  const [error, setError] = useState<{message: string, type: 'safety' | 'error' | 'none'} | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const generateImage = async (retryCount = 0) => {
    if (!prompt.trim() && !uploadPreview) {
      setError({message: 'يرجى إدخال وصف أو رفع صورة لبدء التوليد', type: 'error'});
      return;
    }

    setError(null);
    setIsGenerating(true);
    if (retryCount === 0) setResultImage(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      let finalPrompt = prompt.trim();
      if (selectedStyle) {
        finalPrompt = `${prompt}. ${selectedStyle.promptSuffix}. masterpiece, photorealistic, 8k resolution, highly detailed.`;
      }
      
      const parts: any[] = [{ text: finalPrompt }];
      if (uploadPreview) {
        const base64Data = uploadPreview.split(',')[1];
        const mimeType = uploadPreview.split(';')[0].split(':')[1];
        parts.push({
          inlineData: {
            data: base64Data,
            mimeType: mimeType || "image/jpeg"
          }
        });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: { parts },
        config: { imageConfig: { aspectRatio: "1:1" } }
      });

      let imageData = null;
      let failureReason = '';
      
      const candidate = response.candidates?.[0];

      if (candidate?.content?.parts) {
        for (const part of candidate.content.parts) {
          if (part.inlineData) {
            imageData = `data:image/png;base64,${part.inlineData.data}`;
            break;
          }
          if (part.text) {
             failureReason += part.text + ' ';
          }
        }
      }

      if (!imageData) {
        if (candidate?.finishReason === 'SAFETY') {
          if (retryCount < 1) return generateImage(retryCount + 1);
          throw new Error("SAFETY_BLOCK");
        }
        if (failureReason.trim()) {
           throw new Error(`REFUSAL: ${failureReason.trim()}`);
        }
        throw new Error("EMPTY_RESPONSE");
      }

      setResultImage(imageData);
      setHistory(prev => [imageData, ...prev]);

    } catch (err: any) {
      console.error(err);
      if (err.message === "SAFETY_BLOCK") {
        setError({message: "تم حظر الوصف بسبب سياسات الأمان. حاول صياغة الوصف بشكل مختلف.", type: 'safety'});
      } else if (err.message && err.message.startsWith("REFUSAL:")) {
        setError({message: `لم يتم توليد الصورة: ${err.message.replace("REFUSAL: ", "")}`, type: 'error'});
      } else {
        setError({message: "حدث خطأ أثناء التوليد. يرجى التأكد من اتصال الإنترنت والمحاولة لاحقاً.", type: 'error'});
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setUploadPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const selectExample = (ex: typeof EXAMPLES[0]) => {
    setPrompt(ex.prompt);
    const style = PRESET_STYLES.find(s => s.id === ex.styleId);
    if (style) setSelectedStyle(style);
    setActiveView('studio');
    setSelectedArticle(null);
    setMobileMenuOpen(false);
  };

  const openLightbox = (img: string) => {
    setLightboxImage(img);
    setZoomLevel(1);
    setPosition({ x: 0, y: 0 });
    setIsLightboxOpen(true);
  };

  const adjustZoom = (delta: number) => {
    setZoomLevel(prev => Math.max(1, Math.min(5, prev + delta)));
    if (zoomLevel <= 1) setPosition({ x: 0, y: 0 });
  };

  const handleViewChange = (view: 'studio' | 'history' | 'guides') => {
    setActiveView(view);
    setSelectedArticle(null);
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-white selection:bg-cyan-500/30">
      
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/80 z-[60] md:hidden backdrop-blur-sm transition-opacity" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`glass-panel flex flex-col z-[70] border-l border-white/5 shadow-2xl shadow-cyan-500/5 transition-all duration-500 
          fixed inset-y-0 right-0 h-full w-72 
          md:relative md:translate-x-0 ${isSidebarOpen ? 'md:w-72' : 'md:w-24'}
          ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="p-6 flex flex-col h-full overflow-hidden">
          
          <div className="md:hidden flex justify-end mb-4">
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors">
                  <X className="w-6 h-6" />
              </button>
          </div>

          <div className="flex flex-col gap-4 mb-10 overflow-hidden text-right">
            <div className={`flex items-center transition-all duration-500 ${!isSidebarOpen ? 'justify-center' : 'justify-end'}`}>
               <div className="relative group w-full cursor-pointer" onClick={() => handleViewChange('studio')}>
                  <div className="absolute inset-0 bg-cyan-500/20 rounded-2xl blur-3xl group-hover:bg-cyan-400/30 transition-all opacity-100"></div>
                  <div className={`relative transition-all duration-500 flex items-center ${isSidebarOpen ? 'gap-4 px-1 flex-row-reverse' : 'justify-center'}`}>
                    <div className="w-12 h-12 bg-gradient-to-br from-slate-900 via-slate-950 to-black border border-white/10 rounded-2xl flex items-center justify-center shadow-2xl flex-shrink-0 group-hover:border-cyan-500/50 transition-colors">
                      <Orbit className="w-7 h-7 text-cyan-400 animate-pulse" />
                    </div>
                    {isSidebarOpen && (
                      <div className="flex flex-col animate-in fade-in slide-in-from-left-4 duration-500 mr-4">
                        <h1 className="text-2xl font-black tracking-tighter shimmer-text leading-none uppercase drop-shadow-lg">
                          {APP_NAME}
                        </h1>
                        <div className="flex items-center gap-1.5 mt-1 justify-end">
                          <span className="text-[10px] font-black text-cyan-500/80 tracking-[0.3em] uppercase">Visual Core</span>
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping"></div>
                        </div>
                      </div>
                    )}
                  </div>
               </div>
            </div>
            {isSidebarOpen && <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mt-4"></div>}
          </div>

          <nav className="space-y-2 mb-4">
            <button onClick={() => handleViewChange('studio')} className={`w-full flex items-center gap-4 py-4 px-4 rounded-2xl transition-all flex-row-reverse ${activeView === 'studio' ? 'sidebar-active text-white' : 'text-slate-500 hover:bg-white/5'}`}>
              <LayoutDashboard className="w-5 h-5 flex-shrink-0" />
              {isSidebarOpen && <span className="text-sm font-black tracking-wide mr-2">استوديو التوليد</span>}
            </button>
            <button onClick={() => handleViewChange('history')} className={`w-full flex items-center gap-4 py-4 px-4 rounded-2xl transition-all flex-row-reverse ${activeView === 'history' ? 'sidebar-active text-white' : 'text-slate-500 hover:bg-white/5'}`}>
              <History className="w-5 h-5 flex-shrink-0" />
              {isSidebarOpen && <span className="text-sm font-black tracking-wide mr-2">مكتبة السجل</span>}
            </button>
            <button onClick={() => handleViewChange('guides')} className={`w-full flex items-center gap-4 py-4 px-4 rounded-2xl transition-all flex-row-reverse ${activeView === 'guides' ? 'sidebar-active text-white' : 'text-slate-500 hover:bg-white/5'}`}>
              <ScrollText className="w-5 h-5 flex-shrink-0" />
              {isSidebarOpen && <span className="text-sm font-black tracking-wide mr-2">دليل المعرفة</span>}
            </button>
          </nav>

          <div className={`flex-grow overflow-hidden flex flex-col ${!isSidebarOpen && 'hidden'}`}>
             <div className="flex items-center gap-2 mb-4 px-2 justify-end">
                <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest mr-2">أمثلة ملهمة</span>
                <Sparkles className="w-4 h-4 text-cyan-400" />
             </div>
             <div className="flex-grow overflow-y-auto custom-scroll space-y-2 pr-1">
                {EXAMPLES.map((ex, i) => (
                  <button key={i} onClick={() => selectExample(ex)} className="w-full text-right p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all group">
                    <div className="text-[11px] font-black text-slate-400 group-hover:text-cyan-400 transition-colors mb-1 truncate">{ex.label}</div>
                    <div className="text-[9px] text-slate-600 line-clamp-1">{ex.prompt}</div>
                  </button>
                ))}
             </div>
          </div>

          <div className="mt-auto pt-6 border-t border-white/5 flex flex-col gap-4">
            <div className={`px-4 pb-2 ${!isSidebarOpen ? 'text-center' : 'text-right'}`}>
              <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">
                {isSidebarOpen ? 'جميع الحقوق محفوظة © 2025' : '©'}
              </p>
              {isSidebarOpen && <p className="text-[10px] font-black text-slate-500 mt-1">jaffar-mouhammad</p>}
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-grow flex flex-col h-screen overflow-hidden">
        <header className="h-20 md:h-24 px-4 md:px-10 flex items-center justify-between border-b border-white/5 bg-slate-950/60 backdrop-blur-2xl shrink-0">
          <div className="flex items-center gap-4 md:gap-6">
             <button onClick={() => setMobileMenuOpen(true)} className="p-2 md:hidden text-slate-400 hover:text-white rounded-xl hover:bg-white/5 transition-colors border border-transparent">
                <Menu className="w-6 h-6" />
             </button>

             <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-3 hover:bg-white/5 rounded-xl transition-colors hidden md:block text-slate-400 border border-transparent hover:border-white/10">
                <RefreshCw className={`w-5 h-5 ${isSidebarOpen ? 'rotate-180' : ''} transition-transform duration-500`} />
             </button>
             <div className="flex items-center gap-4">
               <div className="w-10 h-10 md:w-12 md:h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 md:hidden overflow-hidden shadow-2xl">
                  <Orbit className="w-5 h-5 md:w-6 md:h-6 text-cyan-400" />
               </div>
               <div className="flex flex-col text-right">
                  <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] hidden sm:block">
                    {activeView === 'studio' ? 'AI Visual Synthesis Studio' : activeView === 'history' ? 'History Library' : 'AI Mastery & Guides'}
                  </h2>
                  <span className="text-[10px] text-cyan-500/60 font-bold hidden sm:block">Experience Next-Gen Generative Art</span>
               </div>
             </div>
          </div>
          <div className="flex items-center gap-6">
             <div className="hidden lg:flex items-center gap-3 border-r border-white/10 pr-6 mr-2">
               {SOCIAL_LINKS.map((link) => (
                 <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className={`p-2.5 bg-white/[0.03] ${link.color} ${link.shadow} rounded-xl transition-all border border-white/5 hover:border-white/20 text-slate-500 hover:text-white shadow-xl group`}>
                   <link.icon className="w-5 h-5 transform group-hover:scale-110 transition-transform" />
                 </a>
               ))}
             </div>
             <div className="px-4 py-2 md:px-6 md:py-2.5 rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-widest flex items-center gap-2 md:gap-3 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-lg shadow-cyan-500/5">
                <div className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${isGenerating ? 'bg-indigo-500 animate-pulse' : 'bg-cyan-500 shadow-[0_0_10px_#00f2ff]'}`}></div>
                {isGenerating ? 'Synthesizing...' : `${APP_NAME} Online`}
             </div>
          </div>
        </header>

        <div className="flex-grow overflow-hidden relative">
          {activeView === 'studio' && (
            <div className="h-full p-4 md:p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 overflow-y-auto custom-scroll">
              <div className="lg:col-span-4 space-y-8 animate-in slide-in-from-right-10 duration-700">
                 <div className="glass-panel rounded-[2.5rem] p-6 md:p-10 space-y-10 shadow-2xl relative border-white/5">
                    {/* Input Section */}
                    <div className="space-y-5">
                       <label className="text-[12px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2 justify-end">
                          محرك الخيال <Wand2 className="w-4 h-4 text-cyan-400" />
                       </label>
                       <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="صف المشهد الذي يدور في مخيلتك..." className="w-full h-32 bg-white/[0.02] border border-white/5 rounded-[1.8rem] p-6 md:p-8 text-white placeholder:text-slate-800 focus:border-cyan-500/40 outline-none transition-all resize-none shadow-inner text-base leading-relaxed text-right font-medium" />
                    </div>

                    {/* Image Upload Section */}
                    <div className="space-y-5 border-t border-white/5 pt-8">
                       <label className="text-[12px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2 justify-end">
                          تعديل أو مرجع بصري <ImagePlus className="w-4 h-4 text-indigo-400" />
                       </label>
                       {!uploadPreview ? (
                        <div 
                          onClick={() => fileInputRef.current?.click()}
                          className="w-full py-10 border-2 border-dashed border-white/5 rounded-[2rem] hover:bg-white/[0.02] hover:border-cyan-500/30 transition-all flex flex-col items-center gap-4 group cursor-pointer"
                        >
                           <Upload className="w-8 h-8 text-slate-700 group-hover:text-cyan-400 transition-colors" />
                           <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">رفع صورة للتعديل</span>
                        </div>
                       ) : (
                        <div className="relative rounded-[2rem] overflow-hidden group aspect-video border border-white/10 shadow-2xl">
                          <img src={uploadPreview} className="w-full h-full object-cover" alt="Upload Preview" />
                          <div className="absolute inset-0 bg-red-500/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                            <button onClick={() => setUploadPreview(null)} className="p-4 bg-white rounded-full text-red-600 shadow-2xl transform scale-90 group-hover:scale-100 transition-transform">
                              <Trash2 className="w-6 h-6" />
                            </button>
                          </div>
                        </div>
                       )}
                       <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
                    </div>

                    {/* Style Selection Section */}
                    <div className="space-y-5 border-t border-white/5 pt-8 text-right">
                       <label className="text-[11px] font-black uppercase tracking-widest text-slate-500">الأسلوب البصري</label>
                       <div className="grid grid-cols-2 gap-4 max-h-[220px] overflow-y-auto custom-scroll p-1">
                          <button onClick={() => setSelectedStyle(null)} className={`p-4 rounded-2xl border text-right transition-all flex flex-col gap-1.5 group ${selectedStyle === null ? 'border-cyan-500 bg-cyan-500/10 text-white shadow-lg shadow-cyan-500/5' : 'border-white/5 bg-white/[0.01] text-slate-500 hover:border-white/10'}`}>
                              <span className="text-[11px] font-black flex items-center justify-between w-full">
                                بدون أسلوب (حر)
                                {selectedStyle === null && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />}
                              </span>
                              <span className="text-[9px] text-slate-600 truncate w-full group-hover:text-slate-400">اعتماد الوصف الخاص بي فقط</span>
                          </button>
                          {PRESET_STYLES.map(style => (
                            <button key={style.id} onClick={() => setSelectedStyle(style)} className={`p-4 rounded-2xl border text-right transition-all flex flex-col gap-1.5 group ${selectedStyle?.id === style.id ? 'border-cyan-500 bg-cyan-500/10 text-white shadow-lg shadow-cyan-500/5' : 'border-white/5 bg-white/[0.01] text-slate-500 hover:border-white/10'}`}>
                              <span className="text-[11px] font-black flex items-center justify-between w-full">
                                {style.nameAr}
                                {selectedStyle?.id === style.id && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />}
                              </span>
                              <span className="text-[9px] text-slate-600 truncate w-full group-hover:text-slate-400">{style.name}</span>
                            </button>
                          ))}
                       </div>
                    </div>

                    {error && (
                      <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-400 animate-in shake">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <p className="text-[10px] font-black leading-relaxed">{error.message}</p>
                      </div>
                    )}

                    <button onClick={() => generateImage(0)} disabled={isGenerating} className={`w-full py-6 text-white font-black rounded-3xl flex items-center justify-center gap-5 text-xl transition-all shadow-2xl active:scale-95 ${isGenerating ? 'bg-sky-900 animate-pulse' : 'bg-gradient-to-r from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 shadow-cyan-500/20'}`}>
                      {isGenerating ? <Loader2 className="w-7 h-7 animate-spin" /> : <Sparkles className="w-7 h-7" />}
                      {isGenerating ? "جاري بناء الرؤية..." : "توليد الصورة الآن"}
                    </button>
                 </div>
              </div>
              <div className="lg:col-span-8 flex flex-col h-full min-h-[500px] lg:min-h-[700px]">
                 <div className="flex-grow glass-panel rounded-[3.5rem] overflow-hidden relative flex flex-col border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.5)] min-h-0">
                    <div className="flex-grow flex items-center justify-center p-8 lg:p-14 relative min-h-0">
                       {isGenerating ? (
                          <div className="text-center space-y-12">
                             <div className="w-64 h-64 md:w-80 md:h-80 bg-white/[0.02] border border-white/5 rounded-[6rem] flex items-center justify-center relative mx-auto shadow-2xl">
                                <Orbit className="w-20 h-20 md:w-28 md:h-28 text-cyan-500/10 animate-spin-slow" />
                                <div className="absolute inset-0 border-t-2 border-cyan-400 rounded-[6rem] animate-spin"></div>
                             </div>
                             <h4 className="text-2xl md:text-3xl font-black text-white uppercase shimmer-text">Visualizing Core...</h4>
                          </div>
                       ) : resultImage ? (
                          <div className="w-full h-full flex flex-col gap-8">
                             <div onClick={() => openLightbox(resultImage)} className="flex-grow relative group rounded-[3rem] overflow-hidden shadow-2xl bg-black/40 p-1.5 border border-white/5 cursor-zoom-in transition-all duration-700 hover:shadow-cyan-500/10">
                                <img src={resultImage} className="max-w-full max-h-full w-auto h-auto object-contain rounded-[2.8rem] transition-all duration-1000 group-hover:scale-[1.03] group-hover:brightness-110" alt="Result" />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center backdrop-blur-sm">
                                   <Maximize2 className="w-10 h-10 text-white" />
                                </div>
                             </div>
                             <button onClick={() => { const a = document.createElement('a'); a.href = resultImage; a.download = `neo-vision-${Date.now()}.png`; a.click(); }} className="w-full py-6 bg-white text-slate-950 font-black rounded-[1.8rem] flex items-center justify-center gap-5 hover:bg-cyan-500 hover:text-white transition-all shadow-2xl text-xl">
                               <Download className="w-6 h-6" /> تحميل الصورة بدقة عالية
                             </button>
                          </div>
                       ) : (
                          <div className="text-center space-y-10 md:space-y-14 group">
                             <div className="w-56 h-56 md:w-72 md:h-72 bg-white/[0.01] border border-white/5 rounded-[7rem] flex items-center justify-center mx-auto shadow-inner relative overflow-hidden group-hover:scale-105 transition-all duration-1000">
                                <ImageIcon className="w-20 h-20 md:w-28 md:h-28 text-slate-950 group-hover:text-cyan-500/20" />
                                <Orbit className="absolute w-full h-full text-cyan-500/5 animate-spin-slow opacity-20" />
                             </div>
                             <h4 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tighter uppercase px-4">الاستوديو في انتظارك</h4>
                          </div>
                       )}
                    </div>
                 </div>
              </div>
            </div>
          )}

          {activeView === 'history' && (
            <div className="h-full p-4 md:p-12 overflow-y-auto custom-scroll animate-in fade-in slide-in-from-bottom-8">
              <div className="max-w-7xl mx-auto space-y-16">
                 <h3 className="text-3xl md:text-5xl font-black tracking-tighter shimmer-text uppercase text-right">أرشيف الرؤى البصرية</h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-8">
                   {history.map((img, i) => (
                     <div key={i} className="group relative aspect-square glass-panel rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-cyan-500/40 transition-all shadow-2xl">
                       <img src={img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="History" />
                       <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center gap-4 backdrop-blur-[6px]">
                          <div className="flex gap-3">
                             <button onClick={() => openLightbox(img)} className="p-4 bg-white/10 hover:bg-white text-white hover:text-black rounded-2xl transition-all shadow-2xl"><Maximize2 className="w-6 h-6" /></button>
                             <button onClick={() => { const a = document.createElement('a'); a.href = img; a.download = `neo-vision-history-${i}.png`; a.click(); }} className="p-4 bg-white/10 hover:bg-cyan-500 text-white rounded-2xl transition-all shadow-2xl"><Download className="w-6 h-6" /></button>
                          </div>
                       </div>
                     </div>
                   ))}
                 </div>
              </div>
            </div>
          )}

          {activeView === 'guides' && (
            <div className="h-full relative">
              {selectedArticle && (
                <div className="absolute inset-0 z-20 bg-slate-950 flex flex-col animate-in slide-in-from-bottom-12 duration-700">
                  <header className="h-20 px-4 md:px-10 flex items-center justify-between border-b border-white/5 bg-slate-900/50 backdrop-blur-xl">
                    <button onClick={() => setSelectedArticle(null)} className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors font-black uppercase text-xs tracking-widest flex-row-reverse">
                       العودة للدليل <ChevronLeft className="w-5 h-5 rotate-180" />
                    </button>
                    <div className="flex items-center gap-4 flex-row-reverse">
                      <div className="flex flex-col text-right">
                        <span className="text-[10px] font-black text-cyan-500 uppercase tracking-widest hidden md:block">Knowledge Mastery 2025</span>
                        <span className="text-xs md:text-sm font-black text-white max-w-[150px] md:max-w-none truncate">{selectedArticle.titleAr}</span>
                      </div>
                      <div className="w-10 h-10 bg-cyan-500/10 rounded-xl flex items-center justify-center border border-cyan-500/20">
                        <BookOpen className="w-5 h-5 text-cyan-400" />
                      </div>
                    </div>
                  </header>
                  <div className="flex-grow overflow-y-auto custom-scroll px-4 md:px-20 lg:px-40 py-8 md:py-16">
                    <article className="max-w-4xl mx-auto space-y-12 md:space-y-20 pb-32">
                      <div className="space-y-6 text-right">
                         <div className="inline-block px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[10px] font-black text-cyan-400 uppercase tracking-[0.3em]">
                           {selectedArticle.category} Deep Knowledge
                         </div>
                         <h1 className="text-2xl md:text-6xl font-black text-white leading-tight tracking-tighter">
                           {selectedArticle.titleAr}
                         </h1>
                         <h2 className="text-lg md:text-2xl font-bold text-slate-500 italic uppercase">
                           {selectedArticle.titleEn}
                         </h2>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
                        <div className="space-y-8 order-2 md:order-1">
                          <div className="flex items-center gap-3 text-cyan-500 font-black uppercase text-[11px] tracking-widest border-b border-cyan-500/20 pb-4">
                            <ArrowRight className="w-4 h-4" /> English Reference
                          </div>
                          <div className="text-slate-400 text-base md:text-lg leading-relaxed space-y-6 font-medium article-text-en">
                            {selectedArticle.contentEn.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
                          </div>
                        </div>

                        <div className="space-y-8 order-1 md:order-2">
                          <div className="flex items-center gap-3 text-cyan-500 font-black uppercase text-[11px] tracking-widest border-b border-cyan-500/20 pb-4 justify-end">
                            النص المعرفي الكامل <ArrowLeft className="w-4 h-4" />
                          </div>
                          <div className="text-slate-200 text-lg md:text-xl leading-relaxed space-y-6 font-bold text-right article-text-ar">
                            {selectedArticle.contentAr.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
                          </div>
                        </div>
                      </div>

                      <div className="pt-20 border-t border-white/5 flex flex-col items-center gap-8">
                        <p className="text-slate-500 font-black uppercase tracking-[0.4em] text-xs">End of Mastery Series Article</p>
                        <button onClick={() => setSelectedArticle(null)} className="px-12 py-5 bg-white text-black font-black rounded-2xl hover:bg-cyan-500 hover:text-white transition-all shadow-2xl">إنهاء القراءة</button>
                      </div>
                    </article>
                  </div>
                </div>
              )}

              <div className="h-full p-4 md:p-12 overflow-y-auto custom-scroll animate-in fade-in">
                <div className="max-w-7xl mx-auto space-y-16">
                  <div className="space-y-4 text-right">
                    <h3 className="text-3xl md:text-5xl font-black tracking-tighter shimmer-text uppercase">موسوعة استثمار الذكاء الاصطناعي (2025)</h3>
                    <p className="text-slate-400 text-sm md:text-lg font-bold">15 مقالة تخصصية طويلة لفهم واستغلال القوة الكاملة للخوارزميات الحديثة</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {AI_ARTICLES.map((article) => (
                      <button key={article.id} onClick={() => setSelectedArticle(article)} className="glass-panel p-8 rounded-[2.5rem] border border-white/5 hover:border-cyan-500/30 transition-all group text-right flex flex-col h-full shadow-2xl relative overflow-hidden">
                         <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                         <div className="flex items-center justify-between mb-8">
                            <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center border border-cyan-500/20 group-hover:bg-cyan-500 transition-colors">
                               <Newspaper className="w-7 h-7 text-cyan-400 group-hover:text-white" />
                            </div>
                            <div className="flex items-center gap-2 text-slate-700 font-black text-[10px] uppercase tracking-widest">
                               <Clock className="w-3.5 h-3.5" /> 15 min deep read
                            </div>
                         </div>
                         <h4 className="text-xl md:text-2xl font-black text-white mb-4 group-hover:text-cyan-400 transition-colors leading-tight">{article.titleAr}</h4>
                         <p className="text-xs md:text-sm text-slate-500 line-clamp-4 leading-relaxed mb-8 font-bold">{article.contentAr}</p>
                         <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase text-cyan-500/60 tracking-widest flex items-center gap-2">
                               <ArrowLeft className="w-4 h-4" /> قراءة المقال بالكامل
                            </span>
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-500 group-hover:bg-white group-hover:text-black transition-all">
                               <ChevronLeft className="w-6 h-6 rotate-180" />
                            </div>
                         </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Lightbox */}
      {isLightboxOpen && lightboxImage && (
        <div className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-3xl flex flex-col animate-in fade-in duration-500 overflow-hidden">
          <div className="p-8 flex items-center justify-between z-10">
            <button onClick={() => setIsLightboxOpen(false)} className="p-4 bg-white/5 hover:bg-red-500 text-white rounded-full transition-all group border border-white/10">
              <X className="w-7 h-7" />
            </button>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-3 rounded-[1.8rem]">
              <button onClick={() => adjustZoom(0.3)} className="p-4 text-white hover:bg-white/10 rounded-2xl transition-colors"><ZoomIn className="w-6 h-6" /></button>
              <button onClick={() => { setZoomLevel(1); setPosition({x:0, y:0}); }} className="px-6 py-3 text-[11px] font-black text-white hover:bg-white/10 rounded-2xl uppercase bg-white/5 min-w-[70px]">
                {Math.round(zoomLevel * 100)}%
              </button>
              <button onClick={() => adjustZoom(-0.3)} className="p-4 text-white hover:bg-white/10 rounded-2xl transition-colors"><ZoomOut className="w-6 h-6" /></button>
            </div>
          </div>
          <div className="flex-grow flex items-center justify-center overflow-hidden touch-none p-10">
            <div style={{ transform: `scale(${zoomLevel}) translate(${position.x}px, ${position.y}px)`, transition: 'transform 0.4s cubic-bezier(0.2, 0, 0.2, 1)' }} className="relative max-w-[90vw] max-h-[80vh] flex items-center justify-center">
              <img src={lightboxImage} draggable={false} className="w-full h-full object-contain select-none shadow-2xl rounded-xl border border-white/5" alt="Preview" />
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .custom-scroll::-webkit-scrollbar { width: 4px; }
        .custom-scroll::-webkit-scrollbar-thumb { background: rgba(0, 242, 255, 0.1); border-radius: 10px; }
        .shimmer-text { background: linear-gradient(90deg, #fff, #00f2ff, #fff); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; animation: shimmer 4s linear infinite; }
        @keyframes shimmer { to { background-position: 200% center; } }
        .article-text-ar { line-height: 2.2; word-spacing: 0.15em; font-size: 1.15rem; }
        .article-text-en { line-height: 2; font-family: 'Space Grotesk', sans-serif; font-size: 1rem; }
        .shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; }
        @keyframes shake { 10%, 90% { transform: translate3d(-1px, 0, 0); } 20%, 80% { transform: translate3d(2px, 0, 0); } 30%, 50%, 70% { transform: translate3d(-4px, 0, 0); } 40%, 60% { transform: translate3d(4px, 0, 0); } }
      `}</style>
    </div>
  );
}
