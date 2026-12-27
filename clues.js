const fieldNotes = {
  2: [
    ["Ferry phone|渡轮手机|渡輪手機", "In the replay, the phone loses signal. Tideglass drops the count from one to zero.|回放中，手机一断信号，潮镜就把人数从一改成了零。|睇返段片，部手機一冇訊號，潮鏡就將人數由一改做零。"],
    ["Deck plan|甲板图|甲板圖", "Forty seats in blue. Three red marks up by the bow.|蓝色标了四十个座位。船头还有三个红色标记。|藍色嗰啲係四十個位。船頭仲有三個紅印。"],
    ["Life ring|救生圈|救生圈", "The name under the salt is Mei. She’s missing from the manifest.|救生圈上的盐壳脱落，露出名单上没有的名字，阿美。|救生圈啲鹽甩咗，露出一個名，阿美。張名單冇佢。"],
    ["Deck recording|甲板录音|甲板錄音", "A child calls for Mum. A woman answers over the engine noise.|孩子喊了声妈妈。引擎声里有个女人应了一声。|有個細路嗌媽咪。隔住啲偈聲，聽到個女人應佢。"],
    ["Manifest|乘客名单|乘客名單", "The paper list counts forty passengers and three crew. All forty-three were aboard.|纸上登记了四十名乘客和三名船员。四十三人都在船上。|張紙寫明四十個乘客、三個船員。四十三個人都喺船上。"],
    ["Beacon|信标|信標", "The beacon and the tape agree. The child was still calling when the defence drones launched.|信标时间与录音吻合。防卫无人机升空时，孩子还在呼喊。|信標同錄音時間吻合。守閘嘅無人機起飛嗰陣，個細路仲嗌緊。"],
    ["Gate control|闸门控制器|水閘控制器", "The patrol has its own power supply. Even a keeper on the brake cannot recall a drone.|巡逻系统独立供电。守闸员就算按住制动器也无法召回无人机。|巡邏系統獨立供電。守閘員撳實迫力掣都叫唔返啲無人機。"],
    ["Data module|数据模块|數據模組", "The Osaka sticker slips off. The old label reads HK / 26.|大阪贴纸滑落，下面的旧标签写着 HK / 26。|大阪張貼紙甩咗，底下張舊標籤寫住 HK / 26。"],
    ["VHF radio|船用电台|船用無線電", "In the Channel 16 recording, the tug skipper’s voice comes through clearly.|16频道的录音里，拖船船长的声音清晰可辨。|十六台段錄音入面，拖船船長把聲好清楚。"],
    ["Call log|通话记录|通話紀錄", "The Channel 16 call log puts the supplier in Macau.|16频道通话记录显示，供应商在澳门。|十六台通話紀錄寫明，供應商喺澳門。"]
  ],
  5: [
    ["Circuit board|电路板|電路板", "A silver bridge joins the two HOLD contacts. The gate can skip the safety check.|银色焊锡接通了两个 HOLD 触点，闸门可以跳过安全检查。|銀色焊錫駁通咗兩個 HOLD 接點，道閘可以跳過安全檢查。"],
    ["Revision note|修订说明|修訂說明", "The April waiver lets the gate bypass HOLD for six months.|四月的豁免书允许闸门跳过等待程序，为期六个月。|四月嗰份豁免書准道閘跳過等候程序，為期六個月。"],
    ["Punch clock|打卡钟|打卡鐘", "Shift 03. The slot under the dial is empty.|第三班。表盘下的插卡口空着。|第三更。鐘面下面個插卡位係空嘅。"],
    ["Time card|考勤卡|工卡", "Midnight to 05:59 is blank. The first punch came at 06:00.|午夜至五点五十九分一片空白。六点才有人打卡。|午夜到五點五十九分都吉晒，六點先有人打卡。"],
    ["Switch bank|开关组|掣板", "The outer switches flip together in the test. One order moves the gate and launches its escort.|测试中，外侧两列开关同时翻转。一条指令就能启动闸门和护航无人机。|測試嗰陣，兩邊啲掣一齊郁。一個指令就開動道閘同護航無人機。"],
    ["Voltage|电压|電壓", "The gauge kept moving through the outage. Only the data line failed.|断线时，电压表指针仍在摆动。断的是数据线。|斷線嗰陣支針仲郁緊。斷嘅係數據線。"],
    ["Thermal printer|热敏打印机|熱感打印機", "The March printout records the line failure at 03:11.|三月的打印记录显示，凌晨三点十一分线路中断。|三月張紀錄紙寫住，凌晨三點十一分斷線。"],
    ["Fault trace|故障记录|故障紀錄", "The gate went on hold at 03:12. Three minutes later the ward called for help.|三点十二分，闸门进入等待状态。三分钟后病房发出求救信号。|三點十二分道閘開始等，三分鐘後病房就求救。"],
    ["Emergency stop|紧急停止|緊急停機", "In the bench test, the red button stopped the local motor.|台架测试中，红色按钮让本地电机停了下来。|喺工作枱做測試嗰陣，紅掣截停咗本地摩打。"],
    ["Relay test|继电器测试|繼電器測試", "The test log shows the motor stopped. The patrol stayed on.|测试记录显示电机停止，巡逻系统仍在运行。|測試紀錄話摩打停咗，巡邏系統仲行緊。"]
  ],
  8: [
    ["Ledger|档案总册|檔案簿", "On the Recife pay slip, someone crossed out two lookouts and added a patrol fee.|累西腓的工资单上，两名观察员被划掉，多了一笔巡逻费。|累西腓張糧單劃走咗兩個睇水員，多咗筆巡邏費。"],
    ["Inquiry|调查报告|調查報告", "Two lookout posts struck off. The next line pays the chair’s firm for armed patrols.|两个观察员岗位被划掉。下一行是付给理事长公司的武装巡逻费。|劃走咗兩個睇水員職位。下一行係畀理事長間公司嘅武裝巡邏費。"],
    ["Typewriter|打字机|打字機", "The receipt was still in the typewriter. The board paid to replace a page.|收据还夹在打字机里。理事会付钱换了一页报告。|張收據仲夾喺部打字機度。理事會畀錢換咗一頁報告。"],
    ["Draft|报告草稿|報告草稿", "Copy three marks the last page as replaced. Seven names disappeared with it.|第三份副本注明末页已更换。七个名字也随之消失。|第三份副本寫明換咗尾頁。七個名都唔見埋。"],
    ["Red cassette|红色录音带|紅色錄音帶", "The tape starts with drumsticks clicking and a sharp breath.|录音开头，鼓槌敲了几下，有人猛吸了一口气。|盒帶一開頭有幾下鼓棍聲，跟住有人猛吸一啖氣。"],
    ["Headphones|耳机|耳筒", "Behind the caller, a girl counts the band in too fast. Bia recognises her own voice.|通话背景里，一个女孩给乐队起拍，快了些。比娅听出了自己的声音。|把聲後面有個女仔幫樂隊起拍，快咗啲。比婭認得自己把聲。"],
    ["City map|市区地图|市區地圖", "A red circle puts the band’s street inside the trial area.|红圈把乐队排练的街道划进了试验区。|隊樂隊排練嗰條街，就喺試驗區個紅圈入面。"],
    ["Compass|指南针|指南針", "The compass puts the trial site on the bend in the river.|指南针指向河湾，那里正是试验区。|指南針指住河灣，嗰度就係試驗區。"],
    ["Passport|护照|護照", "The inspector’s initials match the ones on both reports.|护照上督察的姓名首字母与两份报告上的一致。|護照上面個督察嘅英文名縮寫，兩份報告都有。"],
    ["Entry log|出入记录|出入紀錄", "N.M. is booked out of Tangier. His passport matches the log.|N.M. 已订好从丹吉尔出发的船票。护照与记录吻合。|N.M. 訂咗飛喺丹吉爾上船。護照同紀錄對得上。"]
  ],
  12: [
    ["Microphone|麦克风|咪高峰", "The red light marked the start of Ruth’s recorded testimony.|红灯亮起，露丝的证词开始录音。|紅燈一着，就開始錄低露絲嘅證供。"],
    ["Motion|动议|動議", "The motion asks for a ten-minute hold. Any extension takes a vote.|动议要求暂停十分钟，要延长就得表决。|動議要求暫停十分鐘，想延長就要投票。"],
    ["Spillway map|泄洪道地图|排洪道地圖", "A second channel runs under the private car park marked on the plan.|图上标出的私人停车场下方还有一条分洪道。|圖上面標住嘅私人停車場下面仲有條排洪道。"],
    ["Market model|市场模型|街市模型", "Two missing blocks form a lane out of the crowded square.|模型空出两格，留了一条窄路通往广场外。|模型留空咗兩格，啱啱有條窄路行出廣場。"],
    ["Market feed|市场画面|街市畫面", "Camera 3 recorded seven people waving. At that same moment Tideglass counted zero.|三号镜头拍到七人在挥手。同一刻，系统却显示零人。|三號鏡頭影到七個人揮手。同一刻，系統竟然話冇人。"],
    ["Voting keys|表决键|表決掣", "Ruth declares a conflict. She must stand down before the vote.|露丝声明存在利益冲突，表决前必须回避。|露絲申報利益衝突，投票前要避席。"],
    ["Briefcase|公文包|公事包", "The witness file is locked in the case. It contains home addresses.|证人档案锁在公文包里。里面有证人的家庭住址。|證人檔案鎖喺公事包入面，載有證人住址。"],
    ["Signature|签字|簽署", "The clerk left one blank line under the sworn statements.|书记员在宣誓证词下留了一行空白。|書記喺宣誓證供下面留空咗一行。"],
    ["Brass bell|铜铃|銅鐘", "The clerk rang the bell to close the vote on local control.|书记员按铃，结束了当地接管闸门的表决。|書記撳鐘，結束咗由街坊接管道閘嘅表決。"],
    ["Minutes|会议记录|會議紀錄", "Six votes to five. Local control covers the market gate. The chair kept the patrols.|六票对五票。当地接管市场闸门。巡逻机仍由理事长控制。|六票對五票。街坊接管街市道閘。巡邏機仲係理事長話事。"]
  ]
};
