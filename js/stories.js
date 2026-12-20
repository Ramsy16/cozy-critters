/* Story Time: original read-aloud picture books starring the guides and the stuffed animals.
   lvl 1 = Pre-K (listen), 2 = K-1 (early reader), 3 = 2nd+ (chapter-style).
   art: guide ids (neve, luma, biscuit), stuffed-animal ids, or ICONS keys.
   ask: one think-about-it question at the end [question, right answer, other answers...] */
const BOOKS=[
 {id:'snowball',lvl:1,title:'Neve and the Snowball',pages:[
  {art:['neve'],t:'Princess Neve made a tiny snowball.'},
  {art:['neve','bunny'],t:'Clover Bunny gave it a push. It rolled and rolled.'},
  {art:['bunny','bear'],t:'It grew big. It grew bigger!'},
  {art:['neve','bear','bunny'],t:'Now it is a snow friend. Hello, snow friend!'}],
  ask:['What did the snowball turn into?','a snow friend','a cake','a boat']},
 {id:'lostball',lvl:1,title:'Where Is the Ball?',pages:[
  {art:['biscuit','ball'],t:'Biscuit has a red ball. Bounce, bounce!'},
  {art:['biscuit','box'],t:'Oh no! Where did it go? Is it in the box? No.'},
  {art:['biscuit','bed'],t:'Is it under the bed? No.'},
  {art:['dog','ball'],t:'Pip Pup has it! Now they can play together.'}],
  ask:['Who had the ball?','Pip Pup','the box','the bed']},
 {id:'moonnight',lvl:1,title:'Goodnight, Moon Friends',pages:[
  {art:['moon','owl'],t:'The moon is up. Hoot Owl says hoo, hoo.'},
  {art:['bear','bed'],t:'Benny Bear gets into bed.'},
  {art:['cat','star'],t:'Mitten Kitty counts the stars. One, two, three.'},
  {art:['neve','moon'],t:'Goodnight, friends. Sweet dreams!'}],
  ask:['What does Hoot Owl say?','hoo, hoo','moo, moo','quack, quack']},
 {id:'bakery',lvl:1,title:'Rosie Bakes a Cake',pages:[
  {art:['pig','egg'],t:'Rosie Pig wants to bake. She gets an egg.'},
  {art:['pig','spoon'],t:'Stir, stir, stir with a big spoon.'},
  {art:['pig','cake'],t:'Into the oven it goes. Now it is a cake!'},
  {art:['pig','bear','bunny','cake'],t:'Rosie shares the cake with all her friends.'}],
  ask:['What did Rosie do with the cake?','she shared it','she hid it','she lost it']},

 {id:'stage',lvl:2,title:'Luma Sings Again',pages:[
  {art:['luma','star'],t:'Luma and the Starlight Five had a big show tonight.'},
  {art:['luma'],t:'Luma sang the first line, but her voice went squeak! Some kids giggled.'},
  {art:['luma','unicorn'],t:'Starla Unicorn said, "Take a big breath. You can try again."'},
  {art:['luma','unicorn','star'],t:'Luma took a big breath and sang loud and clear. Everyone cheered!'}],
  ask:['What helped Luma sing again?','a big breath and trying again','running away','a new hat']},
 {id:'frogjump',lvl:2,title:'Freddie Frog Can Not Jump',pages:[
  {art:['frog'],t:'Freddie Frog could not jump very far. Plop! He landed in the mud.'},
  {art:['frog','fox'],t:'Ginger Fox said, "Bend your legs and push hard."'},
  {art:['frog'],t:'Freddie tried and tried. Each day he went a bit farther.'},
  {art:['frog','fox','tree'],t:'At last he jumped over the log! Practice made him strong.'}],
  ask:['Why could Freddie jump the log at the end?','he practiced every day','he got wings','the log was gone']},
 {id:'shadow',lvl:2,title:"Biscuit's Shadow",pages:[
  {art:['biscuit','sun'],t:'Biscuit saw a dark dog on the grass. It moved when he moved!'},
  {art:['biscuit'],t:'He barked at it. He ran from it. It came with him.'},
  {art:['biscuit','owl','sun'],t:'Hoot Owl laughed. "That is your shadow. The sun is behind you."'},
  {art:['biscuit','tree'],t:'Biscuit stood in the shade of a tree. His shadow went away!'}],
  ask:['What made the shadow?','the sun shining behind Biscuit','another dog','the rain']},
 {id:'boatday',lvl:2,title:'Waddles and the Boat',pages:[
  {art:['penguin','boat'],t:'Waddles Penguin made a boat from a box. Would it float?'},
  {art:['penguin','box'],t:'He put it in the water. The box got soft and wet. Glub, glub!'},
  {art:['penguin','elephant'],t:'Ellie Elephant said, "Try something that keeps water out."'},
  {art:['penguin','boat','fish'],t:'Waddles made a boat from a plastic cup. It floated! The fish waved.'}],
  ask:['Why did the box boat sink?','it got wet and soft','it was too red','a fish pushed it']},

 {id:'iceroad',lvl:3,title:'The Ice Bridge',pages:[
  {art:['neve','fox'],t:'The river between the two villages was too wide to cross. Ginger Fox had not seen her cousins all winter, and she missed them.'},
  {art:['neve'],t:'Princess Neve had an idea. She could freeze the water into a bridge. But a thin bridge might crack, so she needed a plan.'},
  {art:['neve','owl'],t:'Hoot Owl suggested building it in layers. Neve froze one thin layer, waited, then froze another on top. Layer after layer, the ice grew thick and strong.'},
  {art:['neve','fox','bunny'],t:'When it was ready, Ginger Fox tested it with one paw, then raced across. Her cousins cheered on the other side. Patience had built something strong.'}],
  ask:['Why did Neve build the bridge in layers?','so the ice would be thick and strong','so it would melt fast','because she was bored']},
 {id:'starmap',lvl:3,title:'The Missing Star',pages:[
  {art:['luma','star'],t:'Every night, Luma counted the stars in her favorite shape, the Kite. Tonight one star was missing, and she was worried.'},
  {art:['luma','moon'],t:'She made a list of clues. The sky was not cloudy. The moon was bright. The missing star was the one closest to the moon.'},
  {art:['luma','owl'],t:'Hoot Owl explained that a very bright moon can wash out the light of a nearby star, the way a flashlight hides a candle.'},
  {art:['luma','star','moon'],t:'A week later the moon had moved across the sky. Luma looked up, and there was the star, shining right where it belonged.'}],
  ask:['Why could Luma not see the star?','the bright moon was too close to it','the star fell down','clouds covered it']},
 {id:'garden',lvl:3,title:'The Garden Plan',pages:[
  {art:['biscuit','apple'],t:'Biscuit wanted to plant a garden. He planted twelve seeds in a row, but the next morning birds had eaten four of them.'},
  {art:['biscuit','lion'],t:'Leo Lion asked, "How many seeds are left?" Biscuit counted carefully. Twelve take away four left eight seeds.'},
  {art:['biscuit','lion','box'],t:'They built a little fence of sticks and string to keep the birds away. Then they watered the seeds every morning.'},
  {art:['biscuit','tree','apple'],t:'Weeks later, eight tall plants stood in the sun. Biscuit had learned that a good garden needs a good plan.'}],
  ask:['How many seeds were left after the birds ate four?','eight','twelve','four']},
 {id:'kindness',lvl:3,title:'The New Friend',pages:[
  {art:['elephant'],t:'Ellie Elephant was new at the playground. She was much bigger than everyone else, and she worried that nobody would want to play with her.'},
  {art:['elephant','cat','bunny'],t:'Mitten Kitty noticed Ellie standing alone by the fence. Mitten remembered how lonely her own first day had felt.'},
  {art:['cat','elephant','ball'],t:'"We need someone tall to get our ball out of the tree," Mitten said. Ellie reached up with her trunk and gently lifted it down.'},
  {art:['elephant','cat','bunny','bear'],t:'Soon everyone was laughing together. Ellie learned that being different can be a gift, and Mitten learned that one kind word can change a whole day.'}],
  ask:['Why did Mitten Kitty talk to Ellie?','she remembered feeling lonely','she wanted a snack','Ellie was loud']}
];
