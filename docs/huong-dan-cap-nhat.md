# Hướng dẫn cập nhật portfolio

Tài liệu cho chủ site (Devan). Site có hai ngôn ngữ: tiếng Anh ở `/` và `/cv/`, tiếng Việt ở `/vi/` và `/vi/cv/`. Hướng dẫn này bằng tiếng Việt để dễ dùng.

## 0. Hai ngôn ngữ

- Chữ tiếng Anh nằm trong `src/content/site.ts`, chữ tiếng Việt trong `src/content/vi.ts`. Hai file có **cùng cấu trúc**: mỗi khối (`hero`, `about`, `solutions`…) phải có đủ các mục như nhau. Nếu thêm/xoá một mục ở file này mà quên file kia, lệnh `npm run build` sẽ báo lỗi — đó là lớp bảo vệ, cứ sửa theo thông báo.
- Các nhãn giao diện (menu, nút, nhãn công cụ) nằm trong `src/content/i18n.ts` (`uiEn` cho tiếng Anh, `uiVi` cho tiếng Việt).
- Nút **EN | VI** trên đầu trang để người xem chuyển ngôn ngữ. Mỗi ngôn ngữ có file CV PDF riêng: `public/devan-cv.pdf` (tiếng Anh) và `public/devan-cv-vi.pdf` (tiếng Việt). Trang CV tiếng Việt còn hiển thị tên thật "Tuấn Trần" dưới chữ "Devan"; CV tiếng Anh và các trang khác chỉ "Devan".
- Các bảng minh họa (GA4, Google Ads, WooCommerce) giữ nguyên tiếng Anh vì mô phỏng giao diện thật của các công cụ đó.

## 1. Sửa nội dung: hai file song song

Gần như mọi chữ tiếng Anh nằm trong `src/content/site.ts`, chữ tiếng Việt trong `src/content/vi.ts` (cùng tên khối, thêm tiền tố `vi`, ví dụ `hero` ↔ `viHero`). Mở file, tìm đúng khối, sửa phần chữ trong dấu ngoặc kép, lưu lại. **Sửa cả hai file** để hai ngôn ngữ khớp nhau.

| Muốn sửa                                 | Khối trong `site.ts`                                 |
| ---------------------------------------- | ---------------------------------------------------- |
| Câu mở đầu trên ảnh Starry Night         | `hero` (`lead`, `highlight` là phần tô vàng, `tail`) |
| Chức danh, dòng trạng thái (open to work) | `site.role`, `site.status`                           |
| Thẻ "The short version"                  | `summary`                                            |
| Đoạn giới thiệu trong cửa sổ trình duyệt | `about`                                              |
| Giải pháp quảng cáo Cốc Cốc              | `solutions`                                          |
| Cách làm việc với khách hàng             | `workflow`                                           |
| GA4, Tag Manager, Google Ads             | `growth`                                             |
| WordPress và WooCommerce                 | `websites`                                           |
| Case study (Selected work), link PDF     | `work` (ảnh bìa trong `public/work/`)                |
| Hai công cụ (UTM, ước tính ngân sách)    | `tools`                                              |
| Kết quả, lời giới thiệu, sản phẩm mẫu    | `proof` (xem mục 3)                                  |
| Kỹ năng, chứng chỉ, học vấn, ngoại ngữ   | `credentials`                                        |
| CV                                       | `cv` (xem mục 4)                                     |
| Lời kêu gọi liên hệ cuối trang           | `contact`                                            |

Quy tắc nội dung (giữ nguyên, không ngoại lệ):

- Chỉ tên **Devan**, không đưa tên thật lên site. Liên hệ qua LinkedIn và email `tmt.economics@gmail.com` (sửa ở `site.email` trong `src/content/site.ts`); email hiện ở phần Contact, footer và CV.
- Tiếng Anh, viết hoa đầu câu, câu ngắn, không phóng đại.
- Không logo khách hàng. Tên khách hàng và case study chỉ có ở phần **Selected work** (bạn cung cấp, 12/2026): giữ nguyên số liệu như bạn đưa, giữ dòng ghi chú nhãn hiệu, không dùng logo, màu hay ảnh quảng cáo của GMAC.
- Không bịa số liệu. Số liệu minh họa trong các bảng mô phỏng luôn ghi "Sample".
- Chưa chắc thì để `TODO:` trong code, không đưa lên trang.

## 2. Việc còn chờ bạn xác nhận

Tìm chữ `TODO` trong `src/content/site.ts`. Hiện chỉ còn:

