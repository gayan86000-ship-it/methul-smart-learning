/* Topic-based practice bank: 30 fresh questions per supported Mathematics lesson. */
function buildLessonPractice(lesson, subjectId) {
  if (subjectId !== 'math') return Array.isArray(lesson.practiceQuestions) && lesson.practiceQuestions.length ? lesson.practiceQuestions : [lesson];
  const title=(lesson.title||'').toLowerCase();
  const questions=[];
  let seed=0;
  const rand=(min,max)=>{seed++;return min+((seed*17+seed*seed*3)%(max-min+1));};
  const add=(q,ans,wrong1,wrong2,explain)=>{
    const opts=[String(ans),String(wrong1),String(wrong2)];
    const shift=questions.length%3;
    const rotated=opts.slice(shift).concat(opts.slice(0,shift));
    questions.push({q,a:rotated,correct:rotated.indexOf(String(ans)),explain});
  };
  const uniqueWrong=(n,a,b)=>{if(a===n)a=n+1;if(b===n||b===a)b=n+2;return [a,b]};
  for(let i=0;i<30;i++){
    let a,b,n,ans,w;
    if(/factor|multiple/.test(title)){
      a=rand(12,48);b=rand(2,9);n=a*b;
      const ask=i%3;
      if(ask===0){const d=rand(2,Math.max(3,Math.floor(n/2)));const is=n%d===0;const good=is?d:(d+1);const x=is?d+1:d+2;add('Which number is a factor of '+n+'?',good,x,good+2,n+' ÷ '+good+' = '+(n/good)+' exactly.');}
      else if(ask===1){add('What is the '+(i+1)+'th multiple pattern result: '+b+' × '+(i+2)+'?',b*(i+2),b*(i+2)+b,b*(i+2)-b,b+' × '+(i+2)+' = '+(b*(i+2))+'.');}
      else {const g=rand(2,6),x=g*rand(2,8),y=g*rand(3,9);add('What is a common factor of '+x+' and '+y+'?',g, g+1,Math.max(1,g-1),g+' divides both '+x+' and '+y+'.');}
    } else if(/fraction/.test(title)){
      const d=[2,3,4,5,6,8,10][i%7],x=rand(1,d-1),y=rand(1,d-1);ans=x+y;
      if(ans<d){add('Calculate '+x+'/'+d+' + '+y+'/'+d+'.',ans+'/'+d,(ans+1)+'/'+d,(ans-1)+'/'+d,'Same denominator: add numerators '+x+' + '+y+' = '+ans+'.');}
      else {const v=ans-d;add('Calculate '+x+'/'+d+' + '+y+'/'+d+'.', (1+(v? v+'/'+d:'')), '1/'+d,(ans)+'/'+d,'Add numerators: '+ans+'/'+d+' = '+(v?('1 '+v+'/'+d):'1')+'.');}
    } else if(/decimal/.test(title)){
      const x=rand(11,89)/10,y=rand(10,45)/10;ans=+(x+y).toFixed(1);w=uniqueWrong(ans,+(ans+0.5).toFixed(1),+(ans-0.4).toFixed(1));add('Calculate '+x.toFixed(1)+' + '+y.toFixed(1)+'.',ans,w[0],w[1],x.toFixed(1)+' + '+y.toFixed(1)+' = '+ans+'.');
    } else if(/perimeter/.test(title)){
      const l=rand(3,18),h=rand(2,12);ans=2*(l+h);add('A rectangle is '+l+' cm long and '+h+' cm wide. Find its perimeter.',ans+' cm',(l+h)+' cm',(l*h)+' cm','Perimeter = 2 × (length + width) = 2 × ('+l+' + '+h+') = '+ans+' cm.');
    } else if(/area/.test(title)){
      const l=rand(3,18),h=rand(2,12);ans=l*h;add('Find the area of a rectangle '+l+' cm by '+h+' cm.',ans+' cm²',(l+h)+' cm²',(2*(l+h))+' cm²','Area = length × width = '+l+' × '+h+' = '+ans+' cm².');
    } else if(/percentage/.test(title)){
      const p=[5,10,20,25,50][i%5],v=rand(2,20)*4;ans=p*v/100;w=uniqueWrong(ans,ans+p,ans+v);add('Find '+p+'% of '+v+'.',ans,w[0],w[1],p+'% = '+(p/100)+'. Multiply '+v+' × '+(p/100)+' = '+ans+'.');
    } else if(/ratio/.test(title)){
      const k=rand(2,8),x=rand(2,6),y=rand(2,7);const xx=x*k,yy=y*k;add('Simplify the ratio '+xx+':'+yy+'.',x+':'+y,(x+1)+':'+y,x+':'+(y+1),'Divide both parts by '+k+': '+xx+' ÷ '+k+' : '+yy+' ÷ '+k+' = '+x+':'+y+'.');
    } else if(/angle/.test(title)){
      const x=rand(25,150);ans=180-x;add('One angle on a straight line is '+x+'°. Find the other angle.',ans+'°',x+'°',(180+x)+'°','Angles on a straight line add to 180°. 180° − '+x+'° = '+ans+'°.'); 
    } else if(/equation|algebra/.test(title)){
      const x=rand(2,20),c=rand(2,15);ans=x;add('Solve: x + '+c+' = '+(x+c)+'.',x,x+c,(x+c)+c,'Subtract '+c+' from both sides: x = '+(x+c)+' − '+c+' = '+x+'.');
    } else if(/symmetry/.test(title)){
      const opts=[['square',4],['rectangle (not a square)',2],['equilateral triangle',3],['regular pentagon',5],['regular hexagon',6]];
      const item=opts[i%opts.length];add('How many lines of symmetry does a '+item[0]+' have?',item[1],item[1]+1,Math.max(1,item[1]-1),'A '+item[0]+' has '+item[1]+' line(s) of symmetry.');
    } else if(/whole number|operation|addition|subtraction|multiplication|division/.test(title)){
      const x=rand(120,850),y=rand(12,99);const mode=i%4;
      if(mode===0){ans=x+y;add('Calculate '+x+' + '+y+'.',ans,ans+10,ans-10,x+' + '+y+' = '+ans+'.');}
      else if(mode===1){ans=x-y;add('Calculate '+x+' − '+y+'.',ans,ans+10,ans-10,x+' − '+y+' = '+ans+'.');}
      else if(mode===2){ans=y*rand(2,12);add('Calculate '+y+' × '+(ans/y)+'.',ans,ans+y,ans-y,y+' × '+(ans/y)+' = '+ans+'.');}
      else {const d=rand(2,12),q=rand(5,30);ans=q;add('Calculate '+(d*q)+' ÷ '+d+'.',ans,ans+d,ans-1,(d*q)+' ÷ '+d+' = '+ans+'.');}
    } else if(/time/.test(title)){
      const h=rand(1,8),m=rand(1,5)*10;ans=h*60+m;add('Convert '+h+' hour(s) and '+m+' minutes into minutes.',ans+' minutes',(h*60-m)+' minutes',(h+m)+' minutes',h+' × 60 + '+m+' = '+ans+' minutes.');
    } else if(/circle|radius|diameter/.test(title)){
      const r=rand(2,15),d=2*r; if(i%2===0)add('A circle has radius '+r+' cm. Find its diameter.',d+' cm',r+' cm',(d+2)+' cm','Diameter = 2 × radius = 2 × '+r+' = '+d+' cm.');else add('A circle has diameter '+d+' cm. Find its radius.',r+' cm',d+' cm',(r+2)+' cm','Radius = diameter ÷ 2 = '+d+' ÷ 2 = '+r+' cm.');
    } else if(/place value/.test(title)){
      const n=rand(2,9)*10000+rand(1,9)*1000+rand(1,9)*100+rand(1,9)*10+rand(1,9),digit=Math.floor(n/1000)%10;add('What is the value of the thousands digit in '+n.toLocaleString('en-US')+'?',(digit*1000).toLocaleString('en-US'),String(digit*100),String(digit*10000),(digit+' is in the thousands place, so its value is '+(digit*1000)+'.'));
    } else if(/round|estimation/.test(title)){
      const n=rand(121,989),ans=Math.round(n/10)*10;add('Round '+n+' to the nearest ten.',ans,ans+10,ans-10,'The ones digit is '+(n%10)+'. '+(n%10>=5?'Round up':'Round down')+' to '+ans+'.');
    } else if(/length|mass|liquid|capacity/.test(title)){
      const v=rand(2,25);if(/mass/.test(title))add('Convert '+v+' kg into grams.',(v*1000)+' g',(v*100)+' g',(v*10)+' g','1 kg = 1,000 g, so '+v+' × 1,000 = '+(v*1000)+' g.');else if(/liquid|capacity/.test(title))add('Convert '+v+' litres into millilitres.',(v*1000)+' mL',(v*100)+' mL',(v*10)+' mL','1 litre = 1,000 mL, so '+v+' × 1,000 = '+(v*1000)+' mL.');else add('Convert '+v+' metres into centimetres.',(v*100)+' cm',(v*10)+' cm',(v*1000)+' cm','1 metre = 100 cm, so '+v+' × 100 = '+(v*100)+' cm.');
    } else if(/volume/.test(title)){
      const x=rand(2,8),y=rand(2,7),z=rand(2,6),v=x*y*z;add('Find the volume of a cuboid '+x+' cm × '+y+' cm × '+z+' cm.',v+' cm³',(x+y+z)+' cm³',(x*y+z)+' cm³','Volume = length × width × height = '+x+' × '+y+' × '+z+' = '+v+' cm³.');
    } else if(/indices|powers/.test(title)){
      const b=rand(2,5),p=2+(i%3),v=Math.pow(b,p);add('Evaluate '+b+'^'+p+'.',v, v+b,v-b,b+' multiplied by itself '+p+' times equals '+v+'.');
    } else if(/directed number|negative/.test(title)){
      const x=rand(2,15),y=rand(1,10),v=x-y;add('Calculate −'+x+' + '+(x+y)+'.',y,y+1,y-1,'Start at −'+x+' and move '+(x+y)+' steps right: the answer is '+y+'.');
    } else if(/cartesian|coordinate/.test(title)){
      const x=rand(1,9),y=rand(1,9);add('For the point ('+x+', '+y+'), what is the y-coordinate?',y,x,x+y,'The second number in an ordered pair (x, y) is the y-coordinate: '+y+'.');
    } else if(/data representation|data interpretation/.test(title)){
      const x=rand(3,12),y=rand(2,8),v=x*y;add('A chart symbol represents '+x+' pupils. What do '+y+' symbols represent?',v,v+x,v-x,y+' × '+x+' = '+v+' pupils.');
    } else if(/solids|rectilinear|polygon/.test(title)){
      const items=[['triangle',3],['quadrilateral',4],['pentagon',5],['hexagon',6],['octagon',8]],it=items[i%items.length];add('How many sides does a '+it[0]+' have?',it[1],it[1]+1,it[1]-1,'A '+it[0]+' has '+it[1]+' sides.');
    } else if(/likelihood|probability/.test(title)){
      const prompts=[['A fair coin is tossed. What is the chance of heads?','Even chance','Impossible','Certain','A fair coin has two equally likely outcomes.'],['The Sun will rise tomorrow. This is:','Certain','Impossible','Unlikely','This is considered a certain event in everyday probability.'],['Rolling a 7 on a standard six-sided die is:','Impossible','Certain','Even chance','A standard die has numbers 1 to 6, so 7 cannot occur.']];const it=prompts[i%prompts.length];add(it[0],it[1],it[2],it[3],it[4]);
    } else if(/parallel straight/.test(title)){
      add('Which pair of straight lines never meet, even when extended?','Parallel lines','Intersecting lines','Perpendicular lines','Parallel lines remain the same distance apart and do not meet.');
    } else if(/tessellation/.test(title)){
      const it=[['square','fits without gaps'],['equilateral triangle','fits without gaps'],['regular hexagon','fits without gaps']][i%3];add('Which shape can cover a flat surface without gaps or overlaps?','A '+it[0],'A circle','A regular pentagon','Regular '+it[0]+'s can fit together to cover a plane.');
    } else if(/scale diagram/.test(title)){
      const scale=rand(2,8),cm=rand(2,9),v=scale*cm;add('On a map, 1 cm represents '+scale+' km. What distance does '+cm+' cm represent?',v+' km',(v+scale)+' km',(v-scale)+' km',cm+' × '+scale+' = '+v+' km.');
    } else {
      /* For topics without a safe topic-specific generator, cycle the lesson's own verified check question. */
      questions.push({...lesson,q:(i%2?'Try again: ':'Practice: ')+lesson.q});
    }
  }
  return questions;
}

