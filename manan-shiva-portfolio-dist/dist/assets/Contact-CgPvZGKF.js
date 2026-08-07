import{r as c,j as e}from"./index-DduxmAlp.js";import{c as r,S as n,C as l,p as a,M as d,i as m,g as x,j as p}from"./App-B9Q-DK3g.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=r("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u=r("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=r("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);function b(){const[t,i]=c.useState(!1);async function o(){await p(a.email),i(!0),window.setTimeout(()=>i(!1),1800)}return e.jsx("section",{className:"section",children:e.jsxs("div",{className:"mx-auto max-w-4xl px-4 sm:px-6 lg:px-8",children:[e.jsx(n,{eyebrow:"Contact",title:"Ready for internship conversations",text:"Email, LinkedIn, GitHub, and resume access are intentionally direct so recruiters can act quickly."}),e.jsxs(l,{className:"grid gap-5 sm:grid-cols-2",children:[e.jsxs("a",{href:`mailto:${a.email}`,className:"rounded-md border border-white/10 p-5 transition hover:border-primary/40",children:[e.jsx(d,{className:"text-primary",size:23}),e.jsx("p",{className:"mt-4 font-semibold",children:"Email"}),e.jsx("p",{className:"mt-1 break-all text-sm text-muted-foreground",children:a.email})]}),e.jsxs("div",{className:"rounded-md border border-white/10 p-5",children:[e.jsx(f,{className:"text-primary",size:23}),e.jsx("p",{className:"mt-4 font-semibold",children:"Phone"}),e.jsx("p",{className:"mt-1 text-sm text-muted-foreground",children:a.phone})]}),m.slice(1).map(s=>e.jsxs("a",{href:s.href,target:"_blank",rel:"noreferrer",className:"rounded-md border border-white/10 p-5 transition hover:border-primary/40",children:[e.jsx(s.icon,{className:"text-primary",size:23}),e.jsx("p",{className:"mt-4 font-semibold",children:s.label}),e.jsx("p",{className:"mt-1 text-sm text-muted-foreground",children:"Open profile"})]},s.label))]}),e.jsx("div",{className:"mt-5 flex justify-center",children:e.jsxs(x,{onClick:o,children:[t?e.jsx(h,{size:16}):e.jsx(u,{size:16}),t?"Email copied":"Copy email"]})})]})})}export{b as default};
