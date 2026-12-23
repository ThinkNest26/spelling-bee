/* Spelling Bee avatars — shared drawing code (same as the student website) */
(function(){
const SKINS={s1:'#FFE3C8',s2:'#F7CBA2',s3:'#E3AB7A',s4:'#C68A5A',s5:'#99623B',s6:'#6B4428'};
const HAIRC={black:'#2A2230',dbrown:'#4A2E1F',brown:'#7A4A2A',blonde:'#EBC76E',auburn:'#9C4A2A','hc-blue':'#4F8DF5','hc-purple':'#9B6BE0','hc-pink':'#F28DBB','hc-green':'#45BF7E','hc-silver':'#CBD2DC'};
const BGS={honey:'#FFE7A0',sky:'#CFE8FF',mint:'#D4F2DF',pink:'#FBD9E6',lilac:'#E6DDFB'};
const ANIMALS={
 bee:{name:'Bee',c:'#FFD54A',d:'#2A2230'},bunny:{name:'Bunny',c:'#FFFFFF',d:'#F7B6C8'},kitten:{name:'Kitten',c:'#FFB45C',d:'#E8893A'},
 panda:{name:'Panda',c:'#FFFFFF',d:'#2F2F3A'},bear:{name:'Bear',c:'#B97A4E',d:'#8A5634'},fox:{name:'Fox',c:'#FF8A3D',d:'#3A2A22'},
 puppy:{name:'Puppy',c:'#F3D9B1',d:'#9A6A43'},owl:{name:'Owl',c:'#A9805C',d:'#7A5636'},penguin:{name:'Penguin',c:'#2F3A56',d:'#2F3A56'},
 frog:{name:'Frog',c:'#7ED87E',d:'#4FAF59'},lion:{name:'Lion',c:'#FFCB57',d:'#E58A2E'},koala:{name:'Koala',c:'#B8C0CC',d:'#8C96A6'},
 unicorn:{name:'Unicorn',c:'#FFFFFF',d:'#F2A7D0'},
 zib:{name:'Alien Zib',c:'#9BE58A',d:'#5DBB63'},pip:{name:'Alien Pip',c:'#C9A7F5',d:'#9B6BE0'},blu:{name:'Alien Blu',c:'#8FD3F5',d:'#3FA3D8'}};
/* 🤪 silly characters (Dec 2026) */
const SILLY={gloop:{name:'Gloop the Monster',c:'#B388EB',d:'#7C4DCC'},toast:{name:'Toasty',c:'#F7D9A4',d:'#B97A3C'},avo:{name:'Avo the Avocado',c:'#7CB342',d:'#3E6B1F'},cupcake:{name:'Cupcake',c:'#F7D9A4',d:'#F48FB1'},
 spud:{name:'Spud the Potato',c:'#C9A26B',d:'#8B6B3E'},pina:{name:'Pineapple',c:'#FFCE3A',d:'#3E8E41'},boo:{name:'Boo the Ghost',c:'#FFFFFF',d:'#C9D3E6'},sloth:{name:'Sleepy Sloth',c:'#B59A7A',d:'#6B533D'},
 shark:{name:'Chomp the Shark',c:'#8FA9C4',d:'#5F7C99'},octo:{name:'Inky Octopus',c:'#F48FB1',d:'#E05D8F'},rexy:{name:'Rexy the Dino',c:'#5CC28B',d:'#2F8F5B'},robo:{name:'Robo',c:'#CBD5E1',d:'#64748B'},
 cactus:{name:'Spike the Cactus',c:'#6CC24A',d:'#3E8E2F'},llama:{name:'Lolly Llama',c:'#F5ECDD',d:'#C8A982'},pizza:{name:'Pizza Pal',c:'#FFD27A',d:'#E25555'}};
Object.assign(ANIMALS,SILLY);
const SILLY_NOSE=['sloth','llama','rexy'];
function sillyBack(k,c,d,O){
 if(k==='gloop')return `<path d="M38 36 Q28 14 40 6 Q40 20 50 30Z M82 36 Q92 14 80 6 Q80 20 70 30Z" fill="#FFF3C4" ${O}/>`;
 if(k==='pina')return `<path d="M60 30 L48 4 L58 18 L60 0 L64 18 L74 4 L66 30 Z M50 32 L34 12 L52 24Z M70 32 L86 12 L68 24Z" fill="${d}" ${O} stroke-linejoin="round"/>`;
 if(k==='shark')return `<path d="M50 32 L68 2 L76 32Z" fill="${d}" ${O} stroke-linejoin="round"/>`;
 if(k==='octo')return [[24,82,-1],[34,94,-1],[96,82,1],[86,94,1]].map(([x,y,s])=>`<path d="M${x} ${y-14} Q${x-10*s} ${y} ${x-4*s} ${y+10} Q${x+6*s} ${y+12} ${x+2*s} ${y+4}" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M${x} ${y-14} Q${x-10*s} ${y} ${x-4*s} ${y+10}" fill="none" stroke="#3B2F2F" stroke-width="1.6" opacity=".35"/>`).join('');
 if(k==='rexy')return [[34,36],[44,28],[56,24],[68,24],[80,28],[88,36]].map(([x,y])=>`<path d="M${x-7} ${y+6} L${x} ${y-10} L${x+7} ${y+6}Z" fill="#FFD54A" ${O} stroke-linejoin="round"/>`).join('');
 if(k==='robo')return `<path d="M60 28 V10" stroke="#3B2F2F" stroke-width="3"/><circle cx="60" cy="8" r="6" fill="#E25555" ${O}/><rect x="14" y="50" width="12" height="20" rx="3" fill="${d}" ${O}/><rect x="94" y="50" width="12" height="20" rx="3" fill="${d}" ${O}/>`;
 if(k==='cactus')return `<path d="M24 64 Q12 62 12 48 Q12 40 18 40 Q22 40 22 48 V58Z M96 60 Q108 58 108 44 Q108 36 102 36 Q98 36 98 44 V54Z" fill="${c}" ${O}/>`;
 if(k==='llama')return `<ellipse cx="38" cy="24" rx="7" ry="16" transform="rotate(-18 38 24)" fill="${c}" ${O}/><ellipse cx="82" cy="24" rx="7" ry="16" transform="rotate(18 82 24)" fill="${c}" ${O}/><ellipse cx="38" cy="26" rx="3" ry="10" transform="rotate(-18 38 26)" fill="#F4B6C2"/><ellipse cx="82" cy="26" rx="3" ry="10" transform="rotate(18 82 26)" fill="#F4B6C2"/>`;
 if(k==='boo')return `<path d="M24 60 Q8 64 12 78 Q20 70 28 72Z M96 60 Q112 64 108 78 Q100 70 92 72Z" fill="#fff" ${O}/>`;
 if(k==='spud')return `<path d="M58 28 Q56 14 64 10 Q62 20 70 22" fill="none" stroke="#3E8E41" stroke-width="3" stroke-linecap="round"/><ellipse cx="70" cy="18" rx="6" ry="3" transform="rotate(-30 70 18)" fill="#5DBB63"/>`;
 return ''}
function sillyFront(k,c,d,O){
 if(k==='gloop')return `<circle cx="60" cy="40" r="8" fill="#fff" ${O}/><circle cx="61" cy="41" r="4" fill="#2A2230"/><circle cx="62.5" cy="39" r="1.5" fill="#fff"/><circle cx="34" cy="52" r="3" fill="${d}"/><circle cx="88" cy="50" r="4" fill="${d}"/><circle cx="82" cy="80" r="3" fill="${d}"/><path d="M54 77 l2 5 l2 -5Z M62 77 l2 5 l2 -5Z" fill="#fff"/>`;
 if(k==='toast')return `<path d="M24 93 V54 Q14 26 40 24 Q60 14 80 24 Q106 26 96 54 V93Z" fill="${d}" ${O}/><path d="M30 88 V54 Q22 32 42 30 Q60 21 78 30 Q98 32 90 54 V88Z" fill="${c}"/><rect x="66" y="34" width="14" height="10" rx="2" fill="#FFE680" stroke="#E0B800" stroke-width="1.2" transform="rotate(-10 73 39)"/>`;
 if(k==='avo')return `<ellipse cx="60" cy="62" rx="28" ry="27" fill="#E6F0A3"/><path d="M60 29 Q70 14 82 18 Q74 28 60 29Z" fill="#5A8F2A"/>`;
 if(k==='cupcake')return `<path d="M22 54 Q18 30 40 26 Q50 10 66 16 Q90 14 96 34 Q102 44 98 54 Q86 46 74 52 Q60 44 48 52 Q34 46 22 54Z" fill="${d}" ${O}/><circle cx="64" cy="10" r="6" fill="#D62839" ${O}/><path d="M64 4 Q66 -2 72 -2" stroke="#3E8E41" stroke-width="2" fill="none"/>${[[36,40,'#60A5FA'],[50,30,'#FFD54A'],[74,30,'#34D399'],[86,40,'#fff'],[62,38,'#A78BFA']].map(([x,y,col])=>`<rect x="${x}" y="${y}" width="6" height="2.6" rx="1.3" fill="${col}" transform="rotate(${x%3*30-30} ${x} ${y})"/>`).join('')}`;
 if(k==='spud')return [[36,44,3],[84,52,2.5],[78,86,2],[40,84,2.4],[66,36,2]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${d}" opacity=".7"/>`).join('');
 if(k==='pina')return [[32,46],[88,46],[30,80],[90,80],[60,36],[44,90],[76,90]].map(([x,y])=>`<path d="M${x-4} ${y} l4 -4 l4 4 l-4 4z" fill="none" stroke="#C98A00" stroke-width="1.5"/>`).join('');
 if(k==='boo')return `<ellipse cx="60" cy="60" rx="36" ry="33" fill="#fff" opacity=".2"/><path d="M50 86 Q60 92 70 86" stroke="#C9D3E6" stroke-width="2" fill="none"/>`;
 if(k==='sloth')return `<ellipse cx="60" cy="64" rx="27" ry="23" fill="#EADBC4"/><ellipse cx="45" cy="62" rx="10" ry="6.5" transform="rotate(28 45 62)" fill="#A38665"/><ellipse cx="75" cy="62" rx="10" ry="6.5" transform="rotate(-28 75 62)" fill="#A38665"/><path d="M40 44 Q60 36 80 44" stroke="${d}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 if(k==='shark')return `<path d="M28 72 Q60 102 92 72 Q60 86 28 72Z" fill="#fff"/><path d="M48 80 l3 5 l3 -5 l3 5 l3 -5 l3 5 l3 -5 l3 5 l3 -5" fill="none" stroke="#fff" stroke-width="2"/><path d="M30 52 l4 -3 M30 58 l4 -3 M90 52 l-4 -3 M90 58 l-4 -3" stroke="${d}" stroke-width="2" stroke-linecap="round"/>`;
 if(k==='octo')return `<circle cx="40" cy="40" r="4" fill="${d}"/><circle cx="54" cy="34" r="3" fill="${d}"/><circle cx="80" cy="42" r="4.5" fill="${d}"/><circle cx="70" cy="32" r="2.5" fill="${d}"/>`;
 if(k==='rexy')return `<circle cx="54" cy="70" r="1.6" fill="#2A2230"/><circle cx="66" cy="70" r="1.6" fill="#2A2230"/><path d="M56 78 l2 4 l2 -4Z" fill="#fff"/>`;
 if(k==='robo')return `<rect x="24" y="28" width="72" height="64" rx="14" fill="${c}" ${O}/><rect x="32" y="48" width="56" height="26" rx="10" fill="#A5F3FC" stroke="#1F2333" stroke-width="2"/>${[[30,34],[90,34],[30,86],[90,86]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="${d}"/>`).join('')}<rect x="50" y="80" width="20" height="6" rx="2" fill="${d}"/>`;
 if(k==='cactus')return [[36,40],[48,32],[72,32],[84,40],[30,70],[90,68],[40,86],[80,86]].map(([x,y])=>`<path d="M${x} ${y} l-3 -3 M${x} ${y} l3 -3" stroke="#FFF8E1" stroke-width="1.5" stroke-linecap="round"/>`).join('')+`<circle cx="60" cy="26" r="7" fill="#F472B6" ${O}/><circle cx="60" cy="26" r="2.5" fill="#FFD54A"/>`;
 if(k==='llama')return [[42,30,9],[52,24,10],[64,23,10],[76,28,9],[60,32,9]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFF8EE" ${O}/>`).join('')+`<ellipse cx="60" cy="74" rx="14" ry="10" fill="#FFF8EE"/>`;
 if(k==='pizza')return `<path d="M22 50 Q60 14 98 50" stroke="#D29B4F" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M22 50 Q60 14 98 50" stroke="#3B2F2F" stroke-width="1.5" fill="none" opacity=".4"/>${[[34,72],[86,70],[60,42],[42,48]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.5" fill="${d}"/><circle cx="${x-1.5}" cy="${y-1.5}" r="1.2" fill="#fff" opacity=".5"/>`).join('')}<path d="M80 90 Q82 100 78 104" stroke="#FFD27A" stroke-width="5" stroke-linecap="round" fill="none"/>`;
 return ''}

const PEOPLE={
 princess:{name:'Princess',hair:'wavy',hc:'brown',skin:'s2'},snowpr:{name:'Snow princess',hair:'long',hc:'dbrown',skin:'s1'},
 fairy:{name:'Fairy',hair:'bob',hc:'blonde',skin:'s3'},mermaid:{name:'Mermaid',hair:'vlong',hc:'dbrown',skin:'s4'},
 ballerina:{name:'Ballerina',hair:'bun',hc:'black',skin:'s5'},prince:{name:'Prince',hair:'short',hc:'black',skin:'s3'},
 knight:{name:'Knight',hair:'short',hc:'brown',skin:'s2'},pirate:{name:'Pirate captain',hair:'curly',hc:'dbrown',skin:'s4'},
 astro:{name:'Astronaut',hair:'short',hc:'black',skin:'s6'}};
const AV_DEFAULT={char:'bee',bg:'honey',skin:'',hairc:'',eyes:'big',mouth:'smile',blush:'yes',top:'none',hat:'none',acc:'none',back:'none',pet:'none',medal:'none'};
const AV_PARTS=[
 {k:'char',tab:'char',label:'Choose your character',opts:[...Object.keys(ANIMALS).map(id=>({id,name:ANIMALS[id].name})),...Object.keys(PEOPLE).map(id=>({id,name:PEOPLE[id].name}))]},
 {k:'skin',tab:'look',label:'Skin',people:1,opts:Object.keys(SKINS).map(id=>({id}))},
 {k:'hairc',tab:'look',label:'Hair colour',people:1,opts:[{id:'black'},{id:'dbrown'},{id:'brown'},{id:'blonde'},{id:'auburn'},{id:'hc-blue',name:'Blue',price:20},{id:'hc-purple',name:'Purple',price:20},{id:'hc-pink',name:'Pink',price:20},{id:'hc-green',name:'Green',price:30},{id:'hc-silver',name:'Silver',price:40}]},
 {k:'eyes',tab:'look',label:'Eyes',opts:[{id:'big',name:'Sparkly'},{id:'happy',name:'Happy'},{id:'wink',name:'Wink'}]},
 {k:'mouth',tab:'look',label:'Smile',opts:[{id:'smile',name:'Smile'},{id:'open',name:'Big smile'}]},
 {k:'blush',tab:'look',label:'Rosy cheeks',opts:[{id:'yes',name:'Yes'},{id:'no',name:'No'}]},
 {k:'top',tab:'clothes',label:'Clothes',opts:[{id:'none',name:'My outfit'},{id:'tee-honey',name:'Honey tee'},{id:'tee-blue',name:'Blue tee'},{id:'tee-green',name:'Green tee'},{id:'tee-red',name:'Red tee'},
   {id:'top-stripes',name:'Stripy top',price:10},{id:'top-hoodie',name:'Hoodie',price:15},{id:'top-school',name:'School jumper',price:15},{id:'top-football',name:'Football kit',price:20},{id:'top-dress',name:'Party dress',price:20},{id:'top-labcoat',name:'Lab coat',price:30},{id:'top-superhero',name:'Super suit',price:30},
   {id:'top-gown',name:'Ball gown',price:40},{id:'top-prince',name:'Prince jacket',price:40},{id:'top-cloak',name:'Winter cloak',price:45},{id:'top-armour',name:'Knight armour',price:50}]},
 {k:'hat',tab:'hats',label:'Hats & crowns',opts:[{id:'none',name:'None'},{id:'hijab-pink',name:'Pink hijab',people:1},{id:'hijab-navy',name:'Navy hijab',people:1},{id:'hijab-lilac',name:'Lilac hijab',people:1},{id:'hijab-cream',name:'Cream hijab',people:1},{id:'hat-bow',name:'Hair bow',price:20},{id:'hat-cap',name:'Cap',price:25},{id:'hat-beanie',name:'Beanie',price:25},{id:'hat-party',name:'Party hat',price:30},{id:'hat-chef',name:'Chef hat',price:35},{id:'hat-tiara',name:'Tiara',price:40},{id:'hat-pirate',name:'Pirate hat',price:40},{id:'hat-explorer',name:'Explorer hat',price:40},{id:'hat-wizard',name:'Wizard hat',price:50},{id:'hat-helmet',name:'Knight helmet',price:60},{id:'hat-flowers',name:'Flower crown',price:0,need:'secure20'},{id:'hat-crown',name:'Golden crown',price:300}]},
 {k:'acc',tab:'extras',label:'Things to hold & wear',opts:[{id:'none',name:'None'},{id:'acc-glasses',name:'Glasses',price:30},{id:'acc-bowtie',name:'Bow tie',price:30},{id:'acc-necklace',name:'Pearl necklace',price:35},{id:'acc-sunglasses',name:'Sunglasses',price:40},{id:'acc-backpack',name:'Backpack',price:45},{id:'acc-wand',name:'Magic wand',price:50},{id:'acc-sword',name:'Sword',price:50},{id:'acc-shield',name:'Shield',price:50},{id:'acc-headphones',name:'Headphones',price:50},{id:'acc-pencil',name:'Magic pencil',price:60}]},
 {k:'back',tab:'extras',label:'Special',opts:[{id:'none',name:'None'},{id:'back-cape',name:'Royal cape',price:80},{id:'back-fairy',name:'Fairy wings',price:120},{id:'back-wings',name:'Bee wings',price:150},{id:'back-jetpack',name:'Honey jet-pack',price:150}]},
 {k:'pet',tab:'extras',label:'Pets',opts:[{id:'none',name:'None'},{id:'pet-bee',name:'Pet bee',price:100},{id:'pet-cat',name:'Pet kitten',price:120}]},
 {k:'medal',tab:'extras',label:'Medals',opts:[{id:'none',name:'None'},{id:'medal-trophy',name:'Race trophy',price:0,need:'race1'},{id:'medal-champ',name:'Champion medal',price:250}]},
 {k:'bg',tab:'bg',label:'Background',opts:[{id:'honey'},{id:'sky'},{id:'mint'},{id:'pink'},{id:'lilac'},{id:'bg-garden',name:'Garden',price:60},{id:'bg-castle',name:'Castle',price:60},{id:'bg-beach',name:'Beach',price:60},{id:'bg-space',name:'Space',price:60},{id:'bg-library',name:'Library',price:60}]}];
const AV_TABS=[['new','🆕 New!'],['char','🐾 Character'],['look','😊 Look'],['clothes','👕 Clothes'],['hats','👑 Hats'],['extras','✨ Extras'],['bg','🖼️ Background']];
const NEEDS={secure20:'Unlock by making 20 words secure 🔵',race1:'Unlock by winning a race against a friend 🏆'};
function avOpt(id){for(const p of AV_PARTS){const o=p.opts.find(o=>o.id===id);if(o)return Object.assign({k:p.k},o)}return null}
function isShopItem(id){const o=avOpt(id);return !!o&&(o.price>0||!!o.need)}
function avOf(a){const r=Object.assign({},AV_DEFAULT,(a&&typeof a==='object')?a:{});if(!ANIMALS[r.char]&&!PEOPLE[r.char])r.char='bee';return r}
const OL='stroke="#3B2F2F" stroke-width="2.2"';
function faceKit(a,kind,eyeY,ex1,ex2,my){let o='';const pandaE=kind==='panda';
 if(a.eyes==='happy')o+=`<path d="M${ex1-6} ${eyeY+2} Q${ex1} ${eyeY-6} ${ex1+6} ${eyeY+2} M${ex2-6} ${eyeY+2} Q${ex2} ${eyeY-6} ${ex2+6} ${eyeY+2}" fill="none" stroke="${pandaE?'#fff':'#2A2230'}" stroke-width="3.5" stroke-linecap="round"/>`;
 else if(a.eyes==='wink')o+=`<ellipse cx="${ex1}" cy="${eyeY}" rx="5.5" ry="6.5" fill="#2A2230"/><circle cx="${ex1+2}" cy="${eyeY-2.5}" r="2.2" fill="#fff"/><path d="M${ex2-6} ${eyeY} Q${ex2} ${eyeY+5} ${ex2+6} ${eyeY}" fill="none" stroke="${pandaE?'#fff':'#2A2230'}" stroke-width="3.5" stroke-linecap="round"/>`;
 else o+=[ex1,ex2].map(x=>`<ellipse cx="${x}" cy="${eyeY}" rx="5.5" ry="6.5" fill="#2A2230"${pandaE?' stroke="#fff" stroke-width="1.5"':''}/><circle cx="${x+2}" cy="${eyeY-2.5}" r="2.4" fill="#fff"/><circle cx="${x-2}" cy="${eyeY+2.5}" r="1" fill="#fff"/>`).join('');
 const beak=kind==='owl'||kind==='penguin';
 if(beak)o+=`<path d="M55 68 L65 68 L60 76 Z" fill="#FFA62B" stroke="#3B2F2F" stroke-width="1.5" stroke-linejoin="round"/>`;
 else if(ANIMALS[kind]&&!['koala','zib','pip','blu'].includes(kind)&&(!SILLY[kind]||SILLY_NOSE.includes(kind)))o+=`<ellipse cx="60" cy="${my-4}" rx="4" ry="3" fill="${['bunny','kitten','unicorn'].includes(kind)?'#F48FA8':'#3B2F2F'}"/>`;
 if(!beak){if(a.mouth==='open')o+=`<path d="M53 ${my} Q60 ${my+10} 67 ${my} Z" fill="#B23A48"/><path d="M56 ${my+4} Q60 ${my+8} 64 ${my+4}" fill="#F48FA8"/>`;
  else o+=PEOPLE[kind]?`<path d="M54 ${my} Q60 ${my+6} 66 ${my}" fill="none" stroke="#7A2E3A" stroke-width="2.6" stroke-linecap="round"/>`:`<path d="M53 ${my} Q56.5 ${my+4} 60 ${my} Q63.5 ${my+4} 67 ${my}" fill="none" stroke="#3B2F2F" stroke-width="2.4" stroke-linecap="round"/>`}
 if(kind==='kitten')o+=`<path d="M28 68 H40 M28 74 H40 M80 68 H92 M80 74 H92" stroke="#3B2F2F" stroke-width="1.6" stroke-linecap="round"/>`;
 if(a.blush!=='no'){const by=kind==='frog'?62:PEOPLE[kind]?70:72,bx=kind==='frog'?34:PEOPLE[kind]?38:36;o+=`<ellipse cx="${bx}" cy="${by}" rx="6" ry="3.5" fill="#FF8FA3" opacity=".55"/><ellipse cx="${120-bx}" cy="${by}" rx="6" ry="3.5" fill="#FF8FA3" opacity=".55"/>`}
 return o}
function animalHead(kind,a){const A=ANIMALS[kind],c=A.c,d=A.d;let o='';
 if(kind==='bunny')o+=`<ellipse cx="44" cy="22" rx="9" ry="22" fill="${c}" ${OL}/><ellipse cx="76" cy="22" rx="9" ry="22" fill="${c}" ${OL}/><ellipse cx="44" cy="24" rx="4.5" ry="15" fill="${d}"/><ellipse cx="76" cy="24" rx="4.5" ry="15" fill="${d}"/>`;
 if(kind==='kitten'||kind==='fox')o+=`<path d="M30 46 L34 14 L54 32 Z" fill="${c}" ${OL} stroke-linejoin="round"/><path d="M90 46 L86 14 L66 32 Z" fill="${c}" ${OL} stroke-linejoin="round"/><path d="M36 38 L37 22 L48 32 Z" fill="${kind==='fox'?d:'#FFC9D6'}"/><path d="M84 38 L83 22 L72 32 Z" fill="${kind==='fox'?d:'#FFC9D6'}"/>`;
 if(kind==='panda'||kind==='bear')o+=`<circle cx="34" cy="30" r="12" fill="${d}" ${OL}/><circle cx="86" cy="30" r="12" fill="${d}" ${OL}/>${kind==='bear'?`<circle cx="34" cy="30" r="6" fill="#E9B98F"/><circle cx="86" cy="30" r="6" fill="#E9B98F"/>`:''}`;
 if(kind==='koala')o+=`<circle cx="28" cy="38" r="16" fill="${c}" ${OL}/><circle cx="92" cy="38" r="16" fill="${c}" ${OL}/><circle cx="28" cy="38" r="9" fill="#F3E6EC"/><circle cx="92" cy="38" r="9" fill="#F3E6EC"/>`;
 if(kind==='lion'){o+=[...Array(14)].map((_,i)=>{const t=i/14*Math.PI*2;return `<circle cx="${(60+Math.cos(t)*36).toFixed(1)}" cy="${(58+Math.sin(t)*36).toFixed(1)}" r="13" fill="${d}"/>`}).join('');o+=`<circle cx="38" cy="32" r="7" fill="${c}" ${OL}/><circle cx="82" cy="32" r="7" fill="${c}" ${OL}/>`}
 if(kind==='bee')o+=`<path d="M48 30 Q42 12 34 10" fill="none" stroke="${d}" stroke-width="3" stroke-linecap="round"/><path d="M72 30 Q78 12 86 10" fill="none" stroke="${d}" stroke-width="3" stroke-linecap="round"/><circle cx="34" cy="10" r="5" fill="${d}"/><circle cx="86" cy="10" r="5" fill="${d}"/>`;
 if(kind==='owl')o+=`<path d="M30 40 L32 16 L48 30 Z" fill="${d}" ${OL} stroke-linejoin="round"/><path d="M90 40 L88 16 L72 30 Z" fill="${d}" ${OL} stroke-linejoin="round"/>`;
 if(kind==='frog')o+=`<circle cx="42" cy="34" r="14" fill="${c}" ${OL}/><circle cx="78" cy="34" r="14" fill="${c}" ${OL}/>`;
 if(kind==='unicorn')o+=`<path d="M36 40 L38 18 L52 30 Z" fill="${c}" ${OL} stroke-linejoin="round"/><path d="M84 40 L82 18 L68 30 Z" fill="${c}" ${OL} stroke-linejoin="round"/>`;
 if(kind==='zib')o+=`<path d="M46 32 L40 10" stroke="#3B2F2F" stroke-width="2.5"/><path d="M74 32 L80 10" stroke="#3B2F2F" stroke-width="2.5"/><circle cx="40" cy="9" r="6" fill="#FFD54A" ${OL}/><circle cx="80" cy="9" r="6" fill="#FFD54A" ${OL}/>`;
 if(kind==='pip')o+=`${[[40,30,-25],[60,22,0],[80,30,25]].map(([x,y,r])=>`<path d="M${x-6} ${y+8} Q${x} ${y-14} ${x+6} ${y+8}Z" fill="${d}" ${OL} transform="rotate(${r} ${x} ${y})"/>`).join('')}`;
 if(kind==='blu')o+=`<ellipse cx="22" cy="58" rx="12" ry="7" transform="rotate(-20 22 58)" fill="${c}" ${OL}/><ellipse cx="98" cy="58" rx="12" ry="7" transform="rotate(20 98 58)" fill="${c}" ${OL}/><path d="M60 28 Q54 14 62 10 Q60 18 68 20 Q62 22 60 28Z" fill="${d}" ${OL}/>`;
 o+=sillyBack(kind,c,d,OL);
 o+=`<ellipse cx="60" cy="60" rx="36" ry="33" fill="${c}" ${OL}/>`;
 o+=sillyFront(kind,c,d,OL);
 if(kind==='zib')o+=`<circle cx="40" cy="44" r="3" fill="${d}"/><circle cx="82" cy="48" r="4" fill="${d}"/><circle cx="76" cy="38" r="2.5" fill="${d}"/>`;
 if(kind==='pip')o+=`<circle cx="36" cy="50" r="3.5" fill="#fff" opacity=".6"/><circle cx="84" cy="46" r="2.5" fill="#fff" opacity=".6"/>`;
 if(kind==='blu')o+=`<path d="M40 44 l1.5 3 3 .5 -2.2 2 .5 3 -2.8 -1.5 -2.8 1.5 .5 -3 -2.2 -2 3 -.5z" fill="#fff" opacity=".7"/>`;
 if(kind==='unicorn')o+=`<path d="M54 30 L60 2 L66 30 Z" fill="#FFD54A" ${OL} stroke-linejoin="round"/><path d="M56 22 L64 18 M57 14 L63 11" stroke="#E0A800" stroke-width="2"/><path d="M30 44 Q36 24 56 30 Q44 34 42 50 Q36 44 30 44Z" fill="#F2A7D0" ${OL}/><path d="M24 54 Q24 40 34 40 Q30 50 34 60 Q26 60 24 54Z" fill="#C7A7F0" ${OL}/>`;
 if(kind==='panda')o+=`<ellipse cx="46" cy="60" rx="10" ry="12" transform="rotate(-20 46 60)" fill="${d}"/><ellipse cx="74" cy="60" rx="10" ry="12" transform="rotate(20 74 60)" fill="${d}"/>`;
 if(kind==='fox')o+=`<path d="M26 66 Q40 92 60 78 Q80 92 94 66 Q78 76 60 70 Q42 76 26 66Z" fill="#fff"/>`;
 if(kind==='bear'||kind==='puppy')o+=`<ellipse cx="60" cy="74" rx="15" ry="11" fill="${kind==='bear'?'#E9B98F':'#FFF4E2'}"/>`;
 if(kind==='puppy')o+=`<path d="M28 44 Q14 50 18 76 Q26 82 32 70 Z" fill="${d}" ${OL}/><path d="M92 44 Q106 50 102 76 Q94 82 88 70 Z" fill="${d}" ${OL}/>`;
 if(kind==='penguin')o+=`<path d="M60 44 Q72 32 84 48 Q92 66 80 82 Q60 96 40 82 Q28 66 36 48 Q48 32 60 44Z" fill="#fff"/>`;
 if(kind==='owl')o+=`<circle cx="46" cy="60" r="13" fill="#F6E7CF"/><circle cx="74" cy="60" r="13" fill="#F6E7CF"/>`;
 if(kind==='koala')o+=`<ellipse cx="60" cy="70" rx="8" ry="11" fill="#4A4458"/>`;
 const fr=kind==='frog';o+=faceKit(a,kind,fr?36:60,fr?42:46,fr?78:74,fr?66:72);return o}
function hairBack(st,hc){if(st==='wavy')return `<path d="M26 56 C22 30 98 30 94 56 L98 100 Q90 108 84 100 Q78 110 70 100 L50 100 Q42 110 36 100 Q30 108 22 100 Z" fill="${hc}" ${OL}/>`;
 if(st==='long')return `<path d="M27 56 C24 28 96 28 93 56 L96 104 H24 Z" fill="${hc}" ${OL}/>`;
 if(st==='vlong')return `<path d="M26 56 C22 28 98 28 94 56 Q100 90 92 124 H28 Q20 90 26 56Z" fill="${hc}" ${OL}/>`;
 if(st==='bob')return `<path d="M27 58 C24 28 96 28 93 58 L94 84 Q60 92 26 84 Z" fill="${hc}" ${OL}/>`;
 if(st==='bun')return `<circle cx="60" cy="22" r="13" fill="${hc}" ${OL}/>`;
 if(st==='curly')return [[30,48],[34,34],[46,26],[60,23],[74,26],[86,34],[90,48]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="${hc}" ${OL}/>`).join('');
 return ''}
function hairFront(st,hc){if(st==='curly')return [[38,36],[50,30],[62,29],[74,31],[84,38]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${hc}"/>`).join('');
 if(st==='short')return `<path d="M29 56 C26 26 94 26 91 56 C86 42 76 38 62 40 C54 34 40 38 29 56Z" fill="${hc}" ${OL}/>`;
 return `<path d="M28 58 C26 26 94 26 92 58 C88 44 80 40 72 42 Q66 34 58 42 Q46 38 40 44 C34 46 30 52 28 58Z" fill="${hc}" ${OL}/>`}
const HIJABS={'hijab-pink':'#F4A6C4','hijab-navy':'#2E4A86','hijab-lilac':'#B9A2E8','hijab-cream':'#F3E6CC'};
function personHead(kind,a){const P=PEOPLE[kind];const skin=SKINS[a.skin]||SKINS[P.skin],hc=HAIRC[a.hairc]||HAIRC[P.hc];let o='';const hj=HIJABS[a.hat];
 if(hj)o+=`<path d="M22 62 C20 20 100 20 98 62 Q102 96 90 110 H30 Q18 96 22 62Z" fill="${hj}" ${OL}/>`;
 else{o+=hairBack(P.hair,hc);o+=`<ellipse cx="29" cy="62" rx="5" ry="7" fill="${skin}" ${OL}/><ellipse cx="91" cy="62" rx="5" ry="7" fill="${skin}" ${OL}/>`}
 o+=`<ellipse cx="60" cy="60" rx="31" ry="30" fill="${skin}" ${OL}/>`;
 if(hj)o+=`<path d="M29 62 C27 28 93 28 91 62 C88 44 76 37 60 37 C44 37 32 44 29 62Z" fill="${hj}" ${OL}/><path d="M34 46 C42 36 78 36 86 46" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2"/>`;
 else o+=hairFront(P.hair,hc);
 o+=faceKit(a,kind,62,47,73,73);
 if(a.hat==='none'){
  if(kind==='princess')o+=`<path d="M44 34 L46 22 L52 29 L60 18 L68 29 L74 22 L76 34 Z" fill="#FFD54A" ${OL} stroke-linejoin="round"/><circle cx="60" cy="27" r="2.5" fill="#F472B6"/>`;
  if(kind==='snowpr')o+=`<path d="M40 36 Q60 26 80 36" fill="none" stroke="#9CC9F0" stroke-width="4"/>${[[48,30],[60,24],[72,30]].map(([x,y])=>`<g transform="translate(${x} ${y})" stroke="#7FB3F5" stroke-width="2" stroke-linecap="round"><path d="M0 -6 V6 M-5 -3 L5 3 M-5 3 L5 -3"/></g>`).join('')}`;
  if(kind==='fairy')o+=`<g transform="translate(80 34)"><circle cx="0" cy="-6" r="5" fill="#F9A8D4"/><circle cx="6" cy="0" r="5" fill="#F9A8D4"/><circle cx="0" cy="6" r="5" fill="#F9A8D4"/><circle cx="-6" cy="0" r="5" fill="#F9A8D4"/><circle r="3.5" fill="#FFD54A"/></g>`;
  if(kind==='mermaid')o+=`<path d="M80 30 l2.5 5.5 6 .5 -4.5 4 1.5 6 -5.5 -3 -5.5 3 1.5 -6 -4.5 -4 6 -.5z" fill="#FF9F7A" stroke="#E0784F" stroke-width="1.2"/>`;
  if(kind==='ballerina')o+=`<path d="M48 22 Q60 30 72 22" fill="none" stroke="#F9A8D4" stroke-width="4" stroke-linecap="round"/>`;
  if(kind==='prince')o+=`<path d="M46 34 L46 22 L53 28 L60 18 L67 28 L74 22 L74 34 Z" fill="#FFD54A" ${OL} stroke-linejoin="round"/><circle cx="60" cy="29" r="2.5" fill="#3D7DD8"/>`;
  if(kind==='pirate')o+=`<path d="M28 46 C30 22 90 22 92 46 Z" fill="#D62839" ${OL}/>${[[40,36],[56,30],[72,32],[84,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('')}<path d="M90 42 l10 4 -6 6 Z" fill="#D62839" ${OL}/>`;
 }
 return o}
/* ===== 🛍️ NEW Bee Shop items (Dec 2026): bought through sb_shop_buy2 ===== */
const AVX_NEW={
 top:[{id:'top-basket',name:'Basketball jersey',price:20},{id:'top-hawaii',name:'Holiday shirt',price:25},{id:'top-doctor',name:'Doctor scrubs',price:30},{id:'top-snowjumper',name:'Snowflake jumper',price:30},{id:'top-tux',name:'Tuxedo',price:35},{id:'top-tutu',name:'Ballet tutu',price:35},
  {id:'top-pirate',name:'Pirate top',price:40},{id:'top-fairy',name:'Fairy dress',price:40},{id:'top-ninja',name:'Ninja suit',price:45},{id:'top-mermaid',name:'Mermaid scales',price:45},{id:'top-dino',name:'Dino hoodie',price:50},{id:'top-galaxy',name:'Galaxy hoodie',price:55},{id:'top-space',name:'Space suit',price:60},{id:'top-gold',name:'Golden suit',price:150}],
 hat:[{id:'hat-headband',name:'Sports headband',price:20},{id:'hat-earmuffs',name:'Earmuffs',price:30},{id:'hat-bunny',name:'Bunny ears',price:35},{id:'hat-catears',name:'Cat ears',price:35},{id:'hat-cowboy',name:'Cowboy hat',price:40},{id:'hat-propeller',name:'Propeller cap',price:45},{id:'hat-tophat',name:'Top hat',price:50},{id:'hat-viking',name:'Viking helmet',price:55},{id:'hat-grad',name:'Graduation cap',price:60},{id:'hat-diamond',name:'Diamond crown',price:500}],
 acc:[{id:'acc-scarf',name:'Cosy scarf',price:30},{id:'acc-book',name:'Storybook',price:30},{id:'acc-icecream',name:'Ice cream',price:30},{id:'acc-balloon',name:'Balloon',price:35},{id:'acc-football',name:'Football',price:35},{id:'acc-paintbrush',name:'Paintbrush',price:40},{id:'acc-mic',name:'Microphone',price:45},{id:'acc-camera',name:'Camera',price:50},{id:'acc-laser',name:'Laser sword',price:60},{id:'acc-guitar',name:'Guitar',price:70},{id:'acc-dictionary',name:'Golden dictionary',price:80}],
 back:[{id:'back-butterfly',name:'Butterfly wings',price:130},{id:'back-bat',name:'Bat wings',price:140},{id:'back-ice',name:'Ice wings',price:160},{id:'back-dragon',name:'Dragon wings',price:180},{id:'back-rocket',name:'Rocket boosters',price:200},{id:'back-phoenix',name:'Fire wings',price:250}],
 pet:[{id:'pet-butterfly',name:'Pet butterfly',price:80},{id:'pet-fish',name:'Goldfish bowl',price:90},{id:'pet-puppy',name:'Pet puppy',price:120},{id:'pet-bunny',name:'Pet bunny',price:120},{id:'pet-owl',name:'Pet owl',price:130},{id:'pet-penguin',name:'Pet penguin',price:150},{id:'pet-robot',name:'Robot buddy',price:200},{id:'pet-dino',name:'Baby dino',price:220},{id:'pet-unicorn',name:'Baby unicorn',price:250},{id:'pet-dragon',name:'Baby dragon',price:300}],
 medal:[{id:'medal-star',name:'Star badge',price:100},{id:'medal-bee',name:'Super Speller badge',price:150},{id:'medal-diamond',name:'Diamond medal',price:400}],
 bg:[{id:'bg-snow',name:'Snowy hills',price:60},{id:'bg-jungle',name:'Jungle',price:60},{id:'bg-desert',name:'Desert dunes',price:60},{id:'bg-ocean',name:'Under the sea',price:70},{id:'bg-city',name:'City lights',price:70},{id:'bg-stadium',name:'Stadium',price:70},{id:'bg-candy',name:'Candy land',price:80},{id:'bg-volcano',name:'Volcano',price:80},{id:'bg-aurora',name:'Northern lights',price:90}]};
AV_PARTS.forEach(p=>{if(p.k==='char')p.opts.forEach(o=>{if(SILLY[o.id])o.n=1})});
AV_PARTS.forEach(p=>{const add=AVX_NEW[p.k];if(add)add.forEach(o=>{if(!p.opts.some(x=>x.id===o.id))p.opts.push(Object.assign({n:1},o))})});
function isNewItem(id){const o=avOpt(id);return !!(o&&o.n)}
const L2='stroke="#3B2F2F" stroke-width="1.6"';
function BGX(b){
 if(b==='bg-snow')return `<rect width="120" height="120" fill="#BFD9F2"/>${[[14,18],[40,10],[70,22],[100,12],[26,44],[90,40],[58,50]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('')}<path d="M0 86 Q30 66 60 84 T120 76 V120 H0Z" fill="#fff"/><path d="M0 100 Q40 88 80 100 T120 96 V120 H0Z" fill="#E8F2FC"/>`;
 if(b==='bg-jungle')return `<rect width="120" height="120" fill="#B8E6A8"/>${[[0,30,'#2F8F4E'],[100,20,'#3BA55C'],[-8,80,'#3BA55C'],[104,78,'#2F8F4E']].map(([x,y,c])=>`<ellipse cx="${x+10}" cy="${y}" rx="22" ry="9" transform="rotate(-30 ${x+10} ${y})" fill="${c}"/><ellipse cx="${x+10}" cy="${y+14}" rx="20" ry="8" transform="rotate(25 ${x+10} ${y+14})" fill="${c}"/>`).join('')}<path d="M10 0 Q16 30 12 60" stroke="#6B8E23" stroke-width="3" fill="none"/><path d="M110 0 Q104 26 108 50" stroke="#6B8E23" stroke-width="3" fill="none"/>`;
 if(b==='bg-desert')return `<rect width="120" height="120" fill="#FBD38D"/><circle cx="96" cy="24" r="11" fill="#FFF3B0"/><path d="M0 78 Q30 60 64 76 T120 70 V120 H0Z" fill="#F0B35B"/><path d="M0 96 Q44 80 90 96 T120 94 V120 H0Z" fill="#E09A45"/><path d="M16 74 v-14 M16 66 h-5 v-5 M16 64 h5 v-6" stroke="#3E8E41" stroke-width="3" stroke-linecap="round" fill="none"/>`;
 if(b==='bg-ocean')return `<rect width="120" height="120" fill="#2E8BC0"/><rect width="120" height="40" fill="#4FB3E8"/>${[[14,30,3],[20,18,2],[100,40,3],[106,26,2],[94,14,1.6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#DFF4FF" stroke-width="1.2"/>`).join('')}<rect y="104" width="120" height="16" fill="#F4D79B"/><path d="M10 104 q-4 -14 2 -24 q-2 12 4 24 M106 104 q4 -16 -2 -26 q4 12 -4 26" stroke="#2F9E6E" stroke-width="3" fill="none"/><path d="M96 60 q8 -6 14 0 q-6 6 -14 0 l-5 -4 v8 z" fill="#FB923C"/>`;
 if(b==='bg-city')return `<rect width="120" height="120" fill="#1E2A5A"/><circle cx="98" cy="18" r="8" fill="#FFF3B0"/>${[[0,60,18,60],[20,44,16,76],[38,70,14,50],[54,36,18,84],[74,56,16,64],[92,48,14,72],[106,66,14,54]].map(([x,y,w,h],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${i%2?'#2E3D7A':'#273569'}"/>${[...Array(4)].map((_,k)=>`<rect x="${x+3}" y="${y+6+k*10}" width="3" height="4" fill="${(i+k)%3?'#FFD54A':'#3B4A85'}"/><rect x="${x+w-6}" y="${y+6+k*10}" width="3" height="4" fill="${(i+k)%2?'#FFD54A':'#3B4A85'}"/>`).join('')}`).join('')}`;
 if(b==='bg-stadium')return `<rect width="120" height="120" fill="#7EC8F2"/><rect y="40" width="120" height="30" fill="#3E4A6B"/>${[...Array(24)].map((_,i)=>`<circle cx="${3+i*5}" cy="${48+(i%3)*7}" r="2" fill="${['#F472B6','#FFD54A','#fff','#60A5FA'][i%4]}"/>`).join('')}<rect y="70" width="120" height="50" fill="#3DBB76"/><path d="M0 84 H120 M0 100 H120" stroke="#5ED18F" stroke-width="6"/><path d="M20 12 v18 M100 12 v18" stroke="#9CA3AF" stroke-width="3"/><circle cx="20" cy="10" r="5" fill="#FFF3B0"/><circle cx="100" cy="10" r="5" fill="#FFF3B0"/>`;
 if(b==='bg-candy')return `<rect width="120" height="120" fill="#FCE4F1"/><path d="M0 90 Q30 76 60 88 T120 84 V120 H0Z" fill="#F9A8D4"/>${[[14,60,'#F472B6'],[104,56,'#60A5FA']].map(([x,y,c])=>`<path d="M${x} ${y+8} v28" stroke="#fff" stroke-width="3"/><circle cx="${x}" cy="${y}" r="10" fill="${c}"/><path d="M${x-6} ${y} a6 6 0 0 1 12 0" stroke="#fff" stroke-width="2" fill="none"/>`).join('')}${[[40,20,'#FFD54A'],[84,16,'#A78BFA'],[62,30,'#34D399']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`).join('')}`;
 if(b==='bg-volcano')return `<rect width="120" height="120" fill="#FFB38A"/><path d="M20 100 L52 40 H68 L100 100Z" fill="#6B4A3A"/><path d="M52 40 H68 L64 54 L60 48 L56 56Z" fill="#F97316"/><path d="M58 40 Q50 20 62 10 Q60 24 70 30" fill="#9CA3AF" opacity=".8"/><rect y="100" width="120" height="20" fill="#8B5E3C"/><circle cx="18" cy="20" r="9" fill="#FDE68A"/>`;
 if(b==='bg-aurora')return `<rect width="120" height="120" fill="#0F1B3D"/><path d="M-10 46 Q30 10 60 40 T130 26" stroke="#34D399" stroke-width="14" fill="none" opacity=".55"/><path d="M-10 60 Q40 26 70 52 T130 40" stroke="#A78BFA" stroke-width="10" fill="none" opacity=".45"/>${[[12,12],[46,8],[90,10],[108,30],[26,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4" fill="#fff"/>`).join('')}<path d="M0 98 Q30 84 60 96 T120 90 V120 H0Z" fill="#E8F2FC"/>`;
 return ''}
function BACKX(b){const wing=(l,r)=>l+r;
 if(b==='back-butterfly')return `<path d="M44 92 Q4 54 10 90 Q12 110 44 100Z M76 92 Q116 54 110 90 Q108 110 76 100Z" fill="#A78BFA" ${L2}/><circle cx="22" cy="84" r="5" fill="#FDE68A"/><circle cx="98" cy="84" r="5" fill="#FDE68A"/>`;
 if(b==='back-bat')return `<path d="M44 94 L4 74 L10 88 L0 96 L14 100 L8 112 L44 104Z M76 94 L116 74 L110 88 L120 96 L106 100 L112 112 L76 104Z" fill="#3B2F4F" ${L2}/>`;
 if(b==='back-ice')return `<path d="M44 92 L8 64 L20 84 L2 86 L20 98 L8 112 L44 102Z M76 92 L112 64 L100 84 L118 86 L100 98 L112 112 L76 102Z" fill="#CFF1FF" stroke="#38BDF8" stroke-width="1.8"/><path d="M14 74 l8 8 M106 74 l-8 8" stroke="#fff" stroke-width="2"/>`;
 if(b==='back-dragon')return `<path d="M44 94 Q20 50 2 62 Q14 70 8 82 Q20 80 18 94 Q28 90 30 104 L44 102Z M76 94 Q100 50 118 62 Q106 70 112 82 Q100 80 102 94 Q92 90 90 104 L76 102Z" fill="#2FA35A" ${L2}/><path d="M44 94 L8 66 M76 94 L112 66" stroke="#1E7A40" stroke-width="2"/>`;
 if(b==='back-rocket')return `<g><path d="M12 124 l4 -14 l4 14 z M100 124 l4 -14 l4 14 z" fill="#F97316"><animate attributeName="opacity" values="1;.5;1" dur=".3s" repeatCount="indefinite"/></path><rect x="10" y="82" width="12" height="30" rx="6" fill="#E5E7EB" ${L2}/><rect x="98" y="82" width="12" height="30" rx="6" fill="#E5E7EB" ${L2}/><path d="M10 88 l6 -10 l6 10z M98 88 l6 -10 l6 10z" fill="#D62839"/></g>`;
 if(b==='back-phoenix')return `<path d="M44 94 Q14 60 0 70 Q14 76 6 86 Q18 86 12 98 Q26 94 28 108 L44 102Z M76 94 Q106 60 120 70 Q106 76 114 86 Q102 86 108 98 Q94 94 92 108 L76 102Z" fill="#F97316" stroke="#B91C1C" stroke-width="1.6"/><path d="M40 96 Q22 76 12 78 M80 96 Q98 76 108 78" stroke="#FDE047" stroke-width="3" fill="none"/>`;
 return ''}
const TOP_REUSE={'top-space':'own-astro','top-pirate':'own-pirate','top-mermaid':'own-mermaid','top-fairy':'own-fairy','top-tutu':'own-ballet'};
function TOPX(t,body,id){const clip=c=>`<clipPath id="${id}x"><path d="M26 124 C26 100 40 90 60 90 C80 90 94 100 94 124Z"/></clipPath>`+body(c);
 if(t==='top-basket')return body('#F97316',`<path d="M42 92 Q60 100 78 92" fill="none" stroke="#fff" stroke-width="3"/><text x="60" y="117" font-size="14" font-weight="bold" text-anchor="middle" fill="#fff" font-family="Arial">23</text>`);
 if(t==='top-hawaii')return body('#22B8CF',[[40,104],[56,98],[72,110],[84,102],[48,118],[66,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="#F472B6"/><circle cx="${x}" cy="${y}" r="1.4" fill="#FFD54A"/>`).join('')+`<path d="M54 90 L60 98 L66 90" fill="#fff"/>`);
 if(t==='top-doctor')return body('#5EC4B6',`<path d="M50 90 L60 102 L70 90" fill="#4AA89B"/><path d="M48 100 Q46 116 56 116" stroke="#3B4A5A" stroke-width="2" fill="none"/><circle cx="57" cy="116" r="3" fill="#9CA3AF"/>`);
 if(t==='top-snowjumper')return body('#D62839',`<rect x="26" y="104" width="68" height="6" fill="#fff"/><g transform="translate(60 116)" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M0 -5 V5 M-4.5 -2.5 L4.5 2.5 M-4.5 2.5 L4.5 -2.5"/></g><g transform="translate(42 98)" stroke="#fff" stroke-width="1.4"><path d="M0 -3 V3 M-3 0 H3"/></g><g transform="translate(78 98)" stroke="#fff" stroke-width="1.4"><path d="M0 -3 V3 M-3 0 H3"/></g>`);
 if(t==='top-tux')return body('#1F2333',`<path d="M50 90 L60 120 L70 90Z" fill="#fff"/><path d="M53 92 L60 96 L67 92 L60 99Z" fill="#1F2333"/>${[104,110,116].map(y=>`<circle cx="60" cy="${y}" r="1.4" fill="#1F2333"/>`).join('')}`);
 if(t==='top-ninja')return body('#1F2333',`<rect x="26" y="106" width="68" height="6" fill="#D62839"/><path d="M84 108 l8 6 l-2 4 z" fill="#D62839"/>`);
 if(t==='top-dino')return body('#3DBB76',`${[36,46,56,66,76,86].map((x,i)=>`<path d="M${x-4} ${96+Math.abs(i-2.5)*2} l4 -7 l4 7z" fill="#FFD54A"/>`).join('')}<ellipse cx="60" cy="114" rx="12" ry="8" fill="#A7E3B8"/>`);
 if(t==='top-galaxy')return clip('#2B1E5C')+`<g clip-path="url(#${id}x)"><circle cx="44" cy="106" r="14" fill="#6D28D9" opacity=".6"/><circle cx="78" cy="112" r="12" fill="#DB2777" opacity=".45"/>${[[36,98],[52,112],[66,100],[80,104],[46,120],[72,120],[58,108]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2" fill="#fff"/>`).join('')}</g>`;
 if(t==='top-gold')return body('#F5B700',`<path d="M50 90 L60 104 L70 90" fill="#FFE27A"/>${[104,112,120].map(y=>`<circle cx="60" cy="${y}" r="2" fill="#B7791F"/>`).join('')}<path d="M34 100 l4 -4 l4 4 l-4 4z M78 100 l4 -4 l4 4 l-4 4z" fill="#fff"/>`);
 return ''}
function HATX(H){
 if(H==='hat-headband')return `<rect x="26" y="34" width="68" height="8" rx="4" fill="#E25555" ${L2}/><path d="M30 38 H90" stroke="#fff" stroke-width="1.6"/>`;
 if(H==='hat-earmuffs')return `<path d="M24 58 C20 14 100 14 96 58" fill="none" stroke="#F472B6" stroke-width="5"/><circle cx="22" cy="60" r="10" fill="#FBCFE8" ${L2}/><circle cx="98" cy="60" r="10" fill="#FBCFE8" ${L2}/>`;
 if(H==='hat-bunny')return `<ellipse cx="46" cy="14" rx="8" ry="20" fill="#fff" ${L2}/><ellipse cx="46" cy="14" rx="4" ry="14" fill="#FBCFE8"/><ellipse cx="74" cy="14" rx="8" ry="20" fill="#fff" ${L2}/><ellipse cx="74" cy="14" rx="4" ry="14" fill="#FBCFE8"/><path d="M34 34 Q60 22 86 34" stroke="#F472B6" stroke-width="4" fill="none"/>`;
 if(H==='hat-catears')return `<path d="M34 36 L38 12 L54 28Z M86 36 L82 12 L66 28Z" fill="#2A2230" ${L2}/><path d="M39 30 L41 18 L49 27Z M81 30 L79 18 L71 27Z" fill="#F472B6"/><path d="M32 36 Q60 24 88 36" stroke="#2A2230" stroke-width="4" fill="none"/>`;
 if(H==='hat-cowboy')return `<path d="M12 38 Q60 50 108 38 Q100 46 60 48 Q20 46 12 38Z" fill="#A16207" ${L2}/><path d="M34 38 C34 14 46 18 60 22 C74 18 86 14 86 38Z" fill="#B7791F" ${L2}/><rect x="34" y="32" width="52" height="5" fill="#7C2D12"/>`;
 if(H==='hat-propeller')return `<path d="M26 42 C26 12 94 12 94 42 Z" fill="#3D7DD8" ${L2}/><path d="M26 42 C30 24 46 16 60 15 V42Z" fill="#FFD54A"/><path d="M60 15 C74 16 90 24 94 42 H60Z" fill="#E25555" opacity=".85"/><rect x="58.5" y="6" width="3" height="10" fill="#3B2F2F"/><ellipse cx="60" cy="6" rx="16" ry="3.5" fill="#34D399" ${L2}><animateTransform attributeName="transform" type="scale" values="1 1;.2 1;1 1" dur=".5s" repeatCount="indefinite" additive="sum"/></ellipse>`;
 if(H==='hat-tophat')return `<ellipse cx="60" cy="36" rx="30" ry="6" fill="#1F2333" ${L2}/><rect x="42" y="2" width="36" height="34" rx="3" fill="#1F2333" ${L2}/><rect x="42" y="26" width="36" height="6" fill="#D62839"/>`;
 if(H==='hat-viking')return `<path d="M28 42 C28 10 92 10 92 42Z" fill="#9CA3AF" ${L2}/><rect x="26" y="36" width="68" height="8" rx="3" fill="#6B7280" ${L2}/><path d="M30 30 Q12 24 14 6 Q20 22 34 22Z M90 30 Q108 24 106 6 Q100 22 86 22Z" fill="#FFF8E1" ${L2}/>${[40,52,68,80].map(x=>`<circle cx="${x}" cy="40" r="1.6" fill="#E5E7EB"/>`).join('')}`;
 if(H==='hat-grad')return `<path d="M60 8 L104 22 L60 36 L16 22Z" fill="#1F2333" ${L2}/><path d="M36 28 V40 Q60 48 84 40 V28" fill="#1F2333" ${L2}/><path d="M60 22 L96 30 V44" stroke="#FFD54A" stroke-width="2.5" fill="none"/><circle cx="96" cy="46" r="3" fill="#FFD54A"/>`;
 if(H==='hat-diamond')return `<path d="M36 38 L38 10 L50 24 L60 2 L70 24 L82 10 L84 38Z" fill="#CFF1FF" stroke="#38BDF8" stroke-width="2" stroke-linejoin="round"/><path d="M60 16 l6 8 l-6 8 l-6 -8z" fill="#A5F3FC" stroke="#0EA5E9" stroke-width="1.5"/><circle cx="46" cy="31" r="3" fill="#F472B6"/><circle cx="74" cy="31" r="3" fill="#A78BFA"/><path d="M50 8 l2 4 M74 6 l-2 4" stroke="#fff" stroke-width="2"/>`;
 return ''}
function ACCX(c,kind){
 if(c==='acc-scarf')return `<path d="M40 90 Q60 100 80 90 L82 98 Q60 108 38 98Z" fill="#3D7DD8" ${L2}/><path d="M68 98 L72 120 L80 118 L76 96Z" fill="#3D7DD8" ${L2}/><path d="M72 112 h8 M73 116 h8" stroke="#fff" stroke-width="1.6"/>`;
 if(c==='acc-book')return `<g transform="translate(80 94) rotate(-10)"><rect width="26" height="20" rx="2" fill="#D62839" ${L2}/><rect x="3" y="2" width="20" height="3" fill="#FFD54A"/><path d="M13 0 V20" stroke="#8B1E2B" stroke-width="1.5"/></g>`;
 if(c==='acc-icecream')return `<g transform="translate(95 88)"><path d="M-7 4 L0 26 L7 4Z" fill="#E0A458" ${L2}/><circle cx="0" cy="0" r="8" fill="#F9A8D4" ${L2}/><circle cx="-2" cy="-8" r="6" fill="#FFF3D6" ${L2}/><circle cx="-1" cy="-15" r="2.5" fill="#D62839"/></g>`;
 if(c==='acc-balloon')return `<path d="M104 122 Q98 90 104 60" stroke="#6B7280" stroke-width="1.4" fill="none"/><ellipse cx="104" cy="48" rx="13" ry="16" fill="#E25555" ${L2}/><path d="M100 64 l4 4 l4 -4z" fill="#E25555"/><ellipse cx="99" cy="42" rx="3" ry="5" fill="#fff" opacity=".6"/>`;
 if(c==='acc-football')return `<g transform="translate(94 106)"><circle r="11" fill="#fff" ${L2}/><path d="M0 -4 l4 3 l-1.5 4.5 h-5 l-1.5 -4.5z" fill="#2A2230"/><path d="M0 -4 V-11 M4 -1 l6 -3 M2.5 3.5 l4 6 M-2.5 3.5 l-4 6 M-4 -1 l-6 -3" stroke="#2A2230" stroke-width="1.2"/></g>`;
 if(c==='acc-paintbrush')return `<g transform="rotate(-30 102 100)"><rect x="99" y="80" width="6" height="34" rx="2" fill="#B7791F" ${L2}/><rect x="98" y="76" width="8" height="6" fill="#9CA3AF"/><path d="M98 76 Q102 62 106 76Z" fill="#8A55D6"/></g><circle cx="90" cy="118" r="3" fill="#F472B6"/><circle cx="98" cy="122" r="2.5" fill="#FFD54A"/>`;
 if(c==='acc-mic')return `<g transform="rotate(20 102 100)"><rect x="99" y="96" width="7" height="24" rx="3" fill="#1F2333" ${L2}/><circle cx="102.5" cy="90" r="8" fill="#9CA3AF" ${L2}/><path d="M96 88 h13 M96 92 h13" stroke="#6B7280" stroke-width="1"/></g>`;
 if(c==='acc-camera')return `<path d="M44 92 L48 104 M76 92 L72 104" stroke="#1F2333" stroke-width="2"/><rect x="46" y="102" width="28" height="18" rx="4" fill="#1F2333" ${L2}/><circle cx="60" cy="111" r="6" fill="#60A5FA" stroke="#E5E7EB" stroke-width="2"/><rect x="66" y="104" width="5" height="3" fill="#FFD54A"/>`;
 if(c==='acc-laser')return `<path d="M104 70 L104 108" stroke="#38BDF8" stroke-width="6" stroke-linecap="round" opacity=".5"/><path d="M104 70 L104 108" stroke="#E0F7FF" stroke-width="2.6" stroke-linecap="round"/><rect x="100" y="108" width="8" height="14" rx="2" fill="#9CA3AF" ${L2}/><rect x="100" y="112" width="8" height="2" fill="#1F2333"/>`;
 if(c==='acc-guitar')return `<g transform="rotate(-35 96 104)"><rect x="93" y="62" width="6" height="34" fill="#7A5A2E" ${L2}/><ellipse cx="96" cy="104" rx="13" ry="11" fill="#E25555" ${L2}/><ellipse cx="96" cy="112" rx="10" ry="8" fill="#E25555"/><circle cx="96" cy="104" r="3.5" fill="#3B2F2F"/><rect x="92" y="58" width="8" height="6" rx="1" fill="#3B2F2F"/></g>`;
 if(c==='acc-dictionary')return `<g transform="translate(78 92) rotate(-8)"><rect width="30" height="24" rx="3" fill="#F5B700" stroke="#B7791F" stroke-width="2"/><rect x="4" y="4" width="22" height="16" rx="2" fill="none" stroke="#B7791F" stroke-width="1.4"/><text x="15" y="16.5" font-size="9" font-weight="bold" text-anchor="middle" fill="#7A4E00" font-family="Arial">ABC</text></g><path d="M112 90 l2 -4 l2 4 l-2 4z" fill="#fff"/>`;
 return ''}
function MEDALX(m){
 if(m==='medal-star')return `<path d="M52 92 L60 102 L68 92" fill="none" stroke="#3D7DD8" stroke-width="4"/><path d="M60 102 l3 6 6.5 1 -4.7 4.5 1.1 6.5 -5.9 -3.1 -5.9 3.1 1.1 -6.5 -4.7 -4.5 6.5 -1z" fill="#FFD54A" stroke="#B7791F" stroke-width="1.3"/>`;
 if(m==='medal-bee')return `<path d="M52 92 L60 102 L68 92" fill="none" stroke="#1F2333" stroke-width="4"/><circle cx="60" cy="110" r="9" fill="#FFD54A" ${L2}/><path d="M53 108 h14 M53 112 h14" stroke="#1F2333" stroke-width="2.4"/><ellipse cx="55" cy="102" rx="4" ry="2.6" fill="#E6F4FF"/><ellipse cx="65" cy="102" rx="4" ry="2.6" fill="#E6F4FF"/>`;
 if(m==='medal-diamond')return `<path d="M52 92 L60 102 L68 92" fill="none" stroke="#A78BFA" stroke-width="4"/><path d="M52 106 L56 101 H64 L68 106 L60 118Z" fill="#CFF1FF" stroke="#0EA5E9" stroke-width="1.6"/><path d="M52 106 H68 M56 101 L60 106 L64 101 M60 106 V118" stroke="#38BDF8" stroke-width="1"/>`;
 return ''}
function PETX(p){const P=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`,E=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.7" fill="#2A2230"/>`;
 if(p==='pet-butterfly')return P(100,22,`<path d="M0 0 Q-12 -14 -14 0 Q-12 10 0 2Z M0 0 Q12 -14 14 0 Q12 10 0 2Z" fill="#F472B6" ${L2}/><rect x="-1.5" y="-6" width="3" height="12" rx="1.5" fill="#2A2230"/>`);
 if(p==='pet-fish')return P(94,98,`<path d="M-12 -10 Q-14 12 0 14 Q14 12 12 -10Z" fill="#CDEBFF" stroke="#7DB8E8" stroke-width="1.5"/><path d="M-10 -2 H10" stroke="#93C5FD" stroke-width="1"/><path d="M-4 4 q5 -4 9 0 q-4 4 -9 0 l-4 -3 v6z" fill="#FB923C"/>`);
 if(p==='pet-puppy')return P(94,98,`<ellipse cx="-10" cy="-2" rx="4" ry="8" fill="#9C6B3C" ${L2}/><ellipse cx="10" cy="-2" rx="4" ry="8" fill="#9C6B3C" ${L2}/><circle r="11" fill="#E8C39E" ${L2}/>${E(-4,-2)}${E(4,-2)}<ellipse cx="0" cy="4" rx="3" ry="2" fill="#2A2230"/>`);
 if(p==='pet-bunny')return P(94,98,`<ellipse cx="-5" cy="-16" rx="3.5" ry="9" fill="#fff" ${L2}/><ellipse cx="5" cy="-16" rx="3.5" ry="9" fill="#fff" ${L2}/><circle r="11" fill="#fff" ${L2}/>${E(-4,-1)}${E(4,-1)}<circle cx="0" cy="4" r="1.6" fill="#F472B6"/>`);
 if(p==='pet-owl')return P(100,24,`<ellipse rx="11" ry="12" fill="#9C6B3C" ${L2}/><circle cx="-4.5" cy="-3" r="4.5" fill="#fff"/><circle cx="4.5" cy="-3" r="4.5" fill="#fff"/>${E(-4.5,-3)}${E(4.5,-3)}<path d="M-2 2 L0 6 L2 2Z" fill="#F59E0B"/><path d="M-10 -10 L-6 -6 M10 -10 L6 -6" stroke="#3B2F2F" stroke-width="2"/>`);
 if(p==='pet-penguin')return P(94,98,`<ellipse rx="10" ry="13" fill="#1F2333" ${L2}/><ellipse cy="3" rx="6.5" ry="9" fill="#fff"/>${E(-3,-5)}${E(3,-5)}<path d="M-2 -1 L0 2 L2 -1Z" fill="#F59E0B"/>`);
 if(p==='pet-robot')return P(94,98,`<path d="M0 -14 V-18" stroke="#6B7280" stroke-width="2"/><circle cx="0" cy="-19" r="2" fill="#E25555"/><rect x="-11" y="-13" width="22" height="18" rx="5" fill="#CBD5E1" ${L2}/><rect x="-7" y="-9" width="14" height="8" rx="3" fill="#1F2333"/><circle cx="-3.5" cy="-5" r="1.6" fill="#38BDF8"/><circle cx="3.5" cy="-5" r="1.6" fill="#38BDF8"/><rect x="-8" y="6" width="16" height="8" rx="2" fill="#94A3B8" ${L2}/>`);
 if(p==='pet-dino')return P(94,98,`<path d="M-6 -12 l3 -5 l3 5 l3 -5 l3 5" fill="#FFD54A"/><ellipse cx="0" cy="0" rx="12" ry="11" fill="#3DBB76" ${L2}/>${E(-4,-2)}${E(4,-2)}<path d="M-4 4 Q0 7 4 4" stroke="#2A2230" stroke-width="1.3" fill="none"/>`);
 if(p==='pet-unicorn')return P(94,98,`<path d="M0 -12 L2 -24 L4 -12Z" fill="#FFD54A" ${L2}/><path d="M-10 -8 Q-14 -2 -12 6" stroke="#F472B6" stroke-width="4" fill="none"/><circle r="11" fill="#fff" ${L2}/>${E(-4,-1)}${E(4,-1)}<circle cx="-6" cy="4" r="2" fill="#FBCFE8"/><circle cx="6" cy="4" r="2" fill="#FBCFE8"/>`);
 if(p==='pet-dragon')return P(98,24,`<path d="M-8 -2 Q-22 -16 -20 2Z M8 -2 Q22 -16 20 2Z" fill="#A78BFA" ${L2}/><ellipse rx="11" ry="10" fill="#7C3AED" ${L2}/><path d="M-6 -9 l-2 -6 l5 4z M6 -9 l2 -6 l-5 4z" fill="#FFD54A"/><circle cx="-4" cy="-2" r="1.8" fill="#FFD54A"/><circle cx="4" cy="-2" r="1.8" fill="#FFD54A"/><path d="M-3 5 Q0 7 3 5" stroke="#FFD54A" stroke-width="1.3" fill="none"/>`);
 return ''}

function outfit(kind,a,id){const body=(c,extra)=>`<path d="M26 124 C26 100 40 90 60 90 C80 90 94 100 94 124Z" fill="${c}" ${OL}/>`+(extra||'');let t=a.top;
 const tees={'tee-honey':'#F5B700','tee-blue':'#4F8DF5','tee-green':'#3DBB76','tee-red':'#E25555'};
 if(t==='none'){const own={princess:'top-gown',snowpr:'top-cloak',fairy:'own-fairy',mermaid:'own-mermaid',ballerina:'own-ballet',prince:'top-prince',knight:'top-armour',pirate:'own-pirate',astro:'own-astro'}[kind];
  if(own)t=own;else{const A=ANIMALS[kind]||ANIMALS.bee;return kind==='bee'?`<clipPath id="${id}b"><path d="M26 124 C26 100 40 90 60 90 C80 90 94 100 94 124Z"/></clipPath>`+body(A.c)+`<g clip-path="url(#${id}b)"><rect x="0" y="102" width="120" height="7" fill="#2A2230"/><rect x="0" y="115" width="120" height="7" fill="#2A2230"/></g>`:kind==='penguin'?body(A.c,`<path d="M48 96 Q60 90 72 96 L74 124 H46 Z" fill="#fff"/>`):kind==='unicorn'?body('#fff'):body(A.c)}}
 t=TOP_REUSE[t]||t;{const tx=TOPX(t,body,id);if(tx)return tx}
 if(tees[t])return body(tees[t],`<path d="M50 91 Q60 99 70 91" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="2"/>`);
 if(t==='top-stripes')return `<clipPath id="${id}c"><path d="M26 124 C26 100 40 90 60 90 C80 90 94 100 94 124Z"/></clipPath>`+body('#fff')+`<g clip-path="url(#${id}c)">${[96,104,112,120].map(y=>`<rect x="0" y="${y}" width="120" height="4" fill="#22386B"/>`).join('')}</g>`;
 if(t==='top-hoodie')return body('#8A55D6',`<path d="M46 92 Q60 104 74 92" fill="#7442BE"/><line x1="55" y1="98" x2="55" y2="110" stroke="#fff" stroke-width="2"/><line x1="65" y1="98" x2="65" y2="110" stroke="#fff" stroke-width="2"/>`);
 if(t==='top-school')return body('#22386B',`<path d="M50 90 L60 102 L70 90 Z" fill="#fff"/><path d="M58 98 L62 98 L64 118 L60 122 L56 118 Z" fill="#D62839"/>`);
 if(t==='top-football')return body('#2FA35A',`<rect x="26" y="112" width="68" height="4" fill="#fff"/><text x="60" y="111" font-size="14" font-weight="bold" text-anchor="middle" fill="#fff" font-family="Arial">1</text>`);
 if(t==='top-dress')return `<path d="M42 92 Q60 86 78 92 L98 124 H22 Z" fill="#F07AB0" ${OL}/>${[34,48,62,76,90].map(x=>`<circle cx="${x}" cy="118" r="2" fill="#fff"/>`).join('')}`;
 if(t==='top-labcoat')return body('#FFFFFF',`<path d="M52 90 L60 112 L68 90 Z" fill="#4F8DF5"/>`);
 if(t==='top-superhero')return body('#2F6FE4',`<path d="M60 98 l3.5 7 7.5 1 -5.5 5 1.5 7.5 -7 -3.5 -7 3.5 1.5 -7.5 -5.5 -5 7.5 -1z" fill="#FFD54A"/>`);
 if(t==='top-gown')return `<path d="M40 92 Q60 86 80 92 L100 124 H20 Z" fill="#F7A8CF" ${OL}/><path d="M42 100 Q60 108 78 100" fill="none" stroke="#fff" stroke-width="2.5"/>${[[36,116],[52,112],[68,112],[84,116],[60,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join('')}`;
 if(t==='top-cloak')return body('#C7B8F2',`<path d="M38 94 Q60 104 82 94" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><g transform="translate(60 112)" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M0 -6 V6 M-5 -3 L5 3 M-5 3 L5 -3"/></g>`);
 if(t==='top-prince')return body('#22386B',`<path d="M42 94 L80 120" stroke="#D62839" stroke-width="6"/>${[100,108,116].map(y=>`<circle cx="52" cy="${y}" r="2.2" fill="#FFD54A"/>`).join('')}<path d="M34 98 h10 M76 98 h10" stroke="#FFD54A" stroke-width="3"/>`);
 if(t==='top-armour')return body('#B8C2D0',`<path d="M60 92 V124" stroke="#8792A4" stroke-width="2"/><path d="M40 104 Q60 110 80 104" fill="none" stroke="#8792A4" stroke-width="2"/><circle cx="60" cy="112" r="5" fill="#D62839" ${OL}/>`);
 if(t==='own-fairy')return `<path d="M42 92 Q60 86 78 92 L94 124 H26 Z" fill="#8BD9A6" ${OL}/>${[[34,124],[48,124],[62,124],[76,124],[90,124]].map(([x])=>`<path d="M${x-7} 124 L${x} 114 L${x+7} 124Z" fill="#6CC48C"/>`).join('')}`;
 if(t==='own-mermaid')return body('#2BB5A8',`<path d="M40 100 Q48 94 56 100 Q48 106 40 100 Z M64 100 Q72 94 80 100 Q72 106 64 100Z" fill="#A6F0E4" ${OL}/>${[44,52,60,68,76].map(x=>`<circle cx="${x}" cy="92" r="2.4" fill="#fff" stroke="#ddd"/>`).join('')}`);
 if(t==='own-ballet')return body('#F9A8D4',`<path d="M20 112 Q60 100 100 112 L104 124 H16 Z" fill="#FBCFE8" ${OL}/>`);
 if(t==='own-pirate')return `<clipPath id="${id}p"><path d="M26 124 C26 100 40 90 60 90 C80 90 94 100 94 124Z"/></clipPath>`+body('#fff')+`<g clip-path="url(#${id}p)">${[98,108,118].map(y=>`<rect x="0" y="${y}" width="120" height="4" fill="#D62839"/>`).join('')}</g><path d="M30 104 L44 94 V124 H30Z M90 104 L76 94 V124 H90Z" fill="#3A2A55"/>`;
 if(t==='own-astro')return body('#F4F6FA',`<rect x="48" y="102" width="24" height="14" rx="3" fill="#4F8DF5" ${OL}/><circle cx="54" cy="109" r="2" fill="#D62839"/><circle cx="62" cy="109" r="2" fill="#FFD54A"/>`);
 return body('#F5B700')}
let AVN=0;
function avatarSVG(a0,size,round){const a=avOf(a0);const id='av'+(++AVN);const kind=a.char;let o='';
 const bgc=BGS[a.bg];
 if(bgc)o+=`<rect width="120" height="120" fill="${bgc}"/>`;
 else if(a.bg==='bg-garden')o+=`<rect width="120" height="120" fill="#BFE6FF"/><circle cx="100" cy="18" r="9" fill="#FFD54A"/><path d="M0 84 Q30 70 60 82 T120 78 V120 H0Z" fill="#7CC47F"/>${[[10,92,'#F472B6'],[22,104,'#FFD54A'],[104,100,'#F472B6'],[112,88,'#FFFFFF']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="4" fill="${c}"/><circle cx="${x}" cy="${y}" r="1.6" fill="#F59E0B"/>`).join('')}`;
 else if(a.bg==='bg-castle')o+=`<rect width="120" height="120" fill="#E6DDFB"/><path d="M6 100 V54 h8 v-6 h4 v6 h6 v-6 h4 v6 h8 V100Z M84 100 V54 h8 v-6 h4 v6 h6 v-6 h4 v6 h8 V100Z" fill="#F5D0E6"/><path d="M6 54 l14 -18 l14 18Z M84 54 l14 -18 l14 18Z" fill="#B48BE6"/><rect y="100" width="120" height="20" fill="#A5D6A7"/>`;
 else if(a.bg==='bg-beach')o+=`<rect width="120" height="120" fill="#BDE7FF"/><circle cx="20" cy="20" r="11" fill="#FFD54A"/><rect y="70" width="120" height="22" fill="#4FB3E8"/><rect y="92" width="120" height="28" fill="#F4D79B"/>`;
 else if(a.bg==='bg-space')o+=`<rect width="120" height="120" fill="#1C2550"/>${[[12,14],[30,40],[100,16],[86,46],[16,74],[108,70],[64,8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')}<circle cx="100" cy="30" r="9" fill="#F59E0B"/><ellipse cx="100" cy="30" rx="15" ry="4" fill="none" stroke="#FCD34D" stroke-width="2"/>`;
 else if(a.bg==='bg-library')o+=`<rect width="120" height="120" fill="#F3E3C3"/>${[18,48,78].map(y=>`<rect x="0" y="${y+20}" width="120" height="4" fill="#9C6B3C"/>${[2,10,18,96,104,112].map((x,i)=>`<rect x="${x}" y="${y+4}" width="7" height="16" rx="1" fill="${['#D64545','#3D7DD8','#3DBB76','#F59E0B','#8A55D6'][(i+y)%5]}"/>`).join('')}`).join('')}`;
 else o+=BGX(a.bg)||`<rect width="120" height="120" fill="${BGS.honey}"/>`;
 const wings=(c,s)=>`<ellipse cx="26" cy="86" rx="22" ry="14" transform="rotate(-25 26 86)" fill="${c}" stroke="${s}" stroke-width="2" opacity=".95"/><ellipse cx="94" cy="86" rx="22" ry="14" transform="rotate(25 94 86)" fill="${c}" stroke="${s}" stroke-width="2" opacity=".95"/>`;
 if(a.back==='back-wings')o+=wings('#E6F4FF','#9CC9F0');
 if(a.back==='back-fairy'||(kind==='fairy'&&a.back==='none'))o+=wings('#FBE3F5','#F2A7D0');
 if(a.back==='back-jetpack')o+=`<rect x="16" y="88" width="16" height="30" rx="7" fill="#F59E0B" ${OL}/><rect x="88" y="88" width="16" height="30" rx="7" fill="#F59E0B" ${OL}/>`;
 if(a.back==='back-cape')o+=`<path d="M34 94 L14 124 H106 L86 94 Z" fill="#D62839" ${OL}/>`;
 o+=BACKX(a.back);
 o+=outfit(kind,a,id);
 if(a.acc==='acc-backpack')o+=`<path d="M42 96 L44 124 M78 96 L76 124" stroke="#B45309" stroke-width="5"/>`;
 o+=PEOPLE[kind]?personHead(kind,a):animalHead(kind,a);
 const gy=PEOPLE[kind]?62:(kind==='frog'?36:60),g1=PEOPLE[kind]?47:(kind==='frog'?42:46),g2=PEOPLE[kind]?73:(kind==='frog'?78:74);
 if(a.acc==='acc-glasses')o+=`<circle cx="${g1}" cy="${gy}" r="10" fill="none" stroke="#22386B" stroke-width="2.8"/><circle cx="${g2}" cy="${gy}" r="10" fill="none" stroke="#22386B" stroke-width="2.8"/><path d="M${g1+10} ${gy} H${g2-10}" stroke="#22386B" stroke-width="2.8"/>`;
 if(a.acc==='acc-sunglasses')o+=`<rect x="${g1-11}" y="${gy-7}" width="22" height="14" rx="6" fill="#1F2A44"/><rect x="${g2-11}" y="${gy-7}" width="22" height="14" rx="6" fill="#1F2A44"/><path d="M${g1+11} ${gy-2} H${g2-11}" stroke="#1F2A44" stroke-width="3"/>`;
 if(a.acc==='acc-bowtie')o+=`<path d="M50 90 L58 95 L50 100 Z M70 90 L62 95 L70 100 Z" fill="#D62839"/><circle cx="60" cy="95" r="3" fill="#B91C1C"/>`;
 if(a.acc==='acc-necklace')o+=`<path d="M46 92 Q60 104 74 92" fill="none" stroke="#fff" stroke-width="0"/>${[46,50,55,60,65,70,74].map((x,i)=>`<circle cx="${x}" cy="${92+[0,4,6,7,6,4,0][i]}" r="2.6" fill="#FFF8F0" stroke="#D9CBB8" stroke-width=".8"/>`).join('')}`;
 /* hats */
 const H=a.hat;const pre=o;o='';
 if(H==='hat-bow')o+=`<g transform="translate(82 34)"><path d="M0 0 L-12 -8 L-12 8 Z M0 0 L12 -8 L12 8 Z" fill="#F472B6" ${OL} stroke-linejoin="round"/><circle r="3.5" fill="#EC4899"/></g>`;
 if(H==='hat-cap')o+=`<path d="M26 42 C26 12 94 12 94 42 Z" fill="#D62839" ${OL}/><path d="M60 40 H104 Q104 47 92 47 H60 Z" fill="#B91C1C" ${OL}/>`;
 if(H==='hat-beanie')o+=`<path d="M26 42 C26 8 94 8 94 42 Z" fill="#3D7DD8" ${OL}/><rect x="24" y="36" width="72" height="10" rx="5" fill="#2C62B0"/><circle cx="60" cy="10" r="7" fill="#fff" ${OL}/>`;
 if(H==='hat-party')o+=`<path d="M46 32 L60 -4 L74 32 Z" fill="#8A55D6" ${OL}/>${[[56,22],[64,14],[60,6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2" fill="#FFD54A"/>`).join('')}<circle cx="60" cy="-3" r="4" fill="#FFD54A"/>`;
 if(H==='hat-chef')o+=`<circle cx="44" cy="16" r="12" fill="#fff" ${OL}/><circle cx="76" cy="16" r="12" fill="#fff" ${OL}/><circle cx="60" cy="10" r="14" fill="#fff" ${OL}/><rect x="36" y="20" width="48" height="18" rx="3" fill="#fff" ${OL}/>`;
 if(H==='hat-tiara')o+=`<path d="M42 36 L46 24 L52 30 L60 16 L68 30 L74 24 L78 36 Z" fill="#E5E7EB" stroke="#9CA3AF" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="27" r="3.2" fill="#F472B6"/><circle cx="48" cy="31" r="2" fill="#93C5FD"/><circle cx="72" cy="31" r="2" fill="#93C5FD"/>`;
 if(H==='hat-pirate')o+=`<path d="M18 38 Q60 14 102 38 Q90 30 60 30 Q30 30 18 38Z" fill="#2A2230" ${OL}/><path d="M34 34 C36 6 84 6 86 34 Z" fill="#2A2230" ${OL}/><circle cx="60" cy="22" r="5" fill="#fff"/><path d="M56 30 L64 26 M56 26 L64 30" stroke="#fff" stroke-width="1.8"/>`;
 if(H==='hat-explorer')o+=`<ellipse cx="60" cy="38" rx="46" ry="8" fill="#B08A4E" ${OL}/><path d="M34 38 C34 10 86 10 86 38 Z" fill="#C9A267" ${OL}/><rect x="34" y="31" width="52" height="6" fill="#7A5A2E"/>`;
 if(H==='hat-wizard')o+=`<ellipse cx="60" cy="36" rx="44" ry="8" fill="#4B2A8C" ${OL}/><path d="M36 36 L64 -8 L84 36 Z" fill="#6A3FB8" ${OL} stroke-linejoin="round"/><path d="M60 16 l1.6 3.2 3.4 .5 -2.5 2.4 .6 3.4 -3.1 -1.6 -3.1 1.6 .6 -3.4 -2.5 -2.4 3.4 -.5z" fill="#FFD54A"/>`;
 if(H==='hat-helmet')o+=`<path d="M24 56 C22 14 98 14 96 56 L92 56 C90 30 30 30 28 56 Z" fill="#C3CBD8" ${OL}/><path d="M56 16 Q60 2 64 16" fill="#D62839" ${OL}/><path d="M60 18 Q76 0 88 10 Q76 12 64 22Z" fill="#D62839" ${OL}/>`;
 if(H==='hat-flowers')o+=[[34,36,'#F472B6'],[46,28,'#FFD54A'],[60,25,'#fff'],[74,28,'#F472B6'],[86,36,'#FFD54A']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="6.5" fill="${c}" stroke="#3B2F2F" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="2.4" fill="#F59E0B"/>`).join('');
 if(H==='hat-crown')o+=`<path d="M38 36 L40 12 L50 24 L60 6 L70 24 L80 12 L82 36 Z" fill="#F5B700" ${OL} stroke-linejoin="round"/><circle cx="60" cy="28" r="3.5" fill="#D62839"/><circle cx="47" cy="31" r="2.5" fill="#3D7DD8"/><circle cx="73" cy="31" r="2.5" fill="#3DBB76"/>`;
 o+=HATX(H);
 o=pre+(kind==='frog'&&o?`<g transform="translate(0 -14)">${o}</g>`:o);
 if(a.acc==='acc-headphones')o+=`<path d="M24 60 C20 12 100 12 96 60" fill="none" stroke="#1F2A44" stroke-width="5"/><rect x="16" y="52" width="13" height="20" rx="6" fill="#E25555" ${OL}/><rect x="91" y="52" width="13" height="20" rx="6" fill="#E25555" ${OL}/>`;
 if(a.medal==='medal-champ')o+=`<path d="M52 92 L60 104 L68 92" fill="none" stroke="#D62839" stroke-width="4"/><circle cx="60" cy="110" r="8" fill="#F5B700" ${OL}/><path d="M60 105 l1.6 3.2 3.4 .5 -2.5 2.4 .6 3.4 -3.1 -1.6 -3.1 1.6 .6 -3.4 -2.5 -2.4 3.4 -.5z" fill="#fff"/>`;
 if(a.medal==='medal-trophy')o+=`<g transform="translate(72 102)"><path d="M0 0 H16 V5 Q16 13 8 14 Q0 13 0 5 Z" fill="#F5B700" stroke="#B7791F" stroke-width="1.5"/><rect x="6" y="14" width="4" height="4" fill="#B7791F"/><rect x="3" y="18" width="10" height="3" rx="1" fill="#B7791F"/></g>`;
 if(a.acc==='acc-wand')o+=`<path d="M98 120 L104 82" stroke="#8A55D6" stroke-width="4" stroke-linecap="round"/><path d="M104 70 l3 7 7 .5 -5.5 4.5 2 7 -6.5 -4 -6.5 4 2 -7 -5.5 -4.5 7 -.5z" fill="#FFD54A" ${OL} stroke-width="1.5"/>`;
 if(a.acc==='acc-sword')o+=`<path d="M100 74 L104 74 L104 110 L102 114 L100 110 Z" fill="#E5E7EB" ${OL} stroke-width="1.5"/><rect x="94" y="110" width="16" height="4" rx="2" fill="#B7791F"/><rect x="100" y="114" width="4" height="8" fill="#7A5A2E"/>`;
 if(a.acc==='acc-shield')o+=`<path d="M8 92 H32 V106 Q32 118 20 124 Q8 118 8 106 Z" fill="#3D7DD8" ${OL}/><path d="M20 96 V120 M10 106 H30" stroke="#FFD54A" stroke-width="3"/>`;
 if(a.acc==='acc-pencil')o+=`<g transform="rotate(-25 100 100)"><rect x="95" y="76" width="10" height="34" fill="#FFD54A" ${OL} stroke-width="1.5"/><path d="M95 110 L100 120 L105 110 Z" fill="#F3D3A6"/><rect x="95" y="72" width="10" height="5" fill="#F07AB0"/></g>`;
 if(a.pet==='pet-bee')o+=`<g transform="translate(100 22)"><ellipse cx="-4" cy="-7" rx="6" ry="4" fill="#E6F4FF"/><ellipse cx="4" cy="-7" rx="6" ry="4" fill="#E6F4FF"/><ellipse cx="0" cy="0" rx="11" ry="8" fill="#FFD54A" stroke="#3B2F2F" stroke-width="1.5"/><rect x="-4" y="-7" width="3" height="14" fill="#2A2230"/><rect x="3" y="-7" width="3" height="14" fill="#2A2230"/><circle cx="8" cy="-1" r="1.5" fill="#2A2230"/></g>`;
 if(a.pet==='pet-cat')o+=`<g transform="translate(102 104)"><path d="M-10 -6 L-8 -17 L-2 -9 Z M10 -6 L8 -17 L2 -9 Z" fill="#FFB45C" stroke="#3B2F2F" stroke-width="1.5"/><circle cx="0" cy="0" r="11" fill="#FFB45C" stroke="#3B2F2F" stroke-width="1.5"/><ellipse cx="-4" cy="-1" rx="1.8" ry="2.2" fill="#2A2230"/><ellipse cx="4" cy="-1" rx="1.8" ry="2.2" fill="#2A2230"/><path d="M-2 4 Q0 6 2 4" fill="none" stroke="#2A2230" stroke-width="1.2"/></g>`;
 o+=ACCX(a.acc,kind)+MEDALX(a.medal)+PETX(a.pet);
 const r=round!==false;
 return `<svg class="avsvg" viewBox="0 0 120 120" width="${size}" height="${size}" role="img" aria-label="avatar">${r?`<clipPath id="${id}r"><circle cx="60" cy="60" r="60"/></clipPath><g clip-path="url(#${id}r)">${o}</g>`:o}</svg>`}


window.SBAvatar={svg:avatarSVG,ANIMALS,PEOPLE,parts:{BGX,MEDALX,PETX}};
})();
