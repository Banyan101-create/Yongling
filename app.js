{
'use strict';
/* ---------- 中文 ---------- */
const ZHM=window.__L==='zh';
const ZS={
p01:['大门','这里是永陵，前蜀开国皇帝王建（847—918）长眠之地。唐朝灭亡后，他在四川建立了前蜀。','大门好比一本书的封面，真正的故事在园内小路尽头那座青翠的土丘下面。'],
p02:['入园','眼前这条笔直的长路就是陵园的中轴线。大门、神道、墓冢，以及墓室深处的王建石像，都在这条线上。','像走进一座大殿，所有的布置都把目光引向尽头最重要的地方。'],
p03:['神道','道路两旁立着石兽与石人，仿佛在为皇帝守陵。它们大多是2001年仿唐代陵墓石刻雕成的，只有一件是原物。','如同国葬路上夹道肃立的仪仗队。'],
p04:['神道中段','两侧展厅讲述王建的生平和永陵的发现经过，主展馆在墓冢后面的大殿里。继续直行，墓门就在前方墓冢脚下。','好比博物馆的序厅：展厅先交代背景，真正的主角是土丘里的那座建筑。'],
p05:['文臣石像','高大的石雕文臣双手执笏，正是朝臣候旨的姿态。立在小亭下的那一尊是唯一的原物，距今约1100年。','像在上司门外排队等候的下属，一等就是一千年。'],
p06:['墓冢前','左侧低矮的入口通向墓冢内部。墓冢高约15米，直径约80米。','15米大约是五层楼高，80米约等于足球场长度的四分之三。'],
p07:['地宫入口','你已来到墓冢脚下。墓室就在墓冢最底部的正中央。','就像桃子里的桃核：松软的泥土中间，藏着一间坚硬的石室。'],
p08:['参观通道','这条亮着灯的通道是今天的参观路线，穿过墓冢侧面，通往原来的墓门。通道开凿于2015年。','像沿着坑道走进山腹，头顶上的泥土就是墓冢的一部分。'],
p09:['处处是拱','连这条通道也是圆拱顶。这里随处可见拱形，因为要托住沉重的泥土，拱是最简单也最结实的形状。','竖着捏鸡蛋很难捏碎，道理是一样的：弧面把压力分散开，不会集中在一点上。'],
p10:['墓门','永陵于1940年被发现，起初被认为是汉代辞赋家司马相如的“琴台”。1942年，刻有王建尊号的玉册出土，才证实这是他的陵墓。盗墓者早已来过，盗洞就在墓门左上方。','像靠一张名牌破了案：玉册起的作用，就像包裹上的标签。'],
p11:['穿过朱门','穿过布满门钉的朱红大门（今人仿原物复制），就进入了墓室。墓室分前、中、后三室，内部全长约23.4米。','23.4米，大约是两辆公交车首尾相接的长度。'],
p12:['前室','这座陵墓最特别的地方就在这里：墓室不是向下挖的，而是直接建在地面上。永陵是目前已知唯一一座墓室建在地面以上的帝王陵，建成之后才在上面堆土成冢。','别的皇帝大多挖地下室，王建却盖了一层“地面楼”，再用一座人工堆起的土山把整座建筑埋起来。'],
p13:['中室','中室是三室中最大的一间，安放着石棺床。棺床东、西、南三面雕刻着24位女伎，其中22人奏乐，2人起舞。','像一支演出到一半被定格的宫廷乐队，永远围着皇帝演奏。'],
p14:['棺床西侧','请低头看棺床的基座。这一侧的乐伎演奏排箫、笙、筝、箜篌、铜钹和鼓等乐器。学者借助它们研究十世纪宫廷乐队的面貌。','相当于一张石头做的乐队合影。1100年过去了，谁演奏什么，依然清清楚楚。'],
p18:['棺床东侧','身披铠甲的武士半身像从棺床旁的地面探出，仿佛大腿以下埋在土里，双手伸到棺床下面，像在把棺椁抬起。','一群从未把棺椁放下的抬棺人。'],
p15:['中室北端西侧','请抬头看：墓顶由一道接一道的石券组成，把墓冢的重量传到两侧的墙壁上。','像一条倒扣的船的肋骨：每一根都分担一些重量，没有哪一根需要独自承受。'],
p153:['后室：王建像','这是王建的坐像，高约86厘米，用红砂岩雕成，安放在象征御床的石床上。博物馆称它是中国陵墓中发现的唯一一尊帝王写实雕像。','相当于照相机发明之前的肖像照：工匠想刻出他真实的样子，而不是一张理想化的脸。']};
const ZR=[
['墓冢环道','这条园中小路绕墓冢底部一圈。你刚才站在建筑里面，现在走在它的外面。','像模具里的蛋糕：泥土是蛋糕，底部的石墙就是让它不散开的模具。'],
['挡土墙','阶梯状的石墙挡住墓冢的泥土，不让它滑到路上。现在看到的大多是1983年参照一小段原有石墙重建的。','像把沙子堆在箱子里：没有箱子，沙子就会摊平。'],
['墓冢','你右手边的一切都是人工堆成的：石室建好之后，再在上面堆土成冢。','像给墓室盖上了一床巨大的泥土被子。'],
['环道中途','墓冢上种着松树和其他树木，树根有助于固定泥土。','树根就像混凝土里的钢筋网，把泥土牢牢拉在一起。'],
['墓冢背面','墓室就在这座土丘正中央的下方，离你大约30到40米。','桃核在桃子里面，你正绕着桃子走。'],
['新墙与旧墙','这些石墙大多是1983年参照一小段原有石墙重建的。石料的差别能看出哪里是旧的，哪里是新的。','像一条打了补丁的牛仔裤，每一块补丁都是后来修补的痕迹。'],
['绕回来','让墓冢一直在你的右手边，小路会带你回到神道。','像绕着操场跑道走一圈。'],
['快到了','透过左侧的树木，可以看到神道旁的展厅。','像绕着环岛转了一圈，又回到入口。'],
['回到神道旁','你又回到了主路旁边。点击按钮可以重新走向墓室，也可以打开地图去任何一处。','一圈走完，回到起跑线。']];
const ZI={ani:['石兽','神道两旁排列着石兽，2001年仿唐代风格雕成。','像宫门外的石像，既显示威严，也负责守卫。'],off:['文臣石像','高大的石像立在小亭下面，亭子为它遮风挡雨。','像给古画撑一把伞，让风化来得慢一些。'],mound:['墓冢','高约15米，直径约80米，堆在墓室之上。','一座五层楼高的土山。'],board:['介绍展板','两块展板（中文、英文）概述了永陵的历史，并附有三室平面图。','就像商场里标着“您在此处”的导览图。'],doors:['朱红墓门','布满门钉的朱红大门标示着墓室的入口。它们是现代复制品，原来的木门早已朽坏。','像宫殿的正门：朱漆金钉，代表尊贵与皇权。'],how:['石券','点击查看石券如何托起墓冢的重量。','打开四步图解。']};
const ZP={'3839':['棺床南面','棺床的南端：中间是两位舞伎，两旁是弹琵琶和打拍板的乐伎，每人占一格，格间饰有花纹带。','像舞台的正面，乐队一字排开。'],
'3855':['伎乐','每一格刻一位表演者。这一长边上的十位全是乐伎，两位舞伎在南端。','像连环画，一格一位乐手。'],
'3841':['棺床一角','棺床旁可以看到一尊武士半身像，从下方托着棺床。','像把杠铃举过头顶的举重运动员。'],
'3860':['抬棺力士','武士半身像从棺床旁的地面探出，双臂上举，仿佛抬着棺椁。','一位永远不能把棺椁放下的抬棺人。'],
'3854':['伎乐石刻','刻在棺床西侧长边上的乐伎。','一场凝固的音乐会。'],
'3857':['更多乐伎','石刻布满棺床的整条长边。','一条石头做的长胶片。'],
'3849':['石缸（长明灯）','棺床北端附近放着一只大石缸，里面曾放油灯，为皇帝长明不熄。','像今天纪念碑前的长明火。'],
'3840':['棺床','从侧面看棺床：雕花的基座、石板床面，以及上面被盗扰后的残迹。','像一张底座华美、桌面却被洗劫一空的桌子。'],
'3862':['王建坐像','红砂岩雕成，高约86厘米，头戴幞头，身穿长袍，腰系玉带。博物馆认为他的面容与史书记载相符：眉骨高隆，额头宽阔。','照相机出现之前的肖像：努力刻出他真实的模样。']};
const ZHS=[['先在地面建墓室','大多数帝陵都深挖地下。永陵的工匠却先平整地面，铺好卵石地基，再在上面建造石室。它是目前已知唯一一座墓室建在地面以上的帝王陵。','像盖一栋没有地下室的房子，一楼直接坐落在地面上。'],
['用石券做顶','工匠没有用平石板封顶，而是在墓室上方砌起一道道弧形石券，从前室一直排到后室。券与券之间铺石板，室外再用十多重大型青砖紧紧包裹。','把两手指尖对顶成一座小山，从上往下压，手指不会塌，反而顶得更紧。石券也是同样的道理。'],
['堆起封土','最后，在整座建筑上堆土，形成高约15米、直径约80米的圆形墓冢。','一座五层楼高的土山，坐在墓室的屋顶上。'],
['为什么至今不塌','泥土压在每一道石券上，弧形把压力转向两侧，再往下传到厚墙和地面，石块因此越压越紧，不会掉下来。所以墓室能屹立1100多年，其间在20世纪50年代和80年代做过维修。','像车来车往的石拱桥：载重越大，石块咬合得越紧。']];
const ZQ=[['泥土很轻，没有多少重量','不对。一座15米高的土丘重达数万吨。'],['弧形石券把重量转向两侧的墙壁和地面','答对了。弧形把重量分散开，石块越压越紧，不会塌落。'],['墓顶里藏着钢梁','这里没有钢材。墓室建于918年，用的是石料和砖。']];
const ZN={
parts:{n:'他的长眠之处',o:['陵墓的中心','王建的棺椁就安放在这张石床上。他出身贫寒，从军起家，趁唐末大乱占据四川，918年以蜀国皇帝的身份去世。','墓中的一切都围绕这里布置。1942年至1943年的发掘，是中国首次对帝王陵墓进行的科学考古发掘，让我们看到了那个时代的君主究竟是怎样下葬的。'],
l:[['须弥座','棺床用红砂岩砌成，长7.45米，宽3.35米，上下各有一圈仰覆莲瓣。','这种基座原本用来承托佛像。有学者认为，它不只是放置棺椁，还寄托着王建往生净土的愿望。'],
['云龙戏珠','云龙沿棺床上沿盘绕，见于南、东、西三面，当年曾贴有金箔。','龙是皇帝的象征。王建出身贫寒，史书说他年轻时贩过私盐。刻上这些龙，等于高声宣告：我是真正的皇帝。'],
['鸾凤与莲花','乐伎之间的石板上刻着鸾凤和莲花。','它们像小舞台一样框住每一位乐伎。上有云龙，旁有鸾凤，他的棺椁就像置身于一场宫廷宴乐的中央。'],
['珉玉床面','砂岩上铺着一层浅色、似玉的石板，边缘处仍能看到露出的砂岩。','古人相信玉能使尸身不朽，所以连皇帝身下的床面也要做得像玉。'],
['三级木台','棺椁原本放在一座三级木台上，这些残块就是木台的遗迹。','木台让他高过室内的一切，就像宝座一样。'],
['鎏金铜环','看起来像生锈的铁，发掘报告的记录却是鎏金铜环。如今仍有几只留在台阶边缘。','木头朽烂，金属留存。这些铜环让人想见木台当年的华丽，也标出了它的边界。'],
['椁与棺','外椁长4.24米，内棺长3.66米，都是北端较宽。泥土中只留下了漆皮的痕迹。','层数越多，身份越高。棺内还发现了水银，可能是为了防止尸身腐坏。'],
['玉大带','玉带随他一同入棺：七方玉板加一条长长的铊尾，全都刻着龙纹。现藏四川博物院。','背面的铭文说，915年宫中失火，这块玉在火中幸存，于是他命人制成腰带。这是那个时代唯一一条能与具体帝王对应的完整玉带。'],
['随葬品','这里出土了银盒、银钵、小银猪、带银鞘的铁刀、铜镜、水晶珠和琥珀等。','手中握猪是古老的葬俗，寓意死者不空手而去。盗墓者先来过，这些只是他们漏下的。'],
['铁牛与铁猪','它们立在南端的地面上，大约就在两侧第一、第二尊力士之间。铁牛重约60公斤。','它们是用来镇墓的。这是北方的习俗，王建在北方长大，而同时期的南方墓葬中没有发现过。他是按老家的方式下葬的。'],
['长明灯','一只口径1.13米的石缸，里面发现了灯台。','封墓时本要注满灯油点燃，让皇帝永远不会身处黑暗。'],
['铁链与铁钩','请看上方：石券上垂下铁条、铁链和铁钩，出土时上面还粘着织物残片。','它们很可能用来悬挂棺椁上方的丝帐，就像皇帝生前床上的帷帐。']]},
band:{n:'他的宫廷乐队',o:['二十四伎乐','两人起舞，二十二人奏乐，乐器多达二十种。这是宫廷宴会上的音乐：中原乐曲与沿丝绸之路传来的乐声融合在一起。','王建想让自己的乐队永远相伴，却也因此为后人留下了它。没有别的石刻如此完整地呈现一支唐代风格的宫廷乐队，所以音乐史学者常以这座陵墓来推想它的原貌。'],
g:['南面','东侧','西侧'],
l:[['拍板','几片木板一端用绳系住，相互拍击，为整个乐队打拍子。','她最接近今天的指挥，所以坐在正前方，面朝墓门，衣领也比两侧的乐伎更讲究。'],
['舞伎','扬腕、弯腰、长袖低垂。学者认为她跳的是“软舞”，动作舒缓优美。','舞蹈是宫廷宴乐的重头戏，所以两位舞伎占据正面中央，就在皇帝脚下。'],
['舞伎','她与同伴姿态对称，两人仿佛正转身相对。','这一对舞伎告诉我们：这里刻的是演出进行中的一瞬，而不是一排肖像。'],
['琵琶','来自西方的弹拨乐器。她横抱琵琶，用拨子弹奏，这是唐代的弹法。今天的演奏者则竖抱。','琵琶领奏旋律，所以坐在前排。正是这样的石刻，让我们知道它从前是怎样抱着弹的。'],
['正鼓','横放在腿上演奏的鼓，是一对鼓中的一只。','它先敲，隔一位的和鼓来应。这里共有八面鼓，比一般乐队多，也许因为王建本是武将出身。'],
['齐鼓','因鼓面中央有一块圆形凸起，像肚脐，所以得名（古时“齐”与“脐”相通）。','齐鼓大多只见于古书记载，这里是少数能看到它如何演奏的地方。'],
['和鼓','一对鼓中的另一只，“和”就是应和的意思。','成对的鼓随中亚音乐传入。四川远离边塞，宫廷里却也有。'],
['笛','竹制，横吹。至今仍是人们最熟悉的中国乐器之一。','在一排鼓中间，由她吹出旋律。放到今天的音乐会上，你也能一眼认出她。'],
['觱篥','来自中亚龟兹的双簧短管，声音响亮，带鼻音，有点像粗犷的双簧管。','它在唐代宫廷很受欢迎。这里也有它，说明前蜀自视为唐朝的继承者。'],
['拍板','第二副拍板，位于长边的中间。','也许两侧的乐伎看不见前排，需要有人另外打拍子。这样的细节让人觉得，它是照着真实的乐队刻的。'],
['羯鼓','用两根鼓槌敲击，节奏急促，声音清亮。','唐玄宗亲自演奏羯鼓，称它为八音之领袖。对王建来说，它连着盛唐的荣光。'],
['鸡娄鼓与鞉牢','一人兼奏两件乐器：一手拍小圆鼓，一手在肩上摇鞉牢。','请找她举起的手里那只像拨浪鼓的乐器。工匠显然很清楚该怎么演奏。'],
['答腊鼓','鼓身短而宽，用手指敲击，不用鼓槌。','它属于龟兹乐，这支乐队的主体正是这种丝路风格的音乐。'],
['毛员鼓','只用于龟兹乐的一种鼓。','它是推断这支乐队究竟演奏什么音乐的重要线索之一。'],
['篪','一种古老的中国横吹管乐器，刻下它的时候就已经很古老了。','它代表本土的古乐传统，却与来自中亚的鼓同坐在一支乐队里。'],
['排箫','一排长短不一的管子，每管一个音。这里大部分已经残损。','又一种非常古老的中国乐声。西侧以管弦乐器为主，与东侧的鼓遥遥相对。'],
['筝','平放弹奏的长形弦乐器。','它的后代就是今天全国都有人弹的古筝。她比今天任何一位古筝演奏者都早了约1100年。'],
['小觱篥','与觱篥同类的簧管，音调更高。','同一种乐器有大小两种，说明乐队能分声部演奏，而不只是齐奏。'],
['竖箜篌','竖抱在怀中，双手弹拨，来自西亚。','这种箜篌后来在中国失传。今天复原它的人，要参考的正是这样的石刻。'],
['吹叶','只是一片树叶，衔在唇间吹响。','全场最简单的乐器，却也在皇帝的乐队里有一席之地。'],
['笙','一束竹管插在斗形底座上，能同时吹出几个音。','它为大家铺上和声，也是至今仍在使用的最古老的中国乐器之一。'],
['贝','真正的海螺，像号角一样吹响。','佛教仪式中会吹法螺，这与安放在须弥座上的棺椁正相呼应。'],
['铜钹','一对铜制的钹，其中一片正对着你，像一只盘子。','又一件来自西方的乐器。把整支乐队合起来看，就是一幅唐人与外部世界交往的地图。'],
['羯鼓','第二面羯鼓，放在小架上。','她坐在西侧的末尾。乐队从鼓声开始，也在鼓声中结束。']]},
then:{n:'918年的样子',o:['封墓那一天','这是918年墓室的复原画面：朱门敞开，棺椁上悬着丝帐，墙壁施有彩绘。如今只剩下石头。','今天看到的石室，当年并不是这样朴素：墙上有彩绘，石刻贴金，棺上垂着丝帐。'],
l:[['门额彩画','石壁先涂上一层白垩，再在门口和券额上画出花卉。'],['天青与朱红','券顶刷成天青色，券以下的墙壁施朱色。他长眠于此，头顶仍有一片天空。'],['丝帐垂棺','棺椁安放在三层木台上，上方悬挂帷幔灵帐，挂帐的铁钩至今还留在墓顶。'],['长明灯点亮','棺床后的石缸里注满灯油。人们离开时，灯仍然亮着。'],['谥宝与玉册','它们安放在后室王建像前。一千年后，正是玉册证实了墓主人的身份。'],['墓门关闭','王建于918年农历六月初一病逝，同年十一月初三安葬于此，墓门随后关闭。']]},
guard:{n:'他的守护者',o:['十二神','两侧各六尊，大腿以下没入地面，双手伸到棺床下面，仿佛正把它抬起。它们高50至63厘米，身披铠甲，当年饰有金箔。','主持发掘的冯汉骥认为，它们是古代占卜体系中的十二神，在此护卫皇帝。也有人认为是药师佛的十二神将，或者只是皇帝的侍卫。这里的名称采用冯汉骥的说法。'],
g:['东侧','西侧'],
l:[['腾蛇','东侧，从墓门数起第一尊，戴头盔。司掌火与惊恐之神。','绕过棺床时，你第一个遇见的就是他。闯入者应当在这里被吓退。'],
['朱雀','东侧第二尊，戴冠。朱雀是南方的守护神。','墓门朝南，他守的正是危险可能闯入的方向。','从南端拍摄。'],
['六合','东侧第三尊，戴头盔。性情温和，司掌和睦与约定。','王建的国家正需要他：王建死后，前蜀只延续了七年。','这一侧的群像，他站在最近那尊的后面。'],
['勾陈','东侧第四尊，戴高冠，司掌战事。','他很适合这座陵墓：王建正是以武将身份夺得天下的。'],
['青龙','东侧第五尊，戴头盔，护耳上翻。东方的守护神。','他的位置没有错：左青龙，右白虎，龙在东，虎在西，与更古老的中国墓葬一致。'],
['天一','东侧第六尊，戴尖顶冠，是十二神之首。','首领站在最里端，守着皇帝的长明灯，离王建像最近。'],
['天后','西侧，从墓门数起第一尊，头盔形似风帽。司掌后宫女眷之神。','名称是女性，形象却和其他各尊一样是武士。这也是一些学者怀疑这套定名的原因之一。'],
['太阴','西侧第二尊，蓄须，戴雕花冠，顶上有圆髻。司掌月亮与隐秘之事。','陵墓本就应当隐藏起来，有他在，再合适不过。'],
['玄武','西侧第三尊，头盔带护颈。北方的守护神，也与盗贼有关。','可惜他没能拦住盗墓者，早在考古发掘之前，这座墓就被盗过了。'],
['太常','西侧第四尊，戴雕花冠。司掌衣冠与宴饮。','他理应站在乐队旁边。有了他们，这里就是一座永不散席的宫殿。','根据冠式比对，属于推测。'],
['白虎','西侧第五尊，戴头盔。西方的守护神，也司掌兵器。','他与东侧第五位的青龙是一对，隔着棺椁遥遥相对。','这一侧一尊戴头盔的力士，俯拍。白虎目前还没有清晰的公开照片。'],
['天空','西侧第六尊，戴尖冠。司掌虚妄与欺诈之神。','他补上最后一环。十二神合在一起代表所有方位，任何一边都无法惊扰皇帝。']]}};
const ZU={'Labels':'解说','About this place':'了解这里','Read on':'继续阅读','Less':'收起','See the photo full size':'看大图','About this picture':'画面说明','Picture it.':'打个比方：','Next':'下一站','After this':'接下来','Garden path':'墓冢环道','Rejoin the walk':'回到主路线','Next stop: ':'下一站：','Back to ':'返回','Back':'上一步','Full screen':'全屏','Exit full screen':'退出全屏','Stop':'停止','Auto walk':'自动游览','Stop walking':'停止自动游览','Walk the route for me':'自动沿路线游览',
'How the arches hold the hill':'石券如何托起土山','How the arches hold up the hill':'石券如何托起整座土山','Walk the garden path round the mound':'沿环道绕墓冢一圈','Rejoin the walk to the tomb':'重新走向墓室','Back to the walk to the tomb':'返回通往墓室的路线','Wang Jian’s coffin from above':'俯瞰王建棺床','Meet the 24 musicians and dancers':'认识二十四伎乐','Meet the twelve guardians':'认识十二神',
'You are here':'你在这里','Step ':'第','Back to the tour':'返回游览','Next step':'下一步','That view did not load. Check your connection, then try again.':'这一处没有加载出来，请检查网络后重试。','That photo did not load. Check your connection, then try again.':'照片没有加载出来，请检查网络后重试。','The gate would not open':'大门没能打开','This tour needs 3D graphics (WebGL 2). Turn on hardware acceleration, or try an up-to-date browser.':'本导览需要三维图形支持（WebGL 2）。请开启硬件加速，或换用新版浏览器。','The photos could not be loaded. Check your connection and try again.':'照片加载失败，请检查网络后重试。','Try again':'重试',
'His coffin':'棺床','Short visit':'短途游览','That was the short visit. Carry on from here, or open the map to go anywhere.':'短途游览到此结束。你可以从这里继续，也可以打开地图前往任何一处。','His band':'伎乐','His guardians':'十二神','Wang Jian’s resting place':'王建长眠之处','South, the entrance':'南，墓门方向','North, his statue':'北，王建像方向','Close':'关闭','Close the platform view':'关闭棺床俯瞰图','Plan of the coffin platform from above, south on the left':'棺床俯视平面图，左侧为南','Why it matters':'为什么重要','Why it is here':'为什么在这里','Start with 1':'从第1个开始','Overview':'总览','Photo taken for this tour':'本导览自行拍摄',
'Original ground level':'原地面','Earth mound':'封土','about 15 m high':'高约15米','tomb':'墓','room':'室','tomb room':'墓室','stone floor':'石铺地面','stone arch':'石券','Walls built on the ground,':'墙建在地面上，','not in a pit':'不是挖坑建造','Walls built on the ground, not in a pit':'墙建在地面上，不是挖坑建造','weight of earth':'泥土的重量','pushed sideways':'推向两侧','and down into walls':'再向下传到墙体','Simplified, not to scale':'示意图，未按比例','Cross-section, simplified, not to scale':'剖面示意图，未按比例','Yongling Road':'永陵路','the mound':'','hall':'展厅'};
const tr=s=>ZHM&&ZU[s]!==undefined?ZU[s]:s;
const zSay=(o,k,z)=>{if(ZHM)for(const i in z){const d=o[i];k.forEach((f,n)=>{if(z[i][n]!==undefined)d[f]=z[i][n]})}};
const D2R=Math.PI/180,EYE=1.6;
const AN=t=>'<b>'+tr('Picture it.')+'</b> '+t;
const S={
p01:{k:'Stop 1 of 18',zh:'大门',en:'The main gate',p:[0,-8],arr:0.0,
 p:'This is Yongling (永陵, “Eternal Tomb”), resting place of Wang Jian (847–918). After the Tang dynasty fell, he founded the Former Shu kingdom here in Sichuan.',
 a:'The gate is the cover of a book. The real story is under the green hill at the far end of the path inside.',
 links:{p02:0.12}},
p02:{k:'Stop 2',zh:'入园',en:'Inside the gate',p:[0,4],
 p:'The long straight path ahead is the tomb’s main line. The gate, the path, the mound and the emperor’s statue deep inside all sit on it.',
 a:'An aisle in a cathedral. Everything leads your eye to the one important thing at the end.',
 links:{p01:0.07,p03:0.57},hot:[{u:.41,v:.5,info:'ani'},{u:.7,v:.5,info:'ani'}]},
p03:{k:'Stop 3',zh:'神道',en:'The spirit road',p:[0,14],
 p:'Stone animals and figures line both sides of the path, as if standing guard for the emperor. Most were carved in 2001 to copy Tang-style tombs; only one is original.',
 a:'An honour guard lining the route at a state funeral.',
 links:{p02:0.812,p04:0.312},hot:[{u:.08,v:.5,info:'ani'},{u:.575,v:.5,info:'ani'}]},
p04:{k:'Stop 4',zh:'神道',en:'Halfway along',p:[0,24],
 p:'The halls on both sides tell the story of Wang Jian and how his tomb was found. The main museum is in the big hall behind the mound. Keep going straight: the tomb door is just ahead, at the foot of the mound.',
 a:'A museum foyer. The halls set the scene; the main exhibit is the building in the hill.',
 links:{p03:0.806,p05:0.306},hot:[{u:.56,v:.52,info:'ani'},{u:.225,v:.5,info:'off'}]},
p05:{k:'Stop 5',zh:'文臣像',en:'Stone officials',p:[0,34],
 p:'Tall stone officials hold tablets in both hands, the pose of a courtier waiting for orders. The one under the little roof is the only original, about 1,100 years old.',
 a:'Staff lined up outside a boss’s office, still waiting a thousand years later.',
 links:{p04:0.568,p06:0.068},hot:[{u:.19,v:.53,info:'off'},{u:.94,v:.53,info:'off'}],ring:true},
p06:{k:'Stop 6',zh:'陵前',en:'In front of the mound',p:[0,42],
 p:'The low entrance on the left leads into the mound. The mound is about 15 m high and about 80 m across.',
 a:'15 m is about a five-storey building. 80 m across is roughly three-quarters of a football pitch.',
 links:{p05:0.56,p07:0.06},hot:[{u:.08,v:.42,info:'mound'}],ring:true},
p07:{k:'Stop 7',zh:'地宫入口',en:'The way in',p:[0,48],
 p:'You’re at the foot of the mound. The tomb rooms sit at the very bottom of it, right in the middle.',
 a:'The stone inside a peach: a hard room hidden in the middle of soft earth.',
 links:{p06:0.479,p08:0.055},ring:true},
p08:{k:'Stop 8',zh:'通道',en:'The passage',p:[0,55],
 p:'This lit passage is today’s visitor route through the side of the mound to the original tomb door. It was dug in 2015.',
 a:'Walking into a hill through a tunnel, like a mine. The soil above you is part of the mound.',
 links:{p07:0.631,p09:0.13}},
p09:{k:'Stop 9',zh:'通道',en:'Arches everywhere',p:[0,64],
 p:'Even this passage has a rounded roof. Arches turn up everywhere here because they are the strongest simple shape for holding up heavy earth.',
 a:'An egg is hard to crush end-on for the same reason. The curve spreads the push around instead of letting it snap the middle.',
 links:{p08:0.507,p10:0.972},hot:[{u:.045,v:.4,info:'how'}]},
p10:{k:'Stop 10',zh:'墓门',en:'The tomb door',p:[0,71],
 p:'The tomb was found in 1940 and was first thought to be the “lute platform” of the Han poet Sima Xiangru. Then, in 1942, jade books carrying his imperial title were dug up, proving it was Wang Jian’s. Robbers had got in long before, through a hole dug down just above and to the left of the door.',
 a:'A mystery solved by a name tag: the jade book did what a label on a parcel does.',
 links:{p09:0.553,p11:0.053},hot:[{u:.28,v:.52,info:'board'},{u:.84,v:.52,info:'board'}]},
p11:{k:'Stop 11',zh:'墓门',en:'Through the red doors',p:[0,74],
 p:'Past the studded red doors (a modern copy of the originals) you enter the tomb itself: three rooms in a row, front, middle and rear, about 23.4 m long inside.',
 a:'23.4 m is about two city buses parked end to end.',
 links:{p10:0.627,p12:0.127},hot:[{u:.36,v:.5,info:'doors'}]},
p12:{k:'Stop 12',zh:'前室',en:'Front room',p:[0,78],
 p:'Here is the key idea of this tomb: these rooms were built on the ground, not dug down. Yongling is the only known emperor’s tomb with its chamber above ground. The earth was piled on top afterwards.',
 a:'Most emperors dug a basement. Wang Jian built a ground floor, then buried the whole building under a man-made hill.',
 links:{p11:0.566,p13:0.066},hot:[{u:.55,v:.17,info:'how'}],how:true},
p13:{k:'Stop 13',zh:'中室',en:'Middle room',p:[0,82],
 p:'The middle room is the biggest. It holds the stone coffin platform. Its east, west and south sides are carved with 24 women performers: 22 musicians and 2 dancers.',
 a:'A palace band frozen mid-performance, playing around the emperor forever.',
 links:{p12:0.492,p14:0.992,p18:0.076},hot:[{u:.94,v:.72,ph:'3839'},{u:.5,v:.18,info:'how'}],how:true},
p14:{k:'Stop 14',zh:'中室西侧',en:'West side of the platform',p:[-2.6,86],
 p:'Look down at the base of the platform. On this side the musicians play pan-pipes, a mouth-organ, a zither, a harp, cymbals and a drum. Historians use them to study what a 10th-century palace band looked like.',
 a:'A photo of a band, but in stone. 1,100 years later we can still see who played what.',
 links:{p13:0.071,p15:0.571},hot:[{u:.79,v:.73,ph:'3855'},{u:.9,v:.76,ph:'3841'}]},
p18:{k:'Stop 15',zh:'中室东侧',en:'East side of the platform',p:[2.6,86],
 p:'Half-figures of armoured warriors rise from the floor beside the platform, as if buried to the thigh, with their hands under it as if lifting the coffin.',
 a:'Pallbearers who never put the coffin down.',
 links:{p13:0.072,p153:0.572},hot:[{u:.31,v:.8,ph:'3860'},{u:.42,v:.74,ph:'3854'},{u:.37,v:.7,ph:'3840'}]},
p15:{k:'Stop 16',zh:'中室西侧',en:'North end, west',p:[-2.6,93],
 p:'Look up: the ceiling is a long row of stone arches, one after another. They carry the weight of the mound down into the side walls.',
 a:'The ribs of an upside-down boat. Each rib shares the load, so no single one has to hold it all.',
 links:{p14:0.346,p153:0.87},hot:[{u:.12,v:.75,ph:'3857'},{u:.3,v:.16,info:'how'}],how:true},
p153:{k:'Stop 18 of 18',zh:'后室',en:'Rear room: Wang Jian',p:[0,99],
 p:'The seated statue of Wang Jian, about 86 cm tall, carved from red sandstone. It sits on a stone bed that stands for the emperor’s own bed. The museum calls it the only true-to-life portrait of an emperor found in a Chinese tomb.',
 a:'A portrait photo before cameras: carvers tried to show what he really looked like, not an idealised face.',
 face:.555,links:{p15:0.064,p18:0.888},hot:[{u:.555,v:.6,ph:'3862'},{u:.975,v:.66,ph:'3849'}]}
};
const RING=['p192','p20','p21','p22','p24','p26','p27','p28','p29'];
const RL={p192:{p20:0.075},p20:{p192:0.001,p21:0.567},p21:{p20:0.549,p22:0},p22:{p21:.78,p24:.32},p24:{p22:.02,p26:.6},p26:{p24:0.535,p27:0.035},p27:{p26:0.564,p28:0.034},p28:{p27:.17,p29:0.73},p29:{p28:0.804}};
const RT=[
 ['墓冢环道','Path round the mound','This garden path loops round the base of the mound. You are walking around the outside of the building you just stood inside.','A cake in a tin: the soil is the cake, and the stone walls at the bottom are the tin that keeps it in shape.'],
 ['挡土墙','Retaining walls','The stepped stone walls hold back the earth of the mound so it doesn’t slide onto the path. Most of what you see was rebuilt in 1983, copying a short original stretch.','Stacking sand against a box: without the box, the sand spreads flat.'],
 ['墓冢','The mound','Everything on your right is man-made: earth heaped over the stone rooms after they were finished.','A giant blanket of soil tucked over the tomb.'],
 ['墓冢环道','Halfway round','Pines and other trees have been planted on the mound. Their roots help hold the soil together.','The roots work like steel mesh in concrete, tying the earth together.'],
 ['墓冢','Behind the mound','The tomb chamber is right under the middle of this hill, about 30–40 m from where you stand.','A pit inside a peach. You are walking round the fruit.'],
 ['挡土墙','Old and new walls','Most of these walls were rebuilt in 1983, copying a short original stretch. Differences in the stone show old and new work.','A patched pair of jeans: each patch shows a later fix.'],
 ['墓冢环道','Coming round','Keep the mound on your right. The path brings you back towards the spirit road.','Walking a lap of a running track around the infield.'],
 ['墓冢环道','Nearly back','Through the trees on the left are the exhibition halls beside the spirit road.','Coming back round to the start of a roundabout.'],
 ['神道旁','Back by the spirit road','You’re back beside the main path. Use the button to rejoin the walk to the tomb, or the map to jump anywhere.','The end of a lap: back at the start line.']];
if(ZHM){for(const k in ZS)S[k]&&([S[k].en,S[k].p,S[k].a]=ZS[k]);RT.forEach((r,i)=>[r[1],r[2],r[3]]=ZR[i])}
RING.forEach((id,i)=>{const ang=(215+i*36.25)*D2R;S[id]={face:id==='p29'?.3:undefined,k:'Garden path '+(i+1)+' of 9',zh:RT[i][0],en:RT[i][1],p:[Math.sin(ang)*45,90+Math.cos(ang)*45],
 p:RT[i][2],a:RT[i][3],links:RL[id],ringStop:true}});
// fix text (p was overwritten above for main stops)
const MAIN=['p01','p02','p03','p04','p05','p06','p07','p08','p09','p10','p11','p12','p13','p18','p14','p15','p153'];
const INFO={
 ani:['石兽','Stone animals','Stone beasts line both sides of the spirit road. They were carved in 2001 in the Tang style.','Statues outside a palace gate, there to show power and keep watch.'],
 off:['石像','Stone official','A tall stone figure stands under a little shelter that protects it from rain.','An umbrella over an old painting: the shelter slows down weathering.'],
 mound:['墓冢','The mound','About 15 m high and about 80 m across, heaped over the tomb rooms.','A five-storey building of soil.'],
 board:['展板','Introduction boards','The two boards (Chinese and English) summarise the tomb’s history and show a plan of the three rooms.','The “you are here” map at a shopping centre.'],
 doors:['墓门','Red doors','Big studded red doors mark the way into the tomb rooms. They are modern copies; the wooden originals rotted away.','A palace front door: red with gold studs meant important and imperial.'],
 how:['石券','The arches','Tap to see how the arches carry the weight of the mound.','Opens the 4-step explainer.']};
const PH={
 '3839':['南面伎乐','South face of the platform','The south end of the coffin platform: two dancers in the middle, with a pipa player and a clapper player, in panels between bands of flowers.','A stage front with the band in a row.'],
 '3855':['伎乐','Musicians','Each panel shows one performer. On this long side all ten play instruments; the two dancers are at the south end.','Frames of a comic strip, each with one band member.'],
 '3841':['抬棺力士','Corner of the platform','Beside the platform you can see a warrior half-figure bracing it from below.','A weightlifter holding a bar over his head.'],
 '3860':['抬棺力士','Warrior figure','A warrior half-figure rises from the floor beside the platform, arms raised as if carrying the coffin.','A pallbearer who never gets to put it down.'],
 '3854':['伎乐','Carved panels','Musicians carved into the long west side of the platform.','A frozen concert.'],
 '3857':['伎乐','More musicians','The carvings run the full length of the platform.','A long film strip in stone.'],
 '3849':['石缸（长明灯）','Lamp vat','A big stone vat stands near the north end of the platform. It once held an oil lamp kept burning for the emperor.','An eternal flame, like the ones at war memorials today.'],
 '3840':['棺床','The coffin platform','The platform from the side: carved base, stone top slab, and the robbed, broken remains on top.','A table with an ornate base whose top has been ransacked.'],
 '3862':['王建像','Statue of Wang Jian','Red sandstone, about 86 cm tall: cap, long robe, jade belt. The museum says its face matches the way old histories describe him: high brows, broad forehead.','A portrait before photography: an attempt at what he really looked like.'],
 wj:['王建像','Statue of Wang Jian','Red sandstone, about 86 cm tall: cap, long robe, jade belt. The museum says its face matches the way old histories describe him: high brows, broad forehead.','A portrait before photography: an attempt at what he really looked like.']};
if(ZHM){for(const k in ZI)[INFO[k][1],INFO[k][2],INFO[k][3]]=ZI[k];ZP.wj=ZP['3862'];for(const k in ZP)[PH[k][1],PH[k][2],PH[k][3]]=ZP[k]}

/* positions (separate from text) */
const POS={p01:[0,-8],p02:[0,4],p03:[0,14],p04:[0,24],p05:[0,34],p06:[0,42],p07:[0,48],p08:[0,56],p09:[0,64],p10:[0,71],p11:[0,74],p12:[0,78],p13:[0,82],p14:[-2.6,86],p18:[2.6,86],p15:[-2.6,93],p153:[0,99]};
RING.forEach((id,i)=>{const ang=(215+i*36.25)*D2R;POS[id]=[Math.sin(ang)*45,88+Math.cos(ang)*45]});
const ALL=MAIN.concat(RING);
/* estimate which u points "up the map" for each spot, from its links */
ALL.forEach(id=>{const s=S[id];let sx=0,sy=0;for(const t in s.links){const a=POS[id],b=POS[t];const br=Math.atan2(b[0]-a[0],b[1]-a[1])/D2R;const un=(s.links[t]-br/360)*2*Math.PI;sx+=Math.cos(un);sy+=Math.sin(un)}
 s.uN=((Math.atan2(sy,sx)/(2*Math.PI))%1+1)%1;});


const TUN=['p08','p09'],TOMB=['p10','p11','p12','p13','p14','p15','p153','p18'];
function env(id){if(TUN.includes(id))return{R:1.7,H:1.5,D:3.2};if(id==='p10')return{R:2.4,H:2.6,D:2.6};if(TOMB.includes(id))return{R:3.1,H:3.4,D:2.8};if(RING.includes(id))return{R:9,H:0,D:5.5};return{R:15,H:0,D:7}}
const $=i=>document.getElementById(i),clamp01=t=>Math.max(0,Math.min(1,t)),smooth=t=>t*t*(3-2*t),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function uAt(y,a){return(((.75+(y+a)/360)%1)+1)%1}
function yawOf(u,a){return(u-.75)*360-a}
function adiff(a,b){return((b-a)%360+540)%360-180}
const inside=id=>TOMB.includes(id)||TUN.includes(id);
const startId=(location.hash||'').slice(1),first=S[startId]?startId:'p01';
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,isPh=()=>innerWidth<=700;
const small=Math.min(screen.width,screen.height)<=700||(navigator.deviceMemory||8)<=4;
const anims=new Set(),animate=f=>{anims.add(f)};
/* ---------- renderer: WebGL2 by hand, nothing to download ---------- */
const canvas=$('c');
function fatal(t,p){if(!document.querySelector('.err'))document.body.insertAdjacentHTML('beforeend','<div class="err" role="alert"><b>'+tr(t)+'</b><p>'+tr(p)+'</p><button onclick="location.reload()">'+tr('Try again')+'</button></div>')}
const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance',desynchronized:false});
if(!gl){fatal('The gate would not open','This tour needs 3D graphics (WebGL 2). Turn on hardware acceleration, or try an up-to-date browser.');throw new Error('no webgl2')}
let P={},ANI=null,anisoMax=1;
const VS=`#version 300 es
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}`;
function prog(vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h)}gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost()){const l=gl.getAttachedShaders(p).map(h=>gl.getShaderInfoLog(h)).join('\n')+gl.getProgramInfoLog(p);throw new Error(l)}
 const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i),k=a.name.replace('[0]','');u[k]=gl.getUniformLocation(p,a.name)}return{p,u}}
