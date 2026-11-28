import "./resellers.css";


const Resellers = () =>(
  <section className='resellers_section' id="resellers">
    <div className='resellers_section-left'>
      <header className='resellers_section-left-header'>
        <h6 className='resellers_section-header-title small-text'>RESELLERS PROGRAMME</h6>
      </header>
      
      <article className='resellers_section-left-body'>
        <h2 className='resellers_section-text-title'>Grow your own <i className='resellers_section-title-style'>handbag business</i></h2>

        <div className='resellers_section-body-content'>
          <p className='top-content'>For anyone ready to start a handbag retail business. Order wholesale, mix styles and colours — and we'll support you every step.</p>
          <ul className='resellers-descriptions'>
            <li className='resellers-description'>
              <strong>Mix and match bags</strong> — combine any designs in a single order.
            </li>
            <li className='resellers-description'>
              <strong>Any colours of your choice</strong> — full palette access per style.
            </li>
            <li className='resellers-description'>
              Weekly stock updates via exclusive resellers WhatsApp group
            </li>
          </ul>
        </div>
        <div className='note-box'>
          <p><span>Minimum Order:</span> 3 bags per design. Place your order by messaging us directly on WhatsApp</p>
        </div>

      </article>
      <a href="https://chat.whatsapp.com/D8UaUo3Vsl-OABlfxbax9un?mode=gi_t" target="_blank" rel="noopener noreferrer">
        <button className='join-btn'>Join Resellers Group</button>
      </a>

    </div>


    <div className='resellers_section-right'></div>

  </section>
)

export default Resellers;
