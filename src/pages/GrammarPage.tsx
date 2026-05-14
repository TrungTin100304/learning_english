import { useState } from "react";
import {
  Search,
  BookOpen,
  Zap,
  Star,
  Compass,
  ChevronLeft,
  ChevronRight,
  List,
  ArrowUp,
} from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const suffixData = [
  {
    suffix: "-able, -ible",
    meaning: "Có khả năng",
    example: (
      <>
        <span className="italic">Doable</span> (có thể làm được),{" "}
        <span className="italic">Edible</span> (có thể ăn được)
      </>
    ),
  },
  {
    suffix: "-al",
    meaning: "Có tính chất của / thuộc về",
    example: (
      <>
        <span className="italic">Herbal</span> (có tính chất thảo mộc),{" "}
        <span className="italic">Colonial</span> (thuộc địa)
      </>
    ),
  },
  {
    suffix: "-ful",
    meaning: "Nhiều",
    example: (
      <>
        <span className="italic">Beautiful</span> (xinh đẹp),{" "}
        <span className="italic">Thoughtful</span> (chu đáo)
      </>
    ),
  },
  {
    suffix: "-ic, -ical",
    meaning: "Thuộc về",
    example: (
      <>
        <span className="italic">Technological</span> (thuộc về công nghệ),{" "}
        <span className="italic">Historic</span> (mang tính lịch sử)
      </>
    ),
  },
  {
    suffix: "-ious, -ous",
    meaning: "Đặc điểm",
    example: (
      <>
        <span className="italic">Jealous</span> (ghen tị),{" "}
        <span className="italic">Delicious</span> (ngon miệng)
      </>
    ),
  },
  {
    suffix: "-less",
    meaning: "Không có",
    example: (
      <>
        <span className="italic">Careless</span> (cẩu thả, không cẩn thận),{" "}
        <span className="italic">Useless</span> (vô dụng)
      </>
    ),
  },
  {
    suffix: "-proof",
    meaning: "Chống",
    example: (
      <>
        <span className="italic">Soundproof</span> (cách âm),{" "}
        <span className="italic">Waterproof</span> (chống nước)
      </>
    ),
  },
  {
    suffix: "-ing",
    meaning: "Đặc điểm",
    example: (
      <>
        <span className="italic">Interesting</span> (thú vị),{" "}
        <span className="italic">Boring</span> (nhàm chán)
      </>
    ),
  },
  {
    suffix: "-ed",
    meaning: "Cảm xúc",
    example: (
      <>
        <span className="italic">Interested</span> (thấy thú vị),{" "}
        <span className="italic">Bored</span> (thấy chán)
      </>
    ),
  },
  {
    suffix: "-ent, -ant",
    meaning: "Đặc điểm",
    example: (
      <>
        <span className="italic">Consistent</span> (đồng đều, nhất quán),{" "}
        <span className="italic">Confident</span> (tự tin),{" "}
        <span className="italic">Important</span> (quan trọng),{" "}
        <span className="italic">Brilliant</span> (tuyệt vời)
      </>
    ),
  },
  {
    suffix: "-ly",
    meaning: "Đặc điểm, tính chất",
    example: (
      <>
        <span className="italic">Friendly</span> (thân thiện),{" "}
        <span className="italic">Lovely</span> (dễ thương),{" "}
        <span className="italic">Costly</span> (đắt đỏ)
      </>
    ),
  },
  {
    suffix: "-y",
    meaning: "Đặc điểm",
    example: (
      <>
        <span className="italic">Rainy</span> (hay mưa),{" "}
        <span className="italic">Sunny</span> (nắng)
      </>
    ),
  },
  {
    suffix: "-ese, -ian, -ish",
    meaning: "Quốc tịch",
    example: (
      <>
        <span className="italic">Vietnamese</span> (người Việt Nam),{" "}
        <span className="italic">Chinese</span> (người Trung Quốc),{" "}
        <span className="italic">American</span> (người Mỹ),{" "}
        <span className="italic">Australian</span> (người Úc),{" "}
        <span className="italic">English</span> (người Anh)
      </>
    ),
  },
  {
    suffix: "-ive",
    meaning: "Mang tính chất / đặc điểm",
    example: (
      <>
        <span className="italic">Imaginative</span> (giàu trí tưởng tượng),{" "}
        <span className="italic">Creative</span> (mang tính sáng tạo)
      </>
    ),
  },
];

const positionData = [
  {
    index: 1,
    position: "Trước danh từ",
    details: "",
    example: "She is a pretty English woman",
  },
  {
    index: 2,
    position: "Sau 'to be'",
    details: "",
    example: "Her English is very good",
  },
  {
    index: 3,
    position: "Sau một số động từ nối",
    details: (
      <ul className="list-disc list-inside space-y-1">
        <li>look, smell, taste, sound, feel</li>
        <li>become, remain, seem, appear, get</li>
      </ul>
    ),
    example: (
      <ul className="list-disc list-inside space-y-1">
        <li>This cake looks beautiful</li>
        <li>Train fares remain unchanged</li>
      </ul>
    ),
  },
  {
    index: 4,
    position: "Sau một số cấu trúc",
    details: (
      <ul className="list-disc list-inside space-y-1">
        <li>make + sb / st + tính từ</li>
        <li>find + sb / st + tính từ</li>
        <li>keep + sb / st + tính từ</li>
      </ul>
    ),
    example: (
      <ul className="list-disc list-inside space-y-1">
        <li>I just want to make her happy</li>
        <li>You may find it hard to accept your failure</li>
        <li>Coffee keeps us awake in the morning</li>
      </ul>
    ),
  },
];

