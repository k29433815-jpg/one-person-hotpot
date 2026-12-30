const menuData=[
  {id:1,name:'經典昆布鍋',category:'湯底',price:180,desc:'清甜昆布湯，襯托鮮蔬原味。',style:'kombu'},
  {id:2,name:'川味麻辣鍋',category:'湯底',price:210,desc:'香辣醇厚，花椒香氣層層堆疊。',style:'spicy'},
  {id:3,name:'鮮茄蔬菜鍋',category:'湯底',price:200,desc:'番茄酸甜熬煮，暖胃又開胃。',style:'tomato'},
  {id:4,name:'雪花牛肉鍋',category:'肉品',price:260,desc:'油花細緻的雪花牛，鮮嫩多汁。',style:'beef'},
  {id:5,name:'梅花豬肉鍋',category:'肉品',price:230,desc:'紮實鮮甜的梅花豬肉片。',style:'pork'},
  {id:6,name:'嫩雞腿肉鍋',category:'肉品',price:220,desc:'嫩切雞腿肉，口感滑嫩。',style:'chicken'},
  {id:7,name:'手打丸子鍋',category:'火鍋料',price:210,desc:'綜合手打丸，彈牙鮮香。',style:'balls'},
  {id:8,name:'豆腐雙拼鍋',category:'火鍋料',price:190,desc:'嫩豆腐與凍豆腐，吸飽湯汁。',style:'tofu'},
  {id:9,name:'海鮮餃拼鍋',category:'火鍋料',price:230,desc:'鮮蝦與魚漿餃，鮮味滿滿。',style:'dumpling'}
];
// 課堂示範用登入資料，靜態網頁的原始碼可見。
const demoAccount={username:'just',password:'just'};
function readLocalOrders(){
  try{const orders=JSON.parse(localStorage.getItem('hotpot-orders')||'[]');return Array.isArray(orders)?orders:[]}catch{return []}
}
function saveLocalOrders(orders){localStorage.setItem('hotpot-orders',JSON.stringify(orders))}
