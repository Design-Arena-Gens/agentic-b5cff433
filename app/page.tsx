export default function Home() {
  return (
    <main className="container">
      <div className="verse-card">
        <div className="chapter-info">
          <span className="chapter">अध्याय 1</span>
          <span className="verse-number">श्लोक 1</span>
        </div>

        <div className="verse-sanskrit">
          <p className="sanskrit-text">
            धृतराष्ट्र उवाच<br/>
            धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः |<br/>
            मामकाः पाण्डवाश्र्चैव किमकुर्वत सञ्जय || १ ||
          </p>
        </div>

        <div className="word-meanings">
          <h3>शब्दार्थ</h3>
          <div className="meanings-grid">
            <div className="meaning-item">
              <span className="word">धृतराष्ट्र: उवाच</span>
              <span className="translation">राजा धृतराष्ट्र ने कहा</span>
            </div>
            <div className="meaning-item">
              <span className="word">धर्म-क्षेत्रे</span>
              <span className="translation">धर्मभूमि (तीर्थस्थल) में</span>
            </div>
            <div className="meaning-item">
              <span className="word">कुरु-क्षेत्रे</span>
              <span className="translation">कुरुक्षेत्र नामक स्थान में</span>
            </div>
            <div className="meaning-item">
              <span className="word">समवेता:</span>
              <span className="translation">एकत्र</span>
            </div>
            <div className="meaning-item">
              <span className="word">युयुत्सवः</span>
              <span className="translation">युद्ध करने की इच्छा से</span>
            </div>
            <div className="meaning-item">
              <span className="word">मामकाः</span>
              <span className="translation">मेरे पक्ष (पुत्रों)</span>
            </div>
            <div className="meaning-item">
              <span className="word">पाण्डवा:</span>
              <span className="translation">पाण्डु के पुत्रों ने</span>
            </div>
            <div className="meaning-item">
              <span className="word">च</span>
              <span className="translation">तथा</span>
            </div>
            <div className="meaning-item">
              <span className="word">एव</span>
              <span className="translation">निश्चय ही</span>
            </div>
            <div className="meaning-item">
              <span className="word">किम</span>
              <span className="translation">क्या</span>
            </div>
            <div className="meaning-item">
              <span className="word">अकुर्वत</span>
              <span className="translation">किया</span>
            </div>
            <div className="meaning-item">
              <span className="word">सञ्जय</span>
              <span className="translation">हे संजय</span>
            </div>
          </div>
        </div>

        <div className="translation-section">
          <h3>भावार्थ</h3>
          <p className="hindi-translation">
            धृतराष्ट्र ने कहा -- हे संजय! धर्मभूमि कुरुक्षेत्र में युद्ध की इच्छा से एकत्र हुए मेरे तथा पाण्डु के पुत्रों ने क्या किया ?
          </p>
        </div>

        <div className="footer">
          <div className="divider"></div>
          <p className="attribution">श्रीमद् भगवद्गीता</p>
        </div>
      </div>
    </main>
  )
}
