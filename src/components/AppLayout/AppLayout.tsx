import { Header } from "../Header/Header"
import { MainContent } from "../MainContent/MainContent"
import { Sidebar } from "../Sidebar/Sidebar"
import s from "./AppLayout.module.scss"

type AppLayoutProps = {
    className?: string
}


export const AppLayout = ({ className }: AppLayoutProps) => {
    return (
        <div className={`${s.appLayout ? s.appLayout : ""} ${className ? className : ""}`}>
            <Sidebar className={`${s.sidebar ? s.sidebar : ""} ${className ? className : ""}`} />
            <Header className={`${s.header ? s.header : ""} ${className ? className : ""}`} />
            <MainContent className={`${s.main ? s.main : ""} ${className ? className : ""}`} />
        </div>
    )
}
