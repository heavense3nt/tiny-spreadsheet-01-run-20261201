import*as F from"node:fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const V0=["#VALUE!"],NA=["#N/A"],RF=["#REF!"],NM=["#NUM!"],DV=["#DIV/0!"],NP=["#NAME?"],CC=["#CIRC!"];
const E=Array.isArray,NF=Number.isFinite;
const D=-25569,N=/^[+-]?\d*\.?\d+([eE][+-]?\d+)?%?$/;
function U(v){if(E(v))throw v;if(typeof v!="string")return v===null?0:+v;const t=v.trim();if(!N.test(t))throw V0;return t.endsWith("%")?+t.slice(0,-1)/100:+t}
function X(v){if(E(v))throw v;if(typeof v!="number")return v===null?"":typeof v=="string"?v:v?"TRUE":"FALSE";return""+ +v.toPrecision(15)}
function B(v){if(E(v))throw v;if(typeof v!="string")return v===null?0:v?1:0;const t=v.toLowerCase();if(t!=="true"&&t!=="false")throw V0;return+(t==="true")}
const R=v=>typeof v=="number"?0:typeof v=="string"?1:2;
function K(a,b){const r=R(a),s=R(b);if(r!==s)return r-s;if(r===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function T(s){const t=[];let m;const re=/\s+|(\d*\.?\d+)|"((?:""|[^"])*)"|([a-z$][\w$]*)|(<=|>=|<>|[=<>&+*/^%(),:-])/gi;while(m=re.exec(s))for(let i=1;i<5;i++)if(m[i]!=null){t.push(["nsio"[i-1],i===1?+m[1]:i===2?m[2].replace(/""/g,'"'):m[i]]);break}return t}
const BP={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function P(s,rs){const t=T(s);let p=0,a;const k=()=>t[p],q=()=>t[p++],is=v=>(a=k())&&a[0]=="o"&&a[1]==v,et=v=>is(v)?(p++,1):0,rf=w=>{const m=/^\$?([A-Z])\$?(\d+)$/.exec(w);return m?[(m[1].charCodeAt(0)&31)-1,+m[2]]:0};
function ex(m){let l=nu();for(;;){const t=k(),b=t&&t[0]==="o"&&BP[t[1]];if(!b||b<m)break;q();l=b===1?["C",t[1],l,ex(b+1)]:[t[1],l,ex(b+1)]}return l}
function nu(){let a=et("-")?["u",nu()]:et("+")?["P",nu()]:pr();while(et("%"))a=["%",a];return a}
function pr(){const a=q();if(!a)throw 0;if(a[0]!=="i"&&a[0]!=="o")return a;if(a[1]==="("){const e=ex(0);if(!et(")"))throw 0;return["p",e]}if(a[0]==="i"){const w=a[1];if(is("(")){q();const g=[];while(!is(")")){g.push(ex(0));if(!et(","))break}if(!et(")"))throw 0;return["f",w.toUpperCase(),g]}const u=w.toUpperCase();if(u==="TRUE"||u==="FALSE")return["b",u[0]==="T"];const r=rf(w);if(r){let z=["r",r[0],r[1],r[0],r[1]];if(et(":")){const b=q();if(!b||b[0]!=="i")throw 0;const d=rf(b[1]);if(!d)throw 0;z=["R",r[0],r[1],d[0],d[1]]}rs.push(z);return z}return["N",u]}throw 0}
return ex(0)}
const Y=(c,r)=>String.fromCharCode(65+c)+r;
function S(x){const C=new Map,Q=[];for(const l of x.split("\n")){if(!l)continue;const[r,o]=l.split("\t");let e=o[0]==="="?{f:o.slice(1)}:o[0]==="'"?{v:o.slice(1)}:o==="TRUE"?{v:!0}:o==="FALSE"?{v:!1}:/^-?\d+(\.\d+)?$/.test(o)?{v:+o}:{v:o};C.set(r,e);e.f!=null&&Q.push(r)}
for(const k of Q){const e=C.get(k),rs=[];try{e.a=P(e.f,rs);e.r=rs}catch{e.a=["N",""];e.r=[]}}
function nb(x){const g=new Set();for(const n of C.get(x).r){const b=Z(n);for(let r=b[0];r<=b[2];r++)for(let q=b[1];q<=b[3];q++){const y=Y(q,r);C.get(y)?.f!=null&&g.add(y)}}return g}
const G=new Set();for(const k of Q){const s=new Set,st=[...nb(k)];while(st.length){const x=st.pop();if(x===k){G.add(k);break}if(!s.has(x)){s.add(x);st.push(...nb(x))}}}
const M=new Map();
function W(c,r){const k=Y(c,r),e=C.get(k);return!e?null:e.f!=null?F(k):e.v}
function F(k){let v=M.get(k);if(v===void 0){if(G.has(k))v=CC;else{try{v=V(C.get(k).a)}catch(e){v=E(e)?e:V0}}M.set(k,v)}return v}
function Z(n){return n[0]==="r"||n[0]==="R"?[Math.min(n[2],n[4]),Math.min(n[1],n[3]),Math.max(n[2],n[4]),Math.max(n[1],n[3])]:0}
function O(n){const o=[],b=Z(n);for(let r=b[0];r<=b[2];r++)for(let c=b[1];c<=b[3];c++)o.push(W(c,r));return o}
function L(v,l,t){let a=-1;for(let i=0;i<l.length;i++){const c=l[i];if(c===null||E(c)||typeof c!=typeof v)continue;const k=K(c,v);if(t===0){if(k===0)return i}else{if(t===1?k>0:k<0)break;a=i}}return a}
function I(a){return Math.trunc(U(V(a)))}
function A(g,a,b){if(g.length<a||g.length>b)throw V0}
function H(k,g){let s=0,n=0,mn=1/0,mx=-1/0;for(const a of g){const vs=Z(a)?O(a):[U(V(a))];for(const v of vs){if(E(v))throw v;if(typeof v==="number"){s+=v;n++;mn=v<mn?v:mn;mx=v>mx?v:mx}}}if(k[0]==="M")return n?(k[1]==="I"?mn:mx):0;if(!NF(s))throw NM;if(k==="SUM")return s;if(!n)throw DV;const r=s/n;if(!NF(r))throw NM;return r}
function J(n,g){
if("SUM AVERAGE MIN MAX".includes(n))return H(n,g);
if(n==="COUNT"){let c=0;for(const a of g){if(Z(a)){for(const v of O(a))if(typeof v==="number")c++}else{let v;try{v=V(a)}catch{v=null}if(v!==null&&typeof v!="string")c++;else if(typeof v==="string"&&N.test(v.trim()))c++}}return c}
if(n==="IF"){A(g,2,3);return B(V(g[0]))?V(g[1]):g.length===3?V(g[2]):!1}
if(n==="VLOOKUP"){A(g,3,4);const v=V(g[0]);if(E(v))throw v;if(v===null)throw NA;const t=g[1],b=Z(t);if(!b)throw V0;const cn=I(g[2]),ap=g.length===4?B(V(g[3])):1;if(cn<1)throw V0;if(cn>b[3]-b[1]+1)throw RF;const p=L(v,O(["R",b[1],b[0],b[1],b[2]]),ap?1:0);if(p<0)throw NA;return W(b[1]+cn-1,b[0]+p)}
if(n==="INDEX"){A(g,2,3);const t=g[0],b=Z(t);if(!b)throw V0;const h=b[2]-b[0]+1,w=b[3]-b[1]+1;let r,o;if(g.length===2){const m=I(g[1]);[r,o]=h===1&&w>1?[1,m]:[m,1]}else{if((r=I(g[1]))<1)throw V0;if(r>h)throw RF;o=I(g[2])}if(r<1||o<1)throw V0;if(r>h||o>w)throw RF;return W(b[1]+o-1,b[0]+r-1)}
if(n==="MATCH"){A(g,2,3);const v=V(g[0]);if(E(v))throw v;if(v===null)throw NA;const t=g[1],b=Z(t);if(!b)throw V0;const ty=g.length===3?Math.sign(I(g[2])):1;if(b[2]-b[0]+1>1&&b[3]-b[1]+1>1)throw NA;const p=L(v,O(t),ty);if(p<0)throw NA;return p+1}
if(n==="CONCAT"){let s="";for(const a of g){const vs=Z(a)?O(a):[V(a)];for(const v of vs)s+=X(v)}return s}
if(n==="LEFT"||n==="RIGHT"){A(g,1,2);const s=X(V(g[0]));let m=1;if(g.length===2)m=I(g[1]);if(m<0)throw V0;return n[0]==="L"?s.slice(0,m):s.slice(-m||s.length)}
if(n==="LEN"){A(g,1,1);return X(V(g[0])).length}
if(n==="DATE"){A(g,3,3);const y=I(g[0]),m=I(g[1]),d=I(g[2]),s=Date.UTC(y,m-1,1)/864e5+d+25568;if(y<1900||y>9999||!NF(s)||s<61||s>2958465)throw NM;return s}
if(n==="YEAR"||n==="MONTH"||n==="DAY"){A(g,1,1);const x=Math.floor(U(V(g[0])));if(x<61||x>2958465)throw NM;const z=new Date((D+x)*864e5);return n==="YEAR"?z.getUTCFullYear():n==="MONTH"?z.getUTCMonth()+1:z.getUTCDate()}
throw NP}
function V(n){switch(n[0]){
case"n":case"s":case"b":return n[1];
case"N":throw NP;
case"p":return V(n[1]);
case"r":return W(n[1],n[2]);
case"R":throw V0;
case"u":return-U(V(n[1]))||0;
case"P":return V(n[1]);
case"%":return U(V(n[1]))/100;
case"&":return X(V(n[1]))+X(V(n[2]));
case"C":{const bl=(a,b)=>a===null?(typeof b=="number"?0:typeof b=="string"?"":!1):a;let a=V(n[2]);if(E(a))throw a;let b=V(n[3]);if(E(b))throw b;a=bl(a,b);b=bl(b,a);const k=K(a,b),o=n[1];return o==="="?k===0:o==="<>"?k!==0:o==="<"?k<0:o===">"?k>0:o==="<="?k<=0:k>=0}
case"f":return J(n[1],n[2]);
default:{const a=U(V(n[1])),b=U(V(n[2])),o=n[0];let r;if(o==="+")r=a+b;else if(o==="-")r=a-b;else if(o==="*")r=a*b;else if(o==="/"){if(!b)throw DV;r=a/b}else{if(a===0&&b===0)throw NM;if(a===0&&b<0)throw DV;r=Math.pow(a,b);if(r!==r)throw NM}if(!NF(r))throw NM;return r===0?0:r}}}
const o=[];for(const k of Q){const v=F(k);o.push(k+"\t"+(v===null||typeof v=="number"?""+(v||0):typeof v=="string"?JSON.stringify(v):typeof v=="boolean"?v?"TRUE":"FALSE":v[0]))}return o.length?o.join("\n")+"\n":""}
for(const d of F.readdirSync(I)){let t;try{t=F.readFileSync(I+"/"+d+"/workbook.txt","utf8")}catch{continue}F.mkdirSync(O+"/"+d,{recursive:!0});F.writeFileSync(O+"/"+d+"/values.txt",S(t))}