const PANO=`#version 300 es
precision highp float;precision highp int;
uniform sampler2D tA,tB;uniform mat3 M;uniform vec4 pj;uniform vec2 res;uniform float hq,rA,rB,mixv;uniform vec3 cam,cB;uniform vec4 eA,eB;out vec4 O;
const float PI=3.14159265359;
/* walk by moving inside a simple room (floor, round wall, ceiling) that carries the photo */
vec3 proxy(vec3 o,vec3 d,vec4 e){if(dot(o,o)<1e-6)return d;float t=-1.;
 if(d.y<-1e-4){float tf=(-e.z-o.y)/d.y;vec3 h=o+d*tf;if(dot(h.xz,h.xz)<e.x*e.x)t=tf;}
 if(t<0.){float a=dot(d.xz,d.xz);
  if(a>1e-6){float b=dot(o.xz,d.xz),c=dot(o.xz,o.xz)-e.x*e.x;t=(-b+sqrt(max(b*b-a*c,0.)))/a;float hy=o.y+d.y*t;if(e.y>0.&&hy>e.y&&d.y>1e-4)t=(e.y-o.y)/d.y;}
  else t=d.y>0.?(e.y>0.?(e.y-o.y)/d.y:1e4):(-e.z-o.y)/d.y;}
 return normalize(o+d*t);}
vec3 tx(sampler2D t,ivec2 p,ivec2 s){return texelFetch(t,ivec2((p.x%s.x+s.x)%s.x,clamp(p.y,0,s.y-1)),0).rgb;}
float lu(vec3 c){return c.g+.5*(c.r+c.b);}
void dirSet(inout vec2 dir,inout float len,float w,float a,float b,float c,float d,float e){
 float dx=d-b,lx=max(abs(d-c),abs(c-b));lx=clamp(abs(dx)/max(lx,1e-5),0.,1.);float dy=e-a,ly=max(abs(e-c),abs(c-a));ly=clamp(abs(dy)/max(ly,1e-5),0.,1.);dir+=vec2(dx,dy)*w;len+=(lx*lx+ly*ly)*w;}
void tap(inout vec3 ac,inout float aw,vec2 off,vec2 dir,vec2 l2,float lob,float clp,vec3 c){
 vec2 v=vec2(dot(off,dir),dot(off,vec2(-dir.y,dir.x)))*l2;float d2=min(dot(v,v),clp);float wb=.4*d2-1.,wa=lob*d2-1.;wb*=wb;wa*=wa;wb=1.5625*wb-.5625;float w=wb*wa;ac+=c*w;aw+=w;}
/* edge-adaptive upscaling (the idea behind AMD FSR 1): the filter turns to follow each edge, so carving and tile lines stay crisp instead of stair-stepped. It only uses pixels that are in the photo. */
vec3 crisp(sampler2D t,vec2 uv,ivec2 s){vec2 pp=uv*vec2(s)-.5,fp=floor(pp);pp-=fp;ivec2 q=ivec2(fp);
 vec3 b=tx(t,q+ivec2(0,-1),s),c=tx(t,q+ivec2(1,-1),s),e=tx(t,q+ivec2(-1,0),s),f=tx(t,q,s),g=tx(t,q+ivec2(1,0),s),h=tx(t,q+ivec2(2,0),s),i=tx(t,q+ivec2(-1,1),s),j=tx(t,q+ivec2(0,1),s),k=tx(t,q+ivec2(1,1),s),l=tx(t,q+ivec2(2,1),s),n=tx(t,q+ivec2(0,2),s),o=tx(t,q+ivec2(1,2),s);
 float bL=lu(b),cL=lu(c),eL=lu(e),fL=lu(f),gL=lu(g),hL=lu(h),iL=lu(i),jL=lu(j),kL=lu(k),lL=lu(l),nL=lu(n),oL=lu(o);
 vec2 dir=vec2(0.);float len=0.;
 dirSet(dir,len,(1.-pp.x)*(1.-pp.y),bL,eL,fL,gL,jL);dirSet(dir,len,pp.x*(1.-pp.y),cL,fL,gL,hL,kL);dirSet(dir,len,(1.-pp.x)*pp.y,fL,iL,jL,kL,nL);dirSet(dir,len,pp.x*pp.y,gL,jL,kL,lL,oL);
 float dr=dot(dir,dir);dir=dr<3e-5?vec2(1.,0.):dir*inversesqrt(dr);len=len*.5;len*=len;
 float st=1./max(abs(dir.x),abs(dir.y));vec2 l2=vec2(1.+(st-1.)*len,1.-.5*len);float lob=.5-.29*len,clp=1./lob;
 vec3 ac=vec3(0.);float aw=0.;
 tap(ac,aw,vec2(0.,-1.)-pp,dir,l2,lob,clp,b);tap(ac,aw,vec2(1.,-1.)-pp,dir,l2,lob,clp,c);tap(ac,aw,vec2(-1.,1.)-pp,dir,l2,lob,clp,i);tap(ac,aw,vec2(0.,1.)-pp,dir,l2,lob,clp,j);tap(ac,aw,-pp,dir,l2,lob,clp,f);tap(ac,aw,vec2(-1.,0.)-pp,dir,l2,lob,clp,e);
 tap(ac,aw,vec2(1.,1.)-pp,dir,l2,lob,clp,k);tap(ac,aw,vec2(2.,1.)-pp,dir,l2,lob,clp,l);tap(ac,aw,vec2(2.,0.)-pp,dir,l2,lob,clp,h);tap(ac,aw,vec2(1.,0.)-pp,dir,l2,lob,clp,g);tap(ac,aw,vec2(1.,2.)-pp,dir,l2,lob,clp,o);tap(ac,aw,vec2(0.,2.)-pp,dir,l2,lob,clp,n);
 return clamp(ac/aw,min(min(f,g),min(j,k)),max(max(f,g),max(j,k)));}
/* on the move: a smooth curve through 16 pixels in five fetches, so enlarged edges stay clean lines instead of little steps */
vec3 fluid(sampler2D t,vec2 uv,vec2 z){vec2 p=uv*z-.5,f=fract(p),b=p-f+.5;vec2 f2=f*f,f3=f2*f;
 vec2 w0=-.4*f3+.8*f2-.4*f,w1=1.6*f3-2.6*f2+1.,w2=-1.6*f3+2.2*f2+.4*f,w3=.4*f3-.4*f2;w0+=.03*(1.-f);w3+=.03*f;w1-=.03*(1.-f);w2-=.03*f;
 vec2 g=w1+w2,m=(b+w2/g)/z,l=(b-1.)/z,h=(b+2.)/z;
 vec4 c=vec4(textureLod(t,m,0.).rgb,1.)*(g.x*g.y)+vec4(textureLod(t,vec2(m.x,l.y),0.).rgb,1.)*(g.x*w0.y)+vec4(textureLod(t,vec2(l.x,m.y),0.).rgb,1.)*(w0.x*g.y)+vec4(textureLod(t,vec2(h.x,m.y),0.).rgb,1.)*(w3.x*g.y)+vec4(textureLod(t,vec2(m.x,h.y),0.).rgb,1.)*(g.x*w3.y);return max(c.rgb/c.a,0.);}
vec3 look(sampler2D t,vec3 v,float r){vec2 uv=vec2(.75+(atan(v.x,-v.z)+r)/(2.*PI),.5-asin(clamp(v.y,-1.,1.))/PI);
 vec2 dx=dFdx(uv),dy=dFdy(uv);dx.x-=round(dx.x);dy.x-=round(dy.x);ivec2 s=textureSize(t,0);
 float m=max(length(dx*vec2(s)),length(dy*vec2(s))),near=1.-smoothstep(.8,1.1,m),w=hq*near;
 vec3 c=vec3(0.);if(w<.999){if(near<.999)c=textureGrad(t,uv,dx,dy).rgb;if(near>.001)c=mix(c,fluid(t,uv,vec2(s)),near);}if(w>.001)c=mix(c,crisp(t,vec2(fract(uv.x),uv.y),s),w);return c;}
void main(){vec2 n=gl_FragCoord.xy/res*2.-1.;vec3 d=normalize(M*vec3((n.x+pj.y)*pj.x,(n.y+pj.w)*pj.z,-1.));
 vec3 a=look(tA,proxy(cam,d,eA),rA);if(mixv>.001)a=mix(a,look(tB,proxy(cam-cB,d,eB),rB),mixv);O=vec4(a,1.);}`;
/* the first step: the gate is a flat wall with an open doorway. You walk up to it and through, and the garden is there in the arch all the way */
const PORT=PANO.slice(0,PANO.indexOf('void main')).replace('if(near>.001)c=mix(c,fluid(t,uv,vec2(s)),near);','if(near>.001){float q=clamp(-log2(max(m,.02))-1.4,0.,1.6);vec3 f=fluid(t,uv,vec2(s));if(q>.01){vec2 z=vec2(s)*.25;vec2 e=.5/z;vec3 g=(textureLod(t,uv+vec2(e.x,e.y)*.5,1.+q*.5).rgb+textureLod(t,uv+vec2(-e.x,e.y)*.5,1.+q*.5).rgb+textureLod(t,uv+vec2(e.x,-e.y)*.5,1.+q*.5).rgb+textureLod(t,uv-e*.5,1.+q*.5).rgb)*.25;f=mix(f,g,min(1.,q));}c=mix(c,f,near);}')+`uniform vec4 wl,dr;uniform float eye,fd;
vec3 far(vec3 o,vec3 d,float R){float t=1e4;if(d.y<-1e-4)t=(-eye-o.y)/d.y;float a=dot(d.xz,d.xz),b=dot(o.xz,d.xz),c=dot(o.xz,o.xz)-R*R;if(a>1e-6)t=min(t,(-b+sqrt(max(b*b-a*c,0.)))/a);return normalize(o+d*t);}
void main(){vec2 n=gl_FragCoord.xy/res*2.-1.;vec3 d=normalize(M*vec3((n.x+pj.y)*pj.x,(n.y+pj.w)*pj.z,-1.));
 float gap=wl.z-dot(wl.xy,cam.xz),nd=dot(wl.xy,d.xz),k=0.;vec3 a=vec3(0.);
 if(gap>0.){float tw=nd>1e-4?gap/nd:1e5,tg=d.y<-1e-4?(-eye-cam.y)/d.y:1e5;vec3 p;
  if(tw<min(tg,400.)){p=cam+d*tw;vec2 q=vec2(dot(p.xz-dr.xy,vec2(-wl.y,wl.x)),p.y+eye);float hs=dr.w-dr.z*.78,e=q.y<hs?dr.z-abs(q.x):(1.-length(vec2(q.x/dr.z,(q.y-hs)/(dr.w-hs))))*dr.z;e=min(e,q.y-.02);k=smoothstep(-.03,.07,e)*fd;}
  else p=tg<400.?cam+d*tg:d*400.;
  if(k<.999)a=look(tA,normalize(p),rA);
 }else k=1.;
 if(k>.001)a=mix(a,look(tB,far(cam-cB,d,24.),rB),k);O=vec4(a,1.);}`;
/* round the platform: both photos are laid on the measured room (walls, vault, floor and coffin platform, in metres) and seen from one moving spot.
   Every photo was slightly bent by the panorama app; its bend is measured, and let out while you walk, so you start and end on the untouched picture */
const HALL=PANO.slice(0,PANO.indexOf('void main'))+`uniform vec4 g;uniform vec3 c,oA,oB;uniform vec2 dl;uniform mat3 RA,RB;uniform float hA[7],hB[7];uniform vec4 nA,nB;uniform float s,ey;
void bend(float t,float h[7],out float w,out float dw){float a=cos(t),b=sin(t),a2=a*a-b*b,b2=2.*a*b,a3=a2*a-b2*b,b3=b2*a+a2*b;w=h[1]*a+h[2]*b+h[3]*a2+h[4]*b2+h[5]*a3+h[6]*b3;dw=-h[1]*b+h[2]*a-2.*h[3]*b2+2.*h[4]*a2-3.*h[5]*b3+3.*h[6]*a3;}
vec3 pick(vec3 q,mat3 R,float h[7],vec4 n){float r=length(q);q/=r;float yp=atan(q.x,q.z),l0=asin(clamp(q.y,-1.,1.));vec3 e=q*R;float y2=atan(e.x,e.z),t=y2-h[0],w,dw;for(int i=0;i<6;i++){bend(t,h,w,dw);t-=(t+h[0]+w-y2)/max(1.+dw,.35);}
 t+=n.w;float y0=yp-n.x+n.y,d=t-y0;d-=2.*PI*floor(d/(2.*PI)+.5);float y=y0+d*n.z,l=mix(l0,asin(clamp(e.y,-1.,1.)),n.z),a=y-1.5*PI;return vec3(cos(l)*sin(a),sin(l),-cos(l)*cos(a));}
void main(){vec2 n=gl_FragCoord.xy/res*2.-1.;vec3 v=normalize(M*vec3((n.x+pj.y)*pj.x,(n.y+pj.w)*pj.z,-1.));vec3 d=vec3(v.x*dl.x-v.z*dl.y,v.y,-v.z*dl.x-v.x*dl.y);float t=60.,k;
 if(d.y<0.){k=-c.y/d.y;t=min(t,k);k=(.89-c.y)/d.y;vec2 q=c.xz+k*d.xz;if(k>.02&&abs(q.x)<1.735&&q.y>-.06&&q.y<7.51)t=min(t,k);}
 {k=((d.x>0.?3.05:-3.05)-c.x)/d.x;if(k>0.&&c.y+k*d.y<g.x)t=min(t,k);}
 {float b=g.y-g.x,yy=c.y-g.x,A=d.x*d.x/9.3025+d.y*d.y/(b*b),B=c.x*d.x/9.3025+yy*d.y/(b*b),C=c.x*c.x/9.3025+yy*yy/(b*b)-1.,D=B*B-A*C;if(D>0.){k=(-B+sqrt(D))/max(A,1e-6);if(k>0.&&c.y+k*d.y>=g.x)t=min(t,k);}}
 if(d.z>0.)t=min(t,(g.z-c.z)/d.z);else t=min(t,(g.w-c.z)/d.z);
 if(d.z>1e-4){k=-c.z/d.z;vec3 q=c+k*d;if(k>.02&&abs(q.x)<1.675&&q.y<.89&&q.y>0.)t=min(t,k);}else if(d.z<-1e-4){k=(7.45-c.z)/d.z;vec3 q=c+k*d;if(k>.02&&abs(q.x)<1.675&&q.y<.89&&q.y>0.)t=min(t,k);}
 if(abs(d.x)>1e-4){k=((d.x<0.?1.675:-1.675)-c.x)/d.x;vec3 q=c+k*d;if(k>.02&&q.y<.89&&q.y>0.&&q.z>0.&&q.z<7.45)t=min(t,k);}
 vec3 X=c+d*t,qa=X-oA,qb=X-oB;float m=smoothstep(.08,.92,(s-.5)*1.9+.5+.42*clamp(log(length(qa)/length(qb)),-1.2,1.2)*sin(PI*s));vec3 a=vec3(0.);
 vec3 va=pick(qa,RA,hA,nA),vb=pick(qb,RB,hB,nB);if(m<.996)a=look(tA,va,0.);if(m>.004)a=mix(a,look(tB,vb,0.),m);O=vec4(a,1.);}`;
/* room: vault springs, crown, north wall, and where the way south ends. photos: x, z, then how each is turned and bent */
const HG=[3.431, 7.086, 21.208, -14],HP={"p13":[-0.3696,-1.1752,-0.32,-0.0002,-0.0,0.3433,0.2687,0.1351,-0.128,-0.1042,-0.0175],"p14":[-2.2316,0.6828,-3.729,0.0001,-0.0001,-0.1237,-0.0379,0.0961,-0.1931,0.1313,-0.053],"p18":[1.7187,0.2637,-3.5838,0.0001,0.0001,-0.1427,0.0714,0.1963,-0.0937,0.1777,-0.033],"p15":[-2.8068,6.3019,-5.3318,-0.0,0.0,0.1147,-0.2924,-0.2265,0.1706,0.1445,-0.1092],"p153":[-0.8866,12.0206,-3.3858,0.0001,0.0001,0.071,-0.4126,0.1467,-0.1404,-0.0675,0.0903]};
/* which way you look, small trims in degrees, a stop you pass on the way, and the bends of your path (x, z) */
const HWK={'p13>p14':{},'p13>p18':{},'p14>p18':{mid:'p13',c:[[-1.7,-1.9],[1.2,-1.9]]},'p18>p14':{mid:'p13',c:[[1.2,-1.9],[-1.7,-1.9]]},'p14>p13':{T:180},'p18>p13':{T:180,ta:6},'p18>p153':{c:[[2.35,6.5],[2.35,11]]},'p153>p18':{T:180,c:[[2.35,11],[2.35,6.5]]}};
function hallWalk(a,b){const w=HWK[a+'>'+b];if(!w)return null;const T=(w.T||0)*D2R,one=(id,tr)=>{const p=HP[id],cp=Math.cos(p[3]),sp=Math.sin(p[3]),cr=Math.cos(p[4]),sr=Math.sin(p[4]),W=t=>p[5]*Math.cos(t)+p[6]*Math.sin(t)+p[7]*Math.cos(2*t)+p[8]*Math.sin(2*t)+p[9]*Math.cos(3*t)+p[10]*Math.sin(3*t);
  const R=[cr,cp*sr,sp*sr,-sr,cp*cr,sp*cr,0,-sp,cp],q=[Math.sin(T),0,Math.cos(T)],e=[q[0]*R[0]+q[2]*R[2],0,q[0]*R[6]+q[2]*R[8]],y2=Math.atan2(e[0],e[2]);let t=y2-p[2];for(let i=0;i<40;i++)t=t*.5+(y2-p[2]-W(t))*.5;
  return{o:[p[0],1.6,p[1]],R,h:[p[2],...p.slice(5)],n:t+tr*D2R,tr:tr*D2R}};
 const A=one(a,w.ta||0),B=one(b,w.tb||0),o=A.o,e=B.o,c=w.c,h={A,B,T,Ta:T,Tb:T,s:0,uA:A.n/2/Math.PI,uB:B.n/2/Math.PI,ps:0,at(s){const r=1-s;return c?[0,2].map((k,i)=>r*r*r*o[k]+3*r*r*s*c[0][i]+3*r*s*s*c[1][i]+s*s*s*e[k]).flatMap((q,i)=>i?[1.6,q]:[q]):[o[0]+(e[0]-o[0])*s,1.6,o[2]+(e[2]-o[2])*s]}};
 h.L=0;for(let i=1,p=h.at(0);i<=20;i++){const q=h.at(i/20);h.L+=Math.hypot(q[0]-p[0],q[2]-p[2]);p=q}if(w.mid){const p=T_(w.mid);if(p){h.mid=w.mid;h.C=one(w.mid,0)}else return null}return h}
const T_=id=>{const q=st(id);return q.pl&&q.pl.has?q.pl:null};
/* down the ramp, in at the door, out of the passage: a flat wall ahead, measured from both photos, with its real opening. What lies beyond is only ever seen through it */
const FRONT=PANO.slice(0,PANO.indexOf('void main'))+`uniform vec3 c,oB,ra,rb;uniform vec4 hole;uniform vec2 dl,nn,wz;uniform float s,fd,ar;
vec3 at(vec3 q,float n){float a=atan(q.x,q.z)+n-1.5*PI,h=length(q.xz);return vec3(h*sin(a),q.y,-h*cos(a))/length(q);}
float room(vec3 o,vec3 d,vec3 r,float sl){float t=60.,k;k=(-1.6-o.y+sl*o.z)/min(d.y-sl*d.z,-1e-5);if(k>0.)t=min(t,k);k=((d.x>0.?r.x:-r.x)-o.x)/(abs(d.x)<1e-5?1e-5:d.x);if(k>0.&&o.y+k*d.y<r.y)t=min(t,k);
 float b=r.z-r.y,yy=o.y-r.y,A=d.x*d.x/(r.x*r.x)+d.y*d.y/(b*b),B=o.x*d.x/(r.x*r.x)+yy*d.y/(b*b),C=o.x*o.x/(r.x*r.x)+yy*yy/(b*b)-1.,D=B*B-A*C;if(D>0.){k=(-B+sqrt(D))/max(A,1e-6);if(k>0.&&o.y+k*d.y>=r.y)t=min(t,k);}return t;}
void main(){vec2 n=gl_FragCoord.xy/res*2.-1.;vec3 v=normalize(M*vec3((n.x+pj.y)*pj.x,(n.y+pj.w)*pj.z,-1.));vec3 d=vec3(v.x*dl.x-v.z*dl.y,v.y,-v.z*dl.x-v.x*dl.y);
 float zf=wz.x,t=room(c,d,ra,wz.y),k=0.;vec3 a=vec3(0.);
 if(hole.y<.01){if(d.z>0.)t=min(t,(zf-c.z)/d.z);vec3 X=c+d*t;float m=smoothstep(.1,.9,(s-.5)*1.9+.5+.3*clamp(log(length(X)/length(X-oB)),-1.2,1.2)*sin(PI*s));if(m<.996)a=look(tA,at(X,nn.x),0.);if(m>.004)a=mix(a,look(tB,at(X-oB,nn.y),0.),m);O=vec4(a,1.);return;}
 float gap=zf-c.z;if(gap>0.){float w=d.z>1e-4?gap/d.z:1e5;if(w<=t||d.z>1e-4&&w<t*1.0001){t=w;}
  if(d.z>1e-4){vec3 X=c+d*w;vec2 q=vec2(X.x-hole.x,X.y);float hs=hole.z-hole.y*ar,e=q.y<hs?hole.y-abs(q.x):(1.-length(vec2(q.x/hole.y,(q.y-hs)/max(hole.z-hs,1e-3))))*hole.y;if(t>=w-1e-3||q.y<=-1.6)k=smoothstep(-.03,.06,e)*fd;}
  k=max(k,(1.-smoothstep(.05,1.5,gap))*fd);if(k<.999)a=look(tA,at(c+d*t,nn.x),0.);}else k=1.;
 if(k>.001){vec3 o=c-oB;a=mix(a,look(tB,at(o+d*room(o,d,rb,0.),nn.y),0.),k);}O=vec4(a,1.);}`;
/* headings in each photo, metres to the wall and to the next stop, how far the ground drops, the opening (centre, half width, top above the eye, arch), then the rooms on either side (half width, where the vault springs, its crown) */
const FW={'p06>p07':{n:[24.7,20.3],z:13.7,L:10.7,by:-1.08,h:[0,0,0],ar:0,a:[3.2,40,41],b:[3.2,40,41]},
'p07>p08':{n:[20,46.8],z:3,L:7.5,by:-.8,slow:1500,h:[0,1.05,-.04],ar:.02,a:[3.2,40,41],b:[2.1,-.3,1.9]},
'p08>p09':{n:[46.8,.4],z:19.7,L:12.8,by:0,h:[0,0,0],ar:0,a:[2.15,-.25,1.95],b:[2.15,-.25,1.95]},
'p09>p08':{n:[182.5,227.2],z:15.8,L:12.8,by:0,h:[0,0,0],ar:0,a:[2.15,-.25,1.95],b:[2.15,-.25,1.95]},
'p07>p06':{n:[192,201.6],z:40,L:10.7,by:1.08,h:[0,0,0],ar:0,a:[3.2,40,41],b:[3.2,40,41]},
'p08>p07':{n:[227.2,195],z:4.5,L:7.5,by:.8,slow:600,h:[0,1.05,.76],ar:.02,a:[2.1,-.3,1.9],b:[3.2,40,41]},
'p09>p10':{n:[.4,34],z:6.9,L:11.1,by:0,h:[0,1.5,2.0],ar:.95,a:[2.2,-.2,1.95],b:[2.9,1.2,3.4]},
'p10>p09':{n:[199.5,182.5],z:4.2,L:11.1,by:0,h:[0,1.5,2.1],ar:.95,a:[2.9,1.2,3.4],b:[2.2,-.2,1.95]}};
function frontWalk(a,b){const w=FW[a+'>'+b];return w?{f:w,T:0,Ta:0,Tb:0,L:w.L,s:0,ps:0,uA:w.n[0]/360,uB:w.n[1]/360,at:s=>[0,w.by*(w.h[1]?smooth(clamp01(s*w.L/w.z/.92)):s),w.L*s]}:null}
/* round the mound. The path is a true curve with a wall on the hill side: its two edges and the wall top were traced in every photo (in eye heights), so both photos lie on one and the same path all the way */
const PATH=PANO.slice(0,PANO.indexOf('void main'))+`uniform float iA[8],oA[8],iB[8],oB[8];uniform vec4 hA,hB;uniform vec2 dl;uniform float s,L,lw;
float cr(float a,float b,float c,float d,float t){return b+.5*t*(c-a+t*(2.*a-5.*b+4.*c-d+t*(3.*(b-c)+d-a)));}
float edge(float e[8],float y){float q=(y+7.)*.5;if(q<=0.)return e[0]+(e[1]-e[0])*max(q,-3.);if(q>=7.)return e[7]+(e[7]-e[6])*min(q-7.,1.5);int i=int(q);return cr(e[max(i-1,0)],e[i],e[i+1],e[min(i+2,7)],q-float(i));}
float In(float y){return mix(edge(iA,y),edge(iB,y),s);}float Out(float y){return mix(edge(oA,y),edge(oB,y),s);}
vec3 lay(vec3 p,float e[8],float o[8],vec4 h,float dy,float ci,float co,vec2 H,float side){dy*=side>.5?mix(1.,.3,smoothstep(H.x-.01,H.x+.05,p.y)):side<-.5?mix(1.,.3,smoothstep(H.y-.01,H.y+.05,p.y)):1.;float y=p.z+dy,i=edge(e,y),u=edge(o,y),x=p.x<co?p.x-co+u:p.x>ci?p.x-ci+i:u+(p.x-co)/(ci-co)*(i-u),g=p.y;
 if(side>.5)g=g>H.x?g-H.x+h.y:-1.+(g+1.)*(h.y+1.)/(H.x+1.);else if(side<-.5)g=g>H.y?g-H.y+h.z:-1.+(g+1.)*(h.z+1.)/(H.y+1.);float a=atan(x,y)+h.x-1.5*PI,r=length(vec2(x,y));return vec3(r*sin(a),g,-r*cos(a))/length(vec3(r,g,0.));}
void main(){vec2 n=gl_FragCoord.xy/res*2.-1.;vec3 v=normalize(M*vec3((n.x+pj.y)*pj.x,(n.y+pj.w)*pj.z,-1.));vec3 d=vec3(v.x*dl.x-v.z*dl.y,v.y,-v.z*dl.x-v.x*dl.y);
 float l=max(length(d.xz),1e-4);vec2 q=d.xz/l;float e=d.y/l,K=min(15.,e<-1e-4?-1./e:15.),k=K,p0=0.,sd=0.,of=lw>.5?0.:3.2;
 for(int i=1;i<=18;i++){float f=float(i)/18.,t=K*f*f;vec2 p=q*t;float g=p.x-In(p.y);if(g>0.){sd=1.;}else if(Out(p.y)-p.x>of){sd=lw>.5?-1.:-.2;}
  if(sd!=0.){float a=p0,b=t;for(int j=0;j<6;j++){float m=(a+b)*.5;vec2 r=q*m;bool w=sd>0.?r.x>In(r.y):r.x<Out(r.y)-of;if(w)b=m;else a=m;}k=b;break;}p0=t;}
 vec3 p=vec3(q.x*k,e*k,q.y*k),f=vec3(q.x,e,q.y)*min(K,q.x>.01?4.2/q.x:K);float ci=In(p.z),co=Out(p.z),fi=In(f.z),fo=Out(f.z);bool na=hA.w>.5&&sd>0.,nb=hB.w>.5&&sd>0.;vec2 H=mix(hA.yz,hB.yz,s);float ya=L*s,yb=-L*(1.-s);
 float ra=length(p+vec3(0.,0.,ya)),rb=length(p+vec3(0.,0.,yb)),m=smoothstep(.2,.8,(s-.5)*1.7+.5+.22*clamp(log(ra/rb),-1.,1.)*sin(PI*s));vec3 a=vec3(0.);
 if(m<.996)a=look(tA,na?lay(f,iA,oA,hA,ya,fi,fo,H,0.):lay(p,iA,oA,hA,ya,ci,co,H,sd),0.);if(m>.004)a=mix(a,look(tB,nb?lay(f,iB,oB,hB,yb,fi,fo,H,0.):lay(p,iB,oB,hB,yb,ci,co,H,sd),0.),m);O=vec4(a,1.);}`;
