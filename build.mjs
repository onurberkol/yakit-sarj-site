// Yakıt & Şarj tanıtım, gizlilik ve destek sayfalarını üretir: node build.mjs
import fs from 'node:fs';

const CSS = 'body{font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;margin:0;color:#1f2433;background:linear-gradient(160deg,#ffd9c2,#f6eee6 45%,#cfe6ff);line-height:1.6}main{max-width:820px;margin:0 auto;padding:24px 20px 60px;background:rgba(255,255,255,.82);min-height:100vh}h1{color:#e0662f;margin:.2em 0}h2{color:#2f6fb7;margin-top:1.6em}.hero{text-align:center}.hero img.icon{width:120px;border-radius:28px;box-shadow:0 6px 20px #0003}a{color:#2f6fb7}.langs{text-align:right;font-size:14px}footer{text-align:center;color:#567;font-size:14px;margin-top:32px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #e3dcd4;padding:8px;text-align:left;vertical-align:top}';
const COMPANY = 'Odit Teknoloji ve İletişim Hizm. Tic. A.Ş.';
const FOOT = `<footer>© 2026 ${COMPANY}</footer></main></body></html>`;
const MAIL = '<a href="mailto:support@odit-teknoloji.com">support@odit-teknoloji.com</a>';
const UPDATED = { en: '11 December 2026', tr: '11 Aralık 2026' };

function page(path, lang, title, desc, body, other, otherName, up = '') {
  fs.mkdirSync(path.split('/').slice(0, -1).join('/') || '.', { recursive: true });
  const head = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${desc}"><link rel="icon" href="${up}img/icon.png"><style>${CSS}</style></head><body><main>\n<p class="langs"><a href="${other}">${otherName}</a></p>\n`;
  fs.writeFileSync(path, head + body + '\n' + FOOT + '\n');
}

/* ------------------------------------------------------------- giriş */
page('index.html', 'en', 'Fuel & Charge – Fuel prices and EV chargers in Türkiye', 'Fuel & Charge shows fuel prices by province and brand, and finds the nearest petrol, diesel, autogas and EV charging stations in Türkiye.',
`<div class="hero"><img class="icon" src="img/icon.png" alt="Fuel & Charge icon"><h1>Fuel & Charge</h1><p><b>Fuel prices and EV chargers across Türkiye, at a glance.</b><br>Petrol, diesel, autogas, fast and AC charging: the nearest station, your province's average price and the cheapest brand, on your phone, Apple CarPlay and Android Auto.</p></div>
<h2>What it does</h2><ul>
<li><b>Province average and brand prices.</b> Petrol, diesel and autogas prices in your province, from the cheapest brand to the most expensive.</li>
<li><b>Nearest station.</b> The closest petrol, diesel, autogas, fast (DC) or AC charging station, with distance and one-tap directions.</li>
<li><b>Charging networks side by side.</b> Published AC and DC tariffs of the major charging networks in Türkiye.</li>
<li><b>Map, search and route.</b> Search an address, city or district; see the stations along your route.</li>
<li><b>In the car.</b> Works on Apple CarPlay and Android Auto with large, glanceable lists.</li>
<li><b>Private.</b> No account, no ads, no tracking.</li></ul>
<p>Prices are province and brand averages; the price at the pump always prevails. Available in Türkiye only.</p>
<h2>Links</h2><p><a href="support/">Support</a> · <a href="privacy/">Privacy Policy</a></p>`, 'index.tr.html', 'Türkçe');

