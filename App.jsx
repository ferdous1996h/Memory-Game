import { useState, useEffect } from 'react';
import Shuffle from './Utility/Shuffle';
import Box from './Components/Box';
import Header from './Components/Header';
export default function App() {
  const [card, setCard] = useState(Shuffle);
  const [one, setOne] = useState(null);
  const [two, setTwo] = useState(null);
  const [wins, setWins] = useState(0);

  function punchReset() {
    setOne(null);
    setTwo(null);
  }
  useEffect(() => {
    if (one && two) {
      if (one?.src === two?.src) {
        setCard(prev => {
          return prev.map(ele => {
            if (ele.src === one.src) {
              return { ...ele, match: true };
            } else {
              return ele;
            }
          });
        });
      }
      punchReset();
    }
  }, [one, two]);

  function handlePunch(data) {
    if (data.id === one?.id) return;
    if (one && two) return;
    one ? setTwo(data) : setOne(data);
  }

  useEffect(() => {
    if (card.every(ele => ele.match === true)) {
      punchReset();
      setCard(Shuffle);
      setWins(prev => prev + 1);
    }
  }, [card]);
  function resetGame() {
    punchReset();
    setCard(Shuffle);
    setWins()
  }
  return (
    <main>
      {<Header status={wins} tap={resetGame} />}
      <section className="grid">
        {card.map(ele => {
          const { id, src, match } = ele;
          return (
            <Box
              key={id}
              src={src}
              selected={ele?.id === one?.id || ele?.id === two?.id || match}
              click={() => handlePunch(ele)}
            />
          );
        })}
      </section>
    </main>
  );
}
