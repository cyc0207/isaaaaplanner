// 2026-11-30 貼上的「11/9 起練過的題目整理」：題幹、四個選項、文章、錯題解析裡超過 A1 的字。
// 六大類照原文分；同一個字在兩類出現（例如 issue 動詞／名詞）時，兩個用法都保留。
// CEFR 等級沒有逐字核實，所以這裡不標等級。
// cat：verb 動詞、noun 名詞、adj 形容詞與副詞、conj 連接詞與介係詞、phrase 固定搭配與片語、biz 商務與職場
export const HISTORY_SECTIONS = [
  { id: 'h-conj', label: '01 連接詞、介係詞與句意', cat: 'conj', group: 'basic', text: `
unless|除非
whereas|然而、相較之下
whether|是否
otherwise|否則
within|在……之內
without|在沒有……的情況下
although|雖然
despite|儘管
while|當……時、然而
rather than|而不是
therefore|因此
however|然而
nevertheless|儘管如此
consequently|因此
similarly|同樣地
instead|取而代之
until|直到
following|在……之後
because of|由於
due to|由於
in addition|此外
in addition to|除了……之外
in contrast|相較之下
for instance|例如
for example|例如
in the meantime|與此同時
as a result of|由於
by the time|到某個時間點時
only if|只有在……的條件下
only after|只有在……之後
in case|以防、萬一
provided that|前提是、只要
prior to|在……之前
depending on|取決於
based on|根據
according to|根據
before|在……之前
after|在……之後
between|在兩者之間
across|遍及、橫跨
among|在多者之間
once|一旦
whether or not|是否、無論是否` },
  { id: 'h-verb', label: '02 基礎與進階動詞', cat: 'verb', group: 'basic', text: `
obtain|取得
remain|仍然、維持
occur|發生
conduct|進行、執行
ensure|確保
indicate|顯示、指出
involve|涉及、包含
require|需要、要求
provide|提供
issue|發放、發布
offer|提供、提出
receive|收到
submit|提交
approve|核准
allow|允許
prevent|防止
expect|預期
consider|考慮
suggest|建議
recommend|推薦、建議
determine|判定、確認
identify|辨識、找出
maintain|維持
continue|繼續
notice|注意到
discover|發現
address|處理、應對
resolve|解決
release|發布、釋出
deliver|交付、運送
replace|替換
reduce|減少
increase|增加
exceed|超過
achieve|達成
seek|尋求
affect|影響
collect|蒐集
define|定義
validate|驗證
verify|核實
escalate|向上呈報
allocate|分配
reallocate|重新分配
retain|保留、留住
justify|證明合理性
reconcile|核對並使一致
clarify|釐清
facilitate|促進
expand|擴大
compare|比較
replenish|補充、補貨
optimize|最佳化
attribute|歸因於
differentiate|區分、差異化
leverage|善用
diversify|多元化
evaluate|評估
penetrate|滲透、進入
fluctuate|波動
restructure|重組
assess|評估
demonstrate|證明、展示
centralize|集中管理
negotiate|協商
source|尋找供應來源
dispatch|派送、出貨
fulfill|履行、完成
suspend|暫停
investigate|調查
compromise|損害、犧牲
cancel|取消
refund|退款
return|退回
purchase|購買
process|處理
postpone|延後
access|存取
introduce|導入、介紹
implement|實施
adjust|調整
appeal|吸引
accommodate|容納、滿足
contribute|貢獻、促成
monitor|監控
revise|修訂
encourage|鼓勵
minimize|將……降至最低
establish|建立
commit|投入、承諾
generate|產生
attract|吸引
complete|完成
support|支援
launch|推出
operate|運作、營運
test|測試
develop|開發
improve|改善
respond|回應
invest|投資
promote|推廣
distribute|分配、配送
ship|出貨
incur|產生、招致
repair|修理
report|回報
approve|批准
confirm|確認
gain|獲得
switch|轉換
recruit|招募
redeem|兌換
extend|延長
extract|提取
exclude|排除
enhance|提升
estimate|估計
collaborate|協作
coordinate|協調
comply|遵守
mitigate|減輕
depend|依賴
align|使一致
adopt|採用
engage|參與、吸引
sustain|維持
forecast|預測` },
  { id: 'h-noun', label: '03 基礎名詞', cat: 'noun', group: 'basic', text: `
evidence|證據
concern|疑慮、擔憂
effort|努力
issue|問題、議題
request|請求、申請
receipt|收據
record|紀錄
purpose|目的
reason|原因
result|結果
outcome|成果
condition|條件、狀況
complaint|客訴、抱怨
benefit|好處、福利
expense|費用
amount|金額、數量
quantity|數量
progress|進度、進展
improvement|改善
performance|表現、績效
procedure|程序
task|任務
duty|職責
staff|員工
supervisor|主管
department|部門
schedule|時程
deadline|截止期限
opportunity|機會
decision|決定
permission|許可
approval|核准
authorization|授權
requirement|需求
development|開發
completion|完成
functionality|功能
behavior|行為
feedback|回饋
resource|資源
phase|階段
introduction|導入、介紹
training|培訓
difficulty|困難
platform|平台
application|應用程式
solution|解決方案
strategy|策略
management|管理層、管理
analysis|分析
analyst|分析師
customer|顧客
consumer|消費者
supplier|供應商
retailer|零售商
manufacturer|製造商
competitor|競爭對手
investor|投資者
corporation|企業
employee|員工
equipment|設備
warehouse|倉庫
shipment|貨運、出貨
delivery|配送、交付
transportation|運輸
payment|付款
discount|折扣
replacement|替換品
cancellation|取消
refund|退款
purchase|購買
order|訂單
stock|庫存
material|材料
component|零組件
maintenance|維護
inspection|檢查
failure|失敗、故障
error|錯誤
investigation|調查
notification|通知
regulation|規範
policy|政策
warranty|保固
survey|問卷調查
campaign|行銷活動
advertising|廣告
promotion|促銷、推廣
packaging|包裝
feature|功能、特色
traffic|流量
visitor|訪客
subscription|訂閱
funding|資金
findings|研究發現
barrier|障礙
proportion|比例
limit|限制
level|程度、水準
quality|品質
demand|需求
supply|供應
distribution|分配、配送
network|網路、網絡
region|區域
location|地點
expansion|擴張
partnership|合作關係
initiative|倡議、推動方案
alternative|替代方案
source|來源
factor|因素
experience|經驗、體驗
portfolio|產品組合、投資組合
category|類別
version|版本
productivity|生產力
inconvenience|不便
matter|事項、問題
attention|注意
transfer|轉移、傳輸
module|模組
adapter|轉接器
stand|支架` },
  { id: 'h-adj', label: '04 形容詞與副詞', cat: 'adj', group: 'basic', text: `
sufficient|足夠的
insufficient|不足的
initial|最初的
considerable|相當大的
approximately|大約
available|可取得的、有空的
unavailable|無法取得的
additional|額外的
necessary|必要的
required|必要的
existing|現有的
previous|先前的
current|目前的
actual|實際的
entire|整個的
specific|特定的
particular|特定的、特別的
appropriate|適當的
relevant|相關的
significant|顯著的
effective|有效的
efficient|有效率的
likely|可能的
recently|最近
currently|目前
previously|先前
already|已經
still|仍然
nearly|幾乎
gradually|逐漸地
immediately|立即
regular|定期的
clearly|清楚地
highly|高度地、非常
technical|技術的
confidential|機密的
eligible|符合資格的
valid|有效的
approved|已核准的
defective|有瑕疵的
damaged|受損的
outstanding|未支付的、傑出的
automated|自動化的
manual|人工的
accurate|準確的
accurately|準確地
dependent|依賴的
independent|獨立的
comprehensive|全面的
substantial|大量的、重大的
mandatory|強制性的
unresolved|尚未解決的
sustainable|可持續的
sustainably|可持續地
scalable|可擴展的
viable|可行的
incremental|增量的
distinctive|獨特的
affordable|負擔得起的
personalized|個人化的
emerging|新興的
interactive|互動式的
proportional|成比例的
profitable|有利潤的
underperforming|表現不佳的
premium|高階的
regional|區域性的
international|國際的
commercial|商業的
phased|分階段的
operational|營運的
inefficient|效率不佳的
centralized|集中式的
predetermined|預先決定的
frequent|頻繁的
severe|嚴重的
unexpected|出乎預期的
scheduled|已排定的
thorough|徹底的
affected|受影響的
temporary|暫時的
temporarily|暫時地
considerably|相當程度地
surprisingly|令人意外地
effectively|有效地
efficiently|有效率地
directly|直接地
partly|部分地
slightly|稍微地
fully|完全地
genuinely|真正地
relatively|相對地
automatically|自動地
initially|最初
seasonal|季節性的
competitive|有競爭力的
comparable|可比較的
attributable|可歸因於……的
ambitious|有抱負的
underlying|潛在的、根本的
implementable|可實施的
wireless|無線的
express|快速的、快遞的` },
  { id: 'h-biz', label: '05 詞性變化與商務專業名詞', cat: 'biz', group: 'business', text: `
effect|效果、影響
effectiveness|有效性、成效
efficiency|效率
accuracy|準確度
accurateness|準確性
alignment|一致性
assumption|假設
dependency|依賴關係
dependence|依賴
allocation|分配
reallocation|重新分配
adoption|採用
discrepancy|不一致
scope|範圍
implementation|實施、導入
clarification|釐清
facilitation|促進
resolution|解決
comparison|比較
expansion|擴張
impact|影響
retention|留存
fulfillment|履行、訂單履行
fluctuation|波動
margin|利潤率、差額
bottleneck|瓶頸
benchmark|比較基準
incentive|誘因
sustainability|永續性
replenishment|補貨
optimization|最佳化
expenditure|支出
attribution|歸因
conversion|轉換
positioning|定位
position|位置、定位
differentiation|差異化
difference|差異
engagement|參與度
valuation|估值
acquisition|收購、取得
scalability|可擴展性
diversification|多元化
distribution|分配、配送
confirmation|確認
segment|區隔
penetration|滲透
cannibalization|產品間自我侵蝕
rollout|逐步推出
traction|市場吸引力、發展動能
threshold|門檻
viability|可行性
assessment|評估
demonstration|展示、證明
procurement|採購
inventory|庫存
shortage|短缺
surplus|過剩
capacity|產能、容量
contingency|突發狀況、應變
forecast|預測
revenue|營收
profitability|獲利能力
budget|預算
cost|成本
profit|利潤
constraint|限制條件
feasibility|可行性
baseline|基準線
uplift|提升幅度
trade-off|取捨
traceability|可追溯性
variance|差異、變異
throughput|處理量
utilization|使用率
monetization|商業變現
compliance|合規
ownership|負責權、所有權
accountability|當責
prioritization|優先順序安排
iteration|迭代
stakeholder|利害關係人
milestone|里程碑
vendor|供應商
loyalty|忠誠度
estimate|估算
attribute|屬性、特徵
ambition|抱負、野心
authorization|授權
stockout|缺貨
disruption|中斷、干擾
recognition|辨識、認可
investment|投資
insurance|保險
evaluation|評估` },
  { id: 'h-phrase', label: '06 固定搭配與片語', cat: 'phrase', group: 'business', text: `
be responsible for|負責
respond to|回應
comply with|遵守
depend on|取決於
contribute to|促成、有助於
be eligible for|符合……資格
be expected to|預期會
be attributed to|被歸因於
be attributable to|可歸因於
be unable to|無法
be permitted to|被允許
be required to|被要求
be based on|以……為基礎
be willing to|願意
issue a refund|辦理退款
request a refund|要求退款
provide a receipt|提供收據
cancel an order|取消訂單
return a product|退回商品
request a replacement|要求換貨
partial refund|部分退款
full refund|全額退款
damaged item|受損商品
defective product|瑕疵商品
valid receipt|有效收據
return policy|退貨政策
stay within budget|維持在預算內
exceed the budget|超出預算
come in under budget|實際支出低於預算
approved budget|核准預算
actual cost|實際成本
actual expenditure|實際支出
operating expenses|營運費用
operating costs|營運成本
advertising budget|廣告預算
reduce costs|降低成本
cut staff|裁減人力
increase sales|提高銷售額
profit margin|利潤率
net profit|淨利
revenue growth|營收成長
initial investment|初始投資
cost estimate|成本估算
customer feedback|顧客回饋
customer satisfaction|顧客滿意度
customer retention|顧客留存
customer engagement|顧客參與度
customer demand|顧客需求
customer complaint|顧客抱怨
customer loyalty|顧客忠誠度
customer records|顧客紀錄
customer database|顧客資料庫
customer behavior|顧客行為
customer insights|顧客洞察
repeat purchases|重複購買
loyalty program|忠誠度計畫
purchase incentive|購買誘因
first-time customer|首次購買的顧客
target audience|目標受眾
brand positioning|品牌定位
market penetration|市場滲透率
market segment|市場區隔
competitive advantage|競爭優勢
addressable market|可服務市場
sales forecast|銷售預測
sales target|銷售目標
marketing campaign|行銷活動
marketing attribution|行銷歸因
product portfolio|產品組合
product launch|產品上市
business model|商業模式
incremental revenue|增量營收
revenue streams|營收來源
website traffic|網站流量
conversion rate|轉換率
promotional channel|促銷渠道
affordable luxury|平價奢華
personalized recommendation|個人化推薦
inventory levels|庫存水位
inventory shortage|庫存短缺
inventory management|庫存管理
inventory monitoring|庫存監控
inventory replenishment|庫存補充
surplus inventory|過剩庫存
sufficient stock|足夠庫存
stock levels|庫存水位
inventory records|庫存紀錄
order fulfillment|訂單履行
purchase order|採購訂單
procurement department|採購部門
production capacity|生產能力
lead time|前置時間、交付週期
distribution network|配送網絡
distribution center|配送中心
local supplier|當地供應商
raw materials|原物料
spare parts|備用零件
alternative supplier|替代供應商
express delivery|快速配送
tracking information|物流追蹤資訊
delivery performance|配送表現
transportation costs|運輸成本
scheduled deliveries|預定配送
outstanding payment|尚未支付的款項
dispatch an order|將訂單出貨
contingency plan|應變計畫
operational efficiency|營運效率
operational disruption|營運中斷
corrective action|矯正措施
root cause|根本原因
turnaround time|處理週期
project scope|專案範圍
project progress|專案進度
project dependency|專案依賴關係
define requirements|定義需求
approved requirements|已核准的需求
clarify requirements|釐清需求
requirements traceability|需求可追溯性
acceptance criteria|驗收標準
technical feasibility|技術可行性
technical support|技術支援
system functionality|系統功能
system permissions|系統權限
software development|軟體開發
testing schedule|測試時程
user acceptance testing|使用者驗收測試
user adoption|使用者採用程度
user feedback|使用者回饋
system implementation|系統導入
phased rollout|分階段推出
pilot program|試行計畫
scheduled maintenance|排定的維護
data transfer|資料傳輸
confidential documents|機密文件
prior authorization|事前授權
obtain approval|取得核准
provide evidence|提供證據
sufficient evidence|足夠的證據
validate an assumption|驗證假設
make an assumption|提出假設
maintain alignment|維持方向一致
identify a discrepancy|找出不一致
resolve an issue|解決問題
escalate an issue|向上呈報問題
allocate resources|分配資源
reconcile records|核對紀錄
conduct research|進行研究
conduct a survey|進行問卷調查
ensure quality|確保品質
remain unchanged|維持不變
raise a concern|提出疑慮
make an effort|付出努力
considerable progress|相當大的進展
initial plan|最初的計畫
determine whether|確認是否
key stakeholders|主要利害關係人
reach a milestone|達成里程碑
take ownership|承擔責任
collaborate with|與……合作
task prioritization|任務優先順序安排
development iteration|開發迭代
ensure accountability|確保責任歸屬
underlying cause|根本原因
wealth management|財富管理
investment portfolio|投資組合
risk assessment|風險評估
insurance policy|保險契約
facial recognition|臉部辨識
skin tone|膚色
room for error|容錯空間
regional director|區域主管
select a vendor|選擇供應商
redeem a reward|兌換獎勵
meet a deadline|如期完成
take longer than expected|花費比預期更長的時間
without compromising quality|在不犧牲品質的情況下
bring a matter to someone's attention|讓某人注意到某件事
online training module|線上培訓模組` },
];

