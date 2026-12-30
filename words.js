// All words in the app. en = simple English, zh = Simplified Chinese.
const WORDS={
en:{tabs:{free:'Discover',deals:'First visit',saved:'Saved',wool:'My wool'},near:z=>`Near ${z}`,any:'Any distance',within:n=>n==='1'?'Within 1 mile':`Within ${n} miles`,onlyS:'100% free',
cats:{app:'App gifts',trial:'Free class',deal:'Deals',food:'Food',yoga:'Yoga',workout:'Workout',fun:'Fun',art:'Museums',bday:'Birthday'},
anyday:'Any day',we:'Weekend',today:'Today',tom:'Tomorrow',pick:'My pick for you',look:'See it',
soon:'Coming up',week:'This week',later:'Coming up',anytime:'Use any time',bday:'Birthday gifts',noTip:'No catch found',bdayS:'Join now, get it on your birthday.',found:'Claude found these',foundS:'Not checked yet. Open the page before you go.',
fr:{buy:'Must buy something',donate:'Donation',check:'Check first'},mi:m=>`${m} mi`,walk:w=>`${w} min walk`,anyT:'Any time',to:' to ',
how:{partiful:'Sign up on Partiful',luma:'Sign up on Luma',eventbrite:'Sign up on Eventbrite',app:'Sign up',web:'Book a spot',email:'How to sign up',walkin:'See details'},walkin:'No sign-up needed. Just go.',
catch:'The catch',worth:v=>`Worth about $${v}`,worthS:'Worth, we guess',also:'Also on',dir:'Directions',uber:'Uber',cal:'Calendar',src:'Where we found it',chk:d=>`Checked ${d}`,
all:'See all',find:'Search tacos, yoga, museums',sv:v=>`Save $${v}`,count:n=>n===1?`1 free thing`:`${n} free things`,countM:n=>`${n} free things and deals`,countD:n=>n===1?`1 deal, not free`:`${n} deals, not free`,about:'About ',dealT:'First visit deals',dealP:'For studios you have never been to. Closest first.',dealN:'No first visit deals near this zip code yet.',dealH:'New student deals',dealS:'Not free. A low price for your first visit.',pickday:'Pick a day',walkable:'Short walk',trialH:'First class free',trialS:'New visitors only. Read the catch first.',appH:'Free with an app',appS:'Join, then get food or a drink',foodH:'Free food and drinks',moveH:'Yoga and workouts',funH:'Dance and fun',artH:'Museums and parks',anyS:'No set day',awayS:'Away',nearest:'This is the closest one to you',goThere:'Get directions',n:n=>`${n} free`,addr:'Address or zip code',addrP:'1200 Polk St or 94102',locate:'Use my location',priv:'Saved on this phone only. OpenStreetMap gets the address once, to find it on the map.',looking:'Looking...',noaddr:'Type an address or a zip code.',badaddr:'We did not find that address. Add the city, or use your zip code.',zerr2:'Address search did not work. Try again, or use your zip code.',nogps:'We could not get your location. Type it instead.',here:'Near me',likeS:'We will show these first. You can pick more than one.',pet:'Pet your sheep',baa:'Baa!',retry:'Try again',save:'Save',saved:'Saved',got:'I got it',skip:'Not for me',undo:'Undo',hid:'Hidden',svT:'Saved for later',rmT:'Removed',
where:'Where are you?',zip:'Zip code',far:'How far will you go?',only:'Show only 100% free',show:'Show free stuff',badzip:'I do not know that zip code. Check the 5 numbers.',zerr:'Zip codes did not load. Try again.',
hi:'Free stuff near you, every day',hiS:'Food, yoga, workouts and more. The more you get, the fluffier your sheep.',like:'What do you like?',start:'Next',
went:'Did you get this?',yes:'Yes, I got it',nope:'No',
gotH:'You got it!',gotS:'How much did you save?',what:'What did you get?',add:'Add wool',yay:'Baa! Nice one.',tot:v=>`${v} saved so far`,done:'Done',
savedT:'Saved for you',none:'Nothing here',noneS:'Try another day or go a little farther.',clear:'Clear',noSaved:'No saved items yet',noSavedS:'Tap the heart on something you like.',go:'Find free stuff',
woolT:'My wool',total:'saved so far',mon:'saved this month',cnt:'free things',lv:['Little lamb','Fluffy sheep','Cloud sheep','Giant sheep','Golden sheep'],next:(a,b)=>`$${a} to ${b}`,max:'Top level',hist:'What you got',noW:'Nothing yet',noWS:'When you get something free, tap "I got it".',other:'Add',del:'Remove',
set:'Settings',likes:'What I like',move:'Move to another phone',moveS:'Copy this code. On the other phone, paste it here and tap Load.',copy:'Copy code',load:'Load',copied:'Copied',bad:'That code does not work.',loaded:'Loaded',sync:'Saved to your Claude account',local:'Saved on this device only',
nz:z=>`No checked list for ${z} yet`,nzS:'These offers work in many cities. You can also look here:',ask:'Ask Claude to look now',asking:'Looking. This can take a minute or two.',askE:'That did not work. Try the buttons.',askN:'Claude found nothing it was sure about.',req:'The next daily update will look there too.',
stamp:d=>`List updated ${d}`,old:'This list is more than 2 days old. Open each page before you go.',foot:'Distance is a straight line, so the real walk is a bit longer. Plans change. Open the page before you go.',err:'The list did not load',errS:'Check your internet, then open the app again.',close:'Close',five:'5 numbers',inst:'Put the sheep on your phone',instI:'It takes 1 minute. Do this first, so your wool stays in the app.',instA:'Open it like any other app.',instB:'Install',reqz:'Ask for this zip code',reqm:z=>`Please add zip code ${z} to Cutting Sheep Wool.`,
tba:'Address later',tbaS:'By email',steps:'How to get it',guess:'The page does not explain every step. If something looks different, ask the staff.',say:'You can say or show this',farH:'Worth a trip',farS:'More free things around the Bay Area',
aRow:'Sign in with email',aRowS:'Not required. Keeps your wool safe',aOk:'Wool saved to your account',aOff:'Not saved online yet. The app will try again',aH:'Keep your wool safe',aS:'Sign in with your email. No password. Your wool comes back if you get a new phone.',aMail:'Your email',aSendB:'Send me a code',aPriv:'We save your email, zip code, likes and wool. Not your street address.',aH2:'Check your email',aS2:e=>`We sent a code to <b>${e}</b>. No email? Look in spam.`,aCodeL:'Code',aGo:'Sign in',aAgain:'Send a new code',aOther:'Use another email',aMe:'You are signed in',aKeep:'Sign in with the same email on any phone to see your wool there',aOut:'Sign out',aBye:'Signed out. Your wool is still on this phone.',aIn:'Signed in. Your wool is saved.',aLater:'Signed in. Your wool will save soon.',aSend:'Sending...',aLook:'Checking...',aSoon:n=>`You can ask for a new code in ${n} seconds.`,aCode:'Type the numbers from the email.',aWrong:'That code does not work. Use the newest email, or send a new code.',aWait:'Too many tries. Wait a few minutes, then try again.',aNo:'New sign-ups are closed. Ask the person who shared this app.',aBad:'Check the email address.',aNet:'No internet. Try again.',aFail:'The email was not sent. Try again later.',
hey:n=>`Hi, ${n}`,pickN:n=>`Picked for ${n}`,woolN:n=>`${n}'s wool`,nameAdd:'Add your name',nameL:'Your name',nameH:'What is your name?',nameS:'The sheep will say hi to you.',nameOk:'Save',
dotH:'Let your ChatGPT Dot look for you',dotS:'It reads our list every morning and tells you about the good ones.',dotB:'Show me how',dotR:'Ask my ChatGPT Dot',dotRS:'It checks the list every morning',dotL:'Message for your Dot',dotSt:['Copy the message.','Open ChatGPT and go to your Dot.','Paste it and send. Ask your Dot to say what it saved.'],dotC:'Copy message',dotF:'The message has your zip code and what you like. It does not have your name or address. To stop, tell your Dot "stop the sheep wool check".',
dotM:(u,z,l)=>`Please do a "sheep wool check" every day at 9 AM San Francisco time.

Read this page: ${u}
It lists free things in the San Francisco area. Look at "New", "Ends soon" and "Next 7 days".

Message me only if you find something good: easy to get to from zip code ${z}${l?`, and close to what I like (${l})`:''}. Send 3 at most. For each one, tell me the name, the place, the day and time, and the catch. Use simple English.

Do not send the same thing twice, unless it ends soon. If nothing is good, do not message me. If the page does not open, or its "List updated" date is more than 2 days old, tell me one time.

For how to get it, tell me to open my Cutting Sheep Wool app and search for the place name.

Do not sign up, book, pay, or share my name, email, phone or address. Ask me first, every time.

Now tell me what you saved.`,
lookR:'Change my look',lookH:'My look',lookL:['Hair','Hair color','Skin','Glasses','Outfit','Outfit color'],lookO:[['Short','Long','Ponytail','Bun','Long and wavy'],0,0,['No glasses','Glasses'],['Overalls','Dress','Workout clothes','Long coat'],0],
gB:'Show me where to tap',gS:'Look at the pictures first. Then tap the same buttons on your phone.',gWhich:'Which button is at the bottom of your screen?',gName:{menu:'Three lines',dots:'Three dots',share:'Share button'},gHere:'It is down here',
g1:{menu:'Tap the three lines, left of the address',dots:'Tap the three dots, right of the address',share:'Tap Share, the square with an arrow',chrome:'Tap Share, the square with an arrow, by the address',pad:'Tap Share, the square with an arrow, at the top',app:'Tap the three dots. They are often at the top right'},g2:'Tap "Share"',g3:'Tap "View More", the arrow pointing down',g4:'Tap "Add to Home Screen"',g4s:'Move the list up. Tap "Add to Home Screen"',g5:'Tap "Add"',gShare:'Share',gMore:'View More',gAdd:'Add to Home Screen',gOk:'Add',gSaf:'Open in Safari',
gSmall:'No buttons? Tap the small address at the bottom, and they come back. If you do not see "View More", move the list up.',gEnd:'Then open the sheep on your Home Screen.',gAH:'Open this in Safari first',gAS:'You are inside another app. The sheep can only go on your phone from Safari.',gA2:'Tap "Open in Safari" or "Open in browser"',gCopy:'Copy my link',gCopyS:'Cannot find it? Copy the link, open Safari, and paste it at the address.',
noneQ:'It is not on the checked list. Try a shorter word, or ask ChatGPT above.',gptA:'Search in ChatGPT',gptW:w=>`Search "${w}" in ChatGPT`,gptS:'It gets your zip code, not your address.',gptB:'Search in ChatGPT',gptC:'Question copied. Paste it if the box is empty.',
gptQ:(w,z,l)=>`Search the web for free things near zip code ${z} in the next 14 days${w?`: ${w}`:''}. ${l?`I like: ${l}. `:''}Only show things that are really free. For each one give the place, date, any fee or rule in the fine print, and the sign-up link. Use simple English.`},
zh:{tabs:{free:'发现',deals:'新客优惠',saved:'收藏',wool:'我的羊毛'},near:z=>`${z} 附近`,any:'不限距离',within:n=>`${n} 英里内`,onlyS:'完全免费',
cats:{app:'App 福利',trial:'免费体验课',deal:'新客优惠',food:'美食',yoga:'瑜伽',workout:'健身',fun:'玩乐',art:'展馆',bday:'生日'},
anyday:'不限日期',we:'周末',today:'今天',tom:'明天',pick:'小羊为你推荐',look:'看一看',
soon:'即将开始',week:'这周',later:'接下来',anytime:'随时可用',bday:'生日礼物',noTip:'没发现限制',bdayS:'现在注册，生日当天领。',found:'Claude 找到的',foundS:'还没核实，去之前先打开页面看看。',
fr:{buy:'要先消费',donate:'随意捐款',check:'先问是否免费'},mi:m=>`${m} 英里`,walk:w=>`走路 ${w} 分钟`,anyT:'随时',to:' 到 ',
how:{partiful:'去 Partiful 报名',luma:'去 Luma 报名',eventbrite:'去 Eventbrite 报名',app:'去注册',web:'去预约',email:'看报名方法',walkin:'看详情'},walkin:'不用报名，直接去。',
catch:'注意',worth:v=>`大约值 $${v}`,worthS:'估计价值',also:'其他日期',dir:'路线',uber:'Uber',cal:'日历',src:'信息来源',chk:d=>`${d} 核实`,
all:'查看全部',find:'搜塔可、瑜伽、展馆',sv:v=>`省 $${v}`,count:n=>`${n} 个免费好物`,countM:n=>`${n} 个免费好物和优惠`,countD:n=>`${n} 个优惠，要付钱`,about:'约 ',dealT:'新客优惠',dealP:'给第一次去的人，近的排前面。',dealN:'这个邮编附近还没有新客优惠。',dealH:'新学员优惠',dealS:'不免费，第一次去有低价。',pickday:'选日期',walkable:'走路就到',trialH:'首课免费',trialS:'只限新客，先看清条件。',appH:'下载 App 免费领',appS:'注册就送吃的喝的',foodH:'免费吃喝',moveH:'瑜伽和健身',funH:'跳舞玩乐',artH:'展馆和公园',anyS:'不限日期',awayS:'距离',nearest:'离你最近的一家',goThere:'查看路线',n:n=>`${n} 个`,addr:'地址或邮编',addrP:'1200 Polk St 或 94102',locate:'使用我的位置',priv:'只保存在这台手机上。查找位置时，地址会发给 OpenStreetMap 一次。',looking:'正在查找…',noaddr:'请输入地址或邮编。',badaddr:'没找到这个地址。请加上城市，或者用邮编。',zerr2:'地址查找没有成功。请再试一次，或者用邮编。',nogps:'无法获取你的位置，请手动输入。',here:'我附近',likeS:'我们会先显示这些，可以选多个。',pet:'摸摸小羊',baa:'咩～',retry:'再试一次',save:'收藏',saved:'已收藏',got:'拿到了',skip:'不感兴趣',undo:'撤销',hid:'已隐藏',svT:'已收藏',rmT:'已移除',
where:'你在哪里？',zip:'邮编',far:'愿意走多远？',only:'只看完全免费',show:'看免费好物',badzip:'找不到这个邮编，请检查5位数字。',zerr:'邮编没有加载成功，请再试一次。',
hi:'每天发现附近的免费好物',hiS:'美食、瑜伽、健身等等。拿到越多，小羊越蓬松。',like:'你喜欢什么？',start:'下一步',
went:'这个拿到了吗？',yes:'拿到了',nope:'没有',
gotH:'薅到了！',gotS:'省了多少钱？',what:'拿到了什么？',add:'加羊毛',yay:'咩！真棒。',tot:v=>`一共省了 ${v}`,done:'完成',
savedT:'我的收藏',none:'这里没有东西',noneS:'换一天，或者选远一点。',clear:'清除',noSaved:'还没有收藏',noSavedS:'看到喜欢的就点爱心。',go:'去找免费好物',
woolT:'我的羊毛',total:'一共省下',mon:'本月省下',cnt:'个免费好物',lv:['小羊羔','蓬松羊','云朵羊','巨型羊','金羊'],next:(a,b)=>`再省 $${a} 变成${b}`,max:'最高等级',hist:'薅到的羊毛',noW:'还没有',noWS:'拿到免费的东西后，点"我拿到了"。',other:'添加',del:'删除',
set:'设置',likes:'我喜欢的',move:'搬到另一台手机',moveS:'复制这段代码。在另一台手机上粘贴到这里，再点"加载"。',copy:'复制代码',load:'加载',copied:'已复制',bad:'这段代码不对。',loaded:'已加载',sync:'已保存到你的 Claude 账号',local:'只保存在这台设备上',
nz:z=>`${z} 还没有核实过的列表`,nzS:'下面的优惠在很多城市都能用。也可以在这里找：',ask:'让 Claude 现在找',asking:'正在找，可能要一两分钟。',askE:'没有成功，试试下面的按钮。',askN:'Claude 没找到有把握的结果。',req:'下次每日更新也会查这里。',
stamp:d=>`更新于 ${d}`,old:'列表超过2天没更新，去之前请先打开页面看看。',foot:'距离是直线距离，实际走路会远一点。活动可能会变，去之前请先打开页面看看。',err:'列表没有加载成功',errS:'请检查网络，再重新打开。',close:'关闭',five:'5位数字',inst:'把小羊放到手机桌面',instI:'只要1分钟。先做这一步，羊毛才会一直留在 App 里。',instA:'像其他 App 一样打开。',instB:'安装',reqz:'请求添加这个邮编',reqm:z=>`请把邮编 ${z} 加到薅羊毛 App。`,
tba:'地址待定',tbaS:'邮件通知',steps:'怎么领',guess:'页面没有写清每一步。如果不一样，请问店员。',say:'可以直接说，或给对方看这句',farH:'值得跑一趟',farS:'湾区其他地方的免费好物',
aRow:'用邮箱登录',aRowS:'可选，防止羊毛丢失',aOk:'羊毛已保存到你的账号',aOff:'还没保存到网上，稍后会自动再试',aH:'保护好你的羊毛',aS:'用邮箱登录，不用密码。换新手机，羊毛也能找回来。',aMail:'你的邮箱',aSendB:'发验证码给我',aPriv:'我们只保存你的邮箱、邮编、喜好和羊毛，不保存街道地址。',aH2:'查看你的邮箱',aS2:e=>`验证码已发到 <b>${e}</b>。没收到？看看垃圾邮件。`,aCodeL:'验证码',aGo:'登录',aAgain:'重新发送',aOther:'换一个邮箱',aMe:'你已登录',aKeep:'在任何手机上用同一个邮箱登录，都能看到你的羊毛',aOut:'退出登录',aBye:'已退出，羊毛还在这台手机上。',aIn:'已登录，羊毛已保存。',aLater:'已登录，羊毛稍后会保存。',aSend:'正在发送...',aLook:'正在检查...',aSoon:n=>`${n} 秒后可以重新发送。`,aCode:'请输入邮件里的数字。',aWrong:'验证码不对。请用最新的邮件，或重新发送。',aWait:'次数太多，请过几分钟再试。',aNo:'现在不能新注册，请联系分享这个 App 的人。',aBad:'请检查邮箱地址。',aNet:'没有网络，请再试一次。',aFail:'邮件没有发出，请稍后再试。',
hey:n=>`${n}，你好`,pickN:n=>`为 ${n} 推荐`,woolN:n=>`${n} 的羊毛`,nameAdd:'加上你的名字',nameL:'你的名字',nameH:'你叫什么名字？',nameS:'小羊会跟你打招呼。',nameOk:'保存',
dotH:'让 ChatGPT Dot 帮你找',dotS:'它每天早上看我们的清单，有好的就告诉你。',dotB:'怎么设置',dotR:'交给我的 ChatGPT Dot',dotRS:'每天早上帮你看清单',dotL:'发给 Dot 的话',dotSt:['复制下面这段话。','打开 ChatGPT，进入你的 Dot。','粘贴并发送，让 Dot 说说它记下了什么。'],dotC:'复制这段话',dotF:'这段话里有你的邮编和喜好，没有你的名字和地址。想停止，就跟 Dot 说"停止羊毛检查"。',
dotM:(u,z,l)=>`请每天旧金山时间早上9点帮我做一次"羊毛检查"。

打开这个网页：${u}
上面是旧金山一带的免费好物。请看 "New"（新增）、"Ends soon"（快结束）和 "Next 7 days"（未来7天）。

有好的才发消息给我：从邮编 ${z} 过去方便${l?`，并且接近我喜欢的（${l}）`:''}。每次最多3个。每个都告诉我名称、地点、日期时间和限制条件。请用简体中文，地点名称保留英文。

同一个不要发两次，除非快结束了。没有好的就不用发。如果网页打不开，或者 "List updated" 的日期超过2天，告诉我一次就好。

怎么领取，就让我打开"Cutting Sheep Wool"App，搜索地点名称。

不要替我注册、预约、付款，也不要把我的名字、邮箱、电话或地址给别人。每次都要先问我。

现在请告诉我你记下了什么。`,
lookR:'换我的形象',lookH:'我的形象',lookL:['发型','发色','肤色','眼镜','衣服','衣服颜色'],lookO:[['短发','长发','马尾','丸子头','长卷发'],0,0,['不戴眼镜','戴眼镜'],['背带裤','裙子','运动装','长大衣'],0],
gB:'看看点哪里',gS:'先看图，再在手机上点一样的按钮。',gWhich:'你的屏幕底部是哪个按钮？',gName:{menu:'三条线',dots:'三个点',share:'共享按钮'},gHere:'按钮在这下面',
g1:{menu:'点网址左边的三条线',dots:'点网址右边的三个点',share:'点"共享"，方框加箭头的按钮',chrome:'点网址旁边的"共享"，方框加箭头',pad:'点顶部的"共享"，方框加箭头',app:'点三个点，一般在右上角'},g2:'点"共享"',g3:'点向下的箭头，显示更多',g4:'点"添加到主屏幕"',g4s:'往上滑，点"添加到主屏幕"',g5:'点"添加"',gShare:'共享',gMore:'更多',gAdd:'添加到主屏幕',gOk:'添加',gSaf:'在 Safari 中打开',
gSmall:'看不到按钮？点一下底部的小网址，按钮就会出来。没有向下的箭头，就往上滑列表。',gEnd:'最后在主屏幕打开小羊。',gAH:'先用 Safari 打开',gAS:'你现在在别的 App 里。只有在 Safari 里才能把小羊放到桌面。',gA2:'点"在 Safari 中打开"或"在浏览器打开"',gCopy:'复制我的链接',gCopyS:'找不到？复制链接，打开 Safari，粘贴到网址栏。',
noneQ:'核实过的列表里没有。换个短一点的词，或者用上面的 ChatGPT 找。',gptA:'用 ChatGPT 搜索',gptW:w=>`用 ChatGPT 搜“${w}”`,gptS:'只发送邮编，不发送地址。',gptB:'用 ChatGPT 搜索',gptC:'问题已复制。如果输入框是空的，粘贴就行。',
gptQ:(w,z,l)=>`请上网搜索美国邮编 ${z} 附近未来14天的免费活动和福利${w?`：${w}`:''}。${l?`我喜欢：${l}。`:''}只列真正免费的。每一项写清楚地点、日期、细则里的费用或条件，以及报名链接。请用简体中文回答。`}};
