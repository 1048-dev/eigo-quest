/**
 * 改善ループ 28: 絵を えらぶ 問題で、正解の ことばの 絵にも みえて しまう 絵（2つ とも 正解に みえる）。
 * 例: birthday に 🍰🎁🎉、circle に 🔴、fish に 🦈、snack に 🍫、happy に 😄。
 * いままでの きまり（choiceMeaning.ts）は「おなじ 絵・ほぼ おなじ 絵」だけ だった。これは 正解の ことばごとに「出さない 絵」を きめる
 * （red の ときに 🍎 は だめ でも、apple の ときに 🔴 は よい。だから ことば → 絵 の 一方むき）。
 * 1行 = 「ことば,ことば=絵 絵 絵」。くらべる ことを ならう 組（mom と grandma、pen と pencil、sunny と cloudy）は 入れない。
 */
import { emojiKey } from "./choiceMeaning";

const FOOD = "🍔 🍚 🍙 🥪 🍛 🍱 🍕 🍜 🍝 🍣 🍞 🍳 🍲 🥗 🍎 🍌 🍖 🥩 🥓 🌭 🥞 🌮 🍗 🥣 🍽";
const SWEETS = "🍪 🍩 🍬 🍫 🍰 🎂 🍨 🍮 🍡 🥧 🍧 🍿 🍯";
const FACES = "😊 😄 😁 🙂 😋 🤩 😌 😂 🥳 😎";
const BALLS = "⚽ 🏀 ⚾ 🎾 🏐 🏈";
const ANIMALS = "🐶 🐱 🐰 🐦 🐟 🦁 🐘 🐒 🐼 🦒 🐨 🐧 🐬 🐸 🐢 🦈 🦀 🐆 🦘 🦓 🐭 🦭 🦆 🐻 🐷 🦉 🐍 🐴 🦢 🦨 🐈 🐪 🐋 🐙 🦊 🦔 🦎 🐑 🐕 🐄 🦌 🐿 🦇 🐻‍❄️ 🐐 🐎 🐯 🐺 🐌 🐾";
const BUGS = "🐝 🦋 🐜 🐞 🕷 🐛";
const FLOWERS = "🌸 🌷 💐 🌻 🌼 🌹 🪴";
const CIRCLES = "🔴 🔵 🟡 🟢 🟠 🟣 ⚫ ⚪ 🟤 🔘";
const WATER = "🌊 🏞 💧 🏊 🏖 ⛲";
const SKY = "☀ 🌤 ☁ 🌞 🌙 🌌 🌃 ⭐ 🌈 🌕";
const BOOKS = "📕 📖 📚 📘 📔 📓 📒";
const PAPERS = "📄 📝 📰 🗒 📋 📜 ✉";
const ROUND_TIME = "🕰 ⏰ ⏱ ⏳";
const SPORTS = `${BALLS} 🏸 🤾 🏊 🏃 🤸 ⛷ 🥋 🥅`;
const MUSIC = "🎵 🎶 🎤 🎹 🎸 🥁 🎙 🧑‍🎤";
const BOATS = "🚢 🚣 🛶 ⛵ ⛴";
const HOMES = "🏠 🏡 🏘 🛖 🏢 🏙";
const PARTY = "🥳 🎂 🍰 🎁 🎉 🎊 🎈 🕯";
const MONEY = "🪙 💴 💵 👛 💱";

