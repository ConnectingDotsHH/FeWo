export default function Home() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1>Ferienwohnung im Ostseeresort Olpenitz</h1>
        <p>Ihr Urlaubsdomizil an der Ostsee</p>
      </header>

      <main style={{ maxWidth: '900px', margin: '0 auto' }}>
        <section style={{ marginBottom: '40px' }}>
          <h2>Ausstattung & Highlights</h2>
          <ul>
            <li>Wohnfläche: 81m²</li>
            <li>2 Schlafzimmer</li>
            <li>1 Wohn- und Essbereich mit offener Küche</li>
            <li>Sauna</li>
            <li>Kaminofen</li>
            <li>WLAN</li>
            <li>300m zum Wasser gelegen</li>
            <li>Grill & Terrasse</li>
            <li>Voll ausgestattete Küche</li>
          </ul>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2>Galerie</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <img src="/images/wohnung1.jpg" alt="Wohnbereich" style={{ width: '100%' }} />
            <img src="/images/wohnung2.jpg" alt="Schlafzimmer" style={{ width: '100%' }} />
            <img src="/images/wohnung3.jpg" alt="Küche" style={{ width: '100%' }} />
            <img src="/images/wohnung4.jpg" alt="Terrasse" style={{ width: '100%' }} />
          </div>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2>Buchungsanfrage</h2>
          <form style={{ display: 'grid', gap: '10px' }}>
            <input type="text" placeholder="Ihr Name" />
            <input type="email" placeholder="Ihre E-Mail" />
            <input type="date" placeholder="Anreise" />
            <input type="date" placeholder="Abreise" />
            <textarea placeholder="Ihre Nachricht" rows="4"></textarea>
            <button type="submit">Anfrage senden</button>
          </form>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2>Lage</h2>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2296.535048808093!2d10.0486!3d54.6638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b23f0d9c4f9a4b%3A0x3b0b5c49a7b3a!2sOstseeresort%20Olpenitz!5e0!3m2!1sde!2sde!4v1630000000000!5m2!1sde!2sde"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </section>
      </main>

      <footer style={{ textAlign: 'center', marginTop: '40px', fontSize: '14px', color: 'gray' }}>
        © {new Date().getFullYear()} Ferienwohnung Olpenitz
      </footer>
    </div>
  );
}