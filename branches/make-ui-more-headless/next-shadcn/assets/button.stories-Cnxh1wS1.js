import{n as e,o as t,r as n}from"./rolldown-runtime-ltQkTZr0.js";import{a as r}from"./iframe-DUXQVkkM.js";import{n as i,t as a}from"./runtime-DuX8jhpC.js";import{t as o}from"./react-Cdudld29.js";import{n as s,t as c}from"./createLucideIcon-CQR1RSfO.js";import{n as l,t as u}from"./button-BkbXOJrA.js";var d,f;function p(){return(p=e((()=>{s(),(d={name:`plus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]}).node,f=c(d)})))()}var m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{a(),m=t(o(),1),i(),{fn:h}=__STORYBOOK_MODULE_TEST__,g=h().mockName(`next/link::Link`),_=e=>e.endsWith(`/`)&&e.length>1?e.slice(0,-1):e,v=e=>{let t=e.indexOf(`#`),n=e.indexOf(`?`),r=n>-1&&(t<0||n<t);return r||t>-1?{pathname:e.substring(0,r?n:t),query:r?e.substring(n,t>-1?t:void 0):``,hash:t>-1?e.slice(t):``}:{pathname:e,query:``,hash:``}},y=e=>{if(!e.startsWith(`/`))return e;let{pathname:t,query:n,hash:r}=v(e);return`${_(t)}${n}${r}`},b=e=>e?e.startsWith(`#`)?e:`#${e}`:``,x=m.forwardRef(function({href:e,as:t,replace:n,scroll:r,shallow:i,prefetch:a,passHref:o,legacyBehavior:s,locale:c,onClick:l,children:u,...d},f){let p=typeof e==`object`?`${e.pathname||``}${e.query?`?${new URLSearchParams(e.query).toString()}`:``}${b(e.hash)}`:e,h=typeof p==`string`?y(p):p,_=e=>{e.preventDefault(),l?.(e),g(h,{replace:n,scroll:r,shallow:i,prefetch:a,locale:c})};if(s){let e=m.Children.only(u),t={ref:f,onClick:t=>{t.preventDefault(),e.props&&typeof e.props.onClick==`function`&&e.props.onClick(t),g(h,{replace:n,scroll:r,shallow:i,prefetch:a,locale:c})},...d};return(o||e.type===`a`&&!(`href`in(e.props||{})))&&(t.href=h),m.cloneElement(e,t)}return m.createElement(`a`,{ref:f,href:h,onClick:_,...d},u)}),x.displayName=`NextLink`,S=x,h(()=>({pending:!1})).mockName(`next/link::useLinkStatus`)})))()}var w=n({AsNextLink:()=>M,Default:()=>D,Disabled:()=>A,Sizes:()=>k,Variants:()=>O,WithIcon:()=>j,__namedExportsOrder:()=>N,default:()=>E}),T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{T=r(),C(),p(),l(),E={title:`Components/Button`,component:u,args:{children:`Save changes`},argTypes:{variant:{control:`select`,options:[`default`,`secondary`,`outline`,`ghost`,`destructive`,`link`]},size:{control:`select`,options:[`sm`,`default`,`lg`,`icon-sm`,`icon`,`icon-lg`]},disabled:{control:`boolean`}}},D={},O={render:()=>(0,T.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,T.jsx)(u,{children:`Primary`}),(0,T.jsx)(u,{variant:`secondary`,children:`Secondary`}),(0,T.jsx)(u,{variant:`outline`,children:`Outline`}),(0,T.jsx)(u,{variant:`ghost`,children:`Ghost`}),(0,T.jsx)(u,{variant:`destructive`,children:`Destructive`}),(0,T.jsx)(u,{variant:`link`,children:`Link`})]})},k={render:()=>(0,T.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,T.jsx)(u,{size:`sm`,children:`Small`}),(0,T.jsx)(u,{children:`Default`}),(0,T.jsx)(u,{size:`lg`,children:`Large`}),(0,T.jsx)(u,{size:`icon`,"aria-label":`Add item`,children:(0,T.jsx)(f,{"aria-hidden":!0})})]})},A={render:()=>(0,T.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,T.jsx)(u,{disabled:!0,children:`Primary`}),(0,T.jsx)(u,{variant:`secondary`,disabled:!0,children:`Secondary`}),(0,T.jsx)(u,{variant:`outline`,disabled:!0,children:`Outline`}),(0,T.jsx)(u,{variant:`ghost`,disabled:!0,children:`Ghost`})]})},j={render:()=>(0,T.jsxs)(u,{children:[(0,T.jsx)(f,{"aria-hidden":!0}),`New item`]})},M={render:()=>(0,T.jsx)(u,{asChild:!0,variant:`secondary`,children:(0,T.jsx)(S,{href:`/pricing`,children:`View pricing`})})},N=[`Default`,`Variants`,`Sizes`,`Disabled`,`WithIcon`,`AsNextLink`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add item">
        <PlusIcon aria-hidden />
      </Button>
    </div>
  ),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled>Primary</Button>
      <Button variant="secondary" disabled>
        Secondary
      </Button>
      <Button variant="outline" disabled>
        Outline
      </Button>
      <Button variant="ghost" disabled>
        Ghost
      </Button>
    </div>
  ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Button>
      <PlusIcon aria-hidden />
      New item
    </Button>
  ),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Button asChild variant="secondary">
      <Link href="/pricing">View pricing</Link>
    </Button>
  ),
}`,...M.parameters?.docs?.source},description:{story:"`asChild` renders the button styles on a Next.js `Link`.",...M.parameters?.docs?.description}}}})))()}export{O as a,P as c,k as i,D as n,j as o,A as r,w as s,M as t};