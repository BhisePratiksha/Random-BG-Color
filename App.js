
import './App.css';

function App() {
  const handleClickFunction = (e) => {
    const body = document.querySelector('body')
    body.style.background = getRandomColor()
  };

  function getRandomColor(){
    let letters ='0123456789ABCDEF'
    let color = '#'
    for(let i=0; i<6; i++){
      color +=letters[Math.floor(Math.random()*16)]
    }
    return color
  }
  return (
    <>
    <div className='container'>
      <h1>Random Bagraound Color</h1>
      <button className='bnt' onClick={handleClickFunction}>Click Me</button>
    </div>
      
    </>
  );
}

export default App;