page('index.tr.html', 'tr', 'Yakıt & Şarj – Türkiye akaryakıt fiyatları ve şarj istasyonları', 'Yakıt & Şarj il ve marka bazında akaryakıt fiyatlarını gösterir; Türkiye’de en yakın benzin, motorin, otogaz ve elektrikli araç şarj istasyonunu bulur.',
`<div class="hero"><img class="icon" src="img/icon.png" alt="Yakıt & Şarj ikonu"><h1>Yakıt & Şarj</h1><p><b>Türkiye’de akaryakıt fiyatları ve şarj istasyonları tek bakışta.</b><br>Benzin, motorin, otogaz, hızlı ve AC şarj: en yakın istasyon, ilinin ortalama fiyatı ve en ucuz marka; telefonunda, Apple CarPlay’de ve Android Auto’da.</p></div>
<h2>Neler yapar</h2><ul>
<li><b>İl ortalaması ve marka fiyatları.</b> Bulunduğun ildeki benzin, motorin ve otogaz fiyatları; en ucuz markadan en pahalıya.</li>
<li><b>En yakın istasyon.</b> En yakın benzin, motorin, otogaz, hızlı (DC) ya da AC şarj istasyonu; mesafesi ve tek dokunuşla yol tarifi.</li>
<li><b>Şarj ağları yan yana.</b> Türkiye’deki başlıca şarj ağlarının yayımladığı AC ve DC tarifeleri.</li>
<li><b>Harita, arama ve rota.</b> Adres, il ya da ilçe ara; rotan boyundaki istasyonları gör.</li>
<li><b>Arabada.</b> Apple CarPlay ve Android Auto’da büyük, bir bakışta okunan listelerle çalışır.</li>
<li><b>Gizli.</b> Hesap yok, reklam yok, takip yok.</li></ul>
<p>Fiyatlar il ve marka ortalamasıdır; istasyondaki pompa fiyatı esastır. Yalnız Türkiye’de kullanılabilir.</p>
<h2>Bağlantılar</h2><p><a href="support/index.tr.html">Destek</a> · <a href="privacy/index.tr.html">Gizlilik Politikası</a></p>`, 'index.html', 'English');

/* ---------------------------------------------------------- gizlilik */
page('privacy/index.html', 'en', 'Fuel & Charge – Privacy Policy', 'Privacy policy of the Fuel & Charge app.',
`<h1>Fuel & Charge – Privacy Policy</h1>
<p>Last updated: ${UPDATED.en}</p>
<p>Fuel & Charge ("the app") is published by ${COMPANY} ("we"). In short: the app has no account, no ads, no analytics and no tracking, and we do not run a server that receives your data.</p>
<h2>1. Location</h2>
<p>If you allow it, the app uses your device's location while you use it, to find the nearest stations, to work out which province you are in and to sort stations by distance. This happens on your device. We do not receive, store or sell your location. You can turn location access off at any time in your phone's settings; the app then cannot show nearby stations.</p>
<h2>2. Services the app talks to</h2>
<p>To show maps, prices and routes, the app sends requests directly from your device to the following services. Each request contains only what is needed to answer it, and none of them identifies you to us.</p>
<table><tr><th>Service</th><th>What is sent</th><th>Why</th></tr>
<tr><td>Public fuel price and charging station services of the Energy Market Regulatory Authority of Türkiye</td><td>Province code; nothing about you</td><td>Province fuel prices and the list of charging stations</td></tr>
<tr><td>Apple Maps (iPhone and CarPlay)</td><td>Map area being shown, the text you search, start and destination of a route</td><td>Map, address search and directions</td></tr>
<tr><td>OpenStreetMap tile servers (Android and Android Auto)</td><td>Map area being shown (map tiles)</td><td>Map images</td></tr>
<tr><td>Nominatim, OpenStreetMap Foundation (Android)</td><td>The address text you search</td><td>Address search</td></tr>
<tr><td>OSRM routing service (Android)</td><td>Start and destination coordinates of a route you ask for</td><td>Drawing the route and the stations along it</td></tr>
<tr><td>Public web pages of charging networks</td><td>Nothing about you</td><td>Published charging tariffs</td></tr></table>
<p>When you tap "Directions", the route opens in Apple Maps or Google Maps, whose own privacy policies apply.</p>
<h2>3. What stays on your phone</h2><p>Downloaded station lists, the latest prices and a short history of daily average prices (for the 7‑day chart) are stored only on your device. Deleting the app deletes them.</p>
<h2>4. What we do not collect</h2><p>No name, email, phone number, contacts, photos, microphone, camera, advertising identifier, browsing history or payment data. The app contains no advertising, analytics or crash‑reporting SDK.</p>
<h2>5. Children</h2><p>The app is a general utility and is not directed at children. It does not collect personal data from anyone.</p>
<h2>6. Your rights</h2><p>Because we do not hold personal data about you, there is nothing for us to access, export or delete. If you have a question under KVKK or GDPR, write to ${MAIL}.</p>
<h2>7. Changes</h2><p>If we change this policy we will update the date above.</p>
<h2>8. Contact</h2><p>${COMPANY}<br>${MAIL}</p><p><a href="../">Back</a></p>`, 'index.tr.html', 'Türkçe', '../');

