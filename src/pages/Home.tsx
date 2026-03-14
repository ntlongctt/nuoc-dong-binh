import React from 'react';
import {
  ShieldCheck,
  Truck,
  Building2,
  Recycle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Star,
  Plus,
  CheckCircle2
} from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-secondary to-[#1a6585] py-20 lg:py-32">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-primary rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-white rounded-full blur-[100px] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full">
                <ShieldCheck className="text-primary size-4" />
                <span className="text-sm font-bold tracking-wide">CHỨNG NHẬN ISO 22000:2018</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
                Nước Tinh Khiết<br />
                <span className="text-primary italic">Cho Cuộc Sống</span><br />
                Khỏe Mạnh
              </h1>
              <p className="text-lg text-slate-100 max-w-lg leading-relaxed">
                Giải pháp nước uống đóng bình cao cấp với quy trình lọc 7 bước hiện đại, đảm bảo sự tinh khiết tuyệt đối và vị ngon ngọt tự nhiên cho gia đình bạn.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="bg-primary hover:bg-orange-600 px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary/30 transition-all flex items-center justify-center gap-2 text-white">
                  Đặt nước ngay
                  <ArrowRight className="size-5" />
                </button>
                <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 text-white">
                  Xem sản phẩm
                </button>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl scale-75"></div>
              <div
                className="w-full aspect-square bg-slate-200/20 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden shadow-2xl relative bg-cover bg-center"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCA_VEaJLDfUhDWZtUFmWTUgonkNNk8BMupWBY3D81B6RrHOMFLDfTu5V4BhxZh9HatwwSpEEpZ1R2hzU8mNXlIrTBC_dlzxHK4y65_EOxoSLrELS6YGRzMX5ixFnBF5jvPVcC9b4soK8moLlaOjTcGRHmcImyqw50YD9xU9y-m7KnLkH_u2dB1ziPedwttRuyL_I_mNiDDQhxT2CFV12bRiU-5os7BP-di0XO711vKhz7b19sEz4frpjI2mBEBoRgfdEU-BD9T8mU')" }}
              >
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur p-6 rounded-2xl shadow-xl flex items-center gap-4">
                  <div className="size-12 rounded-full bg-secondary flex items-center justify-center text-white">
                    <Truck className="size-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Giao hàng miễn phí</p>
                    <p className="text-lg font-black text-secondary leading-none">Chỉ trong 30 phút</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white" id="dich-vu">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h3 className="text-primary font-bold text-sm uppercase tracking-[0.3em] mb-4">Chúng tôi làm gì?</h3>
            <h2 className="text-4xl font-black text-slate-900 mb-6">Dịch vụ nước đóng bình toàn diện</h2>
            <p className="text-slate-500 text-lg">Tận tâm phục vụ sức khỏe cộng đồng bằng những sản phẩm nước uống tinh khiết đạt chuẩn quốc tế.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-background-light border border-slate-100 hover:border-primary/30 transition-all hover:shadow-2xl group">
              <div className="size-14 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-all">
                <Truck className="size-8" />
              </div>
              <h4 className="text-xl font-bold mb-3">Giao hàng tận nhà</h4>
              <p className="text-slate-500 leading-relaxed">Đội ngũ giao hàng chuyên nghiệp, thân thiện, sẵn sàng phục vụ quý khách tại mọi ngõ ngách trong thành phố.</p>
            </div>
            <div className="p-8 rounded-3xl bg-background-light border border-slate-100 hover:border-primary/30 transition-all hover:shadow-2xl group">
              <div className="size-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                <Building2 className="size-8" />
              </div>
              <h4 className="text-xl font-bold mb-3">Cung ứng doanh nghiệp</h4>
              <p className="text-slate-500 leading-relaxed">Giải pháp nước uống quy mô lớn cho văn phòng, nhà xưởng với ưu đãi chiết khấu và hóa đơn đầy đủ.</p>
            </div>
            <div className="p-8 rounded-3xl bg-background-light border border-slate-100 hover:border-primary/30 transition-all hover:shadow-2xl group">
              <div className="size-14 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-all">
                <Recycle className="size-8" />
              </div>
              <h4 className="text-xl font-bold mb-3">Chăm sóc khách hàng</h4>
              <p className="text-slate-500 leading-relaxed">Thu hồi vỏ bình, bảo trì máy nóng lạnh định kỳ hoàn toàn miễn phí cho khách hàng thân thiết.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background-light" id="san-pham">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h3 className="text-primary font-bold text-sm uppercase tracking-[0.3em] mb-4">Danh mục sản phẩm</h3>
              <h2 className="text-4xl font-black text-slate-900">Sản phẩm nổi bật</h2>
            </div>
            <div className="flex gap-2">
              <button className="size-12 rounded-full border border-slate-200 bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <ChevronLeft className="size-6" />
              </button>
              <button className="size-12 rounded-full border border-slate-200 bg-white flex items-center justify-center hover:bg-primary hover:text-white transition-all text-slate-900">
                <ChevronRight className="size-6" />
              </button>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { id: 1, name: 'Bình AquaPure 19L (Vòi)', price: '55.000đ', category: 'Nước tinh khiết gia đình', badge: 'Bán chạy', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqaIwz8_mt_OJip9mEjFHm9kQegpOgidEmLyfjJKd1VuCGSHY2pqr11nUPkMnoZ6jJz5NiztnuDBAjMVYjFBQniPD6r2NeTN1haoOWCHRMPC40v62rA8xZiDTrH8oEwZU48vIKCBQNyThabs8nf7R8BkTX9qdgX392KPgnfqJCF-7tOlLyzeKo7A02P46d4-vCXt3gXTO3ksqvY0qSpxVJmGbhTlSuj76K8Ypcq1sLhUMduLTS3Gz9Xzurtj1_02uxRJQt4PfM1z4' },
              { id: 2, name: 'Thùng AquaPure 350ml', price: '85.000đ', category: 'Thùng 24 chai tiện lợi', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxmUYtXqhDFUJ8eGJHT-yTseSMQOX-KbDTFBLWh0UPV1nKXwKw1mAujK9nzRPM7GX7I4Nrucmc6ZfctP7Lx1a-9TvTzMHCdxOMSA7blC0lEhvd9VhnZI4ZB63Gui-10ctxWsoLHFZH1jB_de5o0zavAbo3rSdfi9CDo7OO24jI9qZUijIHkp8Mdlrly4XImiQkIgBEv1YNfMI7jtHianwzEgT1lP5lzvuHmWRdDniOhFMiErdpkc428snE-NV1JTy7a2PCvI1_eR8' },
              { id: 3, name: 'Cây Nước Nóng Lạnh Pro', price: '2.450.000đ', category: 'Thiết kế sang trọng', badge: 'Mới', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDU69-Gcxa0wzkA55XJLLgrwJcKM4VrFacpbRNzZ1GBYwl_NzE9b5SnUXFFLX6QaHFDGnYJmM4S9GZ0MkLaA9HRRWfvhYx9PIcaDbbh36rtqiymn3-cMmDxZvDwIc-WmvAP36VCjLtmPMBTZX7Ndo4AHpn_qhU34ZlqmBesJCmstTL5yIBRl1DcXf8uslikMxoJm1hWd5zyvFgXS05fEJrWdfEmEJgholntKi9fgnESE6fgufAk-wNq6fjp3FZEcH1jUQQgAFki62c' },
              { id: 4, name: 'Lốc AquaPure 500ml', price: '32.000đ', category: 'Lốc 6 chai thể thao', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBsZ2NIcoU5uaBvtZHk6vKpEnThIGvqTqoh48lNbfV5RtrDVa34gr-ZAagfITB2J5QLM1zX98eB7jj0VOR7we_6doMEp1I4N-CwcSJAGCOUrdd0LR7rr6_z38BqSb9GZgmW-5YEipo2MjuUOHhr_YRTA2B-z23RJY8jtyb5ItaTV1k8kp8e9iKDwqs_in_2zrRXwMYFBC-ZA-2N4NYCwXgIWwE4aqmIc-zBM605A7qx2CrzMZ7H8QtfUwCGIEuaLFx1wgK5xkJdhSg' },
            ].map(product => (
              <div key={product.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 group shadow-sm hover:shadow-xl transition-all">
                <div className="aspect-square bg-slate-50 overflow-hidden relative">
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={product.img} alt={product.name} />
                  {product.badge && (
                    <span className={`absolute top-4 left-4 ${product.id === 3 ? 'bg-secondary' : 'bg-primary'} text-white text-[10px] font-black px-3 py-1 rounded-full uppercase`}>
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h5 className="font-bold text-lg mb-1">{product.name}</h5>
                  <p className="text-slate-400 text-sm mb-4">{product.category}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-secondary font-black text-xl">{product.price}</span>
                    <button className="size-10 rounded-xl bg-secondary/10 text-secondary hover:bg-secondary hover:text-white transition-all flex items-center justify-center">
                      <Plus className="size-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 size-48 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="relative grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-3xl overflow-hidden aspect-[4/5] bg-slate-100">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUQ8vyVqzGdRXikmRGg7YJ2yWqhy8jIeGf3awUUdztDMluc98ifHRH9njWdv_t0cJdT4R7umkocanCiqIYhnfn-RaRWEhpn2uu_cYOcCcHIqWaKc2hLLIzoX6FJ-4mJIKp9qADKfKSu7qcWsOVypJunCJBFkbaC3pXN-sKs4SjDp4lJsSvL_GCX52sHFIUT4OEXqzuf2ITJrLEv-j5FZLaUQy7M4FGTYB_Wi8QfdOeNvIYIVlLYFr1KpIigrqTeo6igOQ09xj4O_4" alt="Purification" />
                  </div>
                  <div className="rounded-3xl overflow-hidden aspect-square bg-slate-100">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBudwnrV1e0nutdlF_peqJhm0h7CiHvmEMmok3YWs3nZHRnxhqUSooDZjdrkhf0fOyGZPartzTPPmZ3Vt9zjKpuiKEdIZp_cfiLwBMbtrMencrCAwb85kIVbt0qa4KhX-O7X8XZcNgOwhKVX5krG4Ck5a-9sF1jRtzQ8G71oDSGBQXN7V4SER4cBRB4eXmXEdw62DRlzVAZ0856M-7ODFJee38GPEHFiv_AQ9IH3RTtY7dz_b7Qk6Cz6DqjgSEKj_Mr7kpAitLYA5s" alt="Healthy drinking" />
                  </div>
                </div>
                <div className="space-y-4 pt-12">
                  <div className="rounded-3xl overflow-hidden aspect-square bg-slate-100">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDR8o5bOOj-Vwn1V4l-mpT5_qHavJXis3BjKhOb4QAGrfalN7GkqWy16BmvyYbbRQLG7oKmsE9crsCAHgqtaU0KQZwYaeqX-isSe2JJVp7eqwW-rgSsnjQeVHaFZsvz9JEjPuGlYFFvHQiGFczq-pD3JiBaGxcrrcVq5kzf7-dcI-u-Xk1-jZLWgkIuK-qGnux6sriyja8GDZNJ_A9JgFPM9aFoc6iS5qfV7MatBoVnw3eKS6AqntQAFC0Se26QtHzvOaRRWZ0S8cI" alt="Family" />
                  </div>
                  <div className="rounded-3xl overflow-hidden aspect-[4/5] bg-slate-100">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXu0zLUALdcn-CmNQFtkwAw1swZadjANGBfZug5FscIAjmllgjT7LhPB3QgkTSDevOxbc9zvYhFasel4eo_8gPcSXoNHl2KQOw4hM_M2hlfOxKk_gTptN-dve6ZeGPMJCJS87gqLHF6O_9x_8LbL53vSDCkUlDz0ief73EnFUKXQ_8Mm9RBPMbHweyjflTdrbWzQKkGIrNy3HAtTKXMH6gYKti88nM0b5S-i2SMcU6If383kBX48msn8VRKkLHp8wO8S1TEHMr0QE" alt="Water pouring" />
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-secondary font-bold text-sm uppercase tracking-[0.3em] mb-4">Vì sao chọn chúng tôi?</h3>
              <h2 className="text-4xl font-black text-slate-900 mb-8 leading-tight">Lợi ích tuyệt vời khi sử dụng nước AquaPure</h2>
              <ul className="space-y-6">
                {[
                  { title: 'Hệ thống lọc R.O thẩm thấu ngược', desc: 'Loại bỏ 99.9% tạp chất, vi khuẩn và kim loại nặng độc hại trong nước.' },
                  { title: 'Tiêu chuẩn vệ sinh an toàn thực phẩm', desc: 'Sản xuất trong môi trường vô trùng, bình nước được khử khuẩn bằng tia cực tím.' },
                  { title: 'Giàu vi khoáng tự nhiên', desc: 'Bổ sung các khoáng chất thiết yếu có lợi cho sức khỏe như Kali, Magie, Canxi.' },
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="size-8 rounded-full bg-primary text-white flex-shrink-0 flex items-center justify-center">
                      <CheckCircle2 className="size-5" />
                    </div>
                    <div>
                      <h5 className="font-bold text-lg mb-1">{benefit.title}</h5>
                      <p className="text-slate-500">{benefit.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-10 p-6 bg-secondary/5 rounded-2xl border border-secondary/10 flex items-center gap-6">
                <div className="text-secondary">
                  <p className="text-4xl font-black">10K+</p>
                  <p className="text-sm font-bold opacity-70">Khách hàng tin dùng</p>
                </div>
                <div className="w-px h-12 bg-secondary/20"></div>
                <div className="text-secondary">
                  <p className="text-4xl font-black">24/7</p>
                  <p className="text-sm font-bold opacity-70">Hỗ trợ nhanh chóng</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-secondary" id="danh-gia">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">Khách hàng nói gì về AquaPure?</h2>
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="text-primary fill-primary size-5" />)}
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
              <p className="text-slate-100 italic mb-6 leading-relaxed">"Giao hàng rất nhanh, nhân viên lịch sự. Nước có vị ngọt thanh dễ uống, gia đình tôi đã dùng AquaPure hơn 2 năm nay."</p>
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-slate-200 overflow-hidden">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHkRG1gb1Vt5ItbQxjhoCl4DRGx6TOxVyrka84l9FU4FgVIP2pklusdmnrCaNNPUS2n2mNFFACQKN3DdCiTpU9ZJFfF89FdzNfriHqtjbBdSlceygKMVDjUcEXi_b4jL19IOUctnY3fWYnv0BDPpyfJEZ0Oy5TBYyHQc1tvJS_w6W6KXBozpU49eOYoHbe_bq4_kZT5f-fB2DsEQXnNAv2a2LnvVs9lbJlS89Yg5v5YFKum7eEx90AthE9AIFp9w8vPhAyccC1lps" alt="Customer" />
                </div>
                <div>
                  <p className="text-white font-bold">Chị Lan Hương</p>
                  <p className="text-white/60 text-sm">Quận 1, TP.HCM</p>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <p className="text-slate-600 italic mb-6 leading-relaxed">"Dịch vụ chuyên nghiệp nhất tôi từng sử dụng. Máy nước nóng lạnh được vệ sinh định kỳ rất kỹ, công ty tôi rất hài lòng."</p>
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-slate-200 overflow-hidden">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7OU-1VKh3AZZPbroDLT12Vz1p6hqD3UE0E8uQ9h3BwNROuHBjkySo4KgctLIb5v1OqwdNkXQVqrQo0m4oAgLBSaUpoIp0FkulgZmdF1ayFudb1XUSSSYm0tyWpv4Tq6gOGnwAScTg47LVcy-du0J5OnaOWF06C1K31T240uDNLd229FGouSEili3yup2qzqCQTvTz84ctLR3QsAuUeoHx_UMKkNopktyqPRFGE1FJgSXm659mbq6z0R24EiRy04SyTidoxQ8AoBU" alt="Customer" />
                </div>
                <div>
                  <p className="text-slate-900 font-bold">Anh Minh Tuấn</p>
                  <p className="text-slate-500 text-sm">Giám đốc Điều hành</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl border border-white/10">
              <p className="text-slate-100 italic mb-6 leading-relaxed">"Giá cả hợp lý, bình nước sạch sẽ không bị trầy xước. Việc đặt hàng qua Zalo rất tiện lợi và phản hồi siêu nhanh."</p>
              <div className="flex items-center gap-4">
                <div className="size-12 rounded-full bg-slate-200 overflow-hidden">
                  <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBm3qxistSB29-1Zp6_MUnkxZgIh7RrH_FHzuCEFXj2Rs5Ayi09gnAjD0aULvx4fdE2Tqc8lQOQw-HZ7Z9qII-ezPyqXxGUaSYw_9y1GSiEw0BjnCBHMO-U2w3EITfLZLa9AkKqdTB6CrP_XNPlZvet7oBrvUaMVVQ-QxPF1G07TkgFCeg3FcetVoDUuvH62JEmt8poMBu4o4Ac6jLjZa81q7p8zoy6KtyAlDmGdM03c8IwZkVom9AINYVMM3ACS79zvjhcLiQDiME" alt="Customer" />
                </div>
                <div>
                  <p className="text-white font-bold">Bác Thanh Hà</p>
                  <p className="text-white/60 text-sm">Nội trợ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