// 第一階段目標（規劃數，不是已核實的數量）
export const CAT_TARGETS = [
  { cat: 'verb', label: '基礎動詞', target: 150 },
  { cat: 'noun', label: '基礎名詞', target: 100 },
  { cat: 'adj', label: '形容詞與副詞', target: 100 },
  { cat: 'conj', label: '連接詞與介係詞', target: 50 },
  { cat: 'phrase', label: '固定搭配與片語', target: 100 },
  { cat: 'biz', label: '商務與職場英文', target: 150 },
];
export const CAT_LABEL = Object.fromEntries(CAT_TARGETS.map((c) => [c.cat, c.label]));
export const CAT_GROUP = { verb: 'basic', noun: 'basic', adj: 'basic', conj: 'basic', phrase: 'business', biz: 'business' };

// 「word|中文」或「word<tab>中文」一行一個；「02｜基礎與進階動詞」這種標題會切換類別
export function catFromHeading(s) {
  if (/連接|介係|句意/.test(s)) return 'conj';
  if (/片語|搭配/.test(s)) return 'phrase';
  if (/商務|職場|專業/.test(s)) return 'biz';
  if (/形容|副詞/.test(s)) return 'adj';
  if (/動詞/.test(s)) return 'verb';
  if (/名詞/.test(s)) return 'noun';
  return null;
}

