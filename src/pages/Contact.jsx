import React from 'react';
import './Contact.css';

function Contact() {
    return (
        <div className="contact-container">
            <div className="contact-card">
                <h2>CONTACT</h2>
                <form>
                    <input type="text" placeholder="Name" />
                    <input type="email" placeholder="Mail" />
                    <textarea placeholder="Message"></textarea>
                    <button type="submit">Send</button>
                </form>
            </div>
        </div>
    );
}

export default Contact;
