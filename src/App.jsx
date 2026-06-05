import React from 'react'
import Card from './components/Card'

function App() {
  return (
    <div className="cards-container">
      <Card
        image="https://wallpapercat.com/w/full/e/1/c/930038-1355x2409-iphone-hd-monkey-d-luffy-wallpaper-image.jpg"
        title="Monkey D. Luffy"
        text="Universe: One Piece.
          Age: 19 years "

      /> 
      
      <Card
        image="https://i.pinimg.com/736x/0c/c5/e2/0cc5e2a8fd8d7cd62089a8efa15d9713.jpg"
        title="Iron man"
        text="Universe: Marvel.
          Age: 40 years "

      />
      
      <Card
        image="https://www.shutterstock.com/image-illustration/this-character-illustration-naruto-anime-600nw-2418941781.jpg"
        title="Naruto Uzumaki"
        text="Universe: Shonen Jump / Anime
        Age: 17 years old "
      />
    </div>
  );
}
 

export default App