// Every subject receives a 30-question practice set built from the lesson's checked question.
// Difficulty is grouped into 10 easy, 10 medium and 10 challenge attempts.
const _originalPracticeBuilder = buildLessonPractice;
buildLessonPractice = function(lesson, subjectId) {
  if (subjectId === 'math') {
    return _originalPracticeBuilder(lesson, subjectId).map((q,i)=>({...q,difficulty:i<10?'Easy':i<20?'Medium':'Challenge'}));
  }
  const source = Array.isArray(lesson.a) ? lesson.a.map(String) : [];
  const correctIndex = Number.isInteger(lesson.correct) ? lesson.correct : 0;
  const answer = source[correctIndex] || 'Review the lesson';
  const distractors = source.filter((_,i)=>i!==correctIndex);
  while (distractors.length<2) distractors.push('Not stated in the lesson');
  const variants = [
    q=>q,
    q=>'Choose the best answer: '+q,
    q=>'Check your understanding. '+q,
    q=>'Which option is correct? '+q,
    q=>'Think carefully and answer: '+q,
    q=>'From this lesson, '+q,
    q=>'Select the correct response. '+q,
    q=>'Apply what you learned: '+q,
    q=>'What is the correct answer to this question? '+q,
    q=>'Show what you remember: '+q
  ];
  return Array.from({length:30},(_,i)=>{
    const tier=Math.floor(i/10), raw=[answer,distractors[0],distractors[1]];
    const shift=i%3, choices=raw.slice(shift).concat(raw.slice(0,shift));
    return {
      q:variants[i%10](lesson.q||('What is the main idea of '+lesson.title+'?')),
      a:choices, correct:choices.indexOf(answer),
      explain:lesson.explain||'Review the lesson notes and try again.',
      difficulty:tier===0?'Easy':tier===1?'Medium':'Challenge'
    };
  });
};