const RULES = `
red=❤ 🔺 🍎 🍓 🍒 🍅 🌶
blue=🟦 💧 🌊 👖 🔷 📘
yellow=⭐ 🍌 🍋 🌻 ☀ 🧀 🍯
green=🥦 🥬 🥒 🌿 🌳 🐸 🫑 🍃 🌱 🍈 🐢
pink=🌸 🎀 🐷 🍑 🌷 ❤
orange=🟠 🍊 🥕 🎃 🏀
purple=🍇
black=🎩 🐜 🕳 🕷
white=⛄ ❄ 🥛 🍚 🥚 ☁ 🐑 🦢 🐻‍❄️ 👻 📄
brown=🍫 🐻 🪵 🥔
gray=🪨 🐘 ☁ 🐭
circle,dot=${CIRCLES} ⭕ ${BALLS} 🌕 🍩 🌍
button=${CIRCLES}
square=📦 📄 🖼 🧱 🪟
triangle=🍙 🥪 🍕 ⛺ ⛰
star=🌠 ✨ 🌃 🌌
heart=💗 💓
diamond=💎 🟦
fine,ok,good,great=${FACES} 👍 👌 💯 👏
happy,smile,excited,thrilled,laugh,relaxed=${FACES} 👍
face=${FACES} 😢 😴 😠 😫 😨 🥵 🥶 😐 😲 👤 👶 👦 👧 👩 👨
head=${FACES} 😐 👥 🧠 🎩
sad,unhappy,frown=😢 😞 ☹ 😕 😫 😠
angry=😫 ☹ 😞
tired=😪 😴 🥱 😮‍💨 😞 😕 💤
sleepy,asleep,nap=😴 😪 🥱 💤 🛌 🛏 😫 😌
bored=😐 😴 😪 😕 😞
so-so=😕 🥱 🙂
scared,nervous=😨 😰 😬 😲 😕 😳 👻
surprised=😨 😳 🤩
confused=😐 😰 🤔 😲 😞
sick,fever,headache,cough=🤒 🤕 😷 🥵 😫 💊 🏥
hot=☀ 🔥 ♨ 🌶 🌞 🏜
cold=❄ ⛄ 🧊 🍧 🌨
yummy,delicious,tasty=${FOOD} ${SWEETS} 😊 😄
sweet=${SWEETS} 🍓 🍌 🍇 🍈 🍑 🍉
sour=🍊
salty=🍿 🥓
spicy=🍛
hungry,food,restaurant,dinner,plate,cafeteria,dinner plate,lunch,lunchtime,school lunch,lunch box,breakfast=${FOOD}
food,dinner,lunch,breakfast=🥕 🧅 🍅 🍇 🍓 🍊 🍉 🍑 🍒 🥔 🥦 🥒 🥚 🐟
color,colors=${CIRCLES} 🟥 🟦 🟩 🌈
plant=🌿 🌳 🌷 🌸 🌻 🌾 🍀 🌱 🪴
tool=✂ 🔦 🖌
city=🗼 🌉 🏫
snack,treat=${SWEETS} 🍙 🥪 🍌 🍎
juice,orange juice=🥤 🍊 🥛
water,drop=🌧 🌊 🚰 🥛 🏊 🏞
milk,glass=🐄 ☕
tea,herbal tea,cup,teapot=🍵 ☕ 🫖 🥛
cake,cake shop=🎂 🍰 🥧 🧁
birthday=${PARTY}
party,celebration,confetti=${PARTY} 🎆
present,gift=🎀 📦 🥳 🎂
candy,candy shop=🍭 🍫 🍡
ice cream,parfait,shaved ice=🍨 🍧
ice=🍧 ❄ 🍨 ⛄ 🥶
rice=🍙 🍛 🌾 🍣 🍱
rice ball,rice cake=🍚 🍙 🍡
bread,toast,bakery,roll=🍞 🥐 🥪
noodles,ramen,spaghetti,pasta=🍜 🍝 🍲
soup=🍜 🍛 🥣 🍵
salad,fruit salad,vegetable,vegetables=🥗 🥦 🥬 🥕 🥒 🍅 🧅 🥔 🫑 🎃 🍎 🍓
barbecue,beef=🍖 🥩 🥓 🔥 🐄
ham=🥩 🍖 🐷
kitchen,cooking,cook,chef,baker=🔪 🍲 🍞 🥐 🍕 🍰
pan=🥞 🥚
bowl,water bowl=🍚 🍜 🍲
hat=🧢 🎩 ⛑
cap=👒 🎩 ⛑
clothes,get dressed,laundry,costume,t-shirt=👕 🧥 👖 🧦 👔 👟 👘 👒 🧢 🧣
coat,jacket,raincoat,uniform=👕 👔 👘 ☂
shoes,slippers=🥾 🩴 👟 🧦
hand=👋 🖐 👍 ✊ ✌ 👌 👏 🙋 🤝 🧤
raise your hand,show of hands=✋ 👋
body=👤 💃 🏃
leg,knees=🦶 🏃
arm,strong,strength=✋ 🤷 🏋
teeth,tooth,tongue,mouth=🦷 👅 👄 🪥
brother,sister,children=👦 👧 🧒 👫
family=👫 🧑‍🤝‍🧑 👥
friend,friends,best friend=👫 🧑‍🤝‍🧑 🤗 👥 🤝 👨‍👩‍👧
hug=🧑‍🤝‍🧑 👫 ❤
student,students=👦 👧 🧒 🏫 🎒 🎓
teacher=👩 👨 🧑‍🎓 🏫
teachers' room=🧑‍🏫 🏫
king,queen,princess=👑 👸 🏰 🤴
audience,shadow=👥 👤 👨‍👩‍👧
doctor,nurse,school nurse,hospital,clinic,nurse's office=🧑‍⚕️ 🏥 🩹 💊 🚑 🩺 🤒
scientist,researcher,science,science room,experiment,laboratory=🧑‍🔬 👩‍🔬 🧪 🔬 🥽
astronaut,rocket,spaceship,space station=🧑‍🚀 👩‍🚀 🚀 🛰 🪐
captain,pilot,plane,airplane,airport,landing=👨‍✈️ 🧑‍✈️ ✈ 🛫 🛬
firefighter,fire station=🧑‍🚒 🚒 🔥
police box,police officer=🚓 👮
guard=👮
farmer,farm,field,rice field=🧑‍🌾 🌾 🚜 🐄
painter,art,painting,paint,drawing,picture,poster,portrait,crayon,crayons,color=🎨 🖼 🖌 🖍 ✏ 👩‍🎨 📷
brush,paintbrush=🎨 🖍 🪥
photo,camera,video,movie,photo album,album=📷 🎥 🎬 📽 🖼 📺 📒
tv,screen=📺 💻 🖥 🎬 🎥
computer room=🖥 📺
animal=${ANIMALS} ${BUGS}
bird=🦉 🦆 🐧 🦢 🐔 🪶
fish=🐠 🦈 🐬 🐋 🦑 🎣
goldfish,aquarium=🐟 🐬 🦈 🐢
fisher,fishing rod,fishing,lure=🐟 🐠
insect,bug,caterpillar=${BUGS}
bear,stuffed animal,teddy bear=🐻 🐻‍❄️ 🐼 🐨 🧸
polar bear=🐻
zoo=${ANIMALS}
horse,pony=🐴 🐎 🦓
whale=🐬 🦈
dinosaur,dragon=🦖 🦕 🐉 🦎
lizard=🐉 🐍 🦖
toy=🪆 🎮 🚗 🧩 🪁 🎈 ${BALLS} 🧱 🎲 🧸
doll=🧸
game,video game=🎲 🃏 🧩 🕹 ♟ 🎮 ${BALLS}
ball=${SPORTS} 🎳
sport,p.e.,exercise,gym,stadium,field=${SPORTS} 🏟 🏅
dodgeball,volleyball,basketball,baseball,tennis,soccer=${BALLS} 🤾
tag,run,running,relay,race,runner,run away=🚶 🤸 🏁 👟 🥅
goal,finish line=🏁 🥅 ⚽ 🏆
win,winner,prize,medal,first=🏆 🥇 🏅 👑 1️⃣ 💪 🥳
jump=🐸 🐰 🤸
jump rope,rope=🧵 🦘
swim,swimming,pool=🐟 🐬 🐠 🌊 🏖
walk=🥾 🏃 🧍 👣
hiking,hike=⛰ 🏔 🚶 🏕 ⛺ 🧗
climb,climber=⛰ 🏔
music,song,music room,tune,sing,singing,singer,chorus,mic,microphone=${MUSIC}
alarm clock,clock,timer,stopwatch,sand timer,wait=${ROUND_TIME}
wake up,get up=${ROUND_TIME} 🌅 🌞
calendar=📅 📆
park,garden,flower garden,school garden=🌳 🏞 ${FLOWERS} 🏡 🎡 ⛲ 🌱
flower,flowers,flower shop,spring,cherry blossoms,blossom,sunflower=${FLOWERS} 🌱
summer=☀ 🌞 🏖 🍉 🏊 🍧 🎆 🥵 🏮
fall,golden leaf,leaf=🍂 🍁 🍃 🌿 🌳
winter,snowman=❄ 🥶 🌨 🎄 🧣 ⛷ 🧤 🧊
grass,herb,branch,plant,seed,sprout=🌿 🍃 🌱 🪴 🌳 🌾 🍀
forest,tree,camphor tree,wood,stick=🌳 🌴 🎄 🪵 🌿 🏞
river,lake,pond,sea,ocean,wave,beach=${WATER} 🏝 ⛴
island=🏖 🌴
mountain,hill,hilltop,mountain range,valley,mount fuji=⛰ 🏔 🗻 🌋 🏞
volcano=🗻 ⛰ 🏔
sunny,sunshine,sun,sunlight,clear sky=🌤 🌞 🌈 🌅 🌻
cloudy,cloud,thick fog,fog,mist=🌤 🌧 🌨 🌩 🌫 ☁
rainy,rain,rainwater,rain cloud=☂ 🌩 🌈 🌀
umbrella=🌧
snowy,snow,snowflake=⛄ 🌨 ❄ 🧊 🥶
windy,wind,breeze=🍃 🌀 🪁
storm,typhoon=🌧 🌀 🌬 🌩 🌊
sky,starry sky=${SKY}
night,moon,full moon,crescent moon=🌙 🌕 🌒 🌃 🌌 ⭐ 🌠 😴
morning,good morning,sunrise,sunset,evening,afternoon=🌅 🌇 🌞 ☀ ⏰ 🌆
shooting star,comet=🌠 ☄ ⭐
world,earth,globe,planet,map=🌍 🌏 🪐 🗺 🌕
treasure,crystal,magic stone,geode=💎 🪙 👑 💍 🏆 🪨
rock,stone=💎 ✊ 🪨 ⛰
magic key,key,room key,lock,locked,closed,open=🔑 🗝 🔒 🔓 🚪
magic,magic object,witch,spirit,ghost=🪄 🧙 🧚 👻 🔮
house,home,town,village,building,city,hut=${HOMES} 🏫 🏨
castle,kingdom=🏰 🏯 👑
hotel,inn=🏢 🛏 🏥
school,village school=🏢 🎒 🧑‍🏫 🧑‍🎓
shop,store,market,grocery store,supermarket=🏪 🛒 🥐 🛍 💐
post office,mail,mailbox,letter,envelope,email=🏤 📮 📫 ✉ 📧
bank,money,coin,yen,dollar,wallet,currency exchange,gold=${MONEY} 🏦
bed,bedroom,bedtime,go to bed,blanket=😴 🌙 💤 🛌 🛏 🛋
bathroom,bath,hot spring,foot spring,shower=🛁 🚿 ♨ 🏊 🚻 🧼
restroom=🚿 🛁
chair,seat,bench,folding chair,sofa,furniture=🪑 💺 🛋
door,exit,entrance,front door,carved door=🪟
bus,school trip,bus driver,library bus,bus stop=🚌 🚏
train,station,steam train,railway=🚃 🚆 🚉 🚂 🛤
car,taxi,truck=🚗 🚕 🚚 🚒 🚑
street,road,crosswalk=🛣 🚸 🚗 🚦 🚶
ship,boat,port,ferry,river boat=${BOATS} ⚓
light,lamp,light bulb,electric light,candle,candlelight,lantern,flashlight=💡 🔦 🕯 🪔 🚦 🏮
festival=🎆 🎉 🥁 🎋 🎭 🍧 🏮
fireworks=🎉 ✨
fire,campfire,burn=🕯 🚒 🏕
christmas=🎁 ⛄
trip,traveler,suitcase,travel pouch=🎒 ✈ 🚌 🗺 🧳 👝
bag,backpack,school bag=🎒 🛍 👛 👝 🧳
camp,tent=🏕 ⛺ 🔥
book,picture book,textbook,reading,guidebook,library,bookstore,bookshelf,diary,journal,notebook=${BOOKS}
paper,page,homework,test,shopping list,note,notes,sticky note,newspaper,newsletter,diploma,scroll=${PAPERS} 📓
card,cards,name card,name tag,baggage tag=📇 🃏 🏷
sign,poster,direction sign,signpost,danger=🪧 🚸 🚦 ⚠
alphabet,capital letter,small letter=🔠 🔤 🔡 🅰
chart,graph,bar graph=📊 📈 📉
point,hundred=🔟
phone,telephone=📞 ☎ 📱
tool,screwdriver,screw,wrench,hammer,gear=🧰 🔧 🔨 🪛 🔩 ⚙
string,yarn=🧵 🧶
toothbrush,brush my teeth=🦷
stage,theater,acting,mask=🎬 🎤 🎭
hide-and-seek=🙉 🙊
spider=🐜
candle=🎂
taste=😋 👄
picnic=🍱 🥪 🍙 🏕
passport,passport control=🎫 🛃 🛂
boarding pass,ticket=🛂 ✈ 🛫 🛬 🎫
customs=🛂
view=🌃 ⛰ 🏔 🌅 🌇 🌉 🌊
desert=🐪 🌵
hero=🧑‍🚒 👮
soccer player=🏃 🤾
egg=🍳
museum=🖼 🎨
japan=🍣 🗻 🏯 🎌 🍙
speak=📞 🎤 📣 📢 💬 🎙
recycle=🗑
trash,trash bag=♻
goalkeeper=🥅 ⚽
bamboo=🌿 🌱 🌳
arrow=⬆ ⬅
tap=🚿 💧
flower pot=💐 🌷
racket=🎾
curry=🍚
`;

let table: Map<string, ReadonlySet<string>> | null = null;
function rules(): Map<string, ReadonlySet<string>> {
  if (table) return table;
  const t = new Map<string, Set<string>>();
  for (const line of RULES.trim().split("\n")) {
    const [words, pics] = line.split("=");
    const keys = pics.split(" ").map((e) => emojiKey(e)!);
    for (const w of words.split(",")) {
      const set = t.get(w) ?? new Set<string>();
      keys.forEach((k) => set.add(k));
      t.set(w, set);
    }
  }
  return (table = t);
}

/** この ことば（正解）を きいた 子が、この 絵を えらんでも まちがいと いえない か（正解 じしんの 絵は よぶ 前に のぞく） */
export function pictureClash(answerText: string, emoji: string | undefined): boolean {
  const k = emojiKey(emoji);
  return !!k && !!rules().get(answerText.trim().toLowerCase())?.has(k);
}
