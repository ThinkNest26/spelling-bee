/* 🇺🇸 American spelling. Words, progress and results are always saved in British spelling (as before);
   when a school chooses American spelling (or a home account flips the 🇬🇧/🇺🇸 button) the words are shown,
   spoken and checked in American spelling. Built from standard American dictionary spellings (Merriam-Webster). */
const US_MAP=(()=>{const m={};const add=(uk,us)=>{if(uk&&us&&uk!==us&&!m[uk])m[uk]=us};
 /* -our → -or */
 'colour favour flavour honour humour labour neighbour rumour harbour behaviour vapour odour armour parlour saviour endeavour vigour tumour valour splendour clamour rigour ardour candour'.split(' ').forEach(b=>{const u=b.replace(/our$/,'or');
  ['','s','ed','ing','ful','less','able','ably','ite','ites','hood','hoods','ly','al','er','ers','y','ist'].forEach(x=>add(b+x,u+x))});
 add('unfavourable','unfavorable');add('dishonour','dishonor');add('dishonourable','dishonorable');add('discoloured','discolored');add('multicoloured','multicolored');add('watercolour','watercolor');add('watercolours','watercolors');
 /* -re → -er */
 'centre theatre metre litre fibre kilometre centimetre millimetre calibre sombre spectre lustre meagre sabre mitre sceptre'.split(' ').forEach(b=>{const u=b.replace(/re$/,'er');['','s','d'].forEach(x=>add(b+x,u+(x==='d'?'ed':x)))});
 add('centring','centering');add('manoeuvre','maneuver');add('manoeuvres','maneuvers');add('manoeuvred','maneuvered');add('manoeuvring','maneuvering');
 /* -ise → -ize (verbs that are -ize in American English) */
 ('organise recognise realise apologise criticise memorise emphasise summarise prioritise specialise sympathise visualise categorise civilise colonise familiarise finalise generalise harmonise idolise legalise maximise minimise mobilise modernise neutralise normalise optimise popularise publicise socialise standardise symbolise utilise vandalise agonise authorise characterise dramatise economise energise fertilise globalise hypnotise jeopardise magnetise memorialise mesmerise monopolise penalise personalise plagiarise polarise pressurise privatise revolutionise scrutinise sterilise stabilise subsidise terrorise theorise trivialise urbanise vaporise verbalise victimise vocalise customise digitise empathise equalise fantasise fossilise immunise italicise marginalise materialise moisturise ostracise oxidise patronise sanitise alphabetise capitalise computerise criminalise crystallise deodorise eulogise evangelise finalise formalise humanise hybridise industrialise internalise naturalise rationalise regularise romanticise satirise sensitise stylise synchronise tantalise womanise').split(' ').forEach(b=>{const s=b.slice(0,-3);
  [['ise','ize'],['ises','izes'],['ised','ized'],['ising','izing'],['isation','ization'],['isations','izations'],['iser','izer'],['isers','izers'],['isable','izable']].forEach(([a,z])=>add(s+a,s+z))});
 [['analyse','analyze'],['analysed','analyzed'],['analyses','analyzes'],['analysing','analyzing'],['paralyse','paralyze'],['paralysed','paralyzed'],['paralysing','paralyzing'],['catalyse','catalyze'],['breathalyse','breathalyze']].forEach(([a,b])=>add(a,b));
 /* double l → single l before -ed/-ing/-er (American) */
 'travel cancel label model fuel level signal quarrel marvel jewel counsel dial equal total tunnel pedal rival shovel snorkel swivel channel chisel duel enamel gravel grovel libel panel parcel pencil refuel spiral stencil towel yodel'.split(' ').forEach(b=>{['led','ling','ler','lers'].forEach(x=>add(b+x,b+x.slice(1)))});
 add('marvellous','marvelous');add('marvellously','marvelously');add('jewellery','jewelry');add('counsellor','counselor');add('counsellors','counselors');add('woollen','woolen');
 /* single l → double l (American) */
 [['enrol','enroll'],['enrols','enrolls'],['enrolment','enrollment'],['fulfil','fulfill'],['fulfils','fulfills'],['fulfilment','fulfillment'],['instalment','installment'],['skilful','skillful'],['skilfully','skillfully'],['wilful','willful'],['distil','distill'],['enthral','enthrall'],['appal','appall']].forEach(([a,b])=>add(a,b));
 /* -ence → -ense */
 [['defence','defense'],['defences','defenses'],['offence','offense'],['offences','offenses'],['licence','license'],['licences','licenses'],['pretence','pretense']].forEach(([a,b])=>add(a,b));
 /* -ogue → -og, ae/oe, one-off words */
 [['catalogue','catalog'],['catalogues','catalogs'],['catalogued','cataloged'],['analogue','analog'],['encyclopaedia','encyclopedia'],['encyclopaedias','encyclopedias'],['paediatric','pediatric'],['anaemia','anemia'],['haemoglobin','hemoglobin'],['oesophagus','esophagus'],['orthopaedic','orthopedic'],['foetus','fetus'],
  ['grey','gray'],['greys','grays'],['greyish','grayish'],['greyer','grayer'],['mum','mom'],['mums','moms'],['programme','program'],['programmes','programs'],['aluminium','aluminum'],['tyre','tire'],['tyres','tires'],['kerb','curb'],['kerbs','curbs'],
  ['plough','plow'],['ploughs','plows'],['ploughed','plowed'],['cheque','check'],['cheques','checks'],['chequered','checkered'],['pyjamas','pajamas'],['pyjama','pajama'],['sceptical','skeptical'],['sceptic','skeptic'],['sceptics','skeptics'],
  ['mould','mold'],['moulds','molds'],['mouldy','moldy'],['moult','molt'],['smoulder','smolder'],['cosy','cozy'],['cosier','cozier'],['aeroplane','airplane'],['aeroplanes','airplanes'],['maths','math'],
  ['practise','practice'],['practised','practiced'],['practises','practices'],['practising','practicing'],['ageing','aging'],['judgement','judgment'],['judgements','judgments'],['acknowledgement','acknowledgment'],['artefact','artifact'],['artefacts','artifacts'],
  ['moustache','mustache'],['omelette','omelet'],['sulphur','sulfur'],['yoghurt','yogurt'],['yoghurts','yogurts'],['speciality','specialty'],['mollusc','mollusk'],['liquorice','licorice'],['spelt','spelled'],['learnt','learned'],['dreamt','dreamed'],['annexe','annex']].forEach(([a,b])=>add(a,b));
 return m})();
const US_RX=new RegExp("\\b("+Object.keys(US_MAP).sort((a,b)=>b.length-a.length).join('|')+")\\b","gi");
function usCase(src,us){if(src===src.toUpperCase()&&src.length>1)return us.toUpperCase();if(src[0]===src[0].toUpperCase())return us[0].toUpperCase()+us.slice(1);return us}
function usWord(w){const s=String(w==null?'':w);const k=s.toLowerCase();return US_MAP[k]?usCase(s,US_MAP[k]):s}
function usText(t){return String(t==null?'':t).replace(US_RX,m=>usCase(m,US_MAP[m.toLowerCase()]))}
