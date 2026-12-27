const fieldNotes = {
  2: [
    ["Ferry phone|渡轮手机|渡輪手機", "The phone stays lit when the last bar of signal goes dark.|最后一格信号消失时，手机屏幕还亮着。|最後一格訊號都冇埋，部手機個芒仲着住。"],
    ["Deck plan|甲板图|甲板圖", "Forty seats in blue. Three red marks up by the bow.|蓝色标了四十个座位。船头还有三个红色标记。|藍色嗰啲係四十個位。船頭仲有三個紅印。"],
    ["Life ring|救生圈|救生圈", "Salt flakes off the strap. The name in waterproof ink stays put.|带子上的盐壳掉了，防水墨写的名字还在。|條帶啲鹽甩晒，防水墨寫嗰個名仲喺度。"],
    ["Deck recording|甲板录音|甲板錄音", "A child calls for Mum. A woman answers over the engine noise.|孩子喊了声妈妈。引擎声里有个女人应了一声。|有個細路嗌媽咪。隔住啲偈聲，聽到個女人應佢。"],
    ["Manifest|乘客名单|乘客名單", "Wet pencil marks run right through to the last boarding stub.|受潮的铅笔勾一直打到最后一张登船存根。|張張船飛存根都有鉛筆剔，最尾嗰張濕咗都睇得出。"],
    ["Beacon|信标|信標", "The beacon kept time through the blackout. Match it to the tape.|断网时信标仍在计时。可以和录音核对时间。|斷網嗰陣信標仲行緊。可以同盒帶對時間。"],
    ["Gate control|闸门控制器|水閘控制器", "The orange knob springs back. A keeper has to hold it there.|橙色旋钮一松手就弹回去。守闸员必须一直拧住。|橙色旋鈕一放手就彈返轉頭。守閘嗰個要扭實。"],
    ["Data module|数据模块|數據模組", "Two labels, one screw. The Osaka sticker covers an older seal.|同一颗螺丝上有两层标签。大阪的贴纸盖住了旧封条。|同一粒螺絲有兩層貼紙。大阪嗰張遮住咗舊封條。"],
    ["VHF radio|船用电台|船用無線電", "Channel 16 still carries the tug skipper’s voice, clear as day.|16频道上，拖船船长的声音依然清清楚楚。|十六台仲聽到拖船船長把聲，清清楚楚。"],
    ["Call log|通话记录|通話紀錄", "Someone circled Macau and drew a van beside the call time.|有人圈出澳门，在通话时间旁画了辆货车。|有人圈住澳門，喺通話時間隔籬畫咗架客貨車。"]
  ],
  5: [
    ["Circuit board|电路板|電路板", "A fresh solder bridge spans two contacts marked HOLD.|标着 HOLD 的两个触点间多了一道新焊锡。|寫住 HOLD 嗰兩個接點畀人用新焊錫駁埋咗。"],
    ["Revision note|修订说明|修訂說明", "Blue ink soaked through to the copy beneath the April waiver.|四月豁免书上的蓝墨水渗到了下面的副本。|四月嗰份豁免書啲藍墨水滲到落下面張副本。"],
    ["Punch clock|打卡钟|打卡鐘", "The clock ticks. A skin of dust covers the night shift slot.|钟还在走。夜班的插卡口却积了一层薄灰。|個鐘仲行緊。夜更個插卡位就鋪咗層薄塵。"],
    ["Time card|考勤卡|工卡", "The first punch after midnight is at six, as the gate moves.|午夜后第一次打卡是六点，正是闸门启动的时候。|過咗十二點，頭一個人六點先打卡，啱啱好係道閘郁嗰陣。"],
    ["Switch bank|开关组|掣板", "Two whole columns glow amber. The others stay green.|两整列亮起黄灯，其余仍是绿灯。|有兩行掣由上到下都着黃燈，其他仲係綠燈。"],
    ["Voltage|电压|電壓", "The needle still swings with the data cable out. Power stayed on.|拔掉数据线，指针仍在摆动。供电没断。|掹咗條數據線，支針仲郁緊。冇停過電。"],
    ["Thermal printer|热敏打印机|熱感打印機", "March. The phone line drops halfway down the roll of paper.|三月的记录。纸卷印到一半，电话线路就断了。|三月嗰卷紙，印到一半就記低電話斷線。"],
    ["Fault trace|故障记录|故障紀錄", "The ward alarm came in while the gate was still waiting.|病房警报响起时，闸门仍在等待确认。|病房個警鐘響嗰陣，道閘仲等緊人確認。"],
    ["Emergency stop|紧急停止|緊急停機", "A thick cable runs straight from the stop button to the motor.|一根粗电缆从停止按钮直通电机。|有條粗電線由停機掣直駁去摩打。"],
    ["Relay test|继电器测试|繼電器測試", "The relay cuts the motor even with the radio link down.|即使无线电中断，继电器也能切断电机电源。|就算收唔到無線電，個繼電器都截到摩打嘅電。"]
  ],
  8: [
    ["Ledger|档案总册|檔案簿", "Two lines of wages in pencil. Every other cost is in ink.|两行工资用铅笔写成。其余费用都用了墨水。|得兩行人工用鉛筆寫，其他數全部用墨水筆。"],
    ["Inquiry|调查报告|調查報告", "The line through both lookout posts cuts across the Recife stamp.|划掉两个观察员岗位的线压在累西腓的印章上。|劃走兩個睇水員職位嗰條線，劃埋上累西腓個印度。"],
    ["Typewriter|打字机|打字機", "The R sits low on the receipt. Same crooked R as in the report.|收据上的字母 R 偏低，和报告里的 R 歪得一样。|收據個 R 跌咗落去，同份報告個 R 一樣咁歪。"],
    ["Draft|报告草稿|報告草稿", "Every sheet bears two staple holes except the last.|每页都有两个订书钉孔，唯独最后一页没有。|張張紙都有兩個釘窿，淨係最尾嗰張冇。"],
    ["Red cassette|红色录音带|紅色錄音帶", "The tape starts with drumsticks clicking and a sharp breath.|录音开头，鼓槌敲了几下，有人猛吸了一口气。|盒帶一開頭有幾下鼓棍聲，跟住有人猛吸一啖氣。"],
    ["Headphones|耳机|耳筒", "Behind the caller, another voice is counting heads.|通话的背景里，还有一个声音在清点到场人数。|仔細聽，仲有第二把聲喺度點緊人頭。"],
    ["City map|市区地图|市區地圖", "A red circle puts the band’s street inside the trial area.|红圈把乐队排练的街道划进了试验区。|隊樂隊排練嗰條街，就喺試驗區個紅圈入面。"],
    ["Compass|指南针|指南針", "A bearing scratched into the rim lines up with the river bend.|铜边上刻下的方位正对着河湾。|銅邊刻低嗰個方位，啱啱對正條河轉彎嗰度。"],
    ["Passport|护照|護照", "The inspector’s initials match the ones on both reports.|护照上督察的姓名首字母与两份报告上的一致。|護照上面個督察嘅英文名縮寫，兩份報告都有。"],
    ["Entry log|出入记录|出入紀錄", "Tangier, berth four. His name is on tomorrow’s sailing list.|丹吉尔四号泊位。明天的乘船名单上有他的名字。|丹吉爾四號泊位。聽日嗰班船嘅名單有佢個名。"]
  ],
  12: [
    ["Microphone|麦克风|咪高峰", "The red light comes on before Ruth says her first word.|露丝还没开口，红灯已经亮了。|露絲都未開口，盞紅燈已經着咗。"],
    ["Motion|动议|動議", "The hold expires in ten minutes. An extension takes a vote.|暂停令十分钟后到期。要延长就得表决。|暫停令十分鐘就到期。想延長就要投票。"],
    ["Spillway map|泄洪道地图|排洪道地圖", "The old channel runs under the stalls. A second line forks off.|旧水道从摊位下穿过。旁边还分出一条线。|舊水道喺檔口底穿過，隔籬仲分咗條線出去。"],
    ["Market model|市场模型|街市模型", "Two missing blocks form a lane out of the crowded square.|模型空出两格，留了一条窄路通往广场外。|模型留空咗兩格，啱啱有條窄路行出廣場。"],
    ["Market feed|市场画面|街市畫面", "Seven hands up on camera three. The counter beside it reads zero.|三号镜头里有七只手举起。旁边的计数器显示零。|三號鏡頭影到七隻手舉起，隔籬個數字仲係零。"],
    ["Voting keys|表决键|表決掣", "Ruth’s panel is dark. Eleven delegates can still cast a vote.|露丝的表决器已熄灭。还有十一位代表可以投票。|露絲個表決掣熄咗燈。仲有十一個代表投得票。"],
    ["Briefcase|公文包|公事包", "An open envelope on top is addressed to the duty judge.|最上面是一只未封口的信封，收件人是值班法官。|最面個信封仲未封口，上面寫住值班法官收。"],
    ["Signature|签字|簽署", "The clerk left one blank line under the sworn statements.|书记员在宣誓证词下留了一行空白。|書記喺宣誓證供下面留空咗一行。"],
    ["Brass bell|铜铃|銅鐘", "The clerk’s thumb has polished a bright spot on the bell.|书记员常按的位置，铜铃顶端已磨得发亮。|書記成日撳嗰個位，個銅鐘頂磨到立立令。"],
    ["Minutes|会议记录|會議紀錄", "Six for, five against. The handover covers only the market gate.|六票赞成，五票反对。移交的只有市场闸门。|六票贊成，五票反對。淨係交出街市嗰道閘。"]
  ]
};
