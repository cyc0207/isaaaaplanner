// 我的單字表的例句（自己編寫，非官方）：每個字一句商務／多益情境例句＋中文。
// 每行：英文字|例句|中文
import { RAW2 } from './wordBankExamples2.js';

const RAW = `
ambition|Her ambition is to lead the regional sales team within three years.|她的抱負是在三年內帶領區域業務團隊。
ambitious|The company set an ambitious goal of doubling sales by 2028.|公司訂下 2028 年業績翻倍的遠大目標。
attribute|Reliability is the most important attribute of our payment system.|穩定是我們支付系統最重要的特點。
attribution|Accurate attribution helps us see which ads actually bring in customers.|準確的歸因能讓我們看出哪些廣告真的帶來顧客。
acquisition|The acquisition of the startup gave the bank a strong mobile team.|收購那家新創讓銀行有了很強的行動團隊。
valuation|Investors questioned the high valuation of the online retailer.|投資人質疑那家網路零售商的高估值。
revenue|Online revenue grew by 15% in the third quarter.|第三季線上營收成長了 15%。
profitability|Cutting delivery costs will improve our profitability.|降低配送成本會提高我們的獲利能力。
profit margin|The profit margin on premium products is much higher.|高階產品的利潤率高很多。
corporation|She works for a large corporation with offices in ten countries.|她在一家在十個國家有辦公室的大企業工作。
strategy|Our strategy is to focus on young customers in Southeast Asia.|我們的策略是專注在東南亞的年輕顧客。
strategic|Opening a branch in Singapore was a strategic decision.|在新加坡開分行是策略性的決定。
initiative|The bank launched a new initiative to reduce paper use.|銀行推出減少用紙的新措施。
expansion|The expansion into Japan will begin next spring.|進軍日本的擴張計畫明年春天開始。
expand|We plan to expand our product line next year.|我們計畫明年擴大產品線。
viability|The team is still testing the viability of the subscription model.|團隊還在測試訂閱模式的可行性。
feasibility|We need a feasibility study before we commit to the project.|在投入這個專案前，我們需要可行性研究。
feasible|Is it feasible to finish the migration by March?|三月前完成資料轉移可行嗎？
sustainable|Sustainable packaging is now a priority for many brands.|永續包裝現在是很多品牌的優先事項。
scalable|We need a scalable system that can handle more users.|我們需要能承受更多使用者的可擴展系統。
diversify|The company wants to diversify its sources of income.|公司想讓收入來源多元化。
competitive advantage|Fast delivery is our main competitive advantage.|快速配送是我們主要的競爭優勢。
trade-off|There is always a trade-off between speed and quality.|速度和品質之間總是有取捨。
monetization|The app's monetization depends on in-app purchases.|這個 app 的變現靠的是應用程式內購買。
incremental|The new feature brought only incremental revenue.|新功能只帶來少量的額外營收。
portfolio|The firm has a diverse portfolio of software products.|這家公司有多元的軟體產品組合。
emerging|We are looking for growth in emerging markets.|我們在新興市場尋找成長機會。
investor|The CEO met with investors to explain the new plan.|執行長和投資人見面說明新計畫。
investment|The investment in automation paid off within a year.|自動化的投資一年內就回本了。
subscription|Customers can cancel their subscription at any time.|顧客可以隨時取消訂閱。
premium|Premium members get free delivery on all orders.|高級會員所有訂單都免運。
commercial|The product is not ready for commercial use yet.|這個產品還不能商業使用。
guarantee|We guarantee delivery within two business days.|我們保證兩個工作天內送達。
position|The company is in a strong position to enter the market.|公司處在進入市場的有利位置。
positioning|The brand's positioning focuses on affordable luxury.|這個品牌的定位是平價奢華。
differentiate|We need to differentiate our app from similar products.|我們需要讓我們的 app 和類似產品有所區隔。
differentiation|Product differentiation is hard in a crowded market.|在競爭激烈的市場，產品差異化很難。
distinctive|The packaging has a distinctive red and gold design.|這個包裝有獨特的紅金設計。
engagement|User engagement increased after we added daily challenges.|加了每日挑戰後，使用者參與度提高了。
engage|The campaign aims to engage younger customers.|這個活動的目標是和年輕顧客互動。
leverage|We can leverage our customer data to improve recommendations.|我們可以善用顧客資料改善推薦。
segment|Students are a key customer segment for this product.|學生是這個產品的重要客群。
penetration|Our penetration in rural areas is still low.|我們在鄉村地區的滲透率還很低。
market penetration|Lower prices helped us increase market penetration.|降價幫助我們提高市場滲透率。
addressable market|The total addressable market for this tool is about 2 million users.|這個工具的可服務市場大約 200 萬名使用者。
cannibalization|The cheaper model may cause cannibalization of our premium sales.|較便宜的型號可能會侵蝕高階款的銷量。
rollout|The rollout of the new app will happen in three stages.|新 app 會分三階段推出。
traction|The service is gaining traction among small businesses.|這項服務在小型企業間越來越受歡迎。
threshold|Orders above the threshold of $50 get free shipping.|超過 50 美元門檻的訂單免運。
retention|Better onboarding improved customer retention.|更好的新手引導提升了顧客留存。
conversion|The conversion rate on the new landing page is 4%.|新登陸頁的轉換率是 4%。
incentive|We offer a cash incentive to customers who refer a friend.|推薦朋友的顧客可以拿到現金獎勵。
campaign|The holiday campaign starts on December 1.|節日行銷活動 12 月 1 日開始。
promotion|The store is running a two-for-one promotion this week.|這家店本週有買一送一促銷。
promotional|Please check the promotional materials before printing.|印刷前請檢查宣傳品。
channel|Social media is now our most important sales channel.|社群媒體現在是我們最重要的銷售管道。
consumer|Consumers are spending less on luxury goods this year.|今年消費者在奢侈品上花得比較少。
competitor|Our main competitor lowered its prices last week.|我們的主要競爭對手上週降價了。
affordable|We want to offer affordable plans for students.|我們想提供學生負擔得起的方案。
luxury|The hotel targets travelers looking for luxury.|這家飯店鎖定追求奢華的旅客。
personalized|Customers receive personalized offers based on past purchases.|顧客會依過去的購買紀錄收到個人化優惠。
recommendation|The app gives a product recommendation after each purchase.|每次購買後 app 都會給出商品推薦。
interactive|The interactive demo helps users learn the features quickly.|互動式示範讓使用者很快學會功能。
content|We publish new content on our blog every week.|我們每週在部落格發布新內容。
packaging|The new packaging uses 30% less plastic.|新包裝少用了 30% 的塑膠。
cosmetics|The cosmetics brand is popular with young women in Taiwan.|這個化妝品牌很受台灣年輕女性歡迎。
skincare|Skincare sales usually rise in the summer.|護膚品的銷量通常在夏天上升。
appeal to|The new design is meant to appeal to younger buyers.|新設計是為了吸引年輕買家。
attract|The sale attracted many first-time customers.|這次特價吸引了很多新顧客。
uplift|The email campaign produced a 10% uplift in sales.|電子郵件行銷讓銷售提升了 10%。
loyalty|Our loyalty program rewards customers with points.|我們的會員忠誠方案用點數回饋顧客。
underperforming|We will close two underperforming stores next year.|明年我們會關掉兩家表現不佳的門市。
website traffic|Website traffic doubled after the TV commercial.|電視廣告播出後網站流量翻倍。
launch|The company will launch its new credit card in January.|公司一月會推出新的信用卡。
budget|The marketing budget for next year has been approved.|明年的行銷預算已經核准了。
cost|The cost of shipping has increased this year.|今年運費成本上漲了。
expense|Travel is our largest expense after salaries.|除了薪水以外，差旅是我們最大的費用。
expenditure|The government plans to cut public expenditure.|政府計畫削減公共支出。
funding|The project received additional funding from the head office.|這個專案從總部拿到額外的資金。
allocate|We need to allocate more staff to customer support.|我們需要分配更多人力到客服。
allocation|The budget allocation for IT was increased.|IT 的預算配置增加了。
reallocate|We decided to reallocate funds from print ads to online ads.|我們決定把紙本廣告的經費重新分配到線上廣告。
exceed|Sales exceeded our expectations this quarter.|本季銷售超出我們的預期。
reduce|We want to reduce waiting time at the counter.|我們想縮短櫃台的等候時間。
retain|It is cheaper to retain customers than to find new ones.|留住顧客比找新顧客便宜。
justify|You need to justify the extra cost to the finance team.|你需要向財務團隊說明這筆額外費用的合理性。
estimate|We estimate that the project will cost $40,000.|我們估計這個專案要花 4 萬美元。
variance|Please explain the variance between the budget and actual costs.|請說明預算和實際成本之間的差異。
actual|The actual cost was lower than we expected.|實際成本比我們預期的低。
approved|Only approved expenses will be reimbursed.|只有核准的費用才會報銷。
additional|There is no additional charge for weekend delivery.|週末配送不另外收費。
substantial|The new system will bring substantial savings.|新系統會帶來大量的節省。
outstanding payment|Please settle the outstanding payment by Friday.|請在週五前付清尚未支付的款項。
incur|You may incur a late fee if you pay after the due date.|超過繳款期限付款可能會產生滯納金。
operating expenses|Operating expenses rose because of higher rent.|因為房租上漲，營運支出增加了。
projected cost|The projected cost of the renovation is $2 million.|整修的預估成本是 200 萬美元。
net profit|Net profit fell slightly despite higher sales.|儘管銷售增加，淨利還是略為下降。
over budget|The event went over budget by about 10%.|這個活動超出預算大約 10%。
under budget|We finished the project two weeks early and under budget.|我們提早兩週完成專案，而且低於預算。
within budget|The team delivered the system on time and within budget.|團隊準時在預算內交付系統。
proportional|Bonuses are proportional to each employee's sales.|獎金和每位員工的業績成比例。
financially|The new branch is not financially stable yet.|新分店財務上還不穩定。
profitable|The online store became profitable in its second year.|網路商店第二年開始獲利。
procurement|All software purchases must go through procurement.|所有軟體採購都要經過採購部門。
inventory|We check the inventory every Monday morning.|我們每週一早上盤點庫存。
replenishment|Automatic replenishment keeps popular items in stock.|自動補貨讓熱賣商品不缺貨。
replenish|The store will replenish the shelves before opening.|商店會在開門前補貨上架。
lead time|The lead time for custom orders is six weeks.|客製化訂單的前置時間是六週。
shortage|A chip shortage delayed the production of laptops.|晶片短缺延誤了筆電生產。
surplus|We sold the surplus stock at a discount.|我們打折賣掉了多餘的庫存。
capacity|The factory is running at full capacity.|工廠正以滿產能運轉。
contingency|We set aside funds for any contingency during the move.|我們為搬遷時的突發狀況預留了經費。
discrepancy|There is a discrepancy between the invoice and the order.|發票和訂單之間有不一致的地方。
fulfillment|Order fulfillment usually takes one business day.|訂單處理通常要一個工作天。
fulfill|We were unable to fulfill the order because of a shortage.|因為缺貨，我們沒辦法完成這筆訂單。
fluctuate|Fuel prices fluctuate from month to month.|燃料價格每個月都在波動。
fluctuation|Currency fluctuation affected our overseas profits.|匯率波動影響了我們的海外利潤。
forecast|The sales forecast for December looks strong.|十二月的銷售預測看起來很好。
demand|Demand for electric scooters is rising quickly.|電動機車的需求快速上升。
supplier|We are looking for a new supplier of packaging materials.|我們在找新的包材供應商。
manufacturer|The manufacturer offers a two-year warranty.|製造商提供兩年保固。
warehouse|The goods are stored in a warehouse near the port.|貨物存放在港口附近的倉庫。
retailer|The retailer plans to open 20 new stores.|這家零售商計畫開 20 家新店。
distributor|We work with a local distributor in Vietnam.|我們和越南當地的經銷商合作。
distribution|The distribution center serves the whole northern region.|這個物流中心負責整個北部地區。
shipment|The shipment arrived two days late.|這批貨晚了兩天到。
dispatch|Orders are dispatched within 24 hours.|訂單會在 24 小時內出貨。
delivery|Free delivery is available for orders over $30.|超過 30 美元的訂單免運。
transportation|Transportation costs rose sharply this year.|今年運輸成本大幅上升。
logistics|She manages logistics for the Asia-Pacific region.|她負責亞太區的物流。
stockout|A stockout during the sale cost us many customers.|特價期間缺貨讓我們流失很多顧客。
stock|The blue model is currently out of stock.|藍色款目前缺貨。
raw materials|The price of raw materials has gone up.|原物料價格上漲了。
sourcing|Local sourcing helps us reduce shipping time.|在地採購幫助我們縮短運送時間。
component|One faulty component caused the machine to stop.|一個故障的零件讓機器停了下來。
equipment|New equipment will be installed in the lab next week.|新設備下週會裝進實驗室。
production|Production will resume after the repairs are finished.|修理完成後會恢復生產。
maintenance|The system will be down for maintenance on Sunday night.|系統週日晚上會停機維護。
spare parts|We keep spare parts in stock for urgent repairs.|我們有備用零件的庫存，以便緊急維修。
tracking information|You will receive tracking information by email.|你會透過電子郵件收到物流追蹤資訊。
express delivery|Express delivery costs an extra $10.|快速配送要多付 10 美元。
insufficient|The payment failed because of insufficient funds.|因為餘額不足，付款失敗了。
sufficient|We have sufficient stock to meet holiday demand.|我們有足夠的庫存應付節日需求。
available|The new model will be available in stores next month.|新款下個月會在門市上架。
unavailable|This item is temporarily unavailable.|這個商品暫時缺貨。
inventory holding costs|Reducing stock levels will lower inventory holding costs.|降低庫存量能減少庫存持有成本。
stakeholder|We invited every stakeholder to the requirements workshop.|我們邀請所有利害關係人參加需求工作坊。
milestone|Finishing UAT is the next major milestone.|完成 UAT 是下一個重要里程碑。
scope|This request is outside the scope of phase one.|這個需求不在第一階段的範圍內。
requirement|Each requirement must have a clear acceptance criterion.|每個需求都必須有清楚的驗收條件。
clarify|Could you clarify what you mean by a "real-time" report?|你可以釐清「即時」報表是什麼意思嗎？
clarification|I sent an email to the client asking for clarification.|我寄信請客戶進一步說明。
assumption|Our estimate is based on the assumption that data is clean.|我們的估算是假設資料是乾淨的。
alignment|We need alignment between IT and the business team.|IT 和業務團隊需要方向一致。
align|Let's align on the priorities before the sprint starts.|sprint 開始前我們先對齊優先順序。
dependency|This feature has a dependency on the new login system.|這個功能依賴新的登入系統。
dependence|We want to reduce our dependence on a single vendor.|我們想降低對單一供應商的依賴。
escalate|If the issue is not fixed today, please escalate it to the manager.|如果今天沒修好，請向經理呈報。
adoption|Adoption of the new tool has been slow in some teams.|有些團隊採用新工具的速度很慢。
implement|We will implement the new approval flow next month.|我們下個月會導入新的簽核流程。
implementation|The implementation of the CRM took six months.|CRM 的導入花了六個月。
implementable|The developers said the design is not implementable in two weeks.|工程師說這個設計兩週內做不出來。
validate|We need to validate the data before importing it.|匯入前我們需要驗證資料。
verify|Please verify the account number before sending money.|轉帳前請核對帳號。
verification|Identity verification is required to open an account.|開戶需要身分驗證。
traceability|Traceability links each test case to a requirement.|可追溯性把每個測試案例連到一個需求。
accountability|Clear roles create accountability for each task.|清楚的分工讓每項工作都有人負責。
ownership|Who has ownership of the data quality issue?|資料品質的問題由誰負責？
prioritization|Backlog prioritization happens every Monday.|每週一排定待辦清單的優先順序。
iteration|The second iteration fixed most of the usability problems.|第二次迭代修好了大部分易用性問題。
constraint|Time is our biggest constraint on this project.|時間是這個專案最大的限制。
facilitate|The BA will facilitate the workshop with users.|BA 會主持和使用者的工作坊。
coordinate|She coordinates the testing schedule across three teams.|她協調三個團隊的測試時程。
collaborate|Designers and developers collaborate closely on this app.|設計師和工程師在這個 app 上密切合作。
cooperate|All departments are asked to cooperate with the auditors.|所有部門都被要求配合稽核人員。
cooperation|Thank you for your cooperation during the system upgrade.|感謝你在系統升級期間的配合。
communicate|Please communicate any changes to the whole team.|有任何變更請通知整個團隊。
feedback|We collected feedback from users after the pilot.|試行後我們蒐集了使用者回饋。
procedure|Follow the standard procedure when you report a bug.|回報錯誤時請照標準程序。
process|The new process cut approval time in half.|新流程讓簽核時間減半。
platform|Our platform now supports mobile payments.|我們的平台現在支援行動支付。
functionality|The search functionality is not working on mobile.|搜尋功能在手機上不能用。
database|Customer records are stored in a secure database.|顧客資料存在安全的資料庫裡。
automated|Automated tests run every time we release code.|每次發布程式碼都會跑自動化測試。
automate|We plan to automate the monthly report.|我們計畫把月報自動化。
authorization|You need manager authorization to change this setting.|修改這個設定需要主管授權。
confidential|This document is confidential and should not be shared.|這份文件是機密，不應該分享。
request access|You can request access to the shared drive through the IT portal.|你可以透過 IT 入口網站申請共用硬碟的存取權限。
monitor|We monitor system performance 24 hours a day.|我們全天候監控系統效能。
notification|Users receive a notification when their payment is complete.|付款完成時使用者會收到通知。
pilot program|The pilot program will run in two branches first.|試行計畫會先在兩家分行進行。
phased rollout|A phased rollout reduces the risk of a big failure.|分階段導入能降低大規模失敗的風險。
centralized|A centralized database makes reporting easier.|集中式資料庫讓報表製作更容易。
streamline|The new form will streamline the onboarding process.|新表單會簡化新人到職流程。
efficiency|The new software improved efficiency by 20%.|新軟體讓效率提升了 20%。
efficient|Online booking is more efficient than phone calls.|線上預約比打電話更有效率。
efficiently|The team handled the complaints quickly and efficiently.|團隊快速又有效率地處理了客訴。
effectiveness|We measured the effectiveness of the training program.|我們評估了訓練課程的成效。
effective|Short videos are an effective way to explain the product.|短影片是說明產品的有效方式。
effectively|Managers must communicate changes effectively.|主管必須有效地傳達改變。
optimize|We need to optimize the checkout page for mobile users.|我們需要針對手機使用者優化結帳頁。
optimization|Route optimization saved the delivery team two hours a day.|路線最佳化讓配送團隊每天省下兩小時。
benchmark|We use last year's results as a benchmark.|我們用去年的成績當比較基準。
baseline|First, we need to establish a baseline for response time.|首先，我們要建立回應時間的基準值。
bottleneck|Manual approval is the main bottleneck in the process.|人工簽核是這個流程的主要瓶頸。
throughput|The new machine doubled the factory's throughput.|新機器讓工廠的產量翻倍。
turnaround time|Our turnaround time for refunds is three days.|我們處理退款的時間是三天。
utilization|Staff utilization is low on weekday mornings.|平日早上的人力使用率很低。
root cause|We are still looking for the root cause of the outage.|我們還在找停機的根本原因。
underlying|Slow approvals were the underlying problem.|簽核太慢才是根本的問題。
mitigate|A backup server will mitigate the risk of downtime.|備援伺服器能降低停機的風險。
corrective action|The supplier must take corrective action within 30 days.|供應商必須在 30 天內採取矯正措施。
investigate|The IT team is investigating the login problem.|IT 團隊正在調查登入問題。
investigation|The investigation found that the error came from old data.|調查發現錯誤來自舊資料。
identify|Please identify the steps that take the most time.|請找出最花時間的步驟。
determine|We need to determine who will approve the changes.|我們需要確定由誰核准這些變更。
evaluate|The committee will evaluate each proposal next week.|委員會下週會評估每一份提案。
assessment|A risk assessment is required before launch.|上線前需要做風險評估。
assess|We will assess the impact of the new policy.|我們會評估新政策的影響。
resolve|The support team resolved the issue within an hour.|客服團隊一小時內解決了問題。
resolution|We need a quick resolution to this billing error.|這個帳單錯誤需要儘快解決。
reconcile|Accounting reconciles the bank statements every month.|會計每個月核對銀行對帳單。
audit|The annual audit will take place in March.|年度稽核會在三月進行。
auditor|The auditor asked for receipts for all travel expenses.|稽核人員要求所有差旅費用的收據。
accuracy|Forecast accuracy improved after we added more data.|加入更多資料後，預測準確率提高了。
accurate|Please make sure the figures in the report are accurate.|請確保報表裡的數字是準確的。
impact|The delay had a big impact on our sales.|這次延誤對我們的銷售影響很大。
performance|Her performance this year was excellent.|她今年的表現很優秀。
measurable|Every goal should be specific and measurable.|每個目標都應該具體且可衡量。
comprehensive|The report gives a comprehensive review of the project.|這份報告完整檢視了這個專案。
restructure|The company will restructure its sales department.|公司會重組業務部門。
disruption|The storm caused a disruption to our supply chain.|暴風雨造成我們的供應鏈中斷。
symptom|Late deliveries are only a symptom of a bigger problem.|延遲出貨只是更大問題的表面症狀。
failure|A power failure stopped the production line.|停電讓生產線停了下來。
failure analysis|Failure analysis showed that the cable was damaged.|失效分析顯示是電線損壞。
compromise|We cannot compromise on data security.|資料安全我們不能讓步。
demonstrate|The pilot demonstrated that the new process saves time.|試行證明新流程能節省時間。
contribute|Everyone contributed ideas during the meeting.|會議中每個人都提供了想法。
accommodate|The hall can accommodate up to 200 guests.|這個大廳最多可以容納 200 位賓客。
maintain|We must maintain high quality while cutting costs.|在降低成本的同時，我們必須維持高品質。
return|You can return the item within 30 days.|你可以在 30 天內退貨。
refund|The customer asked for a full refund.|顧客要求全額退款。
cancel|I would like to cancel my order.|我想取消我的訂單。
cancellation|Cancellation is free up to 24 hours before the booking.|預約前 24 小時取消免費。
replacement|We will send you a replacement free of charge.|我們會免費寄給你替換的商品。
replace|Please replace the old adapter with the new one.|請把舊的轉接器換成新的。
receipt|Please keep your receipt in case you need to return the item.|請保留收據，以防需要退貨。
complaint|We received a complaint about late delivery.|我們收到延遲送達的客訴。
defective|The customer received a defective phone charger.|顧客收到一個有瑕疵的手機充電器。
damaged|The box was damaged during shipping.|箱子在運送過程中受損了。
eligible|Members are eligible for a 10% discount.|會員可享九折優惠。
ineligible|Sale items are ineligible for return.|特價商品不能退貨。
discount|We offer a discount for orders of more than 100 units.|訂購超過 100 件可以打折。
partial|The customer received a partial refund for the missing item.|顧客因為缺件拿到部分退款。
purchase|Thank you for your purchase.|謝謝你的購買。
customer satisfaction|Customer satisfaction rose after we extended our hours.|延長營業時間後，顧客滿意度提高了。
customer support|Customer support is available from 9 a.m. to 6 p.m.|客服時間是早上九點到下午六點。
return policy|Our return policy allows returns within 14 days.|我們的退貨政策允許 14 天內退貨。
inconvenience|We apologize for any inconvenience this may cause.|造成不便，敬請見諒。
delay|There is a two-day delay on all overseas orders.|所有海外訂單都延誤兩天。
postpone|The meeting has been postponed until next Tuesday.|會議延到下週二。
temporarily|The online store is temporarily closed for maintenance.|網路商店暫時關閉維護中。
suspend|The bank suspended the card after the suspicious payment.|發現可疑付款後，銀行暫停了那張卡。
release|The new version will be released on Friday.|新版本週五發布。
respond|We aim to respond to all emails within one day.|我們的目標是一天內回覆所有電子郵件。
consistent|The quality of our service must be consistent in every store.|每家店的服務品質都必須一致。
approval|The project is waiting for final approval from the director.|這個專案在等主管最後核准。
approve|The manager approved my request for leave.|經理核准了我的休假申請。
request|Please submit your request through the online form.|請透過線上表單提出申請。
evidence|There is no evidence that the data was changed.|沒有證據顯示資料被改過。
recommend|I recommend testing the feature with real users first.|我建議先讓真正的使用者測試這個功能。
suggest|The consultant suggested a new pricing model.|顧問建議一個新的定價模式。
submit|Please submit your timesheet by Friday.|請在週五前提交工時表。
conduct|We will conduct interviews with five users next week.|下週我們會和五位使用者進行訪談。
introduce|The bank will introduce a new savings account next month.|銀行下個月會推出新的存款帳戶。
consider|We will consider your suggestion at the next meeting.|我們下次開會會考慮你的建議。
considerably|Costs have increased considerably since last year.|成本比去年大幅增加。
gradually|Sales are gradually recovering after the holiday.|假期過後銷售逐漸回升。
significant|There was a significant drop in complaints after the update.|更新後客訴顯著下降。
considerable|The move required a considerable amount of planning.|搬遷需要相當多的規劃。
existing|We will keep the existing system until the new one is ready.|新系統準備好之前，我們會保留現有系統。
previous|The previous version did not support dark mode.|先前的版本不支援深色模式。
initial|The initial results of the test look promising.|測試的初步結果看起來不錯。
mandatory|Security training is mandatory for all employees.|所有員工都必須參加資安訓練。
potential|We discussed the potential risks of the new plan.|我們討論了新計畫的潛在風險。
proposed|The proposed changes will be reviewed next week.|提議的變更下週會審查。
required|A valid ID is required to collect the package.|領包裹需要有效證件。
routine|This is a routine check of the fire alarms.|這是火災警報的例行檢查。
inspection|The factory passed the safety inspection.|工廠通過了安全檢查。
record|Please keep a record of all customer calls.|請保留所有顧客來電的紀錄。
discovered|The team discovered an error in the sales report.|團隊發現業績報表裡有一個錯誤。
unexpected|We had an unexpected increase in orders last week.|上週訂單意外增加。
workforce|About half of our workforce works from home.|我們大約一半的員工在家工作。
workshop|The design workshop will be held on Thursday afternoon.|設計工作坊會在週四下午舉行。
adapter|The laptop comes with a power adapter.|筆電附有電源轉接器。
wireless|The office has fast wireless internet.|辦公室有很快的無線網路。
laptop stand|A laptop stand can help reduce neck pain.|筆電支架可以幫忙減輕脖子痠痛。
administrative|She handles administrative tasks such as booking rooms.|她處理預約會議室之類的行政工作。
regulation|New regulations require banks to keep records for seven years.|新法規要求銀行保存紀錄七年。
compliance|The compliance team reviews every new product.|法遵團隊會審查每一個新產品。
comply|All staff must comply with the dress code.|所有員工都必須遵守服裝規定。
deadline|The deadline for the proposal is next Friday.|提案的截止日是下週五。
proceed|Once the client approves, we can proceed with development.|客戶核准後，我們就能繼續開發。
seek|We are seeking feedback from our users.|我們正在徵求使用者的回饋。
obtain|You must obtain approval before buying new equipment.|購買新設備前必須取得核准。
ensure|Please ensure that all doors are locked before you leave.|離開前請確保所有門都鎖好。
encourage|We encourage employees to share new ideas.|我們鼓勵員工分享新想法。
trust|Customers trust banks to keep their data safe.|顧客信任銀行會保護他們的資料。
error|An error occurred while saving the file.|儲存檔案時發生錯誤。
rather than|We chose to fix the old system rather than buy a new one.|我們選擇修舊系統，而不是買新的。
unless|The order will be shipped tomorrow unless you cancel it.|除非你取消，訂單明天會出貨。
without|You cannot enter the building without an ID card.|沒有識別證就不能進大樓。
despite|Despite the rain, the event was a success.|儘管下雨，活動還是很成功。
although|Although the price is high, the quality is excellent.|雖然價格高，品質非常好。
whereas|Our online sales grew, whereas store sales fell.|我們線上銷售成長，相較之下門市銷售下滑。
while|While I was in the meeting, the client called twice.|我在開會時，客戶打來兩次。
nevertheless|The project was difficult; nevertheless, we finished on time.|這個專案很難，儘管如此，我們還是準時完成。
however|The plan is good; however, it is too expensive.|這個計畫很好，然而太貴了。
therefore|The server was down; therefore, the report was late.|伺服器當機了，因此報表遲交。
consequently|Demand fell; consequently, we reduced production.|需求下降，因此我們減少生產。
otherwise|Please reply by Monday; otherwise, we will cancel the booking.|請在週一前回覆，否則我們會取消預約。
similarly|Prices rose in Taipei; similarly, they rose in Tokyo.|台北物價上漲，東京也同樣上漲。
instead|The meeting room was full, so we met online instead.|會議室滿了，所以我們改成線上開會。
in addition|In addition, all members will receive a free gift.|此外，所有會員都會收到一份贈品。
in addition to|In addition to the salary, the job offers a yearly bonus.|除了薪水之外，這份工作還有年終獎金。
because of|The flight was delayed because of bad weather.|班機因為天候不佳延誤。
as a result of|As a result of the new policy, costs went down.|由於新政策，成本下降了。
for instance|Some tasks, for instance data entry, can be automated.|有些工作，例如資料輸入，可以自動化。
in contrast|Sales in the north rose; in contrast, sales in the south fell.|北部銷售上升；相較之下，南部銷售下滑。
in the meantime|The fix will be ready tomorrow; in the meantime, please use the old form.|修正明天會好，在此期間請先用舊表單。
by the time|By the time we arrived, the meeting had already started.|我們到的時候，會議已經開始了。
until|The store is open until 9 p.m.|這家店營業到晚上九點。
only if|We will offer a discount only if you order 100 units.|只有訂購 100 件我們才會打折。
only after|The refund is issued only after we receive the item.|我們收到商品後才會辦理退款。
before|Please read the manual before using the machine.|使用機器前請先閱讀說明書。
prior to|Please arrive 15 minutes prior to the interview.|請在面試前 15 分鐘到達。
already|I have already sent the invoice to the client.|我已經把發票寄給客戶了。
not necessarily|A higher price does not necessarily mean better quality.|價格比較高不一定代表品質比較好。
in exchange for|Customers get free shipping in exchange for a longer delivery time.|顧客接受較長的配送時間，換來免運。
regardless of|Everyone must attend the training regardless of their position.|不論職位，每個人都要參加訓練。
attribute A to B|The manager attributed the drop in sales to the bad weather.|經理把銷售下滑歸因於天氣不好。
differentiate A from B|Good service differentiates our bank from its competitors.|好的服務讓我們銀行和競爭對手有所區隔。
be responsible for|She is responsible for the monthly sales report.|她負責每月的業績報表。
respond to|Please respond to the customer within 24 hours.|請在 24 小時內回覆顧客。
comply with|All products must comply with safety standards.|所有產品都必須符合安全標準。
be eligible for|Full-time staff are eligible for health insurance.|全職員工有資格享有健康保險。
recommend doing|I recommend doing a small pilot before the full launch.|我建議在全面上線前先做一個小型試行。
suggest doing|The consultant suggested doing a survey of current users.|顧問建議對現有使用者做問卷調查。
issue a refund|We will issue a refund within five business days.|我們會在五個工作天內辦理退款。
cancel an order|You can cancel an order before it is shipped.|出貨前你可以取消訂單。
exceed the budget|The new design may exceed the budget.|新設計可能會超出預算。
allocate resources|Managers must allocate resources carefully during busy months.|旺季時主管必須謹慎分配資源。
leverage existing resources|We can leverage existing resources instead of hiring more staff.|我們可以善用現有資源，不用再多請人。
meet customer demand|We added a night shift to meet customer demand.|我們加開夜班以滿足顧客需求。
run out of stock|Popular sizes often run out of stock during sales.|熱門尺寸在特價時常常賣完。
reduce lead time|Local suppliers help us reduce lead time.|在地供應商幫助我們縮短前置時間。
forecast accuracy|Better data improved our forecast accuracy.|更好的資料提高了我們的預測準確率。
contingency plan|We need a contingency plan in case the system fails.|我們需要一個應變計畫，以防系統故障。
identify the root cause|The team worked overnight to identify the root cause of the error.|團隊熬夜找出錯誤的根本原因。
mitigate operational risks|Regular audits help mitigate operational risks.|定期稽核有助於降低營運風險。
implement corrective actions|The supplier agreed to implement corrective actions immediately.|供應商同意立刻執行矯正措施。
establish a baseline|Before the change, we need to establish a baseline for processing time.|改變之前，我們需要建立處理時間的基準值。
conduct a feasibility study|The bank will conduct a feasibility study on mobile loans.|銀行會針對行動貸款進行可行性研究。
gain market traction|The app needs time to gain market traction.|這個 app 需要時間獲得市場接受。
customer acquisition|Customer acquisition costs have risen on social media.|在社群媒體上獲取新顧客的成本提高了。
customer retention|Fast support is key to customer retention.|快速的客服是留住顧客的關鍵。
marketing attribution|Marketing attribution shows that email brings the most sales.|行銷歸因顯示電子郵件帶來最多業績。
brand positioning|Our brand positioning is simple, honest banking.|我們的品牌定位是簡單、誠實的銀行服務。
contribute to|Good teamwork contributed to the success of the project.|良好的團隊合作促成了專案的成功。
address an issue|We held a meeting to address an issue with late payments.|我們開會處理延遲付款的問題。
reduced by|Processing time was reduced by 30%.|處理時間減少了 30%。
reduced to|Waiting time was reduced to five minutes.|等候時間減少到五分鐘。
longer than expected|The migration took longer than expected.|資料轉移比預期花了更久時間。
without compromising|We cut costs without compromising quality.|我們在不犧牲品質的情況下降低了成本。
in case|Bring an umbrella in case it rains.|帶把傘，以防下雨。
though|The hotel was small, though it was very clean.|那家飯店很小，不過非常乾淨。
since|Since the printer is broken, please send the file by email.|因為印表機壞了，請用電子郵件寄檔案。
beyond|The repair is beyond the scope of the warranty.|這項維修超出保固範圍。
throughout|The store will offer discounts throughout December.|這家店整個十二月都有折扣。
regarding|I am writing regarding your recent order.|我寫信是關於你最近的訂單。
allow|The new app allows customers to pay by phone.|新 app 讓顧客可以用手機付款。
prevent|Regular checks prevent small problems from getting worse.|定期檢查能防止小問題變嚴重。
expect|We expect the shipment to arrive on Friday.|我們預期這批貨週五到。
notice|Did you notice any errors in the report?|你有注意到報表裡有錯誤嗎？
handle|She handles all customer complaints in this region.|她處理這個地區所有的客訴。
deliver|The team delivered the project two days early.|團隊提早兩天交付專案。
achieve|We achieved our sales target in November.|我們十一月達成了業績目標。
affect|The road work may affect delivery times.|道路施工可能會影響配送時間。
purpose|The purpose of this meeting is to review the budget.|這次會議的目的是檢討預算。
outcome|We are waiting for the outcome of the interview.|我們在等面試的結果。
condition|The car is in excellent condition.|這台車的狀況非常好。
benefit|Flexible hours are a major benefit of this job.|彈性工時是這份工作的一大福利。
amount|Please enter the amount you want to transfer.|請輸入你要轉帳的金額。
quantity|Discounts depend on the quantity you order.|折扣取決於你訂購的數量。
progress|The manager asked for a progress report every Friday.|經理要求每週五交進度報告。
duty|Answering the phone is one of her main duties.|接電話是她的主要職責之一。
staff|All staff must attend the safety meeting.|所有員工都必須參加安全會議。
supervisor|Please ask your supervisor to sign the form.|請你的主管在表格上簽名。
department|She moved to the marketing department last year.|她去年調到行銷部門。
necessary|It is necessary to back up your files every day.|每天備份檔案是必要的。
entire|The entire office will be closed on Friday.|整個辦公室週五都會關閉。
specific|Please give a specific date for the delivery.|請給一個明確的送貨日期。
appropriate|Please wear appropriate clothing to the client meeting.|和客戶開會請穿著得體。
relevant|Only include information that is relevant to the decision.|只放和這個決定有關的資訊。
evaluation|Each employee receives a performance evaluation once a year.|每位員工一年做一次績效評估。
`;

export const BANK_EXAMPLES = Object.fromEntries(
  (RAW.trim() + '\n' + RAW2.trim())
    .split('\n')
    .map((line) => line.split('|'))
    .filter((p) => p.length === 3)
    .map(([w, ex, exZh]) => [w.trim(), { ex: ex.trim(), exZh: exZh.trim() }]),
);
