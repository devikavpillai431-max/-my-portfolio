import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <div><div className='contact'>

            <h2>Contact Me</h2>
      <form>
        <label id='left'>Name:</label><br/>
        <input type="text" placeholder="Enter your name" id='wid'/> <br /><br />

        <label id='left'>Email:</label><br/>
        <input type="email" placeholder="Enter your email" id='wid' /> <br /><br />

        <label id='left'>Phone:</label><br/>
        <input type="tel" placeholder="Enter your phone number" id='wid'/> <br /><br />

        <label id='left'> Message:</label><br/>
        <textarea placeholder="Enter your message" id='wid'></textarea> <br /><br />

        <button type="submit">Submit</button>
      </form>
       
       </div></div>
  )
}

export default Contact