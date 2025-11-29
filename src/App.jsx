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
      padding: '24px', 
      fontFamily: 'sans-serif',
      background: 'rgba(255, 255, 255, 0.1)',
      borderRadius: '20px',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <h1 style={{ 
        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '30px'
      }}>My React App</h1>

      <section style={{ 
        marginBottom: '30px',
        padding: '20px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '15px',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <h2 style={{ color: '#f093fb', marginTop: 0 }}>Input component</h2>
        <Input
          type="text"
          placeholder="Введіть щось..."
          onChange={handleInputChange}
        />
        <p style={{ color: 'rgba(255, 255, 255, 0.9)', marginTop: '15px' }}>
          Ви ввели: {inputValue || 'поки нічого 🙂'}
        </p>
      </section>

      <section style={{ 
        padding: '20px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '15px',
        border: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <h2 style={{ color: '#4facfe', marginTop: 0 }}>Button component</h2>
        <Button
          text="Натисни мене"
          type="button"
          onClick={handleButtonClick}
        />
        <p style={{ color: 'rgba(255, 255, 255, 0.9)', marginTop: '15px' }}>
          Кнопку натиснули: {clickCount} раз(и)
        </p>
      </section>
    </div>
  );
}

export default App;