/* heading, looking on and looking back (degrees), path edge by the wall and by the lawn at 7 behind … 7 ahead, wall top on each side */
const RG={p192:[28,28,211,[0.95,0.85,0.75,0.6,0.47,0.54,0.54,0.54],[-0.75,-0.75,-0.77,-0.9,-0.94,-0.94,-0.96,-1.03],[-0.15,-0.4],0],
p20:[221.5,221.5,12.5,[4.4,3.25,2.2,1.3,0.62,0.44,0.25,0.12],[1.75,0.8,0.06,-0.38,-1.06,-1.4,-1.7,-2.0],[-0.145,-0.4],0],
p21:[31.5,31.5,183,[3.6,2.8,2.0,1.3,0.75,0.44,0.12,0.04],[1.75,0.6,0.12,-0.56,-1.2,-1.6,-1.9,-2.0],[-0.18,-0.4],0],
p22:[121,121,269.5,[4.25,3.1,2.06,1.25,0.94,0.56,0.25,0.1],[2.0,1.1,0.06,-0.56,-0.8,-1.2,-1.56,-1.9],[-0.12,-0.4],0],
p24:[221.5,221.5,12.5,[3.5,2.75,2.1,1.44,0.97,0.56,0.22,0.06],[1.06,0.44,0,-0.56,-0.85,-1.1,-1.4,-1.5],[-0.21,-0.4],0],
p26:[22.5,22.5,186.7,[2.2,1.75,1.3,0.87,0.69,0.16,0.04,0],[0.06,-0.19,-0.44,-0.75,-0.96,-1.3,-1.54,-1.6],[-0.2,-0.33],1],
p27:[12.5,12.5,191.6,[0.4,0.5,0.7,0.87,1.0,0.75,0.3,0.06],[-2.4,-2.06,-1.56,-1.06,-0.5,-0.7,-0.78,-0.78],[-0.2,-0.45],1],
p28:[272,272,58,[4.4,3.4,2.4,1.5,1.06,0.62,0.25,0.06],[1.6,0.7,0.06,-0.37,-0.75,-1.7,-2.25,-2.56],[-0.12,-0.4],0],
p29:[108,108,287,[1.1,0.8,0.65,0.6,0.62,0.72,0.8,0.85],[-1.5,-1.0,-0.87,-0.85,-0.68,-0.66,-0.7,-0.7],[-0.15,-0.4],0]},RO=Object.keys(RG);
function ringWalk(a,b){const A=RG[a],B=RG[b];if(!A||!B||Math.abs(RO.indexOf(a)-RO.indexOf(b))!==1)return null;const f=RO.indexOf(b)>RO.indexOf(a),L=a+b==='p24p26'||a+b==='p26p24'?4.6:8,k=f?1:2,X=(w)=>((w[k]-w[0])%360+540)%360-180;let ta=X(A),tb=X(B);if(!f){ta=(ta+360)%360;tb=(tb+360)%360}
 const nw=x=>x==='p192'||x==='p29'?1:0;return{r:1,A,B,nA:nw(a),nB:nw(b),dy:f?L:-L,L:L*1.6,Ta:ta*D2R,Tb:tb*D2R,s:0,ps:0,uA:A[k]/360,uB:B[k]/360,lw:A[6]||B[6],at:s=>[0,0,s]}}
/* while walking, each photo is laid over the real shape of its place, so near things pass quicker than far ones */
const WVS=`#version 300 es
precision highp float;precision highp int;uniform highp sampler2D dep;uniform ivec2 at;uniform vec4 pj,rot;uniform vec3 cam;uniform float r,eye;out vec3 vp,vw;
float inv(int i,int j){ivec2 q=ivec2(texelFetch(dep,at+ivec2(i%192,clamp(j,0,95)),0).rg*255.+.5);float s=float(q.x*8+q.y/32)/2047.;return max(s*s*1.43,1./70.);}
void main(){int i=gl_VertexID%193,j=gl_VertexID/193-1;float u=(float(i)+.5)/192.,la=(.5-clamp((float(j)+.5)/96.,0.,1.))*3.14159265,th=(u-.75)*6.2831853-r,c=cos(la);
 vec3 d=vec3(c*sin(th),sin(la),-c*cos(th));float n=inv(i,j);if(d.y<0.)n=max(n,-d.y/eye);vp=d/n;vec3 w=vp-cam;vw=w;
 float x=w.x*rot.x+w.z*rot.y,z=-w.x*rot.y+w.z*rot.x,y=w.y*rot.z+z*rot.w,zz=-w.y*rot.w+z*rot.z;gl_Position=vec4(x/pj.x+pj.y*zz,y/pj.z+pj.w*zz,-zz-.06,-zz);}`;
const WFS=PANO.slice(0,PANO.indexOf('void main'))+'in vec3 vp,vw;uniform float al;uniform vec4 go;void main(){float a=al;if(al<1.){float g=acos(clamp(dot(normalize(vw),go.xyz),-1.,1.));a=smoothstep(0.,1.,clamp((al*(go.w+.34)-g)/.34,0.,1.));if(a<.004)discard;}O=vec4(look(tA,normalize(vp),rA),a);}';
/* the true walk: every point of a photo travels in a straight line from where this photo sees it to where the next one does */
const GVS=`#version 300 es
precision highp float;layout(location=1)in vec3 p0;layout(location=2)in vec3 p1;uniform vec4 pj,rot;uniform vec2 fr;uniform float s;out vec3 vp;
vec3 T(vec3 v){return vec3(v.x*fr.x+v.z*fr.y,v.y,v.x*fr.y-v.z*fr.x);}
void main(){vp=T(p0);vec3 w=T(mix(p0,p1,s));float x=w.x*rot.x+w.z*rot.y,z=-w.x*rot.y+w.z*rot.x,y=w.y*rot.z+z*rot.w,zz=-w.y*rot.w+z*rot.z;gl_Position=vec4(x/pj.x+pj.y*zz,y/pj.z+pj.w*zz,-zz-.02,-zz);}`;
const GFS=PANO.slice(0,PANO.indexOf('void main'))+'in vec3 vp;uniform float al;void main(){O=vec4(look(tA,normalize(vp),rA),al);}';
const GW=192,GH=96,WP={"p02>p03":[4.02,4.02],"p03>p04":[9.05,9.05],"p04>p05":[5.75,5.75],"p05>p06":[10.39,10.39],"p06>p07":[2.6,2.6],"p07>p08":[12.0,12.0],"p08>p09":[1.8,1.8],"p09>p10":[11.05,11.05],"p10>p11":[5.68,5.68],"p11>p12":[4.39,4.39],"p12>p13":[1.8,1.8],"p13>p14":[2.42,2.42],"p13>p18":[1.8,1.8],"p14>p15":[1.8,1.8],"p15>p153":[2.15,2.15]};let wBin=null,wIx=null,wN=0,wNew=true;const wM={};
function walkIn(u8){const n=GW*GH,k=Object.keys(WP);wBin={};let o=0;for(const id of k){wBin[id]=[u8.subarray(o,o+n*10),u8.subarray(o+n*10,o+n*20)];o+=n*20}}
/* unpack one photo's motion the first time it is needed; a pair is ready before you can ask for it */
const SIDE=new Set(['p13>p14','p14>p13','p13>p18','p18>p13']);   /* stepping round the platform: the measured path bends the walls, the plain room shape does not */
function wMesh(a,b){const f=a+'>'+b;if(SIDE.has(f))return null;const k=WP[f]?f:b+'>'+a;if(!wBin||!wBin[k]||ctxLost)return null;if(wM[f])return wM[f];const u=wBin[k][k===f?0:1],n=GW*GH,C=[];
 for(let c=0;c<5;c++){const q=new Int32Array(n),o=c*n*2;for(let j=0,i=0;j<GH;j++)for(let x=0;x<GW;x++,i++){const v=u[o+i]|u[o+n+i]<<8;q[i]=(v>>>1^-(v&1))+(x?q[i-1]:0)+(j?q[i-GW]:0)-(x&&j?q[i-GW-1]:0)}C.push(q)}
 const A=new Float32Array((GW+1)*(GH+2)*6);let z=0;for(let j=-1;j<=GH;j++)for(let i=0;i<=GW;i++){const m=Math.max(0,Math.min(GH-1,j))*GW+i%GW,l=(i+.5)/GW*2*Math.PI-Math.PI,la=(.5-(Math.max(0,Math.min(GH-1,j))+.5)/GH)*Math.PI,lp=j<0?Math.PI/2:j>=GH?-Math.PI/2:la,c=Math.cos(la);
  const d=[c*Math.sin(l),Math.sin(la),c*Math.cos(l)],e=Math.exp(C[3][m]*.022),g=Math.exp(C[4][m]*.022),F=[0,1,2].map(q=>d[q]+C[q][m]*.0014),h=Math.hypot(...F),cp=Math.cos(lp),D=[cp*Math.sin(l),Math.sin(lp),cp*Math.cos(l)];
  for(const v of(j<0||j>=GH?D:d))A[z++]=v*e;if(j<0||j>=GH){A[z++]=D[0]*g;A[z++]=D[1]*g;A[z++]=D[2]*g}else for(const v of F)A[z++]=v/h*g}
 const va=gl.createVertexArray(),bf=gl.createBuffer();gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,A,gl.STATIC_DRAW);for(let i=0;i<2;i++){gl.enableVertexAttribArray(i+1);gl.vertexAttribPointer(i+1,3,gl.FLOAT,false,24,i*12)}
 if(!wIx){const x=new Uint32Array(GW*(GH+1)*6);let k=0;for(let j=0;j<=GH;j++)for(let i=0;i<GW;i++){const p=j*(GW+1)+i,q=p+GW+1;x[k++]=p;x[k++]=q;x[k++]=p+1;x[k++]=p+1;x[k++]=q;x[k++]=q+1}wN=k;wIx=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,wIx);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,x,gl.STATIC_DRAW)}else gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,wIx);
 gl.bindVertexArray(vao);return wM[f]={va,bf}}
const BLIT=`#version 300 es
precision highp float;uniform sampler2D t;uniform vec4 dst,src,fe;uniform float cub,al;out vec4 O;
void main(){vec2 u=src.xy+(gl_FragCoord.xy-dst.xy)/dst.zw*src.zw;if(cub<.5){vec4 e=mix(vec4(1.),smoothstep(vec4(0.),vec4(.42),vec4(u.x,1.-u.x,u.y,1.-u.y)),fe);O=vec4(texture(t,u).rgb,al*e.x*e.y*e.z*e.w);return;}
 vec2 z=vec2(textureSize(t,0)),p=u*z-.5,f=fract(p);p-=f;vec2 f2=f*f,f3=f2*f,w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.,g0=w0+w1,g1=w2+w3,h0=(p-.5+w1/g0)/z,h1=(p+1.5+w3/g1)/z;
 O=vec4((texture(t,vec2(h0.x,h0.y)).rgb*g0.x+texture(t,vec2(h1.x,h0.y)).rgb*g1.x)*g0.y+(texture(t,vec2(h0.x,h1.y)).rgb*g0.x+texture(t,vec2(h1.x,h1.y)).rgb*g1.x)*g1.y,al);}`;
const COMP=`#version 300 es
precision highp float;uniform sampler2D t;uniform vec2 res,uvS,tpx,ctr;uniform float off,k,mb,dim,ind;out vec4 O;
vec2 lim;vec3 s(vec2 u){return texture(t,clamp(u,vec2(0.),vec2(1.)-tpx)*uvS).rgb;}
float hash(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float lm(vec3 c){return dot(c,vec3(.3,.59,.11));}
vec3 grade(vec3 col,float r2,vec2 q){float l=lm(col);
 vec3 o=pow(col,vec3(.95));o=mix(o,o*o*(3.-2.*o),.24);o=mix(vec3(lm(o)),o,1.12);o*=1.-.07*smoothstep(.3,1.2,r2);
 vec3 u=pow(col,vec3(.88));float lamp=exp(-r2*1.3);u*=mix(vec3(.93),vec3(1.05),lamp);u=mix(vec3(lm(u)),u,1.02)*vec3(1.015,.985,1.07);
 vec3 c=mix(o,u,ind);
 return c;}
void main(){vec2 vU=gl_FragCoord.xy/res;float n=hash(gl_FragCoord.xy);vec3 col;float asp=res.x/res.y;
 if(mb>.004){vec2 d=vU-ctr;col=vec3(0.);for(int i=0;i<26;i++)col+=s(ctr+d*(1.-mb*.105*((float(i)+.5+(n-.5)*.7)/26.-.5)));col/=26.;}
 else if(k>.01){vec2 o=tpx*off;vec3 c=s(vU),a=s(vU-vec2(o.x,0.)),b=s(vU-vec2(0.,o.y)),d=s(vU+vec2(o.x,0.)),e=s(vU+vec2(0.,o.y));vec3 mn=min(min(min(a,b),min(d,e)),c),mx=max(max(max(a,b),max(d,e)),c);
  vec3 w=sqrt(clamp(min(mn,1.-mx)/max(mx,1e-4),0.,1.))*(-.15*k);col=clamp((a*w+b*w+d*w+e*w+c)/(1.+4.*w),0.,1.);}
 else col=s(vU);
 vec2 q=(vU-ctr)*vec2(min(asp,1.6),max(1.,min(1./asp,1.35)));float r2=dot(q,q);col=grade(col,r2,q);
 O=vec4(col*(1.-dim)+(n-.5)*.007,1.);}`;
/* marks on the ground */
const OVS=`#version 300 es
uniform vec4 a,pj,rot;uniform float eye;out vec2 v;
void main(){vec2 c=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));v=vec2(c.x,1.-c.y);c=(c-.5)*a.z;float s=sin(a.x),k=cos(a.x);vec3 w=vec3(s*(a.y+c.y)+k*c.x,-eye,-k*(a.y+c.y)+s*c.x);
 float x=w.x*rot.x+w.z*rot.y,z=-w.x*rot.y+w.z*rot.x,y=w.y*rot.z+z*rot.w,zz=-w.y*rot.w+z*rot.z;gl_Position=vec4(x/pj.x+pj.y*zz,y/pj.z+pj.w*zz,0.,-zz);}`;
const OFS=`#version 300 es
precision highp float;uniform sampler2D t;uniform float al;in vec2 v;out vec4 O;void main(){O=texture(t,v)*al;}`;
let depT=null,depB=null,walkIx=null,walkN=0;
function depthIn(b){if(b)depB=b;if(!depB||depT||ctxLost)return;const t=mkTex(768,672,1);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,depB);
 const a=new Uint32Array(192*97*6);let k=0;for(let j=0;j<97;j++)for(let i=0;i<192;i++){const p=j*193+i,q=p+193;a[k++]=p;a[k++]=q;a[k++]=p+1;a[k++]=p+1;a[k++]=q;a[k++]=q+1}walkN=k;walkIx=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,walkIx);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,a,gl.STATIC_DRAW);depT=t}
let rt=null,vao=null,arrowT=null,arrowL=null,puckT=null;
function mkTex(w,h,lv,f){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,lv||1,gl.RGBA8,w,h);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,f?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
function mkRT(w,h,lv,f){const t=mkTex(w,h,lv,f),b=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.clearColor(.035,.026,.02,1);gl.clear(gl.COLOR_BUFFER_BIT);return{t,b,w,h}}
function addZ(r){r.z=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r.z);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,r.w,r.h);gl.bindFramebuffer(gl.FRAMEBUFFER,r.b);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,r.z);return r}
function rmRT(r){if(r){if(r.z)gl.deleteRenderbuffer(r.z);gl.deleteTexture(r.t);gl.deleteFramebuffer(r.b)}}
function markTex(draw){const c=document.createElement('canvas');c.width=c.height=512;draw(c.getContext('2d'));const t=mkTex(512,512,10);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(ANI)gl.texParameterf(gl.TEXTURE_2D,ANI.TEXTURE_MAX_ANISOTROPY_EXT,anisoMax);return t}
function initGL(){ANI=gl.getExtension('EXT_texture_filter_anisotropic');anisoMax=ANI?Math.min(8,gl.getParameter(ANI.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):1;vao=gl.createVertexArray();gl.bindVertexArray(vao);
 P={pano:prog(VS,PANO),port:prog(VS,PORT),hall:prog(VS,HALL),front:prog(VS,FRONT),path:prog(VS,PATH),blit:prog(VS,BLIT),comp:prog(VS,COMP),mark:prog(OVS,OFS),walk:prog(WVS,WFS),geo:prog(GVS,GFS)};wIx=null;for(const k in wM)delete wM[k];walkIx=null;depT=null;if(depB)depthIn();
 /* marks on the ground: two chevrons pointing the way, pale with a soft shadow so they read on light stone and on a dark floor; red under the pointer */
 const way=c=>markTex(x=>{x.translate(256,256);const g=x.createRadialGradient(0,0,20,0,0,250);g.addColorStop(0,'rgba(19,13,11,.62)');g.addColorStop(.62,'rgba(19,13,11,.4)');g.addColorStop(1,'rgba(19,13,11,0)');x.fillStyle=g;x.fillRect(-256,-256,512,512);x.lineCap='butt';x.lineJoin='miter';x.lineWidth=62;x.shadowColor='rgba(19,13,11,.75)';x.shadowBlur=16;
  for(const[y,a]of[[100,.72],[-28,1]]){x.globalAlpha=a;x.strokeStyle=c;x.beginPath();x.moveTo(-158,y+72);x.lineTo(0,y-50);x.lineTo(158,y+72);x.stroke()}});
 arrowT=way('#fbf3e4');arrowL=way('#d8351f');
 puckT=markTex(x=>{x.translate(256,256);x.strokeStyle='rgba(20,8,5,.45)';x.lineWidth=26;x.beginPath();x.arc(0,0,190,0,7);x.stroke();x.strokeStyle='#fff6e8';x.lineWidth=13;x.beginPath();x.arc(0,0,190,0,7);x.stroke();x.fillStyle='#b32a1c';x.beginPath();x.arc(0,0,30,0,7);x.fill()})}
initGL();
function use(p){gl.useProgram(p.p);return p.u}
function target(r,w,h){gl.bindFramebuffer(gl.FRAMEBUFFER,r?r.b:null);gl.viewport(0,0,w||(r?r.w:canvas.width),h||(r?r.h:canvas.height))}
function tex(i,t,u){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u,i)}
const tri=()=>gl.drawArrays(gl.TRIANGLES,0,3);
/* ---------- photos ----------
   Every stop is one picture kept on the graphics card (a "plate"). A small preview goes down first, then 32 sharp tiles are laid on top,
   starting with the ones you are looking at. So the part in front of you is sharp long before the whole photo has arrived. */
/* full size is 5152 x 2576; the few devices that cannot hold that get half */
const HD=gl.getParameter(gl.MAX_TEXTURE_SIZE)>=6000&&(navigator.deviceMemory||8)>2,TW=HD?5152:2576,TH=TW/2,NC=8,NR=4,TL=TW/NC,HW=1288,PRE=window.__pre||{},net=window.__net,T={},jobs=[],ups=[],flying=new Map();
/* the shape of every place, one small file */
let depAsk=false,warm=0;function getDepth(){if(depAsk)return;depAsk=true;net('md/depth.webp?v=15').then(b=>createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'})).then(b=>{depthIn(b);warm=1}).catch(()=>{});
 if(window.DecompressionStream)net('md/walk.bin?v=16').then(b=>new Response(b.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()).then(b=>{walkIn(new Uint8Array(b));warm=1;wNew=true}).catch(()=>{})}
let tgt=null,gaze=null,dirR=1,kbps=0,decoding=0,imgMode=false,netOK=false,dirty=true,ctxLost=false,focusAt=performance.now(),loadLog={};
const conn=navigator.connection||{},saving=()=>!!conn.saveData;
function st(id){return T[id]||(T[id]={lo:nw(),md:nw(),t:Array.from({length:NC*NR},nw),pl:null})}
function nw(){return{s:0,n:0,r:0,b:null}}
const url=(id,k)=>k==='lo'?'th/'+id+'.jpg'+net.v(id):k==='md'?'md/'+id+'.webp'+net.v(id):'pano/'+id+'/'+((k/NC)|0)+(k%NC)+(net.ext||'.webp')+net.v(id);
const slotOf=(id,k)=>k==='lo'||k==='md'?st(id)[k]:st(id).t[k];
function nextOf(id,d=dirR){const L=MAIN.includes(id)?MAIN:RING;return L[L.indexOf(id)+d]}
/* direction you will face on arriving at `to` from `from` */
/* straight-on headings in degrees: along the hall, square to the gate, down the path, so that floors and walls stand level when you stop */
const LOOK={p01:{p02:21},p06:{p07:24.7,p05:201.6},p07:{p08:20,p06:192},p09:{p10:2.5,p08:182.5},p10:{p11:34,p09:199.5},p11:{p12:43,p10:225.7},p12:{p13:22.5,p11:201},p13:{p14:0,p18:0,p12:196},p14:{p15:214,p13:25.6},p18:{p153:195,p14:195,p13:26},p192:{p20:28},p20:{p192:12.5,p21:221.5},p21:{p20:183,p22:31.5},p22:{p21:269.5,p24:121},p24:{p22:12.5,p26:221.5},p26:{p24:186.7,p27:22.5},p27:{p26:191.6,p28:12.5},p28:{p27:58,p29:272},p29:{p28:287,p05:108}};
const lookU=(id,nx)=>{const q=LOOK[id]&&LOOK[id][nx];return q===undefined?null:q/360};
function arriveU(to,from){if(to==='p153'&&from)return 200/360;const l=S[to].links,b=l[from];if(from&&(b!==undefined||LOOK[to])){const L=MAIN.includes(to)?MAIN:RING,i=L.indexOf(to),j=L.indexOf(from),h=b!==undefined?(b+.5)%1*360:null;if(h!==null)for(const k in LOOK[to]||{})if(k!==from&&Math.abs(adiff(h,LOOK[to][k]))<46)return LOOK[to][k]/360;if(h===null&&Math.abs(i-j)===1){const k=L[i+(i-j)],q=lookU(to,k);if(q!==null)return q;for(const m in LOOK[to])if(m!==from)return LOOK[to][m]/360}if(h!==null)return h/360}
 return S[to].face??lookU(to,MAIN[MAIN.indexOf(to)+1])??lookU(to,RING[RING.indexOf(to)+1])??l[MAIN[MAIN.indexOf(to)+1]]??Object.values(l).pop()??0}
function tilesBy(u,v,hf,vf){const a=[];for(let k=0;k<NC*NR;k++){const c=(k%NC+.5)/NC,r=(((k/NC)|0)+.5)/NR;let du=Math.abs(c-u);du=Math.min(du,1-du)*360;const dv=Math.abs(r-v)*180,cs=Math.max(.35,Math.cos((r-.5)*Math.PI));a.push({k,d:Math.hypot(du*cs,dv*1.15),v:du*cs<hf/2+20&&dv<vf/2+20})}return a.sort((x,y)=>x.d-y.d)}
function gazeOf(id){if(id===cur&&!tgt)return[uAt(yaw,aCur),.5-pitch/180];if(gaze&&gaze.id===id)return[gaze.u,.52];return[arriveU(id,cur||''),.52]}
const hfov=()=>2*Math.atan(Math.tan(fov/2*D2R)*W/H)/D2R;
const has=(id,k)=>slotOf(id,k).s>=2;
function good(id){const q=st(id);if(!q.pl)return false;if(q.md.s===4)return true;const[u,v]=gazeOf(id);const a=tilesBy(u,v,hfov(),fov).filter(x=>x.v).slice(0,6);return a.every(x=>q.t[x.k].s===4)}
/* everything you will see on arriving is laid out at full sharpness */
function crispAt(id,u){const q=st(id);if(!isFull(id)||!q.pl.has)return false;const V=tilesBy(u,.52,hfov(),fov).filter(x=>x.v&&x.d<Math.max(hfov(),fov)/2+8).map(x=>x.k);return V.every(k=>q.t[k].on)&&!jobs.some(j=>j.q===q&&!j.wait&&V.includes(j.k))}
function sharpNow(){if(!cur)return false;const[u,v]=gazeOf(cur);return tilesBy(u,v,hfov(),fov).filter(x=>x.v&&x.d<Math.max(hfov(),fov)/2+8).every(x=>st(cur).t[x.k].on)}
function want(){const f=tgt||cur||first,L=[],seen=new Set(),add=(id,k,t,foc)=>{if(!id||!S[id]||seen.has(id+k))return;seen.add(id+k);L.push({id,k,key:id+'/'+k,tex:!!t,f:!!foc})};
 const[u,v]=gazeOf(f),A=tilesBy(u,v,hfov(),fov),vis=A.filter(x=>x.v),nx=nextOf(f),ln=[...new Set([nx,...Object.keys(S[f].links)].filter(Boolean))],fast=kbps>8000;
 if(st(f).md.s!==4)add(f,'lo',1,1);add(f,'md',1,1);if(nx)add(nx,'lo',1,1);
 vis.slice(0,6).forEach(x=>add(f,x.k,1,1));add(f,'md',1,1);ln.forEach(i=>add(i,'lo',1,1));if(picked)add(picked,'lo',0,1);vis.forEach(x=>add(f,x.k,1,1));
 if(nx){add(nx,'md',1);tilesBy(arriveU(nx,f),.52,hfov(),fov).slice(0,6).forEach(x=>add(nx,x.k,isFull(nx)))}
 A.forEach(x=>add(f,x.k,1));
 if(!saving()){ln.forEach(i=>add(i,'md',1));if(nx)tilesBy(arriveU(nx,f),.52,hfov(),fov).filter(x=>x.v).forEach(x=>add(nx,x.k,isFull(nx)));ln.forEach(i=>tilesBy(arriveU(i,f),.52,hfov(),fov).slice(0,6).forEach(x=>add(i,x.k,0)));
  const m=MAIN.indexOf(f),R=m>=0?MAIN.slice(m).concat(MAIN.slice(0,m).reverse(),RING):RING.concat(MAIN);R.forEach(i=>add(i,'lo',0));if(fast||m>=0)R.slice(0,fast?99:6).forEach(i=>add(i,'md',0));
  /* nothing more to do for this spot: quietly fetch the rest of the walk, nearest stop first, so every later step is already here */
  if(whole()&&cur&&!tgt&&opened&&vis.every(x=>has(f,x.k))){R.forEach(i=>add(i,'md',0));R.forEach(i=>tilesBy(arriveU(i,''),.52,hfov(),fov).slice(0,8).forEach(x=>add(i,x.k,0)));R.forEach(i=>{for(let k=0;k<NC*NR;k++)add(i,k,0)})}}
 return L}
const whole=()=>{const c=navigator.connection;return!(c&&(c.type==='cellular'||/2g/.test(c.effectiveType||'')))};
let pumpT=0;const pumpSoon=ms=>{clearTimeout(pumpT);pumpT=setTimeout(pump,ms||0)};
/* while a film clip is on its way, the far stops wait */
let filmN=0;const far=w=>filmN>0&&!w.f;
function pump(){if(ctxLost)return;const L=want(),now=performance.now(),ix=new Map(L.map((w,i)=>[w.key,i])),f=tgt||cur||first,fast=kbps>8000,max=fast?12:kbps&&kbps<500?4:6;
 /* plates: full size where you are, half size next door, the rest given back */
 const near=new Set([f,cur,nextOf(f),...Object.keys(S[f].links)]);
 if(!moving)for(const id in T){const q=T[id];if(q.pl&&!near.has(id)&&q.pl!==pA&&q.pl!==pB)dropPlate(id)}
 if(!st(f).pl||st(f).pl.w<TW)growPlate(f);
 const urgent=L.some(w=>w.f&&slotOf(w.id,w.k).s<2&&slotOf(w.id,w.k).n<3);
 flying.forEach((a,key)=>{const i=ix.get(key);if(a.ac&&(i===undefined||far(L[i])||(urgent&&!fast&&!L[i].f&&L[i].id!==f&&L[i].id!==nextOf(f))))a.ac.abort()});
 for(const w of L){if(decoding>=4)break;if(!w.tex||(typeof w.k==='number'&&w.id!==f&&!isFull(w.id)))continue;const s=slotOf(w.id,w.k);if(s.s===2){if(!st(w.id).pl)growPlate(w.id,true);decode(w,s)}}
 let wake=0,skipped=0,local=0;flying.forEach(a=>{if(a.c)local++});for(const w of L){if(far(w))continue;const s=slotOf(w.id,w.k);if(s.s)continue;if(s.r>now){wake=Math.min(wake||1e9,s.r-now);continue}const mine=!!(net.has&&net.has(url(w.id,w.k)));if(mine?local>=14||(urgent&&!w.f):flying.size-local>=max||(urgent&&!w.f&&!fast)){if(++skipped>60)break;continue}if(mine)local++;get(w,s,mine)}
 if(wake)pumpSoon(wake+20);progress()}
function get(w,s,c){s.s=1;const a={c:c?1:0,ac:window.AbortController?new AbortController():null,p:0,t:performance.now()};flying.set(w.key,a);
 blobOf(w,a).then(b=>{s.b=b;s.s=2;s.n=0;if(!a.c)rate(b.size||0);if(w.k==='lo')thumbsIn(w.id)}).catch(e=>{s.s=0;if(e&&e.name==='AbortError'){s.r=performance.now()+350;return}s.n++;s.r=performance.now()+Math.min(20000,600*Math.pow(2,s.n))}).then(()=>{flying.delete(w.key);pump()})}
/* real speed: bytes finished over the last few seconds of busy time */
let bN=0,bT=performance.now();function rate(n){const t=performance.now();bN+=n;const d=t-bT;if(d>250&&bN>4e4){const r=bN*8/d;kbps=kbps?kbps*.5+r*.5:r;bN=0;bT=t}}
function b64(b){const x=atob(b),a=new Uint8Array(x.length);for(let i=0;i<a.length;i++)a[i]=x.charCodeAt(i);return new Blob([a],{type:'image/jpeg'})}
async function blobOf(w,a){const u=url(w.id,w.k);
 if(PRE[u]){const p=PRE[u];delete PRE[u];try{const b=await p;netOK=true;return b}catch(e){}}
 if(!imgMode&&window.fetch){try{const b=await net(u,a.ac&&a.ac.signal,w.f);netOK=true;a.p=1;return b}catch(e){if(e.name==='AbortError'||netOK||/^http/.test(e.message))throw e}}
 const im=await new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=u});imgMode=true;return im}
let ibo={premultiplyAlpha:'none',colorSpaceConversion:'none'};
async function bitmap(b){if(b instanceof Image){if(b.decode)await b.decode().catch(()=>{});return b}
 if(window.createImageBitmap){try{return ibo?await createImageBitmap(b,ibo):await createImageBitmap(b)}catch(e){if(ibo){ibo=null;return bitmap(b)}}}
 const u=URL.createObjectURL(b),i=new Image();i.src=u;try{await(i.decode?i.decode():new Promise((y,n)=>{i.onload=y;i.onerror=n}))}finally{setTimeout(()=>URL.revokeObjectURL(u),3000)}return i}
