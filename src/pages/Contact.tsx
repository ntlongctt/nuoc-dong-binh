import React from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="flex-grow">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:py-20">
        <div className="flex flex-col gap-4 text-center md:text-left">
          <span className="text-sm font-bold uppercase tracking-widest text-primary">Liên hệ</span>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white md:text-6xl">
            Chúng tôi luôn sẵn sàng <br /> <span className="text-primary">lắng nghe bạn.</span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            Bạn có câu hỏi hoặc ý tưởng tuyệt vời? Hãy để lại lời nhắn, đội ngũ chuyên gia của chúng tôi sẽ phản hồi trong vòng 24 giờ làm việc.
          </p>
        </div>

        {/* Info Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="group flex flex-col gap-4 rounded-2xl border border-primary/5 bg-white dark:bg-slate-900 p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <MapPin className="size-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Địa chỉ văn phòng</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">Tầng 12, Tòa nhà Innovation, Quận 1, TP. Hồ Chí Minh, Việt Nam</p>
            </div>
          </div>
          <div className="group flex flex-col gap-4 rounded-2xl border border-primary/5 bg-white dark:bg-slate-900 p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <Phone className="size-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Điện thoại hỗ trợ</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">Hotline: 1900 6789</p>
              <p className="text-slate-600 dark:text-slate-400">Di động: (+84) 912 345 678</p>
            </div>
          </div>
          <div className="group flex flex-col gap-4 rounded-2xl border border-primary/5 bg-white dark:bg-slate-900 p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <Mail className="size-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Email liên hệ</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">Hỗ trợ: support@brandconnect.vn</p>
              <p className="text-slate-600 dark:text-slate-400">Hợp tác: business@brandconnect.vn</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Form Container */}
          <div className="rounded-3xl bg-white dark:bg-slate-900 p-8 md:p-12 shadow-2xl shadow-slate-200/50 dark:shadow-none border border-primary/5">
            <h2 className="text-2xl font-bold mb-8 text-slate-900 dark:text-white">Gửi tin nhắn cho chúng tôi</h2>
            <form action="#" className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Họ và tên</label>
                  <input
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 p-4 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-slate-900 dark:text-white"
                    placeholder="Nguyễn Văn A"
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Địa chỉ Email</label>
                  <input
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 p-4 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-slate-900 dark:text-white"
                    placeholder="email@example.com"
                    type="email"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Chủ đề</label>
                <select className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 p-4 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-slate-900 dark:text-white">
                  <option>Hợp tác kinh doanh</option>
                  <option>Hỗ trợ kỹ thuật</option>
                  <option>Báo giá dịch vụ</option>
                  <option>Khác</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Nội dung tin nhắn</label>
                <textarea
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 p-4 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none text-slate-900 dark:text-white"
                  placeholder="Bạn muốn trao đổi điều gì..."
                  rows={5}
                ></textarea>
              </div>
              <button className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-4 text-lg font-bold text-white shadow-xl shadow-primary/30 hover:bg-primary/90 hover:-translate-y-1 transition-all" type="submit">
                <span>Gửi tin nhắn</span>
                <Send className="size-5" />
              </button>
            </form>
          </div>

          {/* Map Container */}
          <div className="relative h-[500px] lg:h-auto overflow-hidden rounded-3xl border border-primary/5 shadow-2xl">
            <div className="absolute inset-0 bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full w-full bg-cover bg-center"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCb9B8XXlmFycA3-4JEBzPY4xCrbxaYtC_HFrXr9aABGofOaqwcszKcQ7VLWly4emW_wckPD9l-82Gr3AgmRKXh0wlxg40ZjwHokb4Zlcbwq8xrqLfoPZ2Nf7yVbv6SyWrwrU8WZivuGtQq2bVqoTn_u_mESnX1CijMbb7jRs0Mtsx11ebw1_xoq4jwaxCAQ3lNYUOIqtXrT8QCG9bb7UCKNi0NkhLoLN5qFIkt3urvVkRuAQUtJD3RLmmAqPEUhAqVWt9mElqWWyI')" }}
              >
                <div className="absolute inset-0 bg-primary/10 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="flex flex-col items-center gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-2xl border border-primary/20 max-w-xs text-center">
                    <div className="h-12 w-12 flex items-center justify-center bg-primary rounded-full text-white animate-bounce">
                      <MapPin className="size-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">BrandConnect HQ</p>
                      <p className="text-xs text-slate-500 mt-1">123 Đường Lê Lợi, Bến Nghé, Quận 1</p>
                    </div>
                    <a className="text-xs font-bold text-primary hover:underline" href="#">Mở trong Google Maps</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
