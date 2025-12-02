import s from './card.module.css'
import { useState } from 'react'


export const Card = ({ image, name, race, gender, maxKi, trans }) => {

    const [a, setA] = useState(false)

    return (
        <div className={s.cardBackground}>
            <img className={s.cardImage} src={image} alt={name} />
            <h2 className={s.cardTitle}>{name}</h2>
            <p className={s.cardText}>{race}</p>
            <p className={s.cardText}>{gender}</p>
            <p className={s.cardText}>{maxKi}</p>
           <button onClick={() => setA((prev) => !prev)}>TRANSFORMAÇÕES</button>
            {a && <div>
                {trans.map((item) => {
                    return (
                     <img src={item.image} alt='foto'/>
                    )
                })}
            </div>}
        </div>
    )
}
