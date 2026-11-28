'use strict';

const SEED_FIRMS = [
  {id:'the5ers',rank:1,name:'The5ers',code:'5E',tone:'gold',likes:100690,rating:4.7,reviews:1450,flag:'🇬🇧',country:'United Kingdom',years:'10+',isNew:false,capital:1430000,split:100,fee:39,payout:'On demand',platforms:['cTrader','MT5','TradingView'],exchanges:[],instruments:['CFD','Crypto CFD'],assets:['FX','Indices','Metals','Energy','Crypto','Stocks'],markets:['Forex'],steps:['2 Steps','3 Steps'],daily:'5%',max:'10%',maxType:'Static',target:'8% / 5%',news:'Allowed with rules',ea:'Allowed',weekend:'Allowed',promoCode:'MATCH',promoDiscount:'10% OFF',rulesBullets:['Scaling up to $4M across High Stakes, Hyper Growth & Bootcamp.','Evaluation accounts expire after 30 days of inactivity; funded after 60 days.','News trading allowed with 2-minute bracket rule on High Stakes.'],about:'Veteran UK prop firm offering High Stakes and Bootcamp scaling programs.'},
  {id:'ftmo',rank:2,name:'FTMO',code:'FT',tone:'blue',likes:44436,rating:4.5,reviews:1220,flag:'🇨🇿',country:'Czechia',years:'10+',isNew:false,capital:400000,split:90,fee:155,payout:'Bi-weekly',platforms:['cTrader','MT4','MT5','DXtrade'],exchanges:[],instruments:['CFD','Futures'],assets:['FX','Indices','Metals','Energy','Crypto','Stocks'],markets:['Forex','Futures'],steps:['2 Steps'],daily:'5%',max:'10%',maxType:'Static',target:'10% / 5%',news:'Restricted on standard',ea:'Allowed with limits',weekend:'Swing plan',promoCode:'MATCH',promoDiscount:'30% OFF',rulesBullets:['Standard 2-step evaluation with 10% Phase 1 and 5% Phase 2 targets.','Swing account removes news restrictions and permits weekend holding.','Refundable challenge fee returned with first funded payout.'],about:'Industry benchmark prop firm operating 11+ years with reliable payouts.'},
  {id:'aquafunded',rank:3,name:'AquaFunded',code:'AQ',tone:'teal',likes:17252,rating:4.4,reviews:347,flag:'🇦🇪',country:'Dubai (UAE)',years:'2',isNew:false,capital:400000,split:95,fee:44,payout:'Bi-weekly',platforms:['TradeLocker','cTrader','MT5','Match-Trader'],exchanges:[],instruments:['CFD','Crypto CFD'],assets:['FX','Indices','Metals','Crypto'],markets:['Forex','Crypto'],steps:['1 Step','2 Steps','Instant'],daily:'5%',max:'10%',maxType:'Static',target:'8% / 5%',news:'Allowed',ea:'Allowed',weekend:'Allowed',promoCode:'MATCH',promoDiscount:'40% OFF',rulesBullets:['Supports 1-Step, 2-Step, and Instant Funded accounts up to $400K.','First payout available after 14 days with 95% add-on profit split.','Zero consistency rule during evaluation phases.'],about:'Multi-asset prop firm offering instant funding and high partner discounts.'},
  {id:'blueberry',rank:4,name:'Blueberry Funded',code:'BB',tone:'navy',likes:26295,rating:4.1,reviews:634,flag:'🇻🇺',country:'Vanuatu',years:'2',isNew:false,capital:400000,split:90,fee:35,payout:'Bi-weekly',platforms:['TradeLocker','MT5'],exchanges:[],instruments:['CFD'],assets:['FX','Indices','Metals','Energy','Crypto'],markets:['Forex'],steps:['1 Step','2 Steps'],daily:'4%',max:'10%',maxType:'Static',target:'10% / 5%',news:'Restricted 2 min',ea:'Allowed',weekend:'Allowed',promoCode:'MATCH',promoDiscount:'30% OFF',rulesBullets:['Backed by Blueberry Markets broker liquidity with raw spreads.','Offers 1-Step, 2-Step, and Rapid challenge formats.','Scaling plan increases allocation by 25% every 3 months.'],about:'Broker-backed prop firm offering low entry fees and tight spreads.'},
  {id:'e8',rank:5,name:'E8 Markets',code:'E8',tone:'teal',likes:39331,rating:4.8,reviews:498,flag:'🇺🇸',country:'United States',years:'5',isNew:false,capital:1100000,split:90,fee:98,payout:'On demand',platforms:['TradeLocker','cTrader','MT5','Match-Trader'],exchanges:['E8','Hy'],instruments:['CFD','Futures','Perps'],assets:['FX','Indices','Metals','Energy','Crypto'],markets:['Forex','Futures','Perps'],steps:['1 Step','2 Steps'],daily:'4%',max:'8%',maxType:'EOD',target:'8% / 5%',news:'Allowed with rules',ea:'Allowed',weekend:'Allowed',promoCode:'MATCH',promoDiscount:'30% OFF',rulesBullets:['E8 One offers customizable drawdown (4% to 14%) and up to 100% split.','Inactivity requirement: at least 1 trade every 60 days.','EAs, overnight, and weekend holding all permitted.'],about:'Customizable prop trading platform with EOD drawdown and on-demand payouts.'},
  {id:'moneta',rank:6,name:'Moneta Funded',code:'MF',tone:'pink',likes:1570,rating:4.8,reviews:135,flag:'🇦🇪',country:'Dubai (UAE)',years:'1',isNew:true,capital:880000,split:90,fee:45,payout:'Bi-weekly',platforms:['MT5','Match-Trader'],exchanges:[],instruments:['CFD'],assets:['FX','Indices','Metals','Energy','Crypto'],markets:['Forex'],steps:['1 Step','2 Steps'],daily:'5%',max:'10%',maxType:'Static',target:'8% / 5%',news:'Allowed',ea:'Allowed',weekend:'Allowed',promoCode:'MATCH55',promoDiscount:'55% OFF',rulesBullets:['High-allocation 2026 partner firm up to $880K max capital.','Static 10% max drawdown on 2-step evaluations.','55% launch discount available via MATCH55 code.'],about:'Modern high-allocation prop firm featuring static drawdown.'},
  {id:'topone',rank:7,name:'Top One Trader',code:'TO',tone:'gold',likes:30423,rating:4.4,reviews:240,flag:'🇺🇸',country:'United States',years:'3',isNew:false,capital:600000,split:90,fee:55,payout:'Weekly',platforms:['TradeLocker','MT5','Match-Trader'],exchanges:[],instruments:['CFD'],assets:['FX','Indices','Metals','Crypto'],markets:['Forex'],steps:['1 Step','2 Steps','Instant'],daily:'4%',max:'8%',maxType:'Trailing',target:'10%',news:'Allowed with add-on',ea:'Allowed',weekend:'Allowed',promoCode:'MATCH',promoDiscount:'70% OFF',rulesBullets:['No minimum trading days on selected 1-step and instant programs.','Weekly payouts available via Rise and crypto.','Frequent partner promotions up to 70% OFF.'],about:'US-based funding firm known for flexible instant funding.'},
  {id:'fundingpips',rank:8,name:'FundingPips',code:'FP',tone:'gold',likes:52140,rating:4.5,reviews:720,flag:'🇦🇪',country:'Dubai (UAE)',years:'4',isNew:false,capital:300000,split:90,fee:49,payout:'Weekly',platforms:['MT5','cTrader','Match-Trader'],exchanges:[],instruments:['CFD','Futures'],assets:['FX','Indices','Metals','Energy'],markets:['Forex','Futures'],steps:['1 Step','2 Steps'],daily:'4%',max:'8%',maxType:'Trailing',target:'8% / 5%',news:'Program dependent',ea:'Allowed',weekend:'Allowed',promoCode:'PIPS20',promoDiscount:'20% OFF',rulesBullets:['Tuesday Payday cycle lets traders request weekly payouts.','2-Step Pro and Zero instant accounts available.','Low-cost entry starting from $49.'],about:'Popular trader-centric prop firm offering weekly payouts.'},
  {id:'fundednext',rank:9,name:'FundedNext',code:'FN',tone:'pink',likes:48910,rating:4.6,reviews:890,flag:'🇦🇪',country:'Dubai (UAE)',years:'4',isNew:false,capital:600000,split:95,fee:59,payout:'Bi-weekly',platforms:['MT5','cTrader','Match-Trader'],exchanges:[],instruments:['CFD','Futures','Crypto CFD'],assets:['FX','Indices','Metals','Crypto'],markets:['Forex','Futures','Crypto'],steps:['1 Step','2 Steps'],daily:'5%',max:'10%',maxType:'Static',target:'8% / 5%',news:'Allowed with rules',ea:'Allowed',weekend:'Allowed',promoCode:'NEXT15',promoDiscount:'15% OFF',rulesBullets:['15% profit share paid during evaluation phases on Stellar plans.','Guaranteed 24-hour payout SLA.','Supports both Forex CFD and Futures programs.'],about:'Global prop firm known for evaluation phase profit sharing.'},
  {id:'topstep',rank:10,name:'Topstep',code:'TS',tone:'blue',likes:61200,rating:4.6,reviews:640,flag:'🇺🇸',country:'United States',years:'12',isNew:false,capital:450000,split:90,fee:49,payout:'5 winning days',platforms:['TradingView','MT5'],exchanges:['CME'],instruments:['Futures'],assets:['Futures','Indices','Metals','Energy'],markets:['Futures'],steps:['1 Step'],daily:'None (EOD)',max:'4%',maxType:'EOD',target:'6%',news:'Allowed',ea:'Manual only',weekend:'Close 4:10 PM ET',promoCode:'FUTURES25',promoDiscount:'25% OFF',rulesBullets:['End-of-Day trailing drawdown with no intraday unrealized trailing.','First $10,000 in profits is 100% yours, then 90/10 split.','Built-in TradingView execution with zero data fees.'],about:'Leading CME futures prop firm with 12+ years track record.'},
  {id:'takeprofit',rank:11,name:'Take Profit Trader',code:'TP',tone:'gold',likes:29400,rating:4.5,reviews:420,flag:'🇺🇸',country:'United States',years:'4',isNew:false,capital:750000,split:90,fee:75,payout:'Day-1 PRO',platforms:['TradingView','MT5'],exchanges:['CME'],instruments:['Futures'],assets:['Futures','Indices','Metals','Energy'],markets:['Futures'],steps:['1 Step'],daily:'None',max:'$2,000',maxType:'EOD',target:'$3,000',news:'Allowed',ea:'Manual only',weekend:'Close daily',promoCode:'MATCH40',promoDiscount:'40% OFF',rulesBullets:['PRO funded accounts allow Day-1 withdrawals above buffer zone.','PRO+ live exchange accounts unlock 90% profit split.','EOD trailing drawdown during Test phase.'],about:'Popular US futures prop firm with Day-1 PRO payouts.'},
  {id:'krakenprop',rank:12,name:'Kraken Prop',code:'KP',tone:'pink',likes:1273,rating:4.5,reviews:14,flag:'🇺🇸',country:'United States',years:'0',isNew:true,capital:200000,split:90,fee:69,payout:'On demand',platforms:['TradingView'],exchanges:['Kr','Hy'],instruments:['Perps','Crypto CFD'],assets:['BTC/ETH','Majors','Altcoins','DeFi','Meme'],markets:['Perps','Crypto'],steps:['1 Step','2 Steps'],daily:'5%',max:'10%',maxType:'Static',target:'10% / 5%',news:'Allowed',ea:'API Allowed',weekend:'24/7 Crypto',promoCode:'MATCH',promoDiscount:'25% OFF',rulesBullets:['New 2026 perpetual futures funding program up to $200K.','25% launch discount with code MATCH.','Direct crypto exchange execution with 24/7 support.'],about:'Perpetual futures prop trading program with deep crypto orderbooks.'},
  {id:'breakout',rank:13,name:'Breakout',code:'BR',tone:'blue',likes:18499,rating:4.6,reviews:48,flag:'🇺🇸',country:'United States',years:'3',isNew:false,capital:200000,split:90,fee:50,payout:'On demand',platforms:['TradingView'],exchanges:['Br','Hy'],instruments:['Perps','Crypto CFD'],assets:['BTC/ETH','Majors','Altcoins','DeFi','Meme'],markets:['Perps','Crypto'],steps:['1 Step','2 Steps'],daily:'4%',max:'6%',maxType:'Static',target:'10%',news:'Allowed',ea:'API Allowed',weekend:'24/7 Crypto',promoCode:'MATCH',promoDiscount:'2% OFF',rulesBullets:['Crypto-native perpetual futures prop firm with deep liquidity.','True 24/7 crypto trading with on-demand USDC payouts.','No consistency rule or time limits.'],about:'Crypto perpetual futures prop firm built for active digital asset traders.'},
  {id:'propr',rank:14,name:'Propr',code:'PR',tone:'teal',likes:756,rating:4.4,reviews:12,flag:'🇩🇪',country:'Germany',years:'0',isNew:true,capital:300000,split:90,fee:59,payout:'On demand',platforms:['TradingView'],exchanges:['Pr','Hy'],instruments:['Perps'],assets:['BTC/ETH','Majors','Altcoins','DeFi','Meme'],markets:['Perps'],steps:['1 Step','2 Steps'],daily:'4%',max:'8%',maxType:'Static',target:'8% / 5%',news:'Allowed',ea:'API Allowed',weekend:'24/7 Crypto',promoCode:'MATCH',promoDiscount:'35% OFF',rulesBullets:['Perpetual futures funding up to $300K with Hyperliquid liquidity.','35% launch discount via MATCH promo code.','Instant crypto withdrawals in USDC.'],about:'Next-gen perpetual futures prop firm powered by on-chain liquidity.'},
  {id:'cryptofund',rank:15,name:'Crypto Fund Trader',code:'CF',tone:'gold',likes:38620,rating:4.2,reviews:107,flag:'🇨🇭',country:'Switzerland',years:'4',isNew:false,capital:300000,split:90,fee:65,payout:'Bi-weekly',platforms:['MT5','TradingView'],exchanges:['By','CF'],instruments:['Crypto CFD','Perps'],assets:['BTC/ETH','Majors','Altcoins','DeFi','Meme'],markets:['Crypto','Perps'],steps:['1 Step','2 Steps'],daily:'5%',max:'10%',maxType:'Static',target:'8% / 5%',news:'Allowed',ea:'Allowed',weekend:'24/7 Crypto',promoCode:'MATCH30',promoDiscount:'30% OFF',rulesBullets:['Over 120+ crypto pairs plus indices and commodities.','Swiss-based crypto prop firm with 4+ years track record.','30% off with MATCH30 code.'],about:'Swiss crypto prop firm offering 120+ crypto pairs and low spreads.'}
];

