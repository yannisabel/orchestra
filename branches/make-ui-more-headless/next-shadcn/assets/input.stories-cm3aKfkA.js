import{n as e,r as t}from"./rolldown-runtime-ltQkTZr0.js";import{a as n}from"./iframe-DOCc5O18.js";import{n as r,t as i}from"./input-DzM7_Hqo.js";var a=t({Default:()=>l,Disabled:()=>d,Invalid:()=>p,ReadOnly:()=>f,WithLabel:()=>u,__namedExportsOrder:()=>m,default:()=>s}),o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{o=n(),r(),s={title:`Components/Input`,component:i,args:{placeholder:`Email address`,type:`email`},argTypes:{disabled:{control:`boolean`},readOnly:{control:`boolean`}},decorators:[e=>(0,o.jsx)(`div`,{className:`w-72`,children:(0,o.jsx)(e,{})})]},c=`mb-2 block text-sm font-medium text-page-fg`,l={args:{"aria-label":`Email address`}},u={render:e=>(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`label`,{htmlFor:`email`,className:c,children:`Email`}),(0,o.jsx)(i,{id:`email`,...e})]})},d={args:{disabled:!0,defaultValue:`name@example.com`,"aria-label":`Email address`}},f={args:{readOnly:!0,defaultValue:`name@example.com`,"aria-label":`Email address`}},p={render:e=>(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`label`,{htmlFor:`email-invalid`,className:c,children:`Email`}),(0,o.jsx)(i,{id:`email-invalid`,"aria-invalid":`true`,"aria-describedby":`email-error`,defaultValue:`name@`,...e}),(0,o.jsx)(`p`,{id:`email-error`,className:`mt-2 text-sm text-error-fg`,children:`Enter a valid email address.`})]})},m=[`Default`,`WithLabel`,`Disabled`,`ReadOnly`,`Invalid`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { 'aria-label': 'Email address' },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <label htmlFor="email" className={label}>
        Email
      </label>
      <Input id="email" {...args} />
    </div>
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: 'name@example.com',
    'aria-label': 'Email address',
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    defaultValue: 'name@example.com',
    'aria-label': 'Email address',
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <label htmlFor="email-invalid" className={label}>
        Email
      </label>
      <Input
        id="email-invalid"
        aria-invalid="true"
        aria-describedby="email-error"
        defaultValue="name@"
        {...args}
      />
      <p id="email-error" className="mt-2 text-sm text-error-fg">
        Enter a valid email address.
      </p>
    </div>
  ),
}`,...p.parameters?.docs?.source},description:{story:`An invalid field pairs the error border with a message, never color alone.`,...p.parameters?.docs?.description}}}})))()}export{u as a,f as i,d as n,h as o,p as r,a as s,l as t};