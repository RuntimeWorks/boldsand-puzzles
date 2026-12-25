import{c as e,d as t,f as n,h as r,i,l as a,m as o,n as s,o as c,p as l,r as u,s as d,u as f}from"./Maker.astro_astro_type_script_index_0_lang.B2WMwQWB.js";var p=`FREE`,m=(e,t,n,r)=>{let i=[],a=new Set;for(;i.length<e;){let e=c(t,r).slice(0,n?24:25);n&&e.splice(12,0,p);let o=[0,1,2,3,4].map(t=>e.slice(t*5,t*5+5)),s=e.join(`|`);a.has(s)||(a.add(s),i.push(o))}return i},h=(e,t,n,i)=>{let s=i-14,c=Math.min(30,i*.36),l=[];for(;c>=7&&(l=r(e,c,s,!0),!(e.split(` `).every(e=>o(e,c,!0)<=s)&&l.length*c*1.15<=s));--c);c=Math.max(7,c),l=r(e,c,s,!0);let u=n+i/2-(l.length-1)*c*1.15/2+c*.35;return l.map((e,n)=>({t:`text`,x:t+i/2,y:u+n*c*1.15,s:e,size:c,bold:!0,c:a,anchor:`middle`}))},g=(t,r,i,s,c)=>{let u=n(c),d=[],p=s===1?(u.w-108)/5:58,m=(u.w-5*p)/2,g=s===1?52:30;t.forEach((e,t)=>{t%s===0&&d.push({w:u.w,h:u.h,ops:[]});let n=d.at(-1).ops,r=s===1?82:34+t%2*(5*p+g+38);n.push(s===1?l(i||`Bingo`,54,62,u.w-108):l(i||`Bingo`,m,r+14,5*p,16));let o=r+(s===1?0:22);[...`BINGO`].forEach((e,t)=>n.push({t:`text`,x:m+(t+.5)*p,y:o+g*.78,s:e,size:g*.74,bold:!0,c:a,anchor:`middle`})),e.forEach((e,t)=>e.forEach((e,r)=>{let i=m+r*p,s=o+g+t*p;n.push({t:`rect`,x:i,y:s,w:p,h:p,lw:1.4,c:a,...e===`FREE`&&t===2&&r===2?{fill:f}:{}},...h(e,i,s,p))}))});let _=Math.min(34,Math.max(12,Math.ceil(r.length/3))),v=(u.w-108)/3,y=Math.min(38,612/_),b=Math.min(18,y*.66);for(let t=0;t<r.length;t+=3*_){let n=[l(`For the caller`,54,62,u.w-108)];r.slice(t,t+3*_).forEach((t,r)=>{let i=54+Math.floor(r/_)*v,s=100+r%_*y,c=b*.8,l=b;for(;l>6&&o(t,l)>v-c-14;)l-=.5;n.push({t:`rect`,x:i,y:s-c,w:c,h:c,lw:.8,c:e},{t:`text`,x:i+c+7,y:s,s:t,size:l,c:a})}),d.push({w:u.w,h:u.h,ops:n})}return d},_={slug:`bingo-card-generator`,again:`New cards`,fields:[{kind:`line`,id:`title`,label:`Title`,value:`Family bingo`},{kind:`text`,id:`words`,label:`Your words, 24 or more`,value:`Apple
Banana
Cherry
Grape
Lemon
Lime
Mango
Melon
Orange
Papaya
Peach
Pear
Plum
Kiwi
Fig
Date
Guava
Apricot
Coconut
Blueberry
Olive
Quince
Lychee
Pomelo
Tangerine
Nectarine`,rows:8},{kind:`number`,id:`count`,label:`How many, 1 to 40`,value:`6`},{kind:`select`,id:`each`,label:`Size`,value:`1`,options:[{value:`1`,label:`Large: one to a page`},{value:`2`,label:`Two to a page`}]},{kind:`select`,id:`free`,label:`Middle square`,value:`free`,options:[{value:`free`,label:`Free`},{value:`word`,label:`Like the others`}]},t],explain:(e,t)=>{let n=d(e.count,1,40),r=e.free===`free`;if(!n)return s(`Choose from 1 to 40 cards.`);let a=new Set,o=u(e.words).filter(e=>{let t=e.toLowerCase();return!a.has(t)&&(a.add(t),!0)}),c=r?24:25;if(o.length<c)return s(`Type ${c} different words. You have ${o.length}.`);if(o.length>200)return s(`Use up to 200 words.`);let l=o.find(e=>e.length>40);if(l)return s(`“${l.slice(0,30)}…” is too long for a square.`);let f=g(m(n,o,r,t),[...o].sort((e,t)=>e.localeCompare(t)),e.title,e.each===`2`?2:1,e.page);return{ok:!0,headline:`${i(n,`card`)}${n>1?`, all different`:``}. ${f.length} pages with the caller’s list.`,sheets:f,file:`bingo-cards`,alt:`Your first bingo card: five rows of five squares`}}};export{_ as bingo};