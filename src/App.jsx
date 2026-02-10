import './App.css';
import Header from './Header';
import Box from './Box';

function App() {
  // Required data for the assignment
  const studentName = "Charlene Lugtu";
  const courseCode = "CPEITEL3";

  return (
    <div className="App">
      <Header surname={studentName} />
      <Box subjectCode={courseCode} />
    </div>
  );
}

export default App;