// 沒標類別時的猜法：有空格算片語，看字尾猜詞性
export function guessCat(word) {
  const w = word.toLowerCase();
  if (/\s/.test(w)) return 'phrase';
  if (/(ly|ous|ive|ful|able|ible|al|ent|ant|ic|less|ed)$/.test(w)) return 'adj';
  if (/(tion|sion|ment|ness|ity|ance|ence|ship|ure|ist|er|or|age)$/.test(w)) return 'noun';
  return 'verb';
}

export function parseWordLines(text, defaultCat = null) {
  let cat = defaultCat;
  const out = [];
  for (const raw of String(text || '').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const head = line.match(/^\d+\s*[｜|.、]\s*(.+)$/);
    if (head && catFromHeading(head[1])) { cat = catFromHeading(head[1]); continue; }
    const parts = line.split(/\t|\s*\|\s*|\s{2,}/).map((p) => p.trim()).filter(Boolean);
    if (parts.length < 2 || !/^[A-Za-z]/.test(parts[0]) || !/[一-鿿]/.test(parts[1])) continue;
    out.push({ word: parts[0].replace(/&#39;/g, "'"), zh: parts[1], cat: (parts[2] && catFromHeading(parts[2])) || cat || guessCat(parts[0]) });
  }
  return out;
}

export const HISTORY_WORDS = HISTORY_SECTIONS.map((s) => ({ ...s, words: parseWordLines(s.text, s.cat) }));
