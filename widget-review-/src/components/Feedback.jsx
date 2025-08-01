import React from "react";
import styles from '../styles/Feedback.module.css';

const Feedback = ({ options, onLeaveFeedback }) => {
    return (
        <div className={styles.btns}>
            {options.map((btn) => (
                <button className={styles.btn} key={btn} onClick={() => onLeaveFeedback(btn)}>{btn}</button>
            ))}
        </div>
    )
}

export default Feedback