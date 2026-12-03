// 部署前填入 Supabase 專案資料（Project Settings → API）
// anon key 本來就是公開金鑰，放在前端是安全的；絕對不要放 service_role key
export const SUPABASE_URL = 'https://ypwzspcevhzrwnrnrjdx.supabase.co';   // 專案 showtech-match
export const SUPABASE_ANON_KEY = 'sb_publishable_GRt-6yxCMBaRUlbXf81ACw_BLScsmFD';   // Publishable key（可公開）

// 留空時為「測試模式」：答案只印在瀏覽器 console，不會送出