page('privacy/index.tr.html', 'tr', 'Yakıt & Şarj – Gizlilik Politikası', 'Yakıt & Şarj uygulamasının gizlilik politikası.',
`<h1>Yakıt & Şarj – Gizlilik Politikası</h1>
<p>Son güncelleme: ${UPDATED.tr}</p>
<p>Yakıt & Şarj ("uygulama"), ${COMPANY} ("biz") tarafından yayımlanır. Kısaca: uygulamada hesap, reklam, analiz ve takip yoktur; verini alan bir sunucumuz da yoktur.</p>
<h2>1. Konum</h2>
<p>İzin verirsen uygulama, kullandığın sırada cihazının konumunu en yakın istasyonları bulmak, hangi ilde olduğunu belirlemek ve istasyonları mesafeye göre sıralamak için kullanır. Bu işlem cihazında yapılır. Konumunu almayız, saklamayız, satmayız. Konum iznini istediğin zaman telefonunun ayarlarından kapatabilirsin; o zaman uygulama yakındaki istasyonları gösteremez.</p>
<h2>2. Uygulamanın bağlandığı hizmetler</h2>
<p>Harita, fiyat ve rota gösterebilmek için uygulama aşağıdaki hizmetlere doğrudan cihazından istek gönderir. Her istek yalnız yanıt için gerekeni içerir; hiçbiri seni bize tanıtmaz.</p>
<table><tr><th>Hizmet</th><th>Gönderilen</th><th>Neden</th></tr>
<tr><td>Enerji Piyasası Düzenleme Kurumu’nun herkese açık akaryakıt fiyatı ve şarj istasyonu hizmetleri</td><td>İl kodu; seninle ilgili hiçbir şey</td><td>İl akaryakıt fiyatları ve şarj istasyonu listesi</td></tr>
<tr><td>Apple Haritalar (iPhone ve CarPlay)</td><td>Gösterilen harita bölgesi, aradığın metin, rotanın başlangıcı ve varışı</td><td>Harita, adres arama ve yol tarifi</td></tr>
<tr><td>OpenStreetMap harita karosu sunucuları (Android ve Android Auto)</td><td>Gösterilen harita bölgesi (harita karoları)</td><td>Harita görüntüsü</td></tr>
<tr><td>Nominatim, OpenStreetMap Vakfı (Android)</td><td>Aradığın adres metni</td><td>Adres arama</td></tr>
<tr><td>OSRM rota hizmeti (Android)</td><td>İstediğin rotanın başlangıç ve varış koordinatları</td><td>Rotayı ve rota boyundaki istasyonları çizmek</td></tr>
<tr><td>Şarj ağlarının herkese açık web sayfaları</td><td>Seninle ilgili hiçbir şey</td><td>Yayımlanan şarj tarifeleri</td></tr></table>
<p>"Yol Tarifi"ne dokunduğunda rota Apple Haritalar’da ya da Google Haritalar’da açılır; onların gizlilik politikaları geçerlidir.</p>
<h2>3. Telefonunda kalanlar</h2><p>İndirilen istasyon listeleri, son fiyatlar ve 7 günlük grafik için günlük ortalama fiyatların kısa geçmişi yalnız cihazında saklanır. Uygulamayı silince bunlar da silinir.</p>
<h2>4. Toplamadıklarımız</h2><p>Ad, e-posta, telefon numarası, kişiler, fotoğraflar, mikrofon, kamera, reklam kimliği, gezinme geçmişi ya da ödeme bilgisi toplanmaz. Uygulamada reklam, analiz ya da çökme raporu yazılımı yoktur.</p>
<h2>5. Çocuklar</h2><p>Uygulama genel bir yardımcı araçtır, çocuklara yönelik değildir. Kimseden kişisel veri toplamaz.</p>
<h2>6. Haklarınız</h2><p>Hakkında kişisel veri tutmadığımız için erişilecek, dışa aktarılacak ya da silinecek bir veri yoktur. KVKK ya da GDPR kapsamında bir sorun varsa ${MAIL} adresine yaz.</p>
<h2>7. Değişiklikler</h2><p>Bu metni değiştirirsek yukarıdaki tarihi güncelleriz.</p>
<h2>8. İletişim</h2><p>${COMPANY}<br>${MAIL}</p><p><a href="../index.tr.html">Geri</a></p>`, 'index.html', 'English', '../');

