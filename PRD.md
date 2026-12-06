# Meadow Zoo — 產品需求文件（PRD）

> **專案名稱**：Meadow Zoo 官方品牌與季節毛絨玩具訂購網站  
> **品牌標語（Slogan）**：*A Friend for Every Season*  
> **文件狀態**：定稿（五大維度訪談皆已確認通過，已整合簡易購物車規格）  
> **技術棧限制**：純靜態標準 HTML5 + 外部共用 `style.css`（`:root` 變數 + CSS Grid + 基本 Flexbox + Media Queries）+ 外部共用 `script.js`（原生 Vanilla JavaScript / DOM API，含 `localStorage` 購物車暫存）

---

## 1. 專案目標與產品邊界（Project Goal & Scope）

### 1.1 專案背景與核心價值
`Meadow Zoo` 是一個以「動物與四季變化」為核心概念的毛絨玩具品牌（`Meadow` 代表草地與自然，`Zoo` 代表動物園）。本網站旨在打造一個像逛動物園般生動有趣、同時兼具溫暖療癒質感的線上空間，解決消費者在社群平台選購毛絨玩具時資訊零散的問題，協助訪客快速瀏覽各季節動物故事、透明掌握尺寸／材質／價格，並透過簡易購物車一次選購多款夥伴後順利完成線上預訂。

### 1.2 核心轉換路徑（Conversion Funnel）
- **主要 CTA（Primary CTA）**：首頁與商品頁的 **`Shop Now`**／**`Add to Cart`**／**`Order Now`** 按鈕，引導訪客將喜歡的多款商品加入簡易購物車繼續瀏覽，再由購物車點擊 **`Checkout`** 進入 `order.html` 提交線上訂購表單。
- **次要 CTA（Secondary CTA）**：首頁與訂購確認步驟中的 **`Contact Us`** 按鈕，導向品牌官方 Instagram（`@meadowzoo.official`），處理付款確認、客製疑問與後續客服。

### 1.3 第一版功能邊界（MVP Out of Scope）
第一版（MVP）支援**純前端簡易購物車（透過 `localStorage` 暫存）**，並明確**不包含**以下系統與功能：
- 會員註冊、登入與個人帳戶中心
- 跨裝置雲端購物車同步
- 線上金流串接（信用卡、LINE Pay、ATM 虛擬帳號自動對帳等）
- 後端資料庫儲存與訂單管理系統（OMS）或後台 CMS

### 1.4 量化成功指標（Success Metrics）
網站上線後之第一階段每月檢核標準：
| 指標項目 | 目標值（每月） |
| --- | --- |
| 全站總瀏覽量 | ≥ 100 次 |
| 商品介紹頁（`collections.html`）瀏覽量 | ≥ 50 次 |
| 官方 Instagram / 聯絡按鈕點擊數 | ≥ 10 次 |
| 線上訂購表單完成送出筆數 | ≥ 5 筆 |

---

## 2. 目標受眾與體驗策略（Target Audience）

### 2.1 受眾輪廓與購買情境
| 客群層級 | 人物輪廓 | 核心購買情境 | 預期單品價格帶 |
| --- | --- | --- | --- |
| **主要受眾** | 18～30 歲大學生與年輕上班族（重視外觀設計、材質質感與生活風格小物） | **日常療癒與收藏**：擺放於房間、床邊或辦公桌，並依季節更換動物夥伴 | NT\$ 400～1,000 |
| **次要受眾** | 尋找節慶或紀念日禮物的送禮買家 | **節日送禮**：生日、聖誕節、情人節挑選具季節意義且附禮物包裝的小禮物 | NT\$ 400～1,000 |

### 2.2 受眾痛點與對應網站解法
1. **尺寸不明確** → 商品卡片與詳情 Modal 明確標註實際尺寸（cm）。
2. **材質與觸感疑慮** → 每款商品直接標註布料材質（如 `Polyester Plush`、`Soft Plush`、`Short Plush`），並於 `about.html` 說明品質與手感特色。
3. **價格不透明** → 全系列公開單一明確售價（NT\$），不須私訊詢價。
4. **商品選擇不易** → `collections.html` 提供 `All / Spring / Summer / Autumn / Winter` 四季快速篩選與園區標籤。
5. **送禮配送時間焦慮** → 站內明示付款後出貨天數（2～3 工作天）與物流配送天數（1～3 工作天）。

