/* ============================================
   ★ ワークアウトページ（workout.html）の設定
   金額・プラン・動画が変わったら、ここを書き換えるだけでOK
   ============================================ */
window.WORKOUT = {
  // パーソナル（2時間・1人あたりの料金。people 人以上のとき price 円）
  personal: {
    minutes: 120,
    tiers: [
      { people: 1, price: 11000 },
      { people: 2, price: 9000 },
      { people: 3, price: 8000 },
      { people: 4, price: 7000, orMore: true },
    ],
    farFee: 10000, // 東京都・神奈川県の外で開催するときの追加料金
    maxPeople: 20,
  },
  // チームオフェンス・チームディフェンス共通（sessions: 回数 / hours: 1回の時間）
  teamPlans: [
    { key: "single", short: "単発", name: "単発プラン", price: 55000, sessions: 1, hours: 3, note: "" },
    { key: "half", short: "半年", name: "半年プラン", price: 300000, sessions: 6, hours: 4, note: "月1回・午前2時間＋午後2時間" },
    { key: "year", short: "1年", name: "1年プラン", price: 550000, sessions: 12, hours: 4, note: "月1回・午前2時間＋午後2時間", best: true },
  ],
  // ページに載せる動画（id は YouTube の URL の v= のあと）
  videos: [
    { id: "2RSiomFGOQE", t: "ドライブに特化した選手のワークアウト｜with 館山洸騎" },
    { id: "_fbhCqKuiTo", t: "ポイントガードに必要なプレーに特化したワークアウト｜IBL所属/Abraham Wenas" },
  ],
  // 申し込みフォームの送信先（js/main.js の WEB3FORMS_KEY と同じもの）
  formKey: "a686375c-c0ff-4eaf-8555-fecc408c4bd2",
};
