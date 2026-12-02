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
    } else {
      /* For topics without a safe topic-specific generator, cycle the lesson's own verified check question. */
      questions.push({...lesson,q:(i%2?'Try again: ':'Practice: ')+lesson.q});
    }
  }
  return questions;
}