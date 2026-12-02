/* Topic-based practice bank: 30 fresh questions per supported Mathematics lesson. */
function buildLessonPractice(lesson, subjectId) {
  if (subjectId !== 'math') return [lesson];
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
