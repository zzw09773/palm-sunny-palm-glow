import{H as e,W as t}from"./dist-Dlxn0aAC.js";import{a as n,i as r,s as i}from"./knowledge-Rt2XtWIj.js";import{o as a}from"./index-BFWLwNJy.js";var o=a(`book-open`,[[`path`,{d:`M12 7v14`,key:`1akyts`}],[`path`,{d:`M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`,key:`ruj8y`}]]),s=a(`scale`,[[`path`,{d:`m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z`,key:`7g6ntu`}],[`path`,{d:`m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z`,key:`ijws7r`}],[`path`,{d:`M7 21h10`,key:`1b0cd5`}],[`path`,{d:`M12 3v18`,key:`108xh3`}],[`path`,{d:`M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2`,key:`3gwbw2`}]]),c=t(e(),1);function l(){return{status:`unreviewed`,actor:``,at:0}}function u(e,t,n){let r=n?.trim();return{status:e,actor:t.trim(),at:Date.now(),...r?{note:r}:{}}}function d(e){return e.trim().length>=2}function f(e){return e.filter(e=>e.severity===`block`&&e.type!==`coverage`&&!e.ack)}function p(e,t){return f(t).some(t=>t.relatedRowIds.length===0||t.relatedRowIds.includes(e))}function m(e,t){return e.filter(e=>e.human.status!==`rejected`&&e.human.status!==`confirmed`&&!p(e.id,t))}function h(e,t){let n=f(t);if(n.length)return{code:`open_blocks`,blockCount:n.length};let r=e.filter(e=>e.human.status===`confirmed`);return r.length===0?{code:`no_confirmed`}:r.filter(e=>!d(e.human.actor)||!e.human.at).length?{code:`unsigned`}:null}function g(e,t){return h(e,t)}function _(e,t){return h(e,t)}function v(e,t){if(e.code===`open_blocks`){let n=e.blockCount??1;return t===`draft`?`尚有 ${n} 則未知悉的阻擋項，不能生成初稿。請先在管控頁知悉並放行，或退回相關列。`:`尚有 ${n} 則未知悉的阻擋項。請先在管控頁知悉並放行，或退回相關列。`}return e.code===`no_confirmed`?t===`draft`?`至少確認一列，才能生成初稿。`:`至少確認一列，才會做法源檢索與策略分析。`:`已確認列缺少簽署人或時間，請重新確認。`}function y(e){return e?new Date(e).toLocaleString(`zh-Hant-TW`,{year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,hour12:!1}):``}var b=`臺灣桃園地方法院民事判決
113年度重訴字第218號

【第 1 頁】

原告  晨光精密工業股份有限公司
法定代理人  林承遠
訴訟代理人  鄭勻律師

被告  北辰機電有限公司
法定代理人  何子安

上列當事人間請求給付買賣價金等事件，本院於中華民國113年11月14日言詞辯論終結，判決如下：

主  文
被告應給付原告新臺幣捌佰貳拾萬元，及自民國一百十二年八月一日起至清償日止，按週年利率百分之五計算之利息。
原告其餘之訴駁回。
訴訟費用由被告負擔百分之八十，餘由原告負擔。
本判決第一項得假執行。但被告如以新臺幣捌佰貳拾萬元為原告預供擔保，得免為假執行。

事實及理由
一、原告主張：兩造於民國111年3月間就「CNC立式加工機一台（型號GX-860）」成立買賣契約，價金新臺幣1,000萬元，分兩期給付。原告已依約交付機器並完成安裝，被告僅給付第一期200萬元，餘款800萬元迭經催告仍拒不給付。雖被告抗辯機器精度不符規格，然兩造契約並未以第三方檢測為驗收條件，且被告自111年6月起即實際投產使用，應認已受領。為此請求給付價金800萬元及違約金200萬元。

【第 2 頁】

二、被告則以：兩造僅處於締約磋商階段，從未簽署書面契約；縱認契約成立，系爭機器主軸徑向跳動超出規格書所載0.003mm之標準，構成物之瑕疵，被告已於相當期間催告改善，原告拒不處理，被告自得拒絕給付價金，並請求減少價金。又違約金約定為200萬元，顯不相當，應予酌減。至原告所稱投產使用，係為避免產線停擺之暫時措施，不得視為驗收。

三、兩造不爭執事項：
（一）原告於111年6月15日將GX-860加工機運至被告龜山廠房，並有送貨簽收單（原證3）。
（二）被告於111年7月2日匯款200萬元至原告帳戶。
（三）被告自111年7月起以該機器進行零件加工。

【第 3 頁】

四、本院得心證之理由：
（一）買賣契約是否成立：按民法第345條、第153條，當事人就標的物及價金互相同意時，買賣契約即為成立，不以書面為必要。查兩造於111年3月18日會議紀錄（原證1）已載明機型、價金1,000萬元、交期及付款方式，嗣原告依該內容交貨，被告簽收並為部分給付，顯見意思表示合致。被告空言磋商，並不足採。故兩造買賣契約應認已成立。
（二）物之瑕疵：被告雖提出自行量測紀錄（被證2），主張主軸徑向跳動達0.008mm。惟該紀錄非由雙方會同或公正第三人作成，且被告收貨後持續使用逾一年始於本件訴訟中提出，依民法第356條，買受人應按物之性質，依通常程序從速檢查，遲延通知，視為承認其受領之物。本院認瑕疵抗辯不能成立。
（三）已付價金：兩造不爭執已付200萬元，原告請求餘額800萬元，應予准許。

【第 4 頁】

（四）違約金：契約會議紀錄載有「逾期給付按未付價金百分之二十計違約金」。原告請求200萬元。審酌被告已為部分給付、機器已實際投入生產、及兩造交易往來情況，依民法第252條酌減為20萬元。原告請求超過部分，不應准許。

五、從而，原告請求被告給付800萬元及法定遲延利息，為有理由；違約金超過20萬元部分應予駁回。據上論結，本件原告之訴為一部有理由、一部無理由，依民事訴訟法第79條、第389條第1項第5款，判決如主文。

中華民國113年11月28日
民事第二庭  法官  周子謙`,x=`民事上訴理由狀
案號：臺灣高等法院114年度上字第372號
上訴人即原審被告  北辰機電有限公司
被上訴人即原審原告  晨光精密工業股份有限公司
為不服臺灣桃園地方法院113年度重訴字第218號民事判決，依法提起上訴，謹陳述理由如下：

【第 1 頁】

上訴聲明
一、原判決不利於上訴人部分廢棄。
二、上開廢棄部分，被上訴人在第一審之訴駁回。
三、第一、二審訴訟費用由被上訴人負擔。

上訴理由
一、原審認定兩造買賣契約已經成立，適用法規顯有錯誤，且對重要證據未予斟酌。
兩造自始僅有口頭詢價及會議紀錄草稿，該紀錄未經雙方用印，性質上僅屬締約前磋商文件。民法第345條雖不以書面為成立要件，然機械設備交易慣例均以正式訂單及規格確認書為準。原審以會議紀錄加上事後交貨，逕認意思表示合致，忽略上訴人於111年4月6日函文（被證1）已明白表示「規格尚未確認，暫不成立契約」。原審對該函文未於判決理由中論斷，構成民事訴訟法第469條第6款判決不備理由。

【第 2 頁】

二、原審以上訴人未從速檢查即視為承認受領之物，與事實及證據明顯不符。
系爭機器主軸徑向跳動經上訴人於收貨當週即以廠內三次元量床檢測，結果為0.008mm，已超出規格書0.003mm。上訴人於111年6月22日以存證信函催告改善（被證3），有郵局執據可稽。原審謂「持續使用逾一年始提出」，與上開函文時點顯不相符。又原審以「自行量測非會同或第三人作成」即全盤否定檢測結果，對於上訴人聲請鑑定之請求未予准許，亦未說明何以無鑑定必要，採證違法。

三、原審認定上訴人已受領並投產，進而駁回減少價金抗辯，有矛盾。
送貨簽收單僅證明機器運達廠房，不能等同驗收合格。上訴人投產係為避免訂單違約之不得已措施，使用期間反覆當機，有維修工單（被證4）可證。原審一方面認定「實際投產即為受領」，他方面又對瑕疵是否存在未依職權調查，理由矛盾。

【第 3 頁】

四、違約金縱應酌減，原審減至20萬元過低，且原審准許餘款800萬元未扣除瑕疵減少之價金，判決結果顯失公平。
退步言，縱認契約成立，依民法第359條，買賣之物有瑕疵者，買受人得請求減少價金。以主軸精度偏差幅度，減少價金至少應達300萬元。原審全數准許800萬元價金，又僅將違約金酌減為20萬元，應予廢棄改判。

五、系爭機器之購置若與政府補助或公務機關採購有關，應優先適用政府採購法，原審逕依民法買賣規定，適用法規顯有錯誤。

謹狀
臺灣高等法院  公鑒
中華民國114年1月9日`,S=`民事起訴狀（一審）
案號：臺灣桃園地方法院113年度重訴字第218號
原告  晨光精密工業股份有限公司
被告  北辰機電有限公司
為請求給付買賣價金等事：

【第 1 頁】

訴之聲明
一、被告應給付原告新臺幣1,000萬元，及自民國112年8月1日起至清償日止，按週年利率百分之五計算之利息。
二、訴訟費用由被告負擔。

事實及理由
一、兩造於111年3月18日會議就GX-860立式加工機一台、價金1,000萬元、交期111年6月中旬及付款方式（簽約後200萬元、驗收後800萬元）達成合意，有會議紀錄（原證1）及會後寄送之規格書（原證2）可證。原告已於111年6月15日交貨，被告在送貨簽收單（原證3）蓋章收受。
二、被告於111年7月2日給付第一期200萬元後，餘款經原告於112年7月18日存證信函催告（原證4），迄今未付。
三、被告事後空言精度不符。惟規格書並未約定以第三方檢測為驗收停止條件；被告收貨後立即編入產線，顯已受領無訛。原告主張被告應給付餘款800萬元，並依會議紀錄「逾期給付按未付價金百分之二十計違約金」之約定，請求違約金200萬元。

【第 2 頁】

民事準備書狀（一審原告）
一、關於契約成立：會議紀錄已載明必要之點，其後交貨、簽收、部分付款均為履行行為，足以補強合意。被告111年4月6日函文僅稱「安裝條件再行確認」，並未否定買賣本身。
二、關於瑕疵：被告迄未提出會同檢測或公正第三人報告。其111年6月22日來函，原告已於111年6月28日回函（原證5）說明主軸精度於出廠報告（原證6）為0.002mm，符合規格，並請被告會同複測，被告未再回應。
三、原告維持原聲明。惟若法院認違約金過高，請依職權酌減時仍應考量被告占用機器生產所獲利益。

民事答辯狀（二審被上訴人，草稿摘錄）
被上訴人即一審原告就上訴理由答辯如下，供內部整理：
一、契約成立：原審依民法第153條、第345條認定，於法並無違誤。被證1函文並未表示「暫不成立契約」之意思，僅討論安裝時程。
二、檢查通知：縱有111年6月22日來函，其內容僅稱「運轉聲音偏大，請派人查看」，並未具體指出主軸徑向跳動數值，與上訴理由所稱存證信函內容並不一致，請鈞院調取原函核對。
三、減少價金：上訴人未於一審為預備之減少價金聲明，二審始行提出，是否合法，請被上訴人律師確認。`,C=`證據目錄（一審原告提出／本件被上訴人持有）

【第 1 頁】

原證1  111年3月18日兩造會議紀錄（載明GX-860、價金1,000萬元、交期及付款方式）
原證2  GX-860規格書（主軸徑向跳動標準0.003mm）
原證3  111年6月15日送貨簽收單（被告龜山廠蓋章）
原證4  112年7月18日催告給付存證信函及回執
原證5  111年6月28日原告回函（請會同複測）
原證6  出廠檢驗報告（主軸徑向跳動0.002mm）
原證7  被告111年7月2日匯款200萬元銀行明細

上訴人於一審提出：
被證1  111年4月6日被告函文（討論安裝條件）
被證2  被告廠內自行量測紀錄（記載0.008mm，未經會同）
被證3  111年6月22日被告來函及郵局執據
被證4  維修工單影本（一審未提出正本，本院卷內僅影本）

【第 2 頁】

缺件註記（法務內部）
一、上訴理由所稱「規格尚未確認，暫不成立契約」之原文，被證1現有版本並無此句，需調閱原件核對。
二、主軸精度之公正第三人鑑定報告：雙方均未提出。
三、被證4維修工單僅有影本，未說明與主軸跳動之對應關係。
四、上訴人主張「當週三次元量床檢測」，檢測原始數據檔未附。`,w=`demo-chen-guang-218`,T=`示範簽署（虛構）`,E=`完整產出示範，非正式簽署。`;function D(e=Date.now()){return{id:w,title:`晨光精密 對 北辰機電（買賣價金）`,createdAt:e,updatedAt:e,isDemo:!0,pipelineStatus:`complete`,pipelineStep:`2-6`,documents:[{id:`doc-judgment`,kind:`judgment`,name:`桃園地院113年度重訴字第218號判決`,text:b},{id:`doc-appeal`,kind:`appeal`,name:`北辰機電上訴理由狀`,text:x},{id:`doc-pleading`,kind:`pleading`,name:`晨光精密一審起訴狀及準備書狀`,text:S},{id:`doc-evidence`,kind:`evidence`,name:`證據目錄及缺件註記`,text:C}],meta:{caseNo:`臺灣高等法院114年度上字第372號`,court:`臺灣高等法院（原審：桃園地院113年度重訴字第218號）`,appellant:`北辰機電有限公司`,appellee:`晨光精密工業股份有限公司`,cause:`請求給付買賣價金等`},rows:[{id:`r1`,title:`買賣契約是否成立`,appeal:{text:`會議紀錄未經用印，僅屬磋商；111年4月6日函文已表示暫不成立契約，原審未予論斷。`,citation:{docId:`doc-appeal`,docName:`北辰機電上訴理由狀`,page:1,excerpt:`該紀錄未經雙方用印，性質上僅屬締約前磋商文件`},status:`mapped`},original:{text:`會議紀錄已載明機型、價金、交期及付款，其後交貨簽收並部分給付，意思表示合致，契約成立。`,citation:{docId:`doc-judgment`,docName:`桃園地院113年度重訴字第218號判決`,page:3,excerpt:`查兩造於111年3月18日會議紀錄（原證1）已載明機型、價金1,000萬元、交期及付款方式，嗣原告依該內容交貨，被告簽收並為部分給付，顯見意思表示合致`},status:`mapped`},claim:{text:`會議紀錄已合致必要之點；被證1僅討論安裝時程，並未否定買賣。`,citation:{docId:`doc-pleading`,docName:`晨光精密一審起訴狀及準備書狀`,page:2,excerpt:`會議紀錄已載明必要之點，其後交貨、簽收、部分付款均為履行行為，足以補強合意`},status:`mapped`},evidence:[{label:`原證1 會議紀錄`,citation:{docId:`doc-evidence`,docName:`證據目錄及缺件註記`,page:1,excerpt:`111年3月18日兩造會議紀錄（載明GX-860、價金1,000萬元、交期及付款方式）`}},{label:`原證3 送貨簽收單`,citation:{docId:`doc-evidence`,docName:`證據目錄及缺件註記`,page:1,excerpt:`111年6月15日送貨簽收單（被告龜山廠蓋章）`}},{label:`被證1 4/6函文（原文待核對）`,citation:{docId:`doc-evidence`,docName:`證據目錄及缺件註記`,page:2,excerpt:`上訴理由所稱「規格尚未確認，暫不成立契約」之原文，被證1現有版本並無此句，需調閱原件核對`}}],evidenceStatus:`partial`,confidence:`high`,human:l(),advice:null,gaps:[`被證1現有版本找不到上訴理由所引「暫不成立契約」原句，需調閱原件。`],aiNote:`對齊清楚。攻擊點在原審是否漏未論斷被證1，屬程序指摘，宜先核對函文原文再寫。`},{id:`r2`,title:`物之瑕疵與從速檢查義務`,appeal:{text:`收貨當週已檢測0.008mm，並於111年6月22日存證信函催告；原審謂一年後才提出，與函文時點不符。`,citation:{docId:`doc-appeal`,docName:`北辰機電上訴理由狀`,page:2,excerpt:`上訴人於111年6月22日以存證信函催告改善（被證3），有郵局執據可稽。原審謂「持續使用逾一年始提出」，與上開函文時點顯不相符`},status:`mapped`},original:{text:`自行量測非會同或第三人作成，且使用逾一年始提出，依民法第356條視為承認受領之物。`,citation:{docId:`doc-judgment`,docName:`桃園地院113年度重訴字第218號判決`,page:3,excerpt:`該紀錄非由雙方會同或公正第三人作成，且被告收貨後持續使用逾一年始於本件訴訟中提出，依民法第356條，買受人應按物之性質，依通常程序從速檢查，遲延通知，視為承認其受領之物`},status:`mapped`},claim:{text:`6/22來函僅稱運轉聲音偏大，未指出跳動數值；出廠報告為0.002mm，且已請會同複測。`,citation:{docId:`doc-pleading`,docName:`晨光精密一審起訴狀及準備書狀`,page:2,excerpt:`其111年6月22日來函，原告已於111年6月28日回函（原證5）說明主軸精度於出廠報告（原證6）為0.002mm，符合規格，並請被告會同複測，被告未再回應`},status:`mapped`},evidence:[{label:`原證6 出廠檢驗報告`,citation:{docId:`doc-evidence`,docName:`證據目錄及缺件註記`,page:1,excerpt:`出廠檢驗報告（主軸徑向跳動0.002mm）`}},{label:`原證5 6/28回函`,citation:{docId:`doc-evidence`,docName:`證據目錄及缺件註記`,page:1,excerpt:`111年6月28日原告回函（請會同複測）`}},{label:`被證3 6/22來函`,citation:{docId:`doc-evidence`,docName:`證據目錄及缺件註記`,page:1,excerpt:`111年6月22日被告來函及郵局執據`}}],evidenceStatus:`partial`,confidence:`medium`,human:l(),advice:null,gaps:[`公正第三人鑑定報告雙方均未提出。`,`上訴人主張之三次元量床原始數據檔未附。`,`6/22來函實際文字（聲音偏大 vs 精度數值）兩造說法不一致，需調原函。`],aiNote:`這列是原審理由與上訴理由衝突最明顯之處。表上先並列，不評勝負。請核對被證3原文後再決定要不要補鑑定聲請。`},{id:`r3`,title:`送貨簽收是否等於驗收／受領`,appeal:{text:`簽收僅證明運達，投產是避免訂單違約的暫時措施，不能視為驗收合格。`,citation:{docId:`doc-appeal`,docName:`北辰機電上訴理由狀`,page:2,excerpt:`送貨簽收單僅證明機器運達廠房，不能等同驗收合格`},status:`mapped`},original:{text:`不爭執交貨簽收，且自111年7月起以該機器加工；實際投產使用應認已受領。`,citation:{docId:`doc-judgment`,docName:`桃園地院113年度重訴字第218號判決`,page:2,excerpt:`被告自111年7月起以該機器進行零件加工`},status:`mapped`},claim:{text:`簽收後立即編入產線，規格書未以第三方檢測為驗收停止條件。`,citation:{docId:`doc-pleading`,docName:`晨光精密一審起訴狀及準備書狀`,page:1,excerpt:`規格書並未約定以第三方檢測為驗收停止條件；被告收貨後立即編入產線，顯已受領無訛`},status:`mapped`},evidence:[{label:`原證3 送貨簽收單`,citation:{docId:`doc-evidence`,docName:`證據目錄及缺件註記`,page:1,excerpt:`111年6月15日送貨簽收單（被告龜山廠蓋章）`}},{label:`被證4 維修工單（僅影本）`,citation:{docId:`doc-evidence`,docName:`證據目錄及缺件註記`,page:1,excerpt:`維修工單影本（一審未提出正本，本院卷內僅影本）`}}],evidenceStatus:`partial`,confidence:`medium`,human:l(),advice:null,gaps:[`被證4僅有影本，且未說明與主軸跳動之對應關係。`],aiNote:`法律爭點是「受領」與「驗收合格」是否同一。表內只陳列兩造用法，不替你下結論。`},{id:`r4`,title:`價金餘額與違約金酌減`,appeal:{text:`縱契約成立，應依民法第359條減少價金至少300萬元；違約金減至20萬元過低。`,citation:{docId:`doc-appeal`,docName:`北辰機電上訴理由狀`,page:3,excerpt:`依民法第359條，買賣之物有瑕疵者，買受人得請求減少價金。以主軸精度偏差幅度，減少價金至少應達300萬元`},status:`mapped`},original:{text:`餘款800萬元准許；違約金依民法第252條由200萬元酌減為20萬元。`,citation:{docId:`doc-judgment`,docName:`桃園地院113年度重訴字第218號判決`,page:4,excerpt:`審酌被告已為部分給付、機器已實際投入生產、及兩造交易往來情況，依民法第252條酌減為20萬元`},status:`mapped`},claim:{text:`請求餘款800萬元及違約金200萬元；若法院認違約金過高，酌減時應考量占用生產利益。`,citation:{docId:`doc-pleading`,docName:`晨光精密一審起訴狀及準備書狀`,page:1,excerpt:`原告主張被告應給付餘款800萬元，並依會議紀錄「逾期給付按未付價金百分之二十計違約金」之約定，請求違約金200萬元`},status:`mapped`},evidence:[{label:`原證7 已付200萬元明細`,citation:{docId:`doc-evidence`,docName:`證據目錄及缺件註記`,page:1,excerpt:`被告111年7月2日匯款200萬元銀行明細`}},{label:`原證4 催告存證信函`,citation:{docId:`doc-evidence`,docName:`證據目錄及缺件註記`,page:1,excerpt:`112年7月18日催告給付存證信函及回執`}}],evidenceStatus:`mapped`,confidence:`high`,human:l(),advice:null,gaps:[`減少價金300萬元之計算依據未見於卷內鑑定或估價資料。`,`內部註記：上訴人未於一審為預備之減少價金聲明，二審始提出是否合法，待律師確認。`],aiNote:`金額列可對上原文。減少價金是否為二審新攻擊方法，屬重大程序判斷，保留人工審查，系統不建議策略。`},{id:`r5`,title:`是否應改依政府採購法`,appeal:{text:`機器購置若與政府補助或公務採購有關，應優先適用政府採購法，原審逕依民法買賣，適用法規錯誤。`,citation:{docId:`doc-appeal`,docName:`北辰機電上訴理由狀`,page:3,excerpt:`系爭機器之購置若與政府補助或公務機關採購有關，應優先適用政府採購法`},status:`mapped`},original:{text:`原審未論及政府採購法。`,citation:null,status:`missing`},claim:{text:`我方書狀未處理此一指摘。`,citation:null,status:`missing`},evidence:[],evidenceStatus:`missing`,confidence:`low`,human:l(),advice:null,gaps:[`知識庫目前沒有政府採購法、採購契約或相關函釋。`],aiNote:`此列用來示範法源涵蓋不足：對得上上訴原文，但庫內沒有可引用的有效法源。`}],alerts:[{id:`a1`,type:`missing_doc`,severity:`warn`,message:`缺公正第三人鑑定報告（雙方均未提出）。`,relatedRowIds:[`r2`,`r4`]},{id:`a2`,type:`gap`,severity:`block`,message:`被證1現有版本找不到上訴理由所引「暫不成立契約」原句，需調閱原件。`,relatedRowIds:[`r1`]},{id:`a3`,type:`contradiction`,severity:`warn`,message:`6/22來函內容兩造說法不一致：上訴理由稱已通知精度數值，我方書狀稱僅提及運轉聲音偏大。`,relatedRowIds:[`r2`]},{id:`a4`,type:`gap`,severity:`info`,message:`被證4維修工單僅有影本，且與主軸跳動之對應關係未說明。`,relatedRowIds:[`r3`]},{id:`a5`,type:`gap`,severity:`block`,message:`減少價金是否為二審新攻擊方法，屬重大法律判斷，已標待確認。`,relatedRowIds:[`r4`]},{id:`a6`,type:`gap`,severity:`warn`,message:`上訴指摘應適用政府採購法。原審與我方書狀均未論及，且知識庫無該法。`,relatedRowIds:[`r5`]}],phase:`mapped`,draft:null}}var O={r1:{strength:`strong`,coverage:`ok`,strategy:`契約成立可守：民法第153、345條不以書面為必要。被證1「暫不成立契約」原句卷內對不上，答辯前先調原件，未核對前不要在狀上斷言有無此句。原審漏論該函，最多構成應予補充論述，不當然翻盤。`,risks:[`若原件確有「暫不成立契約」，民訴第469條第6款不備理由指摘會變重。`,`未核對函文即在狀上否認，可能被抓前後不一。`],sources:[{entryId:`civ-153`,title:`民法第153條`,kind:`statute`,excerpt:`當事人互相表示意思一致者，無論其為明示或默示，契約即為成立。`},{entryId:`civ-345`,title:`民法第345條`,kind:`statute`,excerpt:`當事人就標的物及其價金互相同意時，買賣契約即為成立。`},{entryId:`t-01`,title:`教學要旨：買賣不以書面為成立要件`,kind:`precedent`,excerpt:`買賣契約為不要式契約。當事人就標的物及價金互相同意時即為成立。`},{entryId:`ccp-469`,title:`民事訴訟法第469條第6款`,kind:`statute`,excerpt:`判決不備理由或理由矛盾者。`},{entryId:`op-01`,title:`內部意見：函文原件核對`,kind:`internal`,excerpt:`未核對前，不在書狀中直接斷言「並無此句」或「確有此句」。`}].map(r)},r2:{strength:`medium`,coverage:`ok`,strategy:`以被證3原文為準，對照「聲音偏大」與「精度數值」兩套說法。民法第356條通知須足以特定瑕疵。鑑定列備位，不在答辯中自認跳動數值。`,risks:[`函文若已具體指摘主軸跳動，從速檢查抗辯可能動搖。`,`雙方皆無第三人鑑定，精度事實仍屬待證。`],sources:[{entryId:`civ-356`,title:`民法第356條`,kind:`statute`,excerpt:`買受人應按物之性質，依通常程序從速檢查其所受領之物。`},{entryId:`civ-354`,title:`民法第354條`,kind:`statute`,excerpt:`出賣人並應擔保其物於危險移轉時，具有其所保證之品質。`},{entryId:`t-03`,title:`教學要旨：從速檢查之通知內容`,kind:`precedent`,excerpt:`僅稱「運轉聲音偏大、請派人查看」，與具體指摘「主軸徑向跳動數值」之證明力不同。`},{entryId:`op-03`,title:`內部意見：鑑定聲請評估`,kind:`internal`,excerpt:`聲請鑑定是程序選項，不是對精度數值的自認。`}].map(r)},r3:{strength:`medium`,coverage:`thin`,strategy:`區辨「交付／簽收」與「承認無瑕疵」。簽收單證明運達，不能直接等同驗收合格。知識庫對此主要是教學要旨，民法第354條僅間接相關，標示涵蓋偏薄。`,risks:[`使用逾一年且持續加工，法院仍可能認為已受領。`,`被證4僅影本，與主軸跳動對應關係弱。`],sources:[{entryId:`t-02`,title:`教學要旨：送貨簽收與驗收合格`,kind:`precedent`,excerpt:`送貨簽收通常僅證明標的物已交付至指定處所，不能當然等同買受人承認物無瑕疵或驗收合格。`},{entryId:`civ-354`,title:`民法第354條`,kind:`statute`,excerpt:`物之出賣人對於買受人，應擔保其物依第三百七十三條之規定危險移轉於買受人時無滅失或減少其價值之瑕疵`}].map(r)},r4:{strength:`unclear`,coverage:`ok`,strategy:`餘款800萬元與已付200萬元事實清楚，可守。違約金20萬元屬原審已酌減，二審爭執幅度需指出顯失公平。減少價金300萬元若為二審新攻擊方法，屬重大程序判斷，未確認前不寫進答辯聲明。`,risks:[`民訴第446條可能擋住二審始提出之減少價金。`,`減少價金欠缺鑑定或估價基礎。`],sources:[{entryId:`civ-252`,title:`民法第252條`,kind:`statute`,excerpt:`約定之違約金額過高者，法院得減至相當之數額。`},{entryId:`civ-359`,title:`民法第359條`,kind:`statute`,excerpt:`買賣因物有瑕疵，而出賣人應負擔保之責者，買受人得解除其契約或請求減少其價金。`},{entryId:`ccp-446`,title:`民事訴訟法第446條`,kind:`statute`,excerpt:`當事人不得提出新攻擊或防禦方法。`},{entryId:`t-05`,title:`教學要旨：二審始請求減少價金`,kind:`precedent`,excerpt:`減少價金為獨立之權利主張。若當事人於第一審未為該聲明，第二審始行提出，應檢視民事訴訟法第446條各款例外。`}].map(r)},r5:n(`是否應改依政府採購法`)};function k(e){return e.map(e=>({...e,advice:O[e.id]??e.advice}))}function A(e,t){let n=t.filter(e=>e.human.status===`confirmed`),r=n.filter(e=>e.advice?.coverage===`insufficient`),i=n.filter(e=>e.advice?.coverage!==`insufficient`),a=i.map((e,t)=>{let n=e.advice,r=(n?.sources??[]).filter(e=>e.citeClass===`binding`||e.citeClass===`internal`),i=(n?.sources??[]).filter(e=>e.citeClass===`teaching`),a=r.map(e=>`${e.title}（${e.force===`in_force`?`現行有效`:`內部仍採用`}，${e.versionDate}：${e.excerpt}）`).join(`；`)||`（無可引用之有效法源）`;return{id:`sec-${t+1}`,rowId:e.id,heading:`關於「${e.title}」${n?.coverage===`thin`?`（法源偏薄）`:``}`,body:[`上訴意旨略以：${e.appeal.text}`,`原審認定：${e.original.text}`,`被上訴人既有主張：${e.claim.text}`,n?.strategy?`答辯方向（供審閱）：${n.strategy}`:``,`所憑法源（僅現行有效或內部仍採用）：${a}`,i.length?`內部對照（不得引為實務）：${i.map(e=>e.title).join(`、`)}`:``,e.gaps.length?`仍待確認：${e.gaps.join(`；`)}`:``].filter(Boolean).join(`

`)}}),o=r.map(e=>({id:`skip-${e.id}`,rowId:e.id,heading:`未撰寫：${e.title}`,body:`本爭點因知識庫涵蓋不足，系統未撰寫答辯理由。請補有效法源或內部意見後重跑，不得把空白當成已判斷。`}));return{title:`${e.appellee||`被上訴人`} 民事答辯狀初稿`,disclaimer:`本文件為內部工作初稿，須經承辦律師審閱用印後始得使用。示範卷宗為虛構。系統不保證法律效果，亦不得作為已送件書狀。教學要旨不得作為實務裁判字號。法源涵蓋不足之列未撰寫。`,caption:`案號：${e.caseNo}\n被上訴人：${e.appellee}\n上訴人：${e.appellant}\n為${e.cause}事件，依法提出答辯事：`,statement:i.length===0?`（無可寫入之爭點，未擬答辯聲明）`:[`一、上訴駁回。`,`二、第二審訴訟費用由上訴人負擔。`,i.some(e=>e.id===`r4`)?`三、如鈞院認違約金仍應再酌減，請在原審已酌減範圍內審酌，並請駁回減少價金之新攻擊方法（程序爭點待承辦律師確認）。`:``].filter(Boolean).join(`
`),sections:[...a,...o],closing:`綜上，請鈞院駁回上訴。本件初稿僅供內部審閱。引用法源均來自知識庫現行條文或仍採用之內部意見；教學要旨僅內部對照。政府採購法爭點因知識庫涵蓋不足未撰寫。

謹狀
臺灣高等法院  公鑒`,generatedAt:Date.now()}}function j(e=Date.now()){let t=D(e),n=k(t.rows.map(t=>({...t,human:{status:`confirmed`,actor:T,at:e,note:E}}))),r=i(t.alerts,n).map(t=>t.severity===`block`&&t.type!==`coverage`?{...t,ack:{actor:T,at:e,note:`示範已知悉阻擋項，非正式簽署。`}}:t);return{...t,rows:n,alerts:r,pipelineStatus:`complete`,pipelineStep:`s7`,phase:`drafted`,draft:A(t.meta,n)}}var M=e=>{let t,n=new Set,r=(e,r)=>{let i=typeof e==`function`?e(t):e;if(!Object.is(i,t)){let e=t;t=r??(typeof i!=`object`||!i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>o,subscribe:e=>(n.add(e),()=>n.delete(e))},o=t=e(r,i,a);return a},N=(e=>e?M(e):M),P=e=>e;function F(e,t=P){let n=c.useSyncExternalStore(e.subscribe,c.useCallback(()=>t(e.getState()),[e,t]),c.useCallback(()=>t(e.getInitialState()),[e,t]));return c.useDebugValue(n),n}var I=e=>{let t=N(e),n=e=>F(t,e);return Object.assign(n,t),n},L=(e=>e?I(e):I);function R(e,t){let n;try{n=e()}catch{return}return{getItem:e=>{let r=e=>e===null?null:JSON.parse(e,t?.reviver),i=n.getItem(e)??null;return i instanceof Promise?i.then(r):r(i)},setItem:(e,r)=>n.setItem(e,JSON.stringify(r,t?.replacer)),removeItem:e=>n.removeItem(e)}}var z=e=>t=>{try{let n=e(t);return n instanceof Promise?n:{then(e){return z(e)(n)},catch(e){return this}}}catch(e){return{then(e){return this},catch(t){return z(t)(e)}}}},B=(e,t)=>(n,r,i)=>{let a={storage:R(()=>window.localStorage),partialize:e=>e,version:0,merge:(e,t)=>({...t,...e}),...t},o=!1,s=0,c=new Set,l=new Set,u=a.storage;if(!u)return e((...e)=>{console.warn(`[zustand persist middleware] Unable to update item '${a.name}', the given storage is currently unavailable.`),n(...e)},r,i);let d=()=>{let e=a.partialize({...r()});return u.setItem(a.name,{state:e,version:a.version})},f=i.setState;i.setState=(e,t)=>(f(e,t),d());let p=e((...e)=>(n(...e),d()),r,i);i.getInitialState=()=>p;let m,h=()=>{if(!u)return;let e=++s;o=!1,c.forEach(e=>e(r()??p));let t=a.onRehydrateStorage?.call(a,r()??p)||void 0;return z(u.getItem.bind(u))(a.name).then(e=>{if(e){if(typeof e.version==`number`&&e.version!==a.version){if(a.migrate){let t=a.migrate(e.state,e.version);return t instanceof Promise?t.then(e=>[!0,e]):[!0,t]}console.error(`State loaded from storage couldn't be migrated since no migrate function was provided`)}else return[!1,e.state]}return[!1,void 0]}).then(t=>{if(e!==s)return;let[i,o]=t;if(m=a.merge(o,r()??p),n(m,!0),i)return d()}).then(()=>{e===s&&(t?.(r(),void 0),m=r(),o=!0,l.forEach(e=>e(m)))}).catch(n=>{e===s&&t?.(void 0,n)})};return i.persist={setOptions:e=>{a={...a,...e},e.storage&&(u=e.storage)},clearStorage:()=>{++s,u?.removeItem(a.name)},getOptions:()=>a,rehydrate:()=>h(),hasHydrated:()=>o,onHydrate:e=>(c.add(e),()=>{c.delete(e)}),onFinishHydration:e=>(l.add(e),()=>{l.delete(e)})},a.skipHydration||h(),m||p};function V(e){let t=new Set(e.filter(e=>e.text.trim()).map(e=>e.kind)),n=[];return t.has(`judgment`)||n.push({id:`miss-judgment`,type:`missing_doc`,severity:`block`,message:`尚未上傳一審判決，無法對原審理由。`,relatedRowIds:[]}),t.has(`appeal`)||n.push({id:`miss-appeal`,type:`missing_doc`,severity:`block`,message:`尚未上傳上訴理由，無法拆爭點。`,relatedRowIds:[]}),t.has(`pleading`)||n.push({id:`miss-pleading`,type:`missing_doc`,severity:`warn`,message:`尚未上傳我方歷次書狀，「我方既有主張」欄將標待確認。`,relatedRowIds:[]}),t.has(`evidence`)||n.push({id:`miss-evidence`,type:`missing_doc`,severity:`warn`,message:`尚未上傳證據目錄或附件，「相關證據」欄將不完整。`,relatedRowIds:[]}),n}function H(e){return{...e,updatedAt:Date.now()}}function U(e,t){if(e.human?.status)return e.human;let n=e.humanStatus??`unreviewed`;return n===`unreviewed`?l():{status:n,actor:`（舊資料，簽署人未記錄）`,at:t}}function W(e){return{...e,phase:e.phase??(e.rows?.length?`mapped`:`intake`),draft:e.draft??null,rows:(e.rows??[]).map(t=>({...t,human:U(t,e.updatedAt??e.createdAt??0),advice:t.advice?{...t.advice,coverage:t.advice.coverage??`ok`,sources:(t.advice.sources??[]).map(e=>e.force?e:r(e))}:null}))}}var G=L()(B((e,t)=>({cases:[],signer:``,hydrated:!1,setHydrated:()=>e({hydrated:!0}),setSigner:t=>e({signer:t}),upsert:t=>e(e=>{let n=H(W(t)),r=e.cases.findIndex(e=>e.id===n.id);if(r<0)return{cases:[n,...e.cases]};let i=[...e.cases];return i[r]=n,{cases:i}}),remove:t=>e(e=>({cases:e.cases.filter(e=>e.id!==t)})),get:e=>t().cases.find(t=>t.id===e),ensureDemo:()=>{let t=D();return e(e=>({cases:[t,...e.cases.filter(e=>e.id!==w)]})),t},finishDemo:()=>{let t=j();return e(e=>({cases:[t,...e.cases.filter(e=>e.id!==w)]})),t},createBlank:t=>{let n={id:`case-${crypto.randomUUID()}`,title:t.trim()||`未命名案件`,createdAt:Date.now(),updatedAt:Date.now(),documents:[],meta:{caseNo:``,court:``,appellant:``,appellee:``,cause:``},rows:[],alerts:V([]),pipelineStatus:`idle`,pipelineStep:``,phase:`intake`,draft:null};return e(e=>({cases:[n,...e.cases]})),n},updateDocuments:(t,n)=>e(e=>({cases:e.cases.map(e=>e.id===t?H({...e,documents:n,alerts:[...V(n),...e.alerts.filter(e=>e.type!==`missing_doc`)]}):e)})),patch:(t,n)=>e(e=>({cases:e.cases.map(e=>e.id===t?H({...e,...n}):e)})),setRowHuman:(t,n,r,i,a)=>d(i)?(e(e=>({cases:e.cases.map(e=>e.id===t?H({...e,rows:e.rows.map(e=>e.id===n?{...e,human:u(r,i,a)}:e)}):e)})),!0):!1,confirmClearRows:(n,r)=>{if(!d(r))return{confirmed:0,skipped:0};let i=t().cases.find(e=>e.id===n);if(!i)return{confirmed:0,skipped:0};let a=new Set(m(i.rows,i.alerts).map(e=>e.id)),o=a.size,s=i.rows.filter(e=>e.human.status!==`rejected`&&e.human.status!==`confirmed`&&!a.has(e.id)).length;return e(e=>({cases:e.cases.map(e=>e.id===n?H({...e,rows:e.rows.map(e=>a.has(e.id)?{...e,human:u(`confirmed`,r)}:e)}):e)})),{confirmed:o,skipped:s}},ackAlert:(t,n,r,i)=>{if(!d(r)||i.trim().length<4)return!1;let a=!1;return e(e=>({cases:e.cases.map(e=>{if(e.id!==t)return e;let o=e.alerts.map(e=>e.id===n?(a=!0,{...e,ack:{actor:r.trim(),at:Date.now(),note:i.trim()}}):e);return H({...e,alerts:o})})})),a}}),{name:`duizhao-v4`,partialize:e=>({cases:e.cases,signer:e.signer}),skipHydration:!0}));function K(){return Promise.resolve(G.persist.rehydrate()).then(()=>void 0)}export{o as _,k as a,_ as c,y as d,v as f,s as g,p as h,w as i,g as l,f as m,G as n,A as o,d as p,V as r,D as s,K as t,m as u};