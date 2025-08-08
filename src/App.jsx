
import Header from './Components/Header';
import Hero from './Components/Hero';

function App() {
  return (
    <>
     <main>
      <img className='absolute top-o right-0 opacity-60 -z-10' src="/src/assets/gradient.png"
       alt="gradient.png" />
       <div className='h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg]
       -z-10'>
       </div>
       <Header/>
     </main>
     <Hero/>
    </>
  )
}

export default App
