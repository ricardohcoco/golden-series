import { FaRegStar, FaStar } from 'react-icons/fa6';
import styles from './StarsRating.module.css';

type StarsRatingProps = {
    rating: number;
}

export default function StarsRating({ rating }: StarsRatingProps) {
    const numStars = Math.round(rating / 2);

    const fullStars = []
    const emptyStars = []

    for (let i = 0; i < 5; i++) {
        if (i < numStars) {
            fullStars.push(i);
        } else {
            emptyStars.push(i)
        }
    }

    return (
        <div className={styles.container}>
            {fullStars.map(index => 
                <FaStar key={index} />
            )}
            {emptyStars.map(index => 
                <FaRegStar key={index} />
            )}
        </div>
    )
}