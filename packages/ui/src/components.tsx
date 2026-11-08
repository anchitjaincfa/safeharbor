import type {ReactNode} from "react";
export function LogoMark(){return <span className="logo-mark" aria-hidden="true"><i/><i/><i/></span>}
export function Brand(){return <span className="brand"><LogoMark/><span>SafeHarbor<small>Creator continuity</small></span></span>}
export function Container({children,className=""}:{children:ReactNode;className?:string}){return <div className={"container "+className}>{children}</div>}
export function Eyebrow({children}:{children:ReactNode}){return <p className="eyebrow">{children}</p>}
export function Badge({children,tone="neutral"}:{children:ReactNode;tone?:"neutral"|"good"|"warn"|"blocked"|"info"}){return <span className={"badge badge-"+tone}>{children}</span>}
export function SectionHeading({eyebrow,title,copy,center=false}:{eyebrow:string;title:string;copy?:string;center?:boolean}){return <header className={"section-heading "+(center?"center":"")}><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{copy&&<p>{copy}</p>}</header>}
export function Callout({title,children,tone="mint"}:{title:string;children:ReactNode;tone?:"mint"|"sand"|"ink"}){return <div role="note" className={"callout callout-"+tone}><strong>{title}</strong><p>{children}</p></div>}
export function Stat({value,label,detail}:{value:string;label:string;detail:string}){return <div className="stat"><strong>{value}</strong><span>{label}</span><small>{detail}</small></div>}