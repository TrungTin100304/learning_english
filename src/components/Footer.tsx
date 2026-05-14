import { Link } from 'react-router-dom';
import { Share2, Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary">
      <div className="flex flex-col md:flex-row justify-between items-start gap-stack-md py-12 px-margin-desktop max-w-container-max mx-auto">
        <div className="space-y-4 max-w-xs">
          <div className="font-headline-md text-headline-md font-bold text-on-primary">
            EnglishMastery
          </div>
          <p className="text-on-primary-container opacity-80 text-body-md font-body-md">
            Hệ sinh thái học tiếng Anh hiện đại dành riêng cho người Việt, hướng tới mục tiêu toàn cầu hóa kiến thức.
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-16">
          <div className="space-y-4">
            <h4 className="font-label-md text-label-md text-white">Về chúng tôi</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-on-primary-container opacity-80 hover:text-secondary-fixed hover:opacity-100 transition-opacity font-caption">
                  Đội ngũ giảng viên
                </Link>
              </li>
              <li>
                <Link to="/" className="text-on-primary-container opacity-80 hover:text-secondary-fixed hover:opacity-100 transition-opacity font-caption">
                  Tài liệu miễn phí
                </Link>
              </li>
              <li>
                <Link to="/" className="text-on-primary-container opacity-80 hover:text-secondary-fixed hover:opacity-100 transition-opacity font-caption">
                  Lộ trình học tập
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-label-md text-label-md text-white">Hỗ trợ</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-on-primary-container opacity-80 hover:text-secondary-fixed hover:opacity-100 transition-opacity font-caption">
                  Liên hệ hỗ trợ
                </Link>
              </li>
              <li>
                <Link to="/" className="text-on-primary-container opacity-80 hover:text-secondary-fixed hover:opacity-100 transition-opacity font-caption">
                  Chính sách bảo mật
                </Link>
              </li>
              <li>
                <Link to="/" className="text-on-primary-container opacity-80 hover:text-secondary-fixed hover:opacity-100 transition-opacity font-caption">
                  Điều khoản sử dụng
                </Link>
              </li>
            </ul>
          </div>
          <div className="hidden lg:block space-y-4">
            <h4 className="font-label-md text-label-md text-white">Mạng xã hội</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary-fixed hover:text-primary transition-colors">
                <Share2 size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary-fixed hover:text-primary transition-colors">
                <Star size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6">
        <div className="max-w-container-max mx-auto px-margin-desktop text-center text-caption font-caption text-on-primary-container opacity-60">
          © 2024 EnglishMastery Vietnamese Learning Hub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