const SEED_CHALLENGES = [
  {id:'c1',firmId:'the5ers',plan:'High Stakes 100K',market:'Forex',account:100000,steps:'2 Steps',target:'8% / 5%',daily:'5%',max:'10%',maxType:'Static',split:100,fee:495,platform:'MT5'},
  {id:'c2',firmId:'ftmo',plan:'FTMO 100K Standard',market:'Forex',account:100000,steps:'2 Steps',target:'10% / 5%',daily:'5%',max:'10%',maxType:'Static',split:90,fee:540,platform:'MT5'},
  {id:'c3',firmId:'aquafunded',plan:'Instant Funded 50K',market:'Forex',account:50000,steps:'Instant',target:'None',daily:'4%',max:'8%',maxType:'Static',split:95,fee:249,platform:'TradeLocker'},
  {id:'c4',firmId:'e8',plan:'E8 One 100K',market:'Forex',account:100000,steps:'1 Step',target:'9%',daily:'4%',max:'6%',maxType:'EOD',split:90,fee:398,platform:'TradeLocker'},
  {id:'c5',firmId:'topstep',plan:'50K Trading Combine',market:'Futures',account:50000,steps:'1 Step',target:'6%',daily:'None',max:'4%',maxType:'EOD',split:90,fee:49,platform:'TradingView'},
  {id:'c6',firmId:'takeprofit',plan:'50K Test Account',market:'Futures',account:50000,steps:'1 Step',target:'$3,000',daily:'None',max:'$2,000',maxType:'EOD',split:90,fee:102,platform:'TradingView'},
  {id:'c7',firmId:'krakenprop',plan:'Kraken 50K Perps',market:'Perps',account:50000,steps:'2 Steps',target:'10% / 5%',daily:'5%',max:'10%',maxType:'Static',split:90,fee:275,platform:'TradingView'},
  {id:'c8',firmId:'breakout',plan:'Breakout 100K Perps',market:'Perps',account:100000,steps:'1 Step',target:'10%',daily:'4%',max:'6%',maxType:'Static',split:90,fee:499,platform:'TradingView'},
  {id:'c9',firmId:'propr',plan:'Propr 100K Perps',market:'Perps',account:100000,steps:'2 Steps',target:'8% / 5%',daily:'4%',max:'8%',maxType:'Static',split:90,fee:349,platform:'TradingView'},
  {id:'c10',firmId:'cryptofund',plan:'Crypto 100K 2-Step',market:'Crypto',account:100000,steps:'2 Steps',target:'8% / 5%',daily:'5%',max:'10%',maxType:'Static',split:90,fee:499,platform:'MT5'}
];

const SEED_OFFERS = [
  {id:'o1',firmId:'the5ers',code:'MATCH',discount:'10% OFF',title:'10% Off High Stakes & Bootcamp',market:'Forex'},
  {id:'o2',firmId:'aquafunded',code:'MATCH',discount:'40% OFF',title:'40% Off All Challenges',market:'Forex'},
  {id:'o3',firmId:'blueberry',code:'MATCH',discount:'30% OFF',title:'30% Off Blueberry 2-Step',market:'Forex'},
  {id:'o4',firmId:'e8',code:'MATCH',discount:'30% OFF',title:'30% Off E8 One & Futures',market:'Forex'},
  {id:'o5',firmId:'moneta',code:'MATCH55',discount:'55% OFF',title:'55% Off Launch Special',market:'Forex'},
  {id:'o6',firmId:'topone',code:'MATCH',discount:'70% OFF',title:'70% Off Instant & 2-Step',market:'Forex'},
  {id:'o7',firmId:'fundingpips',code:'PIPS20',discount:'20% OFF',title:'20% Off 2-Step Standard',market:'Forex'},
  {id:'o8',firmId:'fundednext',code:'NEXT15',discount:'15% OFF',title:'15% Off Stellar Plans',market:'Forex'},
  {id:'o9',firmId:'topstep',code:'FUTURES25',discount:'25% OFF',title:'25% Off Trading Combine',market:'Futures'},
  {id:'o10',firmId:'takeprofit',code:'MATCH40',discount:'40% OFF',title:'40% Off Futures Test Accounts',market:'Futures'},
  {id:'o11',firmId:'krakenprop',code:'MATCH',discount:'25% OFF',title:'25% Off Kraken Perps',market:'Perps'},
  {id:'o12',firmId:'breakout',code:'MATCH',discount:'2% OFF',title:'2% Off Breakout Perps',market:'Perps'},
  {id:'o13',firmId:'propr',code:'MATCH',discount:'35% OFF',title:'35% Off Propr Perps',market:'Perps'},
  {id:'o14',firmId:'cryptofund',code:'MATCH30',discount:'30% OFF',title:'30% Off Crypto Fund Trader',market:'Crypto'},
  {id:'o15',firmId:'aquafunded',code:'CRYPTO40',discount:'40% OFF',title:'40% Off AquaFunded Crypto Accounts',market:'Crypto'},
  {id:'o16',firmId:'fundednext',code:'CRYPTO15',discount:'15% OFF',title:'15% Off Stellar Crypto Evaluations',market:'Crypto'},
  {id:'o17',firmId:'breakout',code:'MATCH',discount:'2% OFF',title:'2% Off Breakout Crypto Accounts',market:'Crypto'},
  {id:'o18',firmId:'e8',code:'FUTURES30',discount:'30% OFF',title:'30% Off E8 Futures EOD Plans',market:'Futures'},
  {id:'o19',firmId:'fundednext',code:'FUTFN15',discount:'15% OFF',title:'15% Off FundedNext Futures',market:'Futures'},
  {id:'o20',firmId:'e8',code:'MATCH',discount:'50% OFF',title:'50% Off E8 Perpetuals Launch',market:'Perps'}
];

const SEED_PAYOUT_STATS = [
  {firmId:'the5ers',total:59931892,count:35530,largest:65623,avg:1687,speed:'VERY FAST',time:'~6 hr',cls:'vfast'},
  {firmId:'fundednext',total:16455543,count:14263,largest:65623,avg:1091,speed:'INSTANT',time:'~2 min',cls:'instant'},
  {firmId:'fundingpips',total:16387198,count:14651,largest:161968,avg:1119,speed:'INSTANT',time:'<1 min',cls:'instant'},
  {firmId:'ftmo',total:11565623,count:10597,largest:71321,avg:2458,speed:'VERY FAST',time:'~4 hr',cls:'vfast'},
  {firmId:'topone',total:2570537,count:2321,largest:27385,avg:1108,speed:'FAST',time:'~10 hr',cls:'fast'},
  {firmId:'e8',total:1042186,count:424,largest:71321,avg:2458,speed:'FAST',time:'~11 hr',cls:'fast'}
];
const SEED_TOOLS = [
  {name:'Bookmap',code:'BM',tone:'blue',cat:'Order Flow & DOM',rating:4.4,price:'$49/mo',deal:'Save 20% Annually',promo:'MATCH',desc:'Heatmap order flow and real-time market depth visualization for futures & crypto.'},
  {name:'ATAS',code:'AT',tone:'pink',cat:'Footprint & Volume',rating:4.6,price:'€239/yr',deal:'14-Day Free Trial',promo:'MATCH',desc:'Cluster footprint charts, Smart DOM, and volume profile analytics across 25+ exchanges.'},
  {name:'Quantower',code:'QT',tone:'teal',cat:'All-in-One Terminal',rating:4.7,price:'$70/mo',deal:'7-Day Free Trial',promo:'MATCH',desc:'Multi-broker trading terminal with TPO, volume profile, and DOM surface.'},
  {name:'TradingView',code:'TV',tone:'gold',cat:'Charting',rating:4.8,price:'$12.95/mo',deal:'30-Day Free Trial',promo:'MATCH',desc:'Cloud charting and direct execution supported by Topstep, The5ers, and Breakout.'},
  {name:'Flux Charts',code:'FC',tone:'navy',cat:'Charting',rating:4.3,price:'$119.99/mo',deal:'Save 20% Annually',promo:'MATCH20',desc:'TradingView indicators, order block screeners, and automated market structure alerts.'},
  {name:'TradeZella',code:'TZ',tone:'pink',cat:'Journals & Analytics',rating:4.7,price:'$29/mo',deal:'Save 15% Annually',promo:'MATCH15',desc:'Automated prop firm trade journal, playbook analytics, and session replay.'},
  {name:'TradersConnect',code:'TC',tone:'teal',cat:'Trade Copiers',rating:4.6,price:'$15/mo',deal:'7-Day Free Trial',promo:'MATCH',desc:'Low-latency cloud trade copier across MT4, MT5, cTrader, and TradeLocker accounts.'}
];

const SEED_PAYOUTS = [
  {id:'p1',firmId:'the5ers',trader:'D. Morales',amount:14250,account:100000,method:'RiseWorks',date:'2026-11-26',status:'Verified'},
  {id:'p2',firmId:'ftmo',trader:'L. Schneider',amount:18900,account:200000,method:'Bank Wire',date:'2026-11-25',status:'Verified'},
  {id:'p3',firmId:'topstep',trader:'C. Vance',amount:9400,account:150000,method:'ACH Transfer',date:'2026-11-24',status:'Verified'},
  {id:'p4',firmId:'e8',trader:'M. Patel',amount:11600,account:100000,method:'RiseWorks',date:'2026-11-23',status:'Verified'},
  {id:'p5',firmId:'aquafunded',trader:'K. Nowak',amount:6320,account:50000,method:'RiseWorks',date:'2026-11-22',status:'Verified'},
  {id:'p6',firmId:'breakout',trader:'A. Volkov',amount:8400,account:100000,method:'USDC',date:'2026-11-21',status:'Verified'}
];

const SEED_SPREADS = [
  {firmId:'the5ers',market:'Forex',platform:'cTrader / MT5',c1:'0.1',c2:'0.3',c3:'1.2',c4:'1.4',comm:'$4.00 / lot'},
  {firmId:'ftmo',market:'Forex',platform:'cTrader / MT5',c1:'0.1',c2:'0.4',c3:'1.4',c4:'1.5',comm:'$3.00 / lot'},
  {firmId:'blueberry',market:'Forex',platform:'MT5 Raw',c1:'0.0',c2:'0.2',c3:'1.0',c4:'1.2',comm:'$7.00 / lot'},
  {firmId:'e8',market:'Forex',platform:'TradeLocker',c1:'0.2',c2:'0.4',c3:'1.5',c4:'1.6',comm:'$5.00 / lot'},
  {firmId:'fundednext',market:'Forex',platform:'cTrader',c1:'0.1',c2:'0.3',c3:'1.3',c4:'1.5',comm:'$3.00 / lot'},
  {firmId:'topstep',market:'Futures',platform:'TopstepX / CME',c1:'0.25',c2:'0.25',c3:'0.10',c4:'1.00',comm:'$0.74 / side'},
  {firmId:'takeprofit',market:'Futures',platform:'Tradovate / CME',c1:'0.25',c2:'0.25',c3:'0.10',c4:'1.00',comm:'$0.85 / side'},
  {firmId:'cryptofund',market:'Crypto',platform:'MT5 / Bybit',c1:'0.1',c2:'0.1',c3:'0.1',c4:'0.2',comm:'0.065% round trip'},
  {firmId:'breakout',market:'Crypto',platform:'Breakout Engine',c1:'0.1',c2:'0.1',c3:'0.2',c4:'0.2',comm:'0.035% maker'},
  {firmId:'cryptofund',market:'Perps',platform:'MT5 / Bybit',c1:'0.1',c2:'0.1',c3:'0.1',c4:'0.1',comm:'0.065% round trip'},
  {firmId:'krakenprop',market:'Perps',platform:'Kraken Pro',c1:'0.1',c2:'0.1',c3:'0.1',c4:'0.2',comm:'0.04% taker'},
  {firmId:'propr',market:'Perps',platform:'Hyperliquid',c1:'0.0',c2:'0.1',c3:'0.1',c4:'0.1',comm:'0.035% round trip'}
];

const SEED_REVIEWS = [
  {id:'r1',firmId:'the5ers',name:'Daniel M.',rating:5,title:'Fast on-demand payout and clean spreads',body:'Passed High Stakes 100K in three weeks. First payout arrived in under 24 hours.',date:'2026-11-18',status:'Approved'},
  {id:'r2',firmId:'topstep',name:'Chris V.',rating:5,title:'Best EOD drawdown structure for futures',body:'TradingView execution is smooth and End-of-Day drawdown gives plenty of room.',date:'2026-11-14',status:'Approved'},
  {id:'r3',firmId:'ftmo',name:'Elena K.',rating:5,title:'Most reliable rules in the industry',body:'Clear dashboard metrics and consistent execution on cTrader.',date:'2026-11-08',status:'Approved'},
  {id:'r4',firmId:'aquafunded',name:'Tariq H.',rating:4,title:'Smooth instant funding onboarding',body:'Used the 40% MATCH code on a 50K Instant account. First payout processed via Rise.',date:'2026-10-25',status:'Approved'}
];

const LIVE_NOTIFS = [
  {code:'AQ',tone:'teal',size:'50K',firm:'AquaFunded',saved:'$100',promo:'MATCH'},
  {code:'5E',tone:'gold',size:'100K',firm:'The5ers',saved:'$50',promo:'MATCH'},
  {code:'MF',tone:'pink',size:'100K',firm:'Moneta Funded',saved:'$247',promo:'MATCH55'},
  {code:'PR',tone:'teal',size:'100K',firm:'Propr',saved:'$122',promo:'MATCH'}
];

const STORE_KEY = 'propedge.match.v3';
const THEME_KEY = 'propedge.match.theme';
const clone = x => JSON.parse(JSON.stringify(x));
function loadDB(){
  try{
    const x = JSON.parse(localStorage.getItem(STORE_KEY));
    if(x && Array.isArray(x.firms)) return {...x, challenges:x.challenges||clone(SEED_CHALLENGES), offers:x.offers||clone(SEED_OFFERS), payouts:x.payouts||clone(SEED_PAYOUTS), spreads:x.spreads||clone(SEED_SPREADS), reviews:x.reviews||clone(SEED_REVIEWS), favorites:x.favorites||[], searchHistory:x.searchHistory||[], user:x.user||null};
  }catch(e){}
  return {firms:clone(SEED_FIRMS),challenges:clone(SEED_CHALLENGES),offers:clone(SEED_OFFERS),payouts:clone(SEED_PAYOUTS),spreads:clone(SEED_SPREADS),reviews:clone(SEED_REVIEWS),favorites:[],searchHistory:[],user:null};
}
let db = loadDB();
const state = {page:'home',market:'Forex',homeTab:'firms',quick:'bestsellers',offerPage:0,sidebarOpen:false,fSteps:'All',fRating:0,fInstrument:'All',fPlatform:'All',fMaxFee:0,compare:[],adminTab:'firms',editId:null,pendingDeleteId:null,modalFirmId:null,modalFirmTab:'overview',notifIdx:0,applyDiscount:true,chBookmarked:[],offerMode:'exclusive',offerSearch:'',revMode:'all',revMin:0,toolCat:'All',toolSearch:'',payoutMode:'stats',rulesSearch:''};

