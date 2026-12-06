# Meadow Zoo — 網站開發實作計畫（Implementation Plan）

> **依據文件**：[PRD.md](file:///Users/nguyenthao/.gemini/antigravity/scratch/meadow-zoo/PRD.md)  
> **技術架構**：標準 HTML5 ＋ 共用 `style.css`（`:root` 變數、CSS Grid、基本 Flexbox、基本 CSS 屬性、Media Queries）＋ 共用 `script.js`（原生 Vanilla JavaScript / DOM API ＋ `localStorage`）  
> **嚴格限制**：不使用 Vue、React、Next.js、Angular、Vite、Tailwind CSS 或其他前端框架、建置工具與後端／金流系統。

---

## 開發階段總覽

開發流程採「**先結構與視覺，後互動與資料**」的順序，拆分為以下 **6 個循序階段**：

1. **階段一**：專案目錄初始化與四頁 HTML5 語意骨架建置
2. **階段二**：全站視覺系統、CSS Grid／基本 Flexbox 排版與 RWD 響應式樣式（`style.css`）
3. **階段三**：商品主檔資料、漢堡選單、季節篩選與商品詳情 Modal（`script.js` 基礎互動）
4. **階段四**：簡易購物車系統與 `localStorage` 持久化（`script.js` 購物車核心）
5. **階段五**：`order.html` 五步驟訂購表單、金額即時試算與確認摘要（`script.js` 結帳流程）
6. **階段六**：架構護欄檢查、RWD 斷點與端到端功能驗收

---

## 階段一：專案目錄初始化與四頁 HTML5 語意骨架建置

**目標**：建立根目錄扁平化檔案結構，完成四個頁面的標準 HTML5 語意標籤與文案內容骨架，確保全站相對路徑正確串接。

### 預計建立／處理的檔案
- `index.html`
- `collections.html`
- `about.html`
- `order.html`
- `images/`（準備或對應 8 款商品圖檔路徑：`daisy-bunny.jpg`、`mint-frog.jpg`、`sunny-seal.jpg`、`coco-duck.jpg`、`maple-fox.jpg`、`hazel-hedgehog.jpg`、`snowy-bear.jpg`、`frosty-penguin.jpg`）

### 工作項目與對應功能
1. **共用 `<head>` 與相對路徑設定**：
   - 引入 Google Fonts（`Nunito` 與 `Noto Sans TC`）。
   - 全站四頁統一以相對路徑引入 `href="style.css"` 與 `src="script.js"`（禁止 `/` 開頭路徑）。
2. **共用 `<header>` / `<nav>` 與 `<footer>` 骨架**：
   - 放置品牌名稱 `Meadow Zoo`、四頁導覽連結（`index.html`、`collections.html`、`about.html`、`order.html`）、手機版漢堡選單按鈕，以及 **Cart Icon 與總件數徽章（Cart Badge）**。
   - 置入全站共用的 **Cart Modal / Drawer** 容器結構（空狀態提示、購物車商品列表容器、商品小計與免運提示區、`Checkout` 前往 `order.html` 按鈕）。
   - `<footer>` 放置品牌標語 *A Friend for Every Season*、版權文字與官方 Instagram（`@meadowzoo.official`）入口。
3. **四頁 `<main>` 語意區塊實作**：
   - **`index.html`**：`Hero` 主視覺（含 `Shop Now` CTA）、`Featured Friends` 精選商品卡片區、`Seasonal Collection` 四季入口卡（帶入 `?season=` 參數）、`Brand Story` 安心承諾摘要、`Contact Us` IG 導流區塊，以及共用 **Product Detail Modal** 骨架。
   - **`collections.html`**：頁面標頭、四季篩選按鈕列（`All` / `Spring` / `Summer` / `Autumn` / `Winter`）、商品卡片網格容器（標註圖片、名稱、季別、尺寸、材質、價格、`Add to Cart` 與 `Order Now`），以及 **Product Detail Modal** 骨架（含 `Meet Your Friend` 區塊）。
   - **`about.html`**：`Meadow Zoo Brand Story`、`Seasonal Design Concept`、`Materials, Size & Quality`（說明 `Polyester Plush` / `Soft Plush` / `Short Plush`），以及 `Gift Wrapping & Shipping Info`（禮物包裝 +NT\$ 50、超商 NT\$ 60／宅配 NT\$ 100、滿 NT\$ 1,200 免運、付款後 2～3 工作天出貨與 1～3 工作天送達）。
   - **`order.html`**：五步驟結構骨架：
     - Step 1：購物車商品清單容器 ＋ 快速加選商品下拉選單
     - Step 2：收件人資料表單（姓名、電話、Email、Instagram 帳號、配送方式、地址／門市，選填禮物包裝核取方塊與備註，皆綁定 `<label for="...">`）
     - Step 3：即時金額試算明細區（小計、禮物包裝費、運費、總金額）
     - Step 4：模擬訂單確認摘要顯示區（預設隱藏，送出驗證後展開）
     - Step 5：一鍵複製訂單按鈕 ＋ 官方 Instagram 聯絡按鈕

---

## 階段二：全站視覺系統、CSS Grid／基本 Flexbox 排版與 RWD 響應式樣式（`style.css`）

**目標**：在不使用任何前端與 CSS 框架的前提下，透過單一共用 `style.css` 的 `:root` 變數、CSS Grid（大型區塊）、基本易懂的 Flexbox（導覽列與小型元件對齊）與 Media Queries 完成「暖陽森林動物園」視覺風格與三段式 RWD 版面。

### 預計建立／修改的檔案
- `style.css`

### 工作項目與對應功能
1. **`:root` 設計變數定義**：
   - 鎖定三大核心 HEX 色票：`--color-bg: #FAF6F0`（燕麥奶白）、`--color-primary: #4A7C59`（森林鼠尾草綠）、`--color-accent: #E87A5D`（暖陽蜜桃橘）。
   - 定義輔助中性色（深色文字、卡片白底、柔和邊框）與字體變數（英文 `Nunito`、繁中 `Noto Sans TC`）。
2. **視覺元件與動物園氛圍樣式**：
   - **軟萌圓角與膠囊按鈕**：商品與內容卡片設定 `border-radius: 16px`～`20px` 與柔和陰影；所有主要／次要按鈕採用 `border-radius: 9999px` 膠囊圓角，最小高度 `44px`。
   - **Hover 微互動**：商品卡片滑鼠移入輕微上浮、商品圖片微幅放大（簡潔過渡動畫 `0.25s ease`）。
   - **四季標籤與適度自然裝飾**：設定 Spring / Summer / Autumn / Winter 視覺標籤樣式，並以簡潔腳印或樹葉分隔裝飾點綴版面。
3. **CSS Grid 與基本 Flexbox 混合排版**：
   - **CSS Grid（商品網格與大型頁面區塊）**：Hero 雙欄區塊、四季園區網格（`season-grid`）、商品卡片網格（`product-grid`）、`about.html` 區塊（`about-grid`）、`order.html` 主配置與表單區域（`order-layout-grid`、`form-grid`）及 Product Detail Modal 雙欄佈局。
   - **基本 Flexbox（導覽列與小型元件對齊）**：頂部 `.header-inner`、品牌 Logo、導覽連結列表（`.nav-list`）、購物車按鈕與徽章（`.cart-trigger`）、篩選列（`.filter-bar`）、卡片與 Modal 按鈕列、購物車金額列等，皆使用基本且易理解的 `display: flex`、`align-items`、`justify-content`、`gap`、`flex-wrap` 完成對齊，避免複雜屬性技巧。
4. **RWD 三段式 Media Queries**：
   - **桌面版（`min-width: 1024px`）**：商品區 3～4 欄 CSS Grid、導覽列與 Cart Icon 以基本 Flexbox 水平展開、Modal 與內容區多欄排列。
   - **平板版（`768px` ～ `1023px`）**：商品區 2 欄 CSS Grid，調整容器內距與按鈕自動換行（`flex-wrap`）。
   - **手機版（`max-width: 767px`）**：所有商品卡、四季區、購物車清單列、Modal 與表單強制單欄（`grid-template-columns: 1fr`）；導覽列連結收合為由 `script.js` 控制的漢堡選單（Hamburger Menu）並維持 Cart Icon 清楚可點擊；確保所有按鈕高度 `>= 44px` 以提供足夠的觸控點擊尺寸。

---

## 階段三：商品主檔資料、漢堡選單、季節篩選與商品詳情 Modal（`script.js` 第一階段）

**目標**：建立單一商品資料來源，並完成全站基礎 UI 互動（無購物車寫入邏輯，先確保瀏覽與檢視體驗流暢）。

### 預計修改的檔案
- `script.js`（搭配檢查 `index.html`、`collections.html` 對應 `data-*` 屬性或 DOM ID）

### 工作項目與對應功能
1. **首發 8 款商品結構化資料陣列**：
   - 定義 `daisy-bunny`、`mint-frog`、`sunny-seal`、`coco-duck`、`maple-fox`、`hazel-hedgehog`、`snowy-bear`、`frosty-penguin` 的完整欄位（`id`、`season`、`name`、`story`、`meetYourFriend`、`size`、`material`、`price`、`image`）。
2. **全站安全 DOM 初始化架構**：
   - 在 `DOMContentLoaded` 後先檢查目標元素是否存在再綁定事件，確保四個頁面共用同一支 `script.js` 不會發生 `null` 報錯。
3. **手機版漢堡選單控制**：
   - 監聽漢堡按鈕點擊事件，切換導覽列展開／收合 class 並同步更新 `aria-expanded`。
4. **`collections.html` 季節分類篩選**：
   - 綁定 `All / Spring / Summer / Autumn / Winter` 按鈕切換 active 狀態與動態篩選顯示商品卡片。
   - 解析網址 `?season=` 參數（例如由首頁點擊 Spring 園區卡片進入時，自動套用對應篩選）。
5. **商品詳情 Modal（`index.html` 與 `collections.html`）**：
   - 點擊商品卡片或詳情按鈕時，依 `productId` 填入大圖、季節標籤、名稱、價格、尺寸（cm）、材質與 `Meet Your Friend` 角色個性／故事。
   - 同步更新 Modal 內的 `Add to Cart`（綁定 `data-product-id`）與 `Order Now`（`href="order.html?product=<id>"`）。
   - 支援點擊 `×` 按鈕、背景遮罩或按下 `Escape` 鍵關閉 Modal。

---

## 階段四：簡易購物車系統與 `localStorage` 持久化（`script.js` 第二階段）

**目標**：完成全站共用的簡易購物車狀態管理，讓顧客在任一頁面都能加入商品、管理數量、即時試算小計並跨頁保留資料。

### 預計修改的檔案
- `script.js`（若需微調提示元素樣式，同步檢查 `style.css`）

### 工作項目與對應功能
1. **`localStorage` 讀寫封裝**：
   - 以固定鍵名 `meadowZooCart` 儲存陣列格式 `[{ id, quantity }]`，搭配 `JSON.stringify` / `JSON.parse` 與 `try/catch` 避免異常資料導致頁面中斷。
   - 頁面載入時立即讀取 `localStorage` 並更新全站導覽列 **Cart Icon 數量徽章**。
2. **`Add to Cart` 加入購物車流程**：
   - 透過事件委派處理商品卡片（`index.html`、`collections.html`）與 Product Detail Modal 內的 `Add to Cart` 點擊事件。
   - 若商品已存在則累加數量，否則新增項目並寫入 `localStorage`；加入後停留於原頁方便繼續選購，同時顯示簡短加入成功回饋提示。
3. **全站共用 Cart Modal / Drawer 管理介面**：
   - 點擊導覽列 Cart Icon 開啟購物車彈窗（支援 `×`、遮罩與 `Escape` 關閉）。
   - 依 `localStorage` 與商品主檔陣列動態渲染清單（縮圖、名稱、單價、`-` / `+` 數量按鈕、單品小計、`Remove` 刪除按鈕）。
   - 實作數量加減與刪除邏輯（數量減至 `0` 或按 `Remove` 即移出清單），同步更新 `localStorage`、徽章數量與彈窗內之**商品小計**及**滿 NT\$ 1,200 免運提示**。
   - 點擊彈窗內的 **`Checkout`** 按鈕跳轉至 `order.html`。

---

## 階段五：`order.html` 五步驟訂購流程、金額試算與確認摘要（`script.js` 第三階段）

**目標**：打通購物車結帳至 `order.html` 的完整前端五步驟流程，包含多品項清單管理、運費／包裝費試算、表單驗證與一鍵複製訂單。

### 預計修改的檔案
- `script.js`（搭配檢查 `order.html` 對應 DOM 結構）

### 工作項目與對應功能
1. **Step 1｜自動載入購物車與快速補加**：
   - 載入 `order.html` 時讀取 `localStorage` 購物車清單渲染 Step 1；若網址帶有 `?product=<id>`（經由 `Order Now` 快速進入），自動確保該商品加入購物車並渲染顯示。
   - 支援在 Step 1 直接使用 `+` / `-` / `Remove` 修改數量或刪除商品，並透過「快速補加商品」下拉選單與按鈕新增其他商品，所有異動皆同步寫回 `localStorage` 與導覽列徽章。
2. **Step 2 & Step 3｜即時自動計算明細**：
   - 監聽購物車清單變動、配送方式切換（7-ELEVEN／全家超商取貨 NT\$ 60 vs 宅配到府 NT\$ 100）與禮物包裝核取方塊（`+ NT$ 50`）。
   - 即時計算並更新畫面數值：
     - `商品小計 = Σ(單價 × 數量)`
     - `禮物包裝費 = 勾選時 50 / 未勾選 0`
     - `運費 = 商品小計 >= 1200 ? 0 : (超商 60 或 宅配 100)`
     - `訂單總金額 = 商品小計 + 禮物包裝費 + 運費`
3. **Step 4｜前端表單驗證與模擬訂單確認**：
   - 送出時驗證：購物車至少有 1 項商品、收件人姓名／電話／配送方式／地址或門市皆已填寫，且 **Email 或 Instagram 帳號至少填寫一項**；未通過時顯示明確錯誤提示。
   - 驗證通過後生成模擬訂單編號（`MZ-YYYYMMDD-XXXX`），於 Step 4 區塊顯示完整多品項明細、費用總計與收件資訊，並清除 `localStorage` 購物車資料與歸零導覽列徽章（保留畫面確認摘要）。
4. **Step 5｜一鍵複製訂單與 IG 聯絡導向**：
   - 組裝易讀的多品項純文字訂單摘要，綁定一鍵複製按鈕呼叫 `navigator.clipboard.writeText()` 並顯示複製成功訊息。
   - 保留導向官方 Instagram（`@meadowzoo.official`）按鈕完成後續人工確認與付款。

---

## 階段六：架構護欄檢查、RWD 斷點與端到端功能驗收

**目標**：在專案交付前全面檢查技術合規性、視覺斷點與跨頁操作流程。

### 驗收檢查清單
1. **技術護欄與相對路徑稽核**：
   - 確認全站僅有 `index.html`、`collections.html`、`about.html`、`order.html`、`style.css`、`script.js` 與 `images/`，完全不使用 Vue、React、Next.js、Angular、Vite、Tailwind CSS 或其他前端框架與建置工具。
   - 確認 `style.css` 使用單一共用檔與 `:root` 變數，正確區分 CSS Grid（商品網格與大型頁面區塊）與基本易懂的 Flexbox（導覽列、Logo、購物車圖示及小型元件對齊），並透過 Media Queries 實現 RWD。
   - 確認 `script.js` 使用原生 Vanilla JavaScript（DOM API）處理四頁互動、商品 Modal、Simple Cart、`localStorage`、商品數量與訂購金額計算。
   - 確認 HTML/CSS/JS 無任何 `/` 開頭絕對路徑，透過靜態預覽或本機開啟皆可正常切換頁面與載入資源。
2. **RWD 斷點與觸控檢視**：
   - 驗證 `1024px+`（3～4 欄）、`768px～1023px`（2 欄）、`<= 767px`（全站單欄＋漢堡選單＋按鈕高度 `>= 44px`）排版無橫向捲軸或破版。
3. **完整使用者流程測試**：
   - 流程 A：首頁 → 點擊季節入口至 `collections.html` → 篩選季節 → 開啟 `Meet Your Friend` Modal → 點擊 `Add to Cart` 2～3 款商品 → 重新整理頁面確認 `localStorage` 保留 → 開啟購物車加減數量與刪除 → 點擊 `Checkout` 至 `order.html` → 測試未滿 NT\$ 1,200 運費與滿 NT\$ 1,200 免運切換、禮物包裝加價、Email/IG 二選一驗證 → 送出並一鍵複製訂單摘要。
   - 流程 B：直接於卡片點擊 `Order Now`（`order.html?product=<id>`）→ 確認商品自動帶入 `order.html` 並可正常完成下單。
