import AudioControl from './components/AudioControl';
import FilterChallenge from './components/FilterChallenge';
import './App.css';

function App() {
  return (
    <>
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover"
      >
        <source src="/src/assets/background.mp4" type="video/mp4" />
      </video>

      {/* Audio Control */}
      <AudioControl />

      {/* Main Challenge Component */}
      <FilterChallenge />
    </>
  );
}

export default App;
