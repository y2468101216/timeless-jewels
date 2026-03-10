// 1. 準備你要搜尋的 Seed(種子碼) 陣列
const seeds = [
    10180, 11560, 14740, 17460, 18140, 22500, 22840, 56460,
    60020, 67800, 70260, 73180, 78700, 78860, 79880, 85000
];

const league = "Standard"; 

// 2. 使用 Elegant Hubris Caspiro 的 pseudo stat ID 建立種子碼陣列
const filters = seeds.map(seed => ({
    id: "explicit.pseudo_timeless_jewel_caspiro",
    value: { min: seed, max: seed }
}));

// 3. 組合完整的 JSON 查詢結構
const queryPayload = {
    query: {
        status: {
            option: "online"
        },
        stats: [
            {
                type: "count",
                value: { min: 1 },
                filters: filters,
                disabled: false
            }
        ]
    },
    sort: {
        price: "asc"
    }
};

// 4. 將 JSON 轉為字串，並進行 URL 編碼
const jsonString = JSON.stringify(queryPayload);
const tradeUrl = `https://www.pathofexile.com/trade/search/${league}?q=${encodeURIComponent(jsonString)}`;

console.log("請複製以下網址至瀏覽器開啟：\n");
console.log(tradeUrl);