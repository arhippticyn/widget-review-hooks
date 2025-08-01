import { useState } from "react";
import Statistics from "./components/Statiscics";
import Feedback from "./components/Feedback";
import Section from "./components/Section";
import Notification from "./components/Notification";

function App() {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const options = ['good', 'neutral', 'bad']

  const handleFeedback = (type) => {
    if (type === 'good') {setGood(good + 1)}
    else if (type === 'neutral') {setNeutral(neutral + 1)}
    else if (type === 'bad') {setBad(bad + 1)}
  }

  const countTotalFeedback = () => {
    return good + neutral + bad
  }

  const positivePercentage = () => {
    return Math.round(good / (good + neutral + bad) * 100)
  }
  return (
    <div>
      <Section title='Please leave feedback'>
      <Feedback options={options}  onLeaveFeedback={handleFeedback}  />
      </Section>

      <Section title='Statistics'>
      
      {countTotalFeedback() > 0 ? <Statistics good={good} neutral={neutral} bad={bad} total={countTotalFeedback} positivePercentage={positivePercentage} /> : <Notification message='There is no feedback'/>}
      </Section>
    </div>
  );
}

export default App;