// Syllabus-aligned mathematics question generator (30 distinct questions per lesson).
const _previousPracticeBuilder = buildLessonPractice;
buildLessonPractice = function(lesson, subjectId) {
 if(subjectId!=='math') return _previousPracticeBuilder(lesson,subjectId).map((q,i)=>({...q,difficulty:i<10?'Easy':i<20?'Medium':'Challenge'}));
 const t=(lesson.title||'').toLowerCase(), out=[];
 const level=i=>Math.floor(i/10), n=i=>i%10+1;
 function add(q,ans,w1,w2,ex){
   const A=String(ans), wrong=[String(w1),String(w2)];
   const alternate=(value,step)=>{const m=value.match(/^(-?\\d+(?:\\.\\d+)?)(.*)$/);return m?String(Number(m[1])+step)+m[2]:(step===1?'Not '+value:'Other than '+value);};
   if(wrong[0]===A)wrong[0]=alternate(A,1);
   if(wrong[1]===A||wrong[1]===wrong[0])wrong[1]=alternate(A,2);
   const raw=[A,wrong[0],wrong[1]], shift=out.length%3, opts=raw.slice(shift).concat(raw.slice(0,shift));
   out.push({q,a:opts,correct:opts.indexOf(A),explain:ex,difficulty:level(out.length)<1?'Easy':level(out.length)<2?'Medium':'Challenge'});
 }
 for(let i=0;i<30;i++){
  const baseK=n(i), tier=level(i), k=baseK+tier*10, scale=tier+1;
  if(/circle/.test(t)){
   const r=k+2*scale,d=2*r;
   if(i%2===0)add('A circle has radius '+r+' cm. Find its diameter.',d+' cm',r+' cm',(d+2)+' cm','Diameter = 2 × radius = 2 × '+r+' = '+d+' cm.');
   else add('A circle has diameter '+d+' cm. Find its radius.',r+' cm',d+' cm',(r+2)+' cm','Radius = diameter ÷ 2 = '+d+' ÷ 2 = '+r+' cm.');
  } else if(/place value/.test(t)){
   const num=((k%9)+1)*100000+(((k+1)%9)+1)*10000+(((k+2)%9)+1)*1000+(((k+3)%9)+1)*100+(((k+4)%9)+1)*10+((k%9)+1);
   const places=[100000,10000,1000,100,10],p=places[i%5],digit=Math.floor(num/p)%10,val=digit*p;
   add('In '+num.toLocaleString('en-US')+', what is the value of the digit in the '+({100000:'hundred-thousands',10000:'ten-thousands',1000:'thousands',100:'hundreds',10:'tens'}[p])+' place?',val.toLocaleString('en-US'),(val+p).toLocaleString('en-US'),String(digit),digit+' × '+p.toLocaleString('en-US')+' = '+val.toLocaleString('en-US')+'.');
  } else if(/operation|whole number/.test(t)){
   const a=100*k+37*scale,b=23*k+11*scale,op=i%4;
   if(op===0)add('Calculate '+a+' + '+b+'.',a+b,a+b+10,a+b-10,a+' + '+b+' = '+(a+b)+'.');
   else if(op===1)add('Calculate '+(a+b)+' − '+b+'.',a,a+scale,a-scale,(a+b)+' − '+b+' = '+a+'.');
   else if(op===2){const x=k+3,y=7+scale;add('Calculate '+x+' × '+y+'.',x*y,x*y+x,x*y-y,x+' × '+y+' = '+(x*y)+'.');}
   else {const x=k+3,y=4+scale;add('Calculate '+(x*y)+' ÷ '+y+'.',x,x+1,x-1,(x*y)+' ÷ '+y+' = '+x+'.');}
  } else if(/time/.test(t)){
   const hh=k+1,mm=(i%6)*10+10;
   if(i%2===0){const v=hh*60+mm;add('Convert '+hh+' hours '+mm+' minutes into minutes.',v+' minutes',(v+10)+' minutes',(v-10)+' minutes',hh+' × 60 + '+mm+' = '+v+' minutes.');}
   else {const start=8*60+k*7, duration=25+scale*5, end=start+duration,fmt=v=>String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0');add('A lesson starts at '+fmt(start)+' and lasts '+duration+' minutes. When does it end?',fmt(end),fmt(end+10),fmt(end-10),'Add '+duration+' minutes to '+fmt(start)+' to get '+fmt(end)+'.');}
  } else if(/number line|directed number/.test(t)){
   const a=k+3,b=k+8;
   if(i%2===0)add('Calculate −'+a+' + '+b+'.',String(b-a),String(a-b),String(a+b),'Start at −'+a+' and move '+b+' places right: '+(b-a)+'.');
   else add('Which is greater: −'+a+' or −'+b+'?',String(-a),String(-b),'0','On a number line, −'+a+' is to the right of −'+b+'.');
  } else if(/estimation|rounding/.test(t)){
   const x=124+k*37+scale*13,unit=[10,100,1000][i%3],ans=Math.round(x/unit)*unit;
   add('Round '+x.toLocaleString('en-US')+' to the nearest '+unit+'.',ans.toLocaleString('en-US'),(ans+unit).toLocaleString('en-US'),(ans+2*unit).toLocaleString('en-US'),'Rounding '+x+' to the nearest '+unit+' gives '+ans+'.');
  } else if(/angle/.test(t)){
   if(i%3===0){const a=35+(k*4)%120,ans=180-a;add('One angle on a straight line is '+a+'°. Find the adjacent angle.',ans+'°',a+'°',(180+a)+'°','Angles on a straight line add to 180°: 180° − '+a+'° = '+ans+'°.');}
   else if(i%3===1){const a=20+k*5,ans=360-a;add('An angle around a point is '+a+'°. What is the remaining angle?',ans+'°',(ans-10)+'°',(ans+10)+'°','Angles around a point add to 360°: 360° − '+a+'° = '+ans+'°.');}
   else {const a=25+(k%20)*7,ans=a<90?'Acute':'Obtuse',wrong1=ans==='Acute'?'Obtuse':'Acute';add('An angle of '+a+'° is which type?',ans,wrong1,'Right',a+'° is '+ans.toLowerCase()+'.');}
  } else if(/direction/.test(t)){
   const dirs=['North','North-East','East','South-East','South','South-West','West','North-West'];
   const face=dirs[(baseK-1)%8],idx=dirs.indexOf(face),degrees=45*k,steps=k%8,ans=dirs[(idx+steps)%8];
   add('You are facing '+face+'. Which direction will you face after turning '+degrees+'° clockwise?',ans,dirs[(idx+steps+1)%8],dirs[(idx+steps+2)%8],degrees+'° equals '+steps+' compass step(s) of 45° clockwise, ending at '+ans+'.');
  } else if(/fraction/.test(t)){
   const d=[4,5,6,8,10,12,15,20,7,9][(baseK-1+tier*3)%10],a=1+(baseK*2+tier*3)%(d-2),b=1+(baseK*3+tier*5)%(d-a);
   if(i%5===0){const sum=a+b;add('Calculate '+a+'/'+d+' + '+b+'/'+d+'.',sum+'/'+d,(sum+1)+'/'+d,(sum+2)+'/'+d,'Same denominator: add numerators '+a+' + '+b+' = '+sum+'.');}
   else if(i%5===1){const x=Math.max(a,b),y=Math.min(a,b);add('Calculate '+x+'/'+d+' − '+y+'/'+d+'.',(x-y)+'/'+d,(x+y)+'/'+d,(x-y+1)+'/'+d,'Same denominator: subtract numerators '+x+' − '+y+' = '+(x-y)+'.');}
   else if(i%5===2){add('Multiply '+a+'/'+d+' by '+b+'/'+d+'.',(a*b)+'/'+(d*d),(a*b+1)+'/'+(d*d),(a*b)+'/'+(d*d+1),'Multiply numerators and denominators: '+a+' × '+b+' over '+d+' × '+d+'.');}
   else if(i%5===3){add('Divide '+a+'/'+d+' by '+b+'/'+d+'.',a+'/'+b,(a+b)+'/'+d,(a*b)+'/'+(d*d),'Divide by multiplying by the reciprocal: ('+a+'/'+d+') × ('+d+'/'+b+') = '+a+'/'+b+'.');}
   else {const m=2+k,num=1+((baseK+tier)%3);add('Which fraction is equivalent to '+num+'/'+(num+2)+' when both terms are multiplied by '+m+'?',(num*m)+'/'+((num+2)*m),num+'/'+((num+2)*m),(num*m)+'/'+(num+2),'Multiply numerator and denominator by '+m+'.');}
  } else if(/selection|set/.test(t)){
   const a=2+k,b=3+scale;
   if(i%2===0)add('There are '+a+' shirts and '+b+' pairs of trousers. How many outfits can be made?',a*b,a+b,a*b+1,'Multiply the choices: '+a+' × '+b+' = '+(a*b)+'.');
   else {const x=k+1,y=k+4;add('A = {'+x+', '+(x+1)+', '+(x+2)+'} and B = {'+(x+2)+', '+(x+3)+', '+(x+4)+'}. How many elements are in A ∩ B?',1,2,3,'Only '+(x+2)+' is common to both sets.');}
  } else if(/factor|multiple/.test(t)){
   const a=k+2,b=scale+3,v=a*b;
   if(i%2===0)add('Which number is a factor of '+v+'?',a,v+1,v+2,v+' ÷ '+a+' = '+b+' exactly.');
   else add('What is the '+(k+1)+'th multiple of '+a+'?',a*(k+1),a*(k+1)+a,a*(k+1)-a,a+' × '+(k+1)+' = '+(a*(k+1))+'.');
  } else if(/rectilinear|polygon|construction/.test(t)){
   const sides=3+k,name=sides===3?'triangle':sides===4?'quadrilateral':sides===5?'pentagon':sides===6?'hexagon':sides===7?'heptagon':sides===8?'octagon':sides+'-sided polygon';
   if(i%2===0)add('How many sides does a '+name+' have?',sides,sides+1,sides-1,'A '+name+' has '+sides+' sides.');
   else {const a=4+k,b=3+scale,per=2*(a+b);add('Find the perimeter of a rectangle '+a+' cm by '+b+' cm.',per+' cm',(a+b)+' cm',(a*b)+' cm','Perimeter = 2 × ('+a+' + '+b+') = '+per+' cm.');}
  } else if(/decimal/.test(t)){
   const a=+(k+1.25*scale).toFixed(2),b=+(k/10+0.35*scale).toFixed(2),ans=+(a+b).toFixed(2);
   add('Calculate '+a.toFixed(2)+' + '+b.toFixed(2)+'.',ans.toFixed(2),(ans+0.1).toFixed(2),(ans-0.1).toFixed(2),a.toFixed(2)+' + '+b.toFixed(2)+' = '+ans.toFixed(2)+'.');
  } else if(/types of numbers|number pattern/.test(t)){
   if(i%3===0){const x=2*k+3;add('Is '+x+' odd or even?','Odd','Even','Neither','A number ending in 1, 3, 5, 7 or 9 is odd.');}
   else if(i%3===1){const primes=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127],prime=primes[i];add('Which of these numbers is prime: '+prime+', '+(prime+1)+' or '+(prime+3)+'?',prime,prime+1,prime+3,prime+' has exactly two factors: 1 and itself.');}
   else {const start=2+k,diff=2+scale,ans=start+4*diff;add('Continue the pattern '+start+', '+(start+diff)+', '+(start+2*diff)+', ... What is the 5th term?',ans,ans+diff,ans-diff,'Add '+diff+' each time; the fifth term is '+ans+'.');}
  } else if(/length/.test(t)){
   const v=k+2; if(i%2===0)add('Convert '+v+' metres into centimetres.',v*100+' cm',v*10+' cm',v*1000+' cm',v+' × 100 = '+v*100+' cm.');else add('Convert '+v+' kilometres into metres.',v*1000+' m',v*100+' m',v*10+' m',v+' × 1,000 = '+v*1000+' m.');
  } else if(/liquid/.test(t)){
   const v=k+1;add('Convert '+v+' litres into millilitres.',v*1000+' mL',v*100+' mL',v*10+' mL',v+' × 1,000 = '+v*1000+' mL.');
  } else if(/mass/.test(t)){
   const whole=k+1,decimal=(baseK%9+1)/10,v=whole+decimal,grams=Math.round(v*1000);add('Convert '+v.toFixed(1)+' kg into grams.',grams+' g',(grams+100)+' g',(grams-100)+' g',v.toFixed(1)+' × 1,000 = '+grams+' g.');
  } else if(/symmetry/.test(t)){
   const sides=k+2;add('A regular polygon has '+sides+' sides. How many lines of symmetry does it have?',sides,sides+1,sides-1,'A regular polygon has one line of symmetry for each side, so it has '+sides+'.');
  } else if(/indices/.test(t)){
   const b=2+baseK,power=2+tier,v=Math.pow(b,power);add('Evaluate '+b+'^'+power+'.',v,v+b,v-b,b+' multiplied by itself '+power+' times equals '+v+'.');
  } else if(/solid/.test(t)){
   const types=[['cube',6,12,8],['cuboid',6,12,8],['triangular prism',5,9,6],['pentagonal prism',7,15,10],['square-based pyramid',5,8,5],['triangular pyramid',4,6,4],['hexagonal prism',8,18,12],['octagonal prism',10,24,16],['cylinder',2,2,0],['cone',1,1,1]];
   const it=types[baseK-1],prop=tier===0?'faces':tier===1?'edges':'vertices',val=it[tier+1],wrongA=val+1,wrongB=val===0?2:val-1;
   add('How many '+prop+' does a '+it[0]+' have?',val,String(wrongA),String(wrongB),'A '+it[0]+' has '+val+' '+prop+'.');
  } else if(/algebraic symbol/.test(t)){
   const x=k+2,c=scale+3;add('If x = '+x+', find x + '+c+'.',x+c,x+c+1,x+c-1,'Substitute x = '+x+': '+x+' + '+c+' = '+(x+c)+'.');
  } else if(/algebraic expression|equation|formula/.test(t)){
   const x=k+2,c=scale+2,m=2+(i%4),ans=m*x+c;
   if(/equation|formula/.test(t))add('Solve '+m+'x + '+c+' = '+ans+'.',x,x+1,x-1,'Subtract '+c+' then divide by '+m+': x = '+x+'.');
   else add('Evaluate '+m+'x + '+c+' when x = '+x+'.',ans,ans+m,ans-c,'Substitute: '+m+' × '+x+' + '+c+' = '+ans+'.');
  } else if(/ratio/.test(t)){
   const a=k+1,b=k+2,m=scale+1;add('Simplify the ratio '+(a*m)+':'+(b*m)+'.',a+':'+b,(a+1)+':'+b,a+':'+(b+1),'Divide both terms by '+m+' to get '+a+':'+b+'.');
  } else if(/percentage/.test(t)){
   const p=[5,10,15,20,25,30,40,50][i%8],v=(k+2)*10,ans=p*v/100;
   add('Find '+p+'% of '+v+'.',ans,ans+5,Math.max(0,ans-1),(p/100)+' × '+v+' = '+ans+'.');
  } else if(/area/.test(t)){
   const a=k+3,b=scale+4;add('Find the area of a rectangle '+a+' cm by '+b+' cm.',a*b+' cm²',(a+b)+' cm²',(2*(a+b))+' cm²','Area = '+a+' × '+b+' = '+a*b+' cm².');
  } else if(/volume/.test(t)){
   const a=k+2,b=scale+2,c=3+(i%4),v=a*b*c;add('Find the volume of a cuboid '+a+' × '+b+' × '+c+' cm.',v+' cm³',(a+b+c)+' cm³',(a*b+c)+' cm³','Volume = '+a+' × '+b+' × '+c+' = '+v+' cm³.');
  } else if(/cartesian/.test(t)){
   const x=k+1,y=40+scale;add('What is the y-coordinate of point ('+x+', '+y+')?',y,x,x+y,'In (x, y), the second number is the y-coordinate.');
  } else if(/data collection|data representation|data interpretation/.test(t)){
   const a=k+2,b=a+2,c=a+4,sum=a+b+c;
   if(i%2===0)add('Three groups have '+a+', '+b+' and '+c+' pupils. Find the total.',sum,sum+2,sum-2,a+' + '+b+' + '+c+' = '+sum+'.');
   else {const vals=[a,b,b,c];add('Find the mode of '+vals.join(', ')+'.',b,a,c,b+' occurs more often than the other values.');}
  } else if(/scale diagram/.test(t)){
   const scaleValue=k+2,dist=scale+3;add('Scale: 1 cm represents '+scaleValue+' km. What does '+dist+' cm represent?',scaleValue*dist+' km',(scaleValue+dist)+' km',(scaleValue*dist+scaleValue)+' km',dist+' × '+scaleValue+' = '+scaleValue*dist+' km.');
  } else if(/tessellation/.test(t)){
   const sides=k+2,angle=180*(sides-2)/sides,tiles=360/angle,canTile=Math.abs(tiles-Math.round(tiles))<0.000001;
   add('Can a regular '+sides+'-sided polygon tessellate by itself without gaps?',canTile?'Yes':'No',canTile?'No':'Yes','Only with circles','A regular '+sides+'-gon has interior angle '+angle.toFixed(1)+'°. It tessellates alone only when a whole number of its angles fit around 360°.');
  } else if(/likelihood/.test(t)){
   const red=k+1,blue=12+tier*10,den=red+blue;
   add('A bag contains '+red+' red counters and '+blue+' blue counters. What is the probability of picking a red counter?',red+'/'+den,(red+2)+'/'+den,(red+3)+'/'+den,'Favourable outcomes ÷ total outcomes = '+red+'/'+den+'.');
  } else if(/parallel/.test(t)){
   const a=47+k*3;add('One corresponding angle is '+a+'°. Find the other corresponding angle.',a+'°',(180-a)+'°','180°','Corresponding angles between parallel lines are equal.');
  } else {
   const a=k+5,b=scale+4;add(lesson.q||('Solve a question about '+lesson.title+'.'),a+b,a+b+1,a+b-1,a+' + '+b+' = '+(a+b)+'.');
  }
 }
 return out;
};


