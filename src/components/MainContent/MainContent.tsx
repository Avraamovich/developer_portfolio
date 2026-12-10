import s from './MainContent.module.scss'

type MainContentProps = {
    className?: string
}

export const MainContent = ({ className }: MainContentProps) => {
    return (
        <main className={`${s.main} ${className || ''}`}>
            This is the main content.
        </main>
    )
}