const nounConcepts = ["Người", "Địa điểm", "Con vật", "Đồ vật", "Chất", "Khái niệm"];

const nounPositionGroups = [
  { title: "Đứng ở đầu câu", items: ["Sau mạo từ (a / an / the)", "Sau tính từ sở hữu (my / your / our /...)"] },
  { title: "Đứng sau động từ", items: ["Sau tính từ", "Sau tính từ chỉ định (this / that / these /...)"] },
  { title: "Vị trí phổ biến", items: ["Sau lượng từ (some / any / many / much,...)", "Sau danh từ", "Sau giới từ (at / on / in / with / for / of / from...)"] },
];

const nounClassification = [
  { label: "Danh từ đếm được", tags: ["Số ít", "Số nhiều"] },
  { label: "Danh từ không đếm được", tags: [] },
  { label: "Danh từ vừa đếm được vừa không đếm được", tags: [] },
];

const nounSuffixGroups = [
  { title: "Chỉ vật", note: "Trạng thái / quá trình / khái niệm / hành động", suffixes: ["age", "ance / ence", "dom", "hood", "tion / sion", "ment", "ness", "ship", "ty", "ry"] },
  { title: "Chỉ người", note: "", suffixes: ["er", "or", "ant", "ee", "eer", "ist", "an", "ian", "ess"] },
  { title: "Các trường hợp ngoại lệ", note: "", suffixes: [] },
];

const nounMindmapNav = [
  { label: "Khái niệm", targetId: "noun-concepts" },
  { label: "Vị trí", targetId: "noun-positions" },
  { label: "Phân loại", targetId: "noun-classification" },
  { label: "Chức năng", targetId: "noun-functions" },
  { label: "Đuôi danh từ", targetId: "noun-suffixes" },
];

const nounExampleDetails: Record<string, { title: string; examples: string[] }> = {
  "Người": { title: "Người", examples: ["boss"] },
  "Địa điểm": { title: "Địa điểm", examples: ["company"] },
  "Con vật": { title: "Con vật", examples: ["cat"] },
  "Đồ vật": { title: "Đồ vật", examples: ["computer"] },
  "Chất": { title: "Chất", examples: ["oxygen"] },
  "Khái niệm": { title: "Khái niệm", examples: ["happiness"] },
  "Đứng ở đầu câu": { title: "Đứng ở đầu câu", examples: ["Mr Bill Gates loves milk tea."] },
  "Đứng sau động từ": { title: "Đứng sau động từ", examples: ["Mr Bill Gates loves milk tea."] },
  "Sau mạo từ (a / an / the)": { title: "Sau mạo từ (a / an / the)", examples: ["The development of industry causes air pollution."] },
  "Sau tính từ sở hữu (my / your / our /...)": { title: "Sau tính từ sở hữu", examples: ["Do you need our assistance?"] },
  "Sau tính từ": { title: "Sau tính từ", examples: ["She is a beautiful woman."] },
  "Sau tính từ chỉ định (this / that / these /...)": { title: "Sau tính từ chỉ định", examples: ["This machine has been out of order."] },
  "Sau lượng từ (some / any / many / much,...)": { title: "Sau lượng từ", examples: ["There are many people waiting for the last bus."] },
  "Sau danh từ": { title: "Sau danh từ", examples: ["She had plastic surgery last year."] },
  "Sau giới từ (at / on / in / with / for / of / from...)": { title: "Sau giới từ", examples: ["She is a creative person with many business ideas."] },
  "Danh từ đếm được": { title: "Danh từ đếm được", examples: ["Số ít: boss, tree, colleague", "Số nhiều: bosses, trees, colleagues"] },
  "Số ít": { title: "Danh từ đếm được số ít", examples: ["boss, tree, colleague"] },
  "Số nhiều": { title: "Danh từ đếm được số nhiều", examples: ["bosses, trees, colleagues"] },
  "Danh từ không đếm được": { title: "Danh từ không đếm được", examples: ["happiness, money, water"] },
  "Danh từ vừa đếm được vừa không đếm được": { title: "Danh từ vừa đếm được vừa không đếm được", examples: ["Một số danh từ thay đổi nghĩa theo ngữ cảnh sử dụng."] },
  "Chủ ngữ": { title: "Chức năng chủ ngữ", examples: ["Mr Johnson loves green tea."] },
  "Tân ngữ": { title: "Chức năng tân ngữ", examples: ["Mr Johnson loves green tea."] },
  "age": { title: "Đuôi -age", examples: ["marriage"] },
  "ance / ence": { title: "Đuôi -ance / -ence", examples: ["attendance"] },
  "dom": { title: "Đuôi -dom", examples: ["boredom"] },
  "hood": { title: "Đuôi -hood", examples: ["adulthood"] },
  "tion / sion": { title: "Đuôi -tion / -sion", examples: ["recognition"] },
  "ment": { title: "Đuôi -ment", examples: ["entertainment"] },
  "ness": { title: "Đuôi -ness", examples: ["readiness"] },
  "ship": { title: "Đuôi -ship", examples: ["relationship"] },
  "ty": { title: "Đuôi -ty", examples: ["difficulty"] },
  "ry": { title: "Đuôi -ry", examples: ["summary"] },
  "er": { title: "Đuôi -er", examples: ["driver"] },
  "or": { title: "Đuôi -or", examples: ["actor"] },
  "ant": { title: "Đuôi -ant", examples: ["accountant"] },
  "ee": { title: "Đuôi -ee", examples: ["interviewee"] },
  "eer": { title: "Đuôi -eer", examples: ["engineer"] },
  "ist": { title: "Đuôi -ist", examples: ["physicist"] },
  "an": { title: "Đuôi -an", examples: ["american"] },
  "ian": { title: "Đuôi -ian", examples: ["librarian"] },
  "ess": { title: "Đuôi -ess", examples: ["actress"] },
  "Các trường hợp ngoại lệ": { title: "Các trường hợp ngoại lệ", examples: ["success, process, access"] },
};

const adjectiveMindmapNav = [
  { label: "Định nghĩa", targetId: "adjective-definition" },
  { label: "Vị trí", targetId: "adjective-positions" },
  { label: "Tính từ sở hữu", targetId: "adjective-possessive" },
  { label: "Đuôi tính từ", targetId: "adjective-suffixes" },
];

const adjectiveFixedStructures = [
  { title: "Make somebody / something + adj", desc: "khiến ai / cái gì như thế nào" },
  { title: "Find somebody / something + adj", desc: "thấy ai / cái gì như thế nào" },
  { title: "Keep somebody / something + adj", desc: "giữ cho ai / cái gì như thế nào" },
];

const adjectiveSuffixCards = [
  { tail: "-able, -ible", meaning: "Có khả năng" },
  { tail: "-al", meaning: "Có tính chất / thuộc về" },
  { tail: "-ful", meaning: "Nhiều" },
  { tail: "-ic, -ical", meaning: "Thuộc về" },
  { tail: "-ious, -ous", meaning: "Đặc điểm" },
  { tail: "-less", meaning: "Không có" },
  { tail: "-proof", meaning: "Chống" },
  { tail: "-ing", meaning: "Đặc điểm" },
  { tail: "-ed", meaning: "Cảm xúc" },
  { tail: "-ent, -ant", meaning: "Đặc điểm" },
  { tail: "-ly", meaning: "Đặc điểm, tính chất" },
  { tail: "-y", meaning: "Đặc điểm" },
  { tail: "-ese, -ian, -ish", meaning: "Quốc tịch" },
  { tail: "-ive", meaning: "Mang tính chất" },
];

