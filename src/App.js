
import React from 'react';
import PlayersList from './PlayersList';
import './App.css';


function App() {
  console.log("App Loaded");

  return (
    <div className="App">
      <h1>FIFA Player Cards</h1>
      <PlayersList />
    </div>
  );
}

export default App;