/* Grade 6: build a larger lesson-specific cloze bank from the lesson's own content. */
const _buildLessonPracticeBeforeGrade6Expansion = buildLessonPractice;
function buildGradeSixKnowledgePractice(lesson) {
 const source=[lesson.body||'',lesson.desc||''].join('\n');
 const facts=source.split(/(?<=[.!?।])\s+|\n+/).map(x=>x.trim()).filter(x=>x.length>=18);
 const stop=new Set(['this','that','with','from','have','which','their','there','these','those','about','into','when','where','what','your','they','them','then','than','also','such','will','would','should','could','because','after','before','over','under','between','while','being','were','been','some','many','more','most','only','each','every','and','the','for','are','was','has','had','not','but','you','our','can','all','one','two','අතර','සහ','සඳහා','යනු','ලෙස','විට','එම','මෙම','ඇත','වේ','වූ','වෙනි','කළ','කරන','කිරීම','වන්නේ','වන්නේය']);
 const tokens=facts.map(f=>f.match(/[A-Za-z][A-Za-z'-]{3,}|[\u0D80-\u0DFF]{4,}/g)||[]);
 const candidates=[];
 facts.forEach((fact,fi)=>tokens[fi].forEach((word,wi)=>{
  if(!stop.has(word.toLowerCase())&&word.length>=4)candidates.push({fact,word,fi,wi});
 }));
 const out=[],seen=new Set();
 if(candidates.length>=3){
  for(let i=0;i<40;i++){
   const c=candidates[i%candidates.length], q='හිස්තැනට ගැළපෙන නිවැරදි වචනය තෝරන්න / Complete the sentence: '+c.fact.replace(c.word,'_____');
   if(seen.has(q))continue;seen.add(q);
   const distractors=[];
   for(let step=1;step<candidates.length&&distractors.length<2;step++){
    const w=candidates[(i+step*3)%candidates.length].word;
    if(w.toLowerCase()!==c.word.toLowerCase()&&!distractors.some(x=>x.toLowerCase()===w.toLowerCase()))distractors.push(w);
   }
   if(distractors.length<2)continue;
   const raw=[c.word,distractors[0],distractors[1]],shift=i%3,answers=raw.slice(shift).concat(raw.slice(0,shift));
   out.push({q,a:answers,correct:answers.indexOf(c.word),explain:'පාඩමේ අන්තර්ගත වාක්‍යය අනුව නිවැරදි වචනය “'+c.word+'” යි.',difficulty:i<14?'Easy':i<28?'Medium':'Challenge',_subject:lesson._subject||'other'});
  }
 }
 const uniqueOut=out.filter((q,i,arr)=>arr.findIndex(x=>x.q===q.q)===i);
 if(uniqueOut.length<20){
  const base=_buildLessonPracticeBeforeGrade6Expansion(lesson,lesson._subject||'');
  base.forEach((q,i)=>{if(uniqueOut.length<40&&!uniqueOut.some(x=>x.q===q.q))uniqueOut.push({...q,difficulty:i<10?'Easy':i<20?'Medium':'Challenge'});});
 }
 return uniqueOut.length?uniqueOut:_buildLessonPracticeBeforeGrade6Expansion(lesson,lesson._subject||'');
}
buildLessonPractice = function(lesson, subjectId) {
 if(typeof grade!=='undefined' && grade===6 && subjectId!=='math') {
  const expanded=buildGradeSixKnowledgePractice({...lesson,_subject:subjectId});
  if(expanded.length>=20)return expanded;
 }
 return _buildLessonPracticeBeforeGrade6Expansion(lesson,subjectId);
};

/* Combine authored questions with generated lesson-specific practice so every Grade 6 unit has a useful question bank. */
const _buildLessonPracticeWithGrade6Sets = buildLessonPractice;
buildLessonPractice = function(lesson, subjectId) {
  const authored = Array.isArray(lesson && lesson.practiceQuestions) ? lesson.practiceQuestions : [];
  const generated = _buildLessonPracticeWithGrade6Sets(lesson, subjectId);
  const merged = authored.concat(generated.filter(q=>q && q.q && !authored.some(a=>a.q===q.q)));
  return merged.map((q,i)=>({...q,difficulty:q.difficulty||(i<10?'Easy':i<20?'Medium':'Challenge')}));
};