### 2.3 雙語文案規範
- **英文**：導覽列標題、頁面主標／副標、季節分類標籤與行動按鈕（例如 `Shop Now`、`Add to Cart`、`Checkout`、`Order Now`、`New Collection`、`Seasonal Collection`、`About Us`、`Contact Us`、`Meet Your Friend`）。
- **繁體中文**：品牌敘事、商品簡介與角色小故事、尺寸／材質／價格說明、購物車操作提示、禮物包裝與配送須知、訂購表單標籤與提示文字。

---

## 3. 視覺風格與色彩調性（Vibe & Style）

### 3.1 核心色彩系統（寫入 `style.css` `:root` 變數）
採用「暖陽森林動物園」配色方案，呈現自然、溫暖且四季照片皆百搭的柔和視覺：

| 變數角色 | HEX 色票 | 視覺定位與應用範圍 |
| --- | --- | --- |
| **畫布底色（Canvas Background）** | `#FAF6F0` | 燕麥奶白：全站主要背景，營造柔軟布料與溫暖空間感，襯托商品攝影 |
| **品牌主色（Primary Brand）** | `#4A7C59` | 森林鼠尾草綠：用於主要標題、導覽列強調、季節標籤與自然棲地視覺 |
| **互動強調色（Accent / CTA）** | `#E87A5D` | 暖陽蜜桃橘：專用於 `Shop Now`、`Order Now` 等重點按鈕與限定徽章 |

> **實作輔助中性色建議**：為確保繁中內文與白色卡片層次清晰，可於 `:root` 搭配深褐黑文字色（如 `#2D2A26`）、卡片純白底色（`#FFFFFF`）與柔和邊框色（如 `#E6DFD3`），核心品牌視覺嚴格維持上述三色比例。

### 3.2 字體規劃
- **英文字體**：`Nunito`（圓潤柔和、具備親切與現代感，適合品牌標題與按鈕）
- **繁體中文字體**：`Noto Sans TC`（結構清晰易讀，確保台灣消費者流暢閱讀商品規格）

### 3.3 元件造型與動物園空間感規範
- **卡片造型**：軟萌大圓角設計，`border-radius: 16px`～`20px`，搭配柔和低對比陰影。
- **按鈕造型**：膠囊型完全圓角（`border-radius: 9999px`），搭配柔和陰影，觸控高度至少 `44px`。
- **動物園氛圍三要素**：
  1. **四季園區導覽（Seasonal Zones）**：將商品區分為 `Spring`、`Summer`、`Autumn`、`Winter` 四個季節園區，搭配簡潔季節標籤或小動物圖示。
  2. **卡片 Hover 微互動**：滑鼠移至商品卡片時，卡片輕微上浮、商品圖片微幅放大，動畫時間控制在輕快順暢範圍內（如 `0.25s ease`）。
  3. **適度自然裝飾**：在部分區塊點綴少量動物腳印、樹葉或小動物線條圖示，維持整體簡潔與 18～30 歲族群偏好的質感，避免過度低幼裝飾。

---

## 4. 網站地圖、各頁核心區塊與首發商品規格（Site Map & Content）

### 4.1 網站頁面地圖（4 大核心頁面 ＋ 全站共用簡易購物車）
不獨立拆出聯絡頁面或獨立購物車頁面，維持 4 頁極簡架構，將 Instagram 聯絡入口整合於 `index.html` 與 `order.html`，並於全站頂部導覽列嵌入**簡易購物車圖示與購物車彈窗（Cart Modal / Drawer）**，讓顧客在任何頁面皆能管理購物車並一鍵前往結帳。

