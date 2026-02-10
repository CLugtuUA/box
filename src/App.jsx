// src/App.jsx
import Header from './Header';
import Box from './Box';

function App() {
  // Data to be injected via Props
  const studentSurname = "Velasco"; 
  const currentSubject = "CS-101";

  return (
    <div className="App">
      <Header surname={studentSurname} />
      <Box subjectCode={currentSubject} />
    </div>
  );
}

export default App;