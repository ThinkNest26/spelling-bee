/* 🇺🇸 Ready-made American spelling lists, Kindergarten – Grade 5.
   Each list follows a Common Core State Standard for English Language Arts (Language L.x.2 spelling,
   Reading Foundational Skills RF.x.3 phonics and word analysis, Language L.x.4 Greek and Latin roots).
   Words use American spelling. They are suggestions for teachers to review and adapt. */
window.CC_GRADES=[
 {g:0,name:'Kindergarten',units:[
  {id:'cck-1',t:'Short-vowel words',code:'L.K.2.d',note:'Spell simple words phonetically',w:'cat hat map sit pig dog hot run sun bed'},
  {id:'cck-2',t:'Sight words 1',code:'RF.K.3.c',note:'Read common high-frequency words by sight',w:'the of to you she my is are do does'},
  {id:'cck-3',t:'Sight words 2',code:'RF.K.3.c',note:'Read common high-frequency words by sight',w:'a I and see we can go like he it'},
  {id:'cck-4',t:'Short and long vowels',code:'RF.K.3.b',note:'Long and short sounds for the five vowels',w:'can cane hop hope kit kite tub tube'}]},
 {g:1,name:'Grade 1',units:[
  {id:'cc1-1',t:'Consonant digraphs (sh, ch, th, wh, ck)',code:'RF.1.3.a',note:'Spelling-sound correspondences for common consonant digraphs',w:'ship shop chin chop thin that when whip duck fish'},
  {id:'cc1-2',t:'Final -e (magic e)',code:'RF.1.3.c',note:'Final -e conventions for long vowel sounds',w:'cake game bike time home rope cute tune'},
  {id:'cc1-3',t:'Vowel teams',code:'RF.1.3.c',note:'Common vowel teams for long vowel sounds',w:'rain play tree seed boat road blue moon'},
  {id:'cc1-4',t:'Endings -s, -ed, -ing',code:'RF.1.3.f',note:'Words with inflectional endings',w:'jumps jumped jumping helps helped looking played asked'},
  {id:'cc1-5',t:'Irregular words',code:'L.1.2.d',note:'Frequently occurring irregular words',w:'said was were they there have give live once could'}]},
 {g:2,name:'Grade 2',units:[
  {id:'cc2-1',t:'Long and short vowels',code:'RF.2.3.a',note:'Long and short vowels in one-syllable words',w:'hat hate pin pine not note cub cube'},
  {id:'cc2-2',t:'More vowel teams',code:'RF.2.3.b',note:'Additional common vowel teams',w:'snow grow toy boy coin cloud house night light paw'},
  {id:'cc2-3',t:'Two-syllable words with long vowels',code:'RF.2.3.c',note:'Two-syllable words with long vowels',w:'rainbow sailboat baseball pancake cupcake pillow playground'},
  {id:'cc2-4',t:'Prefixes and suffixes',code:'RF.2.3.d',note:'Words with common prefixes and suffixes',w:'unhappy redo replay helpful careful hopeless slowly kindness'},
  {id:'cc2-5',t:'Spelling patterns (cage → badge, boy → boil)',code:'L.2.2.d',note:'Generalize learned spelling patterns',w:'cage page badge edge bridge boy toy boil coin'},
  {id:'cc2-6',t:'Irregular words',code:'RF.2.3.f',note:'Grade-appropriate irregularly spelled words',w:'because again pretty would should laugh'}]},
 {g:3,name:'Grade 3',units:[
  {id:'cc3-1',t:'Doubling the last letter',code:'L.3.2.e',note:'Adding suffixes to base words (sitting)',w:'sitting running stopped hopped swimming clapped'},
  {id:'cc3-2',t:'Dropping the silent e',code:'L.3.2.e',note:'Adding suffixes to base words (smiled)',w:'smiled making hoping baked riding shining'},
  {id:'cc3-3',t:'Changing y to i',code:'L.3.2.e',note:'Adding suffixes to base words (cries, happiness)',w:'cries tried happiness babies carried funnier'},
  {id:'cc3-4',t:'Prefixes and suffixes',code:'RF.3.3.a',note:'Most common prefixes and derivational suffixes',w:'unkind dislike preview misspell thankful useless sadness quickly'},
  {id:'cc3-5',t:'Latin suffixes',code:'RF.3.3.b',note:'Words with common Latin suffixes',w:'comfortable visible action vacation adventure famous dangerous'},
  {id:'cc3-6',t:'High-frequency words',code:'L.3.2.e',note:'High-frequency and other studied words',w:'because favorite friend people often different'}]},
 {g:4,name:'Grade 4',units:[
  {id:'cc4-1',t:'Greek roots (graph, tele, phon)',code:'L.4.4.b',note:'Greek and Latin affixes and roots (telegraph, photograph, autograph)',w:'telegraph photograph autograph paragraph telephone microphone'},
  {id:'cc4-2',t:'Latin roots (port, dict, struct)',code:'L.4.4.b',note:'Greek and Latin affixes and roots',w:'transport export portable predict dictionary structure construct'},
  {id:'cc4-3',t:'Grade 4 words',code:'L.4.2.d',note:'Spell grade-appropriate words correctly',w:'beautiful believe calendar certain library separate surprise weird'},
  {id:'cc4-4',t:'Frequently confused words',code:'L.4.1.g',note:'Frequently confused words (to, too, two; there, their)',w:'their there to too two hear here which witch'}]},
 {g:5,name:'Grade 5',units:[
  {id:'cc5-1',t:'Greek and Latin roots',code:'L.5.4.b',note:'Greek and Latin affixes and roots (photograph, photosynthesis)',w:'photograph photosynthesis biology geography thermometer hydrant audience'},
  {id:'cc5-2',t:'Prefixes and suffixes',code:'L.5.4.b',note:'Greek and Latin affixes',w:'impossible irregular international submarine transportation disagreement'},
  {id:'cc5-3',t:'Grade 5 words',code:'L.5.2.e',note:'Spell grade-appropriate words correctly',w:'necessary environment government neighbor rhythm conscience temperature vegetable'}]}];
window.CC_UNIT=id=>{for(const g of window.CC_GRADES)for(const u of g.units)if(u.id===id)return Object.assign({grade:g.g,gname:g.name},u);return null};