function decode(w,s){s.s=3;decoding++;bitmap(s.b).then(b=>{ups.push({w,s,b})},()=>{if(/avif/.test(net.ext||''))net.ext='.webp';s.b=null;s.s=0;s.n++;s.r=performance.now()+800*Math.pow(2,s.n)}).then(()=>{decoding--;if(!ups.length)pump();wakeUp()})}
/* lay finished pieces on the plate: a couple per frame, each one fading in over what is already there */
function layPieces(now){let n=0;while(ups.length&&n<(moving&&mixv>.01?1:moving?2:3)){const{w,s,b}=ups.shift(),q=st(w.id);n++;const pl=q.pl;if(!pl||(typeof w.k==='number'&&pl.w<TW)){s.s=2;if(b.close)b.close();continue}
  const bw=b.width||b.naturalWidth,bh=b.height||b.naturalHeight,t=mkTex(bw,bh,1,typeof w.k!=="number");gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,b);if(b.close)b.close();
  const shown=(pl===pA||pl===pB&&mixv>.01)&&pl.has;jobs.push({pl,q,t,id:w.id,k:w.k,t0:now,d:typeof w.k==='number'?620:shown?520:0,kp:0,wait:typeof w.k==='number'});s.s=4;if(cur===w.id&&typeof w.k==='number'&&!loadLog.first)loadLog.first=now}
 if(n&&!ups.length)pumpSoon();
 /* never a sharp square inside a soft view: tiles in sight wait for each other, then the whole view resolves at once */
 if(jobs.some(j=>j.wait)){for(const id of new Set(jobs.filter(j=>j.wait).map(j=>j.id))){const q=st(id),m=jobs.filter(j=>j.wait&&j.q===q),seenNow=q.pl===pA||q.pl===pB&&mixv>.01;const[gu,gv]=gazeOf(id),V=new Set(tilesBy(gu,gv,hfov(),fov).filter(x=>x.v).map(x=>x.k)),all=[...V].every(k=>q.t[k].s===4||q.t[k].n>2);for(const j of m)if(all||!V.has(j.k)){j.wait=false;j.t0=now;if(!V.has(j.k)||!seenNow)j.d=0}}}
 /* a sharp tile never goes down before the soft picture under it: its feathered rim needs something to melt into */
 for(const j of jobs)if(typeof j.k==='number'&&!j.wait&&!j.rel&&based(j.q)){j.rel=1;j.q.t[j.k].on=1;j.fresh=1}
 for(const j of jobs.slice())if(j.fresh){j.fresh=0;j.fe=rim(j.q,j.k);for(const n of around(j.k)){const e=j.q.ed&&j.q.ed.get(n);if(e){j.q.ed.delete(n);jobs.push({pl:j.pl,q:j.q,t:e,k:n,t0:now,d:j.pl===pA||j.pl===pB&&mixv>.01?480:0,kp:0,rel:1,fe:rim(j.q,n)})}}}
 if(jobs.some(j=>!j.wait&&(j.rel||typeof j.k!=='number'))){const u=use(P.blit);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
  for(let i=0;i<jobs.length;i++){const j=jobs[i];if(!j.pl.dead&&typeof j.k==='number'&&!j.rel)continue;if(j.pl.dead){gl.deleteTexture(j.t);jobs.splice(i--,1);continue}
   const e=j.d?smooth(clamp01((now-j.t0)/j.d)):1,a=e>=1?1:(e-j.kp)/(1-j.kp);j.kp=e;const pl=j.pl,sx=pl.w/TW;target(pl);tex(0,j.t,u.t);gl.uniform1f(u.al,a);gl.uniform4fv(u.fe,j.fe||[0,0,0,0]);
   if(typeof j.k==='number'){const x=(j.k%NC)*TL,y=((j.k/NC)|0)*TL;gl.uniform4f(u.src,0,0,1,1);gl.uniform4f(u.dst,x,y,TL,TL);gl.uniform1f(u.cub,0);gl.viewport(x,y,TL,TL);tri()}
   else{gl.uniform4f(u.src,0,0,1,1);gl.uniform4f(u.dst,0,0,pl.w,pl.h);gl.uniform1f(u.cub,1);const full=pl.w===TW;gl.enable(gl.SCISSOR_TEST);for(let k=0;k<NC*NR;k++){if(full&&j.q.t[k].on)continue;if(j.k==='lo'&&j.q.md.s===4)continue;gl.scissor(Math.round((k%NC)*TL*sx),Math.round(((k/NC)|0)*TL*sx),Math.round(TL*sx),Math.round(TL*sx));tri()}gl.disable(gl.SCISSOR_TEST);j.q.base=1}
   pl.has=true;if(pl.mip){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,pl.t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,0)}pl.mip=0;pl.at=now;if(pl===pA||pl===pB)dirty=true;if(e>=1){let keep=false;if(j.fe&&j.fe.some(x=>x)&&!j.pl.dead){const r=rim(j.q,j.k);if(r.some((x,n)=>x<j.fe[n])){j.fe=r;j.t0=now;j.d=420;j.kp=0;keep=true}else(j.q.ed||(j.q.ed=new Map())).set(j.k,j.t)}else gl.deleteTexture(j.t);if(!keep)jobs.splice(i--,1)}}
  gl.disable(gl.BLEND);onPiece();if(!ups.length)pumpSoon()}}
const based=q=>q.base||(q.lo.n>1&&q.md.n>1);
/* a tile next to one that has not arrived fades out towards it, and is finished off when it does */
function around(k){const c=k%NC,r=(k/NC)|0,a=[r*NC+(c+NC-1)%NC,r*NC+(c+1)%NC];if(r>0)a.push(k-NC);if(r<NR-1)a.push(k+NC);return a}
function rim(q,k){const c=k%NC,r=(k/NC)|0,o=n=>q.t[n].on?0:1;if(!q.base)return[0,0,0,0];return[o(r*NC+(c+NC-1)%NC),o(r*NC+(c+1)%NC),r>0?o(k-NC):0,r<NR-1?o(k+NC):0]}
function mkPlate(w,h){const lv=Math.floor(Math.log2(w))+1,p=mkRT(w,h,lv,true);gl.bindTexture(gl.TEXTURE_2D,p.t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,0);if(ANI)gl.texParameterf(gl.TEXTURE_2D,ANI.TEXTURE_MAX_ANISOTROPY_EXT,anisoMax);p.mip=0;p.has=false;p.lv=lv;return p}
function growPlate(id,half){const q=st(id),o=q.pl;if(o&&(half||o.w===TW))return;const p=mkPlate(half?HW:TW,half?HW/2:TH);
 if(o){if(o.has){const u=use(P.blit);target(p);tex(0,o.t,u.t);gl.uniform4f(u.src,0,0,1,1);gl.uniform4f(u.dst,0,0,p.w,p.h);gl.uniform1f(u.cub,1);gl.uniform1f(u.al,1);tri();p.has=true}
  for(const j of jobs)if(j.pl===o){j.pl=p;if(!j.wait)j.d=0}if(pA===o)pA=p;if(pB===o)pB=p;o.dead=1;rmRT(o)}
 q.pl=p;dirty=true;
 /* phones keep fewer full-size plates */
 const full=Object.keys(T).filter(i=>T[i].pl&&T[i].pl.w===TW&&T[i].pl!==pA&&T[i].pl!==pB&&i!==id&&i!==tgt&&i!==cur&&i!==nextOf(tgt||cur));while(full.length>(small||HD?0:2))dropPlate(full.shift())}
function dropPlate(id){const q=T[id];if(q.ed){q.ed.forEach(t=>gl.deleteTexture(t));q.ed=null}q.pl.dead=1;rmRT(q.pl);q.pl=null;q.base=0;for(const s of[q.lo,q.md,...q.t]){s.on=0;if(s.s===4)s.s=s.b?2:0}}
const isFull=id=>!!(T[id]&&T[id].pl&&T[id].pl.w===TW);
/* while you stand still: lay out the next stop at full size, sharp tiles and all, so stepping into it costs nothing */
let aheadAt=0;function ahead(now){if(small&&!introOn||!HD||busy||moving||introOn&&!opened||tgt||now-aheadAt<(introOn?150:400))return;aheadAt=now;const n=nextOf(cur);if(n&&isFull(n)){const p=T[n].pl;if(!p.mip&&p.has&&!jobs.length&&now-(p.at||0)>400)mip(p);return}if(!n||isFull(n)||!T[n]||!T[n].pl||!T[n].pl.has||jobs.some(j=>!j.wait)||!sharpNow())return;growPlate(n);pump()}
function mip(p){if(!p||p.mip||!p.has||p.dead)return;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,p.t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,p.lv-1);gl.generateMipmap(gl.TEXTURE_2D);p.mip=1;p.mt=performance.now();dirty=true}
function mips(now){for(const p of[pA,pB])if(p&&!p.mip&&p.has&&now-(p.at||0)>220)mip(p)}
/* on the move: the photo ahead is smoothed for distance too, or its fine lines would shimmer */
function mipsMoving(now){for(const p of[pB,pA])if(p&&!p.mip&&p.has&&now-(p.mt||0)>180){mip(p);return}}
const gpuMB=()=>Object.values(T).reduce((a,q)=>a+(q.pl?q.pl.w*q.pl.h*4*1.333:0),0)/1e6+(rt?rt.w*rt.h*4/1e6:0);
const bar=$('bar');function progress(){if(!cur||introOn){bar.classList.remove('on');return}const[u,v]=gazeOf(tgt||cur),a=tilesBy(u,v,hfov(),fov).filter(x=>x.v),q=st(tgt||cur),k=a.filter(x=>q.t[x.k].s>=2).length/a.length,on=k<1&&performance.now()-focusAt>500;bar.classList.toggle('on',on);bar.style.transform='scaleX('+(.05+.95*k).toFixed(3)+')'}
addEventListener('online',()=>{for(const i in T)for(const s of[T[i].lo,T[i].md,...T[i].t]){s.n=0;s.r=0}pump()});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ctxLost=true});
canvas.addEventListener('webglcontextrestored',()=>{ctxLost=false;jobs.length=0;ups.length=0;for(const i in T){const q=T[i];q.pl=null;q.ed=null;q.base=0;for(const s of[q.lo,q.md,...q.t]){s.on=0;if(s.s>=3)s.s=s.b?2:0}}pA=pB=null;rt=null;initGL();needSize=true;if(cur){growPlate(cur);pA=st(cur).pl}dirty=true;pump()});
/* ---------- where you are, and walking ---------- */
let cur=null,aCur=0,busy=false,moving=false,queued=null,introOn=false,yaw=0,pitch=-3,fov=80,jz=1,vy=0,vp=0,rx=0,ry=0,W=innerWidth,H=innerHeight;const look=[0,0];
let pA=null,pB=null,rA=0,rB=0,mixv=0,camP=[0,0,0],cBp=[0,0,0],EA=[15,0,EYE,0],EB=[15,0,EYE,0],mb=0,dim=0,ind=0,arrowsOn=0,arrowGoal=0;
let arrows=[],lit=null,puck=null;
/* how each step goes: [the two photos line up exactly, metres walked in the first, metres in the second, small corrections in degrees] */
const WK={"p01>p02":[0,1.9,2.6,0,0],"p02>p01":[0,2.6,1.3,0,0],"p02>p03":[1,4.31,4.31,-2.2,-1.0],"p03>p02":[1,4.31,4.31,-1.2,1.0],"p03>p04":[1,7.85,7.85,-0.3,1.1],"p04>p03":[1,7.85,7.85,-1.4,-1.1],"p04>p05":[1,4.25,4.25,2.0,2.7],"p05>p04":[1,4.25,4.25,-0.7,-2.7],"p05>p06":[1,6.83,6.83,-1.5,-2.9],"p06>p05":[1,6.83,6.83,1.4,2.9],"p06>p07":[0,2.6,1.84,0,0],"p07>p06":[0,1.84,2.6,0,0],"p07>p08":[0,1.23,1.75,0,0],"p08>p07":[0,1.75,1.23,0,0],"p08>p09":[0,2.6,2.03,0,0],"p09>p08":[0,2.03,2.6,0,0],"p09>p10":[0,1.98,1.3,0,0],"p10>p09":[0,1.5,1.98,0,0],"p10>p11":[0,1.5,1.3,0,0],"p11>p10":[0,1.5,1.3,0,0],"p11>p12":[0,1.5,1.3,0,0],"p12>p11":[0,1.5,1.3,0,0],"p12>p13":[0,1.5,1.3,0,0],"p13>p12":[0,1.5,1.3,0,0],"p13>p14":[0,1.5,1.3,0,0],"p13>p18":[0,1.46,1.3,0,0],"p14>p13":[0,1.5,1.3,0,0],"p14>p15":[1,3.56,3.56,1.6,1.5],"p18>p13":[0,1.5,1.3,0,0],"p18>p153":[0,1.46,1.3,0,0],"p15>p14":[1,3.56,3.56,0.1,-1.5],"p15>p153":[0,1.5,1.3,0,0],"p153>p15":[0,1.5,1.3,0,0],"p153>p18":[0,1.47,1.3,0,0],"p192>p20":[0,3.4,2.1,0,0],"p20>p192":[0,2.1,3.4,0,0],"p20>p21":[0,3.4,3.4,0,0],"p21>p20":[0,3.4,1.6,0,0],"p21>p22":[0,3.4,2,0,0],"p22>p21":[0,3.4,1.8,0,0],"p22>p24":[0,3.4,3.0,0,0],"p24>p22":[0,3.0,3.4,0,0],"p24>p26":[1,6.22,6.22,0.4,-4.5],"p26>p24":[1,6.22,6.22,4.9,4.5],"p26>p27":[0,3.4,2.6,0,0],"p27>p26":[0,2.6,3.4,0,0],"p27>p28":[0,3.4,3.4,0,0],"p28>p27":[0,3.4,3.4,0,0],"p28>p29":[0,3.4,3.2,0,0],"p29>p28":[0,3.4,3.4,0,0]},DI='p01 p02 p03 p04 p05 p06 p07 p08 p09 p10 p11 p12 p13 p14 p18 p15 p153 p192 p20 p21 p22 p24 p26 p27 p28 p29'.split(' ');
/* round the mound: where the path meets the horizon in each photo (degrees), so it stays put while one view hands over to the next */
const VPH={p192:{p20:28,'':211},p20:{p192:12.5,p21:221.5},p21:{p20:183,p22:31.5},p22:{p21:269.5,p24:121},p24:{p22:12.5,p26:221.5},p26:{p24:186.7,p27:22.5},p27:{p26:191.6,p28:12.5},p28:{p27:58,p29:272},p29:{p28:287,'':108}};
function pathOn(a,b){if(!VPH[a]||!VPH[b])return null;const v=VPH[a][b],n=Object.keys(VPH[b]).find(k=>k!==a);return v===undefined||n===undefined?null:[v/360,VPH[b][n]/360]}
let port=null,hall=null;
/* the gate, measured from its photograph (metres, turned to the arrow's direction): the wall runs 31.5 degrees off square, 11.2 m away */
function gateWalk(y0){const t=(x,z)=>{const c=Math.cos(y0*D2R),s=Math.sin(y0*D2R);return[x*c+z*s,x*s-z*c]},n=[Math.sin(-31.5*D2R),Math.cos(-31.5*D2R)],d=[2.12,14.41],N=t(...n),D=t(...d),A=t(d[0]-n[0]*6.5,d[1]-n[1]*6.5),E=t(d[0]+n[0]*2,d[1]+n[1]*2),L=t(d[0]+n[0]*9,d[1]+n[1]*9);
 const at=s=>{const a=2*s*(1-s),b=s*s;return[A[0]*a+E[0]*b,A[1]*a+E[1]*b]};
 return{wl:[N[0],N[1],11.2],dr:[D[0],D[1],2.2,4.62],E,ny:y0-31.5,at,fd:0,head:s=>{const c=at(s);return Math.atan2(L[0]-c[0],-(L[1]-c[1]))/D2R}}}
