import React from 'react';
import { ShoppingCart, Settings, Droplet, Beer, CupSoda } from 'lucide-react';
import { Link } from 'react-router-dom';

const Products: React.FC = () => {
  const products = [
    { id: 1, name: 'AquaPure Premium 19L', desc: 'Bình úp dùng cho máy nước nóng lạnh', price: '65.000đ', badge: 'Bán chạy', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxhtwVXy1ph01Yw71SiSf-JtH4RBSMdV7KDbLI7qil9959ho4Eew-wee-WoHsskUr6m1R7Z8pYMW8t7uzF5VtRm-WvGV6sXjZSy97nwpwB2W0fF04xGf1vrYL_EmfSuVj0USME78duym2Vww_0gQnJcqPXSccitmNn6nxz9HP5_GHOd7RFQSEBqstdJeO6rt1LNDpT2FRN-sUuSZ0XNvT31LJ_86uZsqLnonlkeF22hdjdYhMx5fbBeeMvU5tNKzBMRFJAyfaJd6U' },
    { id: 2, name: 'Thùng 24 Chai 500ml', desc: 'Tiện lợi cho gia đình và văn phòng', price: '95.000đ', oldPrice: '110.000đ', badge: 'Ưu đãi', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8LHufdPnN_XZO3_3rwhGzVAip09nKIgQxKEWV004RPnxA9W06hlMPLM5TjB83vwmADz3jMXkhrPduafOhQvpVMeoHaVQXPfmMciXXG_7kzwEnfnmxMgyEQn1v4m8TxpDhD2fRh8AvKBIqOCmpN8QnzX7VReL5MaXLwzIH-XydmsDHl0QVkLrvCZYW_sgCC_y0n9fLZgoV6uDKwIg7Y6u9sKqHnoTzgFAdPmL3qVro5hm7zD9eOM7m2i5JWRKowkcRsSDy035Em4M' },
    { id: 3, name: 'Thùng 24 Chai 350ml', desc: 'Thiết kế nhỏ gọn cho hội nghị và sự kiện', price: '85.000đ', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiDIcQGYEoF5EhjIvWtqM124GQAApwJ4tIUIfeXhg4KX9qQRmcCSupiZfFN-r06lIvEQ_9qBeC_vdcp1v5gaZWKR6hVJ-muHS40bXbj6TTjlaaxRMTPP2tIvFbf2cZEAxqsKTtflzM_p3f-P8-ZPcI4x4aPz1LhF4Y5Ake9iUpUBQ9uvG4w_2xDClRD_uAgYMIOz5wnDJ8zdwmpNxHrFjoJYdiq0NYJ-zVh6G9h1TaVqdtIa6NxX4oaBFeKISfxaWzEzlsdUIyI9s' },
    { id: 4, name: 'AquaPure 19L (Có Vòi)', desc: 'Tiện dụng không cần dùng máy nóng lạnh', price: '65.000đ', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNzh7Oz1M0jU1E-d1GZGJmQFqUV0p-CDAPSTEKbPVLqR6axR8UEYZFNq9q4-BpGvOSc6E8za4Xk6tL_yX9LTjpDtld9py8kDujoB14Gb8tPS6SUBsxnvBkc85rB7z1pFgJhqxP071ZFokPIz9tCFCa1oko11EUEjXn8eU3VDqmF4uaIPrwABVHOCCRRH6ppBxXHv3MIHt8LLGe1SWJcE80wWvO0e2YXWHAYMowruFt5EhWDWehXQAJOVMGAws28mHKWxrFw1Oqd7o' },
    { id: 5, name: 'Thùng 12 Chai 1.5L', desc: 'Phù hợp cho các chuyến dã ngoại', price: '105.000đ', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0rTe15bpnZFI8maLAY81hc5AVjviTW8SOWrDXydTHIMiJ_wXbyPKNfuPKHKIeLvgJbbqT72xGEv3IpaJjIXmmv6prUH9GlRMbCQca80DtBXh0eov4lrXJRmvpjRKbwg3sKFBMP99lsm3N0E31VLhDTMGIfQ2JtlWGImG9QAx_VsbZNsuDoA3LiEJQYHFKFw7XlfCRWLxwHjGKUxfBeKoDT_B5qm7_G5YqVdTuY-8Ew-Og8LtE0fC146J5ZpYgWxLJba0qSZXTSp0' },
    { id: 6, name: 'Vòi Hút Nước Điện Tử', desc: 'Sạc USB, dùng được cho mọi loại bình', price: '120.000đ', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNVJq1xMVBKh9II-nqBhe1KT-e0LRX6tU2ZfsCHxOKhDKuob_OKB6ipHxzFnL5O0PErpHmmkkfm8eyH77yGMjNd7kjVhesSR8bjc0r41_FXGXokmTTo_lKRO3i5leMBBRlFmxp4o1jISZLM7Toqq2lWeyAchF3bnZsIaX6adjiaBvwRFqqGhaYSGlPydMsVZbOHfjL5yTVpOTZ4BB9copjt2wu4nOwvKqAsQjkOi_HuwhMvUVMjcAAap97qHNY0Xtt0Ua1NMv_ivs' },
  ];

  return (
    <div className="flex-1 px-6 lg:px-40 py-8 bg-white dark:bg-background-dark">
      {/* Page Title Section */}
      <div className="mb-8">
        <h1 className="text-slate-900 dark:text-slate-100 text-4xl font-black leading-tight tracking-tight mb-2">Danh Mục Sản Phẩm</h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg font-normal">Nước uống tinh khiết từ thiên nhiên, giao hàng nhanh chóng trong 2h</p>
      </div>

      {/* Category Chips & Sorting */}
      <div className="flex flex-col gap-6 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-white px-6 font-medium text-sm transition-all shadow-lg shadow-primary/20">
              <span>Tất cả</span>
            </button>
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white border border-slate-200 dark:bg-slate-800 dark:border-slate-700 px-6 font-medium text-sm text-slate-600 dark:text-slate-300 hover:border-primary hover:text-primary transition-all">
              <span>Bình 19L</span>
              <Droplet className="size-4" />
            </button>
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white border border-slate-200 dark:bg-slate-800 dark:border-slate-700 px-6 font-medium text-sm text-slate-600 dark:text-slate-300 hover:border-primary hover:text-primary transition-all">
              <span>Thùng 500ml</span>
              <Beer className="size-4" />
            </button>
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white border border-slate-200 dark:bg-slate-800 dark:border-slate-700 px-6 font-medium text-sm text-slate-600 dark:text-slate-300 hover:border-primary hover:text-primary transition-all">
              <span>Thùng 350ml</span>
              <CupSoda className="size-4" />
            </button>
            <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white border border-slate-200 dark:bg-slate-800 dark:border-slate-700 px-6 font-medium text-sm text-slate-600 dark:text-slate-300 hover:border-primary hover:text-primary transition-all">
              <span>Phụ kiện</span>
              <Settings className="size-4" />
            </button>
          </div>

          <div className="w-full sm:w-auto">
            <div className="flex h-11 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 p-1">
              <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-4 bg-white dark:bg-slate-700 shadow-sm text-primary text-xs font-bold uppercase tracking-wider transition-all">
                <span className="truncate">Phổ biến</span>
                <input defaultChecked className="hidden" name="sort-options" type="radio" value="popular" />
              </label>
              <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-4 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider transition-all">
                <span className="truncate">Giá thấp</span>
                <input className="hidden" name="sort-options" type="radio" value="low-high" />
              </label>
              <label className="flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-4 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider transition-all">
                <span className="truncate">Giá cao</span>
                <input className="hidden" name="sort-options" type="radio" value="high-low" />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map(product => (
          <div key={product.id} className="group flex flex-col bg-white dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800 overflow-hidden hover:shadow-2xl hover:shadow-slate-200 dark:hover:shadow-none transition-all duration-300">
            <div className="relative w-full aspect-[4/5] bg-slate-50 dark:bg-slate-800 overflow-hidden">
              <div
                className="absolute inset-0 bg-center bg-no-repeat bg-cover transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${product.img}')` }}
              ></div>
              {product.badge && (
                <div className={`absolute top-3 left-3 ${product.badge === 'Bán chạy' ? 'bg-secondary' : 'bg-primary'} text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider`}>
                  {product.badge}
                </div>
              )}
            </div>
            <div className="p-5 flex flex-col flex-1">
              <Link to={`/product/${product.id}`} className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight mb-1 group-hover:text-primary transition-colors">
                {product.name}
              </Link>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-1">{product.desc}</p>
              <div className="mt-auto flex items-center justify-between">
                <div>
                  <span className="text-primary text-xl font-black">{product.price}</span>
                  {product.oldPrice && <span className="text-slate-400 line-through text-sm ml-2 font-medium">{product.oldPrice}</span>}
                </div>
                <button className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                  <ShoppingCart className="size-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination/Load More */}
      <div className="mt-16 flex flex-col items-center justify-center gap-4">
        <button className="bg-primary text-white px-10 py-4 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/25">
          Xem thêm sản phẩm
        </button>
        <p className="text-slate-400 text-sm">Hiển thị 6 trên 24 sản phẩm</p>
      </div>
    </div>
  );
};

export default Products;
