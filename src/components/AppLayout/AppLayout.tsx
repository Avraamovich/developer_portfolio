import { Header } from "../Header/Header"
import { MainContent } from "../MainContent/MainContent"
import { Sidebar } from "../Sidebar/Sidebar"
import s from "./AppLayout.module.scss"

export const AppLayout = () => {
    return (
        <div className={s.appLayout}>
            <Sidebar className={s.sidebar} />
            <Header className={s.header} />
            <MainContent className={s.main} />
        </div>
    )
}