import{b as e,c as t,d as n,g as r,h as i,i as a,l as o,m as s,n as c,r as l,s as u,u as d,y as f}from"./tool.CC28yepE.js";var p=`FREE`,m=(e,t,n,r)=>{let i=[],a=new Set;for(;i.length<e;){let e=u(t,r).slice(0,n?24:25);n&&e.splice(12,0,p);let o=[0,1,2,3,4].map(t=>e.slice(t*5,t*5+5)),s=e.join(`|`);a.has(s)||(a.add(s),i.push(o))}return i},h=(t,n,r,i)=>{let a=i-14,o=Math.min(30,i*.36),s=[];for(;o>=7&&(s=e(t,o,a,!0),!(t.split(` `).every(e=>f(e,o,!0)<=a)&&s.length*o*1.15<=a));--o);o=Math.max(7,o),s=e(t,o,a,!0);let c=r+i/2-(s.length-1)*o*1.15/2+o*.35;return s.map((e,t)=>({t:`text`,x:n+i/2,y:c+t*o*1.15,s:e,size:o,bold:!0,c:d,anchor:`middle`}))},g=(e,t,a,s,c)=>{let l=i(c),u=[],p=s===1?(l.w-108)/5:58,m=(l.w-5*p)/2,g=s===1?52:30;e.forEach((e,t)=>{t%s===0&&u.push({w:l.w,h:l.h,ops:[]});let i=u.at(-1).ops,o=s===1?82:34+t%2*(5*p+g+38);i.push(s===1?r(a||`Bingo`,54,62,l.w-108):r(a||`Bingo`,m,o+14,5*p,16));let c=o+(s===1?0:22);[...`BINGO`].forEach((e,t)=>i.push({t:`text`,x:m+(t+.5)*p,y:c+g*.78,s:e,size:g*.74,bold:!0,c:d,anchor:`middle`})),e.forEach((e,t)=>e.forEach((e,r)=>{let a=m+r*p,o=c+g+t*p;i.push({t:`rect`,x:a,y:o,w:p,h:p,lw:1.4,c:d,...e===`FREE`&&t===2&&r===2?{fill:n}:{}},...h(e,a,o,p))}))});let _=Math.min(34,Math.max(12,Math.ceil(t.length/3))),v=(l.w-108)/3,y=Math.min(38,612/_),b=Math.min(18,y*.66);for(let e=0;e<t.length;e+=3*_){let n=[r(`For the caller`,54,62,l.w-108)];t.slice(e,e+3*_).forEach((e,t)=>{let r=54+Math.floor(t/_)*v,i=100+t%_*y,a=b*.8,s=b;for(;s>6&&f(e,s)>v-a-14;)s-=.5;n.push({t:`rect`,x:r,y:i-a,w:a,h:a,lw:.8,c:o},{t:`text`,x:r+a+7,y:i,s:e,size:s,c:d})}),u.push({w:l.w,h:l.h,ops:n})}return u},_={slug:`bingo-card-generator`,again:`New cards`,fields:[{kind:`line`,id:`title`,label:`Title`,value:`Family bingo`},{kind:`text`,id:`words`,label:`Your words, 24 or more`,value:`Apple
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
Nectarine`,rows:8},{kind:`number`,id:`count`,label:`How many, 1 to 40`,value:`6`},{kind:`select`,id:`each`,label:`Size`,value:`1`,options:[{value:`1`,label:`Large: one to a page`},{value:`2`,label:`Two to a page`}]},{kind:`select`,id:`free`,label:`Middle square`,value:`free`,options:[{value:`free`,label:`Free`},{value:`word`,label:`Like the others`}]},s],explain:(e,n)=>{let r=t(e.count,1,40),i=e.free===`free`;if(!r)return c(`Choose from 1 to 40 cards.`);let o=new Set,s=l(e.words).filter(e=>{let t=e.toLowerCase();return!o.has(t)&&(o.add(t),!0)}),u=i?24:25;if(s.length<u)return c(`Type ${u} different words. You have ${s.length}.`);if(s.length>200)return c(`Use up to 200 words.`);let d=s.find(e=>e.length>40);if(d)return c(`“${d.slice(0,30)}…” is too long for a square.`);let f=g(m(r,s,i,n),[...s].sort((e,t)=>e.localeCompare(t)),e.title,e.each===`2`?2:1,e.page);return{ok:!0,headline:`${a(r,`card`)}${r>1?`, all different`:``}. ${f.length} pages with the caller’s list.`,sheets:f,file:`bingo-cards`,alt:`Your first bingo card: five rows of five squares`}}};export{_ as bingo};