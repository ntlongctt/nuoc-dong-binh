import React from 'react';
import {
  LayoutGrid,
  List,
  Calendar,
  ArrowRight,
  Heart,
  Droplet,
  BookOpen,
  Megaphone,
  Mail,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
  const posts = [
    {
      id: 1,
      title: 'Tại sao uống đủ 2 lít nước mỗi ngày lại cực kỳ quan trọng?',
      excerpt: 'Nước chiếm tới 70% cơ thể con người. Việc thiếu hụt nước có thể dẫn đến mệt mỏi, suy giảm trí nhớ và các vấn đề về da...',
      date: '24 Tháng 5, 2024',
      readTime: '5 phút đọc',
      category: 'Sức khỏe',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC15J3XuZtUg8Xoi0S4b_ORtk5w044YWEtukGzGMdJwGeW5p75ML0axedgw-WS3vCkuJE54K9HIC0-Ey7cRkjX9k68800TaLVZSW5spAzUxHjs9vbO0NXmbRF-9JmExXjff61UwppUiPsPItmx_pz4ONiew8F8rgD3YNWY1P6GhQPA34aVefrRB0YO-da5YvnmrMnGKQsPzUHWWkJrdO95Ks57e1kvoifl7eGUr4Q_4XdvcIuTbHraQG8VXRwl1uutKlOeAsFwacaA'
    },
    {
      id: 2,
      title: 'Phân biệt nước khoáng và nước tinh khiết: Lựa chọn nào tốt hơn?',
      excerpt: 'Mọi người thường nhầm lẫn giữa nước khoáng và nước tinh khiết. Cùng tìm hiểu sự khác biệt về thành phần và lợi ích của chúng...',
      date: '22 Tháng 5, 2024',
      readTime: '7 phút đọc',
      category: 'Lợi ích',
      color: 'bg-secondary',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCirQxdb9VD11CxUbN1AI9Qd_vi07nB7WdNU8RLTmxOpzn8iyorOGOS46B7AJE3GqlQsMi7e47FYBwp12HzLN4RyEEMQWjNCmJ6nLDAcWnrBfczKvVJhfkNkazGwghGcoeiYhWak6usOn37bfMSACbVo8yXClaUkVnMk9upgsefwtan1GOrzgKehP-ekuKitZQaCW_bUw9073coGh1GWSmH8nnjz1l-8uR-q3mKdyXdUu9b82CIdr1WlvusdBtVN5NFg-LYtizEOwk'
    },
    {
      id: 3,
      title: 'Hướng dẫn uống nước đúng cách khi tập luyện thể thao',
      excerpt: 'Uống nước quá nhiều hoặc quá ít trong lúc tập đều không tốt. Hãy lưu lại ngay lịch trình bổ sung nước khoa học này...',
      date: '20 Tháng 5, 2024',
      readTime: '4 phút đọc',
      category: 'Hướng dẫn',
      color: 'bg-green-500',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwqcHHOy7qa07fvDllMh3oqfJ2G4uDv2cl_yIU7AaY3poCYzVMK33raVz5SmCnmYX-eYbEMw5vpF22ZE7gp_1JOxBV5emUD7Dcwm88tMCkKTXBRyfhnPOupFailoqxSD-yOeC6RRF6AnE7SvCJIuXAZGCV_s42fNBXLX2puRJYrgIwdstG1QXrnZcB9bxCzH-wiYpvuO2kyxkHMEt0KV6aYhRpbF64EojV65U9G9v1sYB9Ln1pl6fWs3vD-p4e-y_kLUzZvLTTL6E'
    },
    {
      id: 4,
      title: 'Vai trò của nước trong việc hỗ trợ giảm cân hiệu quả',
      excerpt: 'Bạn có biết uống nước trước bữa ăn có thể giúp giảm lượng calo tiêu thụ? Tìm hiểu cơ chế đằng sau bí quyết đơn giản này...',
      date: '18 Tháng 5, 2024',
      readTime: '6 phút đọc',
      category: 'Sống khỏe',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA1tPws8gnijTF-V3GuInvXWHHobQZyn-cDiY6INXRGYcFyw3GAh9uBMXNCGY9UECr9W3U16uCyRfbcgZWifvsBZeVZ2z1iBBPLfHG3-g188C9PQ0HS4_2_8TgzzicMsswUNkk6fzJ_b4PDRJL7FkIrehwXWMkJ-sEor-7GTIpxbEafB1P0NClsh-wCHVTOTWvqqUFtsF-FiTd11cvWkm7hTKlA3FUpYFdTc6Ff8gwFStjod0Yd4nL1YHAKFY6KDRd8p7B23Yc4cyo'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Header */}
      <div className="w-full bg-primary/5 dark:bg-primary/10 py-12 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">Cẩm nang Sức khỏe & Nước</h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">Khám phá những kiến thức bổ ích về nước, cách duy trì thói quen uống nước đúng cách và bí quyết sống khỏe mỗi ngày.</p>
          <div className="mt-8 flex justify-center gap-2 text-sm font-medium">
            <Link to="/" className="text-slate-500 hover:text-primary transition-colors">Trang chủ</Link>
            <span className="text-slate-300">/</span>
            <span className="text-primary">Blog</span>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 md:px-10 py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Blog Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Bài viết mới nhất</h3>
              <div className="flex gap-2">
                <button className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm">
                  <LayoutGrid className="size-5" />
                </button>
                <button className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm">
                  <List className="size-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {posts.map(post => (
                <article key={post.id} className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group border border-slate-100 dark:border-slate-700">
                  <div className="relative h-56 overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={post.img} alt={post.title} />
                    <span className={`absolute top-4 left-4 ${post.color || 'bg-primary'} text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider`}>
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-slate-400 text-xs mb-3">
                      <Calendar className="size-3" />
                      <span>{post.date}</span>
                      <span className="mx-1">•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <Link to={`/blog/${post.id}`} className="text-xl font-bold mb-3 block group-hover:text-primary transition-colors leading-snug text-slate-900 dark:text-white">
                      {post.title}
                    </Link>
                    <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 mb-4">{post.excerpt}</p>
                    <Link to={`/blog/${post.id}`} className="inline-flex items-center text-primary font-bold text-sm group-hover:gap-2 transition-all">
                      Đọc tiếp <ArrowRight className="size-4 ml-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex justify-center items-center gap-2">
              <button className="w-10 h-10 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-700 transition-colors">
                <ChevronRight className="size-5 rotate-180" />
              </button>
              <button className="w-10 h-10 rounded-lg flex items-center justify-center bg-primary text-white font-bold">1</button>
              <button className="w-10 h-10 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-700 transition-colors">2</button>
              <button className="w-10 h-10 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-700 transition-colors">3</button>
              <button className="w-10 h-10 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-700 transition-colors">
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-80 space-y-10">
            {/* Categories */}
            <section>
              <h5 className="text-lg font-bold border-l-4 border-primary pl-4 mb-6 text-slate-900 dark:text-white">Chuyên mục</h5>
              <div className="space-y-2">
                {[
                  { name: 'Sức khỏe đời sống', count: 12, icon: Heart, color: 'text-primary' },
                  { name: 'Lợi ích của nước', count: 8, icon: Droplet, color: 'text-secondary' },
                  { name: 'Hướng dẫn sử dụng', count: 5, icon: BookOpen, color: 'text-green-500' },
                  { name: 'Tin tức sự kiện', count: 3, icon: Megaphone, color: 'text-amber-500' },
                ].map((cat, i) => (
                  <Link key={i} to="#" className="flex items-center justify-between p-3 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition-colors group">
                    <div className="flex items-center gap-3">
                      <cat.icon className={`${cat.color} size-5`} />
                      <span className="font-medium text-sm text-slate-700 dark:text-slate-200">{cat.name}</span>
                    </div>
                    <span className="text-xs text-slate-400 group-hover:text-primary">({cat.count.toString().padStart(2, '0')})</span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Popular Posts */}
            <section>
              <h5 className="text-lg font-bold border-l-4 border-primary pl-4 mb-6 text-slate-900 dark:text-white">Bài viết phổ biến</h5>
              <div className="space-y-6">
                {[
                  { title: 'Làm thế nào để duy trì thói quen uống nước?', date: '15 Tháng 5, 2024', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbSAHLRaCVG5ftObUjT_is_yUMkmqFsxwKukeZod_8mX6cMiFEadzYDdMKRJqH6-aFmz9ERdy4HZ5L8HLnDGc1oxDNa4zDjT7dPdghZ_fj4_H1VwrVKGhLTcXm5e758_Jjswy9VubKKEYh8bHZbpH7zdWh7bUcD6JwEC3tpRz6Mnii_RAietaqVUiFY1fj-GEaa7Ka_j_KvX7IFy38uXUdag0bR7wn_bM5Dw8qjcwqPRWFxrU3saGsZRCQ3eA0UfNcWoMxoMAuc3A' },
                  { title: 'Top 5 loại nước tốt nhất cho sức khỏe', date: '10 Tháng 5, 2024', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3h8aL7lKYfqRxMYnvAQ4fLartoUndPqA8yKl3tDInEDYr0EZ0eidJ3nuNMAZT2Ix2FnciQGJ-ngvUmUJghHKarntPJ129BRn7TyHyxarTQWP8rYUaZzBoWycoGOkpDjjtNaE659MJPOrwPSY4jFnzOZR0ULTcSPVIuTJlmu3alpCZ-Wr2axWh8qUxH938PebQsZ5jfCwbKWEP8qHyB1g8gl5eBAooK1GVCcnELIBLCu3e0DlLfJ1WvGt92EC34MCU-0OyUYGvQ2Y' },
                  { title: 'Nước detox: Lợi ích thực sự đằng sau xu hướng?', date: '05 Tháng 5, 2024', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBJUWwR_HLlPUni7TM9miDyEVxmBj27GV6ULTYgekmA9fDzfwtZHYo6sG5CXOvdd9JI3wNvwzC0lzFAVlpTkACxIB1EMHhDz4VNcOQ78p0cTykQrvJDuuehy8IHliv9iw2PL5aKjUPnOPeRHev6xaplVZAjnK2YOIcmKqWh1KG1Rk1O-CR-T1XHho4xeVmpwvqIqt4hj4EMZ8M0_iOZ24Cg-HZlxWzcDd5K4NJK_vXG0glF6U6rsigbA43ib162AAmhQbh-afL5qU' }
                ].map((post, i) => (
                  <Link key={i} to="#" className="flex gap-4 group">
                    <img className="w-16 h-16 rounded-lg object-cover flex-shrink-0" src={post.img} alt={post.title} />
                    <div>
                      <h6 className="text-sm font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2 text-slate-900 dark:text-white">{post.title}</h6>
                      <span className="text-xs text-slate-400">{post.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* CTA Sidebar */}
            <section className="bg-primary rounded-xl p-6 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h5 className="text-xl font-bold mb-3">Đăng ký nhận tin</h5>
                <p className="text-white/80 text-sm mb-4">Nhận những bí quyết sống khỏe và ưu đãi mới nhất từ AquaLife qua email của bạn.</p>
                <div className="space-y-2">
                  <input className="w-full px-4 py-2 rounded-lg bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:ring-0 outline-none border text-sm" placeholder="Email của bạn" type="email" />
                  <button className="w-full bg-white text-primary font-bold py-2 rounded-lg hover:bg-slate-100 transition-colors text-sm">Đăng ký ngay</button>
                </div>
              </div>
              <Mail className="absolute -bottom-4 -right-4 text-white/10 size-32 rotate-12" />
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Blog;