const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '$' + Number(n || 0).toLocaleString('en-US');
const compact = n => n >= 1000000 ? '$' + (n/1000000).toFixed(n%1000000 ? 2 : 0).replace(/\.00$/,'') + 'M' : n >= 1000 ? '$' + Math.round(n/1000) + 'K' : money(n);
const getFirm = id => db.firms.find(f => f.id === id);
function persist(){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(db)); }catch(e){} }

let toastTimer;
function toast(msg){ const el=$('#toast'); el.textContent=msg; el.classList.remove('hidden'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.add('hidden'),2300); }
function copyCode(code){
  const fb=()=>{ const t=document.createElement('textarea'); t.value=code; document.body.appendChild(t); t.select(); try{ document.execCommand('copy'); toast('Copied code: '+code); }catch(e){ toast('Code: '+code); } t.remove(); };
  if(navigator.clipboard?.writeText) navigator.clipboard.writeText(code).then(()=>toast('Copied code: '+code)).catch(fb); else fb();
}
function logoHTML(f, cls=''){ return `<span class="firm-logo ${cls} ${esc(f?.tone||'')}">${esc(f?.code||'?')}</span>`; }
function platShort(p){ return {MT5:'MT5',MT4:'MT4',cTrader:'cT',TradeLocker:'TL','Match-Trader':'MT',TradingView:'TV',DXtrade:'DX'}[p] || p.slice(0,2).toUpperCase(); }