#### （0）全站共用導覽列與簡易購物車（Global Header & Simple Cart）
- **導覽列 Cart Icon**：固定顯示於全站 `<header>` `<nav>` 區域，包含購物車圖示與即時總件數徽章（Cart Badge，顯示所有購物車品項之數量加總，重新整理頁面後仍由 `localStorage` 還原顯示）。
- **購物車管理彈窗（Cart Modal / Drawer）**：點擊 Cart Icon 開啟，採簡潔直覺的清單設計：
  - **空狀態**：顯示「購物車目前是空的」提示文字，以及引導選購的 **`Shop Now`**（前往 `collections.html`）按鈕。
  - **Cart Management 清單**：逐項顯示商品縮圖、名稱、單價（NT\$）、數量調整按鈕（**`-`** / **`+`**，減至 `0` 或點擊刪除即移除）、單品小計，以及 **`Remove`**（刪除商品）按鈕。
  - **即時金額試算（Cart Summary）**：自動加總顯示**商品小計**，並顯示配送運費規則提示（超商取貨 NT\$ 60／宅配 NT\$ 100，**商品小計滿 NT\$ 1,200 即享免運**；若未滿額可提示距離免運還差多少金額），以及可勾選／預覽「禮物包裝（+NT\$ 50）」或於結帳頁統一確認。
  - **`Checkout` 按鈕**：點擊後關閉彈窗並導向 `order.html`，將 `localStorage` 中的所有購物車商品直接帶入訂購流程。

#### （1）`index.html` — Home（首頁）
- **Hero 主視覺區**：展示品牌名稱 `Meadow Zoo`、Slogan `A Friend for Every Season`、首發季節視覺與主要 CTA 按鈕 `Shop Now`（導向 `collections.html`）。
- **Featured Friends（精選商品區）**：精選展示 3～4 款最新／熱門季節動物卡片（含圖片、名稱、季別、價格、檢視詳情 Modal、`Add to Cart` 與 `Order Now`）。
- **Seasonal Collection（四季園區導覽）**：以 Spring、Summer、Autumn、Winter 四個入口卡片呈現，點擊可跳轉至 `collections.html`（或搭配參數帶入對應季節篩選）。
- **Brand Story（品牌簡介與安心承諾）**：精簡傳達「四季動物陪伴」理念，並摘要三大購買安心點（透明尺寸、親膚材質、清楚配送時程）與 `About Us` 連結。
- **Instagram Contact Entry（`Contact Us` 聯絡入口）**：顯示官方帳號 `@meadowzoo.official` 與導向 Instagram 的按鈕。

#### （2）`collections.html` — Explore the Zoo（季節全系列商品頁）
- **頁面標頭與季節篩選列**：提供 **`All`**、**`Spring`**、**`Summer`**、**`Autumn`**、**`Winter`** 五個篩選按鈕，點擊後由 `script.js` 即時過濾顯示對應動物卡片。
- **商品卡片網格（Product Grid）**：每張卡片包含季節標籤、商品圖片、商品名稱、簡短介紹、尺寸（cm）、售價（NT\$），以及完整操作按鈕：點擊圖片／詳情按鈕開啟 **商品詳情 Modal**，點擊 **`Add to Cart`** 直接加入購物車並繼續瀏覽其他商品（即時更新導覽列數量與簡短加入提示），點擊 **`Order Now`** 則加入該商品並直接跳轉 `order.html`。
- **商品詳情彈出視窗（Product Detail Modal）**：
  - 關閉按鈕（`×`、點擊遮罩或 `Esc` 關閉）
  - 商品大圖、季節標籤、名稱、售價（NT\$）、實際尺寸（cm）、材質
  - **`Meet Your Friend` 專屬區塊**：展示該動物角色的個性與完整小故事
  - **`Add to Cart` 按鈕**：加入購物車並可選擇繼續逛逛，不離開當前頁面
  - **`Order Now` 按鈕**：快速加入該商品並跳轉至 `order.html?product=<id>`

#### （3）`about.html` — Our Story（品牌故事與品質配送說明頁）
- **Meadow Zoo Brand Story**：完整品牌理念——以自然草地與動物園為靈感，為日常帶來陪伴與小幸福。
- **Seasonal Design Concept**：春、夏、秋、冬四季動物角色企劃說明。
- **Materials, Size & Quality**：介紹 `Polyester Plush`、`Soft Plush`、`Short Plush` 的觸感特色、尺寸量測標準與品質把關說明。
- **Gift Wrapping & Shipping Info**：
  - 禮物包裝加購服務（+ NT\$ 50，含禮物盒、裝飾包裝與小卡片）
  - 配送方式與運費（7-ELEVEN／全家超商取貨 NT\$ 60、宅配到府 NT\$ 100；商品金額滿 NT\$ 1,200 免運）
  - 出貨與送達時間（確認付款後 2～3 個工作天內出貨，出貨後約 1～3 個工作天送達）

