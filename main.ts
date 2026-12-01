import fs from'node:fs';
const e=f=>({e:f}),E=f=>f&&f.e,th=f=>{throw{e:f};};
const V='#VALUE!',J='#N/A',H='#REF!',U='#NUM!',D='#DIV/0!',M='#NAME?';
const N=f=>{if(typeof f!='string'){if(E(f))throw f;return f===null?0:typeof f=='number'?f:f?1:0;}const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(f);if(!m)th(V);return m[2]=='%'?+m[1]/100:+m[1];};
const T=f=>{if(E(f))throw f;return typeof f=='string'?f:f===null?'':typeof f=='boolean'?(f?'TRUE':'FALSE'):''+ +f.toPrecision(15);};
const B=f=>{if(E(f))throw f;if(typeof f!='string')return f===null?false:typeof f=='number'?f!==0:f;return{TRUE:true,FALSE:false}[f.toUpperCase()]??th(V);};
const R=f=>typeof f=='number'?0:typeof f=='string'?1:2;
const Z=(v,t)=>v===null?[0,'',false][R(t)]:v;
const O=(f,g)=>{if(E(f))throw f;if(E(g))throw g;f=Z(f,g);g=Z(g,f);if(R(f)!=R(g))return R(f)<R(g)?-1:1;if(R(f)==1)f=f.toLowerCase(),g=g.toLowerCase();return f<g?-1:f>g?1:0;};
const K=f=>isFinite(f)?f:e(U);
const W=Math.trunc;
let RS;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const TF=[,v=>+v,v=>v.slice(1,-1).replaceAll('""','"'),v=>v.replaceAll('$',''),v=>v.toUpperCase(),v=>v];
const tk=s=>{const o=[];let a=0;while(a<s.length){if(!s.slice(a).trim())break;TR.lastIndex=a;const m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;let k=1;while(m[k]==null)k++;o.push(['nsrwo'[k-1],TF[k](m[k])]);}return o;};
const ps=s=>{RS=[];const q=tk(s);let i=0;
const io=v=>q[i]&&q[i][0]=='o'&&q[i][1]==v;
const xp=v=>{if(!io(v))throw 0;i++;};
const co=x=>[x.charCodeAt(0)-64,+x.slice(1)];
const pr=()=>{const x=q[i++];if(!x)throw 0;
if('ns'.includes(x[0]))return['l',x[1]];
if(x[0]=='r'){const p=x[1].split(':'),a=co(p[0]),b=co(p[1]||p[0]),nd=p.length==1?['r',a[0],a[1]]:['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];RS.push(nd);return nd;}
if(x[0]=='w'){if(io('(')){i++;const A=[];while(!io(')')){A.push(ex(0));if(io(','))i++;}xp(')');return['f',x[1],A];}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['n',x[1]];}
if(x[1]=='('){const z=ex(0);xp(')');return z;}
throw 0;};
const pc=()=>{let a=io('-')||io('+')?['u',q[i++][1],pc()]:pr();while(io('%')){i++;a=['p',a];}return a;};
const PR={'=':0,'<>':0,'<':0,'>':0,'<=':0,'>=':0,'&':1,'+':2,'-':2,'*':3,'/':3,'^':4};
const ex=p=>{let a=p>4?pc():ex(p+1),t;while((t=q[i])&&t[0]=='o'&&PR[t[1]]==p){i++;a=['b',t[1],a,ex(p+1)];}return a;};
const z=ex(0);if(i<q.length)throw 0;return z;};
function rb(text){
const cs=[],at=new Map();
for(const ln of text.split('\n')){if(!ln)continue;const p=ln.split('\t'),n=p[0],ct=p[1],c=n.charCodeAt(0)-64,r=+n.slice(1),f=ct[0]=='=';const cl={n,c,r,f,x:f?ps(ct.slice(1)):null,rs:f?RS:null,v:f?undefined:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct};cs.push(cl);at.set(r*32+c,cl);}
const fs=cs.filter(x=>x.f);
for(const x of fs){const o=[];for(const n of x.rs){if(n[0]=='r'){const g=at.get(n[2]*32+n[1]);if(g&&g.f)o.push(g);}else for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g);}x.dp=o;}
const cy=x=>{const s=new Set([x]),t=[...x.dp];while(t.length){const g=t.pop();if(g===x)return 1;if(s.has(g))continue;s.add(g);t.push(...g.dp);}return 0;};
for(const x of fs)if(cy(x))x.cc=1;
const G=(c,r)=>{const x=at.get(r*32+c);if(!x||!x.f)return x?x.v:null;if(x.cc)return e('#CIRC!');if(x.v===undefined)try{x.v=ev(x.x)??0;}catch(w){x.v=w;}return x.v;};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const vl=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o;};
const nb=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of vl(q))if(E(v))throw v;else if(typeof v=='number')o.push(v);}else o.push(N(ev(x)));}return o;};
const lk=(v,ls,t)=>{const rv=R(v);let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x==null||E(x)||R(x)!=rv)continue;const o=O(x,v);if(!t){if(!o)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const sd=(a,l)=>{if(!a.length||a.length>2)th(V);const t=T(ev(a[0])),n=a.length==2?W(N(ev(a[1]))):1;if(n<0)th(V);return l?t.slice(0,n):n?t.slice(-n):'';};
const pt=(a,k)=>{if(a.length!=1)th(V);const n=Math.floor(N(ev(a[0])));if(!(n>=61&&n<=2958465))th(U);const d=new Date(n*864e5-2209161600000);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const sy=f=>{try{return f();}catch(w){return w;}};
const fv=(a,lo,hi)=>{if(a.length<lo||a.length>hi)th(V);const v=ev(a[0]);if(E(v))throw v;if(v===null)th(J);const q=rc(a[1]);if(!q)th(V);return[q,v];};
const F={
SUM(a){return K(nb(a).reduce((x,y)=>x+y,0));},
AVERAGE(a){const x=nb(a);if(!x.length)th(D);return K(x.reduce((s,v)=>s+v,0)/x.length);},
MIN(a){const x=nb(a);return x.length?Math.min(...x):0;},
MAX(a){const x=nb(a);return x.length?Math.max(...x):0;},
COUNT(a){let n=0;for(const x of a){const q=rc(x);if(q){for(const v of vl(q))if(typeof v=='number')n++;continue;}const v=sy(()=>ev(x));if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!E(sy(()=>N(v))))n++;}return n;},
IF(a){if(a.length<2||a.length>3)th(V);const c=B(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP(a){const[q,v]=fv(a,3,4),cl=W(N(ev(a[2]))),ap=a.length==4?B(ev(a[3])):true;if(cl<1)th(V);if(cl>q[3]-q[1]+1)th(H);const k=lk(v,vl(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)th(J);return G(q[1]+cl-1,q[2]+k);},
INDEX(a){if(a.length<2||a.length>3)th(V);const q=rc(a[0]);if(!q)th(V);let rw=W(N(ev(a[1]))),cl=1;if(a.length==3)cl=W(N(ev(a[2])));else if(q[2]==q[4]&&q[3]>q[1])cl=rw,rw=1;if(rw<1||cl<1)th(V);if(rw>q[4]-q[2]+1||cl>q[3]-q[1]+1)th(H);return G(q[1]+cl-1,q[2]+rw-1);},
MATCH(a){const[q,v]=fv(a,2,3);let t=1;if(a.length==3)t=Math.sign(W(N(ev(a[2]))));if(q[2]!=q[4]&&q[1]!=q[3])th(J);const k=lk(v,vl(q),t);if(k<0)th(J);return k+1;},
CONCAT(a){let s='';for(const x of a){const q=rc(x);for(const v of q?vl(q):[ev(x)])s+=T(v);}return s;},
LEFT(a){return sd(a,true);},RIGHT(a){return sd(a,false);},
LEN(a){if(a.length!=1)th(V);return T(ev(a[0])).length;},
DATE(a){if(a.length!=3)th(V);const p=a.map(x=>W(N(ev(x))));if(p[0]<1900||p[0]>9999)th(U);const s=(Date.UTC(p[0],p[1]-1,p[2])+2209161600000)/864e5;if(!(s>=61&&s<=2958465))th(U);return s;},
YEAR(a){return pt(a,0);},MONTH(a){return pt(a,1);},DAY(a){return pt(a,2);}};
function ev(n){switch(n[0]){
case 'l':return n[1];
case 'r':return G(n[1],n[2]);
case 'g':th(V);
case 'n':th(M);
case 'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return -x||0;}
case 'p':return N(ev(n[1]))/100;
case 'f':{const f=F[n[1]];if(!f)th(M);return f(n[2]);}
case 'b':return be(n[1],ev(n[2]),ev(n[3]));}}
function be(op,a,b){
if(op=='&')return T(a)+T(b);
if('<>='.includes(op[0])){const o=O(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=N(a),y=N(b);
if(op=='^'){if(x==0){if(!y)th(U);if(y<0)th(D);}const p=x**y;if(p!==p)th(U);return K(p);}
return op=='+'?K(x+y):op=='-'?K(x-y):op=='*'?K(x*y):y==0?e(D):K(x/y);}
let o='';
for(const x of cs)if(x.f){const v=G(x.c,x.r);o+=x.n+'\t'+(typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):E(v)?v.e:v?'TRUE':'FALSE')+'\n';}
return o;}
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OUT=process.env.MAKEFUN_OUTPUT_DIR||'/output';
for(const id of fs.readdirSync(IN).sort()){const o=OUT+'/'+id,i=IN+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',rb(fs.readFileSync(i+'/workbook.txt','utf8')));}