/* Theme (Light/Dark + Dynamic Per-Market Accent!) */
const SUN_SVG = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>';
const MOON_SVG = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
function applyTheme(mode){
  const isLight = mode === 'light';
  document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
  $('#themeIcon').innerHTML = isLight ? MOON_SVG : SUN_SVG;
  $('meta[name="theme-color"]').setAttribute('content', isLight ? '#f4f6fb' : '#090a0f');
  try{ localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark'); }catch(e){}
}
function applyMarketTheme(market){
  document.documentElement.setAttribute('data-market-theme', market.toLowerCase());
}

/* Filtering */
function matchingFirms(){
  return db.firms.filter(f => {
    if(state.quick !== 'all' && !(f.markets || []).includes(state.market)) return false;
    if(state.quick === 'favorites' && !db.favorites.includes(f.id)) return false;
    if(state.quick === 'new' && !f.isNew) return false;
    if(state.fSteps !== 'All' && !(f.steps || []).includes(state.fSteps)) return false;
    if(state.fRating && f.rating < state.fRating) return false;
    if(state.fInstrument !== 'All' && !(f.instruments || []).includes(state.fInstrument)) return false;
    if(state.fPlatform !== 'All' && !(f.platforms || []).includes(state.fPlatform)) return false;
    if(state.fMaxFee && f.fee > state.fMaxFee) return false;
    return true;
  }).sort((a,b) => (a.rank||99) - (b.rank||99));
}

/* Boxed 4x2 Offers Grid */
function renderOffersPanel(){
  const pool = db.offers.filter(o => o.market === state.market);
  const pageSize = window.innerWidth <= 860 ? 3 : 8;
  const totalPages = Math.max(1, Math.ceil(pool.length / pageSize));
  state.offerPage = ((state.offerPage % totalPages) + totalPages) % totalPages;
  const slice = pool.slice(state.offerPage * pageSize, state.offerPage * pageSize + pageSize);
  $('#offersPanelTitle').textContent = state.market === 'Perps' ? 'Best Perps Prop Firm Match Offers' : `Best ${state.market} Prop Firm Match Offers`;
  $$('.pager-dot').forEach((d,i) => d.classList.toggle('active', i === state.offerPage % 2));
  $('#offersPanelGrid').innerHTML = slice.map(o => {
    const f = getFirm(o.firmId) || {name:'Firm',code:'?',rating:4.5,reviews:50};
    return `<div class="offer-mini-card">
      <div class="offer-mini-left">
        ${logoHTML(f,'sm')}
        <div class="offer-mini-meta">
          <button data-firm="${esc(f.id)}">${esc(f.name)}</button>
          <span class="mini-rating">${f.reviews < 20 ? 'Less than 20 rev' : `★ ${Number(f.rating).toFixed(1)}`}</span>
        </div>
      </div>
      <div class="coupon-stack">
        <span class="coupon-top">${esc(o.discount)}</span>
        <button class="coupon-bot" data-copy="${esc(o.code)}">${esc(o.code)} ⧉</button>
      </div>
    </div>`;
  }).join('');
}

/* Exact PFM Separated Card-Row Table (matches image_234ce2.jpg) */
function firmTableHTML(rows){
  const isPerps = state.market === 'Perps' && state.quick !== 'all';
  const maxCap = Math.max(1, ...rows.map(r => +r.capital || 100000));
  return `<div class="pfm-card-rows">
    <div class="pfm-row-head ${isPerps?'perps':''}">
      <span>Firm</span><span style="text-align:center">Rank / Reviews</span><span>Country / Years</span><span>Assets</span><span>Platforms</span>${isPerps?'<span>Exchanges</span>':''}<span style="text-align:center">Max Allocations</span><span style="text-align:center">Promo</span><span style="text-align:right">Actions</span>
    </div>
    ${rows.map((f, idx) => {
      const isFav = db.favorites.includes(f.id), isCmp = state.compare.includes(f.id);
      const rCls = idx===0?'r1':idx===1?'r2':idx===2?'r3':'';
      const cardTint = idx===0?'top1':idx===1?'top2':idx===2?'top3':'';
      const assets = (f.assets||[]).slice(0,4), extraA = (f.assets||[]).length - assets.length;
      const plats = (f.platforms||[]).slice(0,3), extraP = (f.platforms||[]).length - plats.length;
      const lowRev = Number(f.reviews) < 20;
      const pct = Math.max(18, Math.min(100, Math.round((+f.capital / maxCap) * 100)));
      return `<div class="pfm-row-card ${cardTint} ${isPerps?'perps':''}">
        <div class="rank-cell">
          <span class="rank-box ${rCls}">${idx<3?'🏆':idx+1}</span>
          ${logoHTML(f)}
          <div>
            <div class="firm-name-row">
              <button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button>
              <button class="heart-mini ${isFav?'active':''}" data-fav="${esc(f.id)}" title="Favorite">${isFav?'♥':'♡'}</button>
            </div>
            <div class="likes-sub">♥ ${Number(f.likes||1000).toLocaleString()}</div>
          </div>
        </div>
        <div class="rating-col">
          ${lowRev
            ? `<span class="low-rev-pill">Less than<br>20 reviews</span>`
            : `<span class="score-pill">${Number(f.rating).toFixed(1)}</span><span class="rating-stars">${'★'.repeat(Math.round(f.rating))}${'☆'.repeat(5-Math.round(f.rating))}</span><span class="rating-cnt">${Number(f.reviews).toLocaleString()} reviews</span>`
          }
        </div>
        <div class="country-years" title="${esc(f.country)} · ${esc(f.years)} years">
          <span class="flag-circle">${flagSVG(f.country)}</span>
          <span class="years-circle">${esc(f.years)}</span>
        </div>
        <div class="assets-wrap">${assets.map(a=>`<span class="asset-chip">${esc(a)}</span>`).join('')}${extraA>0?`<span class="asset-chip plus">+${extraA}</span>`:''}</div>
        <div class="plat-icons">${plats.map(p=>`<span class="plat-badge" title="${esc(p)}">${esc(platShort(p))}</span>`).join('')}${extraP>0?`<span class="asset-chip plus">+${extraP}</span>`:''}</div>
        ${isPerps ? `<div class="plat-icons">${(f.exchanges||['Hy']).map(ex=>`<span class="plat-badge">${esc(ex)}</span>`).join('')}</div>` : ''}
        <div class="alloc-bar-wrap"><b class="mono" style="font-size:13px">${compact(f.capital)}</b><span class="alloc-bar"><i style="width:${pct}%"></i></span></div>
        <div style="justify-self:center"><div class="coupon-stack"><span class="coupon-top">${esc(f.promoDiscount||'OFFER')}</span><button class="coupon-bot" data-copy="${esc(f.promoCode||'MATCH')}">${esc(f.promoCode||'MATCH')} ⧉</button></div></div>
        <div class="action-group" style="justify-self:end"><button class="firm-pill-btn" data-firm="${esc(f.id)}">Firm</button><button class="cmp-mini-btn ${isCmp?'active':''}" data-compare="${esc(f.id)}" title="Compare">${isCmp?'✓':'＋'}</button></div>
      </div>`;
    }).join('')}
  </div>`;
}

function flagSVG(country){
  const c = String(country || '').toLowerCase();
  if(c.indexOf('united kingdom') !== -1 || c.indexOf('uk') !== -1){
    return '<svg viewBox="0 0 24 24" width="20" height="20" style="border-radius:50%"><rect width="24" height="24" fill="#012169"/><path d="M0 0L24 24M24 0L0 24" stroke="#fff" stroke-width="4"/><path d="M0 0L24 24M24 0L0 24" stroke="#C8102E" stroke-width="2"/><path d="M12 0V24M0 12H24" stroke="#fff" stroke-width="6"/><path d="M12 0V24M0 12H24" stroke="#C8102E" stroke-width="3.5"/></svg>';
  }
  if(c.indexOf('united states') !== -1 || c.indexOf('us') !== -1){
    return '<svg viewBox="0 0 24 24" width="20" height="20" style="border-radius:50%"><rect width="24" height="24" fill="#B22234"/><path d="M0 4H24M0 9H24M0 14H24M0 19H24" stroke="#fff" stroke-width="2"/><rect width="12" height="13" fill="#3C3B6E"/></svg>';
  }
  if(c.indexOf('czech') !== -1){
    return '<svg viewBox="0 0 24 24" width="20" height="20" style="border-radius:50%"><rect width="24" height="12" fill="#fff"/><rect y="12" width="24" height="12" fill="#D7141A"/><polygon points="0,0 12,12 0,24" fill="#11457E"/></svg>';
  }
  if(c.indexOf('dubai') !== -1 || c.indexOf('uae') !== -1){
    return '<svg viewBox="0 0 24 24" width="20" height="20" style="border-radius:50%"><rect width="24" height="8" fill="#00732F"/><rect y="8" width="24" height="8" fill="#fff"/><rect y="16" width="24" height="8" fill="#000"/><rect width="7" height="24" fill="#FF0000"/></svg>';
  }
  if(c.indexOf('germany') !== -1){
    return '<svg viewBox="0 0 24 24" width="20" height="20" style="border-radius:50%"><rect width="24" height="8" fill="#000"/><rect y="8" width="24" height="8" fill="#DD0000"/><rect y="16" width="24" height="8" fill="#FFCE00"/></svg>';
  }
  if(c.indexOf('switzerland') !== -1){
    return '<svg viewBox="0 0 24 24" width="20" height="20" style="border-radius:50%"><rect width="24" height="24" fill="#D52B1E"/><rect x="10" y="5" width="4" height="14" fill="#fff"/><rect x="5" y="10" width="14" height="4" fill="#fff"/></svg>';
  }
  if(c.indexOf('vanuatu') !== -1){
    return '<svg viewBox="0 0 24 24" width="20" height="20" style="border-radius:50%"><rect width="24" height="12" fill="#D21034"/><rect y="12" width="24" height="12" fill="#009543"/><polygon points="0,0 11,12 0,24" fill="#000"/><path d="M0 12H24" stroke="#FDCE12" stroke-width="2.5"/></svg>';
  }
  return '🌐';
}

function firmMobileHTML(rows){
  return rows.map((f, idx) => {
    const isFav = db.favorites.includes(f.id), isCmp = state.compare.includes(f.id);
    const rCls = idx===0?'r1':idx===1?'r2':idx===2?'r3':'';
    const cardTint = idx===0?"top1":idx===1?"top2":idx===2?"top3":"";
    return `<article class="m-firm-card ${cardTint}">
      <div class="m-firm-top">
        <div style="display:flex;align-items:center;gap:9px;min-width:0">
          <span class="rank-box ${rCls}">${idx<3?'🏆':idx+1}</span>
          ${logoHTML(f,'sm')}
          <div style="min-width:0">
            <button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button>
            <div class="likes-sub">♥ ${Number(f.likes||1000).toLocaleString()} · ${esc(f.flag||'🌐')} ${esc(f.years)} yrs</div>
          </div>
        </div>
        <div class="coupon-stack"><span class="coupon-top">${esc(f.promoDiscount||'OFFER')}</span><button class="coupon-bot" data-copy="${esc(f.promoCode||'MATCH')}">${esc(f.promoCode||'MATCH')} ⧉</button></div>
      </div>
      <div class="m-firm-metrics">
        <div><small>Rating</small><b class="gold">${f.reviews<20?'<20 rev':`★ ${Number(f.rating).toFixed(1)}`}</b></div>
        <div><small>Max Capital</small><b>${compact(f.capital)}</b></div>
        <div><small>Profit Split</small><b class="good">${f.split}%</b></div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
        <div class="plat-icons">${(f.platforms||[]).slice(0,4).map(p=>`<span class="plat-badge">${esc(platShort(p))}</span>`).join('')}</div>
        <div class="action-group">
          <button class="cmp-mini-btn ${isCmp?'active':''}" data-compare="${esc(f.id)}">${isCmp?'✓':'＋'}</button>
          <button class="cmp-mini-btn ${isFav?'active':''}" data-fav="${esc(f.id)}">${isFav?'♥':'♡'}</button>
          <button class="firm-pill-btn" data-firm="${esc(f.id)}">Firm</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

function renderHomeWorkspace(){
  $$('#centerTabs [data-htab]').forEach(b => b.classList.toggle('active', b.dataset.htab === state.homeTab));
  $$('[data-quick]').forEach(b => b.classList.toggle('active', b.dataset.quick === state.quick));
  $('#directoryLayout').classList.toggle('with-sidebar', state.sidebarOpen);
  $('#toggleSidebarBtn').classList.toggle('active', state.sidebarOpen);

  if(state.homeTab === 'firms'){
    const rows = matchingFirms();
    $('#homeTableWrap').innerHTML = rows.length ? firmTableHTML(rows) : '';
    $('#homeMobileList').innerHTML = rows.length ? firmMobileHTML(rows) : '';
    $('#homeEmpty').classList.toggle('show', !rows.length);
    $('#viewAllBar').classList.toggle('hidden', state.quick === 'all');
    $('#dataUpdatedMeta').textContent = `Firms · ${rows.length} results · Data updated just now`;
    $('#lfTitle').textContent = `Filters (${rows.length} firms)`;
    $('#mobApplyFilter').textContent = `Show ${rows.length} Firms`;
  } else if(state.homeTab === 'challenges'){
    const rows = db.challenges.filter(c => state.quick === 'all' || c.market === state.market);
    const segs = sp => { const n = Math.round((+sp||80)/10); return `<span class="split-segs">${Array.from({length:10},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`; };
    const chToolbar = `<div class="tab-subbar">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <b style="font-size:13px">Challenges <span class="gold">${rows.length}</span></b>
        <label class="toggle-switch ${state.applyDiscount?'on':''}" id="toggleApplyDiscount"><span class="toggle-track"></span><span>Apply Discount</span></label>
      </div>
      <span class="muted" style="font-size:12px">● Data updated just now</span>
    </div>`;
    $('#homeTableWrap').innerHTML = chToolbar + `<table class="pfm-table">
      <thead><tr><th>Firm / Rank</th><th>Account</th><th>Steps</th><th>Profit Target</th><th>Daily Loss</th><th>Max Loss</th><th>Max Loss Type</th><th>PT:DD</th><th>Profit Split</th><th>Payout Freq.</th><th>Loyalty Pts</th><th>Price</th></tr></thead>
      <tbody>${rows.map(c => {
        const f = getFirm(c.firmId) || {name:'Firm',code:'?',rating:4.5,reviews:100,payout:'14 Days',promoDiscount:'10% OFF'};
        const pctOff = parseInt(f.promoDiscount, 10) || 10;
        const discPrice = Math.round(c.fee * (1 - pctOff/100));
        const lp = Math.round(discPrice * 1.4);
        const ratio = c.max === '10%' ? '1:0.77' : c.max === '8%' ? '1:0.62' : '1:0.67';
        return `<tr>
          <td><div class="rank-cell">${logoHTML(f,'sm')}<div><button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button><div class="muted" style="font-size:11px">★ ${Number(f.rating).toFixed(1)} (${f.reviews})</div></div></div></td>
          <td class="mono"><b>${compact(c.account)}</b></td>
          <td>${esc(c.steps)}</td>
          <td class="mono">${esc(c.target)}</td>
          <td class="mono">${esc(c.daily)}</td>
          <td class="mono">${esc(c.max)}</td>
          <td>${esc(c.maxType)}</td>
          <td class="mono muted">${ratio}</td>
          <td><span class="split-meter">${c.split}% ${segs(c.split)}</span></td>
          <td style="font-size:12px">${esc(f.payout||'14 Days')}</td>
          <td><span class="lp-val">✦ ${lp}</span></td>
          <td><div style="display:flex;align-items:center;gap:10px"><div class="mono" style="line-height:1.25"><b>${money(state.applyDiscount?discPrice:c.fee)}</b>${state.applyDiscount?`<div class="muted" style="font-size:11px;text-decoration:line-through">${money(c.fee)}</div>`:''}</div><button class="buy-pill" data-firm="${esc(f.id)}">Buy</button></div></td>
        </tr>`;
      }).join('')}</tbody>
    </table>`;
    $('#homeMobileList').innerHTML = chToolbar + rows.map(c => {const f=getFirm(c.firmId); const pctOff=parseInt(f?.promoDiscount,10)||10; const dp=Math.round(c.fee*(1-pctOff/100)); return `<article class="m-firm-card"><div class="m-firm-top"><div style="display:flex;gap:9px;align-items:center">${logoHTML(f,'sm')}<div><b>${esc(f.name)}</b><div class="muted" style="font-size:11px">${esc(c.plan)} · ${esc(c.steps)}</div></div></div><button class="buy-pill" data-firm="${esc(f.id)}">Buy ${money(state.applyDiscount?dp:c.fee)}</button></div><div class="m-firm-metrics"><div><small>Size</small><b>${compact(c.account)}</b></div><div><small>Split</small><b class="good">${c.split}%</b></div><div><small>Loss</small><b>${esc(c.daily)} / ${esc(c.max)}</b></div></div></article>`;}).join('');
    $('#homeEmpty').classList.toggle('show', !rows.length);
    $('#viewAllBar').classList.add('hidden');
  } else if(state.homeTab === 'offers'){
    const q = (state.offerSearch||'').toLowerCase();
    const rows = db.offers.filter(o => {
      const f = getFirm(o.firmId);
      if(state.offerMode !== 'all' && o.market !== state.market) return false;
      if(q && !`${f?.name||''} ${o.title} ${o.code}`.toLowerCase().includes(q)) return false;
      return true;
    });
    const offBar = `<div class="tab-subbar">
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="pill-btn ${state.offerMode==='extra'?'active':''}" data-omode="extra">🔥 Extra Account Offers</button>
        <button class="pill-btn ${state.offerMode==='exclusive'?'active':''}" data-omode="exclusive">✦ Exclusive Offers (${rows.length})</button>
        <button class="pill-btn ${state.offerMode==='all'?'active':''}" data-omode="all">All Offers</button>
      </div>
      <input class="control" id="inlineOfferSearch" style="max-width:220px;height:34px" placeholder="Search offers..." value="${esc(state.offerSearch||'')}">
    </div>`;
    const bannerHTML = rows.map(o => {
      const f = getFirm(o.firmId) || {name:'Firm',code:'?',rating:4.5,reviews:100};
      return `<div class="offer-banner-row">
        <div class="offer-left-box">
          <span class="offer-new-tag">+ NEW OFFER</span>
          <span class="offer-big-pct">${esc(o.discount)}</span>
          <span class="offer-free-tag">🎁 + FREE ACCOUNT</span>
        </div>
        <div>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
            ${logoHTML(f,'sm')}
            <div>
              <button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button>
              <div style="font-size:11px"><span class="gold">★ ${Number(f.rating).toFixed(1)}</span> <span class="muted">(${Number(f.reviews).toLocaleString()} reviews)</span></div>
            </div>
          </div>
          <p class="muted" style="margin:0;font-size:13px">${esc(o.title)} — verified partner discount valid at checkout.</p>
        </div>
        <div class="offer-right-actions">
          <button class="code-pill-box" data-copy="${esc(o.code)}"><span>Code</span><span>${esc(o.code)} ⧉</span></button>
          <button class="buy-pill" data-copy="${esc(o.code)}">Apply</button>
        </div>
      </div>`;
    }).join('');
    $('#homeTableWrap').innerHTML = offBar + `<div class="offers-banner-list">${bannerHTML}</div>`;
    $('#homeMobileList').innerHTML = offBar + `<div class="offers-banner-list" style="padding:0">${bannerHTML}</div>`;
    $('#homeEmpty').classList.toggle('show', !rows.length);
    $('#viewAllBar').classList.add('hidden');
  } else {
    /* Scored Prop Firm Reviews Ranking Table (exact image_234d7c & image_234db6) */
    const firmsList = matchingFirms().filter(f => Number(f.reviews) >= state.revMin);
    const maxRev = Math.max(1, ...firmsList.map(f => +f.reviews || 1));
    const pillCls = v => v >= 4.5 ? 'hi' : v >= 4.0 ? 'mid' : 'lo';
    const revBar = `<div class="tab-subbar">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <label style="display:inline-flex;align-items:center;gap:8px;font-size:12px;color:var(--muted)">Min Reviews: <b class="mono" style="color:var(--text)">${state.revMin}+</b> <input id="revSlider" type="range" min="0" max="500" step="50" value="${state.revMin}" style="accent-color:var(--accent)"></label>
        <button class="pill-btn ${state.revMode==='all'?'active':''}" data-rmode="all">All Reviews</button>
        <button class="pill-btn ${state.revMode==='funded'?'active':''}" data-rmode="funded">Funded Only</button>
        <button class="pill-btn ${state.revMode==='paid'?'active':''}" data-rmode="paid">Paid Out Only</button>
      </div>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
        <span class="rev-legend"><span><i style="background:var(--teal)"></i>Excellent</span><span><i style="background:#f5b41a"></i>Average</span><span><i style="background:var(--red)"></i>Low</span></span>
        <button class="buy-pill" id="postReviewInlineBtn">Post a Review</button>
      </div>
    </div>`;
    $('#homeTableWrap').innerHTML = revBar + `<table class="pfm-table">
      <thead><tr><th>Firm</th><th>Number of Reviews</th><th style="text-align:center">Trading Conditions</th><th style="text-align:center">Customer Care</th><th style="text-align:center">User Friendliness</th><th style="text-align:center">Payout Process</th><th style="text-align:center">Rank</th><th style="text-align:right">Actions</th></tr></thead>
      <tbody>${firmsList.map(f => {
        const tc = Math.min(5, +(f.rating - 0.1).toFixed(1));
        const cc = Math.min(5, +(f.rating + 0.1).toFixed(1));
        const uf = Math.min(5, +(f.rating).toFixed(1));
        const pp = Math.min(5, +(f.rating - 0.1).toFixed(1));
        const pct = Math.max(8, Math.round((+f.reviews / maxRev) * 100));
        return `<tr>
          <td><div class="rank-cell">${logoHTML(f,'sm')}<div><button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button><div class="likes-sub">♥ ${Number(f.likes||1000).toLocaleString()}</div></div></div></td>
          <td><div class="alloc-bar-wrap" style="min-width:110px"><b class="mono">${Number(f.reviews).toLocaleString()}</b><span class="alloc-bar"><i style="width:${pct}%"></i></span></div></td>
          <td style="text-align:center"><span class="metric-pill ${pillCls(tc)}">${tc.toFixed(1)}</span></td>
          <td style="text-align:center"><span class="metric-pill ${pillCls(cc)}">${cc.toFixed(1)}</span></td>
          <td style="text-align:center"><span class="metric-pill ${pillCls(uf)}">${uf.toFixed(1)}</span></td>
          <td style="text-align:center"><span class="metric-pill ${pillCls(pp)}">${pp.toFixed(1)}</span></td>
          <td class="rating-col"><span class="score-pill">${Number(f.rating).toFixed(1)}</span><span class="rating-stars">${'★'.repeat(Math.round(f.rating))}</span></td>
          <td style="text-align:right"><button class="view-rev-btn" data-firm-rev="${esc(f.id)}">View Reviews</button></td>
        </tr>`;
      }).join('')}</tbody>
    </table>`;
    $('#homeMobileList').innerHTML = revBar + firmsList.map(f => `<article class="m-firm-card"><div class="m-firm-top"><div style="display:flex;gap:9px;align-items:center">${logoHTML(f,'sm')}<div><b>${esc(f.name)}</b><div class="muted" style="font-size:11px">${f.reviews} reviews</div></div></div><span class="score-pill">${Number(f.rating).toFixed(1)}</span></div><div style="display:flex;justify-content:space-between;align-items:center"><span class="metric-pill hi">Payout ${f.rating.toFixed(1)}</span><button class="view-rev-btn" data-firm-rev="${esc(f.id)}">View Reviews</button></div></article>`).join('');
    $('#homeEmpty').classList.toggle('show', !firmsList.length);
    $('#viewAllBar').classList.add('hidden');
  }
}

function offerCardHTML(o){
  const f = getFirm(o.firmId) || {name:'Firm',code:'?',rating:4.5};
  return `<article class="info-card">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
      <div style="display:flex;align-items:center;gap:9px">${logoHTML(f,'sm')}<div><button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button><div class="muted" style="font-size:11px">${esc(o.market)} · ★ ${Number(f.rating).toFixed(1)}</div></div></div>
      <div class="coupon-stack"><span class="coupon-top">${esc(o.discount)}</span><button class="coupon-bot" data-copy="${esc(o.code)}">${esc(o.code)} ⧉</button></div>
    </div>
    <p>${esc(o.title)}</p>
  </article>`;
}
function reviewCardHTML(r){
  const f = getFirm(r.firmId) || {name:'Firm',code:'?'};
  return `<article class="info-card">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div style="display:flex;gap:9px;align-items:center">${logoHTML(f,'sm')}<div><button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button><div class="muted" style="font-size:11px">${esc(r.name)} · ${esc(r.date)}</div></div></div>
      <span class="gold">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span>
    </div>
    <h3>${esc(r.title)}</h3>
    <p>${esc(r.body)}</p>
  </article>`;
}

/* Search Firm Modal */
function openSearchModal(){
  openModal('Search Firm', `
    <input class="search-modal-input" id="searchModalInput" placeholder="Search firm name, country, or platform..." autofocus>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <b style="font-size:12px;color:var(--muted)">History</b>
      <button class="lf-reset" id="clearHistoryBtn">Clear All</button>
    </div>
    <div id="searchHistoryWrap" style="margin-bottom:16px"></div>
    <b style="font-size:13px;display:block;margin-bottom:10px">Trending Search 🔥</b>
    <div id="searchResultsWrap"></div>
  `);
  renderSearchModalResults('');
}
function renderSearchModalResults(q){
  const hist = db.searchHistory || [];
  $('#searchHistoryWrap').innerHTML = hist.length
    ? `<div style="display:flex;gap:6px;flex-wrap:wrap">${hist.map(h => `<button class="lf-chip" data-hpick="${esc(h)}">${esc(h)}</button>`).join('')}</div>`
    : '<p class="muted" style="text-align:center;font-size:12px;margin:8px 0">No History yet</p>';
  const term = q.trim().toLowerCase();
  const list = db.firms.filter(f => !term || `${f.name} ${f.country} ${(f.platforms||[]).join(' ')}`.toLowerCase().includes(term)).slice(0,6);
  $('#searchResultsWrap').innerHTML = list.map(f => `
    <div class="trend-row" data-pick-firm="${esc(f.id)}">
      <div style="display:flex;align-items:center;gap:10px">${logoHTML(f,'sm')}<div><b>${esc(f.name)}</b><div class="muted" style="font-size:11px">★ ${Number(f.rating).toFixed(1)} · ♥ ${Number(f.likes||1000).toLocaleString()}</div></div></div>
      <div style="font-size:12px">${esc(f.flag||'🌐')} ${esc(f.country)}</div>
      <div style="justify-self:end"><span class="years-circle">${esc(f.years)}</span></div>
    </div>
  `).join('') || '<p class="muted" style="text-align:center">No matching firms found.</p>';
}

/* Multi-Tab Firm Popup */
function openModal(title, html){ $('#modalTitle').textContent = title; $('#modalBody').innerHTML = html; $('#modalWrap').classList.add('open'); }
function closeModal(){ $('#modalWrap').classList.remove('open'); state.modalFirmId = null; state.pendingDeleteId = null; }
function renderFirmPopup(){
  const f = getFirm(state.modalFirmId); if(!f) return;
  const tab = state.modalFirmTab;
  const plans = db.challenges.filter(c => c.firmId === f.id);
  const offers = db.offers.filter(o => o.firmId === f.id);
  const revs = db.reviews.filter(r => r.firmId === f.id && r.status === 'Approved');
  const isFav = db.favorites.includes(f.id), isCmp = state.compare.includes(f.id);
  let body = '';
  if(tab === 'overview'){
    body = `<div class="ai-summary-box"><b style="font-size:12px;color:var(--accent-hi)">✦ ${esc(f.name)} Rules AI Summary</b><ul>${(f.rulesBullets||[f.about]).map(b=>`<li>${esc(b)}</li>`).join('')}</ul></div>
    <div class="rule-kv">
      <div><small>Max Allocation</small><b class="mono">${compact(f.capital)}</b></div>
      <div><small>Profit Split</small><b class="mono good">${f.split}%</b></div>
      <div><small>Daily / Max Loss</small><b>${esc(f.daily)} · ${esc(f.max)} (${esc(f.maxType)})</b></div>
      <div><small>Payout Frequency</small><b>${esc(f.payout)}</b></div>
      <div><small>News / EA</small><b>${esc(f.news)} · ${esc(f.ea)}</b></div>
      <div><small>Weekend Holding</small><b>${esc(f.weekend)}</b></div>
    </div>`;
  } else if(tab === 'challenges'){
    body = `<div class="table-scroll"><table class="compare-table" style="min-width:480px"><thead><tr><th>Plan</th><th>Account</th><th>Steps</th><th>Target</th><th>Split</th><th>Price</th></tr></thead><tbody>${plans.map(p=>`<tr><td><b>${esc(p.plan)}</b></td><td class="mono">${compact(p.account)}</td><td>${esc(p.steps)}</td><td>${esc(p.target)}</td><td class="good mono">${p.split}%</td><td class="mono">${money(p.fee)}</td></tr>`).join('')||'<tr><td colspan="6" class="muted">No plans listed.</td></tr>'}</tbody></table></div>`;
  } else if(tab === 'offers'){
    body = offers.map(o => `<div class="info-card" style="margin-bottom:8px"><b>${esc(o.title)}</b><div class="coupon-stack" style="width:140px"><span class="coupon-top">${esc(o.discount)}</span><button class="coupon-bot" data-copy="${esc(o.code)}">${esc(o.code)} ⧉</button></div></div>`).join('') || '<p class="muted">No offers listed.</p>';
  } else {
    body = revs.map(r => `<div class="info-card" style="margin-bottom:8px"><b>${esc(r.title)} <span class="gold">${'★'.repeat(r.rating)}</span></b><p>${esc(r.body)}</p><small class="muted">${esc(r.name)} · ${esc(r.date)}</small></div>`).join('') || '<p class="muted">No reviews yet.</p>';
  }
  openModal(`${f.name} — Verified Firm Profile`, `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px">
      <div style="display:flex;align-items:center;gap:11px">${logoHTML(f)}<div><b style="font-size:18px;font-family:var(--display)">${esc(f.name)}</b><div class="muted" style="font-size:12px">${esc(f.flag||'🌐')} ${esc(f.country)} · ${esc(f.years)} yrs · ★ ${Number(f.rating).toFixed(1)} (${f.reviews} reviews)</div></div></div>
      <div style="display:flex;gap:8px;align-items:center">
        <div class="coupon-stack"><span class="coupon-top">${esc(f.promoDiscount||'OFFER')}</span><button class="coupon-bot" data-copy="${esc(f.promoCode||'MATCH')}">${esc(f.promoCode||'MATCH')} ⧉</button></div>
        <button class="btn btn-sm ${isCmp?'btn-primary':'btn-quiet'}" data-compare="${esc(f.id)}">${isCmp?'Compared ✓':'＋ Compare'}</button>
        <button class="btn btn-sm btn-quiet" data-fav="${esc(f.id)}">${isFav?'♥':'♡'}</button>
      </div>
    </div>
    <div class="modal-tabs">
      <button class="${tab==='overview'?'active':''}" data-mtab="overview">Overview &amp; Rules</button>
      <button class="${tab==='challenges'?'active':''}" data-mtab="challenges">Challenges (${plans.length})</button>
      <button class="${tab==='offers'?'active':''}" data-mtab="offers">Offers (${offers.length})</button>
      <button class="${tab==='reviews'?'active':''}" data-mtab="reviews">Reviews (${revs.length})</button>
    </div>
    ${body}
  `);
}

/* Secondary Pages */
function renderChallengesPage(){
  const q=($('#chSearch').value||'').toLowerCase(), pl=$('#chPlatform').value, sz=$('#chSize').value, st=$('#chSteps').value, mf=Number($('#chMaxFee').value)||0;
  const rows = db.challenges.filter(c => { const f=getFirm(c.firmId); if(!f)return false; return (!q||`${f.name} ${c.plan} ${c.platform}`.toLowerCase().includes(q))&&(pl==='All'||c.platform===pl)&&(sz==='All'||c.account>=+sz)&&(st==='All'||c.steps===st)&&(!mf||c.fee<=mf); });
  $('#chBody').innerHTML = rows.map(c => { const f=getFirm(c.firmId); return `<tr><td><div class="rank-cell">${logoHTML(f,'sm')}<div><button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button><div class="muted" style="font-size:11px">${esc(c.plan)} · ${esc(c.platform)}</div></div></div></td><td><span class="asset-chip plus">${esc(c.market)}</span></td><td class="mono"><b>${compact(c.account)}</b></td><td>${esc(c.steps)}</td><td>${esc(c.target)}</td><td>${esc(c.daily)}</td><td>${esc(c.max)} (${esc(c.maxType)})</td><td class="mono good"><b>${c.split}%</b></td><td class="mono"><b>${money(c.fee)}</b></td><td><button class="firm-pill-btn" data-firm="${esc(f.id)}">Firm</button></td></tr>`; }).join('');
  $('#chEmpty').classList.toggle('show', !rows.length);
}
function renderComparePage(){
  const ids = state.compare.filter(getFirm);
  let selectsHTML = '';
  for(let i=0;i<3;i+=1){
    const f = getFirm(ids[i]);
    let icon = '<span class="firm-logo sm">+</span>';
    if(f){ icon = logoHTML(f,'sm'); }
    let firstOpt = 'Add firm to compare';
    if(i < ids.length){ firstOpt = 'Select firm'; }
    const opts = db.firms.map(function(item){
      let sel = '';
      if(ids[i] === item.id){ sel = 'selected'; }
      return '<option value="'+esc(item.id)+'" '+sel+'>'+esc(item.name)+'</option>';
    }).join('');
    selectsHTML += '<div class="compare-slot">'+icon+'<select data-cslot="'+i+'"><option value="">'+firstOpt+'</option>'+opts+'</select></div>';
  }
  $('#compareSelects').innerHTML = selectsHTML;

  if(ids.length < 2){
    $('#compareHead').innerHTML = '<tr><th>Rule</th></tr>';
    $('#compareBody').innerHTML = '';
    $('#compareEmpty').classList.add('show');
    renderCalculator();
    return;
  }
  $('#compareEmpty').classList.remove('show');

  const specs = [
    ['Trust Rating', function(f){ return '★ '+Number(f.rating).toFixed(1)+' ('+f.reviews+')'; }, 'rating'],
    ['Country / Years', function(f){ return '<span style="display:inline-flex;align-items:center;gap:7px">'+flagSVG(f.country)+' <span>'+esc(f.country)+' ('+esc(f.years)+')</span></span>'; }, null],
    ['Max Allocation', function(f){ return compact(f.capital); }, 'capital'],
    ['Profit Split', function(f){ return f.split+'%'; }, 'split'],
    ['Starting Fee', function(f){ return money(f.fee); }, 'fee'],
    ['Daily / Max Loss', function(f){ return esc(f.daily)+' / '+esc(f.max)+' ('+esc(f.maxType)+')'; }, null],
    ['Payout Schedule', function(f){ return esc(f.payout); }, null],
    ['Platforms', function(f){ return esc((f.platforms||[]).join(', ')); }, null],
    ['News / EA', function(f){ return esc(f.news)+' · '+esc(f.ea); }, null],
    ['Promo Code', function(f){
      const code = esc(f.promoCode||'MATCH');
      const disc = esc(f.promoDiscount||'OFFER');
      return '<div class="coupon-stack" style="display:inline-flex"><span class="coupon-top">'+disc+'</span><button class="coupon-bot" data-copy="'+code+'">'+code+' ⧉</button></div>';
    }, null]
  ];

  const headCells = ids.map(function(id){
    const f = getFirm(id);
    return '<th><div style="display:flex;align-items:center;justify-content:space-between;gap:8px">'
      +'<span style="display:inline-flex;align-items:center;gap:8px">'+logoHTML(f,'sm')+'<b style="color:var(--text);font-size:13px;text-transform:none">'+esc(f.name)+'</b></span>'
      +'<button class="firm-pill-btn" style="height:28px;padding:0 11px;font-size:11px" data-firm="'+esc(f.id)+'">Firm</button></div></th>';
  }).join('');
  $('#compareHead').innerHTML = '<tr><th>Trading Rule</th>'+headCells+'</tr>';

  $('#compareBody').innerHTML = specs.map(function(row){
    const label = row[0], fn = row[1], key = row[2];
    let bestId = null;
    if(key){
      const sorted = ids.map(getFirm).sort(function(a,b){
        if(key === 'fee'){ return a[key] - b[key]; }
        return b[key] - a[key];
      });
      if(sorted[0]){ bestId = sorted[0].id; }
    }
    const cells = ids.map(function(id){
      const f = getFirm(id);
      let cls = '';
      let badge = '';
      if(bestId === id){
        cls = 'best';
        badge = ' <span class="asset-chip plus" style="margin-left:5px;font-size:10px">BEST</span>';
      }
      return '<td class="'+cls+'">'+fn(f)+badge+'</td>';
    }).join('');
    return '<tr><td>'+esc(label)+'</td>'+cells+'</tr>';
  }).join('');
  renderCalculator();
}
function renderCalculator(){
  const acc=Math.max(0,+$('#calcAcc').value||0), ret=Math.max(0,+$('#calcRet').value||0), sp=Math.min(100,Math.max(0,+$('#calcSplit').value||0)), g=acc*ret/100;
  $('#calcResults').innerHTML = state.compare.map(getFirm).filter(Boolean).map(f=>`<div class="calc-result"><small>${esc(f.name)} (${f.split}%)</small><b>${money(g*f.split/100)}</b></div>`).join('') + `<div class="calc-result"><small>Custom (${sp}%)</small><b>${money(g*sp/100)}</b></div>`;
}
function gaugeSVG(avg){
  return `<div class="gauge-wrap"><svg width="46" height="24" viewBox="0 0 46 24"><path d="M5 21 A18 18 0 0 1 41 21" fill="none" stroke="var(--panel3)" stroke-width="4" stroke-linecap="round"/><path d="M5 21 A18 18 0 0 1 31 6" fill="none" stroke="var(--teal)" stroke-width="4" stroke-linecap="round"/><line x1="23" y1="21" x2="29" y2="8" stroke="var(--text)" stroke-width="2" stroke-linecap="round"/></svg><b class="mono" style="font-size:12px">${money(avg)}</b></div>`;
}
function renderOtherPages(){
  // Best Sellers Page (image_235c1e.jpg)
  const bsList = matchingFirms();
  $('#bsCountLabel').textContent = `Best Sellers · ${bsList.length}`;
  $('#bestSellersList').innerHTML = bsList.map((f,i) => `<div class="ranked-row">
    <div style="display:flex;align-items:center;gap:12px">
      <span class="rank-box ${i===0?'r1':i===1?'r2':i===2?'r3':''}">${i+1}</span>
      ${logoHTML(f)}
      <div>
        <button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button>
        <div style="font-size:12px">${f.reviews<20?'<span class="low-rev-pill">Less than 20 reviews</span>':`<span class="gold">★ ${Number(f.rating).toFixed(1)}</span> <span class="muted">(${f.reviews} reviews)</span>`}</div>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:12px">
      <div class="coupon-stack"><span class="coupon-top">${esc(f.promoDiscount||'OFFER')}</span><button class="coupon-bot" data-copy="${esc(f.promoCode||'MATCH')}">${esc(f.promoCode||'MATCH')} ⧉</button></div>
      <button class="view-rev-btn" data-firm="${esc(f.id)}">See All Offers</button>
    </div>
  </div>`).join('');

  // Trading Tools Page (image_235c05.jpg)
  const top3 = [SEED_TOOLS[3], SEED_TOOLS[0], SEED_TOOLS[4]];
  $('#toolsTop3').innerHTML = top3.map(t => `<article class="tool-hero-card">
    <span class="tool-logo-lg firm-logo ${t.tone}">${t.code}</span>
    <h3 style="margin:0;font:800 18px var(--display)">${t.name}</h3>
    <p class="muted" style="margin:0;font-size:12px;max-width:260px">${t.desc}</p>
    <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center"><span class="asset-chip plus">✓ ${t.deal}</span><span class="asset-chip">${t.cat}</span></div>
    <div style="display:flex;gap:8px;align-items:center;margin-top:4px"><span class="gold mono" style="font-size:12px">★ ${t.rating}</span><button class="buy-pill" data-copy="${t.promo}">Go to ${t.name} ↗</button></div>
    <div class="tool-price-box"><div><b class="mono" style="font-size:18px">${t.price}</b><div class="muted" style="font-size:11px">${t.deal}</div></div><button class="code-pill-box" style="height:30px;padding:0 9px" data-copy="${t.promo}"><span>${t.promo} ⧉</span></button></div>
  </article>`).join('');
  const tq = (state.toolSearch||'').toLowerCase();
  const filteredTools = SEED_TOOLS.filter(t => (state.toolCat==='All'||t.cat===state.toolCat) && (!tq||`${t.name} ${t.cat} ${t.desc}`.toLowerCase().includes(tq)));
  $('#toolsGrid').innerHTML = filteredTools.map(t => `<article class="info-card">
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div style="display:flex;gap:10px;align-items:center"><span class="firm-logo sm ${t.tone}">${t.code}</span><div><b>${t.name}</b><div class="muted" style="font-size:11px">${t.cat} · ★ ${t.rating}</div></div></div>
      <span class="alloc-pill">${t.price}</span>
    </div>
    <p>${t.desc}</p>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:auto">
      <span class="asset-chip plus">${t.deal}</span>
      <button class="code-pill-box" style="height:30px;padding:0 10px" data-copy="${t.promo}"><span>${t.promo} ⧉</span></button>
    </div>
  </article>`).join('');

  // Payouts Page (image_235cbc.png)
  if(state.payoutMode === 'stats'){
    const maxTot = Math.max(1, ...SEED_PAYOUT_STATS.map(x=>x.total));
    $('#payoutsWrap').innerHTML = `<table class="pfm-table" style="min-width:860px">
      <thead><tr><th>Firm / Rank</th><th>Total Payouts</th><th>Amount of Payouts</th><th>Largest Single Payout</th><th style="text-align:center">Average Payout Size</th><th>Median Time</th><th style="text-align:right">Actions</th></tr></thead>
      <tbody>${SEED_PAYOUT_STATS.map(s => {
        const f = getFirm(s.firmId) || {name:s.firmId,code:'?',rating:4.5,reviews:100};
        const pct = Math.max(12, Math.round((s.total/maxTot)*100));
        return `<tr>
          <td><div class="rank-cell">${logoHTML(f,'sm')}<div><button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button><div class="muted" style="font-size:11px">★ ${f.rating.toFixed(1)} (${f.reviews})</div></div></div></td>
          <td><div class="alloc-bar-wrap" style="align-items:flex-start;min-width:130px"><b class="mono">${money(s.total)}</b><span class="alloc-bar"><i style="width:${pct}%"></i></span></div></td>
          <td class="mono"><b>${s.count.toLocaleString()}</b></td>
          <td class="mono"><b>${money(s.largest)}</b></td>
          <td>${gaugeSVG(s.avg)}</td>
          <td><span class="speed-pill ${s.cls}">⚡ ${s.speed}</span> <span class="muted mono" style="font-size:11px;margin-left:4px">${s.time}</span></td>
          <td style="text-align:right"><button class="view-rev-btn" data-firm="${esc(f.id)}">View</button></td>
        </tr>`;
      }).join('')}</tbody>
    </table>`;
  } else {
    $('#payoutsWrap').innerHTML = `<table class="pfm-table" style="min-width:700px"><thead><tr><th>Firm</th><th>Trader</th><th>Payout</th><th>Account</th><th>Method</th><th>Date</th><th>Status</th></tr></thead><tbody>${db.payouts.map(p => { const f=getFirm(p.firmId)||{name:'Firm',code:'?'}; return `<tr><td><div class="rank-cell">${logoHTML(f,'sm')}<button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button></div></td><td><b>${esc(p.trader)}</b></td><td class="mono good"><b>${money(p.amount)}</b></td><td class="mono">${compact(p.account)}</td><td><span class="asset-chip">${esc(p.method)}</span></td><td class="mono muted">${esc(p.date)}</td><td><span class="asset-chip plus">✓ ${esc(p.status)}</span></td></tr>`; }).join('')}</tbody></table>`;
  }

  // Spreads Page (strictly filtered by active market + dynamic Crypto/Perps vs Forex/Futures headers)
  const isCryptoSpreads = state.market === 'Perps' || state.market === 'Crypto';
  const spHead = $('#page-spreads thead tr');
  if(spHead){
    spHead.innerHTML = isCryptoSpreads
      ? '<th>Firm</th><th>Platform</th><th>BTC/USD</th><th>ETH/USD</th><th>LTC/USD</th><th>SOL/USD</th><th>Crypto Commission / 1 Lot</th>'
      : (state.market === 'Futures'
          ? '<th>Firm</th><th>Platform</th><th>ES (S&amp;P)</th><th>NQ (Nasdaq)</th><th>GC (Gold)</th><th>CL (Oil)</th><th>Commission / Side</th>'
          : '<th>Firm</th><th>Platform</th><th>EUR/USD</th><th>GBP/USD</th><th>XAU/USD</th><th>US30</th><th>Commission / 1 Lot</th>');
  }
  const spRows = db.spreads.filter(s => s.market === state.market);
  $('#spreadsBody').innerHTML = spRows.map(s => { const f=getFirm(s.firmId)||{name:s.firmId,code:'?'}; return `<tr><td><div class="rank-cell">${logoHTML(f,'sm')}<button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button></div></td><td><span class="asset-chip">${esc(s.platform)}</span></td><td><span class="metric-pill hi">${esc(s.c1)}</span></td><td><span class="metric-pill hi">${esc(s.c2)}</span></td><td><span class="metric-pill mid">${esc(s.c3)}</span></td><td><span class="metric-pill mid">${esc(s.c4)}</span></td><td><span class="alloc-pill">${esc(s.comm)}</span></td></tr>`; }).join('') || '<tr><td colspan="7" class="muted" style="text-align:center;padding:24px">No spread data for this market yet.</td></tr>';

  // Prop Firm Rules Page (image_235c62.jpg)
  const rq = (state.rulesSearch||'').toLowerCase();
  const rFirms = db.firms.filter(f => (f.markets||[]).includes(state.market) && (!rq || `${f.name} ${f.about}`.toLowerCase().includes(rq)));
  $('#rulesGrid').innerHTML = rFirms.map((f, idx) => {
    const grade = idx % 3 === 0 ? ['B','Flexible','grade-b'] : idx % 3 === 1 ? ['C','Moderate','grade-c'] : ['A','Clear','grade-a'];
    return `<div class="rule-full-card">
      <div style="display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;gap:10px;align-items:center">${logoHTML(f,'sm')}<div><button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button><div class="muted" style="font-size:11px">★ ${Number(f.rating).toFixed(1)} (${f.reviews})</div></div></div>
        <div class="offer-left-box">
          <span class="offer-new-tag">+ PARTNER OFFER</span>
          <span class="offer-big-pct">${esc(f.promoDiscount||'15% OFF')}</span>
          <span class="offer-free-tag">🎁 + FREE ACCOUNT</span>
          <button class="code-pill-box" style="height:30px;margin-top:4px;width:100%;justify-content:center" data-copy="${esc(f.promoCode||'MATCH')}"><span>Code</span><span>${esc(f.promoCode||'MATCH')} ⧉</span></button>
        </div>
      </div>
      <div>
        <div class="ai-summary-box">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
            <div><span class="new-badge" style="margin-bottom:6px;display:inline-block">✦ AI Summary</span><h3 style="margin:4px 0 6px;font-size:16px">${esc(f.name)} Rules AI Summary</h3></div>
            <div style="text-align:center"><span class="grade-circle ${grade[2]}">${grade[0]}</span><div class="muted" style="font-size:10px;margin-top:2px">${grade[1]}</div></div>
          </div>
          <ul>${(f.rulesBullets||[f.about]).map(b=>`<li>${esc(b)}</li>`).join('')}</ul>
        </div>
        <div class="rule-kv">
          <div><small>Platforms &amp; Assets</small><b>${(f.platforms||[]).join(', ')}</b></div>
          <div><small>News / EA / Weekend</small><b>${esc(f.news)} · ${esc(f.ea)} · ${esc(f.weekend)}</b></div>
        </div>
      </div>
    </div>`;
  }).join('');

  // Favorite Firms Ranked Page (image_235c41.png)
  const favRanked = db.firms.filter(f => (f.markets||[]).includes(state.market)).sort((a,b)=>(b.likes||0)-(a.likes||0));
  const maxLikes = Math.max(1, ...favRanked.map(f=>f.likes||1));
  $('#favListCount').textContent = `Favorite Prop Firms · ${favRanked.length} (${db.favorites.length}/5 saved)`;
  $('#compareFavsBtn').disabled = db.favorites.length < 2;
  $('#favRankedList').innerHTML = favRanked.map((f, i) => {
    const isFav = db.favorites.includes(f.id);
    const pct = Math.max(6, Math.round(((f.likes||100)/maxLikes)*100));
    return `<div class="ranked-row">
      <div style="display:flex;align-items:center;gap:12px;min-width:210px">
        <span class="rank-box ${i===0?'r1':i===1?'r2':i===2?'r3':''}">${i+1}</span>
        ${logoHTML(f,'sm')}
        <div><button class="firm-name-btn" data-firm="${esc(f.id)}">${esc(f.name)}</button><div class="muted" style="font-size:11px">★ ${Number(f.rating).toFixed(1)} (${f.reviews})</div></div>
      </div>
      <div class="fav-bar-col">
        <div style="min-width:115px"><div class="muted" style="font-size:10px">Favorite by:</div><b class="mono" style="font-size:12px;color:var(--accent-hi)">♥ ${Number(f.likes||1000).toLocaleString()} Users</b></div>
        <div class="fav-track"><i style="width:${pct}%"></i></div>
      </div>
      <div style="display:flex;align-items:center;gap:10px">
        <div class="coupon-stack"><span class="coupon-top">${esc(f.promoDiscount||'OFFER')}</span><button class="coupon-bot" data-copy="${esc(f.promoCode||'MATCH')}">${esc(f.promoCode||'MATCH')} ⧉</button></div>
        <button class="view-rev-btn ${isFav?'btn-primary':''}" data-fav="${esc(f.id)}">${isFav?'★ Favorited':'Set as Favorite'}</button>
      </div>
    </div>`;
  }).join('');
}

/* Admin CRUD */
function fieldHTML(name,label,val='',type='text',opts=''){
  if(type==='select') return `<div class="form-field"><label>${label}</label><select name="${name}">${opts.split(',').map(o=>`<option ${String(val)===o?'selected':''}>${esc(o)}</option>`).join('')}</select></div>`;
  return `<div class="form-field"><label>${label}</label><input name="${name}" type="${type}" value="${esc(val)}" ${type==='number'?'min="0"':''}></div>`;
}
function renderAdmin(){
  const tab = state.adminTab;
  $$('[data-atab]').forEach(b => b.classList.toggle('active', b.dataset.atab === tab));
  const data = db[tab], item = data.find(x => x.id === state.editId) || {};
  let fields = '';
  if(tab === 'firms'){
    fields = `<div class="form-grid">${fieldHTML('name','Firm Name',item.name)}${fieldHTML('code','Logo Code',item.code)}${fieldHTML('flag','Flag Emoji',item.flag||'🇺🇸')}${fieldHTML('country','Country',item.country||'United States')}${fieldHTML('years','Years (e.g. 5 or 10+)',item.years||'3')}${fieldHTML('rating','Rating',item.rating??4.5,'number')}${fieldHTML('capital','Max Allocation ($)',item.capital??400000,'number')}${fieldHTML('split','Profit Split (%)',item.split??90,'number')}${fieldHTML('fee','Entry Fee ($)',item.fee??49,'number')}${fieldHTML('platforms','Platforms (comma sep)',(item.platforms||['MT5','cTrader']).join(', '))}${fieldHTML('markets','Markets (Forex,Futures,Crypto,Perps)',(item.markets||['Forex']).join(', '))}${fieldHTML('promoCode','Promo Code',item.promoCode||'MATCH')}${fieldHTML('promoDiscount','Promo Label',item.promoDiscount||'20% OFF')}<div class="form-field wide"><label>About</label><textarea name="about">${esc(item.about||'')}</textarea></div></div>`;
  } else if(tab === 'challenges'){
    fields = `<div class="form-grid"><div class="form-field"><label>Firm</label><select name="firmId">${db.firms.map(f=>`<option value="${esc(f.id)}" ${item.firmId===f.id?'selected':''}>${esc(f.name)}</option>`).join('')}</select></div>${fieldHTML('plan','Plan Name',item.plan)}${fieldHTML('market','Market',item.market||'Forex','select','Forex,Futures,Crypto,Perps')}${fieldHTML('account','Account ($)',item.account??100000,'number')}${fieldHTML('steps','Steps',item.steps||'2 Steps','select','1 Step,2 Steps,3 Steps,Instant')}${fieldHTML('target','Target',item.target||'8% / 5%')}${fieldHTML('split','Split (%)',item.split??90,'number')}${fieldHTML('fee','Price ($)',item.fee??99,'number')}${fieldHTML('platform','Platform',item.platform||'MT5')}</div>`;
  } else if(tab === 'offers'){
    fields = `<div class="form-grid"><div class="form-field"><label>Firm</label><select name="firmId">${db.firms.map(f=>`<option value="${esc(f.id)}" ${item.firmId===f.id?'selected':''}>${esc(f.name)}</option>`).join('')}</select></div>${fieldHTML('code','Promo Code',item.code||'MATCH')}${fieldHTML('discount','Discount Label',item.discount||'20% OFF')}${fieldHTML('title','Title',item.title)}${fieldHTML('market','Market',item.market||'Forex','select','Forex,Futures,Crypto,Perps')}</div>`;
  } else if(tab === 'payouts'){
    fields = `<div class="form-grid"><div class="form-field"><label>Firm</label><select name="firmId">${db.firms.map(f=>`<option value="${esc(f.id)}" ${item.firmId===f.id?'selected':''}>${esc(f.name)}</option>`).join('')}</select></div>${fieldHTML('trader','Trader Name',item.trader)}${fieldHTML('amount','Payout ($)',item.amount??5000,'number')}${fieldHTML('account','Account ($)',item.account??100000,'number')}${fieldHTML('method','Method',item.method||'RiseWorks')}${fieldHTML('date','Date',item.date||'2026-11-28','date')}</div>`;
  } else {
    fields = state.editId ? `<div class="form-grid">${fieldHTML('status','Status',item.status||'Approved','select','Pending,Approved,Rejected')}</div>` : '<p class="muted" style="margin:0;font-size:13px">Click Edit on any review row below to update status.</p>';
  }
  $('#adminFormWrap').innerHTML = `<h3>${state.editId?'Edit':'Add'} ${tab.slice(0,-1)}</h3><form id="adminRecordForm" data-tab="${tab}">${fields}<div style="display:flex;gap:8px;margin-top:12px">${tab==='reviews'&&!state.editId?'':`<button class="btn btn-primary btn-sm" type="submit">${state.editId?'Save Changes':'Add Record'}</button>`}${state.editId?'<button class="btn btn-quiet btn-sm" type="button" id="cancelAdminEdit">Cancel</button>':''}</div></form>`;
  const heads = {firms:['Firm','Country','Rating','Allocation','Promo','Actions'],challenges:['Firm / Plan','Market','Account','Steps','Price','Actions'],offers:['Firm','Offer','Code','Market','Actions'],payouts:['Firm','Trader','Payout','Account','Method','Date','Actions'],reviews:['Author','Firm','Rating','Title','Status','Actions']};
  $('#adminHead').innerHTML = '<tr>'+heads[tab].map(h=>`<th>${h}</th>`).join('')+'</tr>';
  $('#adminBody').innerHTML = data.map(x => {
    let c='';
    if(tab==='firms') c=`<td><b>${esc(x.name)}</b></td><td>${esc(x.flag||'')} ${esc(x.country)}</td><td>★ ${x.rating}</td><td class="mono">${compact(x.capital)}</td><td class="mono gold">${esc(x.promoCode||'MATCH')}</td>`;
    if(tab==='challenges') c=`<td><b>${esc(getFirm(x.firmId)?.name||'')}</b> · ${esc(x.plan)}</td><td>${esc(x.market)}</td><td class="mono">${compact(x.account)}</td><td>${esc(x.steps)}</td><td class="mono">${money(x.fee)}</td>`;
    if(tab==='offers') c=`<td><b>${esc(getFirm(x.firmId)?.name||'')}</b></td><td>${esc(x.title)}</td><td class="mono gold">${esc(x.code)}</td><td>${esc(x.market)}</td>`;
    if(tab==='payouts') c=`<td><b>${esc(getFirm(x.firmId)?.name||'')}</b></td><td>${esc(x.trader)}</td><td class="mono good">${money(x.amount)}</td><td class="mono">${compact(x.account)}</td><td>${esc(x.method)}</td><td class="mono">${esc(x.date)}</td>`;
    if(tab==='reviews') c=`<td>${esc(x.name)}</td><td>${esc(getFirm(x.firmId)?.name||'')}</td><td>${x.rating}/5</td><td>${esc(x.title)}</td><td>${esc(x.status)}</td>`;
    return `<tr>${c}<td><div class="action-group"><button class="btn btn-sm btn-quiet" data-edit="${esc(x.id)}">Edit</button><button class="btn btn-sm btn-danger" data-del="${esc(x.id)}">Delete</button></div></td></tr>`;
  }).join('');
}
function saveAdmin(form){
  const tab=form.dataset.tab, v=Object.fromEntries(new FormData(form).entries());
  const id = state.editId || tab.slice(0,-1)+'-'+Date.now();
  if(tab==='firms'){
    if(!v.name?.trim()||!v.code?.trim()){ toast('Firm name and code required.'); return; }
    const ex=getFirm(id)||{};
    upsert('firms',{...ex,id,rank:ex.rank||db.firms.length+1,likes:ex.likes||1200,reviews:ex.reviews||50,name:v.name.trim(),code:v.code.trim().toUpperCase(),flag:v.flag||'🌐',country:v.country||'Global',years:v.years||'1',rating:Math.min(5,+v.rating||4.5),capital:+v.capital||100000,split:Math.min(100,+v.split||90),fee:+v.fee||49,platforms:(v.platforms||'MT5').split(',').map(s=>s.trim()).filter(Boolean),exchanges:ex.exchanges||[],instruments:ex.instruments||['CFD'],assets:ex.assets||['FX','Indices','Metals'],markets:(v.markets||'Forex').split(',').map(s=>s.trim()).filter(Boolean),steps:ex.steps||['2 Steps'],daily:ex.daily||'5%',max:ex.max||'10%',maxType:ex.maxType||'Static',target:ex.target||'8% / 5%',payout:ex.payout||'Bi-weekly',news:ex.news||'Allowed',ea:ex.ea||'Allowed',weekend:ex.weekend||'Allowed',promoCode:(v.promoCode||'MATCH').toUpperCase(),promoDiscount:v.promoDiscount||'20% OFF',about:v.about||''});
  } else if(tab==='challenges'){
    if(!v.plan?.trim()){ toast('Plan name required.'); return; }
    upsert('challenges',{id,firmId:v.firmId,plan:v.plan.trim(),market:v.market,account:+v.account||50000,steps:v.steps,target:v.target||'8% / 5%',daily:'5%',max:'10%',maxType:'Static',split:Math.min(100,+v.split||90),fee:+v.fee||99,platform:v.platform||'MT5'});
  } else if(tab==='offers'){
    if(!v.code?.trim()||!v.title?.trim()){ toast('Code and title required.'); return; }
    upsert('offers',{id,firmId:v.firmId,code:v.code.trim().toUpperCase(),discount:v.discount||'20% OFF',title:v.title.trim(),market:v.market});
  } else if(tab==='payouts'){
    if(!v.trader?.trim()){ toast('Trader name required.'); return; }
    upsert('payouts',{id,firmId:v.firmId,trader:v.trader.trim(),amount:+v.amount||1000,account:+v.account||100000,method:v.method||'RiseWorks',date:v.date||'2026-11-28',status:'Verified'});
  } else {
    const rev=db.reviews.find(r=>r.id===id); if(rev) rev.status=v.status||'Approved';
  }
  state.editId=null; persist(); refreshAll(); toast('Saved changes');
}
function upsert(k,o){ const i=db[k].findIndex(x=>x.id===o.id); if(i>=0)db[k][i]=o; else db[k].push(o); }

/* Sync */
function updateChrome(){
  applyMarketTheme(state.market);
  const cmp = state.compare.filter(getFirm);
  $('#navCompareBadge').textContent = cmp.length;
  $('#quickFavCount').textContent = db.favorites.length + '/5';
  $('#compareDock').classList.toggle('show', cmp.length > 0 && state.page !== 'compare');
  $('#dockCount').textContent = cmp.length + '/3';
  $('#dockChips').innerHTML = cmp.map(id => `<span class="dock-chip">${esc(getFirm(id).name)}</span>`).join('');
  $('#authArea').innerHTML = db.user
    ? `<button class="user-chip" id="logoutBtn">${esc(db.user.name)} · ${db.user.lp} LP</button>`
    : `<button class="btn btn-sm btn-quiet" id="loginBtn">Log in</button><button class="btn btn-sm btn-primary" id="signupBtn">Sign Up</button>`;
  const titles = {
    Forex:'Compare the Best <span>Prop Trading Firms</span> of 2026',
    Futures:'Compare the Best <span>Futures Prop Firms</span> of 2026',
    Crypto:'Compare the Best <span>Crypto Prop Firms</span> of 2026',
    Perps:'Compare the Best <span>Perpetual Futures (Perps)</span> Prop Firms of 2026'
  };
  $('#heroTitle').innerHTML = titles[state.market] || titles.Forex;
  $('#directoryTitle').textContent = state.quick === 'all' ? 'All Verified Prop Trading Firms' : (state.market === 'Perps' ? 'Best-Selling Perpetual Futures Partner Firms' : `Best-Selling ${state.market} Partner Firms`);
  $$('[data-market]').forEach(b => { if(!b.classList.contains('center-tab')) b.classList.toggle('active', b.dataset.market === state.market); });
  const pcp = $('#perpsCenterPill');
  if(pcp) pcp.classList.toggle('hidden', state.market === 'Perps');
}
function refreshAll(){
  const plats = [...new Set(db.firms.flatMap(f=>f.platforms||[]).filter(Boolean))].sort();
  $('#chPlatform').innerHTML = '<option value="All">All Platforms</option>' + plats.map(p=>`<option>${esc(p)}</option>`).join('');
  updateChrome();
  renderOffersPanel();
  renderHomeWorkspace();
  renderChallengesPage();
  renderComparePage();
  renderOtherPages();
  renderAdmin();
}
function showPage(p){
  // Sync Offers / Challenges / Reviews subnav tabs directly with the unified PFM workspace (matches PropFirmMatch!)
  if(['offers','challenges','reviews'].includes(p)){
    state.page = 'home';
    state.homeTab = p;
    $$('.page').forEach(el => el.classList.toggle('active', el.id === 'page-home'));
    $$('#subnavLinks button').forEach(b => b.classList.toggle('active', b.dataset.page === p));
  updateChrome();
    $('#appsWrap').classList.remove('open');
    $('#mobileMenuOverlay').classList.remove('open');
    refreshAll();
    const target = $('#centerTabs');
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    return;
  }
  if(!$('#page-'+p)) return;
  state.page = p;
  if(p === 'home') state.homeTab = 'firms';
  $$('.page').forEach(el => el.classList.toggle('active', el.id === 'page-'+p));
  $$('#subnavLinks button').forEach(b => b.classList.toggle('active', b.dataset.page === p));
  updateChrome();
  $('#appsWrap').classList.remove('open');
  $('#mobileMenuOverlay').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
  refreshAll();
}
function setMarket(m){
  state.market = m; state.offerPage = 0; state.homeTab = 'firms'; state.quick = 'bestsellers';
  if(state.page !== 'home') showPage('home'); else refreshAll();
  toast(`Switched to ${m} market theme`);
}

/* Events */
document.addEventListener('click', e => {
  if(!e.target.closest('#appsWrap')) $('#appsWrap').classList.remove('open');
  const pg = e.target.closest('[data-page]'); if(pg){ showPage(pg.dataset.page); return; }
  const mk = e.target.closest('[data-market]'); if(mk){ setMarket(mk.dataset.market); return; }
  const ht = e.target.closest('[data-htab]'); if(ht){ state.homeTab = ht.dataset.htab; renderHomeWorkspace(); return; }
  const qk = e.target.closest('[data-quick]'); if(qk){ state.quick = qk.dataset.quick; state.homeTab = 'firms'; updateChrome(); renderHomeWorkspace(); return; }
  const cp = e.target.closest('[data-copy]'); if(cp){ copyCode(cp.dataset.copy); return; }
  const fm = e.target.closest('[data-firm]'); if(fm){ state.modalFirmId = fm.dataset.firm; state.modalFirmTab = 'overview'; renderFirmPopup(); return; }
  const pf = e.target.closest('[data-pick-firm]'); if(pf){ const f=getFirm(pf.dataset.pickFirm); if(f){ db.searchHistory=[f.name,...(db.searchHistory||[]).filter(x=>x!==f.name)].slice(0,5); persist(); state.modalFirmId=f.id; state.modalFirmTab='overview'; renderFirmPopup(); } return; }
  const hp = e.target.closest('[data-hpick]'); if(hp){ const inp=$('#searchModalInput'); if(inp){ inp.value=hp.dataset.hpick; renderSearchModalResults(inp.value); } return; }
  if(e.target.closest('#toggleApplyDiscount')){ state.applyDiscount = !state.applyDiscount; renderHomeWorkspace(); return; }
  const om = e.target.closest('[data-omode]'); if(om){ state.offerMode = om.dataset.omode; renderHomeWorkspace(); return; }
  const rm = e.target.closest('[data-rmode]'); if(rm){ state.revMode = rm.dataset.rmode; renderHomeWorkspace(); return; }
  const fr = e.target.closest('[data-firm-rev]'); if(fr){ state.modalFirmId = fr.dataset.firmRev; state.modalFirmTab = 'reviews'; renderFirmPopup(); return; }
  if(e.target.id === 'postReviewInlineBtn'){ $('#writeReviewBtn').click(); return; }
  const tc = e.target.closest('[data-tcat]'); if(tc){ state.toolCat = tc.dataset.tcat; $$('#toolCatPills button').forEach(b=>b.classList.toggle('active',b===tc)); renderOtherPages(); return; }
  const pm = e.target.closest('[data-pmode]'); if(pm){ state.payoutMode = pm.dataset.pmode; $$('[data-pmode]').forEach(b=>b.classList.toggle('active',b===pm)); renderOtherPages(); return; }
  if(e.target.id === 'bsVerifyBtn'){ $('#transparencyBtn').click(); return; }
  if(e.target.id === 'oauthDemoBtn' || e.target.id === 'oauthGoogleBtn'){ db.user={name:'Trader Demo',email:'trader@propedge.io',lp:200}; persist(); closeModal(); updateChrome(); toast('Signed in! +200 LP credited'); return; }
  const mt = e.target.closest('[data-mtab]'); if(mt){ state.modalFirmTab = mt.dataset.mtab; renderFirmPopup(); return; }
  const fv = e.target.closest('[data-fav]'); if(fv){ const id=fv.dataset.fav; if(db.favorites.includes(id)) db.favorites=db.favorites.filter(x=>x!==id); else if(db.favorites.length>=5){ toast('Max 5 favorite firms.'); return; } else db.favorites.push(id); persist(); refreshAll(); if(state.modalFirmId===id) renderFirmPopup(); return; }
  const cm = e.target.closest('[data-compare]'); if(cm){ const id=cm.dataset.compare; if(state.compare.includes(id)) state.compare=state.compare.filter(x=>x!==id); else if(state.compare.length>=3){ toast('Max 3 firms in compare.'); return; } else state.compare.push(id); refreshAll(); if(state.modalFirmId===id) renderFirmPopup(); return; }
  const op = e.target.closest('[data-opage]'); if(op){ state.offerPage = +op.dataset.opage; renderOffersPanel(); return; }
  const fc = e.target.closest('.lf-chip'); if(fc && fc.closest('[data-fgroup]')){ const grp=fc.closest('[data-fgroup]').dataset.fgroup, val=fc.dataset.fval; fc.closest('[data-fgroup]').querySelectorAll('.lf-chip').forEach(b=>b.classList.toggle('active',b===fc)); if(grp==='steps')state.fSteps=val; if(grp==='rating')state.fRating=+val; if(grp==='instrument')state.fInstrument=val; if(grp==='platform')state.fPlatform=val; renderHomeWorkspace(); return; }
  const at = e.target.closest('[data-atab]'); if(at){ state.adminTab = at.dataset.atab; state.editId = null; renderAdmin(); return; }
  const ed = e.target.closest('[data-edit]'); if(ed){ state.editId = ed.dataset.edit; renderAdmin(); return; }
  const dl = e.target.closest('[data-del]'); if(dl){ state.pendingDeleteId = dl.dataset.del; openModal('Delete Record', `<p class="muted" style="margin-top:0">Remove this item from browser storage?</p><div style="display:flex;gap:8px"><button class="btn btn-danger" id="execDelBtn">Delete</button><button class="btn btn-quiet" data-close-modal="1">Cancel</button></div>`); return; }
  if(e.target.closest('[data-close-modal]')){ closeModal(); return; }
  if(e.target.id==='execDelBtn'&&state.pendingDeleteId){ const tid=state.pendingDeleteId; closeModal(); db[state.adminTab]=db[state.adminTab].filter(x=>x.id!==tid); persist(); refreshAll(); toast('Deleted'); return; }
  if(e.target.id==='cancelAdminEdit'){ state.editId=null; renderAdmin(); return; }
  if(e.target.id==='clearHistoryBtn'){ db.searchHistory=[]; persist(); renderSearchModalResults($('#searchModalInput')?.value||''); return; }
  if(e.target.id==='loginBtn'||e.target.id==='signupBtn'||e.target.id==='bonusBtn'||e.target.id==='mobLoginBtn'||e.target.id==='mobBonusLink'){
    $('#mobileMenuOverlay').classList.remove('open');
    openModal('Sign in to PropEdge Match', `<div class="auth-split">
      <div class="auth-lp-pane">
        <span class="mono" style="font-size:10px;color:var(--accent-hi)">LOYALTY POINTS</span>
        <h3 style="margin:0;font:800 20px var(--display)">Receive Loyalty Points</h3>
        <p class="muted" style="margin:0;font-size:12px">Earn points on eligible challenge purchases and community tasks.</p>
        <div class="auth-task-card"><span>Share a Verified Review</span><b class="gold mono">+200 LP</b></div>
        <div class="auth-task-card"><span>Complete Profile Setup</span><b class="gold mono">+150 LP</b></div>
        <div class="auth-task-card"><span>Share Funded Account</span><b class="gold mono">+500 LP</b></div>
      </div>
      <form id="authForm" class="form-grid" style="grid-template-columns:1fr;align-content:center">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:6px">
          <button type="button" class="btn btn-quiet" id="oauthDemoBtn"> Apple</button>
          <button type="button" class="btn btn-quiet" id="oauthGoogleBtn">G Google</button>
        </div>
        <div class="form-field"><label>Trader Name</label><input name="name" required placeholder="Alex Trader"></div>
        <div class="form-field"><label>Email address</label><input name="email" type="email" required placeholder="Enter your email address"></div>
        <div class="form-field"><label>Password</label><input name="password" type="password" required minlength="6" placeholder="••••••••"></div>
        <button class="btn btn-primary" type="submit" style="width:100%">Continue ▸</button>
      </form>
    </div>`);
    return;
  }
  const fq = e.target.closest('.faq-q'); if(fq){ fq.closest('.faq-item').classList.toggle('open'); return; }
  const vd = e.target.closest('[data-vid]'); if(vd){ openModal(vd.dataset.vid, `<div class="video-thumb" style="margin-bottom:14px"><span class="new-badge" style="align-self:flex-start">PROPEDGE TV</span><span class="play-badge">▶</span><b style="color:#fff">${esc(vd.dataset.vid)}</b></div><p class="muted" style="margin:0;font-size:13px">Video preview placeholder for demo presentation. Connect your YouTube or Vimeo embed URL here in production.</p>`); return; }
  if(e.target.id==='watchVideoBtn'){ openModal('FTMO Futures Challenge Explained (2026)', `<div class="video-thumb" style="margin-bottom:14px"><span class="new-badge" style="align-self:flex-start">FEATURED</span><span class="play-badge">▶</span><b style="color:#fff">FTMO Futures Challenge Explained (2026)</b></div><p class="muted" style="margin:0;font-size:13px">Full walkthrough of FTMO Futures rules, daily limits, and payout caps.</p>`); return; }
  if(['exploreCreateAccBtn','footBonusBtn','footCreateAccBtn'].includes(e.target.id)){ $('#bonusBtn').click(); return; }
  if(e.target.id==='footTransBtn'){ $('#transparencyBtn').click(); return; }
  if(['helpCenterBtn','footHelpBtn','footContactBtn','footContactCardBtn'].includes(e.target.id)){ openModal('Help Center & Contact', `<p class="muted" style="margin-top:0">Need help comparing firms or listing your prop firm? Send us a message below.</p><form id="contactDemoForm" class="form-grid" style="grid-template-columns:1fr"><div class="form-field"><label>Your Email</label><input type="email" required placeholder="you@example.com"></div><div class="form-field"><label>Message</label><textarea required placeholder="How can we help?"></textarea></div><button class="btn btn-primary" type="submit">Send Message</button></form>`); return; }
  if(e.target.id==='logoutBtn'){ db.user=null; persist(); updateChrome(); toast('Signed out'); return; }
});

$('#appsToggle').addEventListener('click', e => { e.stopPropagation(); $('#appsWrap').classList.toggle('open'); });
$('#openSearchModal').addEventListener('click', openSearchModal);
$('#themeToggle').addEventListener('click', () => { const n=document.documentElement.getAttribute('data-theme')==='light'?'dark':'light'; applyTheme(n); toast(n==='light'?'Light mode enabled':'Dark mode enabled'); });
$('#langSelect').addEventListener('change', e => toast('Language: ' + e.target.value));
$('#transparencyBtn').addEventListener('click', () => openModal('Transparency Statement', `<p class="muted" style="margin-top:0;line-height:1.7">PropEdge Match provides independent, verified prop firm comparisons across rules, spreads, payouts, and exclusive partner promo codes.</p><button class="btn btn-primary btn-sm" data-close-modal="1">Got it</button>`));
$('#offerPrev').addEventListener('click', () => { state.offerPage--; renderOffersPanel(); });
$('#offerNext').addEventListener('click', () => { state.offerPage++; renderOffersPanel(); });
$('#dismissTooltip').addEventListener('click', () => $('#newTooltip').classList.add('hidden'));
$('#closeLiveToast').addEventListener('click', () => $('#liveToast').classList.add('hidden'));
$('#viewAllFirmsBtn').addEventListener('click', () => { state.quick = 'all'; updateChrome(); renderHomeWorkspace(); });

$('#toggleSidebarBtn').addEventListener('click', () => {
  if(window.innerWidth <= 860){
    $('#mobileFiltersClone').innerHTML = $('#leftFilters').innerHTML;
    $('#mobileFiltersOverlay').classList.add('open');
  } else {
    state.sidebarOpen = !state.sidebarOpen;
    renderHomeWorkspace();
  }
});
function resetAllFilters(){
  state.fSteps='All'; state.fRating=0; state.fInstrument='All'; state.fPlatform='All'; state.fMaxFee=0;
  $('#sidebarMaxFee').value = '';
  $$('#leftFilters .lf-pills').forEach(g => g.querySelectorAll('.lf-chip').forEach((c,i)=>c.classList.toggle('active',i===0)));
  renderHomeWorkspace();
}
$('#resetLeftFilters').addEventListener('click', resetAllFilters);
$('#mobResetFilter').addEventListener('click', () => { resetAllFilters(); $('#mobileFiltersOverlay').classList.remove('open'); });
$('#mobApplyFilter').addEventListener('click', () => $('#mobileFiltersOverlay').classList.remove('open'));
$('#closeMobileFilters').addEventListener('click', () => $('#mobileFiltersOverlay').classList.remove('open'));
$('#openMobileMenu').addEventListener('click', () => $('#mobileMenuOverlay').classList.add('open'));
$('#closeMobileMenu').addEventListener('click', () => $('#mobileMenuOverlay').classList.remove('open'));
$('#sidebarMaxFee').addEventListener('input', e => { state.fMaxFee = Number(e.target.value)||0; renderHomeWorkspace(); });

['#chSearch','#chPlatform','#chSize','#chSteps','#chMaxFee'].forEach(id => $(id).addEventListener('input', renderChallengesPage));
['#calcAcc','#calcRet','#calcSplit'].forEach(id => $(id).addEventListener('input', renderCalculator));
$('#compareSelects').addEventListener('change', e => { const s=e.target.closest('[data-cslot]'); if(!s)return; const i=+s.dataset.cslot, id=s.value; if(!id)state.compare.splice(i,1); else { state.compare[i]=id; state.compare=[...new Set(state.compare.filter(Boolean))].slice(0,3); } refreshAll(); });
$('#clearCompareBtn').addEventListener('click', () => { state.compare=[]; refreshAll(); });
$('#dockClear').addEventListener('click', () => { state.compare=[]; refreshAll(); });
$('#compareFavsBtn').addEventListener('click', () => { state.compare=db.favorites.slice(0,3); showPage('compare'); });
$('#clearFavsBtn').addEventListener('click', () => { db.favorites=[]; persist(); refreshAll(); });
$('#writeReviewBtn').addEventListener('click', () => openModal('Write a Review', `<form id="reviewForm" class="form-grid"><div class="form-field"><label>Firm</label><select name="firmId">${db.firms.map(f=>`<option value="${esc(f.id)}">${esc(f.name)}</option>`).join('')}</select></div><div class="form-field"><label>Rating</label><select name="rating"><option value="5">5 Stars</option><option value="4">4 Stars</option><option value="3">3 Stars</option></select></div><div class="form-field"><label>Name</label><input name="name" required></div><div class="form-field wide"><label>Headline</label><input name="title" required></div><div class="form-field wide"><label>Review</label><textarea name="body" required minlength="12"></textarea></div><div class="form-field wide"><button class="btn btn-primary" type="submit">Publish Review</button></div></form>`));

document.addEventListener('input', e => {
  if(e.target.id === 'inlineOfferSearch'){ state.offerSearch = e.target.value; renderHomeWorkspace(); }
  if(e.target.id === 'revSlider'){ state.revMin = +e.target.value || 0; renderHomeWorkspace(); }
  if(e.target.id === 'toolSearchInput'){ state.toolSearch = e.target.value; renderOtherPages(); }
  if(e.target.id === 'rulesSearchInput'){ state.rulesSearch = e.target.value; renderOtherPages(); }
});
$('#modalBody').addEventListener('input', e => { if(e.target.id === 'searchModalInput') renderSearchModalResults(e.target.value); });
$('#modalBody').addEventListener('submit', e => {
  if(e.target.id === 'authForm'){ e.preventDefault(); const v=Object.fromEntries(new FormData(e.target).entries()); db.user={name:v.name.trim(),email:v.email,lp:200}; persist(); closeModal(); updateChrome(); toast('Welcome! +200 LP added'); }
  if(e.target.id === 'contactDemoForm'){ e.preventDefault(); closeModal(); toast('Message received! Our team will reply shortly.'); return; }
  if(e.target.id === 'reviewForm'){ e.preventDefault(); const v=Object.fromEntries(new FormData(e.target).entries()); db.reviews.unshift({id:'r'+Date.now(),firmId:v.firmId,name:v.name.trim(),rating:+v.rating,title:v.title.trim(),body:v.body.trim(),date:new Date().toISOString().slice(0,10),status:'Approved'}); persist(); closeModal(); refreshAll(); toast('Review published'); }
});
$('#adminFormWrap').addEventListener('submit', e => { if(e.target.id==='adminRecordForm'){ e.preventDefault(); saveAdmin(e.target); } });
$('#exportJsonBtn').addEventListener('click', () => { const b=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a'); a.href=u; a.download='propedge-match-data.json'; a.click(); URL.revokeObjectURL(u); toast('JSON exported'); });
$('#importJsonBtn').addEventListener('click', () => $('#importJsonFile').click());
$('#importJsonFile').addEventListener('change', e => { const f=e.target.files[0]; if(!f)return; const r=new FileReader(); r.onload=()=>{ try{ const x=JSON.parse(r.result); if(!Array.isArray(x.firms))throw 0; db={...db,...x}; persist(); refreshAll(); toast('Data imported'); }catch(err){ toast('Invalid JSON'); } }; r.readAsText(f); e.target.value=''; });
$('#homeNewsletterForm')?.addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Subscribed to PropEdge news & deals!'); });
$('#newsletterForm')?.addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Subscribed to PropEdge deals!'); });
$('#closeModalBtn').addEventListener('click', closeModal);
$('#modalWrap').addEventListener('click', e => { if(e.target===$('#modalWrap')) closeModal(); });
document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){ closeModal(); $('#appsWrap').classList.remove('open'); $('#mobileMenuOverlay').classList.remove('open'); $('#mobileFiltersOverlay').classList.remove('open'); }
  if(e.key === '/' && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){ e.preventDefault(); openSearchModal(); }
  if(e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a'){ $$('[data-page="admin"]').forEach(b=>b.classList.remove('hidden')); toast('Admin tab restored'); }
});
$('#clientDemoModeBtn')?.addEventListener('click', () => {
  $$('[data-page="admin"]').forEach(b => b.classList.add('hidden'));
  showPage('home');
  toast('Admin hidden for client demo (press Ctrl+Shift+A to restore)');
});

setInterval(() => {
  if($('#liveToast').classList.contains('hidden')) return;
  state.notifIdx = (state.notifIdx + 1) % LIVE_NOTIFS.length;
  const n = LIVE_NOTIFS[state.notifIdx];
  $('#liveToastLogo').className = `firm-logo sm ${n.tone}`;
  $('#liveToastLogo').textContent = n.code;
  $('#liveToastText').innerHTML = `A trader just purchased a <b>${n.size} challenge</b> from <b>${n.firm}</b> and saved <span class="hl">${n.saved}</span> using the code <b>${n.promo}</b>.`;
}, 14000);

$('#yearSpan').textContent = new Date().getFullYear();
let savedTheme = 'dark';
try{ savedTheme = localStorage.getItem(THEME_KEY) || 'dark'; }catch(e){}
applyTheme(savedTheme);
refreshAll();
/* Silent Client-Side Demo Protection + Domain/Offline Lock */
(function(){
  const host = String(window.location.hostname || '').toLowerCase();
  const proto = String(window.location.protocol || '').toLowerCase();
  const isAllowed = proto !== 'file:' && (host === 'mekhle.github.io' || host === 'localhost' || host === '127.0.0.1' || host === 'virendra-pcn' || host.endsWith('.local'));
  if(!isAllowed){
    document.documentElement.innerHTML = '<head><title>Demo</title></head><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#090a0f;color:#f8f9fc;font:600 18px system-ui,sans-serif">Thank you for viewing our demo!</body>';
    return;
  }
  document.addEventListener('contextmenu', function(e){
    e.preventDefault();
    return false;
  });
  document.addEventListener('dragstart', function(e){
    e.preventDefault();
    return false;
  });
  document.addEventListener('keydown', function(e){
    const key = String(e.key || '').toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    if(e.key === 'F12'){
      e.preventDefault();
      return false;
    }
    if(mod && (key === 's' || key === 'u' || key === 'p')){
      e.preventDefault();
      return false;
    }
    if(mod && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')){
      e.preventDefault();
      return false;
    }
    if(e.metaKey && e.altKey && (key === 'i' || key === 'u' || key === 'j')){
      e.preventDefault();
      return false;
    }
  });
})();