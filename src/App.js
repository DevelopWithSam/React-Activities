import React from 'react';
import themeimg from './e-learning.jpg';

function App() {
  const message = 'Hello, JSX!';
  const paragraph = 'This is a paragraph in JSX.';

  // Embedding expressions in JSX
  const PI = 3.14159;
  const description = `The value of PI is approximately ${PI}.`;

  // Using JSX to create elements
  const theme = <img src={themeimg} alt="Theme for website" />;

  //Passing children to JSX elements
  const Welcome = (props) => {
    return <div>{props.children}</div>;
  };

  return (
    <Welcome>
       <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">News</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">About</a></li>
      </ul>
    </Welcome>

  );
}

export default App;
