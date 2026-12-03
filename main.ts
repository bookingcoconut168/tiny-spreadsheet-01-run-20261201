import F from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const V='#VALUE!',D='#DIV/0!',R='#REF!',A='#N/A',U='#NUM!',G='#NAME?';
const fl=Math.floor,E=c=>({e:c}),er=v=>v&&typeof v=='object',Th=e=>{throw e},fin=x=>isFinite(x)?x:Th(E(U)),nz=(v,w)=>v==null?typeof w=='number'?0:typeof w=='string'?'':false:v;
const dfc=(y,m,d)=>{const a=m<3?1:0,z=y+4800-a,q=m+12*a-3;return d+fl((153*q+2)/5)+365*z+fl(z/4)-fl(z/100)+fl(z/400)-2472633;};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'||v==null?+v:er(v)?Th(v):typeof v=='boolean'?+v:(m=>m?m[2]?m[1]/100:+m[1]:Th(E(V)))(NT.exec(v));
const T=v=>typeof v=='string'?v:v==null?'':er(v)?Th(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:er(v)?Th(v):v==null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'||u=='FALSE'?u=='TRUE':Th(E(V)))(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const cp=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const cl=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function pa(s){const t=[...s.matchAll(TK)];let i=0;const o=v=>t[i]?.[5]==v;const pr=()=>{const x=t[i++];if(x[1]!=null)return+x[1];if(x[2]!=null)return x[2].slice(1,-1).replace(/""/g,'"');if(x[3]!=null){const p=x[3].replace(/\$/g,'').split(':'),a=cl(p[0]),b=cl(p[1]||p[0]);return[+!!p[1],Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}if(x[4]!=null){const w=x[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')'))for(;;){a.push(cm());if(!o(','))break;i++;}i++;return[5,w,a];}return w=='TRUE'||w=='FALSE'?w=='TRUE':[2,w];}const e=cm();return i++,e;};const un=()=>o('-')||o('+')?[3,t[i++][5]=='+',un()]:pr();const pc=()=>{let a=un();while(o('%')){i++;a=[4,a];}return a;};const bn=(n,w)=>()=>{let a=n(),c;while((c=t[i]?.[5])&&w.includes(c))a=[6,t[i++][5],a,n()];return a;};const cm=bn(bn(bn(bn(bn(pc,'^'),'*/'),'+-'),'&'),'<>=<=');return cm();}
function wb(s){const C={},od=[];for(const l of s.split('\n')){if(!l)continue;const[k,v]=l.split('\t'),[c,r]=cl(k),x={c,r};if(v[0]=='='){x.f=1;x.ast=pa(v.slice(1));od.push(k);}else x.v=v[0]=="'"?v.slice(1):v=='TRUE'||v=='FALSE'?v=='TRUE':/^-?\d+(\.\d+)?$/.test(v)?+v:v;C[r*32+c]=x;}
const fs=Object.values(C).filter(x=>x.f);
const wk=(n,o)=>{if(typeof n!='object')return;const k=n[0];if(k==0){const y=C[n[2]*32+n[1]];if(y&&y.f)o.add(y);}else if(k==1){for(const y of fs)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])o.add(y);}else if(k==5)n[2].forEach(a=>wk(a,o));else{wk(n[k==4?1:2],o);if(k==6)wk(n[3],o);}};
const dp=f=>{const o=new Set();wk(f.ast,o);return o;};
const cy=new Set();
for(const f of fs){const sn=new Set([f]),st=[f];L:while(st.length){const x=st.pop();for(const y of dp(x)){if(y===f){cy.add(f);break L;}if(!sn.has(y)){sn.add(y);st.push(y);}}}}
const g=(c,r)=>{const x=C[r*32+c];if(!x||!x.f)return x?x.v:null;if(cy.has(x))throw E('#CIRC!');if(x.v===undefined)try{x.v=ev(x.ast)}catch(e){throw x.v=e}if(x.v==null)x.v=0;if(er(x.v))throw x.v;return x.v;};
const rc=n=>typeof n=='object'&&(n[0]==1||n[0]==0)?n.slice(1):null;
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){try{o.push(g(c,r))}catch(e){o.push(e)}}return o;};
const Z=a=>Math.trunc(N(ev(a)));
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cs(q)){if(er(v))throw v;if(typeof v=='number')o.push(v);}}else o.push(N(ev(n)));}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||er(x)||rk(x)!==rk(v))continue;const o=cp(x,v);if(t===0?o===0:t>0?o<=0:o>=0){if(t===0)return k;f=k;}else if(t)break;}return f;};
const va=(a,n)=>{if(a.length-n>>1)throw E(V);const v=ev(a[0]);if(v==null)throw E(A);const q=rc(a[1]);if(!q)throw E(V);return[v,q];};const oc=(a,n)=>{if(a.length-n)throw E(V);};
const sd=(a,l)=>{if(a.length-1>>1)throw E(V);const t=T(ev(a[0])),n=a.length==2?Z(a[1]):1;if(n<0)throw E(V);return l?t.slice(0,n):n==0?'':t.slice(-n);};
const pt=(a,k)=>{oc(a,1);const n=fl(N(ev(a[0])));if(n<61||n>2958465)throw E(U);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const sm=(a,d)=>{const x=ns(a);let s=0;for(const y of x)s+=y;return d?x.length?fin(s/x.length):Th(E(D)):fin(s);};
const ex=(a,h)=>{const x=ns(a);let m=x[0]??0;for(const y of x)if(h?y>m:y<m)m=y;return m;};
const FT={__proto__:null,SUM:a=>sm(a,0),AVERAGE:a=>sm(a,1),MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(typeof v=='number')n++;}else{let v;try{v=ev(x)}catch{v=null}if(v===+v||typeof v=='boolean')n++;else if(typeof v=='string')try{N(v);n++}catch{}}}return n;},
IF:a=>{if(a.length-2>>1)throw E(V);const c=B(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{const[v,q]=va(a,3);const c=Z(a[2]),p=a.length==4?B(ev(a[3])):true;if(c<1)throw E(V);if(c>q[2]-q[0]+1)throw E(R);const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)throw E(A);return g(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(a.length-2>>1)throw E(V);const q=rc(a[0]);if(!q)throw E(V);let r=Z(a[1]),c=1;if(a.length==3)c=Z(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)throw E(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)throw E(R);return g(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const[v,q]=va(a,2);let t=1;if(a.length==3)t=Math.sign(Z(a[2]));if(q[1]!=q[3]&&q[0]!=q[2])throw E(A);const k=lk(v,cs(q),t);return k<0?Th(E(A)):k+1;},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?cs(q):[ev(n)])s+=T(v);}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{oc(a,1);return T(ev(a[0])).length;},
DATE:a=>{oc(a,3);const y=Z(a[0]),m=Z(a[1]),d=Z(a[2]);if(y<1900||y>9999)throw E(U);const mo=y*12+m-1,yy=fl(mo/12),s=dfc(yy,mo-yy*12+1,1)+d+25568;if(s<61||s>2958465)throw E(U);return s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){if(typeof n!='object')return n;const k=n[0];if(k==0)return g(n[1],n[2]);if(k==1||k==2)throw E(k==1?V:G);if(k==3){const v=ev(n[2]);return n[1]?v:-N(v);}if(k==4)return N(ev(n[1]))/100;if(k==5)return(FT[n[1]]||Th(E(G)))(n[2]);const a=ev(n[2]),b=ev(n[3]),op=n[1];if(op=='&')return T(a)+T(b);if('<=>'.includes(op[0])){const o=cp(a,b);return o==0?op[0]=='='||op[1]=='=':o<0?op[0]=='<':op[0]=='>'||op=='<>';}const x=N(a),y=N(b);return fin(op=='+'?x+y:op=='-'?x-y:op=='*'?x*y:op=='/'?y==0?Th(E(D)):x/y:x==0?y==0?Th(E(U)):y<0?Th(E(D)):x**y:(p=>p!==p?Th(E(U)):p)(x**y));}
return od.map(r=>{let v;try{v=g(...cl(r))}catch(e){v=e}return r+'\t'+(er(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v)+'\n'}).join('');}
for(const id of F.readdirSync(I)){F.mkdirSync(O+'/'+id,{recursive:true});F.writeFileSync(O+'/'+id+'/values.txt',wb(F.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