let mA=null,mB=null,mS=0,mF=0;let idA=null,idB=null,walkOn=false,camQ=[0,0,0],goD=[0,-1,1.2],soft=0,carry=0;
/* a path through time with a set speed at both ends, so one step can flow into the next */
function plan(s0,v0,v1,T,t0){return{s0,v0,v1,T,t0}}
function along(p,now){const x=clamp01((now-p.t0)/p.T),D=1-p.s0,a=p.v0*p.T,b=p.v1*p.T,x2=x*x,x3=x2*x;return{s:p.s0+a*x+x3*((10*D-6*a-4*b)+x*((-15*D+8*a+7*b)+x*(6*D-3*a-3*b))),v:(a+x2*(3*(10*D-6*a-4*b)+x*(4*(-15*D+8*a+7*b)+x*5*(6*D-3*a-3*b))))/p.T,x}}
const smoothW=x=>x*.55+smooth(x)*.45;
/* a damped turn: always continuous, whatever happens to its goal */
function spring(q,to,w,dt){const x=q.p-to,e=Math.exp(-w*dt),t=(q.v+w*x)*dt;q.p=to+(x+t)*e;q.v=(q.v-w*t)*e;return q.p}
const ev4=id=>{const e=env(id);return[e.R,e.H,EYE,0]};
function buildArrows(){arrows=[];lit=null;const s=S[cur],dist=Math.min(innerWidth<=700?3.7:2.9,env(cur).R*.82);for(const t in s.links)arrows.push({to:t,ps:yawOf(s.links[t],aCur),d:dist,z:1});forkUp()}
/* where the way divides, each arrow stands at its own side of the coffin, well apart, and says where it leads */
const FORK={p13:{u:0,p14:[-1,'West side','西侧'],p18:[1,'East side','东侧']}};let forks=[];
function forkUp(){for(const f of forks)f.el.remove();forks=[];const F=FORK[cur];if(!F)return;const h=Math.atan(Math.tan(baseFov()*D2R/2)*innerWidth/innerHeight)/D2R,y=Math.min(44,h*(innerWidth<=700?.68:.86));for(const a of arrows){const k=F[a.to];if(!k)continue;a.ps=yawOf(F.u,aCur)+k[0]*y;a.d=innerWidth<=700?3.7:5.1;const el=document.createElement('span');el.className='fork';el.textContent=k[ZHM?2:1];document.body.appendChild(el);const p=a.ps*D2R,q=a.d+.95,l=Math.hypot(q,EYE);forks.push({el,a,v:[Math.sin(p)*q/l,-EYE/l,-Math.cos(p)*q/l]})}}
function placeForks(){for(const f of forks){const q=project(f.v);f.el.style.visibility=q[2]?'visible':'hidden';f.el.style.opacity=arrowsOn;if(q[2])f.el.style.transform='translate3d('+q[0].toFixed(1)+'px,'+q[1].toFixed(1)+'px,0) translate(-50%,-100%)'}}
const noteEl=$('note');let noteT=0;function note(t){noteEl.textContent=tr(t);noteEl.classList.add('on');clearTimeout(noteT);noteT=setTimeout(()=>noteEl.classList.remove('on'),5200)}
const CH=[['神道','Spirit road',MAIN.slice(0,7)],['地宫','Inside the tomb',MAIN.slice(7)],['陵园','Garden path',RING]];
const chapOf=id=>CH.findIndex(c=>c[2].includes(id));
let auto=false,autoT=0,turnV=0,short=false;const SHORT=['p01','p03','p06','p11','p13','p14','p153'],shown=new Set();
function setAuto(on){auto=on;clearTimeout(autoT);const b=$('bAuto');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',tr(on?'Stop walking':'Walk the route for me'));b.textContent=tr(on?'Stop':short?'Short visit':'Auto walk');if(on)schedAuto(700)}
function schedAuto(ms){clearTimeout(autoT);if(!auto)return;autoT=setTimeout(()=>{if(!auto)return;if(busy||nt||document.hidden||how.classList.contains('on')||cuEl.classList.contains('on'))return schedAuto(900);if(MOM[cur]&&!shown.has(cur)){shown.add(cur);showNote(-1);openThen(1,()=>schedAuto(1500));return}if(short){const j=SHORT.indexOf(cur);if(j===SHORT.length-1){short=false;setAuto(false);setPlace();note('That was the short visit. Carry on from here, or open the map to go anywhere.');return}if(j>=0){go(SHORT[j+1]);return}}const l=MAIN.includes(cur)?MAIN:RING,i=l.indexOf(cur);if(i<0||i>=l.length-1){setAuto(false);return}go(l[i+1])},ms)}
function arrive(id,a){a=((a%360)+540)%360-180;const was=cur;cur=id;aCur=a;tgt=null;gaze=null;pA=st(id).pl;pB=null;rA=a*D2R;EA=ev4(id);camP=[0,0,0];mixv=0;dirty=true;seen.add(id);wNew=true;
 buildArrows();buildHots();arrowGoal=introOn?0:1;setTimeout(()=>{if(cur!==id)return;setPlace();momReady()},was===null?0:40);
 if(auto)schedAuto(labs?5200+Math.min(5200,noteOf(id,NT[id][0]).p.length*(ZHM?72:30)):6200);pump();try{history.replaceState(null,'','#'+id)}catch(e){}}
const seen=new Set();
function go(id,how2){if(!cur||!S[id]||introOn)return;if(busy){if(id!==tgt)queued=id;return}if(id===cur)return;
 if(nt)nt.close(1);hint(false);closeTip();turnId++;fovId++;const prev=cur,from=S[cur],to=S[id],hw=!RM&&how2!=='jump'?hallWalk(prev,id)||frontWalk(prev,id)||ringWalk(prev,id):null,walk=how2!=='jump'&&from.links[id]!==undefined||!!hw;
 {const L=MAIN.includes(id)?MAIN:RING,a=L.indexOf(prev),b=L.indexOf(id);dirR=a>=0&&b<a&&b>0?-1:1}
 busy=true;const au=walk?arriveU(id,prev):arriveU(id,'');tgt=id;gaze={id,u:au};focusAt=performance.now();puck=null;arrowGoal=0;hotEls.forEach(o=>o.el.classList.remove('in'));hotsEl.style.pointerEvents='none';document.body.classList.add('leaving');markNext(id);
 const gA=walk&&!RM&&!hw?wMesh(prev,id):null,gB=gA&&wMesh(id,prev),gD=gB?(WP[prev+'>'+id]?WP[prev+'>'+id][0]:WP[id+'>'+prev][1]):0,wk=walk&&!gB&&!hw&&WK[prev+'>'+id]||null;const po=walk&&!RM&&!hw&&!gB?pathOn(prev,id):null;let ps,aB;const gw=walk&&!RM&&prev==='p01'&&id==='p02'?gateWalk(yawOf(from.links[id],aCur)):null;if(hw){ps=hw.ps=yawOf(hw.uA,aCur);aB=(hw.uB-.75)*360-ps}else if(walk){ps=gw?gw.ny:yawOf(from.links[id],aCur);aB=po?(po[1]-.75)*360-yawOf(po[0],aCur):(au-.75)*360-ps-(wk?wk[4]:0)}else{ps=yaw;aB=(au-.75)*360-yaw}
 const dy=walk?adiff(yaw,gw?gw.head(0):ps):0,t0=performance.now(),v0=carry;carry=0;const sy={p:0,v:turnV},sp={p:pitch,v:0};turnV=0;const y0=yaw,om=(Math.abs(dy)>40?6.2:7-2*Math.min(1,Math.abs(dy)/60))/1000;const big=Math.abs(dy)>40?300+Math.abs(dy)*9:0,aim=ms=>{const x=big?clamp01(ms/big):1;return dy*x*x*x*(10-15*x+6*x*x)};   /* a wide turn gathers and settles like a head, it does not snap round */
 let last=t0,clk=0;look[0]=look[1]=0;vy=vp=0;growPlate(id);pump();
 animate(now=>{const ms=now-t0,dt=Math.min(50,Math.max(0,now-last));last=now;clk+=dt;if(walk)spring(sy,aim(clk),om,dt);yaw=y0+sy.p+look[0];pitch=sp.p+look[1];clampP();const pl=st(id).pl;
  if(pl&&(walk&&!RM||crispAt(id,au)||(pl.has&&ms>2600&&good(id)))){document.body.classList.remove('waiting');start(now);return false}
  if(ms>500)document.body.classList.add('waiting');progress();
  if(ms>20000||(ms>3000&&st(id).lo.n>1&&st(id).md.n>1)){busy=false;tgt=null;gaze=null;queued=null;document.body.classList.remove('waiting','leaving');hotsEl.style.pointerEvents='';arrowGoal=1;hotEls.forEach(o=>o.el.classList.add('in'));markNext(null);dirty=true;if(auto)setAuto(false);
   note('That view did not load. Check your connection, then try again.');const q=st(id);for(const s of[q.lo,q.md,...q.t]){s.n=0;s.r=0}pump();return false}});
 function start(t1){const ea=env(cur),eb=env(id),real=walk&&!RM,WA=real?(wk?wk[1]:Math.min(ea.D,eb.D+1)):0,WB=real?(wk?wk[2]:WA):0,pr=(ps+(wk?wk[3]:0))*D2R,h0=hw?hw.mid?.02:hw.r?.08:.05:po?.1:.16,h1=hw?hw.mid?.06:hw.r?.2:(hw.f&&hw.f.h[1]?.13:.2):po?.28:gB?.37:.43,ux=Math.sin(pr),uz=-Math.cos(pr),pb=po&&to.links[prev]!==undefined?(yawOf(to.links[prev],aB)+180)*D2R:pr,bx=Math.sin(pb),bz=-Math.cos(pb),exact=!!(wk&&wk[0]);
  pB=st(id).pl;rB=aB*D2R;EB=ev4(id);idA=cur;idB=id;walkOn=real&&!!depT;goD=[ux,uz,Math.min(1.75,Math.atan(Math.hypot(Math.tan(fov*D2R/2),Math.tan(fov*D2R/2)*W/H))+.3)];mA=gA;mB=gB;mF=ps*D2R;mS=0;if(gB)walkOn=true;port=gw;hall=hw;if(gw||hw)walkOn=false;moving=true;mip(pB);mip(pA);let df=0;
  if(walk){const L=MAIN.includes(id)?MAIN:RING,ii=L.indexOf(id),pi=L.indexOf(prev),nx=pi>=0?L[ii+(ii>pi?1:-1)]:null;if(nx&&(to.links[nx]!==undefined||lookU(id,nx)!==null)){const d=adiff(ps,yawOf(lookU(id,nx)??to.links[nx],aB));if(Math.abs(d)>12&&Math.abs(d)<150)df=d}}
  if(hw||po){const d=adiff(ps,yawOf(au,aB));df=Math.abs(d)<150?d:0}else if(walk&&!df&&to.face!==undefined){const d=adiff(ps,yawOf(to.face,aB));if(Math.abs(d)>12&&Math.abs(d)<150)df=d}
  const T1=RM?450:gw?2900:walk?(hw?1700+hw.L*(hw.f?120:hw.r?85:230)+(hw.f&&hw.f.slow||0):gB?1400+Math.min(1000,gD*125):exact?Math.min(2700,1500+WA*160):po?2250:1950)+Math.min(520,Math.max(0,Math.abs(dy)-25)*4)+Math.min(450,Math.abs(df)*3):1250,i0=ind,i1=inside(id)?1:0,cross=i0!==i1?(i1?.3:-.12):0;
  /* metres per ms carried over from the step before */
  let vt=t1,rate=1,lost=false;const crisp=()=>crispAt(id,au);let P=plan(0,WA?Math.min(v0/WA,2.2/T1):0,0,T1-(v0?250:0),t1+(hw?Math.min(1350,Math.max(0,Math.abs(dy)-50)*10):Math.min(760,Math.max(0,Math.abs(dy)-60)*6.5))),chain=null;const hold=Math.min(.22,Math.max(0,Math.abs(dy)-30)/400);
  animate(now=>{const dt=Math.min(50,Math.max(0,now-last));last=now;
   /* you set off at once. The next photo is only ever shown sharp: until it is, the walk gently slows before the change-over */
   if(walk&&!RM){const s0=along(P,vt).s,late=now-t1;let g=1;if(s0<h1&&s0>h0&&!crisp()){if(late>15000&&!good(id))lost=true;if(!(late>7000&&good(id)))g=Math.max(0,(h1-.015-s0)/(h1-h0-.015))}if(lost)g=-1;rate+=(g-rate)*Math.min(1,dt/(g<rate?90:160));if(s0>h1-.015&&s0<h1&&rate<.02&&!lost)rate=0;vt=Math.max(t1,vt+dt*rate);document.body.classList.toggle('waiting',rate<.35&&late>900)}else vt=now;
   if(lost&&vt<=t1){moving=false;walkOn=false;port=hall=null;mA=mB=null;mb=soft=mixv=0;camP=[0,0,0];pB=null;busy=false;tgt=null;gaze=null;queued=null;document.body.classList.remove('waiting','leaving');hotsEl.style.pointerEvents='';arrowGoal=1;hotEls.forEach(o=>o.el.classList.add('in'));markNext(null);dirty=true;if(auto)setAuto(false);note('That view did not load. Check your connection, then try again.');for(const x of[st(id).lo,st(id).md,...st(id).t]){x.n=0;x.r=0}pump();return false}
   let q=along(P,vt);
   /* the next step is already asked for and ready: keep walking instead of stopping */
   if(real&&queued&&queued!==chain&&q.x<.8&&to.links[queued]!==undefined){const p2=st(queued).pl;if(p2&&p2.has&&good(queued)&&Math.abs(adiff(ps,yawOf(to.links[queued],aB)))<70){chain=queued;const left=Math.max(420,(P.T-(vt-P.t0))*.8);P=plan(q.s,q.v,Math.min(.0016*1.6/WB,1.3*(1-q.s)/left+.0002),left,vt);q=along(P,vt)}}
   const t=q.x,s=clamp01(walk?q.s:ease(t));
   if(gw)spring(sy,adiff(y0,gw.head(s)),om,dt);else if(walk)spring(sy,aim(clk+=dt)+df*smooth(clamp01((s-.45)/.45)),om,dt);spring(sp,-3,.0042,dt);yaw=y0+sy.p+look[0];pitch=sp.p+look[1];clampP();
   const sa=s,sb=s-1;camP=[ux*WA*sa,0,uz*WA*sa];camQ=[bx*WB*sb,0,bz*WB*sb];cBp=[camP[0]-camQ[0],0,camP[2]-camQ[2]];if(gw){const c=gw.at(s);camP=[c[0],0,c[1]];cBp=[gw.E[0],0,gw.E[1]];gw.fd=smooth(clamp01((s-.05)/.3))}
   if(hw)hw.s=s;mS=s;mb=real?Math.pow(Math.min(1,Math.max(0,q.v*rate*T1/1.75-.12)),1.6):0;const m=walk?smooth(clamp01(gB?(s-.36)/.28:po?(s-.27)/.46:(s-.42)/.16)):smooth(clamp01((t-.2)/.6));mixv=gw?clamp01(s*1.02):m;mb*=gw?.68:hw?hw.r?.62:.5:.72;ind=i0+(i1-i0)*m;dim=(walk?0:.42*Math.pow(Math.sin(Math.PI*t),2))+cross*smooth(clamp01(s*1.6));soft=real?Math.min(1,Math.min(now-t1,Math.max(0,P.t0+P.T-vt))/260):0;if(chain||v0)soft=chain&&t>.5?1:v0&&now-t1<260?1:soft;
   if(!walk&&!RM)jz=1-.05*Math.sin(Math.PI*t);
   if(t<1)return;jz=1;mb=0;moving=false;walkOn=false;port=hall=null;mA=mB=null;busy=false;const go2=queued;queued=null;if(go2&&go2===chain){carry=P.v1*WB;turnV=sy.v}else{soft=0;vy=sy.v*16.667;if(Math.abs(vy)<.004)vy=0}arrive(id,aB);ind=i1;document.body.classList.remove('leaving');hotsEl.style.pointerEvents='';
   if(cross){const s=performance.now();animate(n=>{const k=clamp01((n-s)/1900);dim=cross*(1-smooth(k));if(k>=1){dim=0;return false}})}else dim=0;
   if(go2&&go2!==cur)go(go2);return false})}}
/* ---------- the story, set in the scene: what each label points at, and what it says ---------- */
/* px,py: where the object sits in the 1280x800 arrival view, or u,v on the photograph itself. The words come from the stop texts. */
const NT={
p01:[{at:[656,118],ap:[650,315],s:1,t:['The Eternal Tomb','永恒之陵']}],
p02:[{at:[628,372],s:1,t:['One straight line','一条中轴线']},{at:[892,352],i:'ani',d:'b'}],
p03:[{at:[985,372],ap:[805,330],s:1,t:['On guard for the emperor','为皇帝守陵'],d:'b'}],
p04:[{at:[632,392],s:1,t:['The tomb is straight ahead','墓门就在前方'],f:p=>{const i=p.search(/Keep going|继续直行/);return p.slice(i)+(ZHM?'':' ')+p.slice(0,i).trim()}},{at:[350,372],i:'off',d:'b'}],
p05:[{at:[1130,430],ap:[805,355],s:1,t:['Waiting for orders','听候差遣'],d:'l',g:'ring'}],
p06:[{at:[640,250],s:1,t:['The mound','墓冢'],g:'ring',f:p=>p.replace(' on the left','').replace('左侧','')}],
p07:[{at:[645,470],s:1,t:['A room inside a hill','土丘里的石室'],g:'ring'}],
p08:[{at:[640,330],s:1,t:['Into the hill','走进土丘']}],
p09:[{at:[790,262],ap:[745,230],s:1,t:['Why everything is curved','为何处处是拱'],g:'how'}],
p10:[{at:[420,190],ap:[815,205],s:1,t:['Mistaken for a lute platform','曾被误认作琴台'],d:'l'},{uv:[.28,.52],i:'board'},{uv:[.84,.49],i:'board'}],
p11:[{at:[640,300],s:1,t:['Three rooms in a row','三室相连']},{uv:[.36,.5],i:'doors'}],
p12:[{at:[812,300],s:1,t:['Built on the ground','建在地面上']},{at:[640,150],how:1},{at:[640,650],ph:'3839',g:'band',d:'r'}],
p13:[{at:[600,520],in:'parts',s:2},{at:[636,350],ph:'wj',t:['Wang Jian himself','王建本人']},{at:[640,150],how:1},{uv:[.955,.75],in:'band',ph0:'3839'}],
p14:[{at:[860,520],s:1,t:['Who played what','谁演奏什么'],d:'l',g:'band'},{uv:[.79,.765],ph:'3855'},{uv:[.845,.775],ph:'3854'},{uv:[.905,.775],ph:'3841'}],
p18:[{at:[430,560],ap:[500,500],s:1,t:['They lift the coffin','托起棺椁的人'],g:'guard'},{uv:[.31,.825],ph:'3860'},{uv:[.36,.67],ph:'3840'}],
p15:[{at:[800,290],ap:[735,215],s:1,t:['A row of arches','一道道石券'],g:'how'},{at:[960,540],ph:'3849'},{uv:[.12,.79],ph:'3857'}],
p153:[{at:[640,520],s:1,t:['Wang Jian','王建'],ph:'wj',keep:1},{uv:[.975,.675],ph:'3849'}],
p192:[{at:[610,420],s:1,t:['A lap of the hill','绕土丘一圈'],g:'back'}],
p20:[{at:[790,440],s:1,t:['Holding back the hill','挡住泥土'],g:'back'}],
p21:[{at:[812,290],s:1,t:['All of it is man-made','全由人工堆成'],g:'back'}],
p22:[{at:[812,300],s:1,t:['Roots that hold it together','树根固土'],g:'back'}],
p24:[{at:[812,320],s:1,t:['The tomb is under here','墓室就在下面'],g:'back'}],
p26:[{at:[790,470],s:1,t:['Old stone and new stone','旧石与新石'],g:'back'}],
p27:[{at:[812,310],s:1,t:['Heading back','往回走'],g:'back'}],
p28:[{at:[120,300],ap:[450,280],s:1,t:['Halls through the trees','树后的展厅'],g:'back'}],
p29:[{at:[640,420],s:1,t:['A full lap','走完一圈'],g:'back'}]};
/* the heading each arrival view was measured at */
const NA={p01:111,p02:-64.8,p03:-157.68,p04:-159.84,p05:114.48,p06:114.7,p07:110,p08:136.8,p09:92.5,p10:124,p11:133,p12:112.5,p13:90,p18:-75,p14:-56,p15:43.2,p153:-70.2,p192:118,p20:-48.5,p21:121.5,p22:-149,p24:-48.5,p26:112.5,p27:102.5,p28:2,p29:-162};
/* ap: the spot to use on a phone, whose view is narrower */
for(const k in NT)for(const n of NT[k])for(const[f,g]of[['at','uv'],['ap','up']])if(n[f]){const m=1/Math.tan(71.43078*D2R/2),a=(n[f][0]/640-1)/(m*.625),b=(1-n[f][1]/400+m*Math.tan(-3*D2R))/m;n[g]=[(((Math.atan(a)/D2R+NA[k])/360+.75)%1+1)%1,.5-Math.atan(b/Math.hypot(a,1))/Math.PI]}
const dirOf=uv=>{const y=yawOf(uv[0],aCur)*D2R,p=(.5-uv[1])*Math.PI;return[Math.cos(p)*Math.sin(y),Math.sin(p),-Math.cos(p)*Math.cos(y)]},spot=o=>o.vp&&isPh()?o.vp:o.v;
const LN={ring:['Walk round the mound','去墓冢环道走走',()=>go('p192','jump')],back:['Back to the walk','回到主路线',()=>go(cur==='p29'?'p05':'p06','jump')],how:['See how the arches hold the hill','看石券如何托起墓冢',()=>openHow()],band:['Meet all twenty-four','认识全部二十四人',()=>openIns('band')],guard:['Meet the twelve guardians','认识十二神',()=>openIns('guard')],parts:['See it from above','从上方俯瞰',()=>openIns('parts')]};
const pk=a=>a[ZHM?1:0];
/* the first sentence or two in the label, the rest behind "Read on" */
function cut(p){const a=ZHM?p.match(/[^。！？]+[。！？]?/g):p.split(/(?<=[.!?”])\s+(?=[A-Z0-9“])/),lim=ZHM?74:172;let s=a[0],i=1;if(a[1]&&(s+a[1]).length<=lim)s+=(ZHM?'':' ')+a[i++];return[s,a.slice(i).join(ZHM?'':' ')]}
function noteOf(id,n){const s=S[id],o={t:'',p:'',m:'',a:'',ph:n.ph||'',g:n.g||''};
 if(n.how){o.t=pk(['Stone arches','石券']);o.p=pk(['Fourteen sandstone arches carry the weight of the mound down into the side walls. The ceiling was once painted sky blue and the walls red.','十四道红砂岩拱券撑起墓顶，把墓冢的重量传到两侧的墙壁上。当年券顶涂成天青色，壁面则是朱红色。']);o.g='how'}
 else if(n.in){const d=IN[n.in].o;o.t=n.in==='parts'?pk(['His coffin lay here','他的棺椁就在这里']):d.t;[o.p,o.m]=cut(d.p);o.g=n.in;if(n.s===2){o.m+=(o.m?'\n':'')+s.p;o.a=s.a}else o.a='',o.m+=(o.m?'\n':'')+d.w}
 else if(n.s){o.t=pk(n.t);[o.p,o.m]=cut((n.f||(x=>x))(s.p));o.a=s.a;if(n.ph)o.m+=(o.m?'\n':'')+PH[n.ph][2]}
 else if(n.i){const d=INFO[n.i];o.t=d[1];[o.p,o.m]=cut(d[2]);o.a=d[3]}
 else{const d=PH[n.ph];o.t=n.t?pk(n.t):d[1];[o.p,o.m]=cut(d[2]);o.a=d[3]}
 if(n.ph0)o.ph=n.ph0;return o}
const hotsEl=$('hots'),say=$('say'),lnP=$('ln').firstElementChild;let hotEls=[],quietFocus=false,nAct=-1,actPin=false,cand=-1,candT=0,sayT=0,sayN=null,sw=0,sh=0,shut=-1,shutAt=[0,0];
let labs=true;try{labs=localStorage.getItem('yl-labels')!=='0'}catch(e){}
function setLabs(on){labs=on;try{localStorage.setItem('yl-labels',on?'1':'0')}catch(e){}document.body.classList.toggle('nolab',!on);$('bTag').setAttribute('aria-pressed',on);if(on){shut=-1;firstNote()}else showNote(-1);dirty=true}
$('bTag').onclick=()=>{setLabs(!labs);if(labs&&!busy&&!introOn&&!hotEls.some(o=>o.vis))faceStory()};
/* turn to what this stop is about, level the view, and let it speak */
function faceStory(){if(!hotEls.length)return;const id=cur,uv=isPh()&&NT[cur][0].up||NT[cur][0].uv,y=yawOf(uv[0],aCur),far=hotEls[0].vis===false||Math.abs(pitch)>25,p0=pitch,t0=performance.now();shut=-1;
 if(!far){actPin=[yaw,pitch];return showNote(0)}turnTo(y);const n0=turnId;animate(n=>{if(turnId!==n0||busy)return false;const k=clamp01((n-t0)/900);pitch=p0+(-3-p0)*ease(k);dirty=true;if(k>=1)return false});
 setTimeout(()=>{if(cur!==id||busy||turnId!==n0)return;actPin=[yaw,pitch];showNote(0)},980)}
function buildHots(){hotsEl.textContent='';hotEls=[];showNote(-1,1);shut=-1;const L=NT[cur]||[];
 L.forEach((n,i)=>{const el=document.createElement('button');el.className='hot';el.setAttribute('aria-label',noteOf(cur,n).t);el.style.visibility='hidden';el.innerHTML='<i></i>';
  el.onclick=e=>{e.stopPropagation();if(auto)setAuto(false);if(nAct===i&&say.classList.contains('on')){shut=i;shutAt=[yaw,pitch];showNote(-1)}else{shut=-1;actPin=[yaw,pitch];showNote(i)}};
  el.onfocus=()=>{if(!quietFocus&&el.matches(':focus-visible')&&!busy){turnTo(yawOf(n.uv[0],aCur));shut=-1;actPin=[yaw,pitch];showNote(i)}};
  hotsEl.appendChild(el);hotEls.push({el,v:dirOf(n.uv),vp:n.up?dirOf(n.up):null,vis:null});if(!introOn)setTimeout(()=>el.classList.add('in'),320+i*120)});
 if(!introOn)setTimeout(firstNote,RM?60:620,cur)}
/* on arriving, the stop introduces itself */
function firstNote(id){if(!labs||introOn||busy||nt||(id&&id!==cur)||nAct>=0||shut>=0||!hotEls.length)return;dirty=true;if(hotEls[0].vis!==false){actPin=[yaw,pitch];showNote(0)}}
function showNote(i,now){if(i===nAct)return;nAct=i;cand=-1;clearTimeout(candT);clearTimeout(sayT);say.classList.remove('on');$('ln').classList.remove('on');hotEls.forEach((o,k)=>o.el.classList.toggle('a',k===i));if(i<0){if(now)say.textContent='';return}
 sayT=setTimeout(()=>{fillNote(i);placeSay();say.classList.add('on');$('ln').classList.add('on')},now||RM?0:190)}
function fillNote(i,more){const n=NT[cur][i],o=noteOf(cur,n);sayN=o;const x=o.m||o.a,G=LN[o.g],br=t=>t.split('\n').map(q=>`<p>${esc(q)}</p>`).join('');
 say.classList.toggle('more',!!more);say.innerHTML=(o.ph?`<button class="sp" aria-label="${tr('See the photo full size')}"><img src="${net.at()}ph/s/${o.ph}.webp?v=12" data-l="ph/s/${o.ph}.webp?v=12" onerror="if(this.dataset.l){this.src=this.dataset.l;this.dataset.l=''}" alt="" decoding="async"></button>`:'')+`<h3>${esc(o.t)}</h3><div class="sb"><p>${esc(o.p)}</p>${more&&o.m?br(o.m):''}${more&&o.a?`<p class="sa">${esc(o.a)}</p>`:''}</div><div class="sl">${x?`<button class="sm" aria-expanded="${!!more}">${tr(more?'Less':'Read on')}</button>`:''}${G?`<button class="sg">${pk(G)}</button>`:''}</div>`;
 const q=c=>say.querySelector(c);if(q('.sp'))q('.sp').onclick=()=>openCU(o.ph);if(q('.sm'))q('.sm').onclick=()=>{if(auto)setAuto(false);actPin=[yaw,pitch];fillNote(i,!more);placeSay();const b=say.querySelector('.sm');b&&b.focus({preventScroll:true})};if(q('.sg'))q('.sg').onclick=()=>{if(auto)setAuto(false);G[2]()};
 if(o.g==='band'||o.g==='guard'||o.g==='parts'||o.g==='then')insReady();sw=say.offsetWidth;sh=say.offsetHeight}
/* the words sit beside the object and move with it; on a phone they rest above the buttons and only the line moves */
function placeSay(){if(nAct<0||!hotEls[nAct])return;const q=project(spot(hotEls[nAct])),x=q[0],y=q[1],R=W-(mapP.classList.contains('on')?mapP.offsetWidth:0),d=NT[cur][nAct].d||'r';
 if(isPh()){const t=say.offsetTop,X=Math.max(28,Math.min(W-28,x));lnP.setAttribute('d',q[2]&&y<t-30?`M${X.toFixed(1)} ${(y+13).toFixed(1)}V${t-8}`:'');return}
 let G=W<1000?70:112;const top0=112,bot=H-124;let X,Y,l;
 if(d==='b'&&y+64+sh<=bot+30){X=Math.max(28,Math.min(R-sw-28,x-22));Y=y+64;l=`M${x.toFixed(1)} ${(y+13).toFixed(1)}V${(Y-10).toFixed(1)}`}
 else{let s=d==='l'?-1:1;const fits=(k,g)=>k>0?x+g+sw<R-24:x-g-sw>24;if(!fits(s,G)){if(fits(s,46))G=s>0?R-24-sw-x:x-24-sw;else if(fits(-s,46)){s=-s;if(!fits(s,G))G=s>0?R-24-sw-x:x-24-sw}}X=s>0?x+G:x-G-sw;X=Math.max(24,Math.min(R-sw-24,X));Y=Math.max(top0,Math.min(Math.max(top0,bot-sh),y-Math.min(sh/2,96)));const ex=s>0?X-14:X+sw+14,ey=Math.max(Y+16,Math.min(Y+sh-12,y)),a=Math.atan2(ey-y,ex-x);l=(ex-x)*s>18?`M${(x+Math.cos(a)*13).toFixed(1)} ${(y+Math.sin(a)*13).toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`:''}
 say.style.transform=`translate3d(${Math.round(X)}px,${Math.round(Y)}px,0)`;lnP.setAttribute('d',l)}
function placeHots(){if(!hotEls.length)return;const ph=isPh(),cx=W/2,cy=H*.48,Rm=ph?W*.4:Math.min(W,H)*.36;let nb=-1,nd=1e9,ad=1e9;const top=ph&&nAct>=0&&say.classList.contains('on')?say.offsetTop-6:H-10;
 hotEls.forEach((o,i)=>{const q=project(spot(o)),x=q[0],y=q[1],vis=q[2]&&x>8&&x<W-8&&y>(ph?84:92)&&y<top&&!boxes.some(r=>x>r[0]-14&&x<r[0]+r[2]+14&&y>r[1]-14&&y<r[1]+r[3]+14);if(vis!==o.vis){o.vis=vis;o.el.style.visibility=vis?'visible':'hidden'}
  if(vis)o.el.style.transform='translate3d('+Math.round(x*2)/2+'px,'+Math.round(y*2)/2+'px,0)';const d=q[2]?Math.hypot(x-cx,y-cy):1e9;if(vis&&d<nd){nd=d;nb=i}if(i===nAct)ad=q[2]&&x>-30&&x<W+30&&y>40&&y<H+20?d:1e9});
 if(nAct>=0){placeSay();if(ad>1e8){actPin=false;showNote(-1)}}
 if(!labs||busy||introOn||nt||!hotEls[0].el.classList.contains('in'))return;
 /* whatever you turn to look at speaks next, one thing at a time */
 if(shut>=0&&(Math.abs(adiff(shutAt[0],yaw))>11||Math.abs(shutAt[1]-pitch)>8))shut=-1;let want=nAct;if(actPin&&(Math.abs(adiff(actPin[0],yaw))>11||Math.abs(actPin[1]-pitch)>8))actPin=false;if(!actPin&&shut<0&&nb>=0&&nb!==nAct&&nd<Rm&&(nAct<0||nd<ad*.7))want=nb;else if(nAct>=0&&!actPin&&ad>Rm*1.7)want=-1;
 if(want!==nAct){if(want!==cand){cand=want;clearTimeout(candT);candT=setTimeout(()=>{const w=cand;cand=-1;if(busy||!labs)return;actPin=false;showNote(w)},260)}}else if(cand!==-1){cand=-1;clearTimeout(candT)}}

/* ---------- caption and next stop ---------- */
const mapP=$('mapP'),capEl2=$('cap2');let boxes=[];
/* where the caption and the map lie, so figures never sit underneath them */
function rects(){boxes=[mapP,capEl2,$('nx')].filter(e=>e===capEl2||e.id==='nx'||e.classList.contains('on')).map(e=>[e.offsetLeft,e.offsetTop,e.offsetWidth,e.offsetHeight]);over=dirty=true}
function countOf(id){const i=MAIN.indexOf(id);return i>=0?[i+1,MAIN.length]:[RING.indexOf(id)+1,RING.length]}
function thumb(el,id,from){const b=st(id).md.b||st(id).lo.b||null,u=arriveU(id,from||'');let src='';el._w=null;if(b instanceof Blob&&b.size)src=thumbURL(id,b);else if(b instanceof Image)src=b.src;else{el._w=[id,from];el.style.backgroundImage='none';return}
 const w=el.clientWidth||86,h=el.clientHeight||w,iw=Math.max(w*3.9,h*2.5),f=((u%1)+1)%1;el.style.backgroundImage='url("'+src+'")';el.style.backgroundSize=iw.toFixed(0)+'px auto';el.style.backgroundPosition=(w/2-f*iw).toFixed(0)+'px '+(h/2-iw*.25).toFixed(0)+'px'}
function thumbsIn(id){const e=$('mpI');if(e._w&&e._w[0]===id)thumb(e,...e._w)}
const TU={};function thumbURL(id,b){if(!TU[id]||TU[id].b!==b){if(TU[id])URL.revokeObjectURL(TU[id].u);TU[id]={b,u:URL.createObjectURL(b)}}return TU[id].u}
let nxGo=null;
function credZh(y,t){const Y='<a href="https://commons.wikimedia.org/wiki/File:20250512_Middle_room_of_the_Yong_Ling.jpg" target="_blank" rel="noopener">Yumeto 拍摄的照片</a>（CC BY-SA 4.0，有改动）',g='本画面以相同许可协议共享。';return(y?'墓室光线太暗，360相机没能拍清墙面，这里的墙壁根据'+Y+'重建，'+g:'')+(y||t?'没有照片拍到的墙面和地面，借用了旁边的石料和地砖'+(t?'，参考'+Y+'，'+g:'。'):'')+(['p14','p18','p15'].includes(cur)?'近处墙面的石纹取自<a href="https://commons.wikimedia.org/wiki/File:王建墓03427.jpg" target="_blank" rel="noopener">Augusthaiho 拍摄的墓中石刻照片</a>（CC BY-SA 4.0，有改动）。':'')+(cur==='p11'?'左侧门扇在360照片中被截断，现参照右侧门扇补全。':'')}
function setPlace(){const s=S[cur],list=MAIN.includes(cur)?MAIN:RING,i=list.indexOf(cur);$('cT').textContent=s.en;$('cT').setAttribute('aria-label',s.en+'. '+tr('About this place'));$('cZh').textContent=s.zh;
 {const c=$('plC');if(c){const y=['p11','p12','p13','p14','p18'].includes(cur),t=['p10','p15','p153'].includes(cur);$('plD').style.display=y||t?'':'none';c.innerHTML=ZHM?credZh(y,t):(y?'The tomb was too dark for the 360 camera, so the walls here are rebuilt from a sharp <a href="https://commons.wikimedia.org/wiki/File:20250512_Middle_room_of_the_Yong_Ling.jpg" target="_blank" rel="noopener">photograph by Yumeto</a> (CC BY-SA 4.0, changed). This view is shared under the same licence. ':'')+(y||t?'Where no photo shows a wall or a floor, its stones and tiles are borrowed from the ones nearby'+(t?', using a photograph by Yumeto (CC BY-SA 4.0, changed). This view is shared under the same licence':'')+'.':'')+(['p14','p18','p15'].includes(cur)?' Close up, the wall’s grain comes from a <a href="https://commons.wikimedia.org/wiki/File:王建墓03427.jpg" target="_blank" rel="noopener">photograph of the tomb’s carved stone by Augusthaiho</a> (CC BY-SA 4.0, changed).':'')+(cur==='p11'?' The left door was cut off in the 360 picture and is completed from its twin on the right.':'')}}
 const end=i>=list.length-1,nx=end?(list===MAIN?'p192':'p05'):list[i+1];nxGo=()=>go(nx,end?'jump':undefined);const sj=short?SHORT.indexOf(cur):-1;if(sj>=0&&sj<SHORT.length-1)nxGo=()=>go(SHORT[sj+1]);nxN=sj>=0&&sj<SHORT.length-1?S[SHORT[sj+1]].en:end?tr(list===MAIN?'Garden path':'Rejoin the walk'):S[nx].en;$('bNext').setAttribute('aria-label',tr('Next stop: ')+nxN);
 const bp=$('bPrev');bp.disabled=i<=0;pvN=i>0?S[list[i-1]].en:'';bp.setAttribute('aria-label',i>0?tr('Back to ')+pvN:tr('Back'));bp.onclick=()=>{if(i>0)go(list[i-1])};
 const era1=!!MOM[cur];$('era').classList.toggle('on',era1);document.body.classList.toggle('mom',era1);if(era1&&!window.__asked){window.__asked=1;$('era').classList.add('ask')}renderCap();drawPlan();capEl2.classList.remove('enter');void capEl2.offsetWidth;capEl2.classList.add('enter');rects()}
let nxN='',pvN='';for(const[b,f]of[['bNext',()=>nxN],['bPrev',()=>pvN]]){const e=$(b);e.addEventListener('pointerenter',v=>{if(v.pointerType==='touch'||!f())return;const r=e.querySelector('svg').getBoundingClientRect();tipAt(f(),r.left+r.width/2,r.top-66,1)});e.addEventListener('pointerleave',()=>closeTip());e.addEventListener('click',()=>closeTip())}
$('bNext').onclick=()=>nxGo&&nxGo();
/* the measured rule under the head */
const capEl=$('rule');
function buildCap(){capEl.innerHTML=CH.map((c,k)=>`<div class="gp" style="flex:${c[2].length}">${c[2].map(id=>`<button class="tk" data-id="${id}" aria-label="${esc(S[id].en)}"><i></i></button>`).join('')}</div>`).join('');
 capEl.querySelectorAll('.tk').forEach(b=>{const id=b.dataset.id;b.onclick=()=>{closeTip();if(id!==cur)go(id,S[cur].links[id]!==undefined?undefined:'jump')};b.onmouseenter=()=>{const r=b.getBoundingClientRect();tipAt(S[id].en,r.left-1,r.bottom+2)};b.onmouseleave=closeTip});const q=()=>capEl.inert=isPh();q();addEventListener('resize',q)}
function renderCap(){const ci=chapOf(cur),mi=MAIN.indexOf(cur),ri=RING.indexOf(cur);
 capEl.querySelectorAll('.tk').forEach(b=>{const id=b.dataset.id,a=MAIN.indexOf(id),r=RING.indexOf(id);b.className='tk'+(id===cur?' now':(a>=0?(ri>=0||a<mi):(ri>=0&&r<ri))?' past':'');if(id===cur)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});}
function markNext(id){capEl.querySelectorAll('.tk').forEach(b=>b.classList.toggle('next',b.dataset.id===id))}
/* the map opens beside the view */
function showMap(on){if(mapP.classList.contains('on')===on)return;mapP.classList.toggle('on',on);mapP.inert=!on;$('bMap').setAttribute('aria-expanded',on);if(on){drawPlan();pick(cur)}else if(mapP.contains(document.activeElement))$('bMap').focus({preventScroll:true});document.body.classList.toggle('mapped',on);rects();dirty=true}
$('bMap').onclick=()=>showMap(!mapP.classList.contains('on'));$('mX').onclick=()=>showMap(false);
/* the name of the place brings back what it has to say */
$('cT').onclick=()=>{if(busy)return;if(!labs)return setLabs(true);faceStory()};
$('mark').onclick=()=>{if(!introOn&&cur!=='p01')go('p01','jump')};
/* phones: pull the map down to close it */
{const h=mapP.querySelector('.p-h');let y0=null;h.addEventListener('pointerdown',e=>{y0=e.clientY});const end=e=>{if(y0===null)return;const d=e.clientY-y0;y0=null;if(isPh()&&d>24)showMap(false)};h.addEventListener('pointerup',end);h.addEventListener('pointercancel',end);h.addEventListener('pointermove',e=>{if(y0!==null&&isPh()&&Math.abs(e.clientY-y0)>40)end(e)})}
/* ---------- site map ---------- */
const map=document.getElementById('map');
/* inside the chamber, up the map is along the vault */
const UPN={p13:.992,p14:.571,p18:.572,p15:.846},upN=()=>UPN[cur]||S[cur].uN;
/* a site plan in line: the mound as contours, the tomb rooms as walls, the route as a thin line */
function drawMap(){const P=id=>[POS[id][0],-POS[id][1]],w=a=>`rgba(255,255,255,${a})`,T='font-family="EB Garamond,Georgia,serif"';let h='<g fill="none" stroke-width=".35" vector-effect="non-scaling-stroke">';
 h+=`<path d="M-54 6H54M-54 12H54" stroke="${w(.3)}"/>`;
 [40,33.5,27,20.5].forEach((r,i)=>h+=`<circle cx="0" cy="-88" r="${r}" stroke="${w(i?.2:.62)}"/>`);
 h+=`<path d="M-3.6 -100.5V-73.5H-1.3M1.3 -73.5H3.6V-100.5Z M-3.6 -80.5H-1.3M1.3 -80.5H3.6M-3.6 -93.5H-1.3M1.3 -93.5H3.6" stroke="${w(.85)}" stroke-width=".55"/>`;
 h+=`<path d="M-34 -30h20v13h-20zM14 -30h20v13h-20z" stroke="${w(.42)}"/></g>`;
 h+=`<text x="50" y="10.7" font-size="4.6" text-anchor="end" fill="${w(.62)}">${tr('Yongling Road')}</text><text x="0" y="-138.5" font-size="5.6" text-anchor="middle" fill="${w(.9)}"><tspan font-family="Noto Serif SC,serif" font-size="4.6">墓冢</tspan> ${tr('the mound')}</text>`;
 h+=`<text x="-24" y="-22" font-size="4.6" text-anchor="middle" fill="${w(.62)}">${tr('hall')}</text><text x="24" y="-22" font-size="4.6" text-anchor="middle" fill="${w(.62)}">${tr('hall')}</text>`;
 const seg=(a,b,c)=>{const p=P(a),q=P(b);return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width=".4"/>`};
 ALL.forEach(a=>{for(const b in S[a].links)if(a<b)h+=seg(a,b,w(.45))});
 const c=P(cur);const br=((uAt(yaw,aCur)-upN())*360);
 h+=`<g id="cone" transform="translate(${c[0]} ${c[1]}) rotate(${br.toFixed(1)})"><path d="M0 0 L-7.5 -15 A17 17 0 0 1 7.5 -15Z" fill="rgba(201,52,35,.35)"/><path d="M-7.5 -15L0 0L7.5 -15" fill="none" stroke="#c93423" stroke-width=".4"/></g>`;
 ALL.forEach(id=>{const p=P(id);h+=`<circle class="s hit" data-id="${id}" cx="${p[0]}" cy="${p[1]}" r="5.5" fill="transparent"><title>${esc(S[id].en)}</title></circle>`});
 ALL.forEach(id=>{const p=P(id),on=id===cur,g=!on&&!!MOM[id];h+=`<circle class="s dot" pointer-events="none" data-id="${id}" cx="${p[0]}" cy="${p[1]}" r="${on?1.9:g?1.75:1.35}" fill="${on?'#c93423':g?'#d9b36a':seen.has(id)?'#f3efe7':'#130d0b'}" stroke="${on?'#c93423':g?'#d9b36a':'#f3efe7'}" stroke-width=".45"/>`});
 map.innerHTML=h;map.style.fontFamily='"EB Garamond","Noto Serif SC",serif'}
function updCone(){const g=document.getElementById('cone');if(!g||!cur)return;const c=POS[cur];const br=((uAt(yaw,aCur)-upN())*360);g.setAttribute('transform',`translate(${c[0]} ${-c[1]}) rotate(${br.toFixed(1)})`)}

let picked=null;function drawPlan(){if(mapP.classList.contains('on')&&cur)drawMap()}
function nearest(e){const m=map.getScreenCTM().inverse(),x=e.clientX*m.a+m.e,y=e.clientY*m.d+m.f;let b=null,bd=e.pointerType==='touch'?26:13;for(const id of ALL){const p=POS[id],d=Math.hypot(p[0]-x,-p[1]-y);if(d<bd){bd=d;b=id}}return b}
function pick(id){picked=id;if(id&&!has(id,'lo'))pumpSoon();const p=$('mpv');map.querySelectorAll('.dot').forEach(d=>{if(d.dataset.id!==cur)d.setAttribute('r',d.dataset.id===id?2.1:1.35)});if(!id)return;thumb($('mpI'),id,'');const[n,m]=countOf(id);$('mpT').textContent=S[id].en;$('mpN').textContent=id===cur?tr('You are here'):ZHM?CH[chapOf(id)][0]+'，第'+n+'站，共'+m+'站':CH[chapOf(id)][1]+', stop '+n+' of '+m;p.classList.toggle('here',id===cur)}
{let dn=false;map.addEventListener('pointerdown',e=>{dn=true;if(e.pointerType==='touch'){try{map.setPointerCapture(e.pointerId)}catch(_){}}const n=nearest(e);if(n)pick(n)});map.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&!dn)return;const n=nearest(e);map.style.cursor=n?'pointer':'';if(n&&n!==picked)pick(n)});
 map.addEventListener('pointerup',e=>{dn=false;if(e.pointerType!=='touch'){const n=nearest(e);if(n)goPick(n)}});map.addEventListener('pointerleave',e=>{if(!dn&&e.pointerType!=='touch')pick(cur)})}
function goPick(id){if(!id||id===cur)return;if(isPh())showMap(false);go(id,S[cur].links[id]!==undefined?undefined:'jump')}
$('mpG').onclick=()=>goPick(picked);
/* keep keyboard and screen readers inside whatever is open */
function modal(el,on){[...document.body.children].forEach(c=>{if(c!==el&&!/SCRIPT|STYLE/.test(c.tagName))c.inert=on});if(!on)mapP.inert=!mapP.classList.contains('on')}

/* ---------- looking around ---------- */
const pts=new Map();let drag=0,lx=0,ly=0,pin0=0,fov0=75,trail=[],hov=null,touch=false;
function groundAt(x,y){if(!cur)return null;const d=unproject(x,y);if(d[1]>-.08)return null;const k=-EYE/d[1],p=[d[0]*k,d[2]*k],r=Math.hypot(p[0],p[1]);return r<env(cur).R*.92&&r>.5?p:null}
function arrowAt(x,y){const d=unproject(x,y);if(d[1]>-.05)return null;const k=-EYE/d[1],gx=d[0]*k,gz=d[2]*k;for(const a of arrows){const s=a.ps*D2R;if(Math.hypot(gx-Math.sin(s)*a.d,gz+Math.cos(s)*a.d)<.6)return a}return null}
function linkToward(p){if(!p)return null;const b=Math.atan2(p[0],-p[1])/D2R;let best=null,bd=50;for(const a of arrows){const d=Math.abs(adiff(a.ps,b));if(d<bd){bd=d;best=a}}return best}
canvas.addEventListener('pointerdown',e=>{if(introOn)return;if(auto)setAuto(false);closeTip();touch=e.pointerType==='touch';turnId++;fovId++;fovGoal=0;try{canvas.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,{x:e.clientX,y:e.clientY});hov=null;
 if(pts.size===1){drag=0;lx=e.clientX;ly=e.clientY;vy=vp=0;trail=[[e.timeStamp,lx,ly]];canvas.classList.add('drag')}if(pts.size===2){const[a,b]=[...pts.values()];pin0=Math.hypot(a.x-b.x,a.y-b.y);fov0=fov}});
canvas.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)){hov=[e.clientX,e.clientY];return}pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(pts.size===2){const[a,b]=[...pts.values()];if(pin0>0)fov=Math.max(FMIN,Math.min(FMAX,fov0*pin0/Math.hypot(a.x-b.x,a.y-b.y)));drag=99;return}
 const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;drag+=Math.abs(dx)+Math.abs(dy);const k=fov/H;rx-=dx*k;ry+=dy*k;const n=e.timeStamp;trail.push([n,lx,ly]);while(trail.length>2&&n-trail[0][0]>90)trail.shift();puck=null;if(drag>8)hint(false)});
function endP(e){if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(pts.size===1){const p=[...pts.values()][0];lx=p.x;ly=p.y;trail=[]}if(pts.size<2)pin0=0;if(pts.size)return;canvas.classList.remove('drag');
 const n=e.timeStamp,a=trail[0],b=trail[trail.length-1];if(!busy&&drag>8&&a&&b&&n-b[0]<60&&b[0]-a[0]>12){const k=fov/H*16.667/(b[0]-a[0]);vy=Math.max(-8,Math.min(8,-(b[1]-a[1])*k));vp=Math.max(-4,Math.min(4,(b[2]-a[2])*k))}else vy=vp=0;
 if(drag<7&&e.type==='pointerup'){const t=arrowAt(e.clientX,e.clientY)||linkToward(groundAt(e.clientX,e.clientY));if(t)go(t.to)}}
canvas.addEventListener('pointerup',endP);canvas.addEventListener('pointercancel',endP);canvas.addEventListener('pointerleave',()=>{hov=null;if(!pts.size){puck=null;dirty=true;closeTip()}});
const tip=$('tip');let tipOn=false;function tipAt(t,x,y,c){tip.textContent=t;tip.classList.add('on');tipOn=true;const w=tip.offsetWidth;tip.style.transform='translate3d('+Math.max(8,Math.min(W-w-8,c?x-w/2:x))+'px,'+y+'px,0)'}
function closeTip(){if(tipOn){tipOn=false;tip.classList.remove('on')}}
function hover(x,y){if(busy||introOn)return;const a=arrowAt(x,y),p=groundAt(x,y),l=a||linkToward(p);canvas.classList.toggle('can',!!l);if(l!==lit){lit=l;dirty=true}const q=p&&!a?p:null;if(q||puck)dirty=true;puck=q;if(l)tipAt(S[l.to].en,x+18,y+18);else closeTip()}
canvas.addEventListener('wheel',e=>{e.preventDefault();if(introOn)return;glideFov((fovGoal||fov)*Math.exp(Math.max(-60,Math.min(60,e.deltaY*(e.deltaMode?18:1)))*(e.ctrlKey?.01:.0016)))},{passive:false});
canvas.addEventListener('dblclick',e=>{if(introOn)return;if(!arrowAt(e.clientX,e.clientY)&&!linkToward(groundAt(e.clientX,e.clientY)))glideFov(fov*.62)});
const FMIN=28,FMAX=100;function baseFov(){const a=innerWidth/innerHeight;return a>=1?Math.max(54,Math.min(78,2*Math.atan(Math.tan(49*D2R)/a)/D2R)):86}
function clampP(){pitch=Math.max(-85,Math.min(85,pitch))}
let fovId=0,turnId=0,fovGoal=0;function glideFov(f){fovGoal=Math.max(FMIN,Math.min(FMAX,f));const id=++fovId;let last=performance.now();animate(n=>{if(id!==fovId)return false;const k=1-Math.exp(-Math.min(60,n-last)/110);last=n;fov+=(fovGoal-fov)*k;if(Math.abs(fovGoal-fov)<.03){fov=fovGoal;fovGoal=0;return false}})}
function turnTo(t,ms=900){const id=++turnId,y0=yaw,d=adiff(yaw,t),t0=performance.now();vy=vp=rx=ry=0;animate(n=>{if(id!==turnId||busy)return false;const k=clamp01((n-t0)/ms);yaw=y0+d*ease(k);if(k>=1)return false})}
const fsOK=!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);if(!fsOK)$('bFs').remove();else $('bFs').onclick=()=>{const d=document,e=d.documentElement;if(!(d.fullscreenElement||d.webkitFullscreenElement))Promise.resolve((e.requestFullscreen||e.webkitRequestFullscreen).call(e)).catch(()=>{});else(d.exitFullscreen||d.webkitExitFullscreen).call(d)};
for(const e of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(e,()=>{const b=$('bFs');if(b)b.textContent=document.fullscreenElement||document.webkitFullscreenElement?tr('Exit full screen'):tr('Full screen')});
$('bAuto').onclick=()=>setAuto(!auto);
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const btn=e.target.closest&&e.target.closest('button');if(introOn){if(e.key==='Enter'&&!btn)enter();return}
 if(cuEl.classList.contains('on')){if(e.key==='Escape')closeCU();return}if(how.classList.contains('on')){if(e.key==='Escape')closeHow();if(e.key==='ArrowRight')hStep(hs+1);if(e.key==='ArrowLeft')hStep(hs-1);return}
 if(e.key==='Escape'){if(mapP.classList.contains('on'))showMap(false);else if(nAct>=0){shut=nAct;shutAt=[yaw,pitch];showNote(-1)}return}if(e.key==='l'){setLabs(!labs);return}
 if(e.key==='ArrowLeft'||e.key==='a'){turnId++;vy=Math.max(-2.6,vy-1.3);e.preventDefault()}if(e.key==='ArrowRight'||e.key==='d'){turnId++;vy=Math.min(2.6,vy+1.3);e.preventDefault()}
 const ahead=o=>{let best=null,bd=70;for(const a of arrows){const d=Math.abs(adiff(yaw+o,a.ps));if(d<bd){bd=d;best=a}}if(best)go(best.to)};if(e.key==='ArrowUp'||e.key==='w'){e.preventDefault();ahead(0)}if(e.key==='ArrowDown'||e.key==='s'){e.preventDefault();ahead(180)}
 if(e.key==='m')showMap(!mapP.classList.contains('on'));if(e.key==='+'||e.key==='=')glideFov((fovGoal||fov)*.8);if(e.key==='-')glideFov((fovGoal||fov)/.8)});
let hinted=true;function hint(on){if(!on&&hinted&&!introOn){hinted=false;$('hint').classList.add('off')}}

/* ---------- close-up: quick version first, full camera resolution right after ---------- */
const cuEl=$('cu'),cuImg=$('cui'),cuF=$('cuf'),cuW=$('cuw');let cs=1,cx=0,cy=0,cbase=1,cw0=1600,ch0=1200,cp=new Map(),cpd=0,cps=1,cuFrom=null;
cuImg.onload=()=>{cw0=cuImg.naturalWidth;ch0=cuImg.naturalHeight;fitCU();cuImg.classList.add('ok')};let cuK='';cuImg.onerror=()=>{if(cuK&&cuImg.src.includes('jsdelivr')){cuImg.src='ph/'+cuK+'.jpg?v=12';return}if(cuEl.classList.contains('on')){closeCU();note('That photo did not load. Check your connection, then try again.')}};cuF.onload=()=>cuF.classList.add('ok');
function fitCU(){cbase=isPh()||W<H?Math.min(W/cw0,H/ch0):Math.min(W/cw0,H/ch0);cs=1;cx=cy=0;applyCU()}
function openCU(k){const d=PH[k];if(!cuEl.classList.contains('on'))cuFrom=document.activeElement;for(const i of[cuImg,cuF]){i.classList.remove('ok');i.removeAttribute('src')}cuK=k;cuImg.src=net.at()+'ph/'+k+'.jpg?v=12';cuImg.alt=d[1];cuF.src=net.at()+'ph/full/'+k+'.webp?v=12';
 $('cuT').innerHTML=esc(d[1])+(ZHM?'':' <span lang="zh">'+esc(d[0])+'</span>');$('cuP').textContent=d[2];$('cuA').innerHTML='<b>'+tr('Picture it.')+'</b> '+esc(d[3])+(k==='wj'?'<small>'+ARTC()+'</small>':'');cuEl.classList.add('on');modal(cuEl,true);$('cux').focus({preventScroll:true})}
function closeCU(){if(!cuEl.classList.contains('on'))return;cuEl.classList.remove('on');modal(cuEl,false);dirty=true;wakeUp();if(cuFrom&&cuFrom.isConnected){quietFocus=true;cuFrom.focus({preventScroll:true});quietFocus=false}cuFrom=null}
function applyCU(){const s=cbase*cs,w=cw0*s,h=ch0*s,up=isPh()?-Math.min(H*.16,Math.max(0,(H-h)/2-76))*clamp01(2-cs):0,mx=Math.max(0,(w-W)/2)+60,my=Math.max(0,(h-H)/2)+60;if(cs>1){cx=Math.max(-mx,Math.min(mx,cx));cy=Math.max(-my,Math.min(my,cy))}else cx=cy=0;for(const i of[cuImg,cuF]){i.style.width=cw0+'px';i.style.height=ch0+'px';i.style.transform=`translate(${-w/2+cx}px,${-h/2+cy+up}px) scale(${s})`}cuEl.classList.toggle('z',cs>1.05)}
$('cux').onclick=closeCU;cuW.addEventListener('wheel',e=>{e.preventDefault();cs=Math.max(1,Math.min(6,cs*Math.exp(-e.deltaY*.0015)));applyCU()},{passive:false});
cuW.addEventListener('pointerdown',e=>{try{cuW.setPointerCapture(e.pointerId)}catch(_){}cp.set(e.pointerId,{x:e.clientX,y:e.clientY});if(cp.size===2){const[a,b]=[...cp.values()];cpd=Math.hypot(a.x-b.x,a.y-b.y);cps=cs}});
cuW.addEventListener('pointermove',e=>{if(!cp.has(e.pointerId))return;const o=cp.get(e.pointerId);cp.set(e.pointerId,{x:e.clientX,y:e.clientY});if(cp.size===2){const[a,b]=[...cp.values()];cs=Math.max(1,Math.min(6,cps*Math.hypot(a.x-b.x,a.y-b.y)/cpd));applyCU();return}if(cs>1){cx+=e.clientX-o.x;cy+=e.clientY-o.y;applyCU()}});
['pointerup','pointercancel'].forEach(t=>cuW.addEventListener(t,e=>cp.delete(e.pointerId)));cuW.addEventListener('dblclick',()=>{cs=cs>1?1:2.6;applyCU()});
/* ---------- how it stands ---------- */
const how=document.getElementById('how');let hs=0;
const HS=[
 ['Build on the ground','先在地面建墓室','Most imperial tombs were dug deep underground. At Yongling the builders levelled the ground and built the stone rooms on top of it, on a foundation of cobbles. It is the only known emperor’s tomb whose chamber stands above ground.','Building a house with no basement: the ground floor sits right on the earth.'],
 ['Roof it with arches','用石券做顶','Instead of a flat stone roof, they built a row of curved stone arches over the rooms, one after another, from the front room to the rear room. Stone slabs fill the gaps, and more than ten layers of big grey brick wrap the outside.','Press your fingertips together to make a peak. Push down on top, and your fingers press harder into each other instead of folding. An arch does the same with stone.'],
 ['Pile on the hill','堆起封土','Finally, earth was heaped over the whole building, making a round mound about 15 m high and about 80 m across.','A five-storey building made of soil, sitting on the roof of the tomb.'],
 ['Why it still stands','为什么至今不塌','The earth pushes down on every arch. The curve turns that push sideways and down into the thick side walls and the ground, so the stones squeeze tighter together instead of falling in. That is why the rooms have stood for over 1,100 years, with some repairs in the 1950s and 1980s.','A stone bridge carrying traffic. The heavier the load, the more tightly the stones lock together.']];
if(ZHM)HS.forEach((h,i)=>[h[0],h[2],h[3]]=ZHS[i]);
const dg=document.getElementById('dg');
/* the section, drawn the way an architect would: cut stone solid, everything else in line */
function drawDG(n){const ph=innerWidth<=700,f=ph?21:14,L='#f3efe7',D='rgba(243,239,231,.72)',ST='#a5745a',J='#130d0b';
 const t=(x,y,s,a,c)=>`<text x="${x}" y="${y}" font-size="${f}"${a?` text-anchor="${a}"`:''} fill="${c||L}">${tr(s)}</text>`,ln=(d,c,w,x)=>`<path d="${d}" fill="none" stroke="${c||L}" stroke-width="${w||1}"${x||''}/>`;let h='';
 /* ground */
 let hx='';for(let x=-20;x<650;x+=9)hx+=`M${x+12} 318l-12 12`;h+=ln(hx,'rgba(243,239,231,.3)',.8)+ln('M0 318H640',L,1.4)+t(0,ph?360:352,'Original ground level','',D);
 if(n>=2){const cv=[[20,0,140,500,620,1],[62,36,170,470,578,.34],[104,74,200,440,536,.34],[146,112,228,412,494,.34]];h+='<path d="M20 318C140 0 500 0 620 318Z" fill="rgba(243,239,231,.05)"/>';
  cv.forEach(c=>h+=ln(`M${c[0]} 318C${c[2]} ${c[1]} ${c[3]} ${c[1]} ${c[4]} 318`,`rgba(243,239,231,${c[5]})`,c[5]===1?1.3:.7));
  h+=ph?t(0,62,'Earth mound')+t(0,88,'about 15 m high','',D):t(64,92,'Earth mound')+t(64,110,'about 15 m high','',D);h+=ln(ph?'M150 82L196 122':'M164 100L190 126',D,.8)}
 /* cut stone */
 h+=n>=1?`<path d="M270 318V202A50 50 0 0 1 370 202V318Z" fill="${J}"/>`:'';
 h+=`<path d="M236 202h34v116h-34zM370 202h34v116h-34zM270 300h100v18h-100z" fill="${ST}"/>`;
 h+=ln('M236 231h34M236 260h34M236 289h34M370 231h34M370 260h34M370 289h34M270 300h100M270 202v116M370 202v116',J,1);
 if(n>=1){h+=`<path d="M236 202A84 84 0 0 1 404 202L370 202A50 50 0 0 0 270 202Z" fill="${ST}"/>`;let j='M236 202h34M370 202h34';for(let i=1;i<9;i++){const a=Math.PI*(1-i/9);j+=`M${320+Math.cos(a)*50} ${202-Math.sin(a)*50}L${320+Math.cos(a)*84} ${202-Math.sin(a)*84}`}h+=ln(j,J,1)}
 h+=ph?t(320,262,'tomb','middle')+t(320,284,'room','middle'):t(320,272,'tomb room','middle');
 const lead=(y0,x,y,s,tx,ty)=>ln(`M${tx} ${y0}L${x} ${y}`,D,.8)+t(tx,ty,s);
 if(n<3){h+=ph?ln('M340 309L420 352',D,.8)+t(424,362,'stone floor','',D):ln('M340 309L420 344',D,.8)+t(424,352,'stone floor','',D);if(n>=1)h+=n===1?ln('M378 142L430 106',D,.8)+t(434,ph?108:106,'stone arch'):ln('M387 152L440 178',D,.8)+t(444,ph?192:186,'stone arch')}
 if(n===0)h+=ph?t(320,112,'Walls built on the ground,','middle')+t(320,138,'not in a pit','middle'):t(320,150,'Walls built on the ground, not in a pit','middle');if(n===0)h+=ln(ph?'M253 192V152':'M253 192V164',D,.8)+ln(ph?'M387 192V152':'M387 192V164',D,.8);
 if(n>=3){const ar=(x1,y1,x2,y2,c)=>{const a=Math.atan2(y2-y1,x2-x1),k=9;return ln(`M${x1} ${y1}L${x2} ${y2}M${x2-Math.cos(a-.42)*k} ${y2-Math.sin(a-.42)*k}L${x2} ${y2}L${x2-Math.cos(a+.42)*k} ${y2-Math.sin(a+.42)*k}`,c,1.6)};
  h+=ar(320,46,320,108,'#fff')+ar(246,72,268,126,'#fff')+ar(394,72,372,126,'#fff')+ar(214,130,240,160,'#fff')+ar(426,130,400,160,'#fff');
  h+=ar(262,166,226,208,'#dcbc7e')+ar(378,166,414,208,'#dcbc7e')+ar(253,212,253,344,'#dcbc7e')+ar(387,212,387,344,'#dcbc7e');
  h+=ph?t(640,62,'weight of earth','end')+t(424,236,'pushed sideways','','#dcbc7e')+t(424,262,'and down into walls','','#dcbc7e'):t(478,92,'weight of earth')+ln('M472 92L404 92',D,.8)+t(424,234,'pushed sideways','','#dcbc7e')+t(424,252,'and down into walls','','#dcbc7e')}
 h+=t(640,ph?398:392,ph?'Simplified, not to scale':'Cross-section, simplified, not to scale','end',D);dg.innerHTML=h;dg.style.fontFamily=ZHM?'"Noto Serif SC","Songti SC",serif':'"EB Garamond",Georgia,serif'}
const hd=document.getElementById('hDots');HS.forEach((s,i)=>{const b=document.createElement('button');b.textContent=i+1;b.setAttribute('aria-label',ZHM?'第'+(i+1)+'步':'Step '+(i+1));b.onclick=()=>hStep(i);hd.appendChild(b)});
const HT=['UklGRrIAAABXRUJQVlA4IKYAAACwBACdASogABAAPt1eqE0opSQiMAgBEBuJZQCdAy7AYJoEX/DjVCbmIYmhmNNYAP7s4NEsVeXWKx+1Fcrok2A6aEmdq3w/usvctz+tjoGTLkEXQmf8yy51lLRRBfgw4W1J5yaqU6vziTTHSjqszl+zMGUkeBYtillf6YmCGGND/PPCUtJhppvXxTqrSVykjIZC3j7LSUd6PDyvJzFvE6H0OH+TAAAA', 'UklGRpAAAABXRUJQVlA4IIQAAADwAwCdASogABAAPt1iqUyopiQiMAgBEBuJZwAAUffosfX2z6MZqZZgAOJV+zw/hYmsiRA8eQi212R+McbkHXU/LG+Fu2gbeTsSVnfYTgaZPQdjjwEsUiqOCSR2GF2DE5TK9w+jnPUxXtJDFUHWB5/+qz7dos2rZ6lyCJsnRz8ng56kAAA=', 'UklGRpAAAABXRUJQVlA4IIQAAAAQBACdASogABAAPt1ep00opSOiMAgBEBuJYwAAYb0w0UXP++FvhiDiAAD2nc6Uje8vdlB+hr9jzEkugUSaauBUBedqf8LlNHUkPq/f9YpXn4zB9WP25doF2rhKOcyDZbm05BsqgfPAkByRC6XzXaVNCu1OBtOPWRa6W6b1ZP1+E05rqAA=', 'UklGRuQAAABXRUJQVlA4INgAAADwBACdASogABAAPt1apkyopSOiMAgBEBuJQBYd01WezGXg6lqZbZcSg6fdw6OlNgAA/snwRmdfHhQS+oR4R42aw+vsYDVAZyN17pPgZqFlBn/U1UgRmFtkMYB/yWpWvBmtnX99v9SBPHPaTW02sO3QpjDY/Z++RGB1be2uHvcuPVJn7n4Vf5HDfFHojZQ/9TwzgHcRvbbb9HGR+xew3Khfr3FvlJQuGPA9RKS+8Ub+1YmgoSR7aGxiEMaXqWqBigPhIlfQg7KtaDlS4ATFMp5KqP+Y30BVQAA='];
const HC=['pit','arch','mound','cut'];
const HF=[['Levelling the ground and digging the foundation','平整土地，开挖基坑'],['The arches go up, one after another','石券一道接一道立起来'],['Earth is packed down around the brick shell, layer by layer','在砖拱外覆土，层层夯实'],['The finished tomb, cut open: fourteen arches, three rooms','建成后的地宫剖面：十四道券拱，前中后三室']];
function hStep(i){hs=Math.max(0,Math.min(HS.length-1,i));const s=HS[hs];drawDG(hs);
 hd.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===hs));
 document.getElementById('hH').innerHTML=esc(s[0])+(ZHM?'':'<span>'+esc(s[1])+'</span>');document.getElementById('hP').textContent=s[2];document.getElementById('hA').innerHTML=AN(esc(s[3]));
 document.getElementById('hPrev').disabled=hs===0;const nx=document.getElementById('hNext');nx.textContent=hs===HS.length-1?tr('Back to the tour'):tr('Next step');
 {const f=document.getElementById('hF'),k='h'+(hs+1);f.className='';f.innerHTML='<div style="background-image:url(data:image/webp;base64,'+HT[hs]+')"><img alt="" decoding="async"></div><figcaption>'+esc(HF[hs][ZHM?1:0])+'</figcaption>';const m=f.querySelector('img');m.onload=()=>m.classList.add('ok');pic(k,0,1).then(u=>m.src=u);roll(f.firstChild,HC[hs]);if(hs<3){pic('h'+(hs+2));if(!calm())setTimeout(()=>how.classList.contains('on')&&clip(HC[hs]).catch(()=>{}),2500)}}
 document.getElementById('quiz').classList.toggle('on',hs===HS.length-1)}
document.getElementById('hPrev').onclick=()=>hStep(hs-1);
document.getElementById('hNext').onclick=()=>{if(hs===HS.length-1)closeHow();else hStep(hs+1)};
let howFrom=null;function openHow(){if(!how.classList.contains('on'))howFrom=document.activeElement;how.classList.add('on');modal(how,true);hStep(0);document.getElementById('howX').focus()}
function closeHow(){if(!how.classList.contains('on'))return;stopRoll(document.getElementById('hF'));how.classList.remove('on');modal(how,false);dirty=true;if(howFrom&&howFrom.isConnected)howFrom.focus({preventScroll:true});howFrom=null}
document.getElementById('howX').onclick=closeHow;
const Q=[['The soil is light, so it doesn’t weigh much',0,'Not quite: a 15 m mound of earth weighs tens of thousands of tonnes.'],
 ['The curved arches turn the weight sideways into the walls and ground',1,'Yes. The curve spreads the load so the stones squeeze together instead of falling in.'],
 ['Steel beams were hidden in the roof',0,'No steel here: it was built in 918 from stone and brick.']];
if(ZHM)Q.forEach((q,i)=>[q[0],q[2]]=ZQ[i]);
const qo=document.getElementById('qo');Q.forEach(q=>{const b=document.createElement('button');b.textContent=q[0];b.onclick=()=>{qo.querySelectorAll('button').forEach(x=>x.className='');b.className=q[1]?'ok':'no';document.getElementById('qf').textContent=q[2]};qo.appendChild(b)});


/* ---------- the coffin platform from above: parts, band, warriors ---------- */
const BED=['p12','p13','p14','p18','p15','p153'];
/* drawn in centimetres from the south edge (x) and the centre line (y, east is down) */
const IN={
parts:{n:'His resting place',o:{t:'The heart of the tomb',z:'棺床',i:'room',p:'Wang Jian’s coffin lay on this stone bed. He started out as a poor soldier, took over Sichuan when the Tang dynasty fell apart, and died as emperor of Shu in 918.',w:'Everything else in the tomb is arranged around this spot. It was dug up in 1942 and 1943, the first proper scientific dig of an emperor’s tomb in China, so it shows us how a ruler of this time was really buried.'},
 l:[
 {x:255,y:-190,t:'The lotus base',z:'须弥座',i:'base',p:'The bed is red sandstone, 7.45 m long and 3.35 m wide, with lotus petals opening above and below.',w:'This is the kind of base made for statues of the Buddha. Some scholars think it was meant to carry Wang Jian up to paradise, not just hold his coffin.'},
 {x:-14,y:-52,t:'Dragons after a pearl',z:'云龙戏珠',i:'dragon',p:'They run along the top edge on the south, east and west. They were once covered in gold leaf.',w:'The dragon was the emperor’s own sign. For a man born poor, who old histories say once smuggled salt, it was a loud way to say: I am a real emperor.'},
 {x:-14,y:52,t:'Phoenix and lotus panels',z:'鸾凤莲花',i:'phoenix',p:'Between the players are panels of phoenixes and lotus flowers.',w:'They frame each woman like a small stage. With dragons above and phoenixes beside them, his coffin sits in the middle of a palace party.'},
 {x:695,y:112,t:'The pale stone top',z:'珉玉',i:'slab',p:'Slabs of pale, jade-like stone cover the sandstone. You can still see the bare stone around the edges.',w:'People believed jade kept a body from rotting. Even the surface under the emperor was made to look like it.'},
 {x:612,y:-96,t:'Three wooden steps',z:'木台',i:'steps',p:'The coffin stood on a wooden stand with three steps. These broken blocks are what is left of it.',w:'They raised him higher than anything else in the room, as a throne does.'},
 {x:480,y:114,t:'The gilded rings',z:'鎏金铜环',i:'rings',p:'They look like rusty iron, but the dig recorded them as bronze covered in gold. Several still sit along the edges of the steps.',w:'The wood rotted and the metal stayed. The rings show how rich the stand once looked, and where its edges were.'},
 {x:530,y:18,t:'A coffin inside a coffin',z:'椁与棺',i:'coffin',p:'The outer one was 4.24 m long and the inner one 3.66 m, both wider at the north end. Only traces of their lacquer were left in the mud.',w:'More layers meant higher rank. Mercury was found inside too, probably poured in to keep his body from decaying.'},
 {x:345,y:-6,t:'The jade belt',z:'玉大带',i:'belt',p:'It was in the coffin with him: seven jade plaques and a long end piece, all carved with dragons. It is now in the Sichuan Museum.',w:'The writing on the back says a fire burned down his palace in 915 and this jade survived it, so he had it made into a belt. It is the only complete belt of its time that we can link to a named emperor.'},
 {x:232,y:26,t:'What he took with him',z:'随葬品',i:'goods',p:'This is where they were found: a silver box and bowl, a small silver pig, an iron knife in a silver sheath, a bronze mirror, crystal beads and amber.',w:'Holding a pig was an old custom, so that the dead did not arrive empty-handed. Robbers came first, so this is only what they missed.'},
 {x:124,y:207,t:'The iron ox and iron pig',z:'铁牛 铁猪',i:'beasts',p:'They stood on the floor by the south end, between the first two warriors on each side, about here. The ox weighs around 60 kg.',w:'They were there to guard the grave. It is a custom from the north, where Wang Jian grew up, and no other tomb of this period in the south has them. He was buried the way people did it back home.'},
 {x:836,y:0,t:'The everlasting lamp',z:'长明灯',i:'vat',p:'A stone vat 1.13 m across. A lamp stand was found inside it.',w:'It was meant to be filled with oil and lit when the tomb was sealed, so that the emperor would never be in the dark.'},
 {x:330,y:-138,t:'The hooks overhead',z:'铁链 铁钩',i:'hooks',p:'Look up here: iron bars, chains and hooks hang from the arches. Scraps of cloth were still on them.',w:'They probably held silk curtains over the coffin, like the canopy over a living emperor’s bed.'}]},
band:{n:'His palace band',o:{t:'Twenty-four women, one song',z:'二十四伎乐',i:'front',p:'Two dance and twenty-two play, on twenty kinds of instrument. This was music for palace parties: Chinese tunes mixed with sounds that came in along the Silk Road.',w:'Wang Jian wanted his band with him forever. By doing that he saved it for us: no other carving shows a whole Tang-style palace band, so music historians use this tomb to work out what it looked like.'},
 g:[['South, facing you',4],['East side',10],['West side',10]],
 l:[
 {t:'Clappers',z:'拍板',p:'Strips of wood tied at one end and snapped together. She keeps time for everyone.',w:'She is the nearest thing here to a conductor. That is why she sits at the front, facing the door, in a finer collar than the players at the sides.'},
 {t:'Dancer',z:'舞伎',p:'Wrist up, waist bent, long sleeve hanging. Scholars read it as a “soft dance”, the slow and graceful kind.',w:'Dance was the main event at a palace party, so the two dancers get the middle of the front, right at the emperor’s feet.'},
 {t:'Dancer',z:'舞伎',p:'She mirrors her partner, so the two turn towards each other.',w:'The pair show that this is a performance caught halfway through, not a row of portraits.'},
 {t:'Pipa',z:'琵琶',p:'A lute from the west. She holds it sideways and plays it with a plectrum, the Tang way. Players today hold it upright.',w:'It leads the tune, so she gets a front seat. Carvings like this one are how we know the way it used to be held.'},
 {t:'Main drum',z:'正鼓',p:'A drum played across the lap. It is one half of a pair.',w:'It leads and the drum two seats along answers. There are eight drums here, more than most bands had, perhaps because Wang Jian was a soldier first.'},
 {t:'Navel drum',z:'齐鼓',p:'Named after the round patch in the middle of its skin, like a belly button.',w:'It is mostly known from old books. This tomb is one of the few places where you can see one being played.'},
 {t:'Answering drum',z:'和鼓',p:'The other half of the pair. Its name means to join in.',w:'Drums in pairs came with music from Central Asia. Even in Sichuan, far from the border, the palace had them.'},
 {t:'Flute',z:'笛',p:'Bamboo, held out to the side. It is still one of the best-known Chinese instruments.',w:'In a row of drums, she carries the tune. You could walk into a concert today and recognise her.'},
 {t:'Bili',z:'觱篥',p:'A short pipe with a double reed, from Kucha in Central Asia. Loud and nasal, like a rough oboe.',w:'It was a favourite at the Tang court. Having it here says that Shu saw itself as carrying on where the Tang left off.'},
 {t:'Clappers',z:'拍板',p:'A second set, in the middle of the long side.',w:'Perhaps the players along the side could not see the front, so they needed a beat of their own. Little details like this make it feel copied from a real band.'},
 {t:'Jiegu drum',z:'羯鼓',p:'A fast, sharp drum hit with two sticks.',w:'Emperor Xuanzong of Tang played it himself and called it the leader of all the instruments. For Wang Jian it was a link to the great days of the Tang.'},
 {t:'Drum and rattle',z:'鸡娄鼓 鞉牢',p:'One player, two instruments: she taps a small round drum and shakes a rattle drum over her shoulder.',w:'Look for the toy-like rattle in her raised hand. The carver clearly knew exactly how it was done.'},
 {t:'Dala drum',z:'答腊鼓',p:'Short and wide, played with the fingers instead of sticks.',w:'It belongs to the music of Kucha, the Silk Road style that makes up most of this band.'},
 {t:'Maoyuan drum',z:'毛员鼓',p:'A drum used only in the music of Kucha.',w:'It is one of the best clues to what this band actually played.'},
 {t:'Chi flute',z:'篪',p:'An old Chinese flute that was already ancient when this was carved.',w:'It stands for the old, home-grown side of the music, sitting in the same band as drums from Central Asia.'},
 {t:'Panpipes',z:'排箫',p:'A row of pipes, each a different length and a different note. They have mostly broken away here.',w:'Another very old Chinese sound. This side is mostly wind and strings, while the drums face it from the east.'},
 {t:'Zheng',z:'筝',p:'A long zither laid flat and plucked.',w:'Its descendant, the guzheng, is played all over China today. She is about 1,100 years older than any of those players.'},
 {t:'Small bili',z:'小觱篥',p:'The same reed pipe as the bili, with a higher voice.',w:'Two sizes of one instrument means the band could play in parts, not just all together.'},
 {t:'Harp',z:'竖箜篌',p:'Held upright in the arms and played with both hands. It came from West Asia.',w:'This kind of harp later died out in China. People who rebuild it today look at carvings like this one.'},
 {t:'A leaf',z:'吹叶',p:'Just a leaf, held to the lips and blown.',w:'The simplest instrument in the room, and it still has a seat in the emperor’s own band.'},
 {t:'Sheng',z:'笙',p:'A bunch of bamboo pipes standing in a bowl. It can play several notes at once.',w:'It fills in the harmony behind everyone else. It is one of the oldest Chinese instruments still in use.'},
 {t:'Conch',z:'贝',p:'A real sea shell, blown like a horn.',w:'Conches were blown in Buddhist ceremonies, which fits a coffin that sits on a Buddhist base.'},
 {t:'Cymbals',z:'铜钹',p:'A pair of bronze cymbals. You can see one face-on, like a plate.',w:'Another arrival from the west. Put together, the band is a map of who the Tang world was talking to.'},
 {t:'Jiegu drum',z:'羯鼓',p:'A second one, on a small stand.',w:'She closes the west side, so the band ends the way it began: with a drum.'}]},
guard:{n:'His guardians',o:{t:'Twelve guardians',z:'十二神',i:'guards',p:'Six on each side, sunk to the thigh, with their hands under the bed as if they are lifting it. They are 50 to 63 cm high, in armour that was once touched with gold leaf.',w:'Feng Hanji, who led the dig, thought they were twelve spirits from an old system of fortune-telling, put here to protect the emperor. Others see the twelve generals of the Medicine Buddha, or simply his palace guards. The names here follow Feng.'},
 g:[['East side',6],['West side',6]],
 l:[
 {t:'The Soaring Snake',z:'腾蛇',p:'East side, first from the door, in a helmet. This is a spirit of fire and fear.',w:'He is the first face you meet coming round the platform. Anyone who broke in was supposed to be scared off here.'},
 {t:'The Red Bird',z:'朱雀',p:'East side, second, in a cap. The Red Bird is the guardian of the south.',w:'The tomb’s door faces south, so his side is where danger could walk in.',n:'Seen from the south end.'},
 {t:'Six Harmonies',z:'六合',p:'East side, third, in a helmet. The gentle one, a spirit of peace and agreement.',w:'Wang Jian’s own kingdom needed him: after his death, it lasted only seven more years.',n:'The row on this side. He stands just beyond the nearest figure.'},
 {t:'The Hooked Star',z:'勾陈',p:'East side, fourth, in a tall cap. He rules over war.',w:'It suits this tomb. Wang Jian won his throne as a general.'},
 {t:'The Green Dragon',z:'青龙',p:'East side, fifth, in a helmet with its flaps turned up. The guardian of the east.',w:'He is on the correct side: the dragon stands to the east and the tiger to the west, as in much older Chinese tombs.'},
 {t:'The Great Unity',z:'天一',p:'East side, sixth, in a pointed crown. He is the chief of the twelve.',w:'The leader stands by the emperor’s lamp, at the far end, nearest the statue.'},
 {t:'The Queen of Heaven',z:'天后',p:'West side, first from the door, in a hood-like helmet. This spirit looks after the women of the palace.',w:'The name is a queen’s but the figure is a warrior like the rest. That is one reason some scholars doubt these names.'},
 {t:'The Great Shadow',z:'太阴',p:'West side, second, bearded, in a carved cap with a round bun. A spirit of the moon and of hidden things.',w:'A tomb is a place that is meant to stay hidden, so it helps to have him on the team.'},
 {t:'The Dark Warrior',z:'玄武',p:'West side, third, in a helmet with a neck guard. The guardian of the north, linked with thieves.',w:'He did not stop them. The tomb was robbed long before it was dug up.'},
 {t:'The Great Constant',z:'太常',p:'West side, fourth, in a carved cap. He looks after robes, food and feasts.',w:'He belongs next to the band. Together they make this a palace that never closes.',n:'Matched by his cap. Best guess.'},
 {t:'The White Tiger',z:'白虎',p:'West side, fifth, in a helmet. The guardian of the west, and a spirit of weapons.',w:'He is the partner of the Green Dragon, who is fifth on the other side. They face each other across the coffin.',n:'A helmeted figure on this side, seen from above. No clear open photo of the White Tiger exists yet.'},
 {t:'The Empty Sky',z:'天空',p:'West side, sixth, in a pointed cap. A spirit of tricks and empty things.',w:'He closes the circle. Together the twelve stand for every direction, so nothing could reach the emperor from any side.'}]},
/* the tomb as the museum's film pictures it on the day it was closed */
then:{n:'In 918',big:1,o:{t:'The day it was sealed',z:'公元918年',i:'then',p:'This is a reconstruction of the tomb in 918: red doors open, silk over the coffin, the walls painted. Today only the stone is left.',w:'The rooms you walk through were never meant to look bare. They were painted, gilded and hung with silk.'},
 l:[
 {t:'Flowers over the doorways',z:'门额彩画',i:'flower',p:'The bare stone was covered in white first. Then flowers were painted on the arches over the doorways.'},
 {t:'Blue above, red below',z:'天青与朱红',i:'paint',p:'The ceiling was painted sky blue, and the walls under it red. Lying here, he had a sky of his own.'},
 {t:'Silk over the coffin',z:'帷幔灵帐',i:'canopy',p:'The coffin stood on three wooden steps. A silk canopy hung over it from the iron hooks you can still see in the roof.'},
 {t:'The lamp is lit',z:'长明灯',i:'lamp',p:'Oil was poured into the stone vat behind the coffin, and a lamp was left burning when everyone walked out.'},
 {t:'His seal and jade books',z:'谥宝 玉册',i:'jade',p:'They were laid in front of his statue in the rear room. A thousand years later, the jade books are what proved whose tomb this was.'},
 {t:'The doors close',z:'墓门关闭',i:'shut',p:'He died on the first day of the sixth lunar month of 918 and was buried here on the third day of the eleventh. Then the doors were shut.'}]}};
if(ZHM)for(const g in IN){const Z=ZN[g],D=IN[g];D.n=Z.n;[D.o.t,D.o.p,D.o.w]=Z.o;if(Z.g)D.g.forEach((q,i)=>q[0]=Z.g[i]);zSay(D.l,g==='guard'?['t','p','w','n']:['t','p','w'],Z.l)}
IN.then.l.forEach(d=>{d.x=d.y=0});IN.band.l.forEach((d,i)=>d.i='m'+(i+1));IN.guard.l.forEach((d,i)=>{d.i='g'+(i+1);d.x=62+(i%6)*124;d.y=i<6?207:-207});
{const B=IN.band.l,q=[-124,-42,42,124];B.forEach((d,i)=>{if(i<4){d.x=-14;d.y=q[i]}else{const e=i<14,k=e?i-4:i-14;d.x=37+k*74.6;d.y=e?190:-190}})}
const CRE={"m1":"ART","m2":"ART","m3":"ART","m4":"ART","m5":"ART","m6":"ART","m7":"ART","m8":"ART","m9":"ART","m10":"ART","m11":"ART","m12":"ART","m13":"ART","m14":"ART","m15":"ART","m16":"ART","m17":"ART","m18":"ART","m19":"ART","m20":"ART","m21":["Augusthaiho","CC BY-SA 4.0","二十四伎乐图03457"],"m22":"ART","m23":"ART","m24":"ART","g4":["Augusthaiho","CC BY-SA 4.0","永陵力士03502"],"g5":["Augusthaiho","CC BY-SA 4.0","永陵力士03467"],"g6":["Augusthaiho","CC BY-SA 4.0","永陵力士03464"],"g7":["Augusthaiho","CC BY-SA 4.0","永陵力士03447"],"g8":"ART","g9":["Augusthaiho","CC BY-SA 4.0","永陵力士03476"],"g10":["Augusthaiho","CC BY-SA 4.0","永陵力士03474"],"g12":["Augusthaiho","CC BY-SA 4.0","永陵棺床角落03482"],"room":["Yumeto","CC BY-SA 4.0","20250512_Middle_room_of_the_Yong_Ling"],"base":["Augusthaiho","CC BY-SA 4.0","永陵棺床角落03483"],"dragon":"ART","phoenix":["Augusthaiho","CC BY-SA 4.0","王建墓棺床浮雕03450"],"slab":["Kcx36","CC BY-SA 4.0","王建墓棺床_02"],"steps":["Augusthaiho","CC BY-SA 4.0","永陵03468"],"coffin":["Augusthaiho","CC BY-SA 4.0","王建墓03424"],"goods":["Kcx36","CC BY-SA 4.0","王建墓棺床_01"],"hooks":["Augusthaiho","CC BY-SA 4.0","永陵铁构件03507"],"belt":["Yumeto","CC BY-SA 4.0","20250515_Jade_belt_in_the_Sichuan_Museum"],"front":["Augusthaiho","CC BY-SA 4.0","王建墓03446"],"guards":["Augusthaiho","CC BY-SA 4.0","永陵力士03467"],"g1":"ART"};
const ARTC=()=>`${ZHM?'摄影：':'Photo: '}<a href="https://mp.weixin.qq.com/s?__biz=MzI0OTE5MjM0OQ==&amp;mid=2655364069&amp;idx=1&amp;sn=ba10b44731ceae6f80fd55baf44e8daf" target="_blank" rel="noopener">锦阳轩主，北京交大古建筑</a>${ZHM?'，经调色':', toned'}`;
const FILMC=()=>ZHM?'片段取自永陵博物馆展厅影片《永陵修建过程》，经调色':'From “How Yongling Was Built”, the film shown at the Yongling Museum, colours adjusted';
const credit=k=>{const c=CRE[k];if(/^(then|flower|paint|canopy|lamp|jade|shut)$/.test(k))return'';if(c==='ART')return ARTC();return c?`${ZHM?'摄影：':'Photo: '}<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(c[2])}.jpg" target="_blank" rel="noopener">${esc(c[0])}</a>, ${esc(c[1])}${ZHM?'，经裁切与调色':', cropped and toned'}`:tr('Photo taken for this tour')};
const VB=[-62,-240,974,480];
function bedPlan(){let s='',rs=7;const R=()=>(rs=(rs*16807)%2147483647)/2147483647,f=v=>v.toFixed(1);
 const rough=(x,y,w,h,j)=>{let p=[];const go=(ax,ay,bx,by)=>{const n=Math.max(3,Math.round(Math.hypot(bx-ax,by-ay)/17));for(let i=0;i<n;i++){const t=i/n,o=(R()-.5)*j;p.push(f(ax+(bx-ax)*t+(by!==ay?o:0))+' '+f(ay+(by-ay)*t+(bx!==ax?o:0)))}};go(x,y,x+w,y);go(x+w,y,x+w,y+h);go(x+w,y+h,x,y+h);go(x,y+h,x,y);return'M'+p.join('L')+'Z'};
 const petals=(o,w)=>{let d='';const x0=-o,x1=745+o,y0=-167.5-o,y1=167.5+o,run=(ax,ay,bx,by,nx,ny)=>{const L=Math.hypot(bx-ax,by-ay),n=Math.round(L/w),ux=(bx-ax)/n,uy=(by-ay)/n;for(let i=0;i<n;i++){const x=ax+ux*i,y=ay+uy*i;d+=`M${f(x)} ${f(y)}C${f(x+nx*w*.62+ux*.06)} ${f(y+ny*w*.62+uy*.06)} ${f(x+ux*.4+nx*w*.6)} ${f(y+uy*.4+ny*w*.6)} ${f(x+ux*.5+nx*w*.82)} ${f(y+uy*.5+ny*w*.82)}C${f(x+ux*.6+nx*w*.6)} ${f(y+uy*.6+ny*w*.6)} ${f(x+ux*.94+nx*w*.62)} ${f(y+uy*.94+ny*w*.62)} ${f(x+ux)} ${f(y+uy)}`}};run(x0,y0,x1,y0,0,-1);run(x1,y0,x1,y1,1,0);run(x1,y1,x0,y1,0,1);run(x0,y1,x0,y0,-1,0);return d};
 s+='<defs><linearGradient id="ig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cdbfa8"/><stop offset=".55" stop-color="#b3a48d"/><stop offset="1" stop-color="#94856f"/></linearGradient><filter id="iz" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".045 .06" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .16 0 0 0 0 .1 0 0 0 0 .07 1.5 0 0 0 -.62"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>';
 /* warriors, seen from above, hands under the edge */
 let w='';for(let k=0;k<6;k++)for(const e of[-1,1]){const x=62+k*124,y=e*207;w+=`<g transform="translate(${x} ${y}) scale(1 ${e})"><path d="M-13 -4L-15 -34M13 -4L15 -34" stroke-width="9" stroke="#8a7f72" stroke-linecap="round"/><path d="M-23 3C-23 -10 -12 -13 0 -13S23 -10 23 3 12 14 0 14 -23 14 -23 3Z" fill="#a0948541" stroke="#a09485"/><path d="M-23 3C-23 -10 -12 -13 0 -13S23 -10 23 3 12 14 0 14 -23 14 -23 3Z" fill="#8a7f72"/><circle cy="-3" r="10.5" fill="#c3b7a5" stroke="#5b5048"/>${k%2?'<path d="M-6 -3h12M0 -9v12" stroke="#5b5048"/>':'<circle cy="-3" r="3" fill="#5b5048"/>'}</g>`}
 s+=`<g data-g="base"><rect x="-26" y="-193.5" width="797" height="387" fill="#3b221b"/><path d="${petals(8,19)}" fill="#5b372c" stroke="#8a5a49" stroke-width=".9"/></g><g data-g="guard" fill="none">${w}</g>`;
 s+='<g data-g="dragon"><rect x="-8" y="-175.5" width="761" height="351" fill="#6d4335"/><rect x="-8" y="-175.5" width="761" height="351" fill="none" stroke="#a06c58" stroke-width="1.2"/></g>';
 let j='';for(let x=0,n=0;n<7;n++){x+=745/7*(.94+R()*.12);if(n<6)j+=`M${f(x)} -167.5V167.5`}for(let x=0;x<745;x+=745/7){j+=`M${f(x)} ${f(-56+(R()-.5)*16)}h106`;j+=`M${f(x)} ${f(56+(R()-.5)*16)}h106`}
 s+=`<g data-g="slab"><rect y="-167.5" width="745" height="335" fill="url(#ig)"/><rect y="-167.5" width="745" height="335" filter="url(#iz)" opacity=".75"/><path d="${j}" fill="none" stroke="#54473a" stroke-width="1.3" opacity=".75"/><path d="M0 167.5V-167.5H745" fill="none" stroke="#e8dcc6" stroke-width="1.4" opacity=".7"/></g>`;
 let t='';[[96,-126,560,252,'#40291c'],[118,-110,516,220,'#533623'],[140,-95,472,190,'#66442c']].forEach((q,i)=>{t+=`<path d="${rough(q[0]+3,q[1]+5,q[2],q[3],9)}" fill="#1a0f0a" opacity=".5"/><path d="${rough(q[0],q[1],q[2],q[3],9)}" fill="${q[4]}" stroke="#8a6346" stroke-width=".8"/>`;for(let n=0;n<15-i;n++){const y=q[1]+9+R()*(q[3]-18),x=q[0]+10+R()*q[2]*.5;t+=`<path d="M${f(x)} ${f(y)}q${f(40+R()*60)} ${f((R()-.5)*7)} ${f(90+R()*110)} ${f((R()-.5)*5)}" fill="none" stroke="#1f120b" stroke-width="${f(.6+R())}" opacity=".6"/>`}});
 s+=`<g data-g="steps">${t}</g>`;
 s+='<g data-g="coffin"><path d="M164 -75L588 -90V90L164 75Z" fill="#35120d" stroke="#a5473a" stroke-width="2"/><path d="M193 -62.5L559 -78V78L193 62.5Z" fill="#190a08" stroke="#c25a49" stroke-width="1.6" stroke-dasharray="9 5"/></g>';
 let g='';for(const e of[-1,1]){[126,214,318,402,488,580].forEach((x,i)=>{const y=e*(i%2?118:103);g+=`<circle cx="${x+(e>0?14:0)}" cy="${y}" r="6.4" fill="none" stroke="#2a1a0c" stroke-width="5"/><circle cx="${x+(e>0?14:0)}" cy="${y}" r="6.4" fill="none" stroke="#e0b45c" stroke-width="2.6"/>`})}
 s+=`<g data-g="rings">${g}</g>`;
 let b='';for(let i=0;i<7;i++){const a=(-66+i*22)*D2R,x=372+Math.cos(a)*0+i*0,y=Math.sin(a)*40;b+=`<rect x="-5" y="-5" width="10" height="10" fill="#eef0e2" stroke="#8c9a80" stroke-width=".8" transform="translate(${f(352+Math.cos(a)*30)} ${f(y)}) rotate(${-66+i*22})"/>`}
 s+=`<g data-g="belt">${b}<rect x="343" y="38" width="20" height="8" fill="#eef0e2" stroke="#8c9a80" stroke-width=".8" transform="rotate(14 353 42)"/><rect x="346" y="-49" width="8" height="8" fill="#cfd3d6"/></g>`;
 s+='<g data-g="goods" stroke="#4b4f52" stroke-width=".8"><circle cx="228" cy="-22" r="11" fill="#c9ced1"/><circle cx="228" cy="-22" r="7" fill="#9aa1a5"/><rect x="250" y="-10" width="21" height="15" fill="#c9ced1"/><circle cx="262" cy="34" r="10.5" fill="#8d6b3a" stroke="#d6a75a"/><path d="M212 44h32l5 2.500-5 2.500h-32z" fill="#c9ced1"/><circle cx="286" cy="16" r="3" fill="#e6f1f4"/><circle cx="294" cy="20" r="3" fill="#e6f1f4"/><circle cx="289" cy="25" r="3.400" fill="#b5651d"/></g>';
 const beast=(x,y,L,h)=>`<g transform="translate(${x} ${y})"><ellipse cx="4" cy="3" rx="${L*.42}" ry="${L*.2}" fill="#0c0806" opacity=".45"/><ellipse rx="${L*.38}" ry="${L*.17}" fill="#4a4543" stroke="#8b8480"/><ellipse cx="${-L*.4}" rx="${L*.13}" ry="${L*.1}" fill="#5a5450" stroke="#8b8480"/>${h?`<path d="M${-L*.42} -7q-2 -12 -13 -11M${-L*.42} 7q-2 12 -13 11" fill="none" stroke="#a39b95" stroke-width="2.600"/>`:`<path d="M${-L*.36} -6l5 -8 4 8zM${-L*.36} 6l5 8 4 -8z" fill="#5a5450" stroke="#8b8480"/>`}<path d="M${L*.38} 0q9 -1 11 7" fill="none" stroke="#8b8480" stroke-width="2"/></g>`;
 s+=`<g data-g="beasts">${beast(127,-209,62,1)}${beast(127,209,56,0)}</g>`;
 s+='<g data-g="hooks" fill="none" stroke="#c9bfae" stroke-width="2.2"><path d="M206 -118V118M318 -118V118M330 -118V118" stroke-dasharray="2 7" stroke-linecap="round"/></g>';
 s+='<g data-g="vat"><circle cx="840" cy="3" r="57" fill="#0a0605" opacity=".6"/><circle cx="836" r="56.500" fill="#8f7160" stroke="#c19b86" stroke-width="1.200"/><circle cx="836" r="47" fill="#2c1c15" stroke="#5a4236"/><circle cx="836" r="24" fill="#a88b78" stroke="#d3b29d" stroke-width=".8"/></g>';
 return`<svg viewBox="${VB.join(' ')}" role="img" aria-label="${tr('Plan of the coffin platform from above, south on the left')}">${s}</svg>`}
const LIT={parts:[['base'],['dragon'],['band'],['slab'],['steps'],['rings'],['coffin'],['belt'],['goods'],['beasts'],['vat'],['hooks']]};
let insEl=null,insG='parts',insK=-1,insFrom=null;
/* a small copy shows at once, the full photograph fades in over it; both are asked of every server and kept on this device */
const PIC={},pic=(k,sm,hi)=>{const p='ph/in/'+(sm?'s/':'')+k+'.webp?v=6';return PIC[p]||(PIC[p]=net(p,null,hi).then(b=>URL.createObjectURL(b)).catch(()=>{delete PIC[p];return p}))};
const keysOf=g=>[IN[g].o,...IN[g].l].map(d=>d.i).filter(Boolean),inAll=async()=>{for(const g in IN){const L=keysOf(g);for(let i=0;i<L.length;i+=6)await Promise.all(L.slice(i,i+6).map(k=>pic(k,1)))}};
let insAhead='';async function getAhead(g){if(insAhead===g)return;insAhead=g;await new Promise(r=>setTimeout(r,1500));for(const k of keysOf(g)){if(insAhead!==g||!insEl.classList.contains('on')){insAhead='';return}await pic(k)}}   /* while you read, the rest of the page comes in one by one */
function insBuild(){insEl=document.createElement('section');insEl.className='ins';insEl.id='ins';insEl.setAttribute('role','dialog');insEl.setAttribute('aria-modal','true');insEl.setAttribute('aria-labelledby','insH');
 insEl.innerHTML=`<div class="i-in"><h2 id="insH">${tr('Wang Jian’s resting place')}</h2><div class="i-tabs" role="tablist">${Object.keys(IN).map(k=>`<button role="tab" data-k="${k}" aria-label="${IN[k].n}"><span>${IN[k].n}</span><i>${(ZHM?{parts:"棺床",band:"伎乐",guard:"十二神",then:"918年"}:{parts:"Coffin",band:"Band",guard:"Guardians",then:"In 918"})[k]}</i></button>`).join('')}</div>
 <div class="i-plan"><div class="i-w">${bedPlan()}<div class="i-pins"></div></div><div class="i-dir"><span>${tr('South, the entrance')}</span><span>${tr('North, his statue')}</span></div><div class="i-big"></div></div>
 <div class="i-det" aria-live="polite"></div><div class="i-ix"></div>
 <p class="i-src">${ZHM?'平面图依照冯汉骥主编的发掘报告《前蜀王建墓发掘报告》（1964年）所载尺寸按比例绘制，数据转引自中文维基百科和香港教育局。铜环、随葬品、铁钩和十二神的位置为大致标示。维基共享资源的照片各自保留原有许可协议，其中 CC BY-SA 照片的裁切版本以相同协议共享。':`The plan is drawn to scale from the sizes in Feng Hanji’s dig report (前蜀王建墓发掘报告, 1964), as given by Chinese Wikipedia and the Hong Kong Education Bureau. Rings, finds, hooks and guardians are placed approximately. Photos from Wikimedia Commons keep their own licences, and our cropped versions of the CC BY-SA ones are shared under the same licence.`}</p></div><button class="cx tx" id="insX" aria-label="${tr('Close the platform view')}">${tr('Close')}</button>`;
 document.body.appendChild(insEl);insEl.querySelectorAll('.i-tabs button').forEach(b=>b.onclick=()=>insTab(b.dataset.k));$('insX').onclick=closeIns}
function insTab(k){insG=k;const D=IN[k];insEl.dataset.g=k;insEl.querySelectorAll('.i-tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.k===k));
 insEl.querySelector('.i-pins').innerHTML=D.l.map((d,i)=>`<button data-i="${i}" style="left:${((d.x-VB[0])/VB[2]*100).toFixed(2)}%;top:${((d.y-VB[1])/VB[3]*100).toFixed(2)}%" aria-label="${i+1}. ${esc(d.t)}">${i+1}</button>`).join('');
 let n=0;insEl.querySelector('.i-ix').innerHTML=(D.g||[['',D.l.length]]).map(g=>`<div>${g[0]?`<h3>${g[0]}</h3>`:''}<ol>${D.l.slice(n,n+=g[1]).map((d,j)=>{const i=n-g[1]+j;return`<li><button data-i="${i}"><i>${i+1}</i>${esc(d.t)}</button></li>`}).join('')}</ol></div>`).join('');
 insEl.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>insPick(+b.dataset.i,b.closest('.i-ix')));insPick(-1);getAhead(k)}
function insPick(i,far){insK=i;const D=IN[insG],d=i<0?D.o:D.l[i],e=insEl.querySelector('.i-det'),n=D.l.length;insEl.querySelectorAll('[data-i]').forEach(b=>{const on=+b.dataset.i===i;b.classList.toggle('on',on);if(on)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
 const lit=D.big?null:insG==='parts'?(i<0?null:LIT.parts[i]):insG==='guard'?['guard']:['band'];insEl.querySelectorAll('[data-g]:not(section)').forEach(g=>g.classList.toggle('dim',!!lit&&!lit.includes(g.dataset.g)));
 const pf=d.i?`<figure class="f-${d.i}"><img alt="${esc(d.t)}" decoding="async" onload="this.classList.add('ok')"></figure><p class="cr">${d.n?esc(d.n)+' ':''}${credit(d.i)}</p>`:'',bg=insEl.querySelector('.i-big');bg.innerHTML=D.big?pf:'';e.innerHTML=(D.big?'':pf)+`<h3>${i<0?'':`<i>${i+1}</i>`}${esc(d.t)}${ZHM?'':` <span lang="zh">${esc(d.z)}</span>`}</h3><p>${esc(d.p)}</p>${d.w?`<h4>${tr(i<0?'Why it matters':'Why it is here')}</h4><p>${esc(d.w)}</p>`:''}`+(n?`<div class="i-nav"><button class="pv" ${i<0?'disabled':''}>${ZHM?'上一个':'Back'}</button><button class="nx">${ZHM&&i>=0&&i<n-1?'下一个':tr(i<0?'Start with 1':i>=n-1?'Overview':'Next')}</button></div>`:'');
 if(n){e.querySelector('.pv').onclick=()=>{insPick(i-1);focusNav('.pv')};e.querySelector('.nx').onclick=()=>{insPick(i>=n-1?-1:i+1);focusNav('.nx')}}
 e.classList.remove('enter');void e.offsetWidth;e.classList.add('enter');if(far&&innerWidth<=1000)insEl.scrollTo({top:Math.max(0,insEl.querySelector('.i-plan').offsetTop-60),behavior:RM?'auto':'smooth'});
 if(d.i){const f=(D.big?bg:e).querySelector('figure'),m=f.firstChild;pic(d.i,1,1).then(u=>f.style.backgroundImage='url("'+u+'")');pic(d.i,0,1).then(u=>m.src=u);if(D.big){stopRoll(bg);roll(f,d.i);const y=D.l[i+1];if(y&&!calm())setTimeout(()=>insG==='then'&&insK===i&&insEl.classList.contains('on')&&clip(y.i).catch(()=>{}),2200)}}
 const x=D.l[i+1];if(x&&x.i)pic(x.i)}
function focusNav(c){const b=insEl.querySelector(c);(b&&!b.disabled?b:insEl.querySelector('.nx')).focus({preventScroll:true})}
function openIns(k){if(!insEl)insBuild();insFrom=document.activeElement;if(auto)setAuto(false);insTab(typeof k==='string'?k:'parts');insEl.scrollTop=0;void insEl.offsetWidth;insEl.classList.add('on');modal(insEl,true);$('insX').focus({preventScroll:true})}
function closeIns(){if(!insEl||!insEl.classList.contains('on'))return;insEl.classList.remove('on');stopRoll(insEl);modal(insEl,false);dirty=true;wakeUp();if(insFrom&&insFrom.isConnected)insFrom.focus({preventScroll:true});insFrom=null}
addEventListener('keydown',e=>{if(!insEl||!insEl.classList.contains('on'))return;const n=IN[insG].l.length;if(e.key==='Escape')closeIns();else if(n&&e.key==='ArrowRight')insPick(insK>=n-1?-1:insK+1);else if(n&&e.key==='ArrowLeft')insPick(insK<0?n-1:insK-1);else{e.stopImmediatePropagation();return}e.preventDefault();e.stopImmediatePropagation()},true);
let inPre=false;function insReady(){if(!inPre){inPre=true;setTimeout(inAll,900)}}
/* ---------- the museum's film: short silent clips, and four places where it lies exactly over the spot you stand on ---------- */
const CVT=document.createElement('video').canPlayType('video/mp4; codecs="av01.0.05M.08"')==='probably',CLIP={};
function ahead1(q){let on=true;filmN++;pump();const off=()=>{if(on){on=false;filmN--;pumpSoon()}};q.then(off,off);setTimeout(off,15000);return q}
const clip=k=>CLIP[k]||(CLIP[k]=ahead1(net('ph/v/'+k+(CVT?'.av1':'')+'.mp4?v=2',null,1)).then(b=>URL.createObjectURL(new Blob([b],{type:'video/mp4'}))).catch(e=>{delete CLIP[k];throw e}));
const calm=()=>RM||saving();
function vid(loop){const v=document.createElement('video');v.muted=v.defaultMuted=v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.disablePictureInPicture=true;v.loop=!!loop;v.tabIndex=-1;return v}
/* the clip takes over from the still, plays once and rests on its last frame; tap to see it again */
function roll(box,k){if(calm())return;const v=vid(k==='lamp'),b=document.createElement('button');b.className='rp';b.textContent=pk(['Play again','重播']);
 const again=()=>{b.classList.remove('on');v.currentTime=0;v.play().catch(()=>{})};b.onclick=e=>{e.stopPropagation();again()};v.onended=()=>b.classList.add('on');
 clip(k).then(u=>{if(!box.isConnected)return;v.src=u;box.append(v,b);v.addEventListener('playing',()=>v.classList.add('ok'),{once:true});v.play().catch(()=>v.remove())}).catch(()=>{})}
function stopRoll(box){box&&box.querySelectorAll('video').forEach(v=>{v.pause();v.remove()})}
/* v: clip; h: compass heading, p: pitch, f: view angle at which photo and film fall on top of each other (film 16:9 screen, measured by eye on both) */
const MOM={
p03:{v:'road',h:-157.68,p:.3,f:66,t:['The same path','同一条神道'],s:['A reconstruction of the path when the tomb was new: stone animals on both sides, and the bare mound straight ahead.','复原画面：陵墓初建时的神道，两侧石兽相对，正前方是新筑的墓冢。']},
p11:{v:'then',h:133,p:-.4,f:69,t:['The same doorway','同一道门'],s:['Red doors stand open all the way in. At the end is the coffin, under a tall silk canopy.','朱红大门层层敞开，尽头是棺椁，上方垂着高高的丝帐。'],m:1},
p13:{v:'canopy',h:90,p:4,f:54,t:['The coffin, in silk','丝帐下的棺椁'],s:['Three wooden steps covered in cloth, the coffin on top, and a silk canopy hung from the roof. Only the stone bed is left.','三层木台上铺着织物，棺椁安放其上，丝帐从墓顶垂下。如今只剩石砌的棺床。'],m:1},
p153:{v:'jade',h:-72.5,p:-20,f:30,x:.53,t:['His seal and jade books','谥宝与玉册'],s:['The same stone Wang Jian sits behind the boxes that held his seal and his jade books.','王建石像前摆放着盛放谥宝和玉册的匣子。'],m:1}};
let nt=null;function era(on){$('eT').setAttribute('aria-pressed',!on);$('e9').setAttribute('aria-pressed',!!on)}
$('e9').onclick=()=>{if(!nt)openThen();$('era').classList.remove('ask')};$('eT').onclick=()=>{if(nt){if(nt.auto&&auto)setAuto(false);nt.close()}};
const ntOn=()=>!!nt;
/* fetched quietly once the view itself is sharp */
function momReady(){const id=cur,M=MOM[id];if(!M||saving())return;setTimeout(function go(){if(cur!==id||nt)return;if(!sharpNow())return setTimeout(go,300);net('ph/v/'+M.v+(calm()?'1':'0')+'.webp?v=2',null,1).catch(()=>{}).then(()=>{if(!RM&&cur===id)clip(M.v).catch(()=>{})})},500)}
function momView(M){const tall=W<H*.9,s=tall?Math.max(W/1280,H*.6/640):Math.max(W/1280,H/640),cx=W/2-(tall?((M.x||.5)-.5)*1280*s:0),cy=tall?H*.4:H/2,F=360/Math.tan(M.f/2*D2R)*s/1.125,u=((M.h/360+.75)%1+1)%1;
 return{s,cx,cy,tall,fov:Math.min(104,2*Math.atan(H/2/F)/D2R),yaw:yawOf(u,aCur)-Math.atan((cx-W/2)/F)/D2R,pitch:M.p+Math.atan((cy-H/2)/F)/D2R}}
function openThen(self,done){const id=cur,M=MOM[id];if(!M||busy||nt||introOn)return done&&done();if(auto&&!self)setAuto(false);if(!self)insReady();
 const e=document.createElement('section');e.id='nt';e.setAttribute('role','region');e.setAttribute('aria-labelledby','ntH');
 e.innerHTML=`<div class="nt-k"></div><div class="nt-f"><img alt=""></div><div class="nt-b"><h2 id="ntH">${esc(pk(M.t))}</h2><p>${esc(pk(M.s))}</p>${M.m?`<button class="nt-m">${pk(['Look closer','细看'])}</button>`:''}</div>`;
 document.body.append(e);const f=e.querySelector('.nt-f'),k=e.querySelector('.nt-k'),im=f.firstChild,v=calm()?null:vid();
 const o=nt={e,mix:0,run:0,y0:yaw,p0:pitch,f0:fov,auto:!!self,id,over:false,T:0};
 const set=m=>{o.mix=m;f.style.opacity=m;k.style.opacity=m};
 const fade=(to,ms,fn)=>{const n=++o.run,a=o.mix,t0=performance.now();if(RM)ms=1;(function go(t){if(n!==o.run)return;const q=clamp01((t-t0)/ms);set(a+(to-a)*ease(q));if(q<1)requestAnimationFrame(go);else fn&&fn()})(t0)};
 const fit=()=>{const q=momView(M);e.classList.toggle('tall',q.tall);Object.assign(f.style,{width:1280*q.s+'px',height:640*q.s+'px',left:q.cx-640*q.s+'px',top:q.cy-320*q.s+'px'});return q};
 const glide=(y,p,g,ms)=>{const n=++turnId;fovId++;fovGoal=0;vy=vp=rx=ry=0;const a=[yaw,pitch,fov],t0=performance.now(),d=adiff(yaw,y);if(RM)ms=1;animate(t=>{if(n!==turnId||busy)return false;const q=ease(clamp01((t-t0)/ms));yaw=a[0]+d*q;pitch=a[1]+(p-a[1])*q;fov=a[2]+(g-a[2])*q;dirty=true;if(t-t0>=ms)return false})};
 const hand=()=>{o.run++;if(o.auto){o.auto=false;clearTimeout(o.T);if(auto)setAuto(false)}};
 o.close=(stay)=>{if(o.over)return;o.over=true;clearTimeout(o.T);o.run++;e.classList.remove('on');document.body.classList.remove('then');fade(0,o.mix?700:1,()=>{if(v)v.pause();e.remove()});arrowGoal=1;modal(e,false);nt=null;era(0);
  if(!stay)glide(o.y0,o.p0,o.f0,1000);shut=nAct;shutAt=[o.y0,o.p0];dirty=true;wakeUp();if(done)done()};
 o.fit=()=>{const q=fit();if(!o.over){turnId++;yaw=q.yaw;pitch=q.pitch;fov=q.fov;dirty=true}};
 const m=e.querySelector('.nt-m');if(m)m.onclick=()=>{hand();o.close();openIns('then')};
 const q=fit();document.body.classList.add('then');arrowGoal=0;modal(e,true);$('nx').inert=false;era(1);glide(q.yaw,q.pitch,q.fov,1500);void e.offsetWidth;e.classList.add('on');
 /* the film only starts to show once the view has settled and there is something to show */
 const settled=new Promise(y=>setTimeout(y,RM?0:1250)),still=net('ph/v/'+M.v+(calm()?'1':'0')+'.webp?v=2',null,1).then(b=>{im.src=URL.createObjectURL(b);return im.decode()}).catch(()=>{});
 let film=Promise.resolve();if(v)film=clip(M.v).then(u=>new Promise((y,n)=>{v.src=u;v.preload='auto';f.append(v);v.onloadeddata=y;v.onerror=n;v.load();setTimeout(n,9000)})).catch(()=>{v.remove()});
 Promise.all([settled,Promise.race([film,Promise.all([still,new Promise(y=>setTimeout(y,2600))])])]).then(()=>{if(o.over)return;fade(1,1900);setTimeout(()=>{if(!o.over)film.then(()=>{if(!o.over&&v&&v.src)v.play().then(()=>v.classList.add('ok')).catch(()=>{})})},RM?0:700);
  if(self)film.then(()=>{o.T=setTimeout(()=>{if(o.auto)o.close()},Math.max(7600,((v&&v.duration)||6)*1000+2600))})})}
addEventListener('keydown',e=>{if(!nt)return;if(e.key==='Escape'){nt.close();e.preventDefault()}e.stopImmediatePropagation()},true);

/* ---------- about ---------- */
const AB=[['About this walk','关于这个导览'],
[['','Yongling is the tomb of Wang Jian, a poor soldier who became emperor of Shu and died in 918. This walk lets you go inside from anywhere.'],['','永陵是王建的陵墓。他出身贫寒，从军起家，后来成为蜀国皇帝，于918年去世。这个导览让你在任何地方都能走进墓中。']],
[['The photos','All 26 stops are 360° photos taken at Yongling for a heritage field project. They were straightened, relit and sharpened. The tomb was too dark for the camera, so its walls were rebuilt with help from sharper photographs. Open the map inside to see what was changed at each stop.'],['照片','26处画面都是为一次文化遗产实地考察在永陵拍摄的360°照片，经过校正、调光和锐化。墓室光线太暗，墙面参照更清晰的照片作了重建。打开导览中的地图，可以看到每一处改动了什么。']],
[['918','The moving pictures are a reconstruction of the tomb as it was built and sealed, not a record of the day.'],['918年','动态画面是对陵墓修建与封闭情景的复原，并非当时的记录。']],
[['Where the facts come from','Feng Hanji’s dig report 前蜀王建墓发掘报告 (1964), the Chengdu Yongling Museum, the Sichuan Provincial Cultural Relics Bureau and the Hong Kong Education Bureau. Each photograph by someone else is credited beside it.'],['资料来源','冯汉骥《前蜀王建墓发掘报告》（1964年）、成都永陵博物馆、四川省文物局、香港教育局。他人拍摄的照片均在图旁注明作者。']]];
function openAbout(){let e=$('ab');if(!e){e=document.createElement('section');e.id='ab';e.className='how';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-labelledby','abH');
  e.innerHTML=`<button class="cx tx">${tr('Close')}</button><div class="ab"><h2 id="abH">${pk(AB[0])}</h2><div>${AB.slice(1).map(a=>pk(a)).map(a=>(a[0]?`<h3>${a[0]}</h3>`:'')+`<p>${a[1]}</p>`).join('')}</div></div>`;document.body.append(e);e.querySelector('.cx').onclick=closeAbout}
 if(auto)setAuto(false);openAbout.f=document.activeElement;void e.offsetWidth;e.classList.add('on');modal(e,true);e.scrollTop=0;e.querySelector('.cx').focus({preventScroll:true})}
function closeAbout(){const e=$('ab');if(!e||!e.classList.contains('on'))return;e.classList.remove('on');modal(e,false);if(introOn)modal($('intro'),true);dirty=true;if(openAbout.f&&openAbout.f.isConnected)openAbout.f.focus({preventScroll:true})}
addEventListener('keydown',e=>{const a=$('ab');if(!a||!a.classList.contains('on'))return;if(e.key==='Escape'){closeAbout();e.preventDefault()}if(e.key!=='Tab'&&e.key!=='Enter'&&e.key!==' ')e.stopImmediatePropagation()},true);
$('iAb').onclick=openAbout;$('mAb').onclick=openAbout;
/* ---------- the whole film, four minutes: how the tomb was built ---------- */
const FILM_V='88e3a9b559c4019273049676c44dcca4a7d0f044',FILM_D=247.8,CHA=[[0, ["Opening", "片头"]], [51, ["The ground", "地基"]], [63.4, ["The arches", "券拱"]], [92.6, ["The mound", "封土"]], [119.2, ["The rooms", "三室"]], [151.8, ["The paint", "彩绘"]], [167.6, ["Inside", "室内陈设"]], [211.8, ["The coffin", "棺椁"]], [226.4, ["The burial", "安葬"]]],CUE=[[24.6, 27.7, "Yongling dates from the Five Dynasties and Ten Kingdoms."], [28.0, 30.7, "It is the tomb of Wang Jian, founding emperor of Former Shu,"], [31.2, 34.4, "and a masterpiece in the history of tomb building."], [35.8, 40.7, "After a thousand years of wind and rain, it still stands firm."], [41.4, 44.5, "So how was it built?"], [44.8, 49.9, "And what did its underground rooms look like back then?"], [51.1, 55.7, "First, the ground was levelled and a foundation pit was dug."], [57.7, 60.8, "It was filled with sand and gravel to make a firm base."], [63.5, 66.0, "Then the underground palace was built."], [67.2, 73.1, "Red sandstone blocks, laid flat and upright in turn, were locked together into arches."], [75.5, 78.0, "Stone slabs were laid between the arches."], [79.9, 84.3, "Outside, more than ten layers of large grey brick were wrapped tightly around them."], [93.1, 96.7, "Next came the earth, rammed hard layer by layer."], [102.5, 105.3, "A low stone wall was built around the foot of the mound."], [106.5, 107.7, "Four layers below ground,"], [109.0, 110.5, "five layers above,"], [111.1, 112.8, "each locked to the next."], [113.4, 118.3, "The finished mound was about 80 metres across and about 15 metres high."], [119.7, 128.2, "The underground palace has 14 arches, and front, middle and rear rooms."], [128.6, 130.6, "It is 23.4 metres long,"], [131.7, 133.7, "6.1 metres at its widest,"], [134.0, 135.4, "and 6.4 metres at its highest."], [135.5, 139.2, "Wooden doors divided the rooms."], [140.5, 142.4, "The floor was paved with stone slabs."], [146.0, 147.9, "The walls were coated in white."], [152.0, 154.7, "Doorways and arch faces were painted with coloured designs."], [157.8, 159.9, "The vault was painted sky blue,"], [162.9, 165.3, "and the walls below it red."], [168.3, 171.4, "The front room was the passage into the tomb."], [173.8, 177.9, "In the rear room, a stone statue of Wang Jian sat on a stone bed."], [181.0, 184.7, "In front of it lay ritual objects, including his seal and jade books."], [188.4, 191.3, "The middle room held the platform for his coffin."], [193.9, 198.3, "Its east, west and south sides are carved with the “Twenty-Four Musicians”."], [199.9, 203.7, "Twelve stone guardians stand along the sides, lifting the coffin."], [207.0, 210.4, "Parts of the carving were painted and covered with gold leaf."], [212.6, 217.9, "On the platform, three wooden steps carried the coffins."], [218.3, 221.7, "A silk canopy hung above them."], [221.9, 225.4, "Behind stood a vat of oil, where a lamp was kept burning."], [226.9, 232.1, "On the first day of the sixth lunar month of 918, Wang Jian died of illness."], [235.8, 240.4, "On the third day of the eleventh month, he was buried at Yongling."]];
let fm=null,fmFrom=null,fmSrc=[],fmI=0,fmIdle=0,fmDrag=false,fmHeld=false;
const mmss=s=>{s=Math.max(0,Math.floor(s||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const ICO={play:'<path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none"/>',pause:'<path d="M8 4.5v15M16 4.5v15" stroke-width="3.2"/>',on:'<path d="M4 9.5v5h3.6L13 19V5L7.6 9.5zM16.5 9a4.2 4.2 0 010 6M19 6.5a8 8 0 010 11"/>',off:'<path d="M4 9.5v5h3.6L13 19V5L7.6 9.5zM17 9.5l5 5M22 9.5l-5 5"/>'},ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICO[k]}</svg>`;
function fmMake(){const e=document.createElement('section');e.id='fm';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-labelledby','fmH');
 e.innerHTML=`<div class="fm-h"><h2 id="fmH">${pk(['How the tomb was built','永陵修建过程'])}</h2><button class="cx tx">${tr('Close')}</button></div><div class="fm-v"><video playsinline preload="none" poster="${net.at()}ph/v/film.webp?v=1"></video><div class="fm-w" aria-hidden="true"></div><button class="fm-p" aria-label="${pk(['Play the film','播放影片'])}">${ico('play')}</button></div><p class="fm-c" aria-live="off"></p><div class="fm-b"><button class="fm-t" aria-label="${pk(['Play','播放'])}">${ico('play')}</button><div class="fm-s"><div class="fm-m">${CHA.slice(1).map(c=>`<i style="left:${(c[0]/FILM_D*100).toFixed(2)}%"></i>`).join('')}</div><input type="range" min="0" max="${FILM_D}" step="0.1" value="0" aria-label="${pk(['Place in the film','播放进度'])}"></div><span class="fm-n">0:00 / ${mmss(FILM_D)}</span><button class="fm-a" aria-label="${pk(['Sound','声音'])}" aria-pressed="true">${ico('on')}</button></div><nav class="fm-l" aria-label="${pk(['Parts of the film','影片段落'])}">${CHA.map((c,i)=>`<button data-i="${i}"><b>${mmss(c[0])}</b> ${esc(pk(c[1]))}</button>`).join('')}</nav>`;
 document.body.append(e);const v=e.querySelector('video'),r=e.querySelector('input'),q=s=>e.querySelector(s);fm={e,v};
 const tog=()=>{if(v.paused)fmPlay();else v.pause()},set=t=>{r.value=t;r.style.setProperty('--v',(t/FILM_D*100).toFixed(2)+'%');q('.fm-n').textContent=mmss(t)+' / '+mmss(FILM_D);let i=0;CHA.forEach((c,k)=>{if(t>=c[0]-.05)i=k});e.querySelectorAll('.fm-l button').forEach((b,k)=>b.classList.toggle('now',k===i));
  if(!ZHM){const c=CUE.find(c=>t>=c[0]&&t<c[1]),x=c?c[2]:'';if(q('.fm-c').textContent!==x)q('.fm-c').textContent=x}};
 const st=()=>{const p=!v.paused&&!v.ended;e.classList.toggle('run',p);q('.fm-t').innerHTML=ico(p?'pause':'play');q('.fm-t').setAttribute('aria-label',pk(p?['Pause','暂停']:['Play','播放']));awake()};
 const awake=()=>{e.classList.remove('idle');clearTimeout(fmIdle);if(!v.paused)fmIdle=setTimeout(()=>{if(!v.paused&&!fmDrag)e.classList.add('idle')},2800)};
 const jump=t=>{t=Math.max(0,Math.min(FILM_D-.2,t));fmAt=t;set(t);if(v.readyState)v.currentTime=t};
 v.addEventListener('timeupdate',()=>{if(!fmDrag&&!v.seeking&&v.readyState>1){fmAt=v.currentTime;set(fmAt)}});for(const n of['play','pause','ended'])v.addEventListener(n,st);
 v.addEventListener('loadedmetadata',()=>{if(fmAt>.3)v.currentTime=fmAt});for(const n of['playing','canplay','seeked'])v.addEventListener(n,()=>{e.classList.remove('load');clearTimeout(fmT)});
 for(const n of['waiting','stalled','loadstart'])v.addEventListener(n,()=>{if(v.readyState<3&&!v.paused){e.classList.add('load');watch()}});v.addEventListener('error',()=>{if(v.getAttribute('src'))fmNext()});
 const watch=()=>{clearTimeout(fmT);fmT=setTimeout(()=>{if(!v.paused&&v.readyState<3)fmNext()},8000)};
 q('.fm-t').onclick=tog;q('.fm-v').onclick=()=>{if(matchMedia('(pointer:coarse)').matches&&!v.paused&&e.classList.contains('idle'))awake();else tog()};
 r.oninput=()=>{fmDrag=true;fmAt=+r.value;set(fmAt)};r.onchange=()=>{fmDrag=false;jump(+r.value);r.blur()};
 q('.fm-a').onclick=()=>{v.muted=!v.muted;q('.fm-a').innerHTML=ico(v.muted?'off':'on');q('.fm-a').setAttribute('aria-pressed',!v.muted)};
 q('.fm-l').onclick=x=>{const b=x.target.closest('button');if(b){jump(CHA[+b.dataset.i][0]);fmPlay()}};q('.cx').onclick=closeFilm;
 for(const n of['pointermove','pointerdown','keydown'])e.addEventListener(n,awake);set(0);
 fm.tog=tog;fm.jump=jump;fm.set=set}
let fmAt=0,fmT=0;
/* the quickest servers in turn; it carries on from the same second */
function fmNext(){const v=fm.v;if(!fmSrc.length){const f='film'+(CVT?'.av1':'')+'.mp4';fmSrc=net.hosts.filter(h=>h.b&&!h.pic).slice().sort((a,b)=>a.t-b.t).map(h=>h.b+'/gh/Banyan101-create/Yongling@'+FILM_V+'/'+f);fmSrc.push('film/'+f);fmI=-1}
 fmI++;if(fmI>=fmSrc.length*2){fm.e.classList.remove('load');v.pause();return}v.src=fmSrc[fmI%fmSrc.length];v.load();v.play().catch(()=>{})}
function fmPlay(){const v=fm.v;if(v.ended)fmAt=0;if(!v.getAttribute('src')){fmI=-1;fmSrc=[];fm.e.classList.add('load');fmNext()}else v.play().catch(()=>{})}
function openFilm(at){if(busy&&!introOn)return;if(auto)setAuto(false);if(nt)nt.close();if(!fm)fmMake();fmFrom=document.activeElement;void fm.e.offsetWidth;fm.e.classList.add('on');modal(fm.e,true);if(!fmHeld){fmHeld=true;filmN++;pump()}if(typeof at==='number')fm.jump(at);fmPlay();fm.e.querySelector('.fm-t').focus({preventScroll:true})}
function closeFilm(){if(!fm||!fm.e.classList.contains('on'))return;fm.v.pause();fm.e.classList.remove('on');modal(fm.e,false);if(introOn)modal($('intro'),true);if(fmHeld){fmHeld=false;filmN--;pumpSoon()}dirty=true;if(fmFrom&&fmFrom.isConnected)fmFrom.focus({preventScroll:true})}
addEventListener('keydown',e=>{if(!fm||!fm.e.classList.contains('on'))return;const k=e.key;if(k==='Escape')closeFilm();else if((k===' '||k==='k')&&!(e.target.closest&&e.target.closest('.cx,.fm-a')))fm.tog();else if(k==='ArrowRight')fm.jump(fmAt+5);else if(k==='ArrowLeft')fm.jump(fmAt-5);else{e.stopImmediatePropagation();return}e.preventDefault();e.stopImmediatePropagation()},true);
$('bFilm').onclick=()=>openFilm();$('iFi').onclick=()=>openFilm();
/* ---------- camera ---------- */
let pmx=1,pmy=1,p8=0,p9=0,cyw=1,syw=0,crp=1,srp=0,cardS=0,cardV=0;
function setCam(){const SH=30,sp=Math.max(-SH,Math.min(SH,pitch)),rp=(pitch-sp)*D2R;pmy=1/Math.tan(fov*jz/2*D2R);pmx=pmy*H/W;p8=-cardS;p9=pmy*Math.tan(sp*D2R)-cardV;cyw=Math.cos(yaw*D2R);syw=Math.sin(yaw*D2R);crp=Math.cos(rp);srp=Math.sin(rp)}
function unproject(x,y){const a=(x/W*2-1+p8)/pmx,b=(1-y/H*2+p9)/pmy,y1=b*crp+srp,z1=b*srp-crp;const l=Math.hypot(a,b,1);return[(a*cyw-z1*syw)/l,y1/l,(a*syw+z1*cyw)/l]}
function project(v){const x=v[0]*cyw+v[2]*syw,z1=-v[0]*syw+v[2]*cyw,y=v[1]*crp+z1*srp,z=-v[1]*srp+z1*crp;if(z>-.05)return[0,0,false];return[((pmx*x/-z-p8)+1)/2*W,(1-(pmy*y/-z-p9))/2*H,true]}
/* ---------- loop ---------- */
let dpr=1,needSize=true,lastBase=0,over=true,sig='',lastT=0,lastAct=0,raf=0;
function resize(){needSize=false;W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);rmRT(rt);rt=addZ(mkRT(canvas.width,canvas.height));
 const nb=baseFov();if(lastBase&&!introOn&&Math.abs(nb-lastBase)>.5)fov=Math.max(FMIN,Math.min(FMAX,fov*nb/lastBase));lastBase=nb;dirty=true;if(cur&&!busy)buildArrows();rects();if(cuEl.classList.contains('on'))fitCU();if(nt)nt.fit()}
addEventListener('resize',()=>{needSize=true;wakeUp()});
/* While you move, resolution may step down if this device misses its own rhythm. Standing still is always full quality, and it always climbs back. */
let lvl=0,base=0,idleN=[],slowN=0,winN=0,goodN=0,upWait=240;const SC=[1,1,.88,.75];
let winMs=0,dropMs=0,noUse=0;
function govern(ms){if(ms>220)return;const lim=Math.max(22,(base||16.7)*1.45+3);winN++;winMs+=ms;if(ms>lim)slowN++;else goodN++;
 if(winN>=20){const avg=winMs/winN;
  /* a softer picture that is no faster helps nobody: the browser is keeping its own pace, so go straight back to full quality and stay there */
  if(dropMs){if(avg>dropMs*.86){lvl=0;noUse=performance.now()+9e4}dropMs=0}
  else if(slowN>=11&&lvl<3&&performance.now()>noUse){dropMs=avg;lvl++;goodN=0;upWait=Math.min(2400,upWait*1.6)}
  winN=slowN=winMs=0}
 if(goodN>upWait&&lvl>0){lvl--;goodN=0}}
function wakeUp(){}
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden){lastT=0;dirty=true;raf=requestAnimationFrame(frame)}});
function frame(now){raf=requestAnimationFrame(frame);const ms=lastT?now-lastT:16.7;lastT=now;if(!ctxLost)step(now,ms)}
let rested=true,entering=0;
function step(now,ms){const dt=Math.min(4,ms/16.667);if(needSize)resize();
 for(const f of anims)if(f(now)===false)anims.delete(f);
 /* the camera has a little mass: it eases after your hand, then coasts */
 if(rx||ry){const k=1-Math.exp(-Math.min(ms,60)/(pts.size?(touch?38:58):90));let a=rx*k,b=ry*k;rx-=a;ry-=b;if(Math.abs(rx)<.002){a+=rx;rx=0}if(Math.abs(ry)<.002){b+=ry;ry=0}if(busy){look[0]+=a;look[1]+=b}else{yaw+=a;pitch+=b;clampP()}}
 const gl2=!pts.size&&!busy&&(Math.abs(vy)>.003||Math.abs(vp)>.003);if(gl2){yaw+=vy*dt;pitch+=vp*dt;clampP();const f=Math.pow(.955,dt);vy*=f;vp*=f}else if(!pts.size)vy=vp=0;
 if(hov&&!pts.size&&!moving){const h=hov;hov=null;hover(h[0],h[1])}
 /* on a phone the open caption or map takes the lower half, so the view is recentred in what is left */
 {const gV=!introOn&&W<=700?(mapP.classList.contains('on')?.62:nAct>=0?.24:.1):introOn&&W<=700?.3:0;if(cardV!==gV){cardV+=(gV-cardV)*Math.min(1,.1*dt);if(Math.abs(gV-cardV)<.0006)cardV=gV}}
 {const g=W<=700&&mapP.classList.contains('on')?0:busy?0:arrowGoal;if(arrowsOn!==g){arrowsOn+=(g-arrowsOn)*Math.min(1,.14*dt);if(Math.abs(arrowsOn-g)<.01)arrowsOn=g;dirty=true}}
 for(const a of arrows){const g=a===lit?1.14:1;if(a.z!==g){a.z+=(g-a.z)*Math.min(1,.22*dt);if(Math.abs(a.z-g)<.004)a.z=g;dirty=true}}
 const act=(pts.size>0&&drag>0)||gl2||moving||rx||ry||anims.size>0;if(act){if(!rested)govern(ms);lastAct=now;rested=false}else{rested=true;if(ms>4&&ms<60&&!jobs.length){idleN.push(ms);if(idleN.length>24){idleN.sort((a,b)=>a-b);base=idleN[12];idleN=[]}}}
 layPieces(now);const still=now-lastAct>140;if(still&&wNew&&wBin&&cur&&!busy){let k=0;for(const n in S[cur].links)for(const[a,b]of[[cur,n],[n,cur]])if(!wM[a+'>'+b]&&!SIDE.has(a+'>'+b)&&wBin&&(WP[a+'>'+b]||WP[b+'>'+a])&&!k){k=1;wMesh(a,b)}if(!k)wNew=false}if(still)mips(now);else if(moving)mipsMoving(now);if((now-lastAct>700&&now-focusAt>1500)||(introOn&&opened)||entering>now)ahead(now);
 /* one hidden frame of walking while nobody is looking, so the first real step does not have to stop and prepare */
 if(warm&&still&&!busy&&!introOn&&depT&&pA&&pA.has&&!jobs.length){warm=0;setCam();const m=mixv;idA=idB=cur;const b=pB;pB=pA;rB=rA;mixv=.5;goD=[0,-1,1.2];walkDraw(rt.w,rt.h,1);soft=.5;walkDraw(rt.w,rt.h,1);soft=0;mixv=m;pB=b;dirty=true}
 if(cuEl.classList.contains('on')||(how.classList.contains('on')&&howFull))return;
 draw(now,still)}
/* both photos, each point on its true path: they show the same place at every instant, so one can melt into the other unseen */
function geoDraw(vw,vh,hq){const u=use(P.geo);target(rt,vw,vh);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.uniform4f(u.pj,1/pmx,p8,1/pmy,p9);gl.uniform4f(u.rot,cyw,syw,crp,srp);gl.uniform1f(u.hq,hq*(1-soft));
 const one=(g,p,r,f,s,a)=>{gl.bindVertexArray(g.va);tex(0,p.t,u.tA);gl.uniform1f(u.rA,r);gl.uniform2f(u.fr,Math.cos(f),Math.sin(f));gl.uniform1f(u.s,s);gl.uniform1f(u.al,a);gl.clear(gl.DEPTH_BUFFER_BIT);
  if(a<1){gl.colorMask(false,false,false,false);gl.drawElements(gl.TRIANGLES,wN,gl.UNSIGNED_INT,0);gl.colorMask(true,true,true,true);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE)}gl.drawElements(gl.TRIANGLES,wN,gl.UNSIGNED_INT,0);gl.disable(gl.BLEND)};
 if(mixv<.999)one(mA,pA,rA,mF,mS,1);if(mixv>.001)one(mB,pB,rB,mF+Math.PI,1-mS,mixv<.999?mixv:1);gl.bindVertexArray(vao);gl.disable(gl.DEPTH_TEST)}
/* both photos as solid places, seen from the same moving spot */
function walkDraw(vw,vh,hq){const u=use(P.walk);target(rt,vw,vh);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,walkIx);tex(1,depT,u.dep);gl.uniform4f(u.pj,1/pmx,p8,1/pmy,p9);gl.uniform4f(u.rot,cyw,syw,crp,srp);gl.uniform1f(u.eye,EYE);gl.uniform1f(u.hq,hq*(1-soft));
 const one=(id,p,r,c,a)=>{const n=DI.indexOf(id);tex(0,p.t,u.tA);gl.uniform2i(u.at,(n%4)*192,((n/4)|0)*96);gl.uniform3fv(u.cam,c);gl.uniform1f(u.r,r);gl.uniform1f(u.rA,r);gl.uniform1f(u.al,a);gl.uniform4f(u.go,goD[0],-.03,goD[1],goD[2]);gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.colorMask(false,false,false,false);gl.drawElements(gl.TRIANGLES,walkN,gl.UNSIGNED_INT,0);gl.colorMask(true,true,true,true);if(a<1){gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE)}gl.drawElements(gl.TRIANGLES,walkN,gl.UNSIGNED_INT,0);gl.disable(gl.BLEND)};
 if(mixv<.999)one(idA,pA,rA,camP,1);if(mixv>.001)one(idB,pB,rB,camQ,mixv<.999?mixv:1);gl.disable(gl.DEPTH_TEST)}
function portDraw(vw,vh,hq){const u=use(P.port);target(rt,vw,vh);tex(0,pA.t,u.tA);tex(1,pB.t,u.tB);gl.uniformMatrix3fv(u.M,false,[cyw,0,syw,-syw*srp,crp,cyw*srp,-syw*crp,-srp,cyw*crp]);gl.uniform4f(u.pj,1/pmx,p8,1/pmy,p9);gl.uniform2f(u.res,vw,vh);gl.uniform1f(u.hq,0);gl.uniform1f(u.rA,rA);gl.uniform1f(u.rB,rB);gl.uniform1f(u.eye,EYE);gl.uniform1f(u.fd,port.fd);gl.uniform3fv(u.cam,camP);gl.uniform3fv(u.cB,cBp);gl.uniform4f(u.wl,port.wl[0],port.wl[1],port.wl[2],0);gl.uniform4fv(u.dr,port.dr);tri()}
function frontDraw(vw,vh,hq){const u=use(P.front),w=hall,f=w.f,s=w.s;target(rt,vw,vh);tex(0,pA.t,u.tA);tex(1,pB.t,u.tB);gl.uniformMatrix3fv(u.M,false,[cyw,0,syw,-syw*srp,crp,cyw*srp,-syw*crp,-srp,cyw*crp]);gl.uniform4f(u.pj,1/pmx,p8,1/pmy,p9);gl.uniform2f(u.res,vw,vh);gl.uniform1f(u.hq,hq*(1-soft));
 gl.uniform3fv(u.c,w.at(s));gl.uniform3f(u.oB,0,f.by,f.L);gl.uniform3fv(u.ra,f.a);gl.uniform3fv(u.rb,f.b);gl.uniform4f(u.hole,f.h[0],f.h[1],f.h[2],0);const d=-w.ps*D2R;gl.uniform2f(u.dl,Math.cos(d),Math.sin(d));gl.uniform2f(u.nn,f.n[0]*D2R,f.n[1]*D2R);gl.uniform2f(u.wz,f.z,f.h[1]?0:f.by/f.L);gl.uniform1f(u.s,s);gl.uniform1f(u.fd,smooth(clamp01((s-.06)/(f.z/f.L-.1))));gl.uniform1f(u.ar,f.ar);tri()}
function ringDraw(vw,vh,hq){const u=use(P.path),w=hall,s=w.s,A=w.A,B=w.B;target(rt,vw,vh);tex(0,pA.t,u.tA);tex(1,pB.t,u.tB);gl.uniformMatrix3fv(u.M,false,[cyw,0,syw,-syw*srp,crp,cyw*srp,-syw*crp,-srp,cyw*crp]);gl.uniform4f(u.pj,1/pmx,p8,1/pmy,p9);gl.uniform2f(u.res,vw,vh);gl.uniform1f(u.hq,hq*(1-soft));
 gl.uniform1fv(u.iA,A[3]);gl.uniform1fv(u.oA,A[4]);gl.uniform1fv(u.iB,B[3]);gl.uniform1fv(u.oB,B[4]);gl.uniform4f(u.hA,A[0]*D2R,A[5][0],A[5][1],w.nA);gl.uniform4f(u.hB,B[0]*D2R,B[5][0],B[5][1],w.nB);const d=w.Ta+(w.Tb-w.Ta)*s-w.ps*D2R;gl.uniform2f(u.dl,Math.cos(d),Math.sin(d));gl.uniform1f(u.s,s);gl.uniform1f(u.L,w.dy);gl.uniform1f(u.lw,w.lw?1:0);tri()}
function hallDraw(vw,vh,hq){if(hall.f)return frontDraw(vw,vh,hq);if(hall.r)return ringDraw(vw,vh,hq);const mp=hall.mid?T_(hall.mid)||pA:null,u=use(P.hall),w=hall,s0=w.s,h1=mp&&s0<.5,h2=mp&&!h1,s=h1?s0*2:h2?s0*2-1:s0,X=h2?w.C:w.A,Y=h1?w.C:w.B;target(rt,vw,vh);tex(0,(h2?mp:pA).t,u.tA);tex(1,(h1?mp:pB).t,u.tB);gl.uniformMatrix3fv(u.M,false,[cyw,0,syw,-syw*srp,crp,cyw*srp,-syw*crp,-srp,cyw*crp]);gl.uniform4f(u.pj,1/pmx,p8,1/pmy,p9);gl.uniform2f(u.res,vw,vh);gl.uniform1f(u.hq,hq*(1-soft));
 gl.uniform4fv(u.g,HG);gl.uniform3fv(u.c,w.at(s0));gl.uniform3fv(u.oA,X.o);gl.uniform3fv(u.oB,Y.o);const d=w.T-w.ps*D2R;gl.uniform2f(u.dl,Math.cos(d),Math.sin(d));gl.uniformMatrix3fv(u.RA,false,X.R);gl.uniformMatrix3fv(u.RB,false,Y.R);gl.uniform1fv(u.hA,X.h);gl.uniform1fv(u.hB,Y.h);
 gl.uniform4f(u.nA,w.T,X.n,h2?1:smooth(clamp01(s/.4)),X.tr);gl.uniform4f(u.nB,w.T,Y.n,h1?1:1-smooth(clamp01((s-.6)/.4)),Y.tr);gl.uniform1f(u.s,s);tri()}
const howFull=true;function wide(){return W>700&&W>H}
function draw(now,still,force){if(!pA)return;setCam();const sc=still||force?1:SC[lvl],hq=still||force||lvl<1?1:0;
 const s=[yaw.toFixed(3),pitch.toFixed(3),(fov*jz).toFixed(3),cardS.toFixed(4),cardV.toFixed(4),mixv.toFixed(3),soft.toFixed(2),camP[0].toFixed(3),camP[2].toFixed(3),hall?hall.s.toFixed(4):0,sc,hq].join();const pano=dirty||s!==sig||force;if(!pano&&!over&&!(mb>0)&&draw.x===dim+ind*3)return;draw.x=dim+ind*3;
 const vw=Math.round(rt.w*sc),vh=Math.round(rt.h*sc);let u;gl.disable(gl.BLEND);
 if(pano){sig=s;dirty=false;draw.s=sc;if(moving&&hall&&pB)hallDraw(vw,vh,hq);else if(moving&&port&&pB)portDraw(vw,vh,hq);else if(moving&&mA&&mB&&pB)geoDraw(vw,vh,hq);else if(moving&&walkOn&&depT&&pB)walkDraw(vw,vh,hq);else{u=use(P.pano);target(rt,vw,vh);tex(0,pA.t,u.tA);tex(1,(pB||pA).t,u.tB);
  gl.uniformMatrix3fv(u.M,false,[cyw,0,syw,-syw*srp,crp,cyw*srp,-syw*crp,-srp,cyw*crp]);
  gl.uniform4f(u.pj,1/pmx,p8,1/pmy,p9);gl.uniform2f(u.res,vw,vh);gl.uniform1f(u.hq,hq*(1-soft));gl.uniform1f(u.rA,rA);gl.uniform1f(u.rB,rB);gl.uniform1f(u.mixv,mixv);gl.uniform3fv(u.cam,camP);gl.uniform3fv(u.cB,cBp);gl.uniform4fv(u.eA,EA);gl.uniform4fv(u.eB,EB);tri();}
  if(arrowsOn>.01||puck){u=use(P.mark);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform4f(u.pj,1/pmx,p8,1/pmy,p9);gl.uniform4f(u.rot,cyw,syw,crp,srp);gl.uniform1f(u.eye,EYE);
  for(const a of arrows){tex(0,a===lit?arrowL:arrowT,u.t);gl.uniform4f(u.a,a.ps*D2R,a.d,Math.min(1.02,.42+.17*a.d)*(W<=700?1.05:1)*a.z,0);gl.uniform1f(u.al,arrowsOn*(1));gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  if(puck){tex(0,puckT,u.t);gl.uniform4f(u.a,Math.atan2(puck[0],-puck[1]),Math.hypot(puck[0],puck[1]),.62,0);gl.uniform1f(u.al,.8);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}gl.disable(gl.BLEND)}}
 const S0=draw.s||1;u=use(P.comp);target(null);tex(0,rt.t,u.t);gl.uniform2f(u.res,canvas.width,canvas.height);gl.uniform2f(u.uvS,Math.round(rt.w*S0)/rt.w,Math.round(rt.h*S0)/rt.h);gl.uniform2f(u.tpx,1/(rt.w*S0),1/(rt.h*S0));gl.uniform2f(u.ctr,.5+cardS/2,.5+cardV/2);
 gl.uniform1f(u.off,Math.max(1,Math.min(2.4,rt.h*S0/2*pmy*D2R/(TW/360)*.5)));gl.uniform1f(u.k,mb>.004?0:(HD?.4:.62)*(1-.8*soft));gl.uniform1f(u.mb,mb);gl.uniform1f(u.dim,dim);gl.uniform1f(u.ind,ind);tri();
 over=false;if(pano||forks.length){placeForks()}if(pano){placeHots();draw.n=(draw.n||0)+1;if((still||draw.n%4===0)&&mapP.classList.contains('on'))updCone()}}

/* ---------- opening ---------- */
const lq=!!$('lq');introOn=!S[startId];lastBase=baseFov();fov=lastBase;const body=document.body;let asked=!!window.__go,opened=false;const bootAt=performance.now();
if(introOn){dim=1;modal($('intro'),true)}else{$('intro').remove();body.classList.remove('intro')}
buildCap();mapP.inert=true;setLabs(labs);
function onPiece(){if(cur===null){const q=st(first);if(!q.pl||!q.pl.has)return;const u=arriveU(first,'');arrive(first,(u-.75)*360);yaw=0;pitch=-3;ind=inside(first)?1:0;if(introOn){pitch=-1;opening()}else{body.classList.add('ready');opened=true;setTimeout(faces,4000)}}
 if(introOn&&!opened&&(sharpNow()||good(first)||performance.now()-bootAt>9000)){opened=true;body.classList.add('ready');if(lq)setTimeout(()=>$('lq').remove(),1800);lightUp();if(asked)setTimeout(enter,500)}
 if(sharpNow()&&!loadLog.sharp){loadLog.sharp=performance.now();faces();getDepth()}}
/* brush lettering is only needed inside the tour, so it waits until the first view is sharp */
let faced=false;function faces(){if(faced)return;faced=true;for(const[f,u,r]of[["Ma Shan Zheng", "fonts/tour-brush.woff2", "U+4E0D,U+4E1C,U+4E2D,U+4E3A,U+4E48,U+4E50,U+4E94,U+4EBA,U+4EC0,U+4ECA,U+4EE3,U+4F0E,U+4FA7,U+505A,U+50CF,U+5148,U+5165,U+517D,U+51A2,U+51AF,U+5238,U+524D,U+529B,U+5357,U+535A,U+53D1,U+53E3,U+53F2,U+540E,U+544A,U+56DB,U+56ED,U+56FE,U+571F,U+5728,U+5730,U+5806,U+584C,U+5893,U+5899,U+58EB,U+5927,U+5BA4,U+5BAB,U+5C01,U+5C40,U+5C55,U+5DDD,U+5E8A,U+5EFA,U+6210,U+62A5,U+62AC,U+6321,U+6398,U+653F,U+6587,U+65B0,U+65C1,U+660E,U+677F,U+68FA,U+6B0A,U+6B66,U+6C38,U+6C49,U+706F,U+7269,U+738B,U+73AF,U+7528,U+7701,U+77F3,U+795E,U+7F38,U+81E3,U+81F3,U+8207,U+8700,U+897F,U+8D77,U+901A,U+9053,U+90FD,U+957F,U+95E8,U+9675,U+9762,U+9876,U+9986,U+9AA5,U+FF08,U+FF09"], ["Noto Serif SC", "fonts/tour-song.woff2", "U+4E0D,U+4E1C,U+4E2D,U+4E3A,U+4E48,U+4E50,U+4E94,U+4EBA,U+4EC0,U+4ECA,U+4EE3,U+4F0E,U+4FA7,U+505A,U+50CF,U+5148,U+5165,U+517D,U+51A2,U+51AF,U+5238,U+524D,U+529B,U+5357,U+535A,U+53D1,U+53E3,U+53F2,U+540E,U+544A,U+56DB,U+56ED,U+56FE,U+571F,U+5728,U+5730,U+5806,U+584C,U+5893,U+5899,U+58EB,U+5927,U+5BA4,U+5BAB,U+5C01,U+5C40,U+5C55,U+5DDD,U+5E8A,U+5EFA,U+6210,U+62A5,U+62AC,U+6321,U+6398,U+653F,U+6587,U+65B0,U+65C1,U+660E,U+677F,U+68FA,U+6B0A,U+6B66,U+6C38,U+6C49,U+706F,U+7269,U+738B,U+73AF,U+7528,U+7701,U+77F3,U+795E,U+7F38,U+81E3,U+81F3,U+8207,U+8700,U+897F,U+8D77,U+901A,U+9053,U+90FD,U+957F,U+95E8,U+9675,U+9762,U+9876,U+9986,U+9AA5,U+FF08,U+FF09"], ["Noto Serif SC", "fonts/tour-song3.woff2", "U+4E00,U+4E0E,U+4E8C,U+4E91,U+4EF6,U+516D,U+51E4,U+52FE,U+5341,U+53F0,U+53F6,U+5408,U+5439,U+5458,U+548C,U+54C1,U+5929,U+592A,U+5A04,U+5C0F,U+5E26,U+5E38,U+5EA7,U+5F25,U+620F,U+62CD,U+6392,U+6728,U+6731,U+6784,U+6901,U+6B63,U+6BDB,U+6D6E,U+725B,U+7262,U+732A,U+7384,U+7389,U+73C9,U+73E0,U+7435,U+7436,U+767D,U+7A7A,U+7AD6,U+7B19,U+7B1B,U+7B54,U+7B5D,U+7B9C,U+7BAB,U+7BCC,U+7BEA,U+7FAF,U+814A,U+817E,U+821E,U+82B1,U+83B2,U+843D,U+846C,U+864E,U+86C7,U+89D2,U+8D1D,U+91D1,U+938F,U+94A9,U+94B9,U+94C1,U+94DC,U+94FE,U+9634,U+9648,U+968F,U+96C0,U+96D5,U+9752,U+9789,U+987B,U+9E21,U+9E3E,U+9F13,U+9F50,U+9F99"]])net(u).then(b=>b.arrayBuffer()).then(a=>new FontFace(f,a,{unicodeRange:r}).load()).then(x=>document.fonts.add(x)).catch(()=>{})}
function opening(){const f0=lastBase+7,t0=performance.now();animate(n=>{if(!introOn)return false;const t=(n-t0)/1000;const q=isPh();yaw=(q?0:1)+(RM?0:Math.sin(t*.09)*(q?4:6));pitch=q?1.5:4;fov=f0})}
/* the photograph comes up out of black, and stays a little under full light so the title can be read */
const DIM=.0;function lightUp(){const t0=performance.now();animate(n=>{if(!introOn)return false;const k=clamp01((n-t0)/2600);dim=lq?0:1-smooth(k)*(1-DIM);if(lq||k>=1){dim=DIM;return false}})}
setTimeout(()=>{body.classList.add('titled')},RM?0:900);
function enter(sv){if(!introOn)return;if(sv===2||window.__go===2)short=true;const b=$(short?'iSh':'iGo');if(!opened||!cur){asked=true;b.classList.add('wait');b.firstElementChild.textContent='One moment';return}
 introOn=false;if(short){setAuto(true);schedAuto(9500);setPlace()}entering=performance.now()+6000;faces();body.classList.remove('intro');body.classList.add('entered');const el=$('intro');el.classList.add('gone');modal(el,false);el.inert=true;setTimeout(()=>el.remove(),2200);focusAt=performance.now();
 const y0=yaw,p0=pitch,f0=fov,f1=baseFov(),d0=dim,t0=performance.now(),id=++fovId,T1=RM?1:3200;
 animate(n=>{const k=clamp01((n-t0)/T1),e=ease(k);dim=d0*(1-smooth(clamp01(k*1.4)));if(!pts.size&&!busy&&Math.abs(vy)<.01&&!rx){yaw=y0*(1-e);pitch=p0+(-3-p0)*e}if(id===fovId)fov=f0+(f1-f0)*e-Math.sin(Math.PI*e)*9;if(k>=1){dim=0;return false}});
 setTimeout(()=>{arrowGoal=1;hotEls.forEach(o=>o.el.classList.add('in'));dirty=true},RM?0:1700);setTimeout(firstNote,RM?60:3100);setTimeout(()=>body.classList.add('hinting'),4600);setTimeout(()=>hint(false),13000);rects();pump()}
if($('iGo')){$('iGo').onclick=()=>{window.__go=1;enter()};$('iSh').onclick=()=>enter(2)}
const bootT=setInterval(()=>{if(opened)return clearInterval(bootT);onPiece();const q=st(first);if(!q.pl||!q.pl.has)if(q.lo.n>2&&q.md.n>2){clearInterval(bootT);fatal('The gate would not open','The photos could not be loaded. Check your connection and try again.')}},300);
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(S[id]&&id!==cur)go(id)});
/* timing helper used for testing: draws n full frames and waits for the graphics card after each */
function bench(n=120){const px=new Uint8Array(4),T0=[];const y=yaw;for(let i=0;i<n;i++){const a=performance.now();yaw=y+i*.4;dirty=true;draw(a,true,true);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);T0.push(performance.now()-a)}yaw=y;dirty=true;T0.sort((a,b)=>a-b);return{median:+T0[n>>1].toFixed(2),p95:+T0[n*.95|0].toFixed(2),canvas:[canvas.width,canvas.height]}}
window.yl={startTour:enter,go,setAuto,bench,get st(){return{cur,yaw,pitch,fov,aCur,busy,lvl,sharp:sharpNow(),tw:sharpNow()?2576:0,px:TW,all:cur?st(cur).t.filter(s=>s.s===4).length:0,md:cur?st(cur).md.s===4:false,gpu:Math.round(gpuMB()),kbps:Math.round(kbps),log:loadLog}},set(y,p,f){vy=vp=rx=ry=0;yaw=y;pitch=p;if(f)fov=f;dirty=true},openHow,closeHow,openCU,closeCU,openIns,closeIns,openThen,openAbout,get then(){return nt&&nt.mix},showMap,setLabs,get note(){return nAct}};
raf=requestAnimationFrame(frame);pump();
}
