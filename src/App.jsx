import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import questions from './questions.js';

export default function App() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [fails, setFails] = useState(0);

  const handleAnswer = (correct) => {
    if (correct) {
      setScore(score + 1);
      setFails(0);
      nextQuestion();
    } else {
      const newFails = fails + 1;
      setFails(newFails);
      if (newFails >= 3) {
        alert('¡Has fallado tres veces seguidas! Vuelves a la casilla de inicio.');
        setScore(0);
        setFails(0);
      } else {
        nextQuestion();
      }
    }
  };

  const nextQuestion = () => {
    if (index < questions.length - 1) setIndex(index + 1);
    else alert('Juego terminado. Puntuación final: ' + score);
  };

  if (!started) {
    return (
      <div className="menu">
        <h1>Caza Humanized 3D – Aula Natural</h1>
        <p>Demuestra tus conocimientos sobre diseño y elaboración de materiales didácticos impresos.</p>
        <button onClick={() => setStarted(true)}>Comenzar</button>
      </div>
    );
  }

  const q = questions[index];

  return (
    <div className="game">
      <Canvas camera={{ position: [0, 5, 8], fov: 50 }} shadows>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1.0} castShadow />
        <Stage environment="city" intensity={0.6}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[3, 3, 0.2, 64]} />
            <meshStandardMaterial color="#c8a165" roughness={0.6} metalness={0.2} />
          </mesh>
        </Stage>
        <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 4} />
      </Canvas>

      <div className="hud">
        <h2>Pregunta {index + 1}</h2>
        <p>{q.question}</p>
        <div className="answers">
          {q.answers.map((ans, i) => (
            <button key={i} onClick={() => handleAnswer(ans.correct)}>{ans.text}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
