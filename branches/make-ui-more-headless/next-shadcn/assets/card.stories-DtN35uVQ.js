import{n as e,r as t}from"./rolldown-runtime-ltQkTZr0.js";import{a as n}from"./iframe-D4dkcC2C.js";import{n as r,t as i}from"./dist-BMEINLsI.js";import{n as a,t as o}from"./button-CCkb0jxT.js";import{n as s,t as c}from"./input-PxE7YcW0.js";function l({className:e,...t}){return(0,h.jsx)(`div`,{"data-slot":`card`,className:i(`flex flex-col gap-control-x overflow-hidden rounded-control border border-raised-border bg-raised py-control-x text-sm text-raised-fg shadow-popover-depth-2`,e),...t})}function u({className:e,...t}){return(0,h.jsx)(`div`,{"data-slot":`card-header`,className:i(`grid auto-rows-min items-start gap-1 px-control-x`,e),...t})}function d({className:e,...t}){return(0,h.jsx)(`div`,{"data-slot":`card-title`,className:i(`text-base leading-snug font-medium`,e),...t})}function f({className:e,...t}){return(0,h.jsx)(`div`,{"data-slot":`card-description`,className:i(`text-sm text-raised-fg-muted`,e),...t})}function p({className:e,...t}){return(0,h.jsx)(`div`,{"data-slot":`card-content`,className:i(`px-control-x`,e),...t})}function m({className:e,...t}){return(0,h.jsx)(`div`,{"data-slot":`card-footer`,className:i(`flex items-center gap-control-gap border-t border-raised-border px-control-x pt-control-x`,e),...t})}var h;function g(){return(g=e((()=>{h=n(),r()})))()}var _=t({Default:()=>b,WithForm:()=>x,__namedExportsOrder:()=>S,default:()=>y}),v,y,b,x,S;function C(){return(C=e((()=>{v=n(),a(),g(),s(),y={title:`Components/Card`,component:l,decorators:[e=>(0,v.jsx)(`div`,{className:`w-96`,children:(0,v.jsx)(e,{})})]},b={render:()=>(0,v.jsxs)(l,{children:[(0,v.jsxs)(u,{children:[(0,v.jsx)(d,{children:`Design tokens`}),(0,v.jsx)(f,{children:`Roles and states, in light and dark.`})]}),(0,v.jsx)(p,{children:`A card sits on the raised surface, so its text and border follow the theme.`})]})},x={render:()=>(0,v.jsxs)(l,{children:[(0,v.jsxs)(u,{children:[(0,v.jsx)(d,{children:`Subscribe`}),(0,v.jsx)(f,{children:`Get updates when the tokens change.`})]}),(0,v.jsxs)(p,{children:[(0,v.jsx)(`label`,{htmlFor:`card-email`,className:`mb-2 block text-sm font-medium`,children:`Email`}),(0,v.jsx)(c,{id:`card-email`,type:`email`,placeholder:`name@example.com`})]}),(0,v.jsxs)(m,{children:[(0,v.jsx)(o,{children:`Subscribe`}),(0,v.jsx)(o,{variant:`ghost`,children:`Cancel`})]})]})},S=[`Default`,`WithForm`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Design tokens</CardTitle>
        <CardDescription>Roles and states, in light and dark.</CardDescription>
      </CardHeader>
      <CardContent>
        A card sits on the raised surface, so its text and border follow the
        theme.
      </CardContent>
    </Card>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Card>
      <CardHeader>
        <CardTitle>Subscribe</CardTitle>
        <CardDescription>Get updates when the tokens change.</CardDescription>
      </CardHeader>
      <CardContent>
        <label htmlFor="card-email" className="mb-2 block text-sm font-medium">
          Email
        </label>
        <Input id="card-email" type="email" placeholder="name@example.com" />
      </CardContent>
      <CardFooter>
        <Button>Subscribe</Button>
        <Button variant="ghost">Cancel</Button>
      </CardFooter>
    </Card>
  ),
}`,...x.parameters?.docs?.source}}}})))()}export{C as i,x as n,_ as r,b as t};