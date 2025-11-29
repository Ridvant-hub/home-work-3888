// src/App.jsx
import { useState } from 'react';
import Button from './components/Button';
import Input from './components/Input';
import './index.css';

function App() {
  const [inputValue, setInputValue] = useState('');
  const [clickCount, setClickCount] = useState(0);

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleButtonClick = () => {
    setClickCount((prev) => prev + 1);
  };

  return (
    <div style={{ 
      padding: '32px', 
      fontFamily: 'sans-serif',
      background: 'rgba(255, 255, 255, 0.08)',
      borderRadius: '24px',
      backdropFilter: 'blur(15px)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
      border: '1px solid rgba(0, 212, 255, 0.2)',
      maxWidth: '650px',
      margin: '0 auto'
    }}>
      <h1 style={{ 
        background: 'linear-gradient(135deg, #00d4ff 0%, #00ff88 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '35px',
        fontSize: '2.8em'
      }}>My React App</h1>

      <section style={{ 
        marginBottom: '30px',
        padding: '24px',
        background: 'rgba(0, 212, 255, 0.08)',
        borderRadius: '18px',
        border: '1px solid rgba(0, 212, 255, 0.2)'
      }}>
        <h2 style={{ 
          color: '#00d4ff', 
          marginTop: 0,
          fontSize: '1.5em',
          marginBottom: '15px'
        }}>Input component</h2>
        <Input
          type="text"
          placeholder="Введіть щось..."
          onChange={handleInputChange}
        />
        <p style={{ 
          color: 'rgba(255, 255, 255, 0.9)', 
          marginTop: '18px',
          fontSize: '1.1em'
        }}>
          Ви ввели: {inputValue || 'поки нічого 🙂'}
        </p>
      </section>

      <section style={{ 
        padding: '24px',
        background: 'rgba(255, 107, 53, 0.08)',
        borderRadius: '18px',
        border: '1px solid rgba(255, 107, 53, 0.2)'
      }}>
        <h2 style={{ 
          color: '#ff6b35', 
          marginTop: 0,
          fontSize: '1.5em',
          marginBottom: '15px'
        }}>Button component</h2>
        <Button
          text="Натисни мене"
          type="button"
          onClick={handleButtonClick}
        />
        <p style={{ 
          color: 'rgba(255, 255, 255, 0.9)', 
          marginTop: '18px',
          fontSize: '1.1em'
        }}>
          Кнопку натиснули: {clickCount} раз(и)
        </p>
      </section>
    </div>
  );
}

export default App;
