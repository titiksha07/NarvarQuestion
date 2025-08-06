import { useEffect, useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

const chatMesages = [
  { name: 'Alice', message: 'Hello there!' },
  { name: 'Bob', message: 'How are you doing?' },
  { name: 'Charlie', message: "Let's meet up later." },
  { name: 'Diana', message: "Don't forget the meeting tomorrow." },
  { name: 'Eve', message: 'Can you review my code?' },
  { name: 'Anya', message: 'Are you joining the call?' },
  { name: 'Raj', message: 'Hey @Diana, please check the PR.' },
  { name: 'Meera', message: "Let's finalize the design today." },
  { name: 'Tom', message: 'Good job on the demo!' },
  { name: 'Sara', message: 'Need help with the login bug.' },
  { name: 'System', message: 'Your password was changed successfully.' },
  { name: 'Admin', message: 'You have been added to the project team.' },
  { name: 'Scheduler', message: 'Meeting scheduled for 3 PM.' },
  { name: 'Bot', message: 'Daily stand-up starts in 10 minutes.' },
  { name: 'HR', message: 'Submit your timesheet by EOD.' },
];
function App() {
  const [msg, setMsg] = useState([]);
  const [searchTxt, setSearchTxt] = useState('');
  useEffect(() => {
    let timer = setInterval(() => {
      if (chatMesages.length > 0) {
        const test = chatMesages.shift();
        setMsg((prev) => [...prev, test]);
      } else {
        clearInterval(timer);
      }
    }, 2000);
    return () => clearInterval(timer);
  }, [chatMesages]);

  const filteredMsg = searchTxt
    ? msg.filter((item) =>
        item.name.trim().toLowerCase().includes(searchTxt.trim().toLowerCase())
      )
    : msg;

  function highlightMentions(text) {
    let parts = text.split(/(@\w+)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('@')) {
        return (
          <span key={idx} style={{ fontWeight: 'bold', color: 'blue' }}>
            {part}
          </span>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  }
  return (
    <>
      <input
        type="text"
        value={searchTxt}
        onChange={(e) => setSearchTxt(e.target.value)}
      />
      <div>
        {filteredMsg.map((item) => (
          <div
            style={{
              border: '1px solid black',
              padding: '4px',
              margin: '10px',
            }}
          >
            <div>{item.name}</div>
            <div>{highlightMentions(item.message)}</div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
