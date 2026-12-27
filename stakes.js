/* The mission cards state the immediate job. Radio callbacks depend on a
   specific earlier dispatch, so replaying the same route carries its history. */
const stakes={
 objectives:[
 "Get the ambulance to the last pier|把救护车引到最远的码头|帶架救護車去最尾嗰個碼頭",
 "Bring Ferry 26 through the gates|护送26号渡轮过闸|帶26號渡輪過閘",
 "Find out who erased the headcount|查出谁抹去了登船人数|查吓邊個抹走上船人數",
 "Follow the van to the cargo terminal|跟踪货车到航空货站|跟住架客貨車去空運站",
 "Get the barge clear of the gate|引导驳船撤出闸区|帶隻躉船避開道閘",
 "Trace the midnight order|追查午夜指令的来源|查清楚半夜邊個落指令",
 "Stop the release above the village|阻止村庄上游放水|阻止上游放水浸村",
 "Prove two people can beat the clock|测试两人能否及时开闸|試吓兩個人趕唔趕得切開閘",
 "Find what was cut from the report|查出报告删去了什么|查吓份報告刪走咗啲乜",
 "Recover the page before the ferry leaves|趁渡轮离港前取回原页|趁隻船未出港，攞返嗰頁紙",
 "Bring the witness into Spanish waters|护送证人进入西班牙水域|護送證人入西班牙水域",
 "Buy time for the emergency vote|为紧急表决争取时间|爭取時間開緊急會議表決",
 "Win local control of the market gate|争取由当地人掌控市场水闸|爭取畀街坊控制街市道閘",
 "Find the breach and warn the dam|找到决口，警告坝区|搵出缺口，通知水壩",
 "Get Amal to the spillway controls|送阿玛尔到泄洪闸控制室|送阿瑪爾去排洪閘控制室",
 "Empty the market before the surge|在洪峰到来前疏散市场|趁洪水未到，帶街坊離開街市"
 ],
 briefs:[
 "You fly Rescue Seven. A ferry with 43 aboard has vanished from dispatch. The ambulance is about to turn back.|你驾驶救援七号。载着43人的渡轮从调度图上消失，救护车即将掉头。|你揸救援七號。隻船有43個人，調度幅圖就冇咗隻船。架救護車就快掉頭。",
 "One tug, one towline. If the gate shuts first, the crew will have to ride out the typhoon in open water.|一艘拖船，一根拖缆。闸门先关，整船人就得在外海硬扛台风。|得一隻拖船、一條纜。道閘閂先，成船人就要喺出面捱風。",
 "The harbourmaster has suspended ferry service. Amal has until the morning tide to explain the zero.|港务长下令渡轮停航。涨潮前，阿玛尔得解释读数为何归零。|港務長叫渡輪停航。朝早漲潮之前，阿瑪爾要交代點解個數變咗零。",
 "Ports share one safety team. Your first recall job is to follow the last working sample before it gets scrapped.|各港共用一支安全小组。你接到首个召回任务，要在最后一件能运作的样品报废前追上它。|幾個港口共用一隊安全人員。你第一單回收任務，係追返最後一件仲用得嘅樣板，遲咗就要拆。",
 "The recall team just restored power at the factory. A gate downriver started closing with no keeper on duty.|召回小组刚恢复工厂供电。下游无人值守的闸门随即开始关闭。|回收小組啱啱恢復供電，下游道閘就自己閂埋。閘房仲未有人返工。",
 "Ruth signed away a safety check. Another switch is due to run a live test this afternoon.|露丝签字取消了一道安全检查。另一台开关今天下午就要实测。|露絲簽咗紙，取消咗一道安全檢查。今日下晝仲有另一個掣要實地試。",
 "A mountain drill is about to flood an old watercourse. The engineers think the last family moved out years ago.|山上演习要向旧水道放水。工程师以为最后一家人多年前就搬走了。|山上演習要放水落條舊水道。工程師以為最後嗰家人早幾年已經搬走。",
 "Six days later. The board will hear an appeal if Amal can open her old test gate in ninety seconds.|六天后。只要阿玛尔能在九十秒内打开旧试验闸，理事会就肯受理申诉。|六日之後。阿瑪爾要喺九十秒內開到舊試驗閘，理事會先肯聽申訴。",
 "The lab charged Recife for two lookouts. Bia's father died on their watch. Who took the money?|实验室向累西腓收了两名观察员的费用。比娅的父亲在值班时段遇难。钱进了谁的口袋？|實驗室收咗累西腓兩個睇水員嘅人工。當更嗰陣比婭爸爸遇難。筆錢去咗邊？",
 "The inspector kept the only uncut report. His ferry has orders to leave before he can meet Bia ashore.|督察保留了唯一完整的报告。他还没来得及上岸见比娅，渡轮就收到离港令。|得督察手上有齊份報告。佢都未上到岸見比婭，隻船就收到命令要走。",
 "Two launches want the inspector's papers. Keep the ferry in sight until the coastguard takes over.|两艘快艇盯上了督察的文件。海岸警卫队接手前，别跟丢渡轮。|兩架快艇想攞督察啲文件。海岸警衞隊未接手，睇實隻渡輪。",
 "Three weeks later. All twelve cities have sent delegates. The market below the dam has lost its phone signal.|三周后。十二座城市的代表到齐了。大坝下方的市场突然失去手机信号。|三個禮拜之後。十二個城市嘅代表到齊，水壩下面個街市就斷咗手機訊號。",
 "Ruth's ten-minute hold is running out. A majority can give the keys to the people who can see the water.|露丝的十分钟暂停令即将失效。只要过半数赞成，就能把钥匙交给现场的人。|露絲嗰十分鐘暫停令就到期。過半數贊成，鎖匙就可以交畀現場睇水嘅人。",
 "The spillway gate needs two keys. Kit is heading to the market. Fly Amal up to inspect the ice first.|泄洪闸需要两把钥匙。阿洁赶往市场，你先载阿玛尔上山检查冰层。|開排洪閘要兩條鎖匙。阿潔去緊街市，你先載阿瑪爾上山睇冰層。",
 "Twelve minutes until impact. The reservoir needs a head start draining, and the market lies in its path.|洪峰十二分钟后撞坝。水库必须提前放水，市场就在水道上。|十二分鐘後洪水就到水壩。水塘要提早放水，條水道正正穿過街市。",
 "Kit must turn the second key. Two outlets would split the flood. A public broadcast could expose the board.|阿洁必须转动第二把钥匙。两条水道能分洪，公开广播能揭发理事会。|阿潔一定要扭第二條匙。兩條水道可以分洪，公開廣播就可以揭穿理事會。"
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
   "Your green lights got them to the quay. Now dispatch wants a word.|绿灯一路开到海边，调度台却又来电了。|一路綠燈去到海邊，調度台又搵佢哋。",
   "Your detour map shows a locked pier. Dispatch has a different excuse.|你画的绕行图指向一道锁门，调度台另有说法。|你幅圖見到碼頭鎖咗，調度台又有第二個講法。",
   "The ambulance is crawling. Who's that on their radio?|救护车慢下来了。电台里是谁？|架救護車收慢咗。部機係邊個講緊嘢？"
  ],
  2:[1,
   "You kept a medic on the line. She needs someone on deck who can hear us.|医护还在线上。得找个甲板上能听见我们的人。|醫護仲喺度。要搵個喺甲板聽到我哋嘅人。",
   "Play your recording back. There's a man's voice under the machine.|重放你的录音。自动语音下面有个男人的声音。|播返段錄音。電腦把聲底下仲有把男人聲。",
   "We lost the medics. I'm trying the ferry myself.|医护断线了。我直接呼叫渡轮。|搵唔到醫護。我自己叫隻渡輪。"
  ],
  3:[2,
   "Ming says the bleeding's stopped. He wants me to tell Mum.|阿明说血止住了，叫我告诉妈。|阿明話止到血，叫我同阿媽講。",
   "Your fix puts him outside the barrier. Mum can see that far from home.|你定位在闸外。妈从家里能看那么远。|你定位喺閘出面。阿媽喺屋企望到咁遠。",
   "Mum's trying to call Ming too. Look up.|妈也在找阿明。看上面。|阿媽都搵緊阿明。望上面。"
  ],
  4:[3,
   "The families are off the roof. Our last pair of eyes just went inside.|家属都进屋了。我们失去了最后一个观察点。|屋企人入晒屋，冇人喺天台幫我哋睇住。",
   "Your footage confirms 26. Why can't I find her on the map?|你拍到了26号。为什么图上找不到？|你影到26號。點解幅圖搵唔到？",
   "I lost the torchlight. You're my eyes now.|我看不见手电了。只能靠你。|我見唔到電筒喇。靠你睇住。"
  ],
  6:[4,
   "The tug picked up your beacon. They still can't see the towline.|拖船看见你的信标了，可还是看不清拖缆。|拖船見到你個信標，條纜仲係睇唔到。",
   "Your scan proved the radar was off. The tug is using a searchlight.|你的扫描证明雷达没接通。拖船在用探照灯。|你幅圖證明雷達冇駁上。拖船開緊探射燈。",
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
   "Ming gave his jacket away. First thing he did ashore was ask for it back.|阿明把救生衣给了别人。上岸头一件事就是讨回来。|阿明送咗件救生衣畀人。一上岸就追返。"
  ],
  11:[9,
   "The man you lifted out is awake. First thing he asked for was a name.|你救起的人醒了。开口就问一个人的名字。|你救起嗰個醒咗。一開口就問人個名。",
   "Your seal held. Ming's still worried about something else he found.|封条没破。阿明还惦记着另一件捡到的东西。|封條冇事。阿明仲掛住佢執到嘅另一樣嘢。",
   "Ming brought more than a box off that boat.|阿明从船上带回的不止那个箱子。|阿明拎上岸嘅唔止個箱。"
  ],
  13:[10,
   "The crews you warned just called in. A second ferry is showing zero.|接到警告的船员刚回话。第二艘渡轮也显示零。|你提過嗰班船員覆咗。第二隻渡輪都係零。",
   "Your video caught the exact frame where an unknown count turned into zero.|你拍下了未知人数变成零的那一帧。|你影到由「未知」變「零」嗰一格。",
   "The phone reconnects. The missing count stays at zero.|手机重新联网，读数还是零。|手機上返網，個數仲係零。"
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
   "The rider's up. He says a plane's printed on the crate.|骑手站起来了。他说箱上印着飞机。|車手企得返起身。佢話個箱印住架飛機。"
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
   "The supervisor reached me. I'm at the test bench.|主管联系上我了。我就在测试台前。|主管搵到我喇。我喺試機枱度。"
  ],
  24:[23,
   "You found the welder. He's asking for the woman who stopped the test.|你找到的焊工要求见叫停测试的人。|你搵返個燒焊師傅想見叫停測試嗰個人。",
   "Your recording is the first time she's admitted she can stop a live gate.|你录下她头一次承认自己能叫停运行中的闸门。|你錄到佢第一次認可以叫停運作緊嘅閘。",
   "They fished the welder out. He's asking for his helmet.|焊工获救了。他正找头盔。|救咗個燒焊師傅上嚟。佢搵緊頂頭盔。"
  ],
  26:[24,
   "Your welder has a question for the safety office. Who was on nights?|你带来的焊工想问安全处，谁值夜班？|你帶嚟個燒焊師傅想問安全處，邊個返夜更？",
   "Leave your recorder running. Let's see when the last worker clocked out.|别关录音。查查最后一个工人几点下班。|唔好熄錄音。睇吓最後一個工人幾點收工。",
   "The supervisor says the night shift went months ago.|主管说夜班几个月前就取消了。|主管話幾個月前已經取消咗夜更。"
  ],
  27:[25,
   "Your spare board paused on a dead line. Watch what the new one does.|你换的旧板断线就暂停。看新板怎么做。|你換上去塊舊板斷線就停。睇吓新嗰塊點。",
   "Zoom in on your photo. The waiver also lets them store orders overnight.|放大你拍的照片。豁免书还准许指令过夜。|放大你張相。份豁免書仲畀佢哋留指令過夜。",
   "The safety check is still out. Watch these lamps.|安全检查还没恢复。看这些灯。|安全檢查仲未恢復。睇住啲燈。"
  ],
  29:[27,
   "You cleared the queue here. There's a copy on every remote board.|你清空了这里的指令。每块远端板里还存着一份。|你清咗呢度啲指令。出面塊塊板都仲有一份。",
   "I found the mountain drill on your list. It's due today.|我在你的清单上找到了山地演习。就在今天。|你張表有個山上演習，今日就做。",
   "One order is still blinking. A mountain drill.|一条指令还在闪。山地演习。|有個指令仲閃緊。山上演習。"
  ],
  31:[29,
   "Your patrol's at the foot of the hill. They've opened their microphone.|你派的巡逻队到了山脚。他们打开了麦克风。|你派嗰隊人到咗山腳。佢哋開咗咪。",
   "Your test board reads zero. Turn down the engine a second.|你的测试板显示零。先把引擎声调低。|你塊試機板話零。收細啲引擎聲先。",
   "The ranger's holding up his radio. Listen.|护林员举起了对讲机。听。|護林員舉高咗部對講機。聽吓。"
  ],
  32:[30,
   "The woman you warned is at the bell. She's seen two more people.|你提醒的妇人到了钟前。她又看到两个人。|你提過嗰位太太去到個鐘度。佢見到多兩個人。",
   "Eleven homes on your scan. Now check the water underneath them.|你扫到十一户人。再看看下面的水道。|你掃到十一戶。望吓下面條水道。",
   "That white shirt's caught under the bridge. Look closer.|白衬衫挂在桥下。仔细看。|件白恤衫勾住橋底。睇真啲。"
  ],
  33:[31,
   "Your answer reached the keeper. She's keeping that line open.|守钟人听到了你的回应。她会保持联络。|守鐘嗰位聽到你覆。佢會一路聽住。",
   "Play back your recording at the gatehouse. They know that signal.|在闸房重放录音。他们认得这个信号。|播返段錄音畀閘房聽。佢哋認得個暗號。",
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
   "I'll take the lookout post. Start the watch.|我当观察员。开始计时。|我做睇水嗰個。撳錶啦。"
  ],
  39:[38,
   "Both lamps lit on your call. Dad used to describe this exact test.|你一开口，两盏灯都亮了。爸说过同样的测试。|你一出聲，兩盞燈都着。爸爸講過呢個測試。",
   "Thirty-four seconds. Dad could've played eight bars in that time.|三十四秒。够我爸吹完八小节。|三十四秒。夠我爸爸吹八個小節。",
   "That squeak. Dad had it on tape. I thought it was a bad chair.|这声响，爸的录音里也有。我以为是椅子坏了。|爸爸盒帶入面都有呢聲。我仲以為張櫈壞咗。"
  ],
  41:[40,
   "The lookout you found saved every receipt. So did our secretary.|你找到的观察员保留了每张收据。秘书也一样。|你搵到嗰個睇水員收埋晒啲單。我哋秘書都係。",
   "The chair's firm on your refund slip also billed us for translation.|你追到的那家理事长名下的公司还收过翻译费。|你查到理事長嗰間公司，仲收過我哋翻譯費。",
   "The payroll envelope is empty. Try the secretary's desk.|工资信封是空的。看看秘书的桌子。|糧袋係空嘅。睇吓秘書張枱。"
  ],
  42:[41,
   "Once we covered her address, the typist handed me a tape.|我们遮住地址后，打字员给了我一盒带子。|我哋遮咗個地址，打字嗰位就畀咗盒帶我。",
   "Your receipt lists a recording as translation material. That's Dad's label.|你复印的收据列着一份待译录音。标签是爸写的。|張單寫住有盒帶要翻譯。標籤係爸爸啲字。",
   "There's a tape in the secretary's drawer. I know that writing.|秘书抽屉里有盒磁带。我认得上面的字。|秘書個櫃桶入面有盒帶。我認得啲字。"
  ],
  43:[42,
   "Bia asked for a minute. I'll take the map.|比娅想静一静。地图给我吧。|比婭想靜一陣。畀張地圖我。",
   "I heard him read those names on your tape. I have to show you something.|我听见录音里有人念那些名字。我得给你看样东西。|我聽到盒帶有人讀嗰幾個名。有樣嘢要畀你睇。",
   "I'll take that map, Bia. Take your time.|地图给我，比娅。别急。|畀張地圖我，比婭。慢慢嚟。"
  ],
  44:[43,
   "The families you called want a witness in the room. I found one.|你通知的家属想见证人。我找到一个。|你通知嗰班家屬想見證人。我搵到一個。",
   "The maps you matched carry the same initials. They're the inspector's.|你核对的两张地图都有同一组签名缩写。是督察的。|你對過嗰兩張圖都簽咗同一個簡寫。督察嚟嘅。",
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
   "Your exhibits are on the council desk. One of them is happening again.|你准备的证物摆上了会议桌。里面的事又发生了。|你準備啲證物擺晒上會議枱。其中一單又發生緊。",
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
   "The delegate who backed you wants a live picture. Turn the screen around.|支持你的代表要看实况。把屏幕转过来。|撐你嗰個代表要睇現場。擰個芒過嚟。",
   "You recorded Ruth saying seven. Now watch another count go missing.|你录下露丝说的七个人了。再看一次人数是怎么消失的。|你錄到露絲講嗰七個人喇。睇吓今次啲人點樣消失。",
   "Eleven voters left. Show them my street camera.|还剩十一人投票。给他们看我的街头镜头。|得返十一個人投票。畀佢哋睇街口支鏡頭。"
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
   "Two exits open, like you marked. My third team is on the cable car.|你标出的两处出口都通了。第三队在缆车里。|你標低嗰兩個出口通晒。第三隊仲喺纜車入面。",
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
   "Save those three bids. Now watch the ridge.|收好那三份标书。盯紧冰脊。|收好嗰三份標書。望實條冰脊。",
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
   "The delayed order is dead. I can turn mine now.|延迟指令失效了。我可以转动钥匙了。|遲嚟嗰個指令失效。我可以扭匙喇。"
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
   "Two lights still on. I have to leave my post to check.|还有两盏灯亮着。我得离开岗位去查。|仲有兩盞燈着住。我要走開一陣睇吓。"
  ],
  79:[42,
   "Back in Marrakech you stopped the tape for me. I can bear it now.|在马拉喀什，你替我按了暂停。现在我能听下去了。|喺馬拉喀什，你幫我停低盒帶。而家我聽得落喇。",
   "You let Dad's tape run. I know all seven names by heart now.|你让爸爸的录音播完了。七个名字我现在都背得出。|你畀爸爸盒帶播埋落去。而家七個名我背得出。",
   "The judge and my editor are waiting. I can give the file to one.|法官和编辑都在等。我只能把案卷交给一方。|法官同我編輯等緊。份證供只可以畀一邊。"
  ],
 }
}

