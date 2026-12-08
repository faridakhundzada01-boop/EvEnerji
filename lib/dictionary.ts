import {panelEntries} from './dictionary-panel';
import {evoEntries} from './dictionary-evo';
import {simEntries} from './dictionary-simulator';
import {riskEntries} from './dictionary-risk';
import {searchEntries} from './dictionary-search';
import {settingsEntries} from './dictionary-settings';
import {extraEntries} from './dictionary-extra';
// Columns: English | Azerbaijani | Uzbek | Turkish
const entries = `
Language|Dil|Til|Dil
Dashboard|İdarə paneli|Boshqaruv paneli|Kontrol paneli
Live demo|Canlı demo|Jonli demo|Canlı demo
Our story|Hekayəmiz|Hikoyamiz|Hikâyemiz
How it works|Necə işləyir|Qanday ishlaydi|Nasıl çalışır
AZERBAIJAN HOUSEHOLD PILOT|AZƏRBAYCAN EV TƏSƏRRÜFATI PİLOTU|OZARBAYJON UY XO‘JALIGI SINOVI|AZERBAYCAN HANE PİLOTU
Small habits.|Kiçik vərdişlər.|Kichik odatlar.|Küçük alışkanlıklar.
Big impact.|Böyük təsir.|Katta ta’sir.|Büyük etki.
Understand your home’s electricity, gas and water use. Build better habits today and grow a greener tomorrow.|Evinizin elektrik, qaz və su sərfiyyatını izləyin. Daha yaşıl gələcək üçün bu gündən yaxşı vərdişlər yaradın.|Uyingizdagi elektr, gaz va suv sarfini kuzating. Yashil kelajak uchun bugundan yaxshi odatlar yarating.|Evinizin elektrik, gaz ve su tüketimini anlayın. Daha yeşil bir gelecek için bugün iyi alışkanlıklar geliştirin.
Start your household journey|Ev profilinizi yaradın|Uy profilingizni yarating|Hane profilinizi oluşturun
Explore the story|Hekayəni oxuyun|Hikoyani o‘qing|Hikâyeyi keşfedin
A greener home begins here|Daha yaşıl ev burada başlayır|Yashilroq uy shu yerda boshlanadi|Daha yeşil bir ev burada başlar
THE ENERGY STORY|ENERJİ HEKAYƏSİ|ENERGIYA HIKOYASI|ENERJİ HİKÂYESİ
Every home is part of the bigger picture.|Hər ev bütöv mənzərənin bir hissəsidir.|Har bir uy umumiy manzaraning bir qismi.|Her ev büyük resmin bir parçası.
Energy powers daily life across the world. In Azerbaijan, the electricity we use at home adds up.|Enerji bütün dünyada gündəlik həyatı dəstəkləyir. Azərbaycanda evlərin elektrik istehlakı böyük həcmə çatır.|Energiya butun dunyoda kundalik hayotni ta’minlaydi. Ozarbayjonda uylarning elektr sarfi katta miqdorga yetadi.|Enerji dünyanın her yerinde günlük yaşamı destekler. Azerbaycan’da evlerin elektrik tüketimi büyük bir toplam oluşturur.
million kWh|milyon kVt·saat|million kVt·soat|milyon kWh
kWh / year|kVt·saat / il|kVt·soat / yil|kWh / yıl
Household electricity in Azerbaijan · 2025|Azərbaycanda evlərin elektrik sərfiyyatı · 2025|Ozarbayjonda uylarning elektr sarfi · 2025|Azerbaycan’da hanelerin elektrik tüketimi · 2025
Average electricity use per home|Bir evin orta elektrik sərfiyyatı|Bir uyning o‘rtacha elektr sarfi|Hane başına ortalama elektrik tüketimi
Estimated grid emissions factor|Şəbəkə üzrə təxmini emissiya əmsalı|Tarmoqning taxminiy chiqindi koeffitsiyenti|Tahmini şebeke emisyon faktörü
About these figures|Göstəricilər haqqında|Ko‘rsatkichlar haqida|Bu veriler hakkında
The pilot brief lists about {monthly} kWh per home per month and a reference price of {price} AZN/kWh. These figures are unverified and separate from the billing tiers.|Pilot sənədində bir ev üçün ayda təxminən {monthly} kVt·saat və {price} AZN/kVt·saat istinad qiyməti göstərilir. Bu rəqəmlər təsdiqlənməyib və hesablaşma tariflərindən fərqlidir.|Sinov hujjatida bir uy uchun oyiga taxminan {monthly} kVt·soat va {price} AZN/kVt·soat mos yozuv narxi berilgan. Raqamlar tasdiqlanmagan va hisob tariflaridan alohida.|Pilot belgesinde hane başına ayda yaklaşık {monthly} kWh ve {price} AZN/kWh referans fiyatı yer alır. Bu rakamlar doğrulanmamıştır ve fatura tarifelerinden ayrıdır.
THE WATER STORY|SU HEKAYƏSİ|SUV HIKOYASI|SU HİKÂYESİ
Every drop has a home.|Hər damlanın öz yeri var.|Har tomchining o‘z joyi bor.|Her damlanın bir yeri var.
The pilot estimates average use at 116 litres a day and renewable water availability at 3,529 m³ per person per year. Both figures are unverified.|Pilot gündəlik orta sərfiyyatı 116 litr, bərpa olunan su ehtiyatını isə adambaşına ildə 3 529 m³ hesab edir. Hər iki rəqəm təsdiqlənməyib.|Sinovda o‘rtacha kunlik sarf 116 litr, tiklanadigan suv zaxirasi esa bir kishi uchun yiliga 3 529 m³ deb baholangan. Ikkala raqam ham tasdiqlanmagan.|Pilot çalışmada ortalama tüketim günde 116 litre, yenilenebilir su miktarı kişi başına yılda 3.529 m³ olarak tahmin edilir. İki rakam da doğrulanmamıştır.
Water shares in the pilot brief|Pilot sənədində su payları|Sinov hujjatidagi suv ulushlari|Pilot belgesindeki su payları
The brief does not label the categories. The final row shows the remainder.|Sənəddə kateqoriyaların adı göstərilməyib. Son sətir qalan payı göstərir.|Hujjatda toifalar nomlanmagan. Oxirgi qatorda qolgan ulush bor.|Belgede kategoriler adlandırılmamış. Son satır kalan payı gösterir.
Share {n}|Pay {n}|Ulush {n}|Pay {n}
Unlisted share|Qalan pay|Qolgan ulush|Kalan pay
WHEN RESOURCES RUN LOW|RESURSLAR AZALANDA|RESURSLAR KAMAYGANDA|KAYNAKLAR AZALDIĞINDA
A home feels the change first.|Dəyişikliyi ilk hiss edən evdir.|O‘zgarishni birinchi bo‘lib uy sezadi.|Değişimi önce evler hisseder.
When water runs short or energy is unreliable, everyday routines get harder. Rivers, soils and trees feel the pressure too. The habits we build at home are one place to start.|Su azaldıqda və ya enerji təchizatı pozulduqda gündəlik işlər çətinləşir. Çaylara, torpağa və ağaclara da təsir edir. Dəyişikliyə evdəki vərdişlərimizdən başlaya bilərik.|Suv yoki energiya yetishmasa, kundalik ishlar qiyinlashadi. Daryolar, tuproq va daraxtlar ham zarar ko‘radi. O‘zgarishni uydagi odatlardan boshlash mumkin.|Su azaldığında veya enerji kesildiğinde günlük hayat zorlaşır. Nehirler, toprak ve ağaçlar da etkilenir. Değişime evdeki alışkanlıklarımızdan başlayabiliriz.
YOUR HOUSEHOLD COACH|EVİNİZİN BƏLƏDÇİSİ|UY XO‘JALIGI MASLAHATCHISI|HANE REHBERİNİZ
Make your next bill a little lighter.|Növbəti hesabınızı bir az azaldın.|Keyingi hisobingizni biroz kamaytiring.|Bir sonraki faturanızı biraz hafifletin.
Set up your home, log your monthly usage and see your progress against a baseline that accounts for your household.|Ev profilinizi yaradın, aylıq sərfiyyatı daxil edin və evinizə uyğun baza ilə irəliləyişinizi müqayisə edin.|Uy profilini yarating, oylik sarfni kiriting va natijani uyingizga mos bazaviy ko‘rsatkich bilan solishtiring.|Hane profilinizi oluşturun, aylık tüketiminizi girin ve ilerlemenizi evinize uygun referansla karşılaştırın.
Household utility coach · Azerbaijan pilot|Kommunal sərfiyyat bələdçisi · Azərbaycan pilotu|Kommunal sarf maslahatchisi · Ozarbayjon sinovi|Hane tüketim rehberi · Azerbaycan pilotu
Open dashboard|İdarə panelini aç|Boshqaruv panelini ochish|Kontrol panelini aç
Back to dashboard|İdarə panelinə qayıt|Panelga qaytish|Panele dön
Back to home|Ana səhifəyə qayıt|Bosh sahifaga qaytish|Ana sayfaya dön
HOUSEHOLD PROFILE|EV PROFİLİ|UY PROFILI|HANE PROFİLİ
Update your home.|Ev profilinizi yeniləyin.|Uy profilingizni yangilang.|Hane profilinizi güncelleyin.
Let’s meet your home.|Evinizlə tanış olaq.|Uyingiz bilan tanishaylik.|Evinizle tanışalım.
Your household details help EvEnerji compare utility use across homes with similar needs.|Ev məlumatları EvEnerji-yə oxşar tələbatı olan evlərin sərfiyyatını müqayisə etməyə kömək edir.|Uy ma’lumotlari EvEnerji’ga o‘xshash ehtiyojli uylar sarfini solishtirishga yordam beradi.|Hane bilgileri EvEnerji’nin benzer ihtiyaçları olan evleri karşılaştırmasını sağlar.
Your profile stays in this browser. You can use a demo ID for the pilot.|Profiliniz bu brauzerdə qalır. Pilot üçün nümunə koddan istifadə edə bilərsiniz.|Profilingiz shu brauzerda qoladi. Sinov uchun namuna koddan foydalanishingiz mumkin.|Profiliniz bu tarayıcıda kalır. Pilot için demo kimliği kullanabilirsiniz.
Household details|Ev məlumatları|Uy ma’lumotlari|Hane bilgileri
Fill in the details below to personalize your dashboard.|Paneli fərdiləşdirmək üçün məlumatları doldurun.|Panelni moslash uchun ma’lumotlarni kiriting.|Panelinizi kişiselleştirmek için bilgileri doldurun.
Your name|Adınız|Ismingiz|Adınız
City or region|Şəhər və ya rayon|Shahar yoki hudud|Şehir veya bölge
Choose a region|Rayonu seçin|Hududni tanlang|Bölge seçin
Communal ID|Abonent kodu|Abonent kodi|Abone numarası
Household occupants|Evdə yaşayanların sayı|Uyda yashovchilar soni|Hanede yaşayan kişi sayısı
Home area (m²)|Evin sahəsi (m²)|Uy maydoni (m²)|Ev alanı (m²)
Floors in your home|Mərtəbələrin sayı|Qavatlar soni|Kat sayısı
Heating type|İsitmə növü|Isitish turi|Isıtma türü
Choose heating|İsitmə növünü seçin|Isitish turini tanlang|Isıtma türü seçin
Gas|Qaz|Gaz|Gaz
Electric|Elektrik|Elektr|Elektrik
District heating|Mərkəzi isitmə|Markaziy isitish|Merkezi ısıtma
Other|Digər|Boshqa|Diğer
Building type|Bina növü|Bino turi|Bina türü
Choose building|Bina növünü seçin|Bino turini tanlang|Bina türü seçin
Apartment|Mənzil|Kvartira|Daire
Detached house|Fərdi ev|Hovli uy|Müstakil ev
Townhouse|Bitişik ev|Qator uy|Sıra ev
Household needs|Evin ehtiyacları|Uy ehtiyojlari|Hane ihtiyaçları
Powered medical equipment|Elektriklə işləyən tibbi avadanlıq|Elektr tibbiy uskuna|Elektrikli tıbbi ekipman
Home office|Evdən iş|Uydan ishlash|Evden çalışma
Save household profile|Ev profilini saxla|Uy profilini saqlash|Hane profilini kaydet
Continue to dashboard|İdarə panelinə keç|Panelga o‘tish|Kontrol paneline geç
Enter at least two characters.|Ən azı iki simvol daxil edin.|Kamida ikki belgi kiriting.|En az iki karakter girin.
Choose a city or region.|Şəhər və ya rayon seçin.|Shahar yoki hududni tanlang.|Bir şehir veya bölge seçin.
Enter 3–30 letters, numbers, spaces or hyphens.|3–30 hərf, rəqəm, boşluq və ya defis daxil edin.|3–30 ta harf, raqam, bo‘sh joy yoki chiziqcha kiriting.|3–30 harf, rakam, boşluk veya kısa çizgi girin.
Enter a whole number between 1 and 30.|1 ilə 30 arasında tam ədəd daxil edin.|1 dan 30 gacha butun son kiriting.|1 ile 30 arasında bir tam sayı girin.
Enter an area between 10 and 3,000 m².|10–3 000 m² arasında sahə daxil edin.|10 dan 3 000 m² gacha maydon kiriting.|10 ile 3.000 m² arasında alan girin.
Choose a heating type.|İsitmə növünü seçin.|Isitish turini tanlang.|Isıtma türü seçin.
Choose a building type.|Bina növünü seçin.|Bino turini tanlang.|Bina türü seçin.
This browser could not save your profile. Allow local storage and try again.|Brauzer profili saxlaya bilmədi. Yerli yaddaşa icazə verib yenidən yoxlayın.|Brauzer profilni saqlamadi. Mahalliy xotiraga ruxsat bering va qayta urining.|Tarayıcı profilinizi kaydedemedi. Yerel depolamaya izin verip tekrar deneyin.
Overview|İcmal|Umumiy ko‘rinish|Genel bakış
Usage|Sərfiyyat|Sarf|Tüketim
Ranking|Reytinq|Reyting|Sıralama
Impact|Təsir|Ta’sir|Etki
Settings|Parametrlər|Sozlamalar|Ayarlar
Electricity|Elektrik|Elektr|Elektrik
Water|Su|Suv|Su
Household dashboard|Ev paneli|Uy paneli|Hane paneli
Set up home|Ev profili yarat|Uy profilini yaratish|Hane profili oluştur
Edit profile|Profili redaktə et|Profilni tahrirlash|Profili düzenle
WORKSPACE|İŞ SAHƏSİ|ISH MAYDONI|ÇALIŞMA ALANI
Azerbaijan household pilot|Azərbaycan ev təsərrüfatı pilotu|Ozarbayjon uy xo‘jaligi sinovi|Azerbaycan hane pilotu
DEMO HOUSEHOLD|NÜMUNƏ EV|NAMUNA UY|DEMO HANE
Household overview|Evin icmalı|Uy ko‘rinishi|Hane genel bakışı
Welcome, {name}|Xoş gəlmisiniz, {name}|Xush kelibsiz, {name}|Hoş geldiniz, {name}
See how your household uses energy and water.|Evinizin enerji və su sərfiyyatına baxın.|Uyingizning energiya va suv sarfini ko‘ring.|Evinizin enerji ve su tüketimini görün.
Add monthly bills and review your household history.|Aylıq hesabları əlavə edin və sərfiyyat tarixçəsinə baxın.|Oylik hisoblarni kiriting va uy tarixini ko‘ring.|Aylık faturaları ekleyin ve tüketim geçmişinizi görün.
See how your household score is calculated.|Ev balının necə hesablandığına baxın.|Uy ballari qanday hisoblanishini ko‘ring.|Hane puanının nasıl hesaplandığını görün.
Explore what small savings could add up to.|Kiçik qənaətlərin ümumi təsirini görün.|Kichik tejamning umumiy natijasini ko‘ring.|Küçük tasarrufların toplam etkisini keşfedin.
Adjust the assumptions behind the pilot.|Pilot fərziyyələrini dəyişin.|Sinov taxminlarini o‘zgartiring.|Pilot varsayımlarını düzenleyin.
Log usage|Sərfiyyatı daxil et|Sarfni kiritish|Tüketim gir
Add your household|Evinizi əlavə edin|Uyingizni qo‘shing|Hanenizi ekleyin
Sample bills and example households are shown in demo mode.|Demo rejimində nümunə hesablar və evlər göstərilir.|Demo rejimida namunaviy hisoblar va uylar ko‘rsatiladi.|Demo modunda örnek faturalar ve haneler gösterilir.
Reduction goal|Azaltma hədəfi|Kamaytirish maqsadi|Azaltma hedefi
{n} mo|{n} ay|{n} oy|{n} ay
Goal ≤ {value} {unit}|Hədəf ≤ {value} {unit}|Maqsad ≤ {value} {unit}|Hedef ≤ {value} {unit}
Baseline needed|Baza göstəricisi lazımdır|Bazaviy ko‘rsatkich kerak|Referans gerekli
Usage over time|Sərfiyyatın dəyişməsi|Vaqt bo‘yicha sarf|Zamana göre tüketim
Monthly totals and matching baseline|Aylıq cəmlər və uyğun baza|Oylik jami va mos baza|Aylık toplamlar ve eşleşen referans
Baseline|Baza|Baza|Referans
View values as a table|Dəyərləri cədvəldə göstər|Qiymatlarni jadvalda ko‘rish|Değerleri tabloda göster
Month|Ay|Oy|Ay
Log a bill to start your usage chart.|Qrafiki qurmaq üçün hesab daxil edin.|Grafik uchun hisob kiriting.|Grafiği başlatmak için fatura girin.
Household score|Ev balı|Uy ballari|Hane puanı
See ranking and score details|Reytinq və bal təfərrüatlarına bax|Reyting va ball tafsilotlarini ko‘rish|Sıralamayı ve puanı görüntüle
Community impact|İcma təsiri|Jamiyatga ta’sir|Topluluk etkisi
MWh / year|MVt·saat / il|MVt·soat / yil|MWh / yıl
Explore the savings scenarios|Qənaət ssenarilərini araşdır|Tejam ssenariylarini ko‘rish|Tasarruf senaryolarını keşfet
Billing thresholds|Tarif hədləri|Tarif chegaralari|Fatura eşikleri
Electricity changes tiers at {e1} and {e2} kWh each month. Gas changes tiers after {g1} and {g2} m³ in a calendar year. Gas estimates use logged bills. Water uses {w} AZN/m³.|Elektrik tarifi ayda {e1} və {e2} kVt·saatda dəyişir. Qaz tarifi təqvim ilində {g1} və {g2} m³-dən sonra dəyişir. Qaz təxmini daxil edilən hesablara əsaslanır. Su tarifi {w} AZN/m³-dir.|Elektr tarifi oyiga {e1} va {e2} kVt·soatda o‘zgaradi. Gaz tarifi taqvim yilida {g1} va {g2} m³ dan keyin o‘zgaradi. Gaz kiritilgan hisoblar asosida taxmin qilinadi. Suv tarifi {w} AZN/m³.|Elektrik tarifesi ayda {e1} ve {e2} kWh sınırlarında değişir. Gaz tarifesi takvim yılında {g1} ve {g2} m³ sonrasında değişir. Gaz tahmini girilen faturalara dayanır. Su tarifesi {w} AZN/m³.
Start tracking your bills|Hesablarınızı izləməyə başlayın|Hisoblarni kuzatishni boshlang|Faturalarınızı izlemeye başlayın
Set up your household profile to save actual usage and baseline readings in this browser.|Cari sərfiyyatı və baza göstəricilərini saxlamaq üçün ev profili yaradın.|Joriy sarf va bazaviy ko‘rsatkichlarni saqlash uchun uy profilini yarating.|Gerçek tüketimi ve referans ölçümlerini kaydetmek için hane profili oluşturun.
Set up household|Ev profili yarat|Uy profilini yaratish|Hane profili oluştur
Monthly records|Aylıq qeydlər|Oylik yozuvlar|Aylık kayıtlar
Your saved readings will appear here.|Saxlanmış göstəricilər burada görünəcək.|Saqlangan ko‘rsatkichlar shu yerda chiqadi.|Kaydedilen ölçümler burada görünür.
Record|Qeyd|Yozuv|Kayıt
Power|Elektrik|Elektr|Elektrik
Household leaderboard|Evlərin reytinqi|Uylar reytingi|Hane sıralaması
Comparison households are illustrative. Your score stays in this browser.|Müqayisə üçün nümunə evlər göstərilir. Balınız bu brauzerdə qalır.|Solishtirish uchun namuna uylar keltirilgan. Ballaringiz shu brauzerda qoladi.|Karşılaştırma haneleri örnektir. Puanınız bu tarayıcıda kalır.
Add current readings and matching bills from last year to calculate your score.|Balı hesablamaq üçün cari və ötən ilin uyğun hesablarını əlavə edin.|Ballni hisoblash uchun joriy va o‘tgan yilning mos hisoblarini qo‘shing.|Puanınızı hesaplamak için güncel ve geçen yılın eşleşen faturalarını ekleyin.
Rank|Sıra|O‘rin|Sıra
Household|Ev|Uy|Hane
Points|Bal|Ball|Puan
How your score works|Balın hesablanması|Ball qanday hisoblanadi|Puan nasıl hesaplanır
The 10,000 point score combines improvement over your baseline, usage relative to the expected amount, and how often you meet your goal. This pilot assumes consistency means the share of matched months that meet the selected goal.|10 000 ballıq nəticə baza ilə müqayisəni, gözlənilən sərfiyyata nisbəti və hədəfə çatdığınız ayların payını birləşdirir.|10 000 ballik natija bazaga nisbatan yaxshilanish, kutilgan miqdorga nisbatan sarf va maqsadga erishilgan oylar ulushini birlashtiradi.|10.000 puanlık sonuç referansa göre iyileşmeyi, beklenen tüketime oranı ve hedefe ulaşılan ayların payını birleştirir.
Expected use accounts for floor area, occupants, floors, heating, building type, a regional climate estimate, powered medical equipment and home office use.|Gözlənilən sərfiyyat sahə, sakin sayı, mərtəbə, isitmə, bina növü, iqlim, tibbi avadanlıq və evdən işi nəzərə alır.|Kutilgan sarf maydon, aholi soni, qavat, isitish, bino turi, iqlim, tibbiy uskuna va uydan ishlashni hisobga oladi.|Beklenen tüketim alanı, kişi sayısını, katı, ısıtmayı, bina türünü, iklimi, tıbbi ekipmanı ve evden çalışmayı hesaba katar.
{count} of {total} months have matching readings.|{total} aydan {count}-də uyğun göstərici var.|{total} oydan {count} tasida mos ko‘rsatkich bor.|{total} ayın {count} tanesinde eşleşen ölçüm var.
{n}% of available points|Mümkün balın {n}%-i|Mavjud ballning {n}% i|Alınabilecek puanın %{n}’i
Annual electricity savings|İllik elektrik qənaəti|Yillik elektr tejami|Yıllık elektrik tasarrufu
A model for {homes} homes at {power} kWh per home per year.|İldə ev başına {power} kVt·saat sərf edən {homes} ev üzrə model.|Yiliga har biri {power} kVt·soat sarflaydigan {homes} ta uy modeli.|Hane başına yılda {power} kWh tüketen {homes} hane için model.
Conservative|Ehtiyatlı|Ehtiyotkor|Temkinli
Expected|Gözlənilən|Kutilgan|Beklenen
Stretch|İddialı|Yuqori maqsad|İddialı
MWh saved|MVt·saat qənaət|MVt·soat tejam|MWh tasarruf
AZN saved|AZN qənaət|AZN tejam|AZN tasarruf
tCO₂ avoided|Qarşısı alınan tCO₂|Kamaygan tCO₂|Önlenen tCO₂
Scenario savings of {rate}% use {price} AZN/kWh and {carbon} tCO₂/MWh. Estimated uncertainty is ±{low}–{high}%.|{rate}% qənaət ssenarisi {price} AZN/kVt·saat və {carbon} tCO₂/MVt·saat qəbul edir. Təxmini qeyri-müəyyənlik ±{low}–{high}%-dir.|{rate}% tejam ssenariysi {price} AZN/kVt·soat va {carbon} tCO₂/MVt·soatga asoslanadi. Taxminiy noaniqlik ±{low}–{high}%.|%{rate} tasarruf senaryosu {price} AZN/kWh ve {carbon} tCO₂/MWh kullanır. Tahmini belirsizlik ±%{low}–{high}.
Your demo household|Nümunə eviniz|Namuna uyingiz|Demo haneniz
Your household|Eviniz|Uyingiz|Haneniz
Caspian household|Xəzər evi|Kaspiy uyi|Hazar hanesi
Foothill household|Dağətəyi ev|Tog‘ etagidagi uy|Dağ eteği hanesi
Garden household|Bağ evi|Bog‘ uyi|Bahçe hanesi
Log monthly usage|Aylıq sərfiyyatı daxil et|Oylik sarfni kiritish|Aylık tüketim gir
Use the totals on your utility bills. To build a personal baseline, add the bills for the matching months from last year.|Kommunal hesabların cəmlərini daxil edin. Şəxsi baza üçün ötən ilin uyğun aylarının hesablarını əlavə edin.|Kommunal hisoblar jamini kiriting. Shaxsiy baza uchun o‘tgan yilning mos oylari hisoblarini qo‘shing.|Faturalarınızın toplamlarını girin. Kişisel referans için geçen yılın eşleşen aylarının faturalarını ekleyin.
Reading type|Qeyd növü|Yozuv turi|Ölçüm türü
Current usage|Cari sərfiyyat|Joriy sarf|Güncel tüketim
Historical baseline|Tarixi baza|Tarixiy baza|Geçmiş referans
Billing month|Hesab ayı|Hisob oyi|Fatura ayı
Exclude an away day from electricity scoring|Evdə olmadığınız günü elektrik balına daxil etmə|Uyda bo‘lmagan kunni elektr ballidan chiqarish|Evde olmadığınız günü elektrik puanından çıkar
24 hourly electricity readings in kWh, starting at 00:00|00:00-dan başlayan 24 saatlıq elektrik göstəricisi, kVt·saat|00:00 dan boshlab 24 ta soatlik elektr ko‘rsatkichi, kVt·soat|00:00’dan başlayan 24 saatlik elektrik ölçümü, kWh
Separate each reading with a space or comma|Göstəriciləri boşluq və ya vergüllə ayırın|Ko‘rsatkichlarni bo‘sh joy yoki vergul bilan ajrating|Ölçümleri boşluk veya virgülle ayırın
Away day help: {min}–{max} quiet hours from {start}:00 to {end}:00. Longer gaps also count. Bills and charts keep the full total.|Bir gün üçün {start}:00–{end}:00 arasında {min}–{max} sakit saat axtarılır. Daha uzun fasilələr də keçərlidir. Hesab və qrafiklər tam cəmi saxlayır.|Bir kun uchun {start}:00–{end}:00 da {min}–{max} sokin soat qidiriladi. Uzunroq tanaffuslar ham hisoblanadi. Hisob va grafikda to‘liq jami qoladi.|Bir gün için {start}:00–{end}:00 arasında {min}–{max} düşük tüketim saati aranır. Daha uzun süreler de geçerlidir. Faturalar ve grafikler tam toplamı korur.
Save reading|Göstəricini saxla|Ko‘rsatkichni saqlash|Ölçümü kaydet
Monthly reading saved.|Aylıq göstərici saxlanıldı.|Oylik ko‘rsatkich saqlandi.|Aylık ölçüm kaydedildi.
Enter a valid month and three nonnegative readings.|Düzgün ay və üç mənfi olmayan göstərici daxil edin.|Yaroqli oy va uchta manfiy bo‘lmagan qiymat kiriting.|Geçerli bir ay ve üç negatif olmayan ölçüm girin.
Enter 24 nonnegative hourly readings that add up to no more than the monthly electricity total.|Cəmi aylıq elektrik miqdarını keçməyən 24 mənfi olmayan saatlıq göstərici daxil edin.|Jami oylik elektr miqdoridan oshmaydigan 24 ta manfiy bo‘lmagan soatlik qiymat kiriting.|Toplamı aylık elektrik miktarını aşmayan 24 negatif olmayan saatlik ölçüm girin.
The daily readings exceed the monthly total.|Gündəlik göstərici aylıq cəmi keçir.|Kunlik ko‘rsatkich oylik jamdan oshadi.|Günlük ölçümler aylık toplamı aşıyor.
No qualifying inactive period found.|Uyğun fəaliyyətsiz dövr tapılmadı.|Mos faolliksiz davr topilmadi.|Uygun düşük tüketim süresi bulunamadı.
Model settings|Model parametrləri|Model sozlamalari|Model ayarları
Water pricing is unresolved in the pilot brief. Use the price printed on your bill. The alternative is a reference.|Pilot sənədində su tarifi dəqiqləşməyib. Hesabda yazılan qiyməti istifadə edin. Alternativ qiymət məlumat üçündür.|Sinov hujjatida suv tarifi aniqlanmagan. Hisobdagi narxni ishlating. Muqobil narx ma’lumot uchun.|Pilot belgesinde su tarifesi kesinleşmemiştir. Faturanızdaki fiyatı kullanın. Alternatif fiyat bilgi amaçlıdır.
Bill tariffs|Kommunal tariflər|Kommunal tariflar|Fatura tarifeleri
Scoring and goals|Ballar və hədəflər|Ballar va maqsadlar|Puanlama ve hedefler
Verified|Təsdiqlənib|Tasdiqlangan|Doğrulandı
Partly|Qismən|Qisman|Kısmen
Unverified|Təsdiqlənməyib|Tasdiqlanmagan|Doğrulanmadı
Own estimate|Şəxsi təxmini|Shaxsiy taxmin|Kişisel tahmin
Save settings|Parametrləri saxla|Sozlamalarni saqlash|Ayarları kaydet
Restore defaults|İlkin parametrləri bərpa et|Standartni tiklash|Varsayılanlara dön
Settings saved.|Parametrlər saxlanıldı.|Sozlamalar saqlandi.|Ayarlar kaydedildi.
Defaults ready. Save settings to apply.|İlkin dəyərlər hazırdır. Tətbiq etmək üçün saxlayın.|Standart qiymatlar tayyor. Qo‘llash uchun saqlang.|Varsayılan değerler hazır. Uygulamak için kaydedin.
Loading usage chart…|Sərfiyyat qrafiki yüklənir…|Sarf grafigi yuklanmoqda…|Tüketim grafiği yükleniyor…
Skip to content|Məzmuna keç|Mazmunga o‘tish|İçeriğe geç
`.trim();
export const dictionary = Object.fromEntries((entries+'\n'+extraEntries+'\n'+settingsEntries+'\n'+searchEntries+'\n'+riskEntries+'\n'+simEntries+'\n'+evoEntries+'\n'+panelEntries).split('\n').map(line=>{
 const [en,az,uz,tr]=line.split('|');
 return [en,{az,uz,tr}];
}));