#### （4）`order.html` — Make a Friend（五步驟線上訂購頁）
採用清楚的五步驟引導結構，完整承接購物車帶入的多品項商品（亦相容單品 `Order Now` 直接進入）：
1. **Step 1｜Choose Your Friends（確認訂購商品清單）**：
   - **自動帶入購物車**：頁面載入時自動讀取 `localStorage` 購物車內所有商品（若透過 `?product=<id>` 進入則確保該商品已加入清單），逐筆顯示商品縮圖、名稱、單價、數量 **`-` / `+`** 調整、單品小計與 **`Remove`** 刪除按鈕。
   - **快速補加商品**：清單下方提供簡單的「加選其他季節夥伴」下拉選單與加入按鈕，方便顧客臨時追加第 2～3 款商品（或於購物車為空時直接挑選）。
2. **Step 2｜Enter Your Details**：
   - **必填欄位**：
     - 至少保留 1 項商品於訂購清單中
     - 收件人姓名
     - 聯絡電話
     - Email 或 Instagram 帳號（**二選一必填**，需於前端驗證至少填寫一項）
     - 配送方式（7-ELEVEN／全家超商取貨 / 宅配到府）
     - 收件地址或超商門市資訊
   - **選填欄位**：
     - 是否需要禮物包裝（核取方塊，勾選加收 NT\$ 50）
     - 訂單備註（例如指定小卡祝福語或配送時段需求）
3. **Step 3｜Review Your Order（即時自動試算）**：即時試算並顯示所有購物車商品加總明細：
   - 商品小計 = `Σ(各商品單價 × 各商品數量)`
   - 禮物包裝費 = 勾選時 `+ NT$ 50`，未勾選 `NT$ 0`
   - 運費 = 若**商品小計 ≥ NT\$ 1,200** 則為 **`NT$ 0`（免運）**；否則依配送方式加計 `NT$ 60`（超商取貨）或 `NT$ 100`（宅配到府）
   - 訂單總金額 = `商品小計 + 禮物包裝費 + 運費`
4. **Step 4｜Confirm Your Order**：點擊送出並通過前端表單驗證後，畫面顯示模擬訂單確認區塊（含系統生成之模擬訂單編號，如 `MZ-YYYYMMDD-XXXX`、逐筆商品明細、金額明細與收件資訊），清除 `localStorage` 購物車暫存（同步將導覽列徽章歸零，同時保留畫面上之確認摘要），並清楚標示「本頁面為前端訂購摘要展示，實際訂單與付款將透過官方 Instagram 確認」。
5. **Step 5｜Contact Meadow Zoo**：提供「**一鍵複製訂單資訊**」按鈕（含所有商品名稱與數量、金額明細與收件資料）與「**前往官方 Instagram（`@meadowzoo.official`）**」按鈕，引導消費者貼上訂單摘要完成付款與出貨確認。

---

### 4.2 首發 8 款季節商品規格表（Starter Catalog）

| Product ID (`?product=`) | 季節分類 | 商品名稱 | 角色故事與外觀特色 | 尺寸 | 材質 | 售價 |
| --- | --- | --- | --- | --- | --- | --- |
| `daisy-bunny` | Spring | **Daisy Bunny** | 戴著小雛菊裝飾的白色兔子，象徵春天的花朵與新的開始。 | 20 cm | Polyester Plush | NT\$ 680 |
| `mint-frog` | Spring | **Mint Frog** | 可愛的綠色小青蛙，喜歡探索雨後的花園。 | 18 cm | Soft Plush | NT\$ 590 |
| `sunny-seal` | Summer | **Sunny Seal** | 白色小海豹，喜歡陽光與海洋，搭配藍色夏日配件。 | 20 cm | Short Plush | NT\$ 650 |
| `coco-duck` | Summer | **Coco Duck** | 黃色小鴨，喜歡探索海邊，呈現活潑的夏日氣氛。 | 18 cm | Soft Plush | NT\$ 590 |
| `maple-fox` | Autumn | **Maple Fox** | 橘色小狐狸，喜歡收集楓葉及探索森林。 | 22 cm | Polyester Plush | NT\$ 790 |
| `hazel-hedgehog` | Autumn | **Hazel Hedgehog** | 棕色小刺蝟，喜歡躲在秋天的落葉下休息。 | 18 cm | Soft Plush | NT\$ 720 |
| `snowy-bear` | Winter | **Snowy Bear** | 白色北極熊，搭配紅色圍巾，帶來溫暖的冬季感。 | 22 cm | Soft Plush | NT\$ 890 |
| `frosty-penguin` | Winter | **Frosty Penguin** | 戴著淺藍色耳罩的小企鵝，象徵冬天的雪地。 | 20 cm | Polyester Plush | NT\$ 850 |

