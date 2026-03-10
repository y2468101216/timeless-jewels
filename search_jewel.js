// 1. 準備你要搜尋的 Seed(種子碼) 陣列
const seeds = [
    10180, 11560, 14740, 17460, 18140, 22500, 22840, 56460,
    60020, 67800, 70260, 73180, 78700, 78860, 79880, 85000
];

const league = "Standard"; 

// 2. 使用泛用的 Elegant Hubris ID 建立種子碼陣列
const filters = seeds.map(seed => ({
    id: "explicit.stat_1087340003", 
    value: { min: seed, max: seed }
}));

// 3. 組合完整的 JSON 查詢結構
const queryPayload = {
    query: {
        stats: [
            {
                type: "count",
                value: { min: 1 },
                filters: filters
            }
        ],
        // ★ 關鍵新增：在這裡強制過濾征服者必須為 Caspiro ★
        filters: {
            misc_filters: {
                filters: {
                    timeless_jewel_conqueror: {
                        option: "caspiro"
                    }
                }
            }
        }
    }
};

// 4. 將 JSON 轉為字串，並進行 URL 編碼
const jsonString = JSON.stringify(queryPayload);
const tradeUrl = `https://www.pathofexile.com/trade/search/${league}?q=${encodeURIComponent(jsonString)}`;

console.log("請複製以下網址至瀏覽器開啟：\n");
console.log(tradeUrl);