/* ------------------------------------------------------------- destek */
page('support/index.html', 'en', 'Fuel & Charge – Support', 'Support for the Fuel & Charge app.',
`<h1>Fuel & Charge Support</h1><p>Questions, a wrong price or station, or an idea? Write to ${MAIL}. Please include your phone model, OS version, the province and what you were doing. We read every message.</p>
<h2>Quick answers</h2><ul>
<li><b>No stations nearby:</b> allow location access in your phone's settings (Fuel & Charge → Location → While Using).</li>
<li><b>Prices:</b> shown prices are province and brand averages; the price at the pump always prevails.</li>
<li><b>Outside Türkiye:</b> station and price data exist only for Türkiye; abroad the app shows Istanbul.</li>
<li><b>Apple CarPlay / Android Auto:</b> connect your phone to the car and open Fuel & Charge from the car screen. On Android Auto, install the app from Google Play.</li>
<li><b>Charging tariffs:</b> taken from each network's own published tariff page; the network's app or charger shows the final price.</li></ul>
<p><a href="../">Back</a> · <a href="../privacy/">Privacy Policy</a></p>`, 'index.tr.html', 'Türkçe', '../');

page('support/index.tr.html', 'tr', 'Yakıt & Şarj – Destek', 'Yakıt & Şarj uygulaması için destek.',
`<h1>Yakıt & Şarj Destek</h1><p>Sorun, yanlış bir fiyat ya da istasyon, bir öneri mi var? ${MAIL} adresine yaz. Lütfen telefon modelini, işletim sistemi sürümünü, ili ve ne yaparken olduğunu ekle. Her iletiyi okuyoruz.</p>
<h2>Kısa yanıtlar</h2><ul>
<li><b>Yakında istasyon görünmüyor:</b> telefonunun ayarlarından konum iznini ver (Yakıt & Şarj → Konum → Uygulamayı Kullanırken).</li>
<li><b>Fiyatlar:</b> gösterilen fiyatlar il ve marka ortalamasıdır; istasyondaki pompa fiyatı esastır.</li>
<li><b>Türkiye dışında:</b> istasyon ve fiyat verisi yalnız Türkiye için var; yurt dışında uygulama İstanbul’u gösterir.</li>
<li><b>Apple CarPlay / Android Auto:</b> telefonunu arabaya bağla, Yakıt & Şarj’ı araç ekranından aç. Android Auto için uygulamayı Google Play’den kur.</li>
<li><b>Şarj tarifeleri:</b> her ağın kendi yayımladığı tarife sayfasından alınır; son fiyatı ağın uygulaması ya da şarj cihazı gösterir.</li></ul>
<p><a href="../index.tr.html">Geri</a> · <a href="../privacy/index.tr.html">Gizlilik Politikası</a></p>`, 'index.html', 'English', '../');
console.log('ok');
