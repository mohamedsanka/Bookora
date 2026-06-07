import Metamor from "../../../public/assets/novel1.jpg"
import Crime from "../../../public/assets/novel2.jpg"
import War from "../../../public/assets/novel3.jpg"

import Meditations from "../../../public/assets/philo1.jpg"
import Ixyaa from "../../../public/assets/philo2.jpg"
import Beyond from "../../../public/assets/philo3.jpg"

import ThinkingFastSlow from "../../../public/assets/psychology1.jpg"
import eq from "../../../public/assets/eq.jpg"
import Meanings from "../../../public/assets/psychology3.jpg"

import Metamorph from "../../../public/assets/Metamorph.pdf"
 import CrimeF from "../../../public/assets/crimeF.pdf"
import Wars from "../../../public/assets/War.pdf"

import MeditationsF from "../../../public/assets/MeditationsF.pdf"
 import philoF from "../../../public/assets/philoF.pdf"
import BeyondF from "../../../public/assets/BeyondF.pdf"

 import thinkingF from "../../../public/assets/thinkingF.pdf"
 import  eqF from "../../../public/assets/eqF.pdf"
import Meaning from "../../../public/assets/Meaning.pdf"




import './Books.styles.css'

const Books = ({colors}) =>{
    const list = [
   { category: "Novel",
   
  Book:[
      {name: "Metamorphosis",
      id: 1,
     img:Metamor,
     file:Metamorph,
    },
      {name: "Crime & punishment",
      id: 2,
     img:Crime, 
     file: CrimeF,
     
    },
       {name: "War & peace",
      id: 3,
      img: War,
      file: Wars,
    },
    ]
    },

  { category: "Philosophy",
  Book:[
      { name: "Meditations",
      id: 4,
     img: Meditations,
    file: MeditationsF
  },
      { name: "The republic",
      id: 5,
    img:Ixyaa,
    file: philoF,
  },
      {name: "Beyond good & Evil",
      id: 6,
      img: Beyond,
    file: BeyondF
  },
    ]
    },
      { category: "Psychology",
  Book:[
      { name: "Thinking fast slow",
      id: 7,
    img: ThinkingFastSlow,
    file: thinkingF
    
  },
      { name: "Influence",
      id: 8,
    img:eq,
    file: eqF
  },
      {name: "Man's search for Meaning",
      id: 9,
      img:  Meanings,
      file: Meaning,
    },
    ]
    },

]
  return( 


    
  <main className="books">
    {list.map((lis) =>{
     return ( <section className="category-section" key={lis.category}>
      <h1 className="category">{lis.category}</h1> 
      <div className="book-grid">
       {lis.Book.map((li) => {
        
       return ( <article className="container" key={li.id}>
        
       <img src={li.img} alt={`${li.name} cover`} />
       <h2 style={{color: colors.text}}>{li.name}</h2>
       {li.file ? (
        <a className="download" href={li.file} download>Download</a>
       ) : (
        <span className="download unavailable">Coming soon</span>
       )}
       
       
       
       </article>

     ) }
      )}
      </div>
</section>
  )
    }) }
 </main>
 
  )
}   


export default Books