---

## 5. 技術規格與架構護欄（Technical Requirements & Guardrails）

### 5.1 檔案目錄結構
採用**根目錄扁平化結構**，所有網頁、共用樣式與共用腳本皆置於根目錄，圖片統一集中管理：

```text
meadow-zoo/
├── index.html
├── collections.html
├── about.html
├── order.html
├── style.css
├── script.js
└── images/
    ├── daisy-bunny.jpg
    ├── mint-frog.jpg
    ├── sunny-seal.jpg
    ├── coco-duck.jpg
    ├── maple-fox.jpg
    ├── hazel-hedgehog.jpg
    ├── snowy-bear.jpg
    └── frosty-penguin.jpg
```

### 5.2 相對路徑規範（Strict Relative Paths）
- 全站所有連結與資源引入**一律使用相對路徑**，**嚴禁使用 `/` 開頭的根相對路徑**（確保於本機直接開檔或任何子目錄靜態託管皆不會破圖或 404）。
- 各頁 `<head>` 引入共用樣式：`href="style.css"`
- 各頁 `<body>` 結尾引入共用腳本：`src="script.js"`
- 各頁共用 `<nav>` 導覽列連結：
  - `href="index.html"`（Home）
  - `href="collections.html"`（Explore the Zoo）
  - `href="about.html"`（Our Story）
  - `href="order.html"`（Make a Friend）
  - 全站共用 **Cart Icon 按鈕**（開啟當前頁面之 Cart Modal／Drawer，無獨立 `.html` 路徑）
- 跨頁選購與結帳連結規範：
  - 從購物車點擊 **`Checkout`**：以相對路徑跳轉 `href="order.html"`，並透過 `localStorage` 讀取購物車商品清單。
  - 從首頁或商品頁點擊特定商品之 **`Order Now`**：使用相對路徑傳遞 Query String，格式為 `order.html?product=<product-id>`（例如 `order.html?product=daisy-bunny`）。

### 5.3 HTML5 語意標籤規範
- 嚴格使用標準 HTML5 語意標籤組織文件結構：`<header>`、`<nav>`、`<main>`、`<section>`、`<article>`、`<footer>`。
- 表單輸入欄位必須正確綁定 `<label for="...">`，圖片須具備描述性 `alt` 屬性，商品詳情 Modal 與購物車 Modal／Drawer 具備基本 `aria-hidden`／焦點與鍵盤 `Escape` 關閉支援。

### 5.4 CSS 架構與 RWD 斷點規範（`style.css`）
- **單一共用樣式檔與 `:root` 變數**：全站四頁共用同一份 `style.css`，透過 `:root` 集中定義品牌 HEX 色票（`#FAF6F0`、`#4A7C59`、`#E87A5D`）與字體（`Nunito`、`Noto Sans TC`）。
- **CSS 排版技術（CSS Grid ＋ 基本 Flexbox 並用）**：
  - **CSS Grid**：主要用於商品網格（`product-grid`）、四季園區網格（`season-grid`）、品牌故事區塊（`about-grid`）、訂購頁面與表單區域（`order-layout-grid`、`form-grid`）等大型頁面區塊排版。
  - **Flexbox**：主要用於導覽列（`<nav>` / `.header-inner`）、品牌 Logo、購物車圖示（Cart Icon）、按鈕群組及小型元件的水平／垂直對齊（僅使用 `display: flex`、`align-items`、`justify-content`、`gap`、`flex-wrap` 等基本且易理解的寫法，避免複雜排版技巧）。
- **響應式斷點規格（Media Queries）**：

