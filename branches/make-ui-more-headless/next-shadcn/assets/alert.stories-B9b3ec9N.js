import{n as e,r as t}from"./rolldown-runtime-ltQkTZr0.js";import{a as n}from"./iframe-BF0CTcPr.js";import{n as r,t as i}from"./createLucideIcon-CQR1RSfO.js";import{n as a,t as o}from"./dist-BU8XtKQl.js";import{n as s,t as c}from"./dist-BMEINLsI.js";var l,u;function d(){return(d=e((()=>{r(),(l={name:`circle-check`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16 9-5.5 5.5L8 12`,key:`xofnsj`}]],aliases:[`check-circle-2`]}).node,u=i(l)})))()}var f,p;function m(){return(m=e((()=>{r(),(f={name:`circle-x`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m15 9-6 6`,key:`1uzhvr`}],[`path`,{d:`m9 9 6 6`,key:`z0biqf`}]],aliases:[`x-circle`]}).node,p=i(f)})))()}var h,g;function _(){return(_=e((()=>{r(),(h={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 16v-4`,key:`1dtifu`}],[`path`,{d:`M12 8h.01`,key:`e9boi3`}]]}).node,g=i(h)})))()}var v,y;function b(){return(b=e((()=>{r(),(v={name:`triangle-exclamation-point`,size:24,node:[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`alert-triangle`,`triangle-alert`]}).node,y=i(v)})))()}function x({className:e,variant:t=`info`,...n}){return(0,w.jsx)(`div`,{"data-slot":`alert`,"data-variant":t,role:t===`error`||t===`warning`?`alert`:`status`,className:c(T({variant:t}),e),...n})}function S({className:e,...t}){return(0,w.jsx)(`div`,{"data-slot":`alert-title`,className:c(`font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3`,e),...t})}function C({className:e,...t}){return(0,w.jsx)(`div`,{"data-slot":`alert-description`,className:c(`text-sm [&_a]:underline [&_a]:underline-offset-3`,e),...t})}var w,T;function E(){return(E=e((()=>{w=n(),a(),s(),T=o(`group/alert relative grid w-full gap-0.5 rounded-control border px-control-x py-control-y text-left text-sm has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-control-gap *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-current *:[svg:not([class*=size-])]:size-icon-medium`,{variants:{variant:{info:`border-info-border bg-info text-info-fg`,success:`border-success-border bg-success text-success-fg`,warning:`border-warning-border bg-warning text-warning-fg`,error:`border-error-border bg-error text-error-fg`}},defaultVariants:{variant:`info`}})})))()}var D=t({AllVariants:()=>P,Error:()=>N,Info:()=>A,Success:()=>j,Warning:()=>M,__namedExportsOrder:()=>F,default:()=>k}),O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{O=n(),b(),d(),_(),m(),E(),k={title:`Components/Alert`,component:x,argTypes:{variant:{control:`select`,options:[`info`,`success`,`warning`,`error`]}},decorators:[e=>(0,O.jsx)(`div`,{className:`w-96`,children:(0,O.jsx)(e,{})})]},A={render:()=>(0,O.jsxs)(x,{variant:`info`,children:[(0,O.jsx)(g,{"aria-hidden":!0}),(0,O.jsx)(S,{children:`Heads up`}),(0,O.jsx)(C,{children:`A new version of the design tokens is available.`})]})},j={render:()=>(0,O.jsxs)(x,{variant:`success`,children:[(0,O.jsx)(u,{"aria-hidden":!0}),(0,O.jsx)(S,{children:`Saved`}),(0,O.jsx)(C,{children:`Your changes were saved.`})]})},M={render:()=>(0,O.jsxs)(x,{variant:`warning`,children:[(0,O.jsx)(y,{"aria-hidden":!0}),(0,O.jsx)(S,{children:`Check your input`}),(0,O.jsx)(C,{children:`This value will overwrite the existing one.`})]})},N={render:()=>(0,O.jsxs)(x,{variant:`error`,children:[(0,O.jsx)(p,{"aria-hidden":!0}),(0,O.jsx)(S,{children:`Something went wrong`}),(0,O.jsx)(C,{children:`Your changes could not be saved. Try again.`})]})},P={render:()=>(0,O.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,O.jsxs)(x,{variant:`info`,children:[(0,O.jsx)(g,{"aria-hidden":!0}),(0,O.jsx)(S,{children:`Info`}),(0,O.jsx)(C,{children:`Neutral information.`})]}),(0,O.jsxs)(x,{variant:`success`,children:[(0,O.jsx)(u,{"aria-hidden":!0}),(0,O.jsx)(S,{children:`Success`}),(0,O.jsx)(C,{children:`An action completed.`})]}),(0,O.jsxs)(x,{variant:`warning`,children:[(0,O.jsx)(y,{"aria-hidden":!0}),(0,O.jsx)(S,{children:`Warning`}),(0,O.jsx)(C,{children:`Something needs attention.`})]}),(0,O.jsxs)(x,{variant:`error`,children:[(0,O.jsx)(p,{"aria-hidden":!0}),(0,O.jsx)(S,{children:`Error`}),(0,O.jsx)(C,{children:`Something went wrong.`})]})]})},F=[`Info`,`Success`,`Warning`,`Error`,`AllVariants`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Alert variant="info">
      <InfoIcon aria-hidden />
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>
        A new version of the design tokens is available.
      </AlertDescription>
    </Alert>
  ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Alert variant="success">
      <CheckCircle2Icon aria-hidden />
      <AlertTitle>Saved</AlertTitle>
      <AlertDescription>Your changes were saved.</AlertDescription>
    </Alert>
  ),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Alert variant="warning">
      <AlertTriangleIcon aria-hidden />
      <AlertTitle>Check your input</AlertTitle>
      <AlertDescription>
        This value will overwrite the existing one.
      </AlertDescription>
    </Alert>
  ),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Alert variant="error">
      <XCircleIcon aria-hidden />
      <AlertTitle>Something went wrong</AlertTitle>
      <AlertDescription>
        Your changes could not be saved. Try again.
      </AlertDescription>
    </Alert>
  ),
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-3">
      <Alert variant="info">
        <InfoIcon aria-hidden />
        <AlertTitle>Info</AlertTitle>
        <AlertDescription>Neutral information.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <CheckCircle2Icon aria-hidden />
        <AlertTitle>Success</AlertTitle>
        <AlertDescription>An action completed.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTriangleIcon aria-hidden />
        <AlertTitle>Warning</AlertTitle>
        <AlertDescription>Something needs attention.</AlertDescription>
      </Alert>
      <Alert variant="error">
        <XCircleIcon aria-hidden />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Something went wrong.</AlertDescription>
      </Alert>
    </div>
  ),
}`,...P.parameters?.docs?.source}}}})))()}export{M as a,j as i,N as n,D as o,A as r,I as s,P as t};