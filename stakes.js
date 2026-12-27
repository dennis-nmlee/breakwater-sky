/* The mission cards state the immediate job. Radio callbacks depend on a
   specific earlier dispatch, so replaying the same route carries its history. */
const stakes={
 objectives:[
 "Cover the ambulance to the pier|掩护救护车抵达码头|掩護救護車去碼頭",
 "Protect the tug towing Ferry 26|保护拖救26号渡轮的拖船|保護拖緊26號渡輪嘅拖船",
 "Stop the drones wiping the ferry log|拦住清除航行记录的无人机|截住洗走航行紀錄嘅無人機",
 "Escort the van onto the cargo plane|护送货车登上货机|護送客貨車上貨機",
 "Defend the boats trapped at the lock|保护困在船闸的船只|保護困喺船閘嘅船",
 "Save the midnight orders|保住午夜指令记录|保住半夜落嘅指令紀錄",
 "Cover the village bell keeper|掩护村里的敲钟人|掩護村入面敲鐘嘅人",
 "Shield the lookout during the trial|掩护试验中的观察员|試閘嗰陣保護睇水員",
 "Keep Bia’s recording safe|保住比娅的录音|保住比婭段錄音",
 "Cover the handover at the docks|掩护码头上的证据交接|掩護碼頭交收證物",
 "Keep the patrol drones off the ferry|拦截追击渡轮的巡逻无人机|截住追緊渡輪嘅巡邏機",
 "Open a route to the hearing|打通通往听证会的路线|打通去聽證會條路",
 "Defend the live feed until the vote|保护直播信号直到表决|保住直播訊號直到投票",
 "Get the survey team off the ice|掩护勘测队撤离冰面|掩護勘測隊撤離冰面",
 "Cover Amal at the spillway|掩护泄洪闸旁的阿玛尔|掩護排洪閘邊嘅阿瑪爾",
 "Hold the exits for the last families|守住出口，等最后几家人撤离|守住出口等埋最後幾家人"
 ],
 briefs:[
 "Rescue Seven, a zero count arms the gate drones. They’re targeting our medics. Fire on machines only.|救援七号，人数归零就会启动闸区武装无人机。它们盯上医护了。只打机器。|救援七號，人數一歸零，守閘嘅無人機就會開火。佢哋瞄住醫護喇。淨係打機器。",
 "The drones have orders to seal the harbour. One towline stands between 43 people and the open sea.|无人机奉命封港。四十三个人能否避开外海风暴，全靠一根拖缆。|無人機奉命封港。成船四十三個人避唔避到風，就靠一條拖纜。",
 "The counter sent a distress call. Eraser drones followed it here. Use the lens pulse while Amal copies the log.|计数器发出求救信号，引来了清除无人机。用镜头脉冲掩护阿玛尔备份记录。|計數器發求救訊號，惹嚟一班洗檔機。用鏡頭脈衝掩護阿瑪爾抄低紀錄。",
 "Twelve ports share one recall team. You’re its air cover. Someone sent patrol drones after the driver.|十二个港口共用一支召回队，你负责空中掩护。有人派巡逻无人机追捕司机。|十二個港口共用一隊回收人員，你做空中掩護。有人派巡邏機追個司機。",
 "Power’s back at the factory. The canal gate and its drone battery just woke up together. No keeper on duty.|工厂恢复供电，运河闸门和防卫无人机同时启动。守闸员还没上班。|工廠一供返電，運河道閘同守閘嘅無人機就一齊開動。仲未有人返工。",
 "Ruth brought the waiver. Erasers are stripping the switches of their history. Our lens can stop them.|露丝带来了豁免书。清除机正在抹掉开关里的记录，镜头脉冲能阻止它们。|露絲帶咗豁免書嚟。洗檔機洗緊啲掣嘅紀錄，用鏡頭脈衝截住佢哋。",
 "The drill map shows an empty valley. Patrols are closing the only way out. Someone’s ringing a bell.|演习地图显示山谷无人。巡逻机正在封锁唯一的出口。有人在敲钟。|演習幅圖話山谷冇人。巡邏機封緊唯一嘅出口。有人敲緊鐘。",
 "Six days later. Amal has ninety seconds to prove her design works. The old range still has live defences.|六天后。阿玛尔有九十秒证明方案可行。旧试验场的防卫武器仍有实弹。|六日之後。阿瑪爾得九十秒證明佢套設計得。舊試驗場仲有實彈防衞。",
 "The chair ordered a purge. Bia’s digitising the tapes before the erasers get to them. One has her dad’s name.|理事长下令销毁档案。比娅抢在清除机前面转录磁带。有一盒写着她父亲的名字。|理事長落令銷毀檔案。比婭趕住喺洗檔機嚟之前轉錄啲帶。有盒寫住佢爸爸個名。",
 "Inspector Nadir has the only uncut report. His ferry was ordered out early. The drones are already overhead.|只有纳迪尔督察留着完整报告。渡轮被迫提前离港，无人机已经飞到头顶。|得納迪爾督察留住完整報告。隻船被迫提早開，無人機已經飛到頭頂。",
 "Two patrol boats are launching drones to seize the page. Leave the crews to the coastguard.|两艘巡逻艇放出无人机，想抢走报告原页。艇上的人交给海岸警卫队。|兩架巡邏艇放無人機嚟搶嗰頁紙。船上面啲人交畀海岸警衞隊。",
 "Three weeks later. The market loses signal. Just like Ferry 26, it vanishes from the map. The drones launch.|三周后。市场失去信号，和26号渡轮一样从地图消失了。无人机升空。|三個禮拜之後。街市斷咗訊號，好似26號渡輪咁喺地圖消失。無人機起飛喇。",
 "Ruth froze the gates for ten minutes. The erasers are on a separate circuit. Keep the hearing on air.|露丝暂停闸门运行十分钟。清除机有独立电路。守住听证会的直播。|露絲叫停啲閘十分鐘。洗檔機有自己條電路。保住聽證會直播。",
 "The vote freed one gate. The mountain patrols still answer to the chair. Amal needs a look at that ice.|表决只移交了一道闸。山区巡逻机还听命于理事长。阿玛尔要看一眼冰层。|投票淨係交出咗一道閘。山上嘅巡邏機仲聽理事長話。阿瑪爾要睇吓啲冰。",
 "Twelve minutes to impact. A missile strike on the gatehouse could take out both circuits. Kit has the other key.|洪峰十二分钟后撞坝。一枚导弹就能炸断闸房的两条电路。另一把钥匙在阿洁手里。|仲有十二分鐘洪水就到大壩。一枚導彈就可以炸斷閘房兩條電路。阿潔攞住另一條匙。",
 "Kit has to turn her key. She won’t leave a light unanswered. Every second you buy her puts another family on the steps.|阿洁必须转动钥匙，但她不肯放弃任何一盏求救灯。多争取一秒，就多一家人走上台阶。|阿潔一定要扭匙，但佢唔肯漏咗任何一盞求救燈。爭取多一秒，就多一家人上到樓梯。"
 ],
 codas:[
 "One year on, a new keeper asks for a count. Forty-three voices interrupt her. It's Ferry 26 on its first run back.|一年后，新值班员要求点名。四十三个人抢着回应。26号渡轮复航了。|一年之後，新更要點名。四十三個人爭住答。26號渡輪復航喇。",
 "Ming takes the first night shift. Kit has dinner with him on the gatehouse steps, a radio between them.|阿明值第一个夜班。阿洁和他坐在闸房台阶上吃晚饭，中间放着一台对讲机。|阿明頂頭一晚夜更。阿潔陪佢坐喺閘房梯級食飯，中間擺住部對講機。",
 "The court calls the case closed. Your crew leaves three lamps burning on the landing stage.|法院宣布结案。你的队员在码头留了三盏长明灯。|法庭話結咗案。你隊人喺碼頭留低三盞燈，晚晚都開住。",
 "The children in the gym give the new bridge its name. On the plans it now says School Road.|住在体育馆的孩子给新桥起了名字。图纸上写着“上学路”。|瞓禮堂嗰班細路幫新橋改名。張圖則寫住「返學路」。",
 "Kit pins her handwritten list over the official zero. By sunrise the names cover the whole screen.|阿洁把手写名单贴在官方那个零上。天亮时，名字贴满了整块屏幕。|阿潔用手寫名單遮住官方嗰個零。天光嗰陣，成個畫面都貼滿名。",
 "The market reopens. On the first morning the boy asks Kit why the car park has a tide mark halfway up the wall.|市场重开那天早上，男孩问阿洁，停车场的墙上怎么会有一道齐腰高的水痕。|街市重開嗰朝，細路問阿潔，點解停車場幅牆有條水痕咁高。"
 ],
 callbacks:{
  1:[0,
   "The ambulance is clear. Why is a gate drone calling our driver?|救护车脱险了。守闸无人机怎么在呼叫司机？|救護車冇事喇。守閘嘅無人機點解搵個司機？",
   "That closure slip calls us intruders. We’re the rescue team.|封路通知把我们列为入侵者。我们可是救援队。|張封路令話我哋入侵。我哋係救援隊嚟㗎。",
   "Another drone’s picked up the ambulance. Who’s on their radio?|另一架无人机又盯上救护车了。电台里是谁？|又有架無人機追住救護車。邊個喺電台講嘢？"
  ],
  2:[1,
   "You kept a medic on the line. She needs someone on deck who can hear us.|医护还在线上。得找个甲板上能听见我们的人。|醫護仲喺度。要搵個喺甲板聽到我哋嘅人。",
   "I heard a man under that recorded order. I know that voice.|撤车录音里还夹着一个男人的声音。我认得。|撤車錄音下面有把男人聲。我認得。",
   "We lost the medics. I'm trying the ferry myself.|医护断线了。我直接呼叫渡轮。|搵唔到醫護。我自己叫隻渡輪。"
  ],
  3:[2,
   "Ming says the bleeding's stopped. He wants me to tell Mum.|阿明说血止住了，叫我告诉妈。|阿明話止到血，叫我同阿媽講。",
   "Your fix puts him outside the barrier. Mum can see that far from home.|你定位在闸外。妈从家里能看那么远。|你定位喺閘出面。阿媽喺屋企望到咁遠。",
   "That was Ming breathing. Mum’s still trying to get through.|刚才是阿明的呼吸声。妈还在打他的电话。|頭先係阿明抖氣把聲。阿媽仲打緊畀佢。"
  ],
  4:[3,
   "Mum’s downstairs. She made me promise we’d bring him home.|妈下楼了。她要我保证带阿明回家。|阿媽落咗樓。佢要我應承接阿明返屋企。",
   "Twenty-six. I told Mum we saw her. Why can’t I see the ferry?|二十六。我告诉妈看见她了。怎么看不见渡轮？|二十六。我話畀阿媽知見到佢。點解搵唔到隻船？",
   "I lost the torchlight. You're my eyes now.|我看不见手电了。只能靠你。|我見唔到電筒喇。靠你睇住。"
  ],
  6:[4,
   "The tug picked up your beacon. They still can't see the towline.|拖船看见你的信标了，可还是看不清拖缆。|拖船見到你個信標，條纜仲係睇唔到。",
   "The gate ignored your radar return. The tug’s going by searchlight.|闸门忽略了雷达回波。拖船得靠探照灯。|道閘冇理雷達個訊號。拖船要靠射燈。",
   "The tug has no beacon to follow. They're asking for light.|拖船没信标可跟，正要求照明。|拖船冇信標跟，叫我哋畀啲光。"
  ],
  7:[5,
   "The brake bought us a little room. The gate is moving again.|刹车争取了一点时间。闸门又动了。|拉掣爭取到少少時間。道閘又郁喇。",
   "The timer you read is running on a false count. The keeper sees it now.|你读的倒计时依据的是错数。值班员也看出来了。|你睇到個倒數係跟錯數行。閘房都睇到。",
   "The tug took the narrow gap. A wave came through with it.|拖船挤过闸口，跟进来一个大浪。|拖船攝過道閘，個浪都跟住入嚟。"
  ],
  8:[6,
   "One throw. That flare saved them a second run through the rocks.|信号弹一亮，一次就接到缆。省得再闯一次礁区。|信號彈一着，一嘢就接到纜。唔使再過多次石灘。",
   "A metre over forecast, like your gauge showed. They're taking the long way.|和你读的水尺一样，高了一米。他们得绕远路。|同你睇水尺一樣，高咗一米。要兜遠路。",
   "Second throw caught. They've only got one turn left.|第二次接住了。只够转一次弯。|第二嘢接到。淨係夠轉一次彎。"
  ],
  9:[7,
   "Both kids in your yellow jackets made it. One won't let go of Ming.|穿黄背心的两个孩子都安全了。一个还抱着阿明不放。|兩個着黃背心嘅細路都冇事。一個仲攬實阿明。",
   "The tug counted 43, same as your heat scan. Ming wants to talk.|拖船数到43人，和热成像一致。阿明有话说。|拖船數到43個，同你熱能圖一樣。阿明有嘢講。",
   "Ming gave his jacket away. He’s asking if Mum saw him do it.|阿明把救生衣给了别人。他问妈看见没有。|阿明畀咗件救生衣人哋。佢問阿媽見唔見到。"
  ],
  11:[9,
   "The man you lifted out is awake. First thing he asked for was a name.|你救起的人醒了。开口就问一个人的名字。|你救起嗰個醒咗。一開口就問人個名。",
   "Your seal held. Ming's still worried about something else he found.|封条没破。阿明还惦记着另一件捡到的东西。|封條冇事。阿明仲掛住佢執到嘅另一樣嘢。",
   "Ming’s still carrying that cracked box. He brought something else too.|阿明还抱着那个裂开的盒子。他还带了别的东西。|阿明仲攬住個裂咗嘅盒。佢仲帶咗第二樣嘢。"
  ],
  13:[10,
   "The crews you warned just called in. A second ferry is showing zero.|接到警告的船员刚回话。第二艘渡轮也显示零。|你提過嗰班船員覆咗。第二隻渡輪都係零。",
   "Your video caught the exact frame where an unknown count turned into zero.|你拍下了未知人数变成零的那一帧。|你影到由「未知」變「零」嗰一格。",
   "The phone’s back online. The zero stayed. So did the attack order.|手机重新上线了。零没变，攻击指令也没撤。|手機上返線。個零冇變，攻擊令都冇撤。"
  ],
  14:[13,
   "The keeper you helped rang my newsroom. He knows who sells these.|你帮过的值班员给报社打了电话。他知道谁卖这种开关。|你幫過嗰個更打嚟報館。佢知邊個賣呢隻掣。",
   "That serial number you copied turns up in my father's case file.|你抄的序号也在我父亲的案卷里。|你抄嗰個編號喺我爸爸份檔案都搵到。",
   "I followed the depot address on the label. You should hear this.|我查了标签上的仓库地址。你听听。|我查過張貼紙上面間貨倉。你聽吓。"
  ],
  16:[14,
   "Your port crew spotted the van. They say one door's held on with wire.|你通知的码头工人认出了货车。车门靠铁丝绑着。|你通知嗰班碼頭工人見到架車。道門用鐵線綁住。",
   "That's the cracked lamp on your photo. Look at the door above it.|就是照片上那盏破尾灯。看上面的门。|係你張相嗰盞爛尾燈。望吓上面道門。",
   "A white van. The doors aren't quite shut.|白货车。车门没关好。|白色客貨車。道門閂唔實。"
  ],
  17:[16,
   "The rider you warned just sent a photo. I know that return label.|你提醒的骑手发来了照片。我认得那张退货标签。|你提過嗰個電單車手影咗相畀我。我認得張退貨貼紙。",
   "Your cargo tag gives us a departure code. That's the airport road.|货签上有出发地代码。那条路通机场。|張貨牌有出發地編號。嗰條係機場路。",
   "The rider’s on his feet. He saw a plane stamped on the crate.|骑手站起来了。他说箱子上印着飞机。|個騎士企得返起身。佢話個箱印住架飛機。"
  ],
  18:[15,
   "We kept the road clear. The driver thinks we're his escort.|我们让出了车道。司机当我们是护送他的。|我哋開咗路。司機當我哋係嚟護送佢。",
   "I called the owner on your plate check. He hung up. Someone's calling back.|我按车牌查到车主。他挂了电话。有人回拨了。|我跟你個車牌搵到車主。佢收咗線。有人打返嚟。",
   "I left my number at the depot. Someone's seen it.|我在仓库留了号码。有人看到了。|我喺貨倉留咗電話。有人見到。"
  ],
  19:[18,
   "He'll get us aboard if I keep his name out. I gave him my word.|他愿意帮我们登机，条件是替他保密。我答应了。|我唔開名，佢就幫我哋上機。我應承咗。",
   "That invoice was our way in. We're now listed as recall inspectors.|发票帮我们找到了门路。我们现在以召回检查员身份登机。|張單幫到手。我哋用回收檢查員身份上機。",
   "He called back. He's arranged a ride.|他回电了，替我们安排了搭机。|佢覆咗，安排好畀我哋上機。"
  ],
  21:[17,
   "Your warning reached Osaka. There's a rescue launch at the lock.|你的警告传到了大阪。船闸旁有艘救援艇。|大阪收到你個警告。船閘邊有架救生艇。",
   "The manifest you found lists a dock here. There's a school next door.|你找到的货单列了这个码头。隔壁是学校。|你搵到張貨單寫住呢個碼頭。隔籬係學校。",
   "A teacher's come up on the harbour channel.|港口频道里传来老师的声音。|港口台聽到有個老師叫緊。"
  ],
  22:[20,
   "The barge is clear. Its wake just hit the second lock.|驳船脱险了。尾浪刚拍到第二道闸。|隻躉船走甩咗。個尾浪啱啱拍到第二道閘。",
   "Your time stamp says midnight. Someone sent that order to both locks.|你查到的时间是午夜。有人同时向两道闸发了指令。|你查到個時間係半夜。有人向兩道閘一齊落指令。",
   "The barge backed out. The next lock is moving too.|驳船退了出去。下一道闸也在动。|隻躉船退返出嚟。下一道閘又郁。"
  ],
  23:[22,
   "I can see your lamp on the ladder. The worker's reached the cut-off.|我看到了梯子上的灯。工人已经摸到断电开关。|我見到梯度盞燈。個工人摸到斷電掣喇。",
   "Eight seconds, you said. That's the factory's test pattern.|你数到八秒。那正是工厂的测试间隔。|你話隔八秒。係廠入面試機嘅時間。",
   "The ladder’s down. I’m at the test bench. I heard the supervisor call.|梯子断了。我在试验台，听见了主管的呼叫。|條梯斷咗。我喺試驗枱，聽到主管嗌我。"
  ],
  24:[23,
   "You found the welder. He's asking for the woman who stopped the test.|你找到的焊工要求见叫停测试的人。|你搵返個燒焊師傅想見叫停測試嗰個人。",
   "Your recording is the first time she's admitted she can stop a live gate.|你录下她头一次承认自己能叫停运行中的闸门。|你錄到佢第一次認可以叫停運作緊嘅閘。",
   "They fished the welder out. He's asking for his helmet.|焊工获救了。他正找头盔。|救咗個燒焊師傅上嚟。佢搵緊頂頭盔。"
  ],
  26:[24,
   "Your welder has a question for the safety office. Who was on nights?|你带来的焊工想问安全处，谁值夜班？|你帶嚟個燒焊師傅想問安全處，邊個返夜更？",
   "The press line’s still open. The foreman’s about to tell us who was on duty.|媒体连线还在。工头要说出值班人了。|傳媒仲連住線。管工就嚟講邊個當值。",
   "The supervisor says the night shift went months ago.|主管说夜班几个月前就取消了。|主管話幾個月前已經取消咗夜更。"
  ],
  27:[25,
   "Your spare board paused on a dead line. Watch what the new one does.|你换的旧板断线就暂停。看新板怎么做。|你換上去塊舊板斷線就停。睇吓新嗰塊點。",
   "Your photo shows a second clause. Overnight storage of live orders.|你拍到第二条条款，允许待执行指令隔夜保存。|你張相影到第二條，未執行嘅指令可以留過夜。",
   "The scan’s gone. The waiver let them arm a gate by phone count alone.|扫描件没了。豁免书允许单凭手机计数启动闸门武器。|掃描檔冇咗。份豁免書畀佢哋淨靠數手機就啟動守閘武器。"
  ],
  29:[27,
   "You cleared the queue here. There's a copy on every remote board.|你清空了这里的指令。每块远端板里还存着一份。|你清咗呢度啲指令。出面塊塊板都仲有一份。",
   "I found the mountain drill on your list. It's due today.|我在你的清单上找到了山地演习。就在今天。|你張表有個山上演習，今日就做。",
   "One order is still blinking. A mountain drill.|一条指令还在闪。山地演习。|有個指令仲閃緊。山上演習。"
  ],
  31:[29,
   "Your patrol's at the foot of the hill. They've opened their microphone.|你派的巡逻队到了山脚。他们打开了麦克风。|你派嗰隊人到咗山腳。佢哋開咗咪。",
   "Your test board reads zero. The village patrols just launched.|试验板读数为零，村里的巡逻机起飞了。|測試板讀數係零，村入面啲巡邏機起飛喇。",
   "The ranger's holding up his radio. Listen.|护林员举起了对讲机。听。|護林員舉高咗部對講機。聽吓。"
  ],
  32:[30,
   "The woman you warned is at the bell. She's seen two more people.|你提醒的妇人到了钟前。她又看到两个人。|你提過嗰位太太去到個鐘度。佢見到多兩個人。",
   "Eleven homes on your scan. Now check the water underneath them.|你扫到十一户人。再看看下面的水道。|你掃到十一戶。望吓下面條水道。",
   "That white shirt's caught under the bridge. Look closer.|白衬衫挂在桥下。仔细看。|件白恤衫勾住橋底。睇真啲。"
  ],
  33:[31,
   "Your answer reached the keeper. She's keeping that line open.|守钟人听到了你的回应。她会保持联络。|守鐘嗰位聽到你覆。佢會一路聽住。",
   "The keeper heard our recording. Two strokes can stop a whole river.|守闸员听过录音了。两声钟响就能拦住整条河。|守閘員聽過段錄音。兩吓鐘聲截得住成條河。",
   "Two more strokes. The keeper won't give up.|又响了两下。守钟人还在坚持。|又兩聲。守鐘嗰位仲未肯停。"
  ],
  34:[33,
   "Those rangers you recruited need a way to stop a gate themselves.|你招来的护林员需要能自行叫停闸门的办法。|你搵嚟嗰班護林員要有辦法自己叫停道閘。",
   "Eleven seconds on your film. The board allows ninety. That leaves room.|你拍到只用了十一秒。理事会给九十秒。有戏。|你拍到淨係用咗十一秒。理事會畀九十秒，夠做。",
   "A bell keeper and an operator. I've built that pair before.|守钟人配操作员。我以前也这样设计过。|一個守鐘，一個開閘。呢個做法我以前試過。"
  ],
  36:[35,
   "Everybody you sent to the bus has a seat. The driver can't see the road.|你疏散的人都上车了。司机看不清路。|你叫走嗰班人上晒車。司機睇唔到條路。",
   "Good fix on the test gates. Can we get sunlight to them?|你标出了试验闸。能把阳光引过去吗？|你搵到試驗閘喇。有冇辦法將啲光照過去？",
   "The last bus has to get through here. So do we.|末班车得从这儿过。我们也是。|尾班車要喺呢度過。我哋都係。"
  ],
  37:[34,
   "The village radios you sent are working. Let's see if my keys still do.|你送去的对讲机能用。再看看我的钥匙。|你送去條村啲對講機用得。睇吓我對匙得唔得。",
   "Mum left the keys where she promised. They smell of bread.|妈依约把钥匙放在面包店了。还带着面包香。|阿媽真係將鎖匙擺咗喺麵包舖。仲有麵包味。",
   "The lab's open. Same two keys on the wall.|实验室开门了。墙上还是那两把钥匙。|實驗室開咗門。牆上面仲係嗰兩條匙。"
  ],
  38:[37,
   "Your bus driver has a steady hand. I'll run the stopwatch.|你找的司机手很稳。我来计时。|你搵嗰個司機手好定。我幫手計時。",
   "One key failed, as it should. Let's see two together.|一把钥匙果然打不开。两把一起试。|一條匙果然開唔到。試吓兩條一齊。",
   "I’ve crossed over. I’ll take the lookout post. Amal has the other key.|我过来了。我当观察员。阿玛尔拿着另一把钥匙。|我過到嚟喇。我睇水。阿瑪爾攞住另一條匙。"
  ],
  39:[38,
   "Both lamps lit on your call. Dad used to describe this exact test.|你一开口，两盏灯都亮了。爸说过同样的测试。|你一出聲，兩盞燈都着。爸爸講過呢個測試。",
   "Thirty-four seconds. Dad could’ve played eight bars in that time.|三十四秒。够爸爸吹八小节了。|三十四秒。夠阿爸吹八個小節。",
   "I heard that squeak on Dad’s tape. I thought it was a bad chair.|我在爸爸的磁带上听过这声响。还以为是椅子坏了。|我喺阿爸盒帶聽過呢聲。一直以為張櫈壞咗。"
  ],
  41:[40,
   "The lookout you found saved every receipt. So did our secretary.|你找到的观察员保留了每张收据。秘书也一样。|你搵到嗰個睇水員收埋晒啲單。我哋秘書都係。",
   "The chair's firm on your refund slip also billed us for translation.|你追到的那家理事长名下的公司还收过翻译费。|你查到理事長嗰間公司，仲收過我哋翻譯費。",
   "The payroll’s gone. The secretary kept a second set of books.|工资记录没了。秘书还留着另一本账。|糧簿冇咗。秘書仲有另一本數簿。"
  ],
  42:[41,
   "Once we covered her address, the typist handed me a tape.|我们遮住地址后，打字员给了我一盒带子。|我哋遮咗個地址，打字嗰位就畀咗盒帶我。",
   "Your receipt lists a recording as translation material. That's Dad's label.|你复印的收据列着一份待译录音。标签是爸写的。|張單寫住有盒帶要翻譯。標籤係爸爸啲字。",
   "There's a tape in the secretary's drawer. I know that writing.|秘书抽屉里有盒磁带。我认得上面的字。|秘書個櫃桶入面有盒帶。我認得啲字。"
  ],
  43:[42,
   "Bia asked for a minute. I'll take the map.|比娅想静一静。地图给我吧。|比婭想靜一陣。畀張地圖我。",
   "I heard him read those names on your tape. I have to show you something.|我听见录音里有人念那些名字。我得给你看样东西。|我聽到盒帶有人讀嗰幾個名。有樣嘢要畀你睇。",
   "I’m sorry, Bia. I found his street on this map.|比娅，对不起。我在这张图上找到了他的街。|比婭，對唔住。我喺幅圖搵到佢條街。"
  ],
  44:[43,
   "The families you called want a witness in the room. I found one.|你通知的家属想见证人。我找到一个。|你通知嗰班家屬想見證人。我搵到一個。",
   "The same initials appear on both maps. They belong to the inspector.|两张地图上有相同的姓名缩写。是督察的。|兩幅圖都有同一個英文名縮寫。係督察嘅。",
   "The report still has an inspector's stamp. Let me check it.|报告还有督察的印章。让我查一下。|份報告仲有督察個印。等我查吓。"
  ],
  46:[45,
   "Your steward says Nadir's on the bridge. We're going round the cranes.|你叫的乘务员说纳迪尔到了驾驶台。我们得绕过吊机。|你搵嗰個船員話納迪爾上咗駕駛台。要兜過啲吊機。",
   "Your ghost ship has a booking at this very crane. Keep your eyes up.|你查到的幽灵船正好预订了这台吊机。看上面。|你查嗰隻幽靈船就係訂咗呢部吊機。望上面。",
   "The ferry's clearing the pier. We have to pass under the booms.|渡轮正在离岸。我们得从吊臂下穿过去。|隻渡輪開緊。要喺吊臂下面穿過去。"
  ],
  47:[46,
   "From this side of the water I can see into the crates. I know those boards.|从你绕来的水面能看清箱内。我认得那些电路板。|你兜嚟呢邊睇到箱入面。我認得嗰啲板。",
   "I ran the seal you read. That crate was supposed to be scrap.|我查了你读出的封条号。那箱东西本该报废。|我查咗你讀嗰個封條號碼。嗰箱嘢應該報廢咗。",
   "They've set the load down. Is that an Osaka label?|货物落地了。那是大阪的标签吗？|啲貨落咗地。嗰張係咪大阪貼紙？"
  ],
  48:[44,
   "His sister called to thank you. Now he's asking what happens to her name.|他姐姐打来致谢。现在他想知道她的名字会不会见报。|佢家姐打嚟多謝你。佢想知家姐個名會唔會見報。",
   "Your stamp check put him at the trial. His family could be identified too.|你查的印章证明他在场。家人的身份也可能曝光。|你查個印證明佢喺現場。佢屋企人都可能畀人認到。",
   "He's waving a sheet of paper. He hasn't let go of it yet.|他在挥一张纸。还攥得紧紧的。|佢揮緊張紙。隻手仲捉到實。"
  ],
  49:[48,
   "Use your call sign. You promised him we'd keep his name off the air.|用呼号。你答应过不公开他的名字。|用呼號。你應承過唔會開佢名。",
   "His signature's in wet ink. Keep that paper dry.|他签名的墨水还没干。别让纸沾水。|佢啱啱簽名，啲墨未乾。唔好整濕張紙。",
   "He's not ready to sign. He's ready to let go.|他还不肯签字。但愿意松手了。|佢仲未肯簽名。不過肯放手喇。"
  ],
  51:[50,
   "That crew you called still remembers my deadline. So does Nadir.|你联系的班组还记得我的签字期限。纳迪尔也记得。|你搵嗰班人仲記得我幾時要簽名。納迪爾都記得。",
   "Your payroll sheet shows when I signed. My inbox shows what I knew.|工资表记录我几点签字。收件箱记录我知道什么。|張糧單寫住我幾點簽名。睇埋啲電郵就知我知啲乜。",
   "I had an hour to spare. Enough time to read my mail.|我还有一小时。足够读完邮件。|我仲有一粒鐘。夠時間睇晒啲電郵。"
  ],
  52:[49,
   "You stayed with the ferry. Good thing, too. Look to port.|幸好你留在渡轮旁边。看左舷。|好彩你跟住隻船。望左舷。",
   "Keep that carbon copy separate. Something's closing on the ferry.|复写件单独放好。有东西在逼近渡轮。|底紙分開收好。有嘢追緊隻渡輪。",
   "We have the pouch. Someone else wants it.|袋子到手了。还有人想要。|個袋到手。仲有人想要。"
  ],
  53:[52,
   "You've drawn them off. We have a few seconds to send a copy.|你引开了他们。我们有几秒钟可以发副本。|你引開咗佢哋。我哋有幾秒可以傳份副本。",
   "I gave your hull numbers to the coastguard. They're asking for proof.|我把你拍到的船号交给海警了。他们要求出示证据。|你影到啲船號我報咗畀海警。佢哋想睇證據。",
   "Nadir's out of sight. His papers are still here.|纳迪尔躲起来了。文件还在这里。|納迪爾匿埋咗。啲文件仲喺度。"
  ],
  54:[51,
   "I told Nadir I'd say it in Geneva. You're my witness.|我答应纳迪尔去日内瓦说清楚。你作证。|我應承納迪爾去日內瓦講清楚。你作證。",
   "Put your time stamp beside my signature. Take both to Geneva.|把你存下的时间戳和签名放一起。带去日内瓦。|將你儲低個時間同我個簽名擺埋一齊，帶去日內瓦。",
   "I can still sign a statement. I'll do it in Geneva.|我还可以签署证词。到日内瓦就签。|我仲可以簽份證供。去到日內瓦就簽。"
  ],
  56:[54,
   "The wardens you trained just called from the market. They're using handsets.|你培训的巡视员从市场打来了，靠的是对讲机。|你教過嗰班巡查員喺街市用對講機搵我。",
   "Your exhibits are on the council desk. Hong Kong’s happening again.|你的证物摆上了理事会的桌子。香港那一幕又来了。|啲證物擺咗上理事會張枱。香港嗰幕又嚟喇。",
   "The drill was yesterday. Today's emergency is real.|昨天才演习。今天就出事了。|噚日先演習。今日就出事。"
  ],
  57:[55,
   "The café staff you warned are sending people uphill through Market Street.|你提醒的咖啡店员正带着人沿市场街往高处走。|你提過嗰啲咖啡店員帶緊人沿街市條街上斜。",
   "Follow the line on your surge map. I used to walk to school along it.|顺着你的洪水路线看。我小时候天天沿那条路上学。|跟住你張水浸圖條線睇。我細個日日行嗰度返學。",
   "I grew up here. I know where the overflow goes.|我在这里长大。我知道溢流会往哪里走。|我喺度大，知道啲水滿咗會流去邊。"
  ],
  58:[53,
   "Your promise held. My editor still doesn't know Nadir's name.|你守住了承诺。主编到现在还不知道纳迪尔的名字。|你守信用。到依家我個總編都唔知納迪爾個名。",
   "My editor ran your findings this morning. The gallery is packed.|主编今早刊登了你的发现。旁听席坐满了。|今朝報紙出咗你查到啲嘢。旁聽席坐滿晒。",
   "The page stayed with me for three weeks. Time to hand it over.|原页在我这里放了三周。该交出去了。|張紙我收咗三個禮拜。係時候交出去。"
  ],
  59:[56,
   "Your wardens report a crowd. The chair still trusts his empty screen.|你联络的巡视员说人很多。理事长还信那张空白图。|你搵嗰班巡查員話好多人。理事長仲信幅空白圖。",
   "You logged a tower failure before the zero. That's grounds for a hold.|你记录的基站故障早于人数归零。我有理由叫停。|你記低斷訊嗰刻早過個數變零。我有理由叫停。",
   "The market's gone quiet on the radio. I'm using my emergency powers.|市场的无线电静了。我得动用紧急权限。|街市邊部機冇聲。我而家用緊急權力。"
  ],
  61:[58,
   "The warden you brought drew a line across the chair's parking permit.|你带来的巡视员在理事长的停车许可证上划了一道线。|你帶嚟嗰個巡查員喺理事長張泊車證度畫咗條線。",
   "Nadir's page is in. The clerk pulled the matching engineering plans.|纳迪尔的原页交上去了。书记员调出了对应的工程图。|納迪爾嗰頁交咗。書記搵返當年嗰份工程圖。",
   "I asked for the original plans. One line runs under private land.|我要了原图。有条线经过私人土地。|我攞咗原圖。有條線喺私人土地下面。"
  ],
  62:[60,
   "The delegate who backed Ruth wants a live picture. My camera’s running.|支持露丝的代表要看直播。我的摄像头开着。|撐露絲嗰位代表想睇直播。我個鏡頭開咗。",
   "You recorded Ruth saying seven. Now watch another count go missing.|你录下露丝说的七个人了。再看一次人数是怎么消失的。|你錄到露絲講嗰七個人喇。睇吓今次啲人點樣消失。",
   "Eleven voters left. They need to see my street camera.|还剩十一人能投票。得让他们看看街上的画面。|仲有十一個人投得票。要畀佢哋睇吓條街。"
  ],
  63:[61,
   "The guards you sent are clearing the ramps. They need a court order next.|你派的保安在清空车道。下一步得有法庭命令。|你派嗰班保安清緊車路。跟住要有法庭令。",
   "The deed you found puts the chair in a bind. Who signed the closure?|你找到的地契让理事长难堪了。是谁签字封的？|你搵到張地契令理事長好難落台。當年邊個簽名封㗎？",
   "The duty judge is on the phone. She wants sworn statements.|值班法官在线上。她要宣誓证词。|當值法官等緊我哋。佢要宣誓證供。"
  ],
  64:[62,
   "Your fishmonger just changed a delegate's vote. He's put his hand up.|你接进来的鱼贩说动了一名代表。他举手了。|你駁入嚟個魚檔老闆講到有個代表轉軚。佢舉手喇。",
   "Your two pictures are side by side. One delegate wants to change his vote.|你那两幅画面并排一放，有个代表要求改票。|你嗰兩幅畫面一擺埋，有個代表話要改票。",
   "The public gallery's gone quiet. They're counting hands.|旁听席静了下来。大家都在数举起的手。|旁聽席靜晒。個個都數緊有幾多人舉手。"
  ],
  66:[57,
   "My last team’s on a cable car. Your two exits will have to do.|我最后一队人还困在缆车上。只能靠那两个出口了。|我最後一隊人仲困喺纜車。要靠嗰兩個出口喇。",
   "The permit you found requires a sweep. The last team is in the gorge.|你找到的许可证要求清场。最后一队还在峡谷。|你搵到張許可證寫明要清場。最後一隊仲喺峽谷。",
   "The mountain station is calling. One cabin's missing.|山站来电。有一节车厢没到。|山頂站搵我。有一卡車未到。"
  ],
  67:[65,
   "Your crew reached the ridge. They can see the water from there.|你引导的队员到了山脊。他们看得见水。|你帶嗰班人上到山脊。佢哋見到啲水。",
   "That crack you measured is leaking. Look at the base.|你量的裂缝开始漏水了。看底下。|你度嗰條罅滲緊水。望吓下面。",
   "The surveyors can hear water under their boots.|测量员听到脚下有水声。|測量隊聽到腳底有水聲。"
  ],
  68:[67,
   "Your warning got the station out. Their instruments never sounded.|你发出警告后，站里的人撤出来了。仪器一直没响。|你一通知，車站啲人就走晒。啲儀器由頭到尾冇響。",
   "Your photo shows where they put the sensor. Nadir wants a better look.|你的照片拍到了传感器的位置。纳迪尔想看清楚些。|你張相影到個感應器裝喺邊。納迪爾想睇真啲。",
   "Nadir heard the station call. He wants to know who supplied the sensor.|纳迪尔听到了车站呼叫。他想查传感器的供应商。|納迪爾聽到車站嗰邊叫。佢想查邊間供應感應器。"
  ],
  69:[68,
   "Your lookout just shouted into my ear. The ridge is moving.|你的观察员刚冲我大喊。冰脊在动。|你搵嗰個睇水員大嗌。成條冰脊郁緊。",
   "Those three bids are on file. I felt something give under us.|三份标书都存好了。下面好像有什么塌了。|三份標書存好晒。下面好似有嘢冧咗。",
   "I can feel it through the seat. The ridge is giving way.|隔着座椅都感觉得到。冰脊要塌了。|隔住張櫈都感覺到。條冰脊就嚟冧。"
  ],
  71:[69,
   "Your dive put us ahead of the wave. I can see the roof of the gatehouse.|你俯冲赶到了浪头前面。我看见闸房屋顶了。|你一插落去就快過個浪。我見到閘房個頂。",
   "Your clock is running. I need five minutes for the first release.|你已经开始计时。头一次放水要留五分钟。|你開咗錶。第一次放水要預五分鐘。",
   "I need five minutes to drain the first metre. Find me a landing spot.|降第一米要五分钟。帮我找个落脚点。|放走頭一米水要五分鐘。幫我搵個位落腳。"
  ],
  72:[64,
   "Your key fits. I'm in position. Nobody can get through the north exit.|你交给我的钥匙正合适。我到位了。北出口过不了人。|你畀我條匙啱用。我到咗位。北面個出口冇人過到。",
   "We're playing your vote recording at the barriers. The guards stepped aside.|我们在路障前播放了你保存的表决录音。保安让路了。|我哋喺路障度播返你錄低嘅投票結果。保安讓路喇。",
   "I'm at the north gate. I can smell crushed oranges.|我到了北门。闻得到橙子压碎的气味。|我到咗北門。聞到啲橙壓爛咗陣味。"
  ],
  73:[27,
   "You cleared Osaka's queue. This board still has its own copy.|你清空了大阪的指令。这块板里还有自己的副本。|大阪嗰批指令你清咗。呢塊板仲有自己嗰份。",
   "I checked your Osaka list. This cabinet is number six.|我核对了你在大阪存的表。这个机柜排第六。|我對過你喺大阪儲低張表。呢個櫃排第六。",
   "Why's the motor running? My hand is still on the key.|电机怎么转了？我的手还按着钥匙。|點解摩打郁？我隻手仲揸住條匙。"
  ],
  74:[73,
   "Your stop held. We've moved the motor onto the two-key circuit.|你按的停止键生效了。电机已切到双钥匙电路。|你撳停咗。摩打轉咗去雙匙嗰邊。",
   "Your copy proves the old order was still live. The second key blocked it.|你的副本证实旧指令还有效。第二把钥匙把它拦下了。|你份副本證明舊指令仲生效。第二條匙截住咗。",
   "The relay held. We’ve got one chance to turn these keys.|继电器顶住了。转钥匙的机会只有一次。|繼電器頂得住。我哋得一次機會扭匙。"
  ],
  76:[63,
   "The petition you drafted is on the judge's desk. She wants the exhibits.|你起草的请愿书已经送到法官案头。她要看证物。|你寫嗰份申請喺法官枱面。佢要睇證物。",
   "The clerk has your index open. She'll take the file under seal.|书记员打开了你的目录。她愿意接收密封案卷。|書記打開咗你份目錄。佢肯收密封檔案。",
   "We're filing without a draft. The clerk says we get one chance.|来不及打草稿了。书记员说只有一次机会。|冇時間起稿。書記話得一次機會。"
  ],
  77:[72,
   "Your tractor pulled the lorry free. We can get a stretcher down here.|你找来的拖拉机拖走了卡车。担架可以下来了。|你搵嚟架拖拉機拖走咗架貨車。擔架落得嚟。",
   "Your permit shows a service stair behind the stalls. Check the bottom.|你找到的许可证上画了摊位后的工作梯。看看梯底。|你張許可證畫咗檔口後面條樓梯。望吓梯底。",
   "The north gate is jammed. We'll have to go in through the stalls.|北门堵住了。我们得从摊位间进去。|北門塞咗。要喺檔口中間行入去。"
  ],
  78:[75,
   "Your wardens got three people out. One's offering me his seat on the truck.|你的巡视员救出三个人。有个还要把车上的座位让给我。|你班巡查員救咗三個。有個仲想讓車上個位畀我。",
   "Those three addresses you logged were right beside my post. I missed them.|你记下的三个地址就在我值班点旁边。我漏看了。|你記低嗰三個地址就喺我隔籬。我睇漏咗。",
   "Two families still calling. I can’t leave them here.|还有两家人在求救。我不能抛下他们。|仲有兩家人嗌救命。我唔可以掉低佢哋。"
  ],
  79:[42,
   "Back in Marrakech you stopped the tape for me. I can bear it now.|在马拉喀什，你替我按了暂停。现在我能听下去了。|喺馬拉喀什，你幫我停低盒帶。而家我聽得落喇。",
   "You let Dad's tape run. I know all seven names by heart now.|你让爸爸的录音播完了。七个名字我现在都背得出。|你畀爸爸盒帶播埋落去。而家七個名我背得出。",
   "I lost the end of Dad’s call. I won’t lose this one. One file, two lines.|爸爸最后那段电话没了。这个电话不能再丢。一份档案，两条线。|阿爸最後嗰段電話冇咗。今次唔可以再斷。一份檔案，兩條線。"
  ],
 }
}