1. **Chứng chỉ**: thêm đơn vị cấp, năm và link xác minh (xem mục 3).

Đã chốt: không dùng Looker Studio (đã bỏ khỏi site và CV); phần WordPress không nêu tên công cụ dựng trang (block editor hay page builder).

## 3. Thêm bằng chứng (phần đang ẩn)

Phần "Results and references" tự hiện khi có ít nhất một mục, và tự ẩn khi trống.

```ts
export const proof = {
  title: "Results and references",
  results: [
    // Con số bạn chứng minh được, kèm bối cảnh: làm gì, ở đâu, khi nào.
    { value: "XX%", label: "What the number measures", context: "Kind of campaign, channel, quarter and year" },
  ],
  testimonials: [
    // Chỉ khi người đó đồng ý bằng văn bản. Không ghi tên công ty khách hàng.
    { quote: "…", name: "Person's name", role: "Their role" },
  ],
  samples: [
    // Sản phẩm công khai bạn được phép chia sẻ.
    { title: "Short title", kind: "WooCommerce store", text: "…", url: "https://…" },
  ],
};
```

(Ví dụ trên chỉ là khuôn mẫu cách điền, thay bằng thông tin thật của bạn.)

Chứng chỉ có thể thêm đơn vị cấp, năm và link xác minh; trang web và CV tự hiển thị:

```ts
{ name: "SEO Certificate", issuer: "Issuer name", year: "Year", url: "https://…" },
```

## 4. CV và file PDF

- Trang `/cv/` (tiếng Anh) và `/vi/cv/` (tiếng Việt) lấy dữ liệu từ `cv` và `credentials` trong `site.ts`/`vi.ts`.
- Hai file tải về `public/devan-cv.pdf` và `public/devan-cv-vi.pdf` được tạo từ hai trang đó. **Mỗi lần sửa nội dung hoặc bố cục CV, tạo lại cả hai PDF** (một lệnh tạo cả hai):

```bash
npm install
npx playwright install chromium   # lần đầu
NEXT_PUBLIC_SITE_URL=https://ten-mien-cua-ban npm run build
npx serve out -l 4173 &
node scripts/render-cv-pdf.mjs
```

Đặt `NEXT_PUBLIC_SITE_URL` để PDF in kèm địa chỉ website. Kiểm tra **cả hai PDF vẫn đúng 1 trang A4** trước khi commit (tiếng Việt dài hơn nên dễ tràn sang trang 2 — nếu tràn, rút gọn chữ hoặc giảm khoảng cách trong `.cv-head`/các mục).

## 5. Gửi bản phù hợp từng vị trí ứng tuyển

Cùng nội dung, khác câu mở đầu và thứ tự phần:

| Ứng tuyển vị trí                 | Gửi link                      |
| -------------------------------- | ----------------------------- |
| Account management, ad sales     | `/for/account-management/`    |
| Performance marketing, analytics | `/for/performance-marketing/` |
| WordPress, web                   | `/for/web/`                   |

Các trang này không hiện trên Google (noindex), chỉ ai có link mới xem. Thêm phiên bản mới: chép một khối trong `src/content/roles.ts`, đổi `slug`, `label`, `hero` và `order`.

## 6. Xem trước và đưa lên mạng

```bash
npm run dev            # xem khi đang sửa: http://localhost:3000
npm run lint           # kiểm tra lỗi
npm run build          # bản thật, ra thư mục out/
```

Đưa lên mạng (Vercel, miễn phí cho site cá nhân):

1. Vào vercel.com, đăng nhập bằng GitHub, chọn **Add New Project**, chọn repo này. Cấu hình build đã có sẵn trong `vercel.json`.
2. **Settings → Git → Production Branch**: đặt là `main`.
3. Có tên miền riêng: **Settings → Domains** để gắn, rồi **Settings → Environment Variables** thêm `NEXT_PUBLIC_SITE_URL` = `https://ten-mien-cua-ban`, sau đó deploy lại.
4. Mỗi lần merge vào `main`, Vercel tự đưa bản mới lên.

Cloudflare Pages cũng được: build command `npm run build`, output `out`.

## 7. Nhờ Claude Code sửa

Mở Claude Code trong repo và nói việc cần làm, ví dụ: "thêm chứng chỉ Google Ads Search, cấp năm 2026, link …" hoặc "đổi câu mở đầu thành …". Claude đọc `CLAUDE.md` để giữ đúng các quy tắc trên.
