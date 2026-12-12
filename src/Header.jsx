import {Link} from "react-router-dom"


function Header() {

    let dlmode=()=>{
        document.body.classList.toggle('dl')
    }
  return (
    <>
    <header  style={{display:"flex",
      justifyContent:"space-around"}}   >
      <Link to={'/'}  ><a href=""><img  height={40}  width={75}   src="https://zerodha.com/static/images/logo.svg" alt="" /></a></Link>
      <nav style={{display:"flex",gap:"30px",alignItems:"center"}}  >
        <Link to={'/register'}  > <a href="">Signup</a></Link>
        <Link to={'/about'} ><a href="">About</a></Link>
        <Link to={'/products'}  ><a href="">Products</a></Link>
        <Link to={'/pricing'} ><a href="">Pricing</a></Link>
        <Link to={'/support'}><a href="">Support</a></Link>
      </nav>
      <button onClick={dlmode} style={{borderRadius:50}}>D/L</button>
    </header>
   
    </>
  )
}

export default Header