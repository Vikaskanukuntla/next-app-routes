import { ReactNode } from "react";



export default function userLayout({children} : {children : ReactNode}) {
    return <div>
        <div>header</div>
        {children}
        <div>footer</div>
    </div>
}