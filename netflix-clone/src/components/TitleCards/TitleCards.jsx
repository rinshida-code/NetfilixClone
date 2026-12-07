import React from 'react'
import { useRef,useEffect } from 'react'
import './TitleCards.css'
import cards_data from '../../../assets/cards/Cards_data'



function TitleCards() {

const cardsRef = useRef();
const handleWeel = (e) => {
  e.preventDefault();
  cardsRef.current.scrollLeft += e.deltaY;
}
useEffect(() => {
  cardsRef.current.addEventListener('wheel',handleWeel)
  },[]);
  return (
    <div className='title-cards'>
      <h2>Popular on Netflix</h2>

      <div className='card-list' ref={cardsRef}>
        {cards_data.map((card, index) => (
          <div className='card' key={index}>
            <img src={card.image} alt={card.name} />
            <p>{card.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TitleCards
