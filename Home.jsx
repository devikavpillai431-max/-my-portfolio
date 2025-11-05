import React from 'react'
import './Home.css';


const Home = () => {
  return(
    <section className='home'>
      <div className='container'>
        <div className='start'>
          
        <div id='port'>
          <b>Portfolio</b>
        </div> 
            <div className='nav'>
             <a className='demo' href='/about'><b>About</b></a>             
             <a className='demo'href='/skill'><b>Skill</b></a>           
             {/* <a className='demo'href='/Education'><b>projects</b></a>            */}
             <a className='demo'href='/contact'><b>Contact</b></a>
            </div>
         </div>

      <div className='front'> 
        <h1><b>FULL-STACK-DEVELOPER</b> </h1>
        <h2></h2>
        <p><b><h3>I'm Devika V Pillai--Web developer<br/> with a passion for creating beautiful <br/>and responsive modern websites</h3></b></p>
         
      </div>

      <div className='btn'>
           <a id="btn1" href="https://mail.google.com/mail/?view=cm&fs=1&to=devikavpillai431@gmail.com&su=Job%20Opportunity&body=Hello%20Devika" >
           <b>Hire Me</b></a>
            <a  href="/devikaresume.pdf" download id="btn2"><b>Download cv</b></a>    
      </div>

       {/* { <div className='btn2'>       
        <img   src='portfolio\src\assets\dv.png' alt='devika' /> 
       </div> } */}
     
       
       </div>
    </section>
  )
}

export default Home