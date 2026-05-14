import { Link } from 'react-router-dom';
import { 
  ArrowLeft, ZoomOut, ZoomIn, Maximize, User, Book, 
  CheckSquare, Network, PenLine, ClipboardList, Lightbulb, 
  ChevronLeft, ChevronRight 
} from 'lucide-react';
import Footer from '../components/Footer';

export default function CoursePage() {
  return (
    <div className="bg-surface font-body-md text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      {/* Top Navigation Bar */}
      <nav className="bg-surface dark:bg-background border-b border-outline-variant dark:border-outline shadow-sm docked full-width top-0 sticky z-50">
        <div className="flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto">
          <div className="flex items-center gap-gutter">
            <Link to="/" className="flex items-center gap-2 group transition-transform active:scale-95">
              <ArrowLeft size={24} className="text-secondary" />
              <span className="font-label-md text-label-md text-on-surface-variant group-hover:text-primary transition-colors">
                Quay lại thư viện
              </span>
            </Link>
            <div className="h-6 w-px bg-outline-variant"></div>
            <h1 className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed">
              Làm chủ IELTS Writing Task 2
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-stack-md">
            <div className="flex items-center bg-surface-container rounded-lg p-1">
              <button className="p-2 hover:bg-surface-container-high rounded transition-all cursor-pointer">
                <ZoomOut size={20} />
              </button>
              <span className="px-3 font-label-md text-label-md">100%</span>
              <button className="p-2 hover:bg-surface-container-high rounded transition-all cursor-pointer">
                <ZoomIn size={20} />
              </button>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 hover:bg-surface-container-low transition-all duration-200 rounded-lg cursor-pointer">
              <Maximize size={20} />
              <span className="font-label-md text-label-md">Toàn màn hình</span>
            </button>
            <button className="bg-secondary-container text-on-primary font-label-md text-label-md px-6 py-2.5 rounded-lg shadow-sm hover:translate-y-[-2px] active:scale-95 transition-all cursor-pointer">
              Bắt đầu học
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-container-max mx-auto flex h-[calc(100vh-80px)] overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="w-80 border-r border-outline-variant bg-surface-container-lowest flex flex-col shrink-0">
          <div className="p-stack-md border-b border-outline-variant">
            <h3 className="font-headline-md text-[14px] uppercase tracking-wider text-on-surface-variant">
              Mục lục bài học
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto py-4">
            <nav className="space-y-1 px-4">
              {/* Chapter Item Active */}
              <Link to="#" className="flex flex-col gap-1 p-3 bg-primary-container text-on-primary-container rounded-lg group transition-all">
                <span className="font-label-md text-label-md text-on-primary-container opacity-70">
                  Chương 1
                </span>
                <span className="font-headline-md text-[16px] font-bold">
                  Tổng quan về Writing Task 2
                </span>
                <div className="mt-2 h-1 w-full bg-on-primary-container/20 rounded-full overflow-hidden">
                  <div className="h-full bg-secondary-container w-3/4 rounded-full"></div>
                </div>
              </Link>
              
              {/* Chapter Items Inactive */}
              {[
                { ch: 'Chương 2', title: 'Phân tích các dạng đề phổ biến' },
                { ch: 'Chương 3', title: 'Cấu trúc bài viết tiêu chuẩn' }
              ].map((item, idx) => (
                <Link key={idx} to="#" className="flex flex-col gap-1 p-3 hover:bg-surface-container text-on-surface transition-all rounded-lg group">
                  <span className="font-label-md text-label-md text-on-surface-variant">{item.ch}</span>
                  <span className="font-label-md text-[16px] font-semibold">{item.title}</span>
                </Link>
              ))}

              <div className="py-2 px-3">
                <div className="h-px bg-outline-variant w-full"></div>
              </div>

              {[
                { ch: 'Chương 4', title: 'Kỹ thuật Paraphrasing chuyên sâu' },
                { ch: 'Chương 5', title: 'Xây dựng lập luận (Argumentation)' },
                { ch: 'Chương 6', title: 'Từ vựng theo chủ đề (Topic Vocab)' },
                { ch: 'Chương 7', title: 'Lỗi sai thường gặp & Cách khắc phục' }
              ].map((item, idx) => (
                <Link key={`part2-${idx}`} to="#" className="flex flex-col gap-1 p-3 hover:bg-surface-container text-on-surface transition-all rounded-lg group">
                  <span className="font-label-md text-label-md text-on-surface-variant">{item.ch}</span>
                  <span className="font-label-md text-[16px] font-semibold">{item.title}</span>
                </Link>
              ))}
            </nav>
          </div>
          
          <div className="p-4 bg-surface-container-low border-t border-outline-variant">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary">
                <User size={20} />
              </div>
              <div>
                <p className="font-label-md text-label-md font-bold">Nguyễn Văn A</p>
                <p className="font-caption text-caption text-on-surface-variant">Học viên IELTS 6.5+</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-surface-container-lowest">
          <div className="max-w-[800px] mx-auto py-16 px-margin-desktop">
            {/* Document Header */}
            <header className="mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-fixed text-on-secondary-fixed rounded-full mb-6">
                <Book size={18} className="fill-current" />
                <span className="font-label-md text-[10px] font-bold uppercase tracking-widest">
                  Ngữ pháp chuyên sâu
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-4 leading-tight">
                Chương 1: Tổng quan về IELTS Writing Task 2
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant italic border-l-4 border-secondary pl-6 py-2">
                "Writing Task 2 là phần thi quan trọng nhất, chiếm 2/3 tổng số điểm của kỹ năng Viết. Bạn cần viết ít nhất 250 từ trong vòng 40 phút về một chủ đề xã hội cụ thể."
              </p>
            </header>

            {/* Document Body */}
            <article className="prose prose-slate max-w-none space-y-8 font-body-md text-on-surface leading-relaxed">
              <section>
                <h3 className="font-headline-md text-headline-md text-primary mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary text-on-primary flex items-center justify-center text-label-md">1</span>
                  Tiêu chí chấm điểm (Assessment Criteria)
                </h3>
                <p className="mb-6">
                  Để đạt được điểm cao trong Task 2, thí sinh cần nắm vững 4 tiêu chí chấm điểm cốt lõi của giám khảo. Mỗi tiêu chí chiếm 25% trọng số điểm:
                </p>

                {/* Info Card Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter my-8">
                  <div className="p-6 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0px_4px_20px_rgba(26,54,93,0.1)] transition-shadow">
                    <CheckSquare size={24} className="text-secondary-container mb-3" />
                    <h4 className="font-headline-md text-[18px] font-bold text-primary mb-2">Task Response</h4>
                    <p className="text-on-surface-variant text-body-md">Mức độ trả lời đầy đủ các yêu cầu của đề bài và phát triển các luận điểm một cách mạch lạc.</p>
                  </div>
                  <div className="p-6 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0px_4px_20px_rgba(26,54,93,0.1)] transition-shadow">
                    <Network size={24} className="text-secondary-container mb-3" />
                    <h4 className="font-headline-md text-[18px] font-bold text-primary mb-2">Coherence & Cohesion</h4>
                    <p className="text-on-surface-variant text-body-md">Sự liên kết giữa các câu, các đoạn văn và tính logic của cấu trúc bài viết.</p>
                  </div>
                  <div className="p-6 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0px_4px_20px_rgba(26,54,93,0.1)] transition-shadow">
                    <PenLine size={24} className="text-secondary-container mb-3" />
                    <h4 className="font-headline-md text-[18px] font-bold text-primary mb-2">Lexical Resource</h4>
                    <p className="text-on-surface-variant text-body-md">Sự đa dạng của vốn từ vựng và độ chính xác trong cách sử dụng từ (collocations, context).</p>
                  </div>
                  <div className="p-6 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0px_4px_20px_rgba(26,54,93,0.1)] transition-shadow">
                    <ClipboardList size={24} className="text-secondary-container mb-3" />
                    <h4 className="font-headline-md text-[18px] font-bold text-primary mb-2">Grammatical Range</h4>
                    <p className="text-on-surface-variant text-body-md">Sử dụng linh hoạt các cấu trúc ngữ pháp phức tạp và hạn chế tối đa các lỗi sai cơ bản.</p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="font-headline-md text-headline-md text-primary mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-primary text-on-primary flex items-center justify-center text-label-md">2</span>
                  Các bước xử lý đề bài hiệu quả
                </h3>
                <p className="mb-4">
                  Đừng bắt đầu viết ngay lập tức. Hãy dành ra ít nhất 5 phút để phân tích đề và lập dàn ý. Một bài viết không có dàn ý thường dẫn đến tình trạng lặp ý hoặc thiếu sự mạch lạc.
                </p>

                {/* Illustration/Image */}
                <div className="my-8 relative rounded-2xl overflow-hidden shadow-lg border border-outline-variant">
                  <img 
                    className="w-full h-64 object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDosuRz89f9bGklb9SVvAJh0SLCC_4DVNenCGiqE-en59fSDVJ3zFfEqH6y7G6q-7l6jM4WCx4xjDqCQmvtdBWTLp70SapxZfdXCI3Au-TCJD5XZSwQoB8dV4RlSTgUF4kVOL2GYDGb15KnqcPxJqb8nZUM6rRU4kRIOSqhGfSVCjCKhBQW7jnyOqQA2JBg6V6iZDWZ0F_ZWX9PdkWKB_0ZfmeeXVE38ol-bwuNSz1QijcmCWhBPkvpH6V7LkYhvC6B0frpCxtbc50l" 
                    alt="Study Setup" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-8">
                    <p className="text-white font-label-md text-label-md">
                      Kỹ năng Brainstorming là chìa khóa để đạt Band 7.0+
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-4 items-start">
                    <div className="bg-secondary text-on-secondary rounded-full w-6 h-6 flex shrink-0 items-center justify-center text-[12px] font-bold mt-1">1</div>
                    <p><strong className="text-primary">Phân tích đề (Analyze):</strong> Xác định chủ đề (Topic) và yêu cầu cụ thể (Task Type).</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="bg-secondary text-on-secondary rounded-full w-6 h-6 flex shrink-0 items-center justify-center text-[12px] font-bold mt-1">2</div>
                    <p><strong className="text-primary">Lập dàn ý (Outline):</strong> Liệt kê 2 luận điểm chính cho thân bài và các ví dụ minh họa.</p>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="bg-secondary text-on-secondary rounded-full w-6 h-6 flex shrink-0 items-center justify-center text-[12px] font-bold mt-1">3</div>
                    <p><strong className="text-primary">Viết bài (Drafting):</strong> Viết phần Mở bài, 2 đoạn Thân bài và Kết bài dựa trên dàn ý.</p>
                  </div>
                </div>
              </section>

              <section className="bg-secondary-fixed/30 p-8 rounded-2xl border border-secondary-fixed-dim mt-12">
                <h4 className="font-headline-md text-label-md text-secondary font-bold uppercase mb-4 tracking-wider flex items-center">
                  <Lightbulb size={20} className="mr-2 fill-current" /> 
                  Ghi chú quan trọng
                </h4>
                <p className="text-on-secondary-fixed-variant mb-4">
                  Trong Writing Task 2, bạn không cần phải đưa ra quan điểm "đúng" hay "sai". Quan trọng là cách bạn bảo vệ quan điểm của mình bằng lý lẽ và bằng chứng thuyết phục.
                </p>
                <div className="flex items-center gap-2 text-secondary font-bold">
                  <Lightbulb size={24} className="fill-current" />
                  <span className="text-label-md">Mẹo: Sử dụng ví dụ từ thực tế đời sống để làm luận điểm cụ thể hơn.</span>
                </div>
              </section>
            </article>

            {/* Document Pagination */}
            <div className="mt-16 pt-8 border-t border-outline-variant flex justify-between items-center">
              <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-all font-label-md cursor-pointer">
                <ChevronLeft size={20} />
                Bài học trước
              </button>
              <button className="bg-primary text-on-primary px-8 py-3 rounded-lg font-label-md flex items-center gap-2 shadow-sm hover:translate-y-[-2px] transition-all cursor-pointer">
                Chương tiếp theo
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
