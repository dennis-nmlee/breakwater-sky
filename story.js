const chapters = [
  {
    "place": "Hong Kong · Day 1|香港 · 第1天|香港 · 第1日",
    "title": "Forty-three|四十三人|四十三個人",
    "intro": "Pilot, catch that ambulance. My brother's on the ferry they say is empty.|飞行员，追上那辆救护车。他们说渡轮上没人，我弟弟就在船上。|機師，追住架救護車。佢哋話隻渡輪冇人，我細佬就喺船上。",
    "speaker": 0,
    "beats": [
      [
        0,
        "Kit here, rescue dispatch. That ambulance is racing for the last pier. I can clear one lane.|我是救援调度员阿洁。救护车正赶去最远的码头，我只能清出一条路。|我係救援台阿潔。架救護車趕去最尾嗰個碼頭，我淨係清到一條路。",
        "Ambulance lane|急救通道|救護車專線",
        "Closure slip|封路通知|封路通告",
        "Direct hit. Medics are through. A taxi just backed up half a block to let them pass.|命中。医护过去了，一辆出租车倒了半条街给他们让路。|打中。醫護過到喇，架的士倒咗半條街讓路。",
        "Got the closure slip off that drone. They locked the pier before our first call.|那架无人机上有封路通知。我们打第一通电话前，码头就锁了。|喺架無人機搵到封路令。我哋未打第一個電話，碼頭已經鎖咗。",
        "A blast on the main road. Medics are taking the tram tracks.|主路爆炸，救护车改走电车轨道。|大路有爆炸，救護車轉行電車路。"
      ],
      [
        0,
        "They're sending the ambulance home. Tideglass, the floodgate system, counts zero aboard.|他们要救护车撤回。防洪系统“潮镜”显示船上人数为零。|佢哋叫救護車返去。防洪系統「潮鏡」話船上面一個人都冇。",
        "Recall cancelled|已取消撤车|撤車令取消",
        "Recall on tape|撤车录音|撤車錄音",
        "I'm putting my badge number on this. Medics stay until I call them off.|我报上了自己的工号。我不撤令，医护就留下。|我報咗自己個職員編號。我唔出聲，醫護唔走。",
        "That's my distress call on tape. Halfway through it, a voice cancels the ambulance.|录音里有我的求救声。话才说了一半，就有人下令撤车。|錄音係我求救把聲。講到一半，有把聲就叫架車走。",
        "We lost the medics in the static. Trying the boat channel.|杂音盖过了医护的声音。我试试船用频道。|沙沙聲蓋過晒醫護把聲。我試吓船台。",
        "Hear that second voice on the ambulance radio? It's a machine.|听见救护车电台里第二个声音了吗？是机器。|聽唔聽到救護車部機有第二把聲？係電腦嚟嘅。"
      ],
      [
        0,
        "The mobile network's out. My brother Ming still has his old boat radio.|手机没信号。弟弟阿明还带着旧船用电台。|手機冇訊號，好彩阿明仲帶住部舊船台。",
        "First aid by radio|无线电急救|電台教急救",
        "Ferry position|渡轮位置|渡輪位置",
        "Ming's used his shirt to stop the bleeding. Don't tell Mum. She bought it today.|阿明用自己的衬衫止了血。别告诉妈，今天刚买的。|阿明用件恤衫止咗血。唔好話畀阿媽知，今日先買㗎。",
        "Two receivers agree. He's outside the barrier. I'm sending you the fix.|两台接收器结果一致。他在防浪闸外。位置发给你了。|兩部機都話佢喺防浪閘出面。個位傳咗畀你。",
        "One hit the aerial. Ming? I can just hear him breathing.|天线被击中了。阿明？只能听见他的呼吸声。|打中咗條天線。阿明？淨係聽到佢抖氣。",
        "I've called him six times. Straight to voicemail.|我打了六次。每次都进语音信箱。|我打咗六次畀佢。次次都飛留言。"
      ],
      [
        0,
        "Roof ahead. The ferry crew's families are waving torches at you.|前面楼顶，船员家属正拿手电筒向你挥手。|前面天台，班船員嘅屋企人揮緊電筒。",
        "Roof evacuated|屋顶已疏散|天台清場",
        "Hull number|船号|船號",
        "The last woman’s in the stairwell. That’s my mum. I’d know that wave anywhere.|最后一位进楼梯间了。那是我妈，她挥手的样子我一眼就认得。|最後嗰位入咗樓梯間。係我阿媽，佢揮手個樣我一眼就認得。",
        "Two flashes, then six. Mum taught us that code. Ferry 26.|先闪两下，再闪六下。妈教过我们。26号渡轮。|閃兩吓，再六吓。阿媽教過我哋。26號渡輪。",
        "Smoke across the roof. I’ll send patrol their last position.|烟雾遮住了屋顶。我把最后的位置发给巡逻队。|煙遮住咗天台。我話畀巡邏隊知佢哋頭先喺邊。",
        "That's our old block on the left. We grew up watching the boats.|左边是我们以前住的大楼。我们从小在那儿看船。|左手邊我哋以前住嗰棟樓。由細睇船睇到大。"
      ],
      [
        0,
        "The ferry's caught in the current. My scope sees a blank patch where she should be.|渡轮陷进急流。她该在的位置，屏幕上一片空白。|隻船捲咗入急流。睇個畫面，佢個位空白一片。",
        "Tug beacon|拖船信标|拖船信標",
        "Radar record|雷达记录|雷達紀錄",
        "The tug can steer by that light. I'm keeping the channel open for Ming.|拖船能跟着那盏灯走。我给阿明留着频道。|拖船跟住盞燈行得喇。我留返條頻道畀阿明。",
        "Radar has a return. The gate computer never asked for it.|雷达看得见船。闸门电脑根本没调雷达数据。|雷達睇到隻船。閘門部電腦根本冇攞雷達啲數。",
        "Beacon’s gone. The tug will have to find her in the dark.|信标没了。拖船只能摸黑找渡轮。|冇咗信標。拖船要摸黑搵隻渡輪。",
        "Past the last tower we should have a clear view of the harbour.|飞过最后一栋楼，就能看清港口了。|過埋最後嗰棟樓，應該望到個海。"
      ]
    ]
  },
  {
    "place": "Victoria Harbour · Day 1|维多利亚港 · 第1天|維港 · 第1日",
    "title": "Outside the gates|闸门之外|閘外",
    "intro": "Forty-three people on deck. And the floodgates are closing.|甲板上有四十三个人。防浪闸正往下落。|甲板有四十三個人。防浪閘已經閂緊。",
    "speaker": 0,
    "beats": [
      [
        0,
        "The eastern gate still has a gap. The ferry needs another ninety seconds.|东闸还有道缝。渡轮还需要九十秒。|東閘仲有條罅。隻船仲差九十秒。",
        "Emergency brake|紧急制动|緊急迫力",
        "Gate timer|闸门计时|閘門計時",
        "The keeper's on the brake. Two minutes to get our towline through the gap.|值班员踩住了刹车。还有两分钟让拖缆穿过闸口。|閘房踩實咗掣。仲有兩分鐘畀條纜穿過閘口。",
        "Ninety seconds. A zero starts the closing clock and arms every drone on the wall.|九十秒。人数归零就启动关闸倒计时，堤上所有无人机进入战斗状态。|九十秒。人數一變零就倒數閂閘，堤上啲無人機全部準備開火。",
        "A hit on the brake housing. The tug’s squeezing through now.|制动器外壳被击中。拖船正挤过狭缝。|迫力個殼畀人打中。拖船攝緊過去。"
      ],
      [
        0,
        "A tug's coming out blind. There's room under your wing for one signal flare.|拖船顶着风雨出来了。你翼下还剩一颗信号弹。|拖船睇唔到路都出嚟。你翼底仲有一粒信號彈。",
        "Towline lit|拖缆照明|拖纜照明",
        "Flood mark|水位线|水位線",
        "The deckhands catch the line on the first throw.|船员一次就接住拖缆。|第一吓就接實條纜。",
        "A metre above forecast. They're aiming for the side entrance instead.|水位比预报高一米。他们改走侧入口了。|水位高過預報一米。改行側門喇。",
        "The blast blew the line short. They’re throwing again.|爆风吹偏了缆绳。他们在抛第二次。|條纜畀爆風掃歪咗。佢哋再拋一次。",
        "Ming just said something I haven't heard since we were kids. He's scared.|阿明说了句我从小就没再听过的话。他说他怕。|阿明講咗句細個之後就冇再講過嘅說話。佢話佢驚。"
      ],
      [
        0,
        "A breaker hit the deck. Ming's counting life jackets in the dark.|大浪打上甲板。阿明在黑暗中清点救生衣。|一個浪冚上甲板。阿明摸黑數緊救生衣。",
        "Spare jackets|备用救生衣|後備救生衣",
        "Thermal count|热成像人数|熱能點算",
        "Both children have jackets. Ming's counting buckles now. He never stops counting.|两个孩子都有救生衣了。阿明现在数搭扣。他就是停不下来。|兩個細路有救生衣喇。阿明而家數緊帶扣。佢真係數唔停。",
        "Forty-three warm bodies. Even I can count them on this screen.|四十三个热源。连我都能在这屏幕上数清楚。|四十三個人，喺個螢幕度睇得一清二楚。",
        "The spare jackets went overboard. Ming’s given his away.|备用救生衣落海了。阿明把自己那件给了别人。|後備救生衣跌晒落海。阿明畀咗自己嗰件人哋。",
        "The captain's put everyone on the high side of the deck.|船长让所有人站到了甲板翘起的那一边。|船長叫晒啲人企去甲板高嗰邊。"
      ],
      [
        0,
        "The tug is pulling her into a typhoon shelter. The gate's still moving.|拖船正把渡轮拉进避风塘。闸门还在下落。|拖船拉緊隻船入避風塘。道閘仲落緊。",
        "Entrance lit|入口照明|入口照明",
        "Closure footage|关闸录像|閂閘片段",
        "They clear the sill by a metre. I heard the tug skipper kiss his radio.|越过闸槛时只差一米。我听见拖船船长亲了一口对讲机。|過閘淨係爭一米。我聽到拖船船長錫咗部對講機一啖。",
        "The gate shuts behind them. Its display still reads zero.|闸门在船后合拢。显示屏上的数字还是零。|道閘喺船尾閂埋，個數字仲係零。",
        "The tug scraped the wall. The gate shuts right behind her.|拖船擦过堤壁，闸门紧贴船尾关上。|拖船擦過幅牆，道閘貼住船尾閂埋。",
        "They've got a line between the boats. Now they have to turn.|两艘船终于连上了。现在得转向。|兩隻船終於扣實。依家要轉彎。"
      ],
      [
        0,
        "They're inside. Ming says the counter box on the ferry got ripped loose.|船进避风塘了。阿明说船上的计数器被浪打脱了。|入到避風塘喇。阿明話船上個計數器甩咗出嚟。",
        "Patient aboard|伤员已接走|傷者上機",
        "Recorder sealed|记录仪已封存|記錄儀封存",
        "Patient aboard. Ming's got the box under his coat. Forty-three accounted for.|伤员上来了。阿明把箱子裹在外套里。四十三人全齐。|傷者上咗嚟。阿明用件褸包住個箱。四十三個齊晒。",
        "Seal intact. Medics are taking the last passenger ashore. All forty-three safe.|封条完好。医护正送最后一人上岸。四十三人都安全。|封條冇穿。醫護送緊最後一個上岸。四十三個都冇事。",
        "All 43 ashore. The recorder’s cracked. Ming’s carrying it himself.|四十三人全上岸了。记录仪裂了，阿明亲自抱着。|四十三人上晒岸。部記錄儀裂咗，阿明自己攬住。",
        "Tomorrow I want the person who designed these gates in front of me.|明天我要当面问问设计这些闸门的人。|聽日我要當面問吓整呢啲閘嗰個人。"
      ]
    ]
  },
  {
    "place": "Kai Tak hangar · Day 2|启德机库 · 第2天|啟德機庫 · 第2日",
    "title": "No signal|没有信号|收唔到",
    "intro": "I'm Amal. I wrote the rule that should have kept that gate open.|我是阿玛尔。我写的那条规则本该让闸门保持开启。|我係阿瑪爾。照我寫嗰條規則，道閘應該唔會閂。",
    "speaker": 1,
    "beats": [
      [
        1,
        "Tideglass estimates crowds by counting phones. Watch this handset lose signal.|潮镜靠手机估算人数。看这部手机断线后会怎样。|潮鏡靠數手機估人數。睇住呢部機斷線。",
        "Crews warned|船员已获警告|通知晒船員",
        "Screen capture|屏幕截图|螢幕截圖",
        "The captains will call in their counts. It'll cost them a sailing each tide.|船长会用电台报人数。每个潮次得少跑一班。|船長改用船台報人數。每次潮水都要少行一班。",
        "Caught it. A dead signal becomes a zero. One second later, the drones get their orders.|拍到了。断线变成零。一秒后，无人机收到指令。|影到。斷線變咗零。一秒之後，無人機收到指令。",
        "The screen went blank. I saw the zero. I can’t prove it yet.|屏幕黑了。我看见了那个零，还没法证明。|個芒黑咗。我見到個零，仲未證明到。"
      ],
      [
        0,
        "Ming found that orange ring. The name on the strap is missing from the list.|阿明捡到了那个橙色救生圈。带子上有个名字，名单里找不到。|阿明執到個橙色水泡。條帶有個名，張名單搵唔到。",
        "Family notified|已通知家属|通知咗屋企人",
        "Crew list|船员名单|船員名單",
        "Her mum answered. She's one of the three crew. Still asleep in her uniform.|她母亲接了。她是三个船员之一，穿着制服就睡着了。|佢阿媽聽電話。佢係三個船員其中一個，制服都未除就瞓着咗。",
        "Crew locker. The manifest lists crew by number. Her name's on the duty sheet.|船员柜的备用圈。乘客名单只列船员人数，值班表上有她的名字。|船員櫃啲後備水泡。名單淨係有船員人數，更表先有佢個名。",
        "We lost her file. The captain knows her. She’s safe.|她的档案被删了。船长认得她，人平安。|佢份檔案冇咗。船長認得佢，佢冇事。",
        "Ming slept on the hangar floor. Wouldn't go home until we counted twice.|阿明睡在机库地板上。我们不数两遍他就不肯回家。|阿明瞓喺機庫地下。唔數夠兩次佢唔肯走。"
      ],
      [
        1,
        "Paper manifest. Forty passengers, three crew. This was our backup until April.|纸质名单，四十名乘客，三名船员。四月以前我们用它做后备。|張紙寫住四十個客、三個船員。四月之前仲靠佢做後備。",
        "Paper checks|纸质核查|紙本點算",
        "Upgrade date|升级日期|升級日期",
        "No gate moves until the captain and keeper agree on a number. The port signed it.|船长和闸房核对人数后才能动闸。港务处签了字。|船長同閘房對啱數先郁得道閘。港務處簽咗紙。",
        "Last paper check was the day the new software arrived.|最后一次纸本核对就在软件更新那天。|最後一次用紙點人，啱啱係換軟件嗰日。",
        "The scan’s gone. The captain pockets the last paper copy.|扫描件没了。船长收好最后一份纸质名单。|掃描嗰份冇咗。船長袋好最後一份紙本。",
        "There's another count we can trust. The captain had a pencil.|还有一份可靠的记录。船长带了铅笔。|仲有份數靠得住。船長有支鉛筆。"
      ],
      [
        1,
        "An Osaka switch inside this box replaced my safety check. Someone ordered that change.|盒子里的大阪开关取代了我的安全检查。有人下过改动指令。|盒入面粒大阪開關頂替咗我個安全程序。有人落過指令。",
        "Manual brake|手动制动|手動迫力",
        "Switch serial|开关编号|開關編號",
        "The brake works on this bench. I'll send the keeper a wiring diagram.|这台测试机能刹住了。我给闸房传接线图。|試機枱呢部停到。我傳張接線圖畀閘房。",
        "A van in Macau has the matching spare. It’s broadcasting the recall code.|澳门有辆货车载着同型号备件，还在发送召回码。|澳門有架車載住同款後備掣。個掣仲發緊回收碼。",
        "Serial wiped. At least the label still says Macau.|序列号被抹掉了。还好标签上写着澳门。|洗走咗個編號。好彩張貼紙仲寫住澳門。",
        "Let's see what survived the salt water.|看看哪些东西经得起海水浸泡。|睇吓啲嘢浸完鹹水仲用唔用得。"
      ],
      [
        3,
        "Bia Rocha, press. I'm on the radio because the switch supplier is moving stock through Macau.|我是记者比娅。开关供应商正从澳门转移库存，所以我才来联络你们。|我係記者比婭。間開關廠經澳門搬緊貨，我先至搵你哋。",
        "Port watch|港口警戒|碼頭戒備",
        "Van report|货车特征|客貨車資料",
        "They'll keep a lookout. I'll meet you across the water.|他们会留意。我在对岸等你们。|佢哋會幫眼。我喺對岸等你哋。",
        "White van, cracked rear lamp. Catch it before the airport.|白色货车，尾灯破裂。赶在它到机场前追上。|白色客貨車，尾燈爛咗。趁佢未到機場就追上去。",
        "The depot feed’s dead. All I got was a white van.|仓库画面断了。我只看见一辆白色货车。|貨倉條片斷咗。淨係見到架白色客貨車。",
        "Kit let me join your safety call. I have a second case for your team.|阿洁让我加入安全通话。你们还有另一起事故要查。|阿潔畀我入嚟傾。我有另一單意外想你哋查。"
      ]
    ]
  },
  {
    "place": "Macau · Day 3|澳门 · 第3天|澳門 · 第3日",
    "title": "The white van|白色货车|白色客貨車",
    "intro": "Follow the van. My father died in a flood just like this.|跟上那辆货车。我父亲就是死在这样的洪水里。|跟住架車。我爸爸就係咁樣畀洪水沖走。",
    "speaker": 3,
    "beats": [
      [
        3,
        "Recife, two years ago. They called it an empty street. Our whole band was there.|两年前的累西腓。他们说街上没人。我们整个乐队都在。|兩年前喺累西腓。佢哋話條街冇人。我哋成隊樂隊都喺度。",
        "Clear road|道路畅通|道路暢通",
        "Plate photo|车牌照片|車牌相",
        "One clear lane for the van. Dad drove an ambulance on weekdays. He’d have cheered.|给货车腾出了一条路。爸爸平日开救护车。他一定会叫好。|清咗條路畀架車。阿爸平日揸救護車。佢實會拍手。",
        "The plate matches a supplier on my father's inquest file.|车牌和父亲死因调查里一家供应商的记录吻合。|車牌對得上爸爸死因研訊份文件入面嗰間供應商。",
        "The van’s driving blind in that smoke. Dad hated leaving anyone behind.|烟里货车司机看不清路。爸爸最怕落下一个人。|架車喺煙入面睇唔到路。阿爸最怕漏低人。"
      ],
      [
        0,
        "A crate slid out of the van. A scooter's bearing down on it.|货车掉了一个箱子。后面的摩托车正冲过来。|架車跌咗個箱出嚟，後面架電單車就撞埋去。",
        "Rider warned|骑手获警告|已提醒騎士",
        "Cargo label|货物标签|貨物標籤",
        "He swerves onto the shoulder. He's waving back.|骑手转上路肩，正挥手回应。|佢扭咗去路肩，仲揮手話冇事。",
        "The rider braked in time. Look at the tag. This lot failed a blackout test.|骑手及时刹住了。看标签，这批货没通过断网测试。|車手煞得切。睇張貨牌，呢批貨過唔到斷網測試。",
        "The rider skids to a stop. The crate’s in pieces.|骑手急刹停住了。箱子摔得粉碎。|個騎士跣住停低。個箱散晒。",
        "White van in sight. Something's wrong with the back door.|看见白货车了。后门有点不对劲。|見到架白色客貨車。尾門有啲唔妥。"
      ],
      [
        1,
        "The van's heading for a cargo flight. Airport barriers use the same switch.|货车正赶往货运航班。机场防洪闸用的也是这款开关。|架車去趕貨機。機場啲防洪閘都係用呢款掣。",
        "Ground alert|地勤警报|地勤警報",
        "Flight plan|飞行计划|飛行計劃",
        "Ground crew have the barrier on manual. They’ll warn Osaka too.|地勤已改用手动控制。他们也会通知大阪。|地勤轉咗人手控制。佢哋話會通知埋大阪。",
        "Every recalled switch is going back to Osaka on one plane.|所有召回开关正由同一架飞机运回大阪。|全部回收開關都上同一班機返大阪。",
        "Barrier down. He’s taking the long way round to the Osaka flight.|栏杆落下了。他要绕远路赶大阪的航班。|支閘落咗。佢要兜路趕大阪班機。",
        "I recognise those cases. They're meant to go back for repairs.|那些箱子我认识。那是返厂维修用的。|嗰啲箱我認得。用嚟裝返廠維修嘅貨。"
      ],
      [
        3,
        "The driver is calling me. He's scared his boss will hear him.|司机来电了。他怕老板听见。|司機打畀我，佢驚老細聽到。",
        "Source protected|线人保密|線人保密",
        "Port invoice|港口发票|港口單據",
        "I'll protect the driver. His name comes off the story. My editor will want a second source.|我会替司机保密。报道不署他的名，主编会要求再找一个消息源。|我幫個司機保密。報道唔開佢名，總編會要多個人證。",
        "Twelve ports on one invoice. The Geneva board paid for the switches and the armed patrols.|一张发票，十二个港口。开关和武装巡逻机都是日内瓦理事会买的。|一張單，十二個港口。啲掣同武裝巡邏機都係日內瓦理事會買嘅。",
        "He heard the blast and hung up. I hope he calls back.|他听见爆炸就挂了。希望他还会再打来。|佢聽到爆炸就收線。希望佢會打返嚟。",
        "I put my number on a notice at the depot. Someone's seen it.|我在仓库布告板上留了电话。有人看到了。|我喺貨倉貼低個電話號碼。有人見到喇。"
      ],
      [
        3,
        "The driver says the factory tests every return at dawn. We've got seats on the freighter.|司机说工厂在清晨测试退货。我们搭货机过去。|司機話工廠朝早驗退貨。我哋跟貨機過去。",
        "Gear loaded|装备已装机|裝備上機",
        "Cargo seals|货物封条|貨物封條",
        "We’re in the hold with the pumps. I gave the driver my coat. He’s still shaking.|我们和水泵都进了货舱。我把外套给了司机，他还在发抖。|我哋同啲水泵都入咗貨艙。我畀咗件褸個司機，佢仲震緊。",
        "Ramp up. Seal numbers sent to my editor. Next stop, Osaka.|舱门升起，封条编号发给了编辑。下一站，大阪。|尾板升起。封條編號畀咗編輯。下一站，大阪。",
        "A case split on the ramp. We’re aboard with what’s left.|一个箱子在舷梯上裂开了。我们带着剩下的货上了飞机。|有個箱喺斜台裂開。剩返嗰啲跟我哋上咗機。",
        "We’re boarding with the van. The loadmaster has the ramp controls.|我们跟货车一起登机。装载员在控制尾板。|我哋跟架車一齊上機。裝貨嗰位控制尾板。"
      ]
    ]
  },
  {
    "place": "Osaka · Day 4|大阪 · 第4天|大阪 · 第4日",
    "title": "Factory reset|恢复出厂设置|還原出廠設定",
    "intro": "Osaka built the switches. One of them just woke up on its own.|开关是大阪生产的。有一台刚刚自行启动了。|啲掣喺大阪造。有一個啱啱自己着咗。",
    "speaker": 1,
    "beats": [
      [
        1,
        "The test bench is still linked to a working canal gate. There's a barge underneath.|测试台还连着运河上正在使用的闸门。下面有艘驳船。|測試枱仲駁住運河道閘，下面有隻躉船。",
        "Barge clear|驳船已避开|躉船避開咗",
        "Test time|测试时间|測試時間",
        "The skipper's backing clear. The barge just shoved a wall of water down the canal.|船长在倒船，船尾掀起的大浪往运河下游冲去了。|船長倒緊船。船尾推起個大浪湧落下游。",
        "A midnight test command has arrived six hours late.|午夜发出的测试指令迟到了六个小时。|凌晨十二點嗰個測試指令，遲咗六個鐘先到。",
        "The barge clipped the lock on its way out. Watch that wake.|驳船退出时擦到了船闸。当心尾浪。|躉船退出去嗰陣撞到船閘。小心啲浪。"
      ],
      [
        0,
        "A school boat has turned into the wash. Her engine's coughing.|一艘接送学生的小船驶进尾流，引擎断断续续。|隻校船入咗拖尾浪，副偈一窒一窒。",
        "School boat safe|校船安全|校船安全",
        "Surge source|涌浪源头|湧浪源頭",
        "The teacher tied on at the steps. First thing she did was count the children again.|老师在台阶边系好了缆。第一件事是再数一遍孩子。|老師喺梯級邊綁好條纜。第一樣嘢就係再數清楚班細路。",
        "The surge comes from a second gate upstream.|这股急流来自上游另一道闸。|啲水由上游第二道閘湧落嚟。",
        "A blast knocked the engine out. The teacher’s got them all sitting down.|爆炸震坏了引擎。老师让孩子们都坐下了。|爆炸震壞咗副偈。老師叫晒啲細路坐低。",
        "Hold on. There's a second boat coming round the bend.|等等。转弯处又来了一艘船。|等等。個彎度又有隻船出嚟。"
      ],
      [
        1,
        "Two gates are closing in sequence. A canal worker's trying to reach the cut-off.|两道闸正依次关闭。工人正赶往断电开关。|兩道閘輪住閂。有個工人衝緊去拉總掣。",
        "Ladder lit|梯子照明|梯級照明",
        "Eight-second gap|间隔八秒|相隔八秒",
        "He's on the gantry. Give him a second.|他上到平台了。再给他一点时间。|佢上到平台喇。畀多陣佢。",
        "Exactly eight seconds apart. One command moved both gates.|正好相差八秒。一条指令动了两道闸。|啱啱差八秒。一個指令郁兩道閘。",
        "The ladder’s gone. His supervisor’s calling the safety office.|梯子被炸断了。主管正在呼叫安全办。|條梯畀人炸斷。佢上司打緊去安全辦。",
        "Someone in orange is waving from the lock wall.|闸墙上有个穿橙色衣服的人在挥手。|閘牆有個着橙衫嘅人揮緊手。"
      ],
      [
        2,
        "Keller on the factory channel. I've stopped the test. Check for anyone in the water.|我是凯勒，已接入工厂频道。测试停止了，看看水里有没有人。|我係凱勒，借工廠頻道講兩句。測試停咗，睇吓有冇人跌落水。",
        "Welder located|已找到焊工|搵到燒焊師傅",
        "Keller’s call|凯勒的通话|凱勒通話",
        "Found him. Welder, blue jacket. He's holding a chain. Get a ladder down to him.|找到了。穿蓝衣的焊工，抓着链条。给他放梯子。|搵到喇。着藍衫嗰個燒焊師傅，捉住條鏈。放條梯落去。",
        "The voice belongs to the woman who certified all twelve cities.|说话的人给十二座城市签发过安全证书。|十二個城市張安全證書，都係呢把聲嘅主人簽嘅。",
        "We lost sight of the welder. There’s his helmet in the water.|看不见焊工了。他的头盔漂在水上。|睇唔到個燒焊師傅。佢頂帽喺水面浮緊。",
        "All stations, this is the safety office. Clear this channel.|各单位注意，这里是安全办。请让出频道。|各位，呢度係安全部。借一借條頻道。"
      ],
      [
        3,
        "Keller came here for the recall. She's waiting in the switch room with the signed order.|凯勒为召回事宜来厂。她带着签过字的命令，在控制室等我们。|凱勒嚟跟回收嘅事。佢拎住份簽好嘅命令喺控制室等。",
        "Worker escort|工人同行|工人同行",
        "Press line|媒体连线|傳媒連線",
        "The welder wants to ask why his gate moved. Fair question.|焊工想问闸门为什么会动。问得好。|個燒焊師傅想知點解道閘會郁。問得好。",
        "We're recording at both ends. My editor will keep a copy outside the factory.|两头都在录音。主编会在厂外保留副本。|兩邊都錄緊音。總編會喺廠外留一份。",
        "The crew are patching the roof. Only we can go inside.|工人忙着修屋顶。只有我们能进开关室。|工人趕住補屋頂。得我哋入得去掣房。",
        "I know that name. It's on every safety certificate I've read.|这名字我见过。我读过的每张安全证书都有。|呢個名我識。我睇過嘅安全證書張張都有。"
      ]
    ]
  },
  {
    "place": "Osaka works · Day 4|大阪工厂 · 第4天|大阪工廠 · 第4日",
    "title": "A signature in blue|蓝墨水签名|藍墨水個簽名",
    "intro": "Ruth Keller, safety office. Yes, that's my signature.|安全办的露丝·凯勒。对，是我签的。|我係安全部嘅露絲凱勒。係，我簽嘅。",
    "speaker": 2,
    "beats": [
      [
        2,
        "The amber board used to pause the gate if a count was missing. I waived that in April.|以前这块琥珀色电路板在人数不明时会暂停关闸。四月是我取消了这项要求。|以前呢塊琥珀色電路板一數唔到人就停閘。四月係我取消咗呢條規定。",
        "Backup switch|备用开关|後備掣",
        "Waiver photo|豁免书照片|豁免書相",
        "The spare's in the test rack. On radio failure it waits for a human count.|旧板装进了测试架。无线电一断，它就等待人工报数。|舊板裝上咗試機架。斷咗訊號，佢會等人報數。",
        "A six-month waiver. Renewal is due in five weeks.|豁免期六个月。五周后就要续签。|豁免半年。再過五個星期就要續簽。",
        "They wiped the waiver scan. I’ll testify to what I signed.|豁免书扫描件被删了。我会出庭说明签了什么。|豁免書份掃描檔畀人洗咗。我會上庭交代我簽過乜。"
      ],
      [
        3,
        "Punch clock. Nobody was on duty when that midnight test was ordered.|打卡钟显示午夜下达测试指令时无人值班。|睇打卡鐘，午夜落測試指令嗰陣冇人當值。",
        "Night coverage|夜班值守|夜更當值",
        "Clock error|时钟误差|時鐘誤差",
        "The foreman agrees to a night shift. Tonight's automatic tests are on hold.|主管同意恢复夜班。今晚的自动测试暂停。|工頭應承開返夜更。今晚自動測試停一次。",
        "Off by nine seconds. Hardly enough to explain six hours.|只差九秒。解释不了六小时的延迟。|差九秒，點都解釋唔到六個鐘。",
        "The night log’s gone. No one’s here to vouch for that clock.|夜班记录没了。没人能证明钟准不准。|夜更本簿冇咗。冇人證明到個鐘準唔準。",
        "Six hours late, you said. Who ordered the test at midnight?|你说晚了六小时。谁会在午夜下令测试？|你話遲咗六個鐘。咁邊個半夜叫人試機？"
      ],
      [
        1,
        "Every switch on this wall stores orders when a line drops. They all replay on reconnect.|墙上每个开关都会在断网时储存命令，重连后逐一执行。|成牆嘅掣一斷線就儲起指令，駁返就全部做一次。",
        "Local reset|本地重置|本機重設",
        "Pending orders|待发指令|待發指令",
        "The six old orders vanish from this console. The remote boards are still offline.|控制台上的六条旧指令消失了。远端设备仍然离线。|呢部機六個舊指令清晒，出面啲板仲未連線。",
        "Six closures. Six launches. The next pair is a mountain drill.|六次关闸，六次出动。下一组是山区演习。|六次閂閘，出動六次。下一組係山區演習。",
        "The list’s wiped. One light’s still flashing above the mountain line.|列表被清空了。山区线路上还有一盏灯在闪。|張表洗咗。山區嗰條線仲有盞燈閃緊。",
        "Wait. Watch the little amber lamps when I reconnect this cable.|等等。我接回电线时，注意看那些黄灯。|等等。我駁返條線嗰陣，望住啲黃燈。"
      ],
      [
        2,
        "The printout shows why I signed. A dead phone line once kept a gate open until a ward flooded.|打印记录里有我签字的原因。曾有一条电话线断了，闸门一直开着，淹了病房。|張紙寫咗我點解簽。試過斷咗條電話線，道閘冇閂，浸咗間病房。",
        "Nurse’s account|护士口述|護士口述",
        "Ward report|病房报告|病房報告",
        "A nurse remembers the water climbing her shoes. She wants a radio at every exit.|护士还记得水漫过鞋面的感觉。她要每个出口都配对讲机。|護士仲記得啲水浸過鞋面嗰吓。佢話個個出口都要有對講機。",
        "A radio check could have cleared the gate. They had no radio.|无线电确认本可让闸门关闭。那里没有电台。|有船台報數就閂到閘。嗰度偏偏冇。",
        "We lost the ward report. I can still hear the nurses calling.|病房报告没了。我还记得护士们求救的声音。|病房份報告冇咗。我仲聽到啲護士嗌救命。",
        "Before you call me reckless, let me show you what happened in March.|先别急着说我冒失。让我给你看看三月份的事。|唔好咁快話我亂嚟。畀你睇吓三月出過咩事。"
      ],
      [
        1,
        "Red stop button. It's local. A drill above the falls starts today, beyond the phone network.|红色急停钮只管本地。今天瀑布上游要演习，那里没有手机信号。|紅色停掣淨係管到呢度。今日瀑布上面有演習，嗰度冇手機訊號。",
        "Rangers sent|巡护员出发|巡山隊出發",
        "Test board|试验电路板|測試電路板",
        "Rangers are climbing. We can get there faster by air.|巡护员已经上山。我们飞过去更快。|巡山隊上緊山，我哋飛過去快啲。",
        "Board packed. If it goes to zero on a dead line, we'll catch it in the act.|板子装好了。如果断线就归零，我们能当场抓到。|塊板執好。斷線就變零嘅話，今次捉到正。",
        "The test cut out. We’ll have to go up there ourselves.|测试中断了。我们得亲自上山。|測試斷咗。我哋要自己上山。",
        "The next test is a live one. I don't like where it is.|下一场是实地演习。我担心那个地点。|下一場要真係放水。我驚嗰個地方出事。"
      ]
    ]
  },
  {
    "place": "Japanese Alps · Day 4|日本阿尔卑斯山 · 第4天|日本阿爾卑斯山 · 第4日",
    "title": "The bell village|钟声村落|敲鐘報平安",
    "intro": "Above the falls there's a village without a single phone.|瀑布上面有个村子，一部电话都没有。|瀑布上面有條村，一部電話都冇。",
    "speaker": 1,
    "beats": [
      [
        1,
        "The drill sends water down an old mill race. Someone's strung washing across it.|演习要向旧水磨渠放水。有人在水渠上方晾衣服。|演習會放水落舊水磨渠。上面仲有人晾衫。",
        "Village alert|村庄警报|村落警報",
        "Occupied homes|有人居住的房屋|有人住嘅屋",
        "A woman grabs a basket and runs uphill.|一个女人抓起篮子跑上山坡。|有個女人攞起個籃衝上斜。",
        "Eleven occupied houses on a map marked empty.|标为无人的地图上有十一户人家。|張圖話冇人，實際住咗十一戶。",
        "That blast took the washing line. A white shirt’s in the channel.|爆炸扯断了晾衣绳。白衬衫掉进水道了。|爆炸扯斷條晾衫繩。件白恤衫跌咗落水道。"
      ],
      [
        0,
        "The village signals by bell. Listen. Two strikes.|村民靠敲铜钟报告水渠是否清空。听，两声。|條村靠敲銅鐘報平安。聽吓，兩響。",
        "Bell answered|已回应钟声|回咗鐘聲",
        "Bell recording|钟声录音|鐘聲錄音",
        "A ranger answers. Two strokes. He'll hold the release.|护林员回敲了两下，暂缓放水。|護林員敲返兩吓，暫時唔放水。",
        "Two strokes, long pause. The signal repeats every ten seconds.|两响，长停顿。每十秒重复一次。|兩響，停一陣。每十秒一次。",
        "The radio’s gone. Two more strikes. Nobody moves.|电台断了。钟又响了两声，没人动。|電台斷咗。又響兩吓，冇人郁。",
        "We've got an open microphone up here. Turn the engine down and listen.|山上有个开着的麦克风。压低引擎声，听。|山上有支咪開住。收細啲偈聲，聽吓。"
      ],
      [
        1,
        "Two means hold. The bell keeper is pointing under the footbridge.|两声是暂停。敲钟人正指着人行桥下。|兩聲即係停。敲鐘嗰位指住條橋底。",
        "Anglers located|找到钓客|搵到釣魚客",
        "Gate status|闸门状态|閘門狀態",
        "Two anglers on the stones. One has to cut his line to climb out.|石头上还有两个钓鱼人。一个割断鱼线才爬上来。|石面仲有兩個人釣魚。有個要割斷條魚絲先爬得返上嚟。",
        "The gate is primed to release. No input for a bell.|闸门就要放水，系统没有输入钟声的选项。|道閘準備放水，個系統冇位畀人報鐘聲。",
        "The footbridge shook. The bell keeper waves two anglers ashore.|小桥晃了一下。敲钟人招手叫两名钓客上岸。|條橋震咗一震。敲鐘嗰位叫兩個釣魚嘅人上岸。",
        "The rangers are still climbing. Someone else has eyes on the water.|巡护员还在上山。现场另有人在看水位。|巡山員仲上緊山。有第二個人睇緊水。"
      ],
      [
        2,
        "I called off the drill by radio. The village has had this rule for a century.|我用电台取消了演习。这个村子一百年前就有这条规矩。|我用無線電叫停演習。條村用咗呢個辦法一百年。",
        "Ranger relay|巡护员传讯|巡山隊傳話",
        "Drill footage|演习影像|演習片段",
        "The rangers agree to relay every bell until winter.|巡护员答应入冬前每次都转报钟声。|巡山員應承入冬前次次都幫手報。",
        "A human check takes eleven seconds. I can argue for that.|人工确认只需十一秒。我能为此争取。|人手確認用十一秒。我有把握爭取得到。",
        "No recording. I counted three strikes for all clear.|没录下来。我数到三声钟响，警报解除了。|錄唔到。我數到三吓，安全喇。",
        "My grandfather worked a gate like this. He knew every family downstream.|我祖父看过这样的闸。下游每一家他都认识。|我爺爺守過咁嘅閘。下游家家戶戶佢都識。"
      ],
      [
        1,
        "I built a two-person release in Morocco. It could work here. My old lab still has it.|我在摩洛哥做过双人放水开关。旧实验室里还有一套，这里能用。|我喺摩洛哥整過要兩個人確認先開閘嘅掣。舊實驗室仲有一套，呢度啱用。",
        "Radios sent|电台已送出|送咗電台",
        "Lab access|实验室准入|實驗室通行證",
        "Radios on the way. We have six days to get to Morocco and prove the fix works.|电台在路上了。六天内得赶到摩洛哥，证明这方案可行。|電台送緊過去。得六日去摩洛哥，證明個辦法行得通。",
        "Lab keys in a bakery. Mum never did trust the post.|钥匙存在面包店。妈妈从来不放心邮局。|鎖匙擺咗喺麵包舖。阿媽一向信唔過郵局。",
        "I couldn’t get through to the lab. I’ll try again on the ground.|联系不上实验室。着陆后再试。|搵唔到實驗室。落地再打。",
        "Two people doing different jobs. Why did we ever give both to one switch?|两个人分工把关。当初怎么会把两份工作交给一个开关？|兩個人做兩樣嘢。當初點解交晒畀一個掣？"
      ]
    ]
  },
  {
    "place": "Ouarzazate · Day 10|瓦尔扎扎特 · 第10天|瓦爾扎扎特 · 第10日",
    "title": "Two sets of hands|两双手|兩對手",
    "intro": "Welcome to Morocco. Those mirrors used to power my test gates.|欢迎来到摩洛哥。那些镜子曾为我的试验闸供电。|歡迎嚟摩洛哥。以前靠嗰啲鏡供電畀我啲試驗閘。",
    "speaker": 1,
    "beats": [
      [
        1,
        "A dust front's coming. The old lab is behind the last row of mirrors.|沙尘就要到了。旧实验室在最后一排镜子后面。|沙塵就到，舊實驗室喺最後一排鏡後面。",
        "Crew evacuated|工人已撤离|工人撤離",
        "Test site|试验场位置|試驗場位置",
        "Last worker aboard. He's shading the driver's eyes. That glare.|最后一个工人上车了。他伸手替司机挡光，太刺眼了。|最後嗰個工人上咗車。佢伸手幫司機遮光，太刺眼喇。",
        "Two dry gates, one narrow lane. My student project survived.|两道旱闸，一条窄路。我的学生作品还在。|兩道旱閘，一條窄路。讀書嗰陣整嘅嘢仲喺度。",
        "They’ve cut off the bus. We’re running out of daylight.|巴士被截住了。天快黑了。|巴士畀人截住咗。就嚟天黑。"
      ],
      [
        1,
        "Sunlight's bouncing straight into the cockpit. The maintenance crew can turn one row.|阳光直射驾驶舱。维修工人能转动一排镜子。|啲陽光反晒入駕駛艙。維修隊可以轉一排鏡。",
        "Driver shielded|司机有遮挡|幫司機遮光",
        "Lab powered|实验室通电|實驗室通電",
        "The driver sees the bend just in time.|司机及时看清了弯道。|司機及時睇到個彎。",
        "Both test lamps light. No grid connection needed.|两盏试验灯都亮了。无需接入电网。|兩盞試驗燈都着晒，唔使駁電網。",
        "One mirror shattered. The crew turn the rest out of the wind.|一面镜子碎了。工人把其余镜面转到背风处。|碎咗塊鏡。工人將其他鏡轉去背風嗰邊。",
        "When I was nine, I could find this place by the light on our kitchen wall.|九岁时，我看厨房墙上的反光就知道这里在哪儿。|我九歲嗰陣，睇廚房幅牆啲反光就知呢度喺邊。"
      ],
      [
        1,
        "My design needs a local lookout and a gate operator to agree. They have separate keys.|我的设计要求现场观察员和闸门操作员同时同意。每人一把钥匙。|我個設計要現場睇水嗰個同閘房嗰個都同意。一人一條鎖匙。",
        "Volunteer lookout|志愿观察员|義務睇水員",
        "Single-key test|单钥匙测试|單匙測試",
        "The bus driver volunteers. She ran the gate here before they cut her post.|巴士司机愿意帮忙。岗位裁撤前，这道闸归她管。|巴士司機肯幫手。未裁佢個位之前，呢道閘係佢管㗎。",
        "One key alone gets you a red light. Good.|只转一把钥匙，亮红灯。很好。|一條匙扭落去，紅燈。啱喇。",
        "No one can get across. We’ll have to run the test ourselves.|没人能过来。得我们亲自测试了。|冇人過到嚟。我哋要自己試。",
        "See those two sheds? One for the person watching, one for the person opening.|看那两间小屋。一间给观察员，一间给开闸员。|見到兩間小屋嗎？一間睇水，一間開閘。"
      ],
      [
        2,
        "The lookout has a hand radio. Can two people beat the old ninety-second limit?|观察员有对讲机。两个人能在原定的九十秒内完成吗？|睇水嗰個有對講機。兩個人趕唔趕得切九十秒？",
        "Gate open|闸门开启|閘門開咗",
        "Trial time|试验用时|試驗時間",
        "Both lamps green. Gate rising. We've still got almost a minute in hand.|两灯全绿。闸门升起。还剩将近一分钟。|兩盞燈都綠。道閘升緊。仲有成分鐘剩。",
        "Thirty-four seconds in blowing sand. I want this on record.|风沙中只要三十四秒。我要把这个结果存档。|咁大風沙都係三十四秒。我想寫入紀錄。",
        "The gate squeals open. The timer’s dead. We can’t prove how fast.|闸门吱呀一声打开了。计时器坏了，没法证明用了多久。|道閘吱一聲開咗。個計時器壞咗，證明唔到幾快。",
        "The board said human checks were too slow. Let's time one.|理事会说人工检查太慢。我们来量一下到底多慢。|理事會話人手太慢。試吓究竟慢幾多。"
      ],
      [
        3,
        "The same design went to Recife before Dad died. The contract is in Marrakech.|爸爸去世前，累西腓也收到过这套设计。合同在马拉喀什。|爸爸未出事之前，累西腓都收過呢套設計。份合約喺馬拉喀什。",
        "Spare keys|备用钥匙|後備匙",
        "Test results|试验结果|試驗結果",
        "Two spare sets in my bag. Why didn't Recife have a pair the night Dad called?|两套备用钥匙在我包里。爸求救那晚，累西腓怎么会没钥匙？|兩套後備匙喺我袋。爸爸求救嗰晚，點解累西腓冇匙用？",
        "I want the installation date. Dad's street was beside the first test gate.|我要查安装日期。爸爸那条街就在第一道试验闸旁边。|我要查幾時裝。爸爸條街就喺第一道試驗閘隔籬。",
        "We’re leaving the kit behind. The contract’s in Marrakech.|器材只能留下了。合同在马拉喀什。|啲架生帶唔走。份合約喺馬拉喀什。",
        "The old trial has a name on it. I know that handwriting.|旧试验记录上有个名字。我认得那笔迹。|舊試驗紀錄有個名。我認得啲字。"
      ]
    ]
  },
  {
    "place": "Marrakech · Day 11|马拉喀什 · 第11天|馬拉喀什 · 第11日",
    "title": "The unbound page|散落的一页|散咗嗰頁",
    "intro": "Somebody paid to bury the first flood report. I want the receipt.|有人花钱掩盖第一份洪灾报告。我要找到收据。|有人畀錢收埋第一份水災報告。我要搵張收據。",
    "speaker": 3,
    "beats": [
      [
        3,
        "The lab ledger lists a Recife trial. The fee for two local lookouts is crossed out.|实验室账本里有累西腓试点。两名观察员的费用被划掉了。|實驗室本數簿有累西腓試驗。請兩個人睇水嗰筆錢畀人劃走咗。",
        "Watchman reached|联系上值班员|聯絡到更夫",
        "Refund slip|退款凭证|退款單據",
        "One still runs a night watch for free. He wants radios.|一位至今还义务值夜班。他想要几部对讲机。|有個仲義務守夜。佢想要幾部對講機。",
        "The chair’s security firm cashed both cheques. He bought drones with the watchmen’s wages.|理事长的保安公司兑了两张支票。他用观察员的工资买了无人机。|理事長間保安公司兌咗兩張支票。佢用睇水員份糧買無人機。",
        "Payroll erased. A pencil note says nobody stood watch.|工资记录清空了。铅笔备注写着无人值守。|糧簿畀人洗咗。鉛筆字寫住冇人當更。"
      ],
      [
        1,
        "A receipt is still in the typewriter. Our board paid to replace the report's last page.|打字机里还有张收据。理事会付钱换掉了报告的最后一页。|打字機仲夾住張收據。理事會畀錢換咗報告最尾嗰頁。",
        "Address hidden|住址已隐去|住址保密",
        "Receipt copy|收据副本|收據副本",
        "We'll cover her address before anyone sees this.|公开前先遮掉她的地址。|畀人睇之前遮住佢個地址。",
        "The chair billed us for translation. Both pages are in Portuguese.|理事长向我们收了翻译费。两页写的都是葡萄牙语。|理事長收咗我哋翻譯費。兩頁都係葡文。",
        "No copy. I’d know that signature anywhere.|没能备份。那个签名我一眼就认得。|抄唔切。嗰個簽名我一定認得。",
        "This machine belonged to the lab secretary. She kept every scrap of paper.|这是实验室秘书的机器。她连纸片都舍不得扔。|呢部機係實驗室秘書嘅。碎紙佢都留起。"
      ],
      [
        3,
        "Red cassette. Dad's trumpet, then his voice on the emergency line. He called before the flood.|红色磁带。先是爸爸的小号声，接着是他打来的求救电话。水还没到。|紅色錄音帶。先係爸爸支小號，跟住係佢打去求救把聲。嗰陣仲未浸。",
        "A moment for Bia|给比娅一点时间|畀比婭唞吓",
        "Full recording|完整录音|完整錄音",
        "Thanks. Before his solos he always counted in too fast. He was shy.|谢谢。他每次独奏前起拍都太快。他害羞。|唔該。佢次次獨奏起拍都太快。佢怕醜㗎。",
        "The operator says the street is empty. Dad reads out names.|接线员说街上没人。爸爸一个个报出名字。|接線生話條街冇人。爸爸逐個名讀出嚟。",
        "The transfer died halfway. Dad was still talking.|只转录了一半。爸爸的话还没说完。|轉到一半就斷。阿爸仲講緊嘢。",
        "Dad taped every rehearsal. I thought the river had taken them all.|爸爸每次排练都录音。我以为全被洪水冲走了。|爸爸次次排練都錄音。我以為沖走晒。"
      ],
      [
        2,
        "The old map marks Recife as a trial site. The replacement page erased seven deaths.|旧地图把累西腓标为试点。替换页抹去了七名死者。|舊地圖標住累西腓係試點。換咗嗰頁，七個死者冇晒。",
        "Hearing notices|听证通知|聽證通知",
        "Trial maps|试验地图|試驗地圖",
        "I've given the families our hearing date. They want me to read the names aloud.|听证日期告诉家属了。他们要我当众念出死者姓名。|話咗畀屋企人知幾時開聽證會。佢哋想我當眾讀出死者個名。",
        "That trial used the shortcut I approved this April. Nobody told me they’d already tried it.|那次试验用了我四月批准的捷径。没人告诉我他们早就试过。|嗰次試驗用咗我四月批嘅捷徑。冇人話我知佢哋一早試過。",
        "The map’s gone. Seven people, missing twice over.|地图没了。那七个人又消失了一次。|幅圖冇咗。嗰七個人又失蹤多一次。",
        "This is the file I should have read before I signed.|签字前，我本该看完这份档案。|簽名之前，我應該睇晒呢份檔案。"
      ],
      [
        3,
        "Passport copy. The trial inspector kept the original page. He's sailing from Tangier.|这是护照复印件。试点督察保留了原页，他要从丹吉尔出海。|護照副本。試點督察留住咗原本嗰頁。佢就嚟喺丹吉爾上船。",
        "Safe passage|安全通行|安全通行",
        "Inspector’s seal|督察印章|督察印章",
        "His sister will meet him in Spain. We need to get to him first.|他妹妹会在西班牙接他。我们得先找到他。|佢阿妹會喺西班牙接佢。我哋要先搵到佢。",
        "The embossed seal matches. Geneva needs the paper itself. Get us to the ferry.|钢印吻合。日内瓦要看原件。我们得赶上渡轮。|鋼印啱。日內瓦要睇正本。要追得上班船先得。",
        "Lost his file. Nadir’s his name. He’ll be in Tangier.|档案没了。他叫纳迪尔，会到丹吉尔。|份檔案冇咗。佢叫納迪爾，會去丹吉爾。",
        "Who's the inspector listed on both versions? Give me a second.|两个版本都署名的督察是谁？等我一下。|兩個版本都有名嗰個督察係邊個？等等我。"
      ]
    ]
  },
  {
    "place": "Tangier · Day 12|丹吉尔 · 第12天|丹吉爾 · 第12日",
    "title": "Between cranes|起重机之间|吊臂之間",
    "intro": "Our witness is on a ship. The ship just lost its berth.|证人在船上。那艘船刚被取消了泊位。|證人喺船上。艘船啱啱冇咗個泊位。",
    "speaker": 3,
    "beats": [
      [
        3,
        "Port control sent his ferry out early. Inspector Nadir's on the car deck.|港口调度让渡轮提前离港。纳迪尔督察在汽车甲板上。|碼頭叫隻船提早開。納迪爾督察喺車輛甲板。",
        "Steward escort|服务员护送|船員護送",
        "Ghost booking|虚假预订|虛假預訂",
        "A steward is bringing him up to the bridge.|乘务员正带他上驾驶台。|船務員帶緊佢上駕駛台。",
        "The chair booked the freed berth for a ship that doesn't exist.|理事长用一艘不存在的船订下了空出的泊位。|理事長用隻假船名訂咗騰出嚟嘅泊位。",
        "The ferry cut loose early. We’re losing ground.|渡轮提前解缆了。我们被甩开了。|隻船提早解纜。我哋落後咗。"
      ],
      [
        0,
        "A crane's swinging a container across our path. The driver hasn't seen us.|吊车正把集装箱转向我们的航线。司机没看到我们。|個吊機手睇唔到我哋，個貨櫃吊到正前面。",
        "Crew clear|机组安全|機組安全",
        "Shipping seal|货运封条|貨運封條",
        "We're clear. I felt that one in my teeth.|躲开了。刚才真是差一点。|避開咗。爭少少我哋都入埋櫃。",
        "Osaka returns. This port is still taking the bad switches.|大阪退货。这个港口还在收有问题的开关。|大阪退貨。呢個碼頭仲收緊啲壞掣。",
        "The blast swung the load. It’s still moving.|爆炸让货柜摆起来了。还没停。|爆風撞到個貨櫃仲喺度搖。",
        "Watch the cranes. Operators can't see us below the booms.|留神起重机。我们在吊臂下面，司机看不见。|小心吊機。喺吊臂底，機手睇唔到我哋。"
      ],
      [
        1,
        "A stack of returned switches has split open. Dockhands are plugging one in.|一批退回的开关已经拆封。码头工人正给其中一台接电。|有批退貨開咗箱。碼頭工人駁緊電畀其中一個掣。",
        "Switch unplugged|已拔下开关|個掣已斷電",
        "Duplicate sales|重复销售|重複出售",
        "The fitter pulls the plug. He's pointing down the row. There are dozens.|技工拔了插头。他带我们看整排设备。装了几十个。|師傅拔咗插蘇，指畀我哋睇，成行裝咗幾十個。",
        "These were sold twice, both times as new.|卖了两次，两次都按新品收费。|賣咗兩次，兩次都當新貨賣。",
        "They’ve plugged it in. I’m warning port control.|他们插上电了。我通知港务处。|佢哋插咗電。我通知港口控制室。",
        "I thought we'd seen the last of those crates in Osaka.|我以为在大阪后就不会再见到那批箱子。|我以為大阪之後唔會再見到嗰批箱。"
      ],
      [
        3,
        "Nadir is on deck. He wants to know whether I'll print his name before he talks.|纳迪尔到甲板了。他想先知道我会不会登出他的名字。|納迪爾上咗甲板。佢想問清楚我會唔會登佢個名。",
        "Identity protected|身份保密|身份保密",
        "Signed page|签名原页|簽名原頁",
        "No names in print. He's tied the page to a rescue line.|报道里不写名字。他把原页系到救生索上了。|唔登名。佢綁好咗張紙喺救生繩度。",
        "He signs against the rail. He wants his sister out of town before we print.|他靠着栏杆签了字。他要等妹妹离开城里才让我们刊登。|佢挨住欄杆簽名。佢想等阿妹離開個城先出街。",
        "We lost the call. He’ll send the page up unsigned.|通话断了。他会先把没签名的原页送上来。|斷咗線。佢會送張未簽名嘅紙上嚟。",
        "That's him. The man in the grey coat with his collar turned up.|就是他。灰外套，衣领竖着的那个人。|就係佢。灰色褸，豎起個領嗰個。"
      ],
      [
        0,
        "His waterproof pouch is on the line. The ferry's heading into the strait.|防水袋挂上救生索了。渡轮正驶向海峡。|防水袋掛咗上條繩。隻船出緊海峽。",
        "Ferry escort|渡轮护航|渡輪護航",
        "Carbon copy|复写副本|複寫副本",
        "Pouch aboard. We'll stay with them until Spanish waters.|袋子收到了。我们护送他们到西班牙水域。|袋收到喇。陪佢哋去到西班牙水域。",
        "Original page and a blue carbon copy. Both still dry.|原页和一张蓝色复写副本。两张都没湿。|正本加一張藍色複寫紙副本，兩張都冇濕。",
        "The pouch scraped the hull. I’ve got it. Just.|袋子擦过船身。差一点就抓不住了。|個袋擦過船身。爭啲捉唔住。",
        "A line is coming over the rail. Match the ship's speed.|有人从栏杆上放下绳索。跟渡轮保持同速。|有人喺船邊放繩。跟住隻船個速度。"
      ]
    ]
  },
  {
    "place": "Gibraltar · Day 12|直布罗陀 · 第12天|直布羅陀 · 第12日",
    "title": "A Sunday warning|周日的警告|星期日嘅警告",
    "intro": "I signed to keep twelve cities dry. I need you to hear the rest.|我签字是想让十二座城市免遭水灾。请听我讲完。|我簽名係想保住十二個城市。聽埋我講落去。",
    "speaker": 2,
    "beats": [
      [
        2,
        "Without renewal, the flood crews would have lost their funding on Monday.|要是没能续证，防洪队那周一就会断了经费。|唔續證，防洪隊嗰個禮拜一就冇糧出。",
        "Crew call|救援队通话|救援隊通話",
        "Payroll|工资表|糧單",
        "They split their last pay packet with the trainees. That's what I was afraid of.|他们把最后一笔工资分给了学徒。我怕的就是这个。|佢哋連最後份糧都分咗畀啲學徒。我就係怕咁。",
        "The board still paid itself in full. I took my salary too.|理事会照领全薪。我也领了。|理事會照出足糧。我都有攞。",
        "Payroll link’s out. You have my word. I signed at eleven.|工资系统断线了。我可以保证，我是十一点签的。|出糧系統斷咗。我肯定，我十一點簽嘅。"
      ],
      [
        2,
        "Nadir sent me a warning on Sunday. I left it unopened until Tuesday.|纳迪尔周日给我发过警告。我拖到周二才打开。|納迪爾禮拜日寄咗警告畀我。我拖到禮拜二先開。",
        "Nadir on air|纳迪尔连线|納迪爾連線",
        "Message date|邮件日期|電郵日期",
        "I told him I saw the subject line. Seven missing. He wants that on record.|我告诉他我看过标题。漏报七人。他要我公开说出来。|我同佢講我見到個主旨。漏報七人。佢要我公開講。",
        "I knew the subject line. Seven missing from the official count.|我看过标题。官方统计少了七个人。|我有睇主旨。官方個數少咗七個人。",
        "We lost the message. I saw the subject. Seven missing. I signed anyway.|邮件丢了。标题写着七人失踪。我看见了，还是签了。|封電郵冇咗。標題話七人失蹤。我見到，照簽。",
        "I told myself I had no choice. There was one thing I could have done.|我一直告诉自己没得选。其实有件事我本可以做。|我一路話自己冇得揀。其實有樣嘢我做得到。"
      ],
      [
        0,
        "A board patrol is closing on the ferry. Two fast launches, tight to the cliff.|理事会的巡逻艇正逼近渡轮。两艘快艇，紧贴悬崖。|理事會兩隻快艇貼住山邊，追緊隻渡輪。",
        "Patrol diverted|巡逻艇已引开|引開巡邏艇",
        "Hull IDs|快艇编号|快艇編號",
        "Both crews followed our decoy signal. Nadir’s below deck. Leave the boats to the coastguard.|两艇都跟着诱饵信号走了。纳迪尔在舱里。快艇交给海岸警卫队。|兩架艇都追住假訊號。納迪爾喺艙入面。啲艇交畀海岸警衞隊。",
        "One belongs to the chair’s firm. It’s launching drones on the same frequency as Hong Kong.|一艘属于理事长的公司。它用和香港相同的频率放飞无人机。|有架艇係理事長間公司嘅。佢放無人機用嘅頻率同香港一樣。",
        "Nadir ducks below deck. The launches are alongside now.|纳迪尔躲进船舱。快艇已经贴上来了。|納迪爾匿咗入船艙。快艇已經貼到埋身。",
        "Something's coming up fast on our port side.|左侧有东西在迅速接近。|左邊有嘢追得好快。"
      ],
      [
        3,
        "They want the page. My editor can hold a copy, but the radio channel is open.|他们想要原页。编辑能保管副本，可这条频道谁都能听见。|佢哋想要張紙。我編輯可以留副本，但係呢條頻道邊個都聽到。",
        "Source withheld|线人匿名|線人匿名",
        "Findings recorded|调查结果录音|調查結果錄音",
        "I'll read the figures. Leave out the port, the inspector and his seal.|我念数字。港名、检查员和印章都略过。|我讀數字。港口名、檢查員同個印都唔讀。",
        "Seven drowned. The trial had no local lookout. Now it's on tape.|七人溺亡。试点没有观察员。现在录下来了。|七個人浸死。試點冇人睇水。錄低晒。",
        "No signal. I’ll keep the page with me until Geneva.|没信号。我会随身带着原页去日内瓦。|冇訊號。我會帶住嗰頁紙去日內瓦。",
        "The patrol's asking us to surrender the contents of the pouch.|巡逻艇要求我们交出袋中物品。|巡邏艇要我哋交出袋入面啲嘢。"
      ],
      [
        2,
        "Coastguard has the launches. Geneva's hearing is in three weeks. We need a working fix.|海警拦下了快艇。三周后日内瓦听证，我们得拿出能用的方案。|海警截住咗兩隻艇。仲有三個星期開聆訊，我哋要試好套新掣。",
        "Local training|本地培训|本地訓練",
        "Hearing exhibits|听证物证|聽證物證",
        "Kit's calling each city for two volunteers and a radio.|阿洁向每座城市征集两名志愿者和一台电台。|阿潔叫每個城市搵兩個人、一部對講機。",
        "We'll run the failure live at the hearing. I'll bring the very board I approved.|听证会上现场重现故障。用我自己批的那块板。|聽證會即場試畀佢哋睇。用我親手批嗰塊板。",
        "We’ve lost the training link. I’ll bring both keys to Geneva.|培训连线断了。我把两把钥匙都带去日内瓦。|訓練條線斷咗。我帶齊兩條匙去日內瓦。",
        "Spanish coastguard on the horizon. I know their captain.|看见西班牙海警了。我认识他们的船长。|望到西班牙海警喇。我識佢哋個船長。"
      ]
    ]
  },
  {
    "place": "Lake Geneva · Day 33|日内瓦湖 · 第33天|日內瓦湖 · 第33日",
    "title": "A wave without wind|无风起浪|無風起浪",
    "intro": "Ice just came off the mountain. Geneva's got less than an hour.|山上刚发生冰崩。日内瓦只剩不到一小时。|山上啱啱冰崩。日內瓦得返唔夠一個鐘。",
    "speaker": 0,
    "beats": [
      [
        1,
        "A glacier collapsed into a lake above the dam. An ice plug is holding back the surge.|冰川坍入水坝上游的湖里。一团冰堵暂时挡住了洪峰。|冰川跌咗落水壩上游個湖。啲冰暫時塞住咗洪水。",
        "Lakeside alert|湖岸预警|湖邊警報",
        "Surge map|洪峰路线图|洪水路線圖",
        "The café staff are going door to door. One's still holding a milk jug.|咖啡店员挨家拍门。还有人手里提着奶壶。|咖啡店啲伙計逐家拍門。有個仲揸住個奶壺。",
        "If the plug goes, the dam has twelve minutes.|冰堵一破，大坝只剩十二分钟。|嚿冰一穿，水壩得返十二分鐘。",
        "The lake camera’s out. I can’t tell how long the ice will hold.|湖边的摄像头断了。我看不出冰还能撑多久。|湖邊個鏡頭斷咗。我睇唔出啲冰頂得幾耐。"
      ],
      [
        0,
        "The storm took three mobile towers down. The old market just went blank on my map.|风暴吹倒三座通信塔。我地图上的老市场突然空了。|風暴吹冧三座發射塔。我幅圖個舊街市突然冇晒人。",
        "Wardens online|管理员连线|管理員連線",
        "Tower alarms|信号塔警报|發射站警報",
        "They're answering by hand radio. Hundreds still inside.|对讲机有回应了。里面还有几百人。|對講機有人覆。仲有幾百人喺入面。",
        "All three alarms came before the crowd count fell to zero.|三次报警都发生在人数归零之前。|三次警報都早過人數跌到零。",
        "Wardens are calling. Too much noise to make out a number.|管理员在呼叫。杂音太大，听不清人数。|管理員叫緊我哋。太嘈，聽唔清有幾多人。",
        "Three weeks of drills and now the real thing, right outside the hearing.|演练了三周，真出事了。就在听证会外面。|練咗三個星期，真係出事。仲要喺聆訊門口。"
      ],
      [
        2,
        "The dam has an overflow channel through the market. They built stalls over it in dry years.|大坝有条溢洪道穿过市场。那几年干旱，人们在上面摆了摊。|水壩條排洪道穿過街市。前幾年天旱，大家喺上面擺檔。",
        "Uphill exits|上坡出口|上斜出口",
        "Market permit|市场许可证|街市牌照",
        "Two exits are open. One needs a key.|两处出口畅通。还有一处需要钥匙。|兩個出口通咗，仲有一個要鎖匙。",
        "The board approved the stalls on condition of a human sweep.|理事会批了摊位，条件是放水前必须人工清场。|理事會批過檔位，條件係放水前要派人清場。",
        "We lost the exit signs. The stallholders are guiding people uphill.|出口标志坏了。摊主们在带人往高处走。|出口牌壞咗。檔主帶緊人上斜路。",
        "I grew up here. That strip of blue on the plan was dry my whole childhood.|我在这里长大。图纸上那条蓝线，我小时候从没见过水。|我喺呢度大。圖上面條藍線，我細個從來未見過有水。"
      ],
      [
        3,
        "The hearing's starting in that building by the lake. They can give us manual control.|听证会就在湖边那栋楼里开场。他们有权批准手动控制。|湖邊嗰棟樓就開聆訊。佢哋有權批我哋用手動。",
        "Warden aboard|管理员登机|管理員上機",
        "Page delivered|原页已送达|原頁送到",
        "The head warden is still wearing her apron.|管理员领班连围裙都没来得及脱。|管理員個領班連圍裙都未除。",
        "The clerk has the missing page. The chair's gone quiet.|书记员拿到缺页了。理事长突然安静了。|書記收到失蹤嗰頁。理事長唔出聲喇。",
        "Front door’s blocked. The clerk waves us in round the back.|正门堵住了。书记员招手让我们走后门。|正門塞住咗。書記招手叫我哋行後門。",
        "Our hearing just became an emergency session.|我们的听证会刚改成了紧急会议。|我哋場聆訊變咗緊急會議。"
      ],
      [
        2,
        "I can ground the automatic system for ten minutes. Anything longer needs a vote.|我能暂停自动系统十分钟。再久就得投票。|我可以停自動系統十分鐘。要再耐就要投票。",
        "Ten-minute hold|暂停十分钟|暫停十分鐘",
        "Signed order|已签发指令|已簽指令",
        "Ten minutes. Bring the two keys to the hearing.|十分钟。把两把钥匙带进会场。|十分鐘。帶埋兩條鎖匙入會場。",
        "I've signed the hold. Witnessed by the entire lake patrol.|我已签署暂停令。湖区巡逻队全体作证。|停機令我簽咗。成隊水警做證。",
        "The order went through. We lost a minute getting it confirmed.|命令发出去了。等确认耽误了一分钟。|張令出咗。等確認嘥咗一分鐘。",
        "The board chair wants to let the automatic system handle this.|理事长要把这次危机交给自动系统处理。|理事長想交畀自動系統處理。"
      ]
    ]
  },
  {
    "place": "Geneva hearing · Day 33|日内瓦听证会 · 第33天|日內瓦聆訊 · 第33日",
    "title": "The deciding vote|决定性一票|關鍵一票",
    "intro": "No more closed sessions. Put my voice on the record.|别再闭门开会了。把我的话记入公开记录。|唔好再閂埋門開會。我要公開作供。",
    "speaker": 2,
    "beats": [
      [
        2,
        "Hand me the microphone. I knew seven people were missing when I signed the renewal.|把麦克风给我。续签时，我知道有七个人没被算进去。|畀支咪我。我簽續期嗰陣，知道有七個人冇計到。",
        "Motion seconded|动议获附议|動議獲和議",
        "Ruth on record|露丝的证词|露絲嘅證供",
        "One of the delegates seconds my motion. I can't vote now.|一名代表附议。我现在得回避表决。|有個代表和議。我而家要避席，冇得投票。",
        "I'm off the vote. Eleven left. Keep the camera on me until I've said it all.|我回避表决。剩十一人。等我说完再关镜头。|我唔投票。剩返十一個。影住我，等我講晒先。",
        "The recorder cut out. Eleven people still heard me.|录音断了。在场的十一人都听见了。|錄音斷咗。在場十一個人都聽到。"
      ],
      [
        1,
        "This map shows a second channel under a private car park. A judge can order it opened.|地图显示私人停车场下面还有条分洪道。法官有权下令开通。|幅圖見到私人停車場下底有條分洪道。法官有權叫人開。",
        "Car park sweep|停车场疏散|停車場疏散",
        "Property deed|地契|地契",
        "Guards are walking the ramps and checking every car.|保安正逐层巡查每辆车。|保安逐層行，架架車都睇過。",
        "The chair owns this car park. He voted to close the channel.|停车场归理事长。他曾投票封闭这条水道。|停車場係理事長嘅。佢投過票封條水道。",
        "We lost the plans. Bia’s trying the duty judge.|图纸丢了。比娅在联系值班法官。|圖則冇咗。比婭搵緊當值法官。",
        "There's another blue line on this old plan. It stops at a property boundary.|旧图上还有条蓝线。到一块地的边界就断了。|舊圖有多條藍線。去到幅地嘅邊界就斷咗。"
      ],
      [
        0,
        "Those screens give the market a green light. We have people there waving for help.|屏幕显示市场可以放水了。现场还有人在挥手求救。|啲螢幕話街市可以放水。現場仲有人揮手求救。",
        "Live witness|现场证人|現場證人",
        "Camera records|监控录像|閉路電視片段",
        "A fishmonger shouts into the room. Now they'll listen.|鱼贩的喊声响彻会场。现在他们肯听了。|魚檔佬嗌到成間房都聽到。今次肯聽喇。",
        "Same time. Same street. Only the camera shows the queue.|同一时间，同一条街。只有镜头拍到队伍。|同一刻同一條街，淨係鏡頭見到條人龍。",
        "The feed’s dead. People in the gallery are calling home.|直播中断。旁听席的人纷纷打电话回家。|直播斷咗。旁聽席啲人個個打返屋企。",
        "Someone turn the screens round. Let the public see what we see.|请把屏幕转过来。让公众看到我们看到的。|唔該轉個螢幕過嚟。畀街坊都睇到。"
      ],
      [
        3,
        "The judge needs sworn evidence to flood private land. She'll seal the witness file.|法官要有宣誓证词才能让私人土地分洪。她会封存证人档案。|法官要有宣誓證供先批得私人地方分洪。證人檔案會封存。",
        "Petition draft|申请草案|申請草稿",
        "Witness index|证人名录|證人名冊",
        "The clerk leaves a line for your name. You're the last witness.|书记员留了一行给你签名。你是最后一名证人。|書記留咗一行畀你簽名。你係最後一個證人。",
        "Every witness needs protection. Once we broadcast, the judge can't seal the file.|证人都要保护。一旦播出，法官就无法封存证词。|個個證人都要保護。播咗出街，法官就封唔到份檔。",
        "We lost the draft. The judge will take a call from the market.|草稿丢了。法官答应等市场来电。|份草稿冇咗。法官肯等街市打嚟。",
        "The private channel is a legal fight. We have time for one petition.|要用私人水道得走法律程序。我们只来得及申请一次。|私人水道要經法庭。時間淨係夠申請一次。"
      ],
      [
        2,
        "Hear the bell? Six votes to five. The market gate is ours until the water comes.|听见钟声了吗？六票对五票。洪水来临前，市场闸门由我们控制。|聽到個鐘嗎？六票對五票。洪水到之前，街市道閘由我哋管。",
        "Keys issued|钥匙已发放|鎖匙交收",
        "Vote record|投票记录|投票紀錄",
        "Kit has the lookout key. Amal takes the gate key up the mountain.|阿洁保管观察员钥匙。阿玛尔带闸门钥匙上山。|阿潔拎睇水嗰條匙。阿瑪爾帶閘匙上山。",
        "We control the market gate. The chair still has a chain across the bypass.|市场闸归我们。理事长还用铁链锁着分洪道。|街市道閘歸我哋。理事長仲用鐵鏈鎖住分洪道。",
        "The screen’s dead. Six hands stayed up. Kit and Amal have the keys.|屏幕黑了。六只手还举着。阿洁和阿玛尔拿到了钥匙。|個芒黑咗。六隻手仲舉住。阿潔同阿瑪爾攞到鎖匙。",
        "The vote is on manual control of the market gate. Hands up, please.|现在表决市场闸门是否改为手动控制。请举手。|而家表決街市道閘轉手動。請舉手。"
      ]
    ]
  },
  {
    "place": "Upper glacier · Day 33|冰川上游 · 第33天|冰川上游 · 第33日",
    "title": "A moving lake|移动的湖|湖水傾瀉",
    "intro": "Get me above that glacier. I need to see what's holding the water back.|带我飞到冰川上方。我得看清是什么挡住了水。|帶我飛上冰川頂。我要睇清楚咩嘢頂住啲水。",
    "speaker": 1,
    "beats": [
      [
        1,
        "The entire lake is leaning on a ridge of loose ice. A survey crew is still on it.|整湖水都压在一道松散的冰脊上。勘测队还在上面。|成個湖靠條鬆冰脊頂住。勘察隊仲喺上面。",
        "Safe ridge|安全山脊|安全山脊",
        "Crack width|裂缝宽度|裂縫闊度",
        "They rope together and head for bare rock.|他们系上安全绳，一同向岩石区撤离。|佢哋扣埋條繩，一齊走去石面。",
        "Two metres wider since takeoff. This won't hold long.|起飞以来又宽了两米。撑不了多久了。|起飛到而家闊咗兩米，頂唔得耐。",
        "The crew’s cut off. They’re backing away from the ice.|退路被切断了。勘测队正慢慢离开冰面。|條退路斷咗。勘測隊慢慢退離冰面。"
      ],
      [
        0,
        "A cable car hangs above the gorge. I count four silhouettes against the glass.|一节缆车悬在峡谷上方。我数到玻璃后面有四个人影。|有架纜車吊喺山谷上面。隔住玻璃數到四個人影。",
        "Winch moving|绞车启动|絞車開動",
        "Cable height|缆绳高度|纜索高度",
        "The cabin is inching towards the upper station.|车厢正缓慢靠近山顶站。|架車慢慢上緊總站。",
        "The line clears the wave. The low station won't.|缆索够高。山脚站躲不过洪峰。|條纜夠高。山腳站就避唔到。",
        "The winch stalled. The cabin’s barely moving.|绞车卡住了。缆车几乎不动。|絞車卡住。架纜車郁都唔郁。",
        "Movement on the far side of the gorge. Just below the snow line.|峡谷对面有动静。就在雪线下方。|山谷對面有嘢郁。就喺雪線下面。"
      ],
      [
        1,
        "Water's coming out under the ice. The new sensor is still reading dry.|水正从冰下涌出。新传感器还显示无水。|冰底有水湧出嚟。新探測器仲話乾嘅。",
        "Station alert|车站警报|車站警報",
        "Sensor photo|传感器照片|感應器相",
        "The station master takes the service stairs two at a time.|站长正沿维修梯两级两级地往上跑。|站長兩級兩級噉跑上維修梯。",
        "The flood line is painted on the wall. They've bolted the sensor above it.|墙上画着洪水线。传感器却装在那条线之上。|牆上面畫住條水浸線。個感應器就裝咗喺條線上面。",
        "Another hit. The outflow’s doubled and no alarm.|又挨了一击。出水量翻倍，警报没响。|又中多嘢。出水多咗一倍，警鐘都唔響。",
        "Hear the low note under the engine? That's water moving through ice.|引擎声下那阵低响听见了吗？水正穿过冰层。|偈聲底下有陣低音，聽唔聽到？啲水穿緊過冰層。"
      ],
      [
        3,
        "Nadir recognises the make. The board bought the cheapest bid and skipped the site check.|纳迪尔认出了牌子。理事会选了最低价，还省了现场检查。|納迪爾認得個牌子。理事會揀咗最平嗰份標，連現場都冇驗。",
        "Lookout in place|观察员就位|睇水員就位",
        "Linked bids|关联投标|關聯標書",
        "The survey chief will call each rise from solid rock.|勘测队长会站在稳固的岩石上报告水位。|隊長會企喺大石上面報水位。",
        "All three bidders share an address with the chair's firm.|三个投标方都和理事长的公司共用一个地址。|三間入標嘅公司同理事長間公司一樣地址。",
        "No footage. Nadir will have to testify in person.|没拍到。纳迪尔得亲自出庭。|影唔到。納迪爾要親自上庭。",
        "Send me a close look at that sensor. I have Nadir on the other line.|让我看清传感器。纳迪尔在另一条线上。|畀我睇清楚個探測器。納迪爾喺另一條線。"
      ],
      [
        1,
        "There it goes. Twelve minutes to the dam. The gate key's here in my pocket.|冰堵破了。十二分钟后到坝前。闸门钥匙就在我口袋里。|啲冰穿喇。十二分鐘就到水壩。閘匙喺我袋度。",
        "Fast descent|急速下降|急速下降",
        "Breach time|决口时间|決口時間",
        "We need five minutes to drain it. Get us there in seven.|排水得留五分钟。七分钟内赶到。|放水要留五分鐘。七分鐘內要到。",
        "Clock running. Allow five minutes for the release. We've got seven to get there.|开始计时。放水留五分钟。七分钟内得赶到。|開始計。放水留五分鐘。要喺七分鐘內趕到。",
        "The short route’s blocked. We’re losing time.|近路被堵了。时间越来越紧了。|條捷徑塞住咗。我哋趕唔切喇。",
        "That deep crack runs the full width of the ridge. Get ready to dive.|那道深裂缝横贯冰脊。准备俯冲。|條深裂縫去到冰脊兩邊。準備俯衝。"
      ]
    ]
  },
  {
    "place": "Upper dam · Day 33|上游大坝 · 第33天|上游水壩 · 第33日",
    "title": "Room for the river|给河水让路|讓條路畀條河",
    "intro": "We have to open the spillway. It runs straight through the market.|我们得开溢洪闸。洪水会直穿市场。|我哋要開排洪閘。啲水會直沖過街市。",
    "speaker": 2,
    "beats": [
      [
        2,
        "If we don't lower the reservoir first, the wave takes the dam and the whole valley.|不提前降低库水位，洪峰就会冲垮大坝，淹没整个山谷。|水塘唔先放水，道壩一穿，成個山谷都會浸。",
        "Valley warning|山谷警报|山谷警報",
        "Water level|水位|水位",
        "Every village below us is ringing its bells.|下游每个村庄都敲响了钟。|下游條條村都敲緊鐘。",
        "Three metres to spare. We need five.|还能容纳三米。我们需要五米。|仲有三米位。我哋要五米。",
        "The sirens went quiet. The water’s still rising.|警报器哑了。水位还在上涨。|警報器冇聲喇。水位仲升緊。"
      ],
      [
        1,
        "Drop me by the gatehouse. The old control cabinet is under those power lines.|让我在闸房下机。旧控制箱在高压线下面。|放低我喺閘房。舊電箱喺高壓線下面。",
        "Amal landed|阿玛尔已着陆|阿瑪爾落地",
        "Keeper’s badge|守闸员工牌|守閘員證件",
        "Boots down. Give me a minute to connect my key.|落地了。给我一分钟接好钥匙。|到地喇。畀一分鐘我駁條匙。",
        "The keeper holds his badge to the camera. We're authorised.|值班员向镜头出示证件。手续齐全。|閘房個人舉起職員證。齊晒手續。",
        "Hard landing. I’ve got the key. The keeper’s here.|落地摔了一跤。钥匙还在，守闸员也在。|落地撻咗一跤。條匙仲喺度，守閘員都喺度。",
        "I can see the gatehouse. I'll have to do the next bit on foot.|看见闸房了。接下来的路我得自己走。|見到閘房喇。跟住嗰段我要自己行。"
      ],
      [
        0,
        "I'm at the market with the other key. A delivery lorry is jammed in the north exit.|我带着另一把钥匙到了市场。一辆货车卡住了北出口。|我帶住另一條匙到咗街市。架貨車攝住北出口。",
        "Tractor escort|拖拉机牵引|拖拉機拖走",
        "Exit permit|出口许可|出口許可",
        "A fruit seller's hitched his tractor to the lorry. That's my kind of tow crew.|水果商用拖拉机套住了货车。这救援队我喜欢。|生果佬用架拖拉機勾住架貨車。呢隊救兵啱我。",
        "That exit should be twice as wide. They rented out half.|出口本应有现在两倍宽。一半被租出去了。|個出口本來闊一倍。佢哋租咗一半出去。",
        "North exit’s blocked. Everyone’s going south for now.|北出口堵死了。大家先往南走。|北面塞死咗。大家暫時行南面。",
        "I'm on the ground now. I can smell oranges crushed underfoot.|我已经到地面了。脚下都是橙子被踩碎的香味。|我落到地喇。成地橙畀人踩爛，聞到陣橙味。"
      ],
      [
        1,
        "The old box just woke up. Osaka all over again. A delayed order to open the gate.|旧控制箱又启动了。和大阪一样，一条迟到的开闸命令。|舊電箱自己着咗。又係大阪嗰招，遲咗到嘅開閘指令。",
        "Motor stopped|电机停止|摩打停轉",
        "Delayed order|延迟指令|延遲指令",
        "The keeper has the brake. The old box is off the circuit.|值班员拉住制动器。旧控制箱已断开。|閘房拉實個掣，舊電箱斷咗電。",
        "The command predates the vote. My relay blocks it.|指令发于表决前。我的继电器拦住了它。|投票之前已經落咗指令。我個繼電器截住咗。",
        "My relay caught it. One more hit and we lose that protection.|继电器拦住了指令。再挨一击就没这道保障了。|繼電器截到個指令。再中多嘢就冇呢重保障。",
        "I haven't turned anything yet. Why is that motor running?|我还没转钥匙。电机怎么已经转起来了？|我都未扭匙。點解個摩打自己郁？"
      ],
      [
        1,
        "My key's turned. The gate stays shut until Kit turns hers. Get back to the market.|我的钥匙转好了。等阿洁转动另一把才开闸。快回市场。|我扭咗條匙。阿潔扭埋佢嗰條先會開閘。快返街市。",
        "Low pass|低空飞越|低飛掠過",
        "Bypass survey|分洪道勘测|分洪道勘測",
        "You're ahead of the water. Stay there.|你比洪水快。保持住。|你快過啲水。唔好畀佢追到。",
        "The car park bypass could take half the flow. The judge knows.|停车场分洪道能分走半数水量。法官已知悉。|停車場條水道可以分走一半水。法官知喇。",
        "Too slow. Kit’s going to have less time than we promised.|太慢了。留给阿洁的时间比答应她的少了。|慢咗。阿潔剩返嘅時間少過我哋應承佢嘅。",
        "One green lamp. We need two, just like the lab.|亮了一盏绿灯。跟实验室一样，两盏都亮才行。|一盞綠燈。同實驗室一樣，要兩盞都着先得。"
      ]
    ]
  },
  {
    "place": "Geneva market · Day 33|日内瓦市场 · 第33天|日內瓦街市 · 第33日",
    "title": "Every last light|最后一盏灯|最後一盞燈",
    "intro": "Pilot, take us down to street level. Count every last light.|飞行员，降到街面。每一盏灯都要数清楚。|機師，飛低到街面。每一盞燈都要數清楚。",
    "speaker": 0,
    "beats": [
      [
        0,
        "Each lit stall means somebody still needs help. Three lights under the red awning.|亮着的摊灯表示还有人求救。红篷下有三盏。|檔口着燈就係仲有人要幫手。紅色帳篷下面有三盞。",
        "Three to safety|三人脱险|三人脫險",
        "Stall addresses|摊位地址|檔口地址",
        "Three lights go out. Three people on the steps.|三盏灯熄了。三个人上了台阶。|三盞燈熄咗，三個人上咗樓梯。",
        "Three addresses the official map doesn't even show.|三个地址连官方地图都没标。|三個地址，政府幅圖連畫都冇畫。",
        "One light’s out. Two families still calling.|一盏灯熄了。还有两家人在求救。|熄咗一盞燈。仲有兩家人嗌救命。"
      ],
      [
        3,
        "The judge is ready. She needs 32 pieces of evidence to order the bypass open.|法官在等。她需要三十二份证据才能批准开启私人分洪道。|法官等緊。要有三十二份證據先批得開分洪道。",
        "Ramps clear|坡道已清空|斜路清場",
        "Last statements|最后的证词|最後證供",
        "The guards are out. The judge can act without risking them.|保安已撤离。法官不必担心他们的安危。|保安走晒。法官唔使擔心佢哋。",
        "Two more witnesses sign on a taxi bonnet. Get the file to the judge.|又有两名证人在出租车头签了字。把卷宗送给法官。|多兩個證人喺的士車頭冚簽咗名。交份檔畀法官。",
        "The clerk lost us. She’s holding the line.|书记员听不见我们了。她还没挂断。|書記聽唔到我哋。佢仲未收線。",
        "I can hear the judge asking for our file. This is our last chance.|法官正在索取我们的证词。只剩这次机会。|我聽到法官問攞份證供。最後機會喇。"
      ],
      [
        2,
        "One light in a cellar. The owner went back for the account books.|地窖里还有一盏灯。店主回去拿账本了。|地庫仲有盞燈。老闆返咗去攞數簿。",
        "Cellar rescue|地窖救援|地庫救人",
        "Rent receipts|租金收据|租單",
        "He hands up the books. Then, finally, a hand.|他先递出账本。然后，终于，伸出了手。|佢遞咗本簿出嚟。等咗陣，終於伸埋隻手。",
        "He has every rent receipt. Without those, the board says he was never here.|租金收据全在。没收据，理事会就说他从没在这里摆过摊。|租單齊晒。冇租單，理事會就話佢從來冇喺度擺過檔。",
        "His light’s moving. I can’t see the stairs through the smoke.|灯在动。烟太浓，我看不见楼梯。|盞燈郁緊。煙太大，我睇唔到樓梯。",
        "I see someone behind the shutters. Low down, by the pavement.|我看到卷帘门后有人。很低，就在人行道旁。|拉閘後面有人。好低，貼住行人路。"
      ],
      [
        0,
        "Under a minute before I turn my key. Find me a way out.|不到一分钟我就要转钥匙。帮我找条退路。|唔夠一分鐘我就要扭匙。幫我搵條路走。",
        "Stairwell lit|楼梯照明|樓梯照明",
        "Human count|人工点名|人手點名",
        "I see the stairs. Ming would kill me if I missed them.|我看见楼梯了。要是错过，阿明肯定会骂死我。|見到條梯喇。上唔到去，阿明實鬧死我。",
        "For the first time, the screen shows a human count.|屏幕第一次显示了人工清点的人数。|個螢幕第一次用人手點出嚟嘅數。",
        "I’ll have to turn the key from here. Tell Ming I’m sorry.|我得在这里转钥匙。替我跟阿明说声抱歉。|我要喺呢度扭匙。幫我同阿明講聲對唔住。",
        "Ming's on the line from Hong Kong. He says I owe him a dinner.|阿明从香港打来电话。他说我还欠他一顿饭。|阿明喺香港打嚟。佢話我仲爭佢餐飯。"
      ],
      [
        3,
        "Seal our testimony to seek a second outlet, or put the whole case on air? Choose now.|封存证词争取第二条水道，还是立刻公开全部案情？|封存證供爭取開多條水道，定即刻公開成件事？",
        "Petition · ◇32|请法官分洪 · ◇32|請法官分洪 · ◇32",
        "Broadcast the case|公开案情|公開案情",
        "Petition sent. Kit turns her key. The market gate lifts.|请愿书已送达。阿洁转动钥匙，市场闸门升起。|申請交咗。阿潔扭匙，街市道閘升起。",
        "We're live. Kit turns her key as I read the seven names.|直播开始。我念出七名死者的名字，阿洁转动钥匙。|直播開始。我讀出七個死者嘅名，阿潔就扭匙。",
        "The line dies. I put Dad’s tape away. Kit turns her key.|线路断了。我收起爸爸的磁带。阿洁转动了钥匙。|斷咗線。我收好爸爸盒帶。阿潔扭咗條匙。",
        "The judge and my editor are both on the line. I can give the file to one.|法官和编辑都在等。证词只能交给一方。|法官同我編輯都等緊。份證供只可以畀一邊。"
      ]
    ]
  }
];

