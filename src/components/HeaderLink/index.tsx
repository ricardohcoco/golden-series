import { Link } from 'react-router-dom'
import styles from './HeaderLink.module.css'

type HeaderLinkProps = {
    url: string;
    children: React.ReactNode;
}

export default function HeaderLink({ url, children }: HeaderLinkProps) {
    return (
        <Link to={url} className={styles.link}>
            {children}
        </Link>
    )
}