import { Link } from 'react-router-dom';
import { Search, Sparkles, ArrowRight, CheckCircle, BookOpen, FileText, Download, Headset } from 'lucide-react';
import Footer from '../components/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface font-body-md text-on-surface">
      <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant shadow-sm w-full">
        <div className="flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto">
          <Link to="/" className="font-headline-md text-headline-md font-bold text-primary">
            EnglishMastery
          </Link>
          <nav className="hidden md:flex items-center gap-stack-md">
            <Link to="/grammar" className="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md">Grammar</Link>
            <Link to="/" className="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md">Vocabulary</Link>
            <Link to="/course" className="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md">IELTS</Link>
            <Link to="/" className="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md">TOEIC</Link>
          </nav>
          <div className="flex items-center gap-stack-sm">
            <div className="hidden lg:flex items-center bg-surface-container-low px-4 py-2 rounded-lg border border-outline-variant">
              <Search size={20} className="text-outline mr-2" />
              <input 
                className="bg-transparent border-none focus:outline-none focus:ring-0 text-body-md p-0 w-40" 
                placeholder="Tìm ngữ pháp..." 
                type="text" 
              />
            </div>
            <Link to="/course" className="bg-secondary text-on-secondary px-6 py-2.5 rounded-lg font-label-md text-label-md hover:shadow-lg transition-all active:scale-95 text-center">
              Bắt đầu học
            </Link>
          </div>
        </div>
      </header>

      <main className="hero-gradient">
        {/* Hero Section */}
        <section className="max-w-container-max mx-auto px-margin-desktop py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md">
              <Sparkles size={18} className="mr-2 fill-current" />
              Thư viện học thuật hàng đầu Việt Nam
            </div>
            <h1 className="font-display-lg text-display-lg text-primary leading-tight">
              Nâng Tầm Tiếng Anh <br />Của Bạn
            </h1>
            <p className="text-on-surface-variant font-body-lg text-body-lg max-w-xl">
              Khám phá kho tài liệu chuẩn hóa từ các chuyên gia, giúp bạn bứt phá điểm số IELTS và tự tin giao tiếp trong môi trường quốc tế.
            </p>
            
            <div className="relative max-w-lg group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search size={20} className="text-outline group-focus-within:text-primary transition-colors" />
              </div>
              <input 
                className="w-full pl-12 pr-32 py-4 rounded-xl border border-outline shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 font-body-md bg-surface-container-lowest transition-all" 
                placeholder="Bạn muốn học gì hôm nay? (Ví dụ: Grammar for IELTS)" 
                type="text" 
              />
              <button className="absolute right-2 top-2 bottom-2 px-6 bg-primary text-on-primary rounded-lg font-label-md hover:bg-primary-container transition-colors">
                Tìm kiếm
              </button>
            </div>

            <div className="flex items-center gap-stack-md pt-4">
              <div className="flex -space-x-3">
                <img className="w-10 h-10 object-cover rounded-full border-2 border-surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArP_Ik_eW2LWOmzuueajM-cvvGEOEF-bgvl1o8vFv7eAwOlDapb5zrNIssoQZmqDdBFd2QREnyXvK-cMqXeL9SEgCww1jYSipe6CNqZ2dTyUczVbFxeoC-GGcQpD2ggFgtP75btQ0yiDpQLEdF9jB6Raf5c-LbrLsvzHvejA_ELnUydbDoanpkeosr-GU06MBQIyWS0X1SuFwlay2SaWv0HhIxf8KwhGuskvzR-pKBP_yi897Hj9NJy-GRjSdFrnoWG2x_paD5nBia" alt="Student" />
                <img className="w-10 h-10 object-cover rounded-full border-2 border-surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBndV7iEnWrjU39hmEylNKxKGghXV4yOoKJlFCW2YsXT6szLh1rhSzL0pyEuWsgmmJv_9i5sfxnRdvY-TW8y_F1EAhwTmCZlVgk4Iilk0aI79HSw-3UcGR4RlpnC5K8eIHckucUqGotCVhCIaK_oNO7MU0qjC5ZoRUgowvd2aISzA2J8lDvLgwJDmB9K7wWvJTt4TYMNxkjpZYleNzeGdNB251ePfE5MROy_gSNwYusK9DRSTEwLGRmF-_Q3lmpNCFYlKmIW9Twz7iJ" alt="Teacher" />
                <div className="w-10 h-10 rounded-full border-2 border-surface bg-primary-fixed flex items-center justify-center text-on-primary-fixed font-label-md">+5k</div>
              </div>
              <span className="text-caption font-caption text-on-surface-variant">Hơn 5,000 học viên đã tin dùng tài liệu của chúng tôi</span>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary-container rounded-full opacity-10 blur-3xl"></div>
            <div className="relative z-10 grid grid-cols-2 gap-4">
              <div className="pt-12">
                <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-xl border border-outline-variant transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                  <img className="rounded-lg mb-4 aspect-[3/4] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC060SNR-k2jQmHkhIVwiceTALfAnctxdccxeaFZbIE_SPwyqNFIeqzQRDhFahAp6mOiIfCDvGCW-s2ZC-G8wZMwOqNxs_qhAnyY10NUVrDWXbL1yvFeKFBrudpfDbFFd1795x-cpUmfwS6gKmeKXVt18VuHJcI7r_N5B5Pp0RaynY7VmkssPhrI2zAv4cyylU_y7Hn5tfEgBScgedIeFdBeNk-GtlNJRzN3B_1BGEnYQlmOes26YWl-d4-cex-Sbz3jXl2hHqNBmv_" alt="Advanced Grammar" />
                  <h3 className="font-label-md text-label-md text-primary">Advanced Grammar</h3>
                  <p className="text-caption font-caption text-on-surface-variant">250 Lessons &bull; PDF</p>
                </div>
              </div>
              <div>
                <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-xl border border-outline-variant transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <img className="rounded-lg mb-4 aspect-[3/4] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAI0SWYgbPNmhtGANldfda3pM7pl102SbvHrVoTMBJgeEVh1hpeoDO8QBBifFV7cGhPvujudnmgyJQLelYvZaNg-hVkJN0N-OvgIcXqNZN08StmQ1pajJQ4vr71iut2JOaKh8_r7bMaT4bhb86xd1iPdBHwkAwmVwemsfb7TtXRQQY9EtSpKjAId6ZyjiPYI1bcL-ZKN4EjBEwmdr-nIPledlomc-N_o_FL18qM4wKmDgeKrBBsMlpUW7C-zf3cReStf1LAk04XT6Ec" alt="IELTS Masterclass" />
                  <h3 className="font-label-md text-label-md text-primary">IELTS Masterclass</h3>
                  <p className="text-caption font-caption text-on-surface-variant">Complete Guide &bull; Video</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Documents Section */}
        <section className="bg-surface-container-lowest py-24 border-y border-outline-variant">
          <div className="max-w-container-max mx-auto px-margin-desktop">
            <div className="flex justify-between items-end mb-stack-lg">
              <div className="space-y-2">
                <h2 className="font-headline-lg text-headline-lg text-primary">Ngữ Pháp Nổi Bật</h2>
                <p className="text-on-surface-variant font-body-md max-w-lg">Những bài học ngữ pháp được biên soạn kỹ lưỡng, cập nhật mới nhất cho lộ trình học tập của bạn.</p>
              </div>
              <Link to="/course" className="hidden md:flex flex-row items-center text-secondary font-label-md hover:underline">
                Xem tất cả <ArrowRight size={20} className="ml-1" />
              </Link>
            </div>
            
            <div className="bento-grid">
              {/* Grammar Bento Card */}
              <div className="col-span-12 lg:col-span-8 group relative overflow-hidden bg-primary rounded-3xl p-10 text-on-primary shadow-lg transition-all hover:shadow-2xl">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div className="max-w-md space-y-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-white font-label-md text-[12px] uppercase tracking-wider">Grammar Excellence</span>
                    <h3 className="font-headline-lg text-headline-lg">Lộ trình Ngữ pháp từ A đến Z</h3>
                    <p className="text-on-primary-container opacity-90 font-body-md">Hệ thống hóa toàn bộ kiến thức ngữ pháp tiếng Anh qua các ví dụ thực tiễn và bài tập củng cố sinh động.</p>
                    <div className="pt-4 flex gap-4">
                      <Link to="/grammar" className="bg-secondary text-white px-8 py-3 rounded-xl font-label-md hover:bg-secondary-container transition-colors inline-block">
                        Bắt đầu học ngay
                      </Link>
                      <button className="bg-white/10 text-white px-8 py-3 rounded-xl font-label-md hover:bg-white/20 transition-colors">
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                </div>
                <div className="absolute right-0 bottom-0 top-0 w-1/2 hidden lg:block overflow-hidden">
                  <img className="w-full h-full object-cover mix-blend-overlay opacity-60 transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSWet7YJiq6gcdWaTgAK536LoIij7qVmhLdwjgn8ZrX14q75wdXaVWBm-HV_f-97mH-gSu-bNVwWi5zE1tFBGDnf7LEQ6hIH306iLp1wECDUobJ46v98TrMZvpWJclMjRScqrm2qB3NpK6mluc5BlZn9GNrgE98Er35Nlate3vq7We86eAKT_EhsooA8acE3R5wdys9kier0S3q2V8vdf5BVBMoBlJLYH6zEBINU92kBWRkkuGquxZvZBg5u30hjFVBh9vSl-2jfl7" alt="Grammar Book" />
                </div>
              </div>

              {/* IELTS Bento Card */}
              <div className="col-span-12 md:col-span-6 lg:col-span-4 group bg-surface-container-high rounded-3xl p-8 border border-outline-variant hover:border-secondary transition-all">
                <div className="aspect-square rounded-2xl overflow-hidden mb-6">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn_5xLN8o5n5n2pfy6mMbGHQBfWnvyeooRoGyFR5MuT6qRDLNFXwlFQCXRi0MD5ok0st7-yhqIwCOZS6M0Qtb4MQoArsoJYkYndEfCBAxRg2xgykMlWCjKSh4LJAmH_BSWaKIGwIWLoMpEAWoFn_O0xnxHEmcWJpVhHcCv-qSBEHo2S3efcj0_l8jpPle8ZKTLCHlbTd2YEAqK5aTbe-_awVRlrLDCriMFhY6h7FiB03jZxF-3I0bkmbZU2a0VwUkxnFK7FYvX9xPD" alt="IELTS Tasks" />
                </div>
                <h3 className="font-headline-md text-headline-md text-primary mb-2">IELTS Writing Task 2</h3>
                <p className="text-on-surface-variant font-body-md mb-6">Bí quyết đạt Band 7.0+ với kho từ vựng Academic và cấu trúc câu ăn điểm.</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={18} className="text-secondary fill-current text-white" />
                    <span className="font-label-md text-label-md text-on-surface">Đã kiểm duyệt</span>
                  </div>
                  <span className="text-caption text-on-surface-variant">4.9/5 (1.2k đánh giá)</span>
                </div>
              </div>

              {/* Vocabulary Bento Card */}
              <div className="col-span-12 md:col-span-6 lg:col-span-4 bg-secondary-fixed rounded-3xl p-8 border border-secondary/20 hover:shadow-xl transition-all">
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 bg-on-secondary-fixed-variant/10 rounded-xl flex items-center justify-center mb-6">
                      <BookOpen size={24} className="text-on-secondary-fixed-variant" />
                    </div>
                    <h3 className="font-headline-md text-headline-md text-on-secondary-fixed mb-4">3000 Từ vựng Thông dụng</h3>
                    <p className="text-on-secondary-fixed-variant font-body-md">Danh sách từ vựng Oxford phân chia theo cấp độ A1 - C2, có đi kèm ví dụ và audio phát âm.</p>
                  </div>
                  <div className="mt-8">
                    <div className="w-full bg-on-secondary-fixed-variant/10 h-2 rounded-full overflow-hidden">
                      <div className="bg-secondary w-3/4 h-full rounded-full"></div>
                    </div>
                    <p className="text-caption font-caption mt-2 text-on-secondary-fixed-variant">Phổ biến: Top 5% tài liệu được tải nhiều nhất</p>
                  </div>
                </div>
              </div>

              {/* TOEIC Card */}
              <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-3xl p-8 border border-outline-variant flex flex-col md:flex-row gap-8 items-center hover:border-primary transition-all">
                <div className="w-full md:w-1/3 aspect-[4/3] rounded-2xl overflow-hidden bg-primary-fixed">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuADBMy2QGfOS2He5y3W3byHvRHUWAYlQcJlllwJBTWcD-V7RViqUsFND3luQvtrxQwN5kSgzedDTAOUrNJ7Y9l6W4T9lC92k-OVY7Ul21dhQ0lF1FsZtugWoNPpAdYHNJmjEOGcORdu6jbNdoJ4i6SoMdtD2mtR6WJ0Wy3o8-vcgfpqoTEtRwL_lbNGOZvneZqCsXqkjKX_UzjM_5Njp1bDUK2YlDak0f41fCN_z3TBjW2MleMlgK5BAFSV3JSos-yEIgXIHiFC5fqK" alt="TOEIC Test" />
                </div>
                <div className="w-full md:w-2/3 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant text-[10px] font-bold uppercase">Mới cập nhật</span>
                    <span className="px-2 py-0.5 rounded bg-error-container text-on-error-container text-[10px] font-bold uppercase">Hot</span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary">Chiến thuật TOEIC 990</h3>
                  <p className="text-on-surface-variant font-body-md">Tổng hợp các mẹo tránh bẫy trong Part 5, 6, 7 và bộ đề dự đoán sát thực tế nhất cho năm 2024.</p>
                  <div className="flex items-center gap-stack-md pt-2">
                    <div className="flex items-center gap-1">
                      <FileText size={18} className="text-outline" />
                      <span className="text-caption">450 Trang PDF</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Download size={18} className="text-outline" />
                      <span className="text-caption">12.5k Tải</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <Link to="/course" className="flex md:hidden mt-8 items-center text-secondary font-label-md hover:underline w-fit">
              Xem tất cả <ArrowRight size={20} className="ml-1" />
            </Link>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="max-w-container-max mx-auto px-margin-desktop py-24">
          <div className="bg-primary-container rounded-[2rem] p-12 lg:p-20 relative overflow-hidden text-center">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10 max-w-2xl mx-auto space-y-8">
              <h2 className="font-headline-lg text-headline-lg text-white">Bạn Đã Sẵn Sàng Bứt Phá?</h2>
              <p className="text-on-primary-container font-body-lg text-body-lg">Đăng ký nhận bài học ngữ pháp mới nhất và các tài liệu miễn phí hàng tuần qua email của bạn.</p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
                <input 
                  className="flex-grow px-6 py-4 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-secondary font-body-md" 
                  placeholder="Email của bạn" 
                  type="email" 
                  required
                />
                <button 
                  className="bg-secondary text-on-secondary px-8 py-4 rounded-xl font-label-md hover:shadow-xl transition-all whitespace-nowrap cursor-pointer" 
                  type="submit"
                >
                  Đăng ký ngay
                </button>
              </form>
              <p className="text-on-primary-container/60 text-caption font-caption">Chúng tôi cam kết không bao giờ gửi thư rác.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-secondary text-on-secondary rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 cursor-pointer">
        <Headset size={24} />
      </button>
    </div>
  );
}
