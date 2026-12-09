// Extracted from https://www.eternalrise-a.com/products — brand URLs & category mentions
// VERIFIED = appears in source site. No part-number/product SKU is invented.
const brands = [
  {id:'danfoss',name:'Danfoss',path:'danfoss',categories:['drives']},
  {id:'finder',name:'Finder',path:'finder',categories:['control-components']},
  {id:'fuji',name:'Fuji Electric',path:'fujielectric',categories:['drives','motion']},
  {id:'phoenix',name:'Phoenix Contact',path:'phoenixcontact',categories:['control-components','power']},
  {id:'lenze',name:'Lenze',path:'lenze',categories:['drives']},
  {id:'pilz',name:'Pilz',path:'pilz',categories:['safety']},
  {id:'mitsubishi',name:'Mitsubishi Electric',path:'mitsubishielectric',categories:['drives','control','control-components']},
  {id:'proface',name:'Pro-face',path:'pro-face',categories:['control']},
  {id:'schneider',name:'Schneider Electric',path:'schneider',categories:['drives','power']},
  {id:'yaskawa',name:'Yaskawa',path:'yaskawa',categories:['drives','motion']},
  {id:'abb',name:'ABB',path:'abb',categories:['power','control-components']},
  {id:'pfannenberg',name:'Pfannenberg',path:'pfannenberg',categories:['enclosure']},
  {id:'puls',name:'PULS',path:'puls',categories:['power']},
  {id:'contaclip',name:'Conta-Clip',path:'contaclip',categories:['connectivity']},
  {id:'wenglor',name:'Wenglor',path:'wenglor',categories:['sensors']},
  {id:'togi',name:'TOGI',path:'togi',categories:['connectivity']},
  {id:'pepperl',name:'Pepperl+Fuchs',path:'pepperlfuchs',categories:['sensors']},
  {id:'lapp',name:'LAPP',path:'lappkabel',categories:['connectivity']},
  {id:'omron',name:'Omron',path:'omron',categories:['control','sensors','power']},
  {id:'siemens',name:'Siemens',path:'siemens',categories:['control','power']},
  {id:'thaiyasaki',name:'Thai Yasaki',path:'thaiyasaki',categories:['connectivity']},
  {id:'flexicon',name:'Flexicon',path:'flexicon',categories:['connectivity']},
  {id:'emas',name:'EMAS',path:'emas',categories:['signaling']},
  {id:'tamco',name:'TAMCO',path:'tamco',categories:['enclosure']},
  {id:'patlite',name:'PATLITE',path:'patlite',categories:['signaling']},
];
// Categories are PROPOSED IA groupings based on existing content; confirm with company.
const categories = [
 {id:'drives',en:'Drives & Inverters',th:'ไดรฟ์และอินเวอร์เตอร์',desc:'Variable frequency drives & industrial motor control',symbol:'drive'},
 {id:'control',en:'PLC & HMI',th:'PLC และจอควบคุม',desc:'Programmable controllers & operator interfaces',symbol:'cpu'},
 {id:'motion',en:'Motion Control',th:'ระบบควบคุมการเคลื่อนที่',desc:'Servo motors and motion applications',symbol:'motion'},
 {id:'power',en:'Power & Distribution',th:'ระบบจ่ายและป้องกันไฟฟ้า',desc:'Circuit protection, distribution and power supply',symbol:'power'},
 {id:'sensors',en:'Sensors & Encoders',th:'เซนเซอร์และเอ็นโค้ดเดอร์',desc:'Detection, position and feedback devices',symbol:'sensor'},
 {id:'safety',en:'Machine Safety',th:'อุปกรณ์ความปลอดภัยเครื่องจักร',desc:'Safety relay, safety door and sensing',symbol:'shield'},
 {id:'control-components',en:'Control Components',th:'อุปกรณ์ควบคุมไฟฟ้า',desc:'Relays, contactors and control parts',symbol:'relay'},
 {id:'connectivity',en:'Electrical Connectivity',th:'การเชื่อมต่อและสายไฟ',desc:'Terminals, connectors, cables and conduit',symbol:'cable'},
 {id:'enclosure',en:'Enclosure & Cooling',th:'ตู้ควบคุมและระบายความร้อน',desc:'Enclosures, filters and cooling units',symbol:'cabinet'},
 {id:'signaling',en:'Industrial Signaling',th:'ระบบสัญญาณอุตสาหกรรม',desc:'Light towers, signal lights and alarms',symbol:'signal'}
];
const services = [
 {id:'automation',title:'Automation Control Systems',subtitle:'ออกแบบและปรับปรุงระบบอัตโนมัติ',description:'Consulting, control system design, hardware and software integration for industrial machinery.',tag:'Engineering'},
 {id:'plc',title:'PLC & HMI Engineering',subtitle:'ระบบควบคุมและจอแสดงผล',description:'Design and integration of PLC- and HMI-related production control systems.',tag:'Control'},
 {id:'retrofit',title:'Machine Retrofit',subtitle:'ปรับปรุงเครื่องจักรเดิม',description:'Assess control-system improvements for existing machines and production equipment.',tag:'Modernization'},
 {id:'panel',title:'Control Panel Design',subtitle:'ออกแบบตู้ควบคุมไฟฟ้า',description:'Control cabinet electrical design in line with specified project requirements.',tag:'Electrical'}
];
const originalSite = 'https://www.eternalrise-a.com';
const company = {en:'ETERNAL RISE AUTOMATION Co., Ltd.',th:'บริษัท อีเทอร์นอลไรส์ ออโตเมชั่น จำกัด',phone:'02-136-7992',fax:'02-136-7993',address:'854/20 ถนนหลวงแพ่ง แขวงทับยาว เขตลาดกระบัง กรุงเทพฯ 10520'};

window.ERA_DATA={brands,categories,services,originalSite,company};
