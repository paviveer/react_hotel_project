import React from 'react'
import { Link } from 'react-router-dom';
import room1 from "./assets/room1.jpg"
import room2 from "./assets/room2.jpg"
import room3 from "./assets/room3.jpg"


const Home = () => {
    const rooms = [
    { id: 1,
         name: "Deluxe Suite",
          price: 3500 ,
          im:room1
        },
    { id: 2, name: "Standard Room", price: 1800,im:room2 },
    { id: 3, name: "Double Room", price: 2500,im:room3 },
    ];

  return (
    <div>
        {rooms.map((h)=>{
            return(
                <div key={h.id}>
                    <img src={h.im}/>
                    <h4>{h.name}</h4>
                    <h4>{h.price}</h4>
                    
                    <Link to={`/book/${h.id}`}>
                      <button>booking</button>
                    </Link>
                </div>
            )
        })}
      
    </div>
  )
}

export default Home