import s from './Sidebar.module.scss'

type SidebarProps = {
    className?: string
}

export const Sidebar = ({ className }: SidebarProps) => {
    return (
        <aside className={`${s.sidebar ? s.sidebar : ""} ${className ? className : ""}`}>
           This is the sidebar.
        </aside>
    )
}