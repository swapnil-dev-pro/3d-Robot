import { FaBars } from "react-icons/fa";
const Header = () => {
  const toggelmobaile = () =>{
      const mobail =document.getElementById("mobail")
      if(mobail.classList.contains("hidden")){
        mobail.classList.remove("hidden");
      }else{
        mobail.classList.add("hidden");
      }
  }
  return (
    <header className="flex justify-between items-center py-4 px-4 lg:px-20">



      <h1 className="text-3xl md:text-4xl lg:text-5xl font-light m-0">
        SWAPNIL
      </h1>

      <nav className="hidden md:flex items-center gap-12">

        <a className="text-base tracking-wider transition-colors 
        hover:text-gray-500 z-50" href="http://">Home</a>
     
        <a className="text-base tracking-wider transition-colors 
        hover:text-gray-500 z-50" href="http://">Company</a>
     
        <a className="text-base tracking-wider transition-colors 
        hover:text-gray-500 z-50" href="http://">About</a>
     
        <a className="text-base tracking-wider transition-colors 
        hover:text-gray-500 z-50" href="http://">Docs</a>

      </nav>
      <button className="hidden md:block bg-gray-600 text-black py-3 px-8 rounded-full
       border-none font-medium hover:bg-black text-gray-400">SingIn</button>

       <button onClick={toggelmobaile} className="md:hidden text-3xl p-2 z-50">
        <FaBars />
       </button>

       <div id="mobail" className="fixed top-16 bottom-0 right-0 left-0 p-5
       md:hidden z-50">
          <nav className="flex flex-col gap-6 items-center">
             <a className="text-base tracking-wider transition-colors 
        hover:text-gray-500 z-50" href="http://">Home</a>
     
        <a className="text-base tracking-wider transition-colors 
        hover:text-gray-500 z-50" href="http://">Company</a>
     
        <a className="text-base tracking-wider transition-colors 
        hover:text-gray-500 z-50" href="http://">About</a>
     
        <a className="text-base tracking-wider transition-colors 
        hover:text-gray-500 z-50" href="http://">Docs</a>

          </nav>
       </div>
    </header>
  )
}

export default Header