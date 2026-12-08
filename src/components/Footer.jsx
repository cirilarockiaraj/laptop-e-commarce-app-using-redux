import React from 'react'

const Footer = () => {
  return (
    <footer className='footer'>
        <div className="footer-head">
            <h2>LaptopHub</h2>
        </div>
        <div className="footer-body">
            <div>
                <h3>Quick links</h3>
                <ul>
                    <li>Home</li>
                    <li>Shop</li>
                    <li>About us</li>
                </ul>
            </div>
            <div>
                <h3>Support</h3>
                <ul>
                    <li>Contact</li>
                    <li>Returns</li>
                    <li>FAQ</li>
                </ul>
            </div>
            <div>
                <h3>Follow us</h3>
                <ul>
                    <li>Instagram</li>
                    <li>Facebook</li>
                    <li>LinkedIn</li>
                </ul>
            </div>
        </div>
        <hr/>
        <div className="footer-foot">
            <p>© 2026 LaptopHub. All rights reserved.</p>
        </div>
    </footer>
  )
}

export default Footer
