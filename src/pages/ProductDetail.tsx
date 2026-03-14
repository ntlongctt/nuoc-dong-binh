import React, { useState } from 'react';
import {
  ChevronRight,
  Star,
  Minus,
  Plus,
  ShoppingCart,
  Truck,
  ShieldCheck,
  ArrowRight,
  Beaker,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductDetail: React.FC = () => {
  const [quantity, setQuantity] = useState(1);

  const relatedProducts = [
    { id: 2, name: 'Thùng 24 Chai AquaPure 500ml', price: '95.000đ', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_NzN90Dmise_5Jb-wJrhyFrMikP23ANvOldmAVOmW2Pq2xmou4aNtL3oRkM-CzbW3Dss5Ei2k6lgVSI73-dZu_vDu-uT5DSc5SV8Wzx1g4Z8Z8zaI_7sCBj32P5ETUuhGAH8QZAw2mw85_qemJGeseP5_cEGpsz2CsmGqb9i6aoML1_Xh4ClQ0j4RsiMsJ0QG_Z5qXahI5doxGKLg_vEQmYSlkhyIAKkAX58HeegjOIl7zoAwYb_eXdfo0o8tNTugqoDMxllDQ6Q' },
    { id: 7, name: 'Bình Nước AquaPure 6L', price: '35.000đ', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuZOroaoBFnD_Jyx4lsfVIdX7qr3_965Og3h_2EVDedtuiN24diUIcSc6cJb_nOg7vc7jq3EQH0wo2q5N0zlC9pPwAG3eOGb6h6dOpAeAItPWxV1H0hISoQ4qN6YtxS2uUvcKp9UiU1Qd6OAhxDAimtyEOoov8zBeFJSSfuinuLVXUOSPnSGalt3oX7py0Oh-3fHuJ9ONADq0Ux2j79QeQt37LkA448uxcCWr06OTPGYo0R8X-dSSWNvQKmpMGLYOKnMW3vsiZtJs' },
    { id: 3, name: 'Thùng 24 Chai Mini 330ml', price: '80.000đ', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA92k_jlVRnmhXP_372aTrkpLa1jzw1xpvC0G-Py_tiat3YB9IL9KBIbjN3rJJgCJtfujsHZ5tVRR0X3J7g0IatcFEKwX7EnuCKgKyyFUmjYpfdly1vuHXAw5MVKe4P4elHILI9DOJPwqWJBqWSeuZ9xOeWBC03pRuwahhj8ncxRpaDiqK8n9142UszN_XnYCPfoPny6WnzgnDWPMUJwG3H7htA5oYYen6Sf3rAq9vS63aFBlCptzm5Opcf88387BGCh-H0i58qA1w' },
    { id: 6, name: 'Máy Bơm Nước Tự Động', price: '125.000đ', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuw_mH67YFSbYskQ37q7D6X9K7iLqesHyMC73RQVLv4jy6xEjV6gfrrn8OFGR8QDsAmIMjEp6NsuL4B9SXk6utb2wD_4y9eQ-cWRif-2VVDg54jtpvqLQBKMDvirxa3MSHXbIweN9RBXtl2BUC6L5numrEdxrIVHABAuZKU3abRTJIO0EN9OPOtSoGO4UVlkSyyRJjWVFLhx_dYVJk1LxgVM3EcmiTpAcTpB2l8WKXpTvS5EyP-8scf2Mk1YC23-XAab_egnqXzVg' },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-10 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
        <Link to="/" className="hover:text-primary">Trang chủ</Link>
        <ChevronRight className="size-4" />
        <Link to="/products" className="hover:text-primary">Nước uống đóng bình</Link>
        <ChevronRight className="size-4" />
        <span className="text-slate-900 dark:text-slate-100 font-medium">Bình AquaPure 19L</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Product Image Section */}
        <div className="space-y-4">
          <div className="aspect-square w-full rounded-2xl bg-white dark:bg-slate-800 overflow-hidden border border-slate-100 dark:border-slate-800 flex items-center justify-center p-8">
            <img
              className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaYvkhbSiudZObl0MZM1E0rl-pB64gPGUQARnnzu2L33CTfynjgGeovElf8Fm7Aif6Pj5rF3tzpe4N6d0yJsTxhJ57D36tKKeMCN4-IpWeqLQNG6nsUSgDG7jFVgaL7Kp62pcA2MtyFP6teelZtTQzl65mNnpvxyDLz81po6N4OA46qY4R7b2qo_PLFP2w-VmcKDP4Y3rvXlHkZXUFwpsxPNciE5Rd_iSpLzjsTogHD2KOFPTU5CByiaAWU-F7Xa2IFSQJizwgGLU"
              alt="AquaPure 19L"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[
              'https://lh3.googleusercontent.com/aida-public/AB6AXuAkYBg25VnuZmbXakVGwnXF20XQElleCMxDLGnYiYCNMuCUvFucode9fMdDdonGDxuBRi6n6m7DnzdaW0_R8aAdXwNkXlOmAuNC0j3dHjQehsMKgvnIDCDMekFnCjgwxdYM7tsev61UjKg8ROfEab9s1urV4eWx8KBipKyJUZ1gQegdbrTA3XLcPVTX7Tw7HIpNFEeo1F-2Hbai1_i0k_VDtCio51f6jrklaFfUcULpyWIGBkl5JG5raAj4GD_JQnNL4baaE7I9wl0',
              'https://lh3.googleusercontent.com/aida-public/AB6AXuA3TPaAqdJFU_v238HwbcR4APVYunlTXmY_uS-diXbWzSYf_u3bqQ9KTeVB6OP8imuSmxMhb68MrSbwMVh-CY7tgO2PUnBn-dUk5KNjOqfowYGbfOwvMXt2YBCq5b6sz96LqGJEf7yEnV0HNiSahp4NM_EDz5YfhSEX0Q4ldLlhmL9Phe9kjA2kQT1cGJe45KbjTn_cEfGU3P1AFBn-WBQ-YpihVAF2sU9ssSreQsJs3V6L-EpsBfjhRtkNvks4NTQP-EyPMKXfrUk',
              'https://lh3.googleusercontent.com/aida-public/AB6AXuAteVEcY-tPxSBSrmrOhzBo9uT3vRyItwXz6QApFAD90Hv3UdssCvyscatnDU_iMWeKHuO9B3_s4vO_4gHXyQverXsljd64xceicmMiBZJTiWfzMA9K9CuZeSAxFJbUOBW00iqn1Qx6km1kGDt4bNvW2LqdICkl-Z7ekOJY29Rzu0KffdBk45pke9ervrQuZ0NmS1UYABJxKyGzWvDqw8PslLYIZPnErmxFKJsyCtwO6Y92mHidoLIrzBm7PTGSShxeUv_dylAuW-I',
              'https://lh3.googleusercontent.com/aida-public/AB6AXuCPf71-vHqaVXnxFaJi3QVuTG26mgkiyK1KtBjTsBjlIKyk-SvukEpOinSmWKSFZnaNXPrOJze4L812j_jiTe1h1DMK_zY6oMdGnsxrGN9gIdQz1GjDZIlGzs9uvykdJ8o8T1YEvuiJKXndCd-lIhXqgMGAH64RrNP2bfVguV5q32UEV5tSTkZ8jfjNFjOcJI0ZROW2veL4kZm0TRx-KwYw0jA6McLOhxJM16UwcKUqa6va3Qd4B3Tj5YZFDSaA1j61A2UIutl0qPg'
            ].map((img, i) => (
              <div key={i} className={`aspect-square rounded-xl bg-white dark:bg-slate-800 border ${i === 0 ? 'border-primary border-2' : 'border-slate-100 dark:border-slate-800'} overflow-hidden p-2 relative`}>
                <img className={`w-full h-full object-contain ${i === 3 ? 'opacity-40' : ''}`} src={img} alt="detail" />
                {i === 3 && <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-slate-600">+3</div>}
              </div>
            ))}
          </div>
        </div>

        {/* Product Info Section */}
        <div className="flex flex-col gap-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider mb-3">Sản phẩm bán chạy</span>
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-slate-100 leading-tight">Bình Nước Tinh Khiết AquaPure 19L</h1>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex text-primary">
                {[...Array(4)].map((_, i) => <Star key={i} className="size-5 fill-primary" />)}
                <Star className="size-5" />
              </div>
              <span className="text-sm text-slate-500">(128 đánh giá) | Đã bán 2.5k</span>
            </div>
          </div>
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold text-primary">55.000đ</span>
            <span className="text-lg text-slate-400 line-through">65.000đ</span>
          </div>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Nước uống tinh khiết AquaPure được khai thác từ nguồn nước ngầm sâu trong lòng đất, qua hệ thống lọc RO tiêu chuẩn Hoa Kỳ và khử trùng bằng Ozone & Tia cực tím. Đảm bảo mang đến vị ngọt thanh khiết nhất cho gia đình bạn.
          </p>
          <div className="space-y-4 py-6 border-y border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-900 dark:text-slate-100">Số lượng</span>
              <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-white dark:hover:bg-slate-700 transition-all text-slate-900 dark:text-slate-100"
                >
                  <Minus className="size-5" />
                </button>
                <input
                  className="w-12 text-center bg-transparent border-none focus:ring-0 font-bold text-slate-900 dark:text-slate-100"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-white dark:hover:bg-slate-700 transition-all text-primary"
                >
                  <Plus className="size-5" />
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <button className="flex items-center justify-center gap-2 h-14 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary/5 transition-all">
              <ShoppingCart className="size-5" />
              Thêm vào giỏ
            </button>
            <button className="flex items-center justify-center gap-2 h-14 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all">
              Mua ngay
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-background-light dark:bg-slate-800/50">
              <Truck className="text-secondary size-6" />
              <div className="text-xs">
                <p className="font-bold text-slate-900 dark:text-slate-100">Giao nhanh 2h</p>
                <p className="text-slate-500">Nội thành TP.HCM</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-background-light dark:bg-slate-800/50">
              <ShieldCheck className="text-secondary size-6" />
              <div className="text-xs">
                <p className="font-bold text-slate-900 dark:text-slate-100">Đổi trả 7 ngày</p>
                <p className="text-slate-500">Miễn phí tận nơi</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Tabs */}
      <div className="mb-16">
        <div className="flex border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
          <button className="px-8 py-4 text-sm font-bold text-primary border-b-2 border-primary whitespace-nowrap">Mô tả sản phẩm</button>
          <button className="px-8 py-4 text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap">Thông số khoáng chất</button>
          <button className="px-8 py-4 text-sm font-medium text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap">Chứng nhận chất lượng</button>
        </div>
        <div className="py-10 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Năng lượng xanh từ thiên nhiên</h3>
            <p className="text-slate-600 dark:text-slate-400">
              Sản phẩm Bình AquaPure 19L được thiết kế đặc biệt cho văn phòng và hộ gia đình. Với vỏ bình làm từ nhựa PET thực phẩm cao cấp, không chứa BPA, đảm bảo an toàn tuyệt đối cho sức khỏe người tiêu dùng.
            </p>
            <ul className="space-y-4">
              {[
                'Lọc thẩm thấu ngược RO tiêu chuẩn quốc tế.',
                'Tiệt trùng bằng hệ thống tia cực tím tiên tiến.',
                'Thiết kế tay cầm tiện lợi, dễ dàng thay bình.'
              ].map((text, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-primary size-5 mt-0.5" />
                  <span className="text-slate-900 dark:text-slate-100">{text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 h-fit">
            <h4 className="font-bold text-secondary mb-4 flex items-center gap-2">
              <Beaker className="size-5" /> Chỉ số khoáng chất (mg/l)
            </h4>
            <div className="space-y-3">
              {[
                { label: 'TDS', value: '< 50' },
                { label: 'Canxi (Ca2+)', value: '1.5 - 2.5' },
                { label: 'Magie (Mg2+)', value: '0.8 - 1.2' },
                { label: 'Natri (Na+)', value: '2.0 - 4.0' },
                { label: 'pH', value: '7.0 - 7.5' }
              ].map((item, i, arr) => (
                <div key={i} className={`flex justify-between py-2 ${i !== arr.length - 1 ? 'border-b border-slate-50 dark:border-slate-700' : ''}`}>
                  <span className="text-sm text-slate-500">{item.label}</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="border-t border-slate-200 dark:border-slate-800 pt-16 mb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Sản phẩm liên quan</h2>
          <Link to="/products" className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
            Xem tất cả <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {relatedProducts.map(product => (
            <div key={product.id} className="group cursor-pointer">
              <div className="aspect-square rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 overflow-hidden p-6 mb-4 relative">
                <img className="w-full h-full object-contain group-hover:scale-110 transition-transform" src={product.img} alt={product.name} />
                <button className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  <Plus className="size-6" />
                </button>
              </div>
              <h4 className="font-bold text-sm mb-1 line-clamp-1 text-slate-900 dark:text-slate-100">{product.name}</h4>
              <p className="text-primary font-bold text-sm">{product.price}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
