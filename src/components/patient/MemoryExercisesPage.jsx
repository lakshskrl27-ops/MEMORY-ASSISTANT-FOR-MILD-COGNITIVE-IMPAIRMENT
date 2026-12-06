import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Play, CheckCircle2, RotateCcw, Award, Sun, Flower2, Heart, Cat, Camera, Music, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

export const MemoryExercisesPage = () => {
  const { recordExerciseScore, speakText } = useApp();
  const [activeTab, setActiveTab] = useState('word-recall'); // 'word-recall' | 'picture-matching'

  // --- 1. WORD RECALL STATE ---
  const wordPool = ['GARDEN', 'SUNSHINE', 'ROSES', 'APPLE', 'PIANO', 'LAVENDER', 'MELODY', 'SUMMER', 'COFFEE', 'BUTTERFLY'];
  const [wordPhase, setWordPhase] = useState('idle'); // 'idle' | 'memorize' | 'recall' | 'result'
  const [targetWords, setTargetWords] = useState([]);
  const [optionsWords, setOptionsWords] = useState([]);
  const [selectedWords, setSelectedWords] = useState([]);
  const [memorizeTimer, setMemorizeTimer] = useState(10);
  const [wordScore, setWordScore] = useState(0);

  const startWordRecall = () => {
    // Pick 5 random words
    const shuffled = [...wordPool].sort(() => 0.5 - Math.random());
    const targets = shuffled.slice(0, 5);
    const options = [...wordPool].sort(() => 0.5 - Math.random());
    
    setTargetWords(targets);
    setOptionsWords(options);
    setSelectedWords([]);
    setMemorizeTimer(10);
    setWordPhase('memorize');
    speakText("Memorize these 5 words before the timer ends.");
  };

  useEffect(() => {
    let timer;
    if (wordPhase === 'memorize' && memorizeTimer > 0) {
      timer = setInterval(() => {
        setMemorizeTimer(prev => prev - 1);
      }, 1000);
    } else if (wordPhase === 'memorize' && memorizeTimer === 0) {
      setWordPhase('recall');
      speakText("Now, select the 5 words you just memorized.");
    }
    return () => clearInterval(timer);
  }, [wordPhase, memorizeTimer]);

  const toggleWordSelection = (word) => {
    if (selectedWords.includes(word)) {
      setSelectedWords(selectedWords.filter(w => w !== word));
    } else {
      if (selectedWords.length < 5) {
        setSelectedWords([...selectedWords, word]);
      }
    }
  };

  const submitWordRecall = () => {
    let correctCount = 0;
    selectedWords.forEach(w => {
      if (targetWords.includes(w)) correctCount++;
    });
    const calculatedScore = (correctCount / 5) * 100;
    setWordScore(calculatedScore);
    setWordPhase('result');
    recordExerciseScore("Word Recall", calculatedScore, `Recalled ${correctCount} out of 5 words correctly.`);
    
    if (calculatedScore >= 80) {
      confetti({ particleCount: 80, spread: 60 });
      speakText(`Fantastic job! You scored ${calculatedScore} percent!`);
    } else {
      speakText(`Good try! You scored ${calculatedScore} percent.`);
    }
  };

  // --- 2. PICTURE MATCHING GAME STATE ---
  const iconList = [
    { id: 'sun', icon: <Sun size={36} color="#eab308" /> },
    { id: 'flower', icon: <Flower2 size={36} color="#ec4899" /> },
    { id: 'heart', icon: <Heart size={36} color="#ef4444" /> },
    { id: 'cat', icon: <Cat size={36} color="#f97316" /> },
    { id: 'camera', icon: <Camera size={36} color="#0284c7" /> },
    { id: 'music', icon: <Music size={36} color="#8b5cf6" /> }
  ];

  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedIds, setMatchedIds] = useState([]);
  const [moves, setMoves] = useState(0);
  const [picGameState, setPicGameState] = useState('idle'); // 'idle' | 'playing' | 'completed'

  const startPictureMatching = () => {
    // Duplicate icons to form 6 pairs (12 cards)
    const deck = [...iconList, ...iconList].map((item, index) => ({
      uniqueId: index,
      iconId: item.id,
      icon: item.icon
    })).sort(() => 0.5 - Math.random());

    setCards(deck);
    setFlippedCards([]);
    setMatchedIds([]);
    setMoves(0);
    setPicGameState('playing');
    speakText("Flip the cards to match pairs of identical pictures.");
  };

  const handleCardClick = (index) => {
    if (flippedCards.length === 2 || flippedCards.includes(index) || matchedIds.includes(cards[index].uniqueId)) {
      return;
    }

    const newFlipped = [...flippedCards, index];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const [firstIdx, secondIdx] = newFlipped;
      if (cards[firstIdx].iconId === cards[secondIdx].iconId) {
        // Matched!
        setMatchedIds(prev => [...prev, cards[firstIdx].uniqueId, cards[secondIdx].uniqueId]);
        setFlippedCards([]);
        
        // Check win condition
        if (matchedIds.length + 2 === cards.length) {
          setTimeout(() => {
            setPicGameState('completed');
            const scoreVal = Math.max(60, 100 - (moves * 3));
            recordExerciseScore("Picture Matching", scoreVal, `Completed in ${moves + 1} moves.`);
            confetti({ particleCount: 100, spread: 70 });
            speakText("Congratulations! You matched all picture pairs!");
          }, 500);
        }
      } else {
        // Unmatched, flip back after short delay
        setTimeout(() => {
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Sparkles size={36} style={{ color: '#0d9488' }} /> Memory Exercises
        </h1>
        <p style={{ color: '#475569', fontSize: '1.1rem' }}>
          Fun, gentle cognitive exercises designed to strengthen memory retention.
        </p>
      </div>

      {/* Exercise Switcher Tabs */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <button 
          className={`btn ${activeTab === 'word-recall' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('word-recall')}
        >
          Word Recall Exercise
        </button>
        <button 
          className={`btn ${activeTab === 'picture-matching' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('picture-matching')}
        >
          Picture Matching Game
        </button>
      </div>

      {/* 1. WORD RECALL EXERCISE CONTAINER */}
      {activeTab === 'word-recall' && (
        <div className="game-container">
          {wordPhase === 'idle' && (
            <div>
              <Trophy size={60} style={{ color: '#eab308', marginBottom: '16px' }} />
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800' }}>Word Recall Challenge</h2>
              <p style={{ color: '#475569', fontSize: '1.15rem', maxWidth: '600px', margin: '12px auto 24px auto' }}>
                <strong>Instructions:</strong> You will be shown 5 words for 10 seconds. Try to remember as many as you can, then select them from the list!
              </p>
              <button className="btn btn-primary btn-lg" onClick={startWordRecall}>
                <Play size={24} /> Start Word Recall Test
              </button>
            </div>
          )}

          {wordPhase === 'memorize' && (
            <div>
              <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#0284c7', marginBottom: '12px' }}>
                MEMORIZE THESE 5 WORDS ({memorizeTimer}s remaining)
              </div>
              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', margin: '24px 0' }}>
                {targetWords.map((word, idx) => (
                  <div key={idx} style={{ background: '#0284c7', color: 'white', padding: '16px 28px', borderRadius: '16px', fontSize: '1.5rem', fontWeight: '800', boxShadow: '0 6px 16px rgba(2, 132, 199, 0.3)' }}>
                    {word}
                  </div>
                ))}
              </div>
            </div>
          )}

          {wordPhase === 'recall' && (
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '12px' }}>
                Select the 5 words you memorized ({selectedWords.length}/5 selected):
              </h2>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', margin: '24px 0' }}>
                {optionsWords.map((word, idx) => {
                  const isSelected = selectedWords.includes(word);
                  return (
                    <button
                      key={idx}
                      onClick={() => toggleWordSelection(word)}
                      style={{
                        padding: '14px 24px',
                        borderRadius: '14px',
                        fontSize: '1.2rem',
                        fontWeight: '800',
                        border: isSelected ? '3px solid #16a34a' : '2px solid #cbd5e1',
                        background: isSelected ? '#dcfce7' : '#ffffff',
                        color: isSelected ? '#15803d' : '#0f172a',
                        cursor: 'pointer'
                      }}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>
              <button 
                className="btn btn-success btn-lg" 
                onClick={submitWordRecall}
                disabled={selectedWords.length === 0}
              >
                <CheckCircle2 size={24} /> Submit Answers
              </button>
            </div>
          )}

          {wordPhase === 'result' && (
            <div>
              <Award size={64} style={{ color: '#16a34a', marginBottom: '12px' }} />
              <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#15803d' }}>Exercise Complete!</h2>
              <div style={{ fontSize: '1.5rem', fontWeight: '800', margin: '12px 0' }}>
                Your Score: {wordScore}%
              </div>
              <div style={{ marginBottom: '24px', fontSize: '1.1rem', color: '#475569' }}>
                Target Words were: <strong>{targetWords.join(', ')}</strong>
              </div>
              <button className="btn btn-primary" onClick={startWordRecall}>
                <RotateCcw size={20} /> Try Again
              </button>
            </div>
          )}
        </div>
      )}

      {/* 2. PICTURE MATCHING GAME CONTAINER */}
      {activeTab === 'picture-matching' && (
        <div className="game-container">
          {picGameState === 'idle' && (
            <div>
              <Flower2 size={60} style={{ color: '#0d9488', marginBottom: '16px' }} />
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800' }}>Picture Matching Card Game</h2>
              <p style={{ color: '#475569', fontSize: '1.15rem', maxWidth: '600px', margin: '12px auto 24px auto' }}>
                <strong>Instructions:</strong> Tap cards to reveal pictures. Find all matching pairs in as few moves as possible!
              </p>
              <button className="btn btn-primary btn-lg" style={{ background: '#0d9488' }} onClick={startPictureMatching}>
                <Play size={24} /> Start Picture Matching
              </button>
            </div>
          )}

          {picGameState === 'playing' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem', fontWeight: '800' }}>
                <span>Moves: {moves}</span>
                <span>Matched Pairs: {matchedIds.length / 2} / 6</span>
              </div>

              <div className="card-flip-grid">
                {cards.map((card, idx) => {
                  const isFlipped = flippedCards.includes(idx) || matchedIds.includes(card.uniqueId);
                  const isMatched = matchedIds.includes(card.uniqueId);
                  return (
                    <div
                      key={idx}
                      className={`flip-card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`}
                      onClick={() => handleCardClick(idx)}
                    >
                      {isFlipped ? card.icon : '?'}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {picGameState === 'completed' && (
            <div>
              <Award size={64} style={{ color: '#0d9488', marginBottom: '12px' }} />
              <h2 style={{ fontSize: '2rem', fontWeight: '800', color: '#0f766e' }}>Awesome Memory Work!</h2>
              <div style={{ fontSize: '1.3rem', fontWeight: '700', margin: '12px 0' }}>
                You completed the matching puzzle in {moves} moves!
              </div>
              <button className="btn btn-primary" style={{ background: '#0d9488' }} onClick={startPictureMatching}>
                <RotateCcw size={20} /> Play Another Round
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
