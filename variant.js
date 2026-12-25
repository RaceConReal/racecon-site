export function start960(n){
 if(!Number.isInteger(n)||n<0||n>959)throw Error('Chess960 position');
 const rank=Array(8).fill('');let k=n;
 rank[(k%4)*2+1]='B';k=Math.floor(k/4);
 rank[(k%4)*2]='B';k=Math.floor(k/4);
 const empty=()=>rank.map((p,i)=>p?-1:i).filter(i=>i>=0);
 rank[empty()[k%6]]='Q';k=Math.floor(k/6);
 const pairs=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)pairs.push([i,j]);
 const free=empty();for(const i of pairs[k])rank[free[i]]='N';
 empty().forEach((i,j)=>rank[i]='RKR'[j]);
 const row=rank.join(''),rights=rank.flatMap((p,i)=>p==='R'?['ABCDEFGH'[i]]:[]).reverse().join('');
 return row.toLowerCase()+'/pppppppp/8/8/8/8/PPPPPPPP/'+row+' w '+rights+rights.toLowerCase()+' - 0 1';
}
export class BlitzClock {
 constructor(base=180000,inc=2000,now=()=>performance.now()){this.base=base;this.inc=inc;this.now=now;this.reset()}
 reset(){this.remaining={w:this.base,b:this.base};this.active=null;this.at=0;this.snapshots=[]}
 value(c){return Math.max(0,this.remaining[c]-(this.active===c?this.now()-this.at:0))}
 pause(){if(this.active)this.remaining[this.active]=this.value(this.active);this.active=null}
 start(c){this.pause();this.active=c;this.at=this.now()}
 move(c){if(this.active!==c||this.value(c)<=0)return false;this.pause();this.snapshots.push({...this.remaining});this.remaining[c]+=this.inc;this.start(c==='w'?'b':'w');return true}
 undo(count){this.pause();while(count--&&this.snapshots.length)this.remaining=this.snapshots.pop()}
}
