import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { imgs } from '../data'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Header } from './Components/Header'
import { Photo } from './Components/photo'
import { Controls } from './Components/Controls'
import { FaArrowCircleLeft } from "react-icons/fa";
import { FaArrowCircleRight } from "react-icons/fa";
function App() {
  const [ images ] = useState(imgs)
  const [currentIndex, setCurrentIndex] = useState(0)
  const bal = <FaArrowCircleLeft/>
  const jobb =<FaArrowCircleRight/>
  const handleNext = () =>{
        setCurrentIndex((prevIndex) => prevIndex === images.length - 1 ? 0 : prevIndex+1) 
    }
        const handlePrev = () =>{
        setCurrentIndex((prevIndex) => prevIndex === 0 ? images.length - 1 : prevIndex-1) 
    }
  return (
      <div className='header'>
        <Header currentIndex={currentIndex + 1} total={images.length}/>
        <div className='valt'>
          <Controls  setCurrentIndex={setCurrentIndex} total={images.length} bal={bal} jobb={jobb}/>
          <FaArrowCircleLeft className='bal' onClick={handlePrev} style={{fontSize:"2rem"}}/>
          <Photo imageUrl={images[currentIndex].url}/>
          <FaArrowCircleRight className='jobb' onClick={handleNext} style={{fontSize:"2rem"}}/>
        </div>
      </div>
  )
}

export default App