export default function GrammarPage() {
  const [currentTopic, setCurrentTopic] = useState("adjectives");
  const [currentTab, setCurrentTab] = useState("mindmap"); // "suffixes", "position" or "mindmap"
  const [currentPage, setCurrentPage] = useState(1);
  const [activeNounExamples, setActiveNounExamples] = useState<Record<string, string>>({
    concept: "Người",
    position: "Sau mạo từ (a / an / the)",
    classification: "Danh từ đếm được",
    function: "Chủ ngữ",
    suffix: "age",
  });

  const activeData = currentTab === "suffixes" ? suffixData : positionData;
  const itemsPerPage = currentTab === "suffixes" ? 6 : 4;
  const totalPages = currentTab === "mindmap" ? 1 : Math.ceil(activeData.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = activeData.slice(startIndex, startIndex + itemsPerPage);

  const handleTabChange = (tab: string) => {
    setCurrentTab(tab);
    setCurrentPage(1);
  };

  const handleTopicChange = (topic: string) => {
    setCurrentTopic(topic);
    setCurrentTab("mindmap");
    setCurrentPage(1);
  };

  const scrollToMindmapSection = (targetId: string) => {
    document.getElementById(targetId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const selectNounExample = (section: string, key: string) => {
    setActiveNounExamples((current) => ({ ...current, [section]: key }));
  };

  const renderNounExamplePanel = (section: string, accentClass: string) => {
    const detail = nounExampleDetails[activeNounExamples[section]];

    if (!detail) return null;

    return (
      <div className="mt-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
        <p className={`text-[11px] font-black uppercase tracking-[0.12em] ${accentClass}`}>Ví dụ: {detail.title}</p>
        <div className="mt-3 space-y-2">
          {detail.examples.map((example) => (
            <p key={example} className="rounded-xl bg-surface-container-lowest px-4 py-3 text-sm font-bold leading-6 text-on-surface shadow-sm">
              {example}
            </p>
          ))}
        </div>
      </div>
    );
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const goToPrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="min-h-screen bg-surface font-body-md text-on-surface relative flex flex-col">
      {/* Ambient Glow Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[50%] rounded-full bg-primary/10 blur-[150px]" />
        <div className="absolute top-[20%] left-[10%] w-[35%] h-[40%] rounded-full bg-secondary/5 blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col flex-1">
        {/* Header */}
        <header className="px-4 sm:px-6 xl:px-margin-desktop py-5 flex flex-wrap items-center justify-between max-w-container-max mx-auto w-full gap-4">
          <Link to="/" className="font-headline-md font-bold text-2xl tracking-tight text-primary">
            English<span className="text-on-surface-variant font-semibold">Mastery</span>
          </Link>

          <nav className="hidden lg:flex items-center space-x-8">
            <div className="relative">
              <Link to="/grammar" className="text-sm font-semibold text-primary">
                Grammar
              </Link>
              <div className="absolute -bottom-2 left-0 w-full h-[3px] bg-secondary rounded-full" />
            </div>
            <Link to="/" className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">
              Vocabulary
            </Link>
            <Link to="/course" className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">
              IELTS
            </Link>
            <Link to="/" className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors">
              TOEIC
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant focus-within:border-primary focus-within:bg-surface-container-lowest transition-all">
              <Search className="w-4 h-4 text-outline" />
              <input
                placeholder="Tìm ngữ pháp..."
                className="bg-transparent border-none outline-none ml-2 text-sm text-on-surface w-48 placeholder-outline"
              />
            </div>
            <button className="bg-secondary text-on-secondary px-6 py-2.5 rounded-lg text-sm font-semibold shadow-sm hover:shadow-lg transition-all active:scale-95">
              Bắt đầu học
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex flex-1 max-w-container-max mx-auto w-full px-4 sm:px-6 xl:px-margin-desktop pb-12 gap-8 flex-col lg:flex-row mt-4">
          {/* Sidebar */}
          <aside className="w-full lg:w-[280px] flex flex-col flex-shrink-0">
            <div className="flex items-center text-sm font-semibold text-outline mb-6 px-2">
              <List className="w-4 h-4 mr-2" /> MỤC LỤC
            </div>

            <nav className="flex flex-col mb-8">
              <button
                onClick={() => handleTopicChange("nouns")}
                className={`flex items-center w-full px-4 py-3.5 mb-3 rounded-[14px] font-medium transition-all focus:outline-none ${
                  currentTopic === "nouns"
                    ? "text-on-primary bg-gradient-to-r from-[#2467B1] via-primary-container to-[#4CAF50] shadow-lg scale-[1.02] transform"
                    : "text-on-surface-variant bg-surface-container-lowest shadow-sm hover:shadow-md border border-outline-variant"
                }`}
              >
                <BookOpen className={`w-5 h-5 mr-4 ${currentTopic === "nouns" ? "text-on-primary" : "text-outline"}`} />
                Nouns
              </button>

              <button className="flex items-center w-full px-4 py-3.5 mb-3 rounded-[14px] font-medium transition-all focus:outline-none text-on-surface-variant bg-surface-container-lowest shadow-sm hover:shadow-md border border-outline-variant">
                <Zap className="w-5 h-5 mr-4 text-outline" />
                Verbs
              </button>

              {/* Active Item */}
              <button
                onClick={() => handleTopicChange("adjectives")}
                className={`flex items-center w-full px-4 py-3.5 mb-3 rounded-[14px] font-medium focus:outline-none transition-all ${
                  currentTopic === "adjectives"
                    ? "text-on-primary bg-gradient-to-r from-primary via-primary-container to-secondary shadow-lg scale-[1.02] transform"
                    : "text-on-surface-variant bg-surface-container-lowest shadow-sm hover:shadow-md border border-outline-variant"
                }`}
              >
                <Star className={`w-5 h-5 mr-4 ${currentTopic === "adjectives" ? "text-on-primary" : "text-outline"}`} />
                Adjectives
              </button>

              <button className="flex items-center w-full px-4 py-3.5 rounded-[14px] font-medium transition-all focus:outline-none text-on-surface-variant bg-surface-container-lowest shadow-sm hover:shadow-md border border-outline-variant">
                <Compass className="w-5 h-5 mr-4 text-outline" />
                Adverbs
              </button>
            </nav>


          </aside>

          {/* Main Card */}
          <main className="flex-1">
            <div className="bg-surface-container-lowest rounded-[24px] p-4 sm:p-6 xl:p-8 shadow-sm h-full flex flex-col relative overflow-hidden border border-outline-variant">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                <div>
                  <h1 className="font-headline-lg text-4xl md:text-5xl font-bold text-primary">
                    {currentTopic === "nouns" ? "Danh từ" : "Tính từ"}
                  </h1>
                </div>
                <div className="flex bg-surface-container-low p-1 rounded-xl border border-outline-variant overflow-x-auto">
                  <button
                    onClick={() => handleTabChange("mindmap")}
                    className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${currentTab === "mindmap" ? "bg-surface-container-lowest text-primary shadow-sm" : "text-on-surface-variant hover:text-on-surface"}`}
                  >
                    Mindmap
                  </button>
                  {currentTopic === "adjectives" && (
                    <>
                      <button
                        onClick={() => handleTabChange("suffixes")}
                        className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${currentTab === "suffixes" ? "bg-surface-container-lowest text-primary shadow-sm" : "text-on-surface-variant hover:text-on-surface"}`}
                      >
                        Hậu tố (Suffixes)
                      </button>
                      <button
                        onClick={() => handleTabChange("position")}
                        className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${currentTab === "position" ? "bg-surface-container-lowest text-primary shadow-sm" : "text-on-surface-variant hover:text-on-surface"}`}
                      >
                        Vị trí (Position)
                      </button>
                    </>
                  )}
                </div>
              </div>


              {/* Content Area */}
              {currentTab === "mindmap" ? (
                currentTopic === "nouns" ? (
                <div className="flex-1 overflow-auto custom-scrollbar py-4">
                  <div className="w-full bg-white/70 rounded-3xl p-4 sm:p-5 xl:p-6 border border-outline-variant/40">
                    <section id="noun-mindmap-top" className="mb-6 scroll-mt-6 rounded-3xl border border-[#2467B1]/15 bg-[#2467B1] p-5 sm:p-7 text-white shadow-sm">
                      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">Mindmap</p>
                          <h2 className="mt-2 text-3xl sm:text-4xl font-black uppercase leading-tight">Danh từ</h2>
                          <p className="mt-2 max-w-2xl text-sm sm:text-base text-white/85">
                            Danh từ là những từ thường dùng để chỉ người, địa điểm, con vật, đồ vật, chất hoặc khái niệm.
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {nounMindmapNav.map((item) => (
                            <button
                              key={item.targetId}
                              type="button"
                              onClick={() => scrollToMindmapSection(item.targetId)}
                              className="rounded-full bg-white/12 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/60"
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </section>

                    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-6">
                      <section id="noun-concepts" className="scroll-mt-6 rounded-2xl border border-[#2467B1]/20 bg-[#F4FAFF] p-5 shadow-sm">
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <div>
                            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#2467B1]/70">Khái niệm</p>
                            <h3 className="mt-1 text-xl font-black text-[#123F73]">Là những từ thường chỉ</h3>
                          </div>
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2467B1] text-white">
                            <Star className="h-5 w-5 fill-white" />
                          </div>
                        </div>
                        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,130px),1fr))] gap-3">
                          {nounConcepts.map((item) => (
                            <button
                              key={item}
                              type="button"
                              onClick={() => selectNounExample("concept", item)}
                              className={`min-w-0 rounded-xl px-4 py-3 text-left text-sm font-bold leading-5 shadow-sm ring-1 transition ${
                                activeNounExamples.concept === item
                                  ? "bg-[#2467B1] text-white ring-[#2467B1]/30"
                                  : "bg-white text-[#2467B1] ring-[#2467B1]/10 hover:bg-[#E9F5FF]"
                              }`}
                            >
                              {item}
                            </button>
                          ))}
                        </div>
                        {renderNounExamplePanel("concept", "text-[#2467B1]")}
                      </section>

                      <section id="noun-positions" className="scroll-mt-6 rounded-2xl border border-[#FF9800]/25 bg-[#FFF8ED] p-5 shadow-sm">
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <div>
                            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#C76500]/70">Trong câu</p>
                            <h3 className="mt-1 text-xl font-black text-[#8A4700]">Vị trí thường gặp</h3>
                          </div>
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF9800] text-white">
                            <Star className="h-5 w-5 fill-white" />
                          </div>
                        </div>
                        <div className="space-y-4">
                          {nounPositionGroups.map((group) => (
                            <div key={group.title} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#FF9800]/10">
                              <button
                                type="button"
                                onClick={() => selectNounExample("position", group.title)}
                                className={`w-full rounded-xl px-3 py-2 text-left text-sm font-black transition ${
                                  activeNounExamples.position === group.title
                                    ? "bg-[#FF9800] text-white"
                                    : "bg-[#FFF3E2] text-[#F08100] hover:bg-[#FFE7C4]"
                                }`}
                              >
                                {group.title}
                              </button>
                              <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] gap-2">
                                {group.items.map((item) => (
                                  <button
                                    key={item}
                                    type="button"
                                    onClick={() => selectNounExample("position", item)}
                                    className={`min-w-0 rounded-xl px-3 py-2 text-left text-sm font-bold leading-5 transition ${
                                      activeNounExamples.position === item
                                        ? "bg-[#FF9800] text-white"
                                        : "bg-[#FFF3E2] text-[#D26900] hover:bg-[#FFE7C4]"
                                    }`}
                                  >
                                    {item}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                        {renderNounExamplePanel("position", "text-[#F08100]")}
                      </section>

                      <section id="noun-classification" className="scroll-mt-6 rounded-2xl border border-[#4CAF50]/20 bg-[#F5FBF5] p-5 shadow-sm">
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <div>
                            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#2E7D32]/70">Phân loại</p>
                            <h3 className="mt-1 text-xl font-black text-[#1F6F28]">Các loại danh từ</h3>
                          </div>
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4CAF50] text-white">
                            <Star className="h-5 w-5 fill-white" />
                          </div>
                        </div>
                        <div className="space-y-3">
                          {nounClassification.map((item) => (
                            <div key={item.label} className="min-w-0 rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-[#4CAF50]/10">
                              <button
                                type="button"
                                onClick={() => selectNounExample("classification", item.label)}
                                className={`w-full rounded-xl px-3 py-2 text-left text-sm font-black leading-5 transition ${
                                  activeNounExamples.classification === item.label
                                    ? "bg-[#4CAF50] text-white"
                                    : "bg-[#E8F5E9] text-[#2E7D32] hover:bg-[#DDF3DE]"
                                }`}
                              >
                                {item.label}
                              </button>
                              {item.tags.length > 0 && (
                                <div className="mt-3 flex flex-wrap gap-2">
                                  {item.tags.map((tag) => (
                                    <button
                                      key={tag}
                                      type="button"
                                      onClick={() => selectNounExample("classification", tag)}
                                      className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                                        activeNounExamples.classification === tag
                                          ? "bg-[#4CAF50] text-white"
                                          : "bg-[#DDF3DE] text-[#2E7D32] hover:bg-[#C8EFCB]"
                                      }`}
                                    >
                                      {tag}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                        {renderNounExamplePanel("classification", "text-[#2E7D32]")}
                      </section>

                      <section id="noun-functions" className="scroll-mt-6 rounded-2xl border border-[#FF4638]/20 bg-[#FFF3F1] p-5 shadow-sm">
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <div>
                            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#E13A2E]/70">Chức năng</p>
                            <h3 className="mt-1 text-xl font-black text-[#C92B21]">Vai trò trong câu</h3>
                          </div>
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF4638] text-white">
                            <Star className="h-5 w-5 fill-white" />
                          </div>
                        </div>
                        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,140px),1fr))] gap-3">
                          {["Chủ ngữ", "Tân ngữ"].map((item) => (
                            <button
                              key={item}
                              type="button"
                              onClick={() => selectNounExample("function", item)}
                              className={`rounded-xl px-4 py-3 text-left text-sm font-black shadow-sm ring-1 transition ${
                                activeNounExamples["function"] === item
                                  ? "bg-[#FF4638] text-white ring-[#FF4638]/20"
                                  : "bg-white text-[#E13A2E] ring-[#FF4638]/10 hover:bg-[#FFE3DF]"
                              }`}
                            >
                              {item}
                            </button>
                          ))}
                        </div>
                        {renderNounExamplePanel("function", "text-[#E13A2E]")}
                      </section>

                      <section id="noun-suffixes" className="scroll-mt-6 rounded-2xl border border-[#8E63C7]/20 bg-[#FBF6FF] p-5 shadow-sm xl:col-span-2">
                        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#7E57C2]/70">Suffixes</p>
                            <h3 className="mt-1 text-xl font-black text-[#6744A0]">Đuôi danh từ phổ biến</h3>
                          </div>
                          <Star className="hidden h-5 w-5 fill-[#7E57C2] text-[#7E57C2] sm:block" />
                        </div>
                        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-4">
                          {nounSuffixGroups.map((group) => (
                            <div key={group.title} className="min-w-0 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#8E63C7]/10">
                              <button
                                type="button"
                                onClick={() => group.suffixes.length === 0 && selectNounExample("suffix", group.title)}
                                className={`w-full rounded-xl px-3 py-2 text-left text-sm font-black transition ${
                                  activeNounExamples.suffix === group.title
                                    ? "bg-[#7E57C2] text-white"
                                    : "bg-[#F0DDF4] text-[#6744A0] hover:bg-[#E8CFF0]"
                                } ${group.suffixes.length > 0 ? "cursor-default hover:bg-[#F0DDF4]" : ""}`}
                              >
                                {group.title}
                              </button>
                              {group.note && <p className="mt-1 text-xs font-semibold leading-5 text-[#7E57C2]/75">{group.note}</p>}
                              {group.suffixes.length > 0 ? (
                                <div className="mt-3 flex flex-wrap gap-2">
                                  {group.suffixes.map((suffix) => (
                                    <button
                                      key={suffix}
                                      type="button"
                                      onClick={() => selectNounExample("suffix", suffix)}
                                      className={`rounded-lg px-3 py-1.5 text-sm font-black transition ${
                                        activeNounExamples.suffix === suffix
                                          ? "bg-[#7E57C2] text-white"
                                          : "bg-[#F0DDF4] text-[#7E57C2] hover:bg-[#E8CFF0]"
                                      }`}
                                    >
                                      {suffix}
                                    </button>
                                  ))}
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => selectNounExample("suffix", group.title)}
                                  className={`mt-3 w-full rounded-xl px-4 py-3 text-left text-sm font-bold transition ${
                                    activeNounExamples.suffix === group.title
                                      ? "bg-[#7E57C2] text-white"
                                      : "bg-[#F0DDF4] text-[#7E57C2] hover:bg-[#E8CFF0]"
                                  }`}
                                >
                                  Ghi nhớ riêng theo từng từ
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                        {renderNounExamplePanel("suffix", "text-[#7E57C2]")}
                      </section>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToMindmapSection("noun-mindmap-top")}
                      aria-label="Quay lên đầu phần danh từ"
                      className="sticky bottom-4 ml-auto mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#2467B1] text-white shadow-lg ring-1 ring-white/60 transition hover:-translate-y-0.5 hover:bg-[#1D5798] focus:outline-none focus:ring-2 focus:ring-[#2467B1]/40"
                    >
                      <ArrowUp className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                ) : (
                <div className="flex-1 overflow-auto custom-scrollbar py-4">
                  <div className="w-full bg-white/70 rounded-3xl p-4 sm:p-5 xl:p-6 border border-outline-variant/40">
                    <section id="adjective-mindmap-top" className="mb-6 scroll-mt-6 rounded-3xl border border-primary/15 bg-primary p-5 sm:p-7 text-white shadow-sm">
                      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/70">Mindmap</p>
                          <h2 className="mt-2 text-3xl sm:text-4xl font-black uppercase leading-tight">Tính từ</h2>
                          <p className="mt-2 max-w-2xl text-sm sm:text-base text-white/85">
                            Tính từ bổ sung nghĩa, mô tả đặc điểm, tính chất hoặc cảm xúc cho danh từ và đại từ.
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {adjectiveMindmapNav.map((item) => (
                            <button
                              key={item.targetId}
                              type="button"
                              onClick={() => scrollToMindmapSection(item.targetId)}
                              className="rounded-full bg-white/12 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15 transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/60"
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </section>

                    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-6">
                      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-6">
                        <section id="adjective-definition" className="scroll-mt-6 rounded-2xl border border-[#2467B1]/20 bg-[#F4FAFF] p-5 shadow-sm">
                          <div className="mb-4 flex items-center justify-between gap-3">
                            <div>
                              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#2467B1]/70">Định nghĩa</p>
                              <h3 className="mt-1 text-xl font-black text-[#123F73]">Chức năng</h3>
                            </div>
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2467B1] text-white">
                              <Star className="h-5 w-5 fill-white" />
                            </div>
                          </div>
                          <p className="text-sm font-medium leading-6 text-[#123F73]/80">
                            Tính từ giúp câu rõ nghĩa hơn bằng cách mô tả đặc điểm, tính chất hoặc cảm xúc.
                          </p>
                          <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,140px),1fr))] gap-3">
                            {["Bổ nghĩa cho danh từ", "Bổ nghĩa cho đại từ"].map((item) => (
                              <div key={item} className="min-w-0 rounded-xl bg-white px-4 py-3 text-sm font-bold leading-5 text-[#2467B1] shadow-sm ring-1 ring-[#2467B1]/10">
                                {item}
                              </div>
                            ))}
                          </div>
                        </section>

                        <section id="adjective-positions" className="scroll-mt-6 rounded-2xl border border-[#4CAF50]/20 bg-[#F5FBF5] p-5 shadow-sm">
                          <div className="mb-4 flex items-center justify-between gap-3">
                            <div>
                              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#2E7D32]/70">Trong câu</p>
                              <h3 className="mt-1 text-xl font-black text-[#1F6F28]">Vị trí thường gặp</h3>
                            </div>
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4CAF50] text-white">
                              <Star className="h-5 w-5 fill-white" />
                            </div>
                          </div>
                          <div className="space-y-3">
                            {[
                              "Đi trước danh từ",
                              'Sau động từ "to be"',
                              "Sau động từ liên kết",
                              "Sau cấu trúc make / find / keep + tân ngữ",
                            ].map((pos) => (
                              <div key={pos} className="min-w-0 break-words rounded-xl bg-white px-4 py-3 text-sm font-bold leading-5 text-[#2E7D32] shadow-sm ring-1 ring-[#4CAF50]/10">
                                {pos}
                              </div>
                            ))}
                          </div>
                          <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] gap-3">
                            {adjectiveFixedStructures.map((item) => (
                              <div key={item.title} className="min-w-0 rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-[#4CAF50]/10">
                                <p className="text-sm font-black leading-5 text-[#2E7D32]">{item.title}</p>
                                <p className="mt-1 text-xs font-semibold leading-5 text-[#2E7D32]/70">{item.desc}</p>
                              </div>
                            ))}
                          </div>
                        </section>

                        <section id="adjective-possessive" className="scroll-mt-6 min-w-0 rounded-2xl border border-[#673AB7]/20 bg-[#FBF6FF] p-5 shadow-sm">
                          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <p className="text-[11px] font-black uppercase tracking-[0.08em] text-[#673AB7]/70">Possessive adjectives</p>
                              <h3 className="mt-1 text-xl font-black text-[#4D2390]">Tính từ sở hữu</h3>
                            </div>
                            <Star className="hidden h-5 w-5 fill-[#673AB7] text-[#673AB7] sm:block" />
                          </div>
                          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,170px),1fr))] gap-4">
                            {[
                              { title: "Ngôi 1", rows: [["Số ít", "My"], ["Số nhiều", "Our"]] },
                              { title: "Ngôi 2", rows: [["Số ít", "Your"], ["Số nhiều", "Your"]] },
                              { title: "Ngôi 3", rows: [["Nam", "His"], ["Nữ", "Her"], ["Vật", "Its"], ["Số nhiều", "Their"]] },
                            ].map((group) => (
                              <div key={group.title} className="min-w-0 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-[#673AB7]/10">
                                <p className="mb-3 text-center text-xs font-black uppercase tracking-[0.14em] text-[#673AB7]/70">{group.title}</p>
                                <div className="space-y-2">
                                  {group.rows.map(([label, value]) => (
                                    <div key={`${group.title}-${label}`} className="flex min-h-11 flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F3E8FF] px-3 py-2 text-sm font-bold leading-5 text-[#6D28D9]">
                                      <span className="min-w-0 break-words">{label}</span>
                                      <span className="break-words text-base text-[#4D2390]">{value}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </section>
                      </div>

                      <section id="adjective-suffixes" className="scroll-mt-6 rounded-2xl border border-[#FF9800]/25 bg-[#FFF8ED] p-5 shadow-sm">
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <div>
                            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#C76500]/70">Suffixes</p>
                            <h3 className="mt-1 text-xl font-black text-[#8A4700]">Các đuôi phổ biến</h3>
                          </div>
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF9800] text-white">
                            <Star className="h-5 w-5 fill-white" />
                          </div>
                        </div>
                        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,180px),1fr))] gap-3">
                          {adjectiveSuffixCards.map((item) => (
                            <div key={item.tail} className="min-w-0 rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-[#FF9800]/10">
                              <p className="text-[11px] font-black uppercase tracking-[0.12em] text-[#F08100]">{item.meaning}</p>
                              <p className="mt-1 break-words text-lg font-black leading-6 text-on-surface">{item.tail}</p>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToMindmapSection("adjective-mindmap-top")}
                      aria-label="Quay lên đầu phần tính từ"
                      className="sticky bottom-4 ml-auto mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg ring-1 ring-white/60 transition hover:-translate-y-0.5 hover:bg-primary-container focus:outline-none focus:ring-2 focus:ring-primary/40"
                    >
                      <ArrowUp className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                )
              ) : (
                <div className="rounded-[16px] overflow-hidden border border-outline-variant shadow-sm mb-10 w-full overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[700px]">
                    <thead>
                      <tr className="bg-gradient-to-r from-primary to-secondary text-on-primary">
                        {currentTab === "suffixes" ? (
                          <>
                            <th className="py-5 px-6 font-semibold w-[20%] text-sm uppercase tracking-wider">Đuôi</th>
                            <th className="py-5 px-6 font-semibold w-[30%] text-sm uppercase tracking-wider">Nghĩa</th>
                            <th className="py-5 px-6 font-semibold w-[50%] text-sm uppercase tracking-wider">Ví dụ</th>
                          </>
                        ) : (
                          <>
                            <th className="py-5 px-6 font-semibold w-[8%] text-sm uppercase tracking-wider">STT</th>
                            <th className="py-5 px-6 font-semibold w-[22%] text-sm uppercase tracking-wider">Vị trí</th>
                            <th className="py-5 px-6 font-semibold w-[30%] text-sm uppercase tracking-wider">Chi tiết</th>
                            <th className="py-5 px-6 font-semibold w-[40%] text-sm uppercase tracking-wider">Ví dụ</th>
                          </>
                        )}
                      </tr>
                    </thead>
                    <tbody className="bg-surface-container-lowest">
                      {currentTab === "suffixes" ? (
                        currentItems.map((row: any, index: number) => (
                          <tr
                            key={index}
                            className="border-b border-surface-container last:border-0 hover:bg-surface-container-low transition-colors"
                          >
                            <td className="py-5 px-6 font-semibold text-on-surface text-[15px]">{row.suffix}</td>
                            <td className="py-5 px-6 text-on-surface-variant text-[15px] font-medium">{row.meaning}</td>
                            <td className="py-5 px-6 text-on-surface-variant text-[15px]">{row.example}</td>
                          </tr>
                        ))
                      ) : (
                        currentItems.map((row: any, index: number) => (
                          <tr
                            key={index}
                            className="border-b border-surface-container last:border-0 hover:bg-surface-container-low transition-colors align-top"
                          >
                            <td className="py-5 px-6 font-semibold text-on-surface text-[15px]">{row.index}.</td>
                            <td className="py-5 px-6 text-primary font-bold text-[15px]">{row.position}</td>
                            <td className="py-5 px-6 text-on-surface-variant text-[14px]">{row.details}</td>
                            <td className="py-5 px-6 text-on-surface-variant text-[14px]">{row.example}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Bottom Nav Actions */}
              <div className="mt-auto pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex space-x-4 w-full sm:w-auto items-center">
                  {currentTopic === "adjectives" && currentTab !== "mindmap" && (
                    <>
                      <button
                        onClick={goToPrevPage}
                        disabled={currentPage === 1}
                        className="flex flex-1 sm:flex-none justify-center items-center px-6 py-3.5 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant font-medium text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-4 h-4 mr-2" /> Bài trước
                      </button>
                      <span className="text-sm font-medium text-on-surface-variant px-2">
                        Trang {currentPage} / {totalPages}
                      </span>
                      <button
                        onClick={goToNextPage}
                        disabled={currentPage === totalPages}
                        className="flex flex-1 sm:flex-none justify-center items-center px-6 py-3.5 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant font-medium text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Bài kế tiếp <ChevronRight className="w-4 h-4 ml-2" />
                      </button>
                    </>
                  )}
                </div>

              </div>
            </div>
          </main>
        </div>

        <Footer />
      </div>
    </div>
  );
}
