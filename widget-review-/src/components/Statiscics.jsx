import React from "react";
import styles from '../styles/Statistics.module.css';

const Statistics = ({good, neutral, bad, total, positivePercentage}) => {
    return (
        <ul className={styles.reviews}>
        <li>good: {good}</li>
        <li>neutral: {neutral}</li>
        <li>bad: {bad}</li>
        <li>Total: {total()}</li>
        <li>Positive: {positivePercentage()}%</li>
    </ul>
    )
}

export default Statistics