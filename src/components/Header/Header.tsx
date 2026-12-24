import s from './Header.module.scss'

type HeaderProps = {
    className?: string
}


export const Header = ({ className }: HeaderProps) => {
    return (
        <header className={`${s.header ? s.header : ""} ${className ? className : ""}`}>
            <h1>My Portfolio</h1>
        </header>
    )
}