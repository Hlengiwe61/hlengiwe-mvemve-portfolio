function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-container">

        <div className="section-heading">
          <span>CONTACT</span>
          <h2>Let's Connect</h2>
          <p>
            I'm open to junior software development opportunities,
            collaborations and professional connections.
          </p>
        </div>

        <div className="contact-wrapper">

          <div className="contact-details">

            <div className="contact-detail">
              <strong>Email</strong>
              <p>mvemvehlengiwe@gmail.com</p>
            </div>

            <div className="contact-detail">
              <strong>Phone</strong>
              <p>+27 63 554 7765</p>
            </div>

            <div className="contact-detail">
              <strong>Location</strong>
              <p>Durban, KwaZulu-Natal, South Africa</p>
            </div>

            <div className="contact-follow">
              <h3>Follow Me</h3>

              <div className="contact-socials">
                <a href="https://www.linkedin.com/in/hlengiwe-mvemve-b1499a264" aria-label="LinkedIn">in</a>
                <a href="https://github.com/Hlengiwe61/" aria-label="GitHub">GH</a>
                <a href="mailto:mvemvehlengiwe@gmail.com" aria-label="Email">@</a>
              </div>
            </div>

          </div>

          <form
  className="contact-form"
  action="https://api.web3forms.com/submit"
  method="POST"
>
  <input
    type="hidden"
    name="access_key"
    value="d1a1e783-214c-4c9e-99c5-56683a978bdd"
  />

  <input type="hidden" name="subject" value="New message from portfolio contact form" />
  <input type="hidden" name="from_name" value="Portfolio Website" />

  <div className="contact-form-row">

    <input
      type="text"
      name="name"
      placeholder="Your Name"
      required
    />

    <input
      type="email"
      name="email"
      placeholder="Your Email"
      required
    />

  </div>

  <input
    type="text"
    name="subject_line"
    placeholder="Subject"
    required
  />

  <textarea
    name="message"
    rows="6"
    placeholder="Your Message"
    required
  ></textarea>

  <button type="submit">
    Send Message
  </button>

</form>
        </div>

      </div>
    </section>
  )
}

export default Contact