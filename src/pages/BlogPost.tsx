import React from 'react';
import {
  ChevronRight,
  Eye,
  MessageCircle,
  Facebook,
  Twitter,
  Link2,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const BlogPost: React.FC = () => {
  return (
    <div className="flex-1 max-w-5xl mx-auto w-full px-4 md:px-10 py-8">
      {/* Breadcrumbs */}
      <nav className="flex text-sm text-slate-500 mb-6 gap-2 items-center">
        <Link className="hover:text-primary transition-colors" to="/">Trang chủ</Link>
        <ChevronRight className="size-4" />
        <Link className="hover:text-primary transition-colors" to="/blog">Thiết kế</Link>
        <ChevronRight className="size-4" />
        <span className="text-slate-900 dark:text-slate-100 font-medium">Chi tiết bài viết</span>
      </nav>

      {/* Article Header */}
      <article>
        <div className="mb-8">
          <div className="flex gap-2 mb-4">
            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">Thiết kế</span>
            <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full uppercase tracking-wider">Xu hướng</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-slate-100 leading-tight mb-6">
            Cách phối màu cam và xanh trong thiết kế hiện đại
          </h1>
          <div className="flex items-center justify-between border-y border-slate-200 dark:border-slate-800 py-6">
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full bg-cover bg-center border border-slate-200 dark:border-slate-700 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuDIxrGC_E6CdEXXS4hOjmMugzgGwBD-EPZx-g7YEiBFebuw0SWEGC6VYZhDRwmsltDpDu-T7y9APOjMbHIw9mJYFHx86Ngs3W08DGgp9V7yJLWPuZzp5_pVle09gogFCKTQ8x6nCa57BSMo1Zzmha8jD9kbDXBEtjyhB9OIbBqhZ77SNTJkLnehyGufnuZFbdRcOIrc4JgOWtn7iNz-deHCv7E6Vtw1WKCi4gOGzlN7ohO65M2-2hQkPZCdQJZA3YYy9vPbiiTRA5s')]"></div>
              <div>
                <p className="font-bold text-slate-900 dark:text-slate-100">Nguyễn Minh Anh</p>
                <p className="text-sm text-slate-500">Đăng ngày 15 Tháng 5, 2024 • 8 phút đọc</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex items-center gap-1 text-slate-500 text-sm">
                <Eye className="size-4" /> 1.2k
              </span>
              <span className="flex items-center gap-1 text-slate-500 text-sm">
                <MessageCircle className="size-4" /> 24
              </span>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="rounded-xl overflow-hidden mb-10 shadow-xl shadow-primary/5">
          <img
            alt="Color palette abstract"
            className="w-full h-auto object-cover aspect-video"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjA6IhqGx4G6pXHomhhszeZCTI0tBBpQ-gwMl53N0H0KeeZG8lUVRV0Z_58sTCTgxLGJv875fLs7whO7F-2UeIIduYoytz9SHZTYhimjfReeTdB9C11kGMQNO9kgw-h7I08oU91y3dILQcfW-SVDzqj4vH5qzDBAQd3aM6fuCSTLgd5AOPpF3_rPIv6xuyX8c9fextAOwm7Lxc4SyYVmb7yn6x2UYBqGBvUhm_NXjzqBNW0GA0BRb2klaImOZHe05gNZLHciBD0gA"
          />
          <p className="text-center text-sm text-slate-500 mt-4 italic">Sự kết hợp giữa tông nóng và lạnh tạo nên sự cân bằng thị giác hoàn hảo.</p>
        </div>

        {/* Content Body */}
        <div className="max-w-none text-lg leading-relaxed text-slate-700 dark:text-slate-300">
          <p className="mb-6 first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-3 first-letter:float-left">
            Màu sắc không chỉ đơn thuần là các yếu tố trang trí, chúng là ngôn ngữ thầm lặng của tâm hồn và cảm xúc. Trong thế giới thiết kế hiện đại, việc kết hợp màu cam (đại diện cho năng lượng, sự sáng tạo và nhiệt huyết) với màu xanh dương (biểu tượng của sự tin cậy, bình yên và chuyên nghiệp) đã tạo nên một xu hướng bùng nổ.
          </p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-10 mb-4 flex items-center gap-2">
            <span className="w-1 h-8 bg-primary rounded-full"></span> Tại sao cặp màu này lại hiệu quả?
          </h2>
          <p className="mb-6">
            Theo vòng tròn màu sắc, cam và xanh dương là hai màu đối diện nhau trực tiếp. Điều này tạo ra độ tương phản tối đa. Khi đặt cạnh nhau, chúng làm nổi bật lẫn nhau mà không gây cảm giác khó chịu nếu được sử dụng đúng tỷ lệ. Màu cam "sưởi ấm" không gian lạnh lẽo của màu xanh, trong khi màu xanh giữ cho màu cam không trở nên quá áp đảo.
          </p>
          <div className="bg-primary/5 border-l-4 border-primary p-6 my-8 rounded-r-lg italic border-primary">
            "Sự hài hòa không nằm ở sự đồng điệu, mà nằm ở cách các yếu tố khác biệt bổ trợ cho nhau một cách tinh tế."
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-10 mb-4 flex items-center gap-2">
            <span className="w-1 h-8 bg-secondary rounded-full"></span> Ứng dụng trong giao diện người dùng (UI/UX)
          </h2>
          <p className="mb-6">
            Trong thiết kế web và ứng dụng di động, các nhà thiết kế thường sử dụng màu xanh cho các thành phần nền chính để tạo cảm giác ổn định. Màu cam được dành riêng cho các nút Call-to-Action (CTA) hoặc các thông báo quan trọng vì khả năng thu hút sự chú ý cực kỳ cao của nó.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-10">
            <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800">
              <img alt="Modern UI design" className="w-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpy8jcVJCqMy-CXL2RjFJeNolzKNjUFTKCY5MdXPKhkBJ3SMlj-fp_0dgvXtySThmfRKYzbr7Fr_ZDbfcl3F2pEjQr9zlyoSzYTm7r5ylJ21L8PdROAwi8w5A-p4Decdomvn-yrL6oF8gwYss0-mfZvP3VILNaroNwIcX-UYxAT6iI94DamaqR37cW0IUEebeIDG7SFnwl8ir6E1bnFBqS1tbpXcsnOI6xHd9tDzq3W8i_GjwYFJOq-9c3U2tjkY2yXO9U4LfYsbc" />
            </div>
            <div className="rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800">
              <img alt="Workspace inspiration" className="w-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoNT2lTwjqTnT3rfFWx-Zwk_bF80EDbnB5KC-3uzgBplA5dqKx2cIWJD6Lv76KueGAix5sOUxdGqIGTKmo-LsZmOuxBcEeLygqFBjnfhAydSPfTAdKOVG9it9JLm324s78FyOwCQ9VUr05xFGlm2XEP_YuuXdwE8OWCEzs74UawzCB9S5-e73vQ6suQ3lld5wol9JaFskZ6o_WnELVsfFmFoS1b20EKR44FmndlNeWPAuaDwdG4EA6blRK14lQj-18Kn1HKg1Sq10" />
            </div>
          </div>
          <p className="mb-6">
            Để thành công với cặp màu này, hãy nhớ quy tắc 60-30-10: 60% màu trung tính (trắng, xám), 30% màu xanh và 10% điểm xuyết màu cam rực rỡ.
          </p>
        </div>

        {/* Tags & Social Share */}
        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2">
            {['#DesignTrends', '#ColorPalette', '#UIUX'].map(tag => (
              <span key={tag} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer text-slate-700 dark:text-slate-300">{tag}</span>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-500 uppercase tracking-widest">Chia sẻ:</span>
            <div className="flex gap-2">
              <button className="size-8 rounded-full bg-blue-600 text-white flex items-center justify-center hover:opacity-80 transition-opacity">
                <Facebook className="size-4" />
              </button>
              <button className="size-8 rounded-full bg-sky-400 text-white flex items-center justify-center hover:opacity-80 transition-opacity">
                <Twitter className="size-4" />
              </button>
              <button className="size-8 rounded-full bg-slate-900 text-white flex items-center justify-center hover:opacity-80 transition-opacity">
                <Link2 className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      <section className="mt-24 mb-12">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Bài viết liên quan</h3>
          <Link className="text-primary font-bold flex items-center gap-1 hover:underline" to="/blog">
            Xem tất cả <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Typography: Nghệ thuật của những con chữ trong năm 2024', cat: 'Thị giác', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdyu2-aD7kLL6CxQ-Uo4SS0t65MABa7V0SLZRFOfnI5dANCSMTbadjcWbKanAMJELRDxXoMihke-8wGtZTkyDMLD0-TawRZ7X9_MrnPKvmYMWYzA99-jfh7DgL_quBFQ53uA8lWm8Fl15R7n9IZ7xUZcdE2DvQwmLNqPcPBsuYxVOh47iS9_coDdab9h7quWqN9TKd7KN6hrSUxIAPrYzWOumSrFF3Y0vOxCAtviJmcJkA4G22G3N7DkhhkZFeknhxLBbbBvZ2Tt8' },
            { title: '5 Plugin Figma giúp quản lý hệ thống màu sắc hiệu quả', cat: 'Công cụ', color: 'text-secondary', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtOPKxQoBhsHY0R_eYUFtK33aWetaZWFvUNHwmvToDglhwnkBvNpEAOHMtrPBVQpzIlxpAXGy-XyUJkLGo5AOPvM-FWk7JeJsqCEj2Xw8jLjiweDhKuqHIoUx3dhqd8NhzssfXaR9TqwxE1SXzC9jX80AEg973YrsYX0qcXnFpexc50YzzirgsDfoULHb20FOhNuORRNa5FQj0L0jebZzrjIPk_R9Cwn6Gjqm7dCyHd7T4V1owT1lwNuIeR3CV_OJuB-Qi_yKDpHk' },
            { title: 'Tối giản hóa phong cách thiết kế không gian làm việc', cat: 'Cảm hứng', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYAtc4quWRT2A4bfi7vZpA9BQXkxBvgwIiRJuXln-eLa3xbKxVyYSXk869049FTcwsv6o8SZ3pX2inURD8SfZS3ZigFzNLHnlfYYtBIkoYNdGXkjZBG8xcOyXVOkxqlTKwim3ntd1JVRCQg0dFZMY-Vb9aGJR9yV8DLAojEDylV-bV3u2KgdYw32aeRd0i6RmD8DeEEZ4_cW5-dt_ngZXHP-StmB9FMvDD7ClmoritoSyoG3kald85t5oSwqfLLmUHKhpmfwlG8y0' }
          ].map((post, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[4/3] rounded-lg overflow-hidden mb-4 border border-slate-200 dark:border-slate-800">
                <img alt="Related post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={post.img} />
              </div>
              <span className={`text-xs font-bold ${post.color || 'text-primary'} uppercase mb-2 block`}>{post.cat}</span>
              <h4 className="font-bold text-slate-900 dark:text-slate-100 group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
