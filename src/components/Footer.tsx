import React from 'react';
import { Link } from 'react-router-dom';
import { Droplet, Globe, Mail, Share2 } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-6 lg:px-40">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2 text-primary">
            <Droplet className="size-8" />
            <h2 className="text-white text-xl font-bold leading-tight">AquaPure</h2>
          </div>
          <p className="text-sm leading-relaxed">
            Sứ mệnh mang nguồn nước tinh khiết nhất đến từng hộ gia đình Việt Nam với dịch vụ tận tâm và tốc độ nhanh nhất.
          </p>
          <div className="flex gap-4">
            <a href="#" className="size-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
              <Globe className="size-5" />
            </a>
            <a href="#" className="size-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
              <Share2 className="size-5" />
            </a>
            <a href="#" className="size-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
              <Mail className="size-5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-lg">Về AquaPure</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li><Link to="#" className="hover:text-primary transition-colors">Câu chuyện thương hiệu</Link></li>
            <li><Link to="#" className="hover:text-primary transition-colors">Quy trình sản xuất</Link></li>
            <li><Link to="#" className="hover:text-primary transition-colors">Chứng nhận chất lượng</Link></li>
            <li><Link to="#" className="hover:text-primary transition-colors">Chính sách giao hàng</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-lg">Sản phẩm</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li><Link to="/products" className="hover:text-primary transition-colors">Bình 19L</Link></li>
            <li><Link to="/products" className="hover:text-primary transition-colors">Thùng nước đóng chai</Link></li>
            <li><Link to="/products" className="hover:text-primary transition-colors">Phụ kiện vòi nước</Link></li>
            <li><Link to="#" className="hover:text-primary transition-colors">Ưu đãi doanh nghiệp</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 text-lg">Đăng ký bản tin</h4>
          <p className="text-sm mb-4">Nhận thông tin khuyến mãi sớm nhất từ chúng tôi.</p>
          <div className="flex flex-col gap-3">
            <input
              className="bg-slate-800 border-none rounded-lg px-4 py-3 text-white placeholder:text-slate-500 focus:ring-1 focus:ring-primary text-sm"
              placeholder="Email của bạn"
              type="email"
            />
            <button className="bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary/90 transition-all text-sm">
              Đăng ký ngay
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
        <p>© 2024 AquaPure Vietnam. Tất cả quyền được bảo lưu.</p>
        <div className="flex gap-8">
          <Link to="#" className="hover:text-white">Chính sách bảo mật</Link>
          <Link to="#" className="hover:text-white">Điều khoản sử dụng</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
