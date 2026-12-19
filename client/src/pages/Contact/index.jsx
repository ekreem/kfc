import ProtectedAction from '../../components/ProtectedAction.jsx';

// Nömrəni yalnız burada dəyiş
const PHONE = '994706333703';           // ölkə kodu ilə, + və boşluqsuz
const PHONE_VIEW = '+994 70 633 37 03'; // ekranda görünən forma
const WA_LINK = `https://wa.me/${PHONE}?text=${encodeURIComponent('Salam, Crispy House saytından yazıram.')}`;

// Yeri dəyişmək üçün yalnız bu iki sətri dəyiş
const ADDRESS = '25 Matbuat avenue, Baku';
const LOCATION = '40.37289987206857,49.80950609642906';
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(LOCATION)}&z=16&output=embed`;
const DIRECTIONS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(LOCATION)}`;

export default function Contact() {
  return (
    <section className="container-x py-12">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-extrabold">Əlaqə</h1>
          <ul className="mt-6 space-y-3 text-gray-700">
            <li>📍 {ADDRESS}</li>
            <li>
              📞 <a href={`tel:+${PHONE}`} className="font-bold hover:text-brand">{PHONE_VIEW}</a>
            </li>
            <li>✉️ info@crispyhouse.az</li>
            <li>🕘 Hər gün 10:00 – 23:00</li>
          </ul>
          <div className="mt-6 flex flex  -wrap gap-3">
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn !bg-green-600 hover:!bg-green-700">
              WhatsApp-da yaz
            </a>
            <a href={DIRECTIONS} target="_blank" rel="noopener noreferrer" className="btn-outline">
              Yol tarifi
            </a>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl bg-cream p-6">
          <input className="input" placeholder="Adınız" />
          <input className="input" placeholder="Email" />
          <textarea className="input h-28" placeholder="Mesajınız" />
          <ProtectedAction><span className="btn">Göndər</span></ProtectedAction>
        </div>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border">
        <iframe
          title="Restoranın yeri"
          src={MAP_SRC}
          className="h-80 w-full md:h-96"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}