| 裝置區間 | Media Query 條件 | 排版與互動規格 |
| --- | --- | --- |
| **桌面版（Desktop）** | `min-width: 1024px` | 商品區域使用 **3～4 欄 CSS Grid**；導覽列與 Cart Icon 以基本 Flexbox 水平展開；Modal 與品牌說明區塊採多欄配置 |
| **平板版（Tablet）** | `768px` ～ `1023px` | 商品區域使用 **2 欄 CSS Grid**；版面留白適度縮減 |
| **手機版（Mobile）** | `max-width: 767px` | **強制單欄（`grid-template-columns: 1fr`）**：商品卡片、四季區塊、購物車清單列、Modal 內容與訂購表單皆為單欄排列；頂部導覽列連結收合為由 `script.js` 控制的**漢堡選單（Hamburger Menu）**，並保留清楚可點擊的 Cart Icon；所有按鈕與可點擊控制項（含 `+` / `-` / `Remove` / `Checkout`）高度**至少 `44px`**，確保足夠的觸控點擊尺寸 |

### 5.5 原生 JavaScript 功能規格（`script.js`）
所有頁面共用單一 `script.js`，以原生 Vanilla JavaScript（標準 DOM API）與事件委派（Event Delegation）處理四個頁面的互動功能，需先判斷當前頁面元素是否存在再綁定事件（避免跨頁報錯）：
1. **全站共用導覽列漢堡選單**：於手機版切換導覽列展開／收合狀態與 `aria-expanded`。
2. **簡易購物車核心模組（`localStorage` 持久化）**：
   - 使用固定鍵名（如 `meadowZooCart`）搭配 `JSON.stringify` / `JSON.parse`（含 `try/catch` 異常防護）儲存購物車陣列 `[{ id, quantity }]`，重新整理頁面或切換分頁後仍完整保留商品。
   - **Add to Cart**：將指定 `productId` 加入購物車（若已存在則數量 `+1`），寫入 `localStorage` 並即時更新導覽列 Cart Icon 數量徽章與提示訊息。
   - **Cart Icon & Cart Management Modal**：於全站四頁皆可點擊導覽列購物車圖示開啟彈窗，支援數量加減（`+` / `-`）、移除商品（`Remove`）、即時試算商品小計與滿 NT\$ 1,200 免運提示，並提供 **`Checkout`** 按鈕導向 `order.html`。
3. **`collections.html` 季節分類篩選**：點擊 `All / Spring / Summer / Autumn / Winter` 切換 active 樣式並過濾顯示商品卡片（亦支援從首頁帶入 `?season=spring` 等參數自動預選）。
4. **商品詳情 Modal（`index.html` / `collections.html`）**：維護首發 8 款商品結構化資料陣列，點擊卡片或詳情按鈕時動態填入圖片、尺寸、材質、價格與 `Meet Your Friend` 角色故事，並支援於 Modal 內點擊 **`Add to Cart`** 或 **`Order Now`**。
5. **`order.html` 訂購表單互動與多品項金額試算**：
   - 頁面載入時自動讀取 `localStorage` 購物車清單渲染至 Step 1（若網址帶有 `?product=<id>` 則先加入／選入該商品），並允許在 Step 1 直接調整數量、刪除或快速補加其他商品。
   - 監聽購物車清單變動、配送方式與「禮物包裝」勾選變化，即時自動計算所有品項加總之商品小計、運費（商品小計滿 NT\$ 1,200 免運判定）、包裝費（NT\$ 50）與訂單總金額。
   - 表單送出時執行前端驗證（包含「購物車不可為空」與「Email 與 Instagram 帳號至少填寫一項」之檢核）。
   - 驗證通過後生成模擬訂單編號、顯示完整多品項訂單確認摘要，清空 `localStorage` 購物車資料並歸零導覽列徽章，同時提供 `navigator.clipboard.writeText()` 一鍵複製訂單內容功能（附複製成功提示）。

### 5.6 明文禁止技術清單（Explicit Prohibitions）
本專案於開發與後續實作階段**嚴格禁止**使用以下任何技術與工具：
- 前端框架與函式庫：**Vue、React、Angular、Svelte、Next.js、Nuxt、jQuery**
- CSS 框架與預處理器：**Tailwind CSS、Bootstrap、Bulma、Sass/SCSS**
- 建置與打包工具：**Vite、Webpack、Parcel、Rollup、Node.js 前端建置管線**
- 後端與資料庫：**會員登入驗證系統、PHP、Express、Firebase、Supabase 或任何後端資料庫／線上金流 SDK**