const endings = [
  {
    "title": "Roll call|全员到齐|齊人",
    "lines": [
      "The river surges through the market. Kit calls every name. Every voice answers.|洪水冲进市场。阿洁逐个点名，每个人都回应了。|啲水沖入街市。阿潔逐個叫名，個個都有應。",
      "Your records force a public inquiry. Ruth testifies against the chair and resigns.|你留下的记录促成公开调查。露丝出庭指证理事长，随后辞职。|你留低嘅紀錄促成公開研訊。露絲作供指證理事長，跟住辭職。",
      "All twelve cities fit Amal's two keys. Local people choose who keeps the second key.|十二座城市都装上了阿玛尔的双钥匙，其中一把交给街坊推选的观察员。|十二個城市都用阿瑪爾嗰對匙。其中一條畀街坊揀出嚟嘅睇水員。",
      "In Recife, Bia counts in her father's band. A little too fast.|累西腓，比娅为父亲的乐队起拍。快了一点点。|喺累西腓，比婭幫爸爸隊樂隊起拍。快咗少少。"
    ]
  },
  {
    "title": "The long watch|漫长的值守|長夜更",
    "lines": [
      "The market floods roof to roof. Your crews get the last family up the steps.|洪水淹到市场屋顶。你的队员把最后一家人送上了楼梯。|街市浸到上屋頂。你隊人帶埋最後一家上樓梯。",
      "The board calls the rescue proof its system works. The inquiry runs out of witnesses.|理事会拿救援成功证明系统可靠。调查因证人不足告终。|理事會話救到人就證明套系統得。研訊唔夠證人，冇咗下文。",
      "Ruth leaves her post. Amal installs bells at every market exit with her own money.|露丝离职了。阿玛尔自费在市场每个出口装上警钟。|露絲辭咗職。阿瑪爾自己出錢喺街市每個出口裝個鐘。",
      "At midnight your radio stirs. Kit's on the next watch. So are you.|午夜，电台响了。下一班是阿洁。还有你。|半夜，部船台響。下一更係阿潔，仲有你。"
    ]
  },
  {
    "title": "Seven names and three|七个名字，又加三个|七個名，再加三個",
    "lines": [
      "The dam holds. Three market porters are missing when the water drains away.|大坝保住了。洪水退去时，三名市场搬运工下落不明。|水壩保得住。退水之後，三個街市搬運工人仲未搵到。",
      "Your flight record and Nadir's page bring the chair to trial. Ruth pleads guilty.|你的飞行记录和纳迪尔的原页让理事长受审。露丝认罪。|你嘅飛行紀錄加埋納迪爾嗰頁紙，理事長要受審。露絲認罪。",
      "Bia reads the seven names from Recife, then the three from the market.|比娅读出累西腓的七个名字，又念出市场的三个。|比婭讀出累西腓七個名，再讀街市嗰三個。",
      "Kit keeps their channel open. Every night, you fly the river again.|阿洁一直守着他们的频道。每一夜，你都再次沿河搜索。|阿潔一路聽住佢哋條頻道。晚晚你都沿河再搵一次。"
    ]
  },
  {
    "title": "Half a bridge|半座桥|半條橋",
    "lines": [
      "The market bridge splits. Your crews pull survivors onto the half still standing.|市场的桥断了。你的队员把幸存者拉上剩下的半座桥。|街市條橋斷咗。你隊人拉啲生還者上剩低嗰半條橋。",
      "Six weeks later, families are still in the school gym. Kit knows every child by name.|六周过去了，居民仍借住学校体育馆。阿洁记得每个孩子的名字。|過咗六個星期，街坊仲瞓緊學校禮堂。啲細路個個名阿潔都識。",
      "The city pays damages. The other eleven cities decline Amal's new gates.|市政府支付赔偿。另外十一座城市拒绝了阿玛尔的新闸。|市政府肯賠。其餘十一個城市都唔肯用阿瑪爾啲新閘。",
      "Bia sends a photo of the first new bridge pier. On it someone has painted a bell.|比娅寄来新桥第一座桥墩的照片。有人在上面画了一口钟。|比婭寄嚟新橋第一個橋墩嘅相。有人喺上面畫咗個鐘。"
    ]
  },
  {
    "title": "Zero again|又是零|又係零",
    "lines": [
      "Kit turns the key. The valley survives. At dawn the market square is a lake.|阿洁转动钥匙。山谷保住了。天亮时，市场广场已成了湖。|阿潔一扭匙，保住咗山谷。天光嗰陣，街市個廣場變咗個湖。",
      "The board reports no one was there. Your log has too little to challenge them.|理事会称现场无人。你的记录无法推翻这个结论。|理事會話現場冇人。你本紀錄簿唔夠料推翻佢哋。",
      "Ruth takes the blame alone. The chair signs another six months for Tideglass.|露丝独自担责。理事长给潮镜又续了半年。|露絲一個人孭晒。理事長幫潮鏡續多半年。",
      "On the radio, a man reads out his daughter's address. Kit reaches for a pencil.|电台里，一个男人报出女儿的住址。阿洁伸手去拿铅笔。|船台傳嚟一個男人把聲，讀緊個女嘅地址。阿潔伸手攞支鉛筆。"
    ]
  },
  {
    "title": "Under seal|封存|封存",
    "lines": [
      "The judge accepts your file. Water splits in two and tears through an empty car park.|法官采纳了你的证词。洪水一分为二，冲过空荡的停车场。|法官接納你份證供。啲水分開兩路，沖入空車場。",
      "In the market it only reaches Kit's knees. She carries a sleeping boy across.|市场水深只到阿洁膝盖。她抱着一个熟睡的男孩涉水而过。|街市啲水淨係浸到阿潔膝頭。佢抱住個瞓着咗嘅男仔行過去。",
      "The names stay sealed. The chair walks free. Nadir quietly helps eleven cities change their gates.|证人名单封存。理事长脱身。纳迪尔悄悄帮另外十一座城市改装闸门。|證人名單封存。理事長甩身。納迪爾靜靜雞幫其餘十一個城市改閘。",
      "Bia sends you the tape of her father playing. This time she lets the whole song run.|比娅把父亲演奏的录音带寄给你。这一次，她让整首曲子放完了。|比婭寄咗爸爸吹小號盒帶畀你。今次佢由頭播到尾。"
    ]
  }
];
