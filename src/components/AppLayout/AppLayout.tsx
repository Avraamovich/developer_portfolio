import { Header } from "../Header/Header"
import { MainContent } from "../MainContent/MainContent"
import { Sidebar } from "../Sidebar/Sidebar"

export const AppLayout = () => {
    return (
        <div >
            <Header />
            <Sidebar />
            <MainContent />
        </div>
    )
}