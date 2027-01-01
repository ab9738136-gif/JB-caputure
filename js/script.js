// EDIT: your WhatsApp number with country code, digits only
const WHATSAPP = '917007732696';
const waLink = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const $ = s => document.querySelector(s);

// EDIT: name, category, fabric, Unsplash photo ID, description
const outfits = [["Rani Pink Sharara Set", "bridal", "Sequin embroidery", "0", "Can be customised to your size and colour."], ["Shahi Sitara Set", "bridal", "Sequin embroidery", "1", "Can be customised to your size and colour."], ["Gulabi Dupatta Ensemble", "ethnic", "Sequin embroidery", "2", "Can be customised to your size and colour."], ["Mehfil Sharara", "ethnic", "Sequin embroidery", "3", "Can be customised to your size and colour."], ["Black Mirror-Border Saree", "ethnic", "Sheer fabric, mirror border", "4", "Can be customised to your size and colour."], ["Coral Embroidered Anarkali", "ethnic", "Embroidery with mirror accents", "5", "Can be customised to your size and colour."], ["Floral Smocked Top", "fusion", "Printed flowy fabric", "6", "Can be customised to your size and colour."], ["Floral Ruffle Top", "fusion", "Printed flowy fabric", "7", "Can be customised to your size and colour."]];
const IMG = ["images/photo-24.jpg", "images/photo-25.jpg", "images/photo-26.jpg", "images/photo-27.jpg", "images/photo-28.jpg", "images/photo-29.jpg", "images/photo-30.jpg", "images/photo-31.jpg"];
const src = i => IMG[i];
$('#grid').innerHTML = outfits.map((o,i) => `<article class="card" data-c="${o[1]}"><div class="pic"><img src="${src(o[3])}" alt="${o[0]}"></div><h3>${o[0]}</h3><p>${o[2]}</p><button class="link" data-i="${i}">View Details</button></article>`).join('');

document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-f]').forEach(t => t.setAttribute('aria-pressed', t === b));
  document.querySelectorAll('.card').forEach(c => c.hidden = b.dataset.f !== 'all' && c.dataset.c !== b.dataset.f);
});

const HI = {"Home": "होम", "Collections": "कलेक्शन", "About": "हमारे बारे में", "Design Process": "डिज़ाइन प्रक्रिया", "Process": "प्रक्रिया", "Articles": "लेख", "Contact": "संपर्क", "Book Consultation": "परामर्श बुक करें", "Redefining Timeless Elegance": "सदाबहार खूबसूरती का नया अंदाज़", "Bespoke bridal, ethnic and contemporary couture, designed around you and finished by hand.": "आपके लिए खास डिज़ाइन किए और हाथ से सँवारे गए ब्राइडल, एथनिक और आधुनिक परिधान।", "Explore Collections": "कलेक्शन देखें", "Custom Orders": "कस्टम ऑर्डर", "Featured Collections": "खास कलेक्शन", "Every piece can be remade in your colours, fabric and measurements.": "हर परिधान आपके रंग, कपड़े और नाप में बन सकता है।", "All": "सभी", "Bridal & Couture": "ब्राइडल और कूट्योर", "Ethnic Wear": "एथनिक वियर", "Contemporary / Indo-Western": "आधुनिक / इंडो-वेस्टर्न", "View Details": "विवरण देखें", "Price on consultation.": "कीमत परामर्श के बाद।", "Enquire about this outfit": "इस परिधान के बारे में पूछें", "Meet Janvi Bajpai": "जानवी बाजपेई से मिलिए", "Janvi Bajpai founded her couture label on a simple belief: an outfit should feel like it could belong to no one else. Each commission begins with your story, the occasion and how you want to feel when you walk in.": "जानवी बाजपेई का मानना है कि हर परिधान सिर्फ़ आपका लगना चाहिए। हर ऑर्डर आपकी कहानी, अवसर और आपकी पसंद से शुरू होता है।", "Craftsmanship.": "कारीगरी।", "Hand embroidery, careful construction and fittings that respect how you move.": "हाथ की कढ़ाई, ध्यान से सिलाई और आरामदायक फिटिंग।", "Mindful making.": "सोच-समझकर निर्माण।", "Made to order to limit waste, with a preference for natural fabrics, handloom textiles and details worth passing on.": "बर्बादी घटाने के लिए ऑर्डर पर निर्माण, प्राकृतिक और हथकरघा कपड़ों को प्राथमिकता।", "Design with Janvi": "जानवी के साथ डिज़ाइन करें", "Your Bespoke Journey": "आपका डिज़ाइन सफ़र", "Design Consultation & Sketching": "परामर्श और स्केच", "We discuss your occasion, style and budget, then sketch your design for approval.": "अवसर, स्टाइल और बजट पर बात करके स्केच आपकी मंज़ूरी के लिए बनाते हैं।", "Fabric Selection & Tailoring": "कपड़ा चयन और सिलाई", "Choose fabrics, colours and embellishments. Your outfit is cut and crafted to your measurements.": "कपड़ा, रंग और सजावट चुनें। परिधान आपके नाप से बनता है।", "Final Fitting & Delivery": "अंतिम फिटिंग और डिलीवरी", "We refine the fit, check every detail and deliver your finished piece.": "फिटिंग ठीक करके, हर बारीकी जाँचकर परिधान सौंपते हैं।", "Client Stories": "ग्राहकों के अनुभव", "Sample text: replace with real client reviews before publishing.": "नमूना पाठ: प्रकाशित करने से पहले असली समीक्षाएँ लगाएँ।", "“My lehenga was exactly what I had imagined, and it was comfortable enough to dance in all night.”": "“लहंगा बिल्कुल मेरी कल्पना जैसा था और रात भर नाचने लायक आरामदायक भी।”", "Sample bridal client": "नमूना दुल्हन ग्राहक", "“The consultation was patient and clear. The fit needed only one small change.”": "“परामर्श धैर्य से और साफ़ था। फिटिंग में बस एक छोटा बदलाव लगा।”", "Sample festive wear client": "नमूना त्योहार-परिधान ग्राहक", "“A modern drape that still felt like me. I received compliments all evening.”": "“आधुनिक अंदाज़, फिर भी मेरा अपना। पूरी शाम तारीफ़ मिली।”", "Sample reception client": "नमूना रिसेप्शन ग्राहक", "Previous": "पिछला", "Next": "अगला", "Style Articles": "स्टाइल लेख", "Book a Consultation": "परामर्श बुक करें", "Share a few details. WhatsApp will open with your request ready to send, and we will confirm your date there.": "कुछ जानकारी दें। WhatsApp पर तैयार संदेश खुलेगा, वहीं तारीख पक्की होगी।", "Name": "नाम", "Phone / WhatsApp": "फ़ोन / WhatsApp", "Occasion / Outfit Type": "अवसर / परिधान", "Choose one": "एक चुनें", "Other": "अन्य", "Preferred Date": "पसंदीदा तारीख", "Send on WhatsApp": "WhatsApp पर भेजें", "Bespoke fashion, made for your moments.": "आपके खास पलों के लिए खास फ़ैशन।", "Website made by": "वेबसाइट निर्माता", "Aman Bajpai": "अमन बाजपेई", "Chat on WhatsApp": "WhatsApp पर बात करें", "Choosing your bridal outfit": "दुल्हन का परिधान कैसे चुनें", "Start three to four months early. Fix your budget and colours first, then try silhouettes. Sit, walk and raise your arms at the trial.": "तीन-चार महीने पहले शुरू करें। पहले बजट और रंग तय करें, फिर डिज़ाइन आज़माएँ। ट्रायल में बैठकर, चलकर और हाथ उठाकर देखें।", "Caring for embroidered clothes": "कढ़ाई वाले कपड़ों की देखभाल", "Prefer dry cleaning. Store in a cotton cover, fold with the work facing inwards and keep perfume away from sequins and zari.": "ड्राई क्लीन कराएँ। सूती कवर में रखें, कढ़ाई अंदर की ओर मोड़ें और सितारों व ज़री पर परफ्यूम न लगाएँ।", "Styling a black saree": "काली साड़ी को कैसे सजाएँ", "A silver border pairs well with small silver jewellery. Keep the hair simple and let one red or gold accent stand out.": "चाँदी जैसे बॉर्डर के साथ हल्के सिल्वर गहने पहनें। बाल सादे रखें और कोई एक लाल या सुनहरा रंग उभारें।", "Getting your measurements right": "सही नाप कैसे दें", "Wear fitted clothes, stand straight and keep the tape comfortably snug. Share your footwear height for floor-length outfits.": "फिटिंग वाले कपड़े पहनें, सीधे खड़े हों और फीता न ढीला रखें न कसा। लंबे परिधान के लिए अपनी हील की ऊँचाई बताएँ।", "Rani Pink Sharara Set": "रानी पिंक शरारा सेट", "Shahi Sitara Set": "शाही सितारा सेट", "Gulabi Dupatta Ensemble": "गुलाबी दुपट्टा परिधान", "Mehfil Sharara": "महफ़िल शरारा", "Black Mirror-Border Saree": "मिरर बॉर्डर वाली काली साड़ी", "Coral Embroidered Anarkali": "कोरल कढ़ाई अनारकली", "Floral Smocked Top": "फ्लोरल स्मोक्ड टॉप", "Floral Ruffle Top": "फ्लोरल रफ़ल टॉप", "Sequin embroidery": "सितारों की कढ़ाई", "Sheer fabric, mirror border": "पारदर्शी कपड़ा, मिरर बॉर्डर", "Embroidery with mirror accents": "शीशे के काम वाली कढ़ाई", "Printed flowy fabric": "छपा हुआ हल्का कपड़ा", "Can be customised to your size and colour.": "आपके नाप और रंग के अनुसार बनाया जा सकता है।"};
Object.assign(HI, {"Choosing fabric for each season": "हर मौसम के लिए सही कपड़ा", "Cotton and chanderi feel light in summer. Silk and velvet suit winter functions. Georgette works for most of the year.": "गर्मी में सूती और चंदेरी हल्के लगते हैं। सर्दी के समारोह में रेशम और मखमल अच्छे हैं। जॉर्जेट लगभग पूरे साल चलता है।", "Colours for a day wedding": "दिन की शादी के रंग", "Try pastels, coral, mint or soft yellow. Keep heavy shine for the evening.": "हल्के रंग, कोरल, मिंट या पीला चुनें। ज़्यादा चमक शाम के लिए रखें।", "Colours for a night function": "रात के समारोह के रंग", "Deep pink, wine, emerald and black look rich under lights. Check the colour under warm light before ordering.": "गहरा गुलाबी, वाइन, हरा और काला रोशनी में शानदार लगते हैं। ऑर्डर से पहले पीली रोशनी में रंग देखें।", "Matching jewellery with your outfit": "परिधान के साथ गहने", "With heavy embroidery, choose fewer pieces. With a plain outfit, let one statement piece lead.": "भारी कढ़ाई के साथ कम गहने पहनें। सादे परिधान के साथ एक खास गहना चुनें।", "Draping a dupatta": "दुपट्टा लेने के तरीके", "Pin it on one shoulder for ease, drape it over both arms for grace, or wear it as a cape for a modern look.": "आराम के लिए एक कंधे पर पिन करें, शालीनता के लिए दोनों बाहों पर रखें या आधुनिक लुक के लिए केप की तरह पहनें।", "When to place a custom order": "कस्टम ऑर्डर कब दें", "Order early, especially in wedding season. Leave time for at least one fitting and small changes.": "शादी के सीज़न में जल्दी ऑर्डर दें। कम से कम एक फिटिंग और छोटे बदलाव का समय रखें।", "Reusing festive outfits": "त्योहार के कपड़े दोबारा पहनें", "Pair the kurta with trousers, use the dupatta with a plain suit or wear the skirt with a crisp shirt.": "कुर्ते को पैंट के साथ, दुपट्टे को सादे सूट के साथ और स्कर्ट को शर्ट के साथ पहनें।", "Preparing for your consultation": "परामर्श की तैयारी", "Bring reference photos, your budget, the event date and any colours or fabrics you dislike.": "पसंद की तस्वीरें, बजट, कार्यक्रम की तारीख और नापसंद रंग या कपड़ों की जानकारी लाएँ।", "Appointment on WhatsApp:": "WhatsApp पर अपॉइंटमेंट:"});
Object.assign(HI, {"Book Consultation": "परामर्श बुक करें", "Bridal wear": "ब्राइडल वियर", "Lehengas, shararas and gowns planned around your wedding functions.": "शादी की रस्मों के अनुसार लहंगे, शरारे और गाउन।", "Festive ethnic wear": "त्योहार के परिधान", "Anarkalis, suits and sarees for celebrations.": "उत्सवों के लिए अनारकली, सूट और साड़ी।", "Indo-Western": "इंडो-वेस्टर्न", "Modern cuts with Indian detailing.": "भारतीय बारीकियों के साथ आधुनिक कट।", "Blouse design": "ब्लाउज़ डिज़ाइन", "Necklines and sleeves made to match your saree.": "आपकी साड़ी से मेल खाते गले और बाज़ू।", "Custom stitching": "कस्टम सिलाई", "Made to your measurements.": "आपके नाप के अनुसार सिलाई।", "Styling advice": "स्टाइलिंग सलाह", "Help with colours, dupatta and jewellery.": "रंग, दुपट्टा और गहनों पर सलाह।", "Made for you": "सिर्फ़ आपके लिए", "Your colours, fabric and fit.": "आपके रंग, कपड़ा और फिटिंग।", "Clear discussion": "साफ़ बातचीत", "Price and timeline are agreed before work begins.": "काम शुरू होने से पहले कीमत और समय तय होता है।", "Careful finishing": "सुंदर फिनिशिंग", "Every piece is checked before handover.": "देने से पहले हर परिधान जाँचा जाता है।", "Wedding": "शादी", "Rich colours and detailed work.": "गहरे रंग और बारीक काम।", "Engagement": "सगाई", "Soft shine and graceful drapes.": "हल्की चमक और सुंदर ड्रेप।", "Festival": "त्योहार", "Comfortable pieces in bright shades.": "चटक रंगों में आरामदायक परिधान।", "Party": "पार्टी", "Fusion looks with movement.": "लहराते फ्यूज़न लुक।", "Bust": "बस्ट", "Measure around the fullest part, keeping the tape level.": "सबसे भरे हिस्से के चारों ओर फीता सीधा रखकर नापें।", "Waist": "कमर", "Measure the narrowest part without pulling tight.": "सबसे पतले हिस्से को बिना कसे नापें।", "Hips": "हिप्स", "Stand with feet together and measure the fullest part.": "पैर मिलाकर सबसे चौड़े हिस्से को नापें।", "Shoulder": "कंधा", "Measure across the back from one shoulder edge to the other.": "पीछे से एक कंधे के सिरे से दूसरे तक नापें।", "Sleeve": "बाज़ू", "Measure from shoulder edge to the length you want.": "कंधे से मनचाही लंबाई तक नापें।", "Length": "लंबाई", "Measure from shoulder to hem while wearing your footwear.": "फुटवियर पहनकर कंधे से नीचे तक नापें।", "How do I book an appointment?": "अपॉइंटमेंट कैसे बुक करें?", "Fill in the contact form or message us on WhatsApp.": "संपर्क फ़ॉर्म भरें या WhatsApp पर संदेश भेजें।", "How long does an outfit take?": "परिधान बनने में कितना समय लगता है?", "It depends on the design and season. We confirm the date at consultation.": "यह डिज़ाइन और सीज़न पर निर्भर है। परामर्श में तारीख तय होती है।", "What does it cost?": "कीमत कितनी होती है?", "Price depends on fabric and work. Share your budget with us.": "कीमत कपड़े और काम पर निर्भर है। अपना बजट बताएँ।", "Can I bring my own fabric?": "क्या मैं अपना कपड़ा ला सकती हूँ?", "Please ask on WhatsApp before your visit.": "आने से पहले WhatsApp पर पूछ लें।", "Can I share a reference photo?": "क्या संदर्भ फोटो भेज सकती हूँ?", "Yes, send it on WhatsApp with your request.": "हाँ, अनुरोध के साथ WhatsApp पर भेजें।", "Our Services": "हमारी सेवाएँ", "Why Choose Us": "हमें क्यों चुनें", "Dress for the Occasion": "अवसर के अनुसार पहनावा", "Services": "सेवाएँ", "Lookbook": "लुकबुक", "Measurement Guide": "नाप गाइड", "Common Questions": "आम सवाल", "Sizes": "नाप", "FAQ": "सवाल", "New Year": "नया साल", "Winter": "सर्दी", "Classic": "क्लासिक", "Spring": "बसंत", "Summer": "गर्मी", "Monsoon": "मानसून", "Diwali": "दिवाली", "Holi": "होली", "Press send in WhatsApp to finish.": "पूरा करने के लिए WhatsApp में भेजें दबाएँ।", "Open WhatsApp again": "WhatsApp फिर खोलें"});
Object.assign(HI, {"Ideas begin on paper": "विचार कागज़ से शुरू होते हैं", "A quick sketch fixes the silhouette before any fabric is cut.": "कपड़ा काटने से पहले स्केच से आकार तय होता है।", "Planning prints": "प्रिंट की योजना", "Place motifs on the sketch first to see how they flow.": "पहले स्केच पर डिज़ाइन रखकर उसका बहाव देखें।", "Colour in sketches": "स्केच में रंग", "Compare shades side by side before choosing one.": "रंग चुनने से पहले शेड साथ रखकर मिलाएँ।", "Careful cutting": "सावधानी से कटाई", "Mark twice and cut once, leaving room for adjustments.": "दो बार निशान लगाएँ, एक बार काटें और गुंजाइश रखें।", "Fit on the form": "फ़ॉर्म पर फिटिंग", "A dress form helps check the waist and fall early.": "ड्रेस फ़ॉर्म पर कमर और फ़ॉल पहले ही जाँचें।", "Keeping design notes": "डिज़ाइन नोट्स", "Written measurements and notes prevent mistakes.": "लिखे हुए नाप और नोट्स गलती से बचाते हैं।", "Choosing swatches": "कपड़े के नमूने", "Touch and fold a swatch to judge weight and fall.": "नमूने को छूकर और मोड़कर वज़न व फ़ॉल परखें।", "Planning a budget": "बजट की योजना", "Decide where to spend: fabric, embroidery or finishing.": "तय करें कि खर्च कपड़े, कढ़ाई या फिनिशिंग पर हो।", "Working online": "ऑनलाइन काम", "Share reference photos and updates before a visit.": "आने से पहले संदर्भ फोटो और जानकारी साझा करें।", "Winter layering": "सर्दी में लेयरिंग", "Pair a soft textured layer with a plain dark base.": "गहरे सादे परिधान पर मुलायम बनावट वाली परत पहनें।", "Runway red": "रनवे का लाल रंग", "One strong colour and a clean cut make a bold look.": "एक गहरा रंग और साफ़ कट दमदार लुक देते हैं।", "Dramatic volume": "नाटकीय घेरा", "Keep the top simple when the skirt carries the detail.": "जब स्कर्ट भारी हो तो ऊपरी हिस्सा सादा रखें।", "Fashion Inspiration": "फ़ैशन प्रेरणा", "Reference images for ideas. These are not Janvi Bajpai Couture designs.": "विचारों के लिए संदर्भ तस्वीरें। ये जानवी बाजपेई कूट्योर के डिज़ाइन नहीं हैं।", "Inspiration": "प्रेरणा", "Settings": "सेटिंग्स", "Text size": "अक्षर का आकार", "Normal": "सामान्य", "Large": "बड़ा", "Extra large": "बहुत बड़ा", "Dark mode": "डार्क मोड", "Off": "बंद", "On": "चालू", "Falling effects": "गिरने वाले इफ़ेक्ट", "Banner slideshow": "बैनर स्लाइडशो", "Text style": "लेखन शैली", "Modern": "आधुनिक", "Classic": "क्लासिक", "Done": "हो गया", "Reset": "रीसेट"});
Object.assign(HI, {"Studio to runway": "स्टूडियो से रनवे तक", "An idea is discussed, fitted on a form and then shown in motion.": "विचार पर चर्चा होती है, फ़ॉर्म पर फिट किया जाता है और फिर रनवे पर दिखता है।", "Checking the collar": "कॉलर की जाँच", "Small corrections at the neckline change the whole look.": "गले पर छोटे सुधार पूरा लुक बदल देते हैं।", "Draping on a form": "फ़ॉर्म पर ड्रेपिंग", "Draping shows how fabric falls before it is stitched.": "सिलाई से पहले ड्रेपिंग से कपड़े का फ़ॉल दिखता है।", "Prints and shine": "प्रिंट और चमक", "Bold prints and soft satin give very different moods.": "गहरे प्रिंट और मुलायम साटन का अंदाज़ बिल्कुल अलग होता है।", "Photo Gallery": "फ़ोटो गैलरी", "Our outfits": "हमारे परिधान", "Reference images for ideas. These are not Janvi Bajpai Couture designs.": "विचारों के लिए संदर्भ तस्वीरें। ये जानवी बाजपेई कूट्योर के डिज़ाइन नहीं हैं।", "Theme": "थीम"});
Object.assign(HI, {"A rani pink set with a long embroidered kurta and flowing sharara. A lovely choice for sangeet and family weddings.": "लंबे कढ़ाईदार कुर्ते और लहराते शरारे वाला रानी पिंक सेट। संगीत और पारिवारिक शादियों के लिए सुंदर विकल्प।", "Sequin panels give this set a rich festive shine. Keep jewellery light so the work stands out.": "सितारों वाले पैनल इस सेट को त्योहारी चमक देते हैं। काम उभरे इसलिए गहने हल्के रखें।", "A graceful dupatta is the highlight of this look. Drape it over one shoulder for easy movement.": "सुंदर दुपट्टा इस लुक की खासियत है। आराम के लिए इसे एक कंधे पर लें।", "A bright sharara look for evening celebrations. Green earrings add a fresh contrast.": "शाम के उत्सवों के लिए चटक शरारा लुक। हरे झुमके ताज़ा कंट्रास्ट देते हैं।", "A sheer black saree with a mirror border. Simple jewellery keeps it elegant.": "मिरर बॉर्डर वाली काली साड़ी। सादे गहने इसे शालीन रखते हैं।", "A coral anarkali with embroidery across the bodice and flare. Comfortable for festivals.": "ऊपर और घेरे पर कढ़ाई वाली कोरल अनारकली। त्योहारों के लिए आरामदायक।", "A soft floral top with a smocked fit. Pair it with jeans or a plain skirt.": "स्मोक्ड फिटिंग वाला मुलायम फ्लोरल टॉप। जींस या सादी स्कर्ट के साथ पहनें।", "A floral top with ruffle detail for day outings. Small studs suit it well.": "दिन में घूमने के लिए रफ़ल वाला फ्लोरल टॉप। छोटे स्टड अच्छे लगते हैं।", "Tradition and trend together: a black embroidered look for festive evenings.": "परंपरा और ट्रेंड साथ-साथ: त्योहार की शाम के लिए काला कढ़ाईदार लुक।", "Deep purple with silver work brings a royal feel to celebrations.": "चाँदी जैसे काम वाला गहरा बैंगनी रंग उत्सव में शाही अंदाज़ लाता है।", "Red ethnic wear is a timeless choice for weddings and festivals.": "लाल एथनिक परिधान शादी और त्योहारों की सदाबहार पसंद है।", "Soft pastels and floral embroidery suit daytime functions.": "हल्के रंग और फूलों की कढ़ाई दिन के समारोह में जँचती है।", "Please confirm current offers with us on WhatsApp before ordering.": "ऑर्डर से पहले मौजूदा ऑफ़र WhatsApp पर पक्का करें।", "Janvi Bajpai Couture stands for style, elegance and confidence in every outfit.": "जानवी बाजपेई कूट्योर हर परिधान में स्टाइल, शालीनता और आत्मविश्वास का नाम है।"});
const BCAP = ["Tradition and trend together: a black embroidered look for festive evenings.", "Deep purple with silver work brings a royal feel to celebrations.", "Red ethnic wear is a timeless choice for weddings and festivals.", "Soft pastels and floral embroidery suit daytime functions.", "Please confirm current offers with us on WhatsApp before ordering."];
Object.assign(HI, {"Choosing a blouse neckline": "ब्लाउज़ का गला कैसे चुनें", "A deep round suits heavy necklaces. A boat neck looks neat with long earrings. Choose what you feel comfortable moving in.": "भारी हार के साथ गोल गला जँचता है। लंबे झुमकों के साथ बोट नेक साफ़-सुथरा लगता है। वही चुनें जिसमें आराम रहे।", "Removing creases safely": "सिलवटें सुरक्षित तरीके से हटाएँ", "Use low heat with a cotton cloth over the fabric. Never press directly on sequins or mirror work.": "कपड़े पर सूती कपड़ा रखकर कम गर्मी दें। सितारों या शीशे के काम पर सीधे प्रेस न करें।", "Footwear with long outfits": "लंबे परिधान के साथ फुटवियर", "Decide your footwear before the final fitting so the hem falls at the right length.": "अंतिम फिटिंग से पहले फुटवियर तय करें ताकि लंबाई सही रहे।", "Dressing for a haldi function": "हल्दी की रस्म का पहनावा", "Pick light, washable fabric in yellow or white. Avoid delicate embroidery that may stain.": "पीले या सफ़ेद रंग का हल्का, धुलने वाला कपड़ा चुनें। नाज़ुक कढ़ाई से बचें जिस पर दाग लग सकता है।", "Dressing for a mehendi function": "मेहंदी की रस्म का पहनावा", "Choose short or rolled sleeves and bright, comfortable outfits, since you will sit for a long time.": "छोटी या मुड़ने वाली बाज़ू और आरामदायक चटक परिधान चुनें, क्योंकि देर तक बैठना होता है।", "Building a small festive wardrobe": "त्योहार की छोटी अलमारी", "Start with one good suit, one saree and one dupatta that can be mixed with plain pieces.": "एक अच्छा सूट, एक साड़ी और एक दुपट्टा रखें जिन्हें सादे कपड़ों के साथ मिलाया जा सके।"});
Object.assign(HI, {"Gold and white floral work": "सुनहरी-सफ़ेद फूलों की कढ़ाई", "Raised flowers on lace give depth and a soft shine. This style suits bridal and reception outfits. Keep the rest of the design simple.": "जाली पर उभरे फूल गहराई और हल्की चमक देते हैं। यह काम दुल्हन और रिसेप्शन के परिधान पर जँचता है। बाकी डिज़ाइन सादा रखें।", "Colourful hand embroidery": "रंग-बिरंगी हाथ की कढ़ाई", "Different stitches and thread shades make flowers look alive. It works well on yokes, sleeves and dupattas. Wash gently and iron from the back.": "अलग-अलग टाँके और धागों के रंग फूलों को जीवंत बनाते हैं। यह गले, बाज़ू और दुपट्टे पर सुंदर लगता है। हल्के हाथ से धोएँ और उल्टी तरफ़ से प्रेस करें।"});
let lang = 'en';
function tr(root){
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n; while(n = w.nextNode()){
    if(n.en === undefined || (n.nodeValue !== n.en && n.nodeValue !== n.out)) n.en = n.nodeValue;
    const k = n.en.trim();
    n.out = lang === 'hi' && HI[k] ? n.en.replace(k, HI[k]) : n.en;
    n.nodeValue = n.out;
  }
}
$('#lang').onclick = () => {
  lang = lang === 'en' ? 'hi' : 'en';
  document.documentElement.lang = lang;
  $('#lang').textContent = lang === 'en' ? 'हिन्दी' : 'English';
  tr($('main')); tr($('footer')); tr($('header')); tr($('#settings')); tr($('#wa')); tr(modal);
};
function mark(){ document.querySelectorAll('#menu a:not(.btn)').forEach(a => a.classList.toggle('on', a.hash === (location.hash || '#home'))); }
addEventListener('hashchange', mark); mark();
function page(){
  const all = [...document.querySelectorAll('[data-p]')];
  const p = all.some(s => s.dataset.p === location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  all.forEach(s => s.hidden = s.dataset.p !== p);
  setTimeout(() => scrollTo({top:0, behavior:'instant'}));
}
addEventListener('hashchange', page); page();
const slides = [...document.querySelectorAll('.slides img')];
let cur = 0; slides.forEach((s,i) => s.hidden = i > 0);
setInterval(() => { if($('#slide').value === 'off') return; slides[cur].hidden = true; cur = (cur+1) % slides.length; slides[cur].hidden = false; const c = $('#bcap'); c.textContent = BCAP[cur]; c.firstChild.en = undefined; tr(c); }, 4500);

const modal = $('#modal');
let picked;
$('#grid').onclick = e => {
  const i = e.target.dataset.i;
  if (i === undefined) return;
  picked = outfits[i];
  $('#mImg').src = src(picked[3]); $('#mImg').alt = picked[0];
  $('#mName').textContent = picked[0]; $('#mFab').textContent = picked[2]; $('#mDesc').textContent = picked[4];
  tr(modal);
  modal.showModal();
};
$('#close').onclick = () => modal.close();
modal.onclick = e => { if (e.target === modal) modal.close(); };
$('#enquire').onclick = () => {
  modal.close();
  $('#form').type.value = {bridal:'Bridal & Couture',ethnic:'Ethnic Wear',fusion:'Contemporary / Indo-Western'}[picked[1]];
  $('#status').textContent = picked[0];
  tr($('#status'));
  $('#form').dataset.outfit = picked[0];
};

const menu = $('#menu'), toggle = $('#toggle');
const setMenu = open => { menu.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open); toggle.textContent = open ? '✕' : '☰'; };
toggle.onclick = () => setMenu(!menu.classList.contains('open'));
menu.onclick = e => { if (e.target.tagName === 'A') setMenu(false); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
  const q = $('#quotes');
  q.scrollBy({left: b.dataset.s * (q.firstElementChild.offsetWidth + 24), behavior:'smooth'});
});

const now = new Date();
$('#form').date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0,10);
$('#form').onsubmit = e => {
  e.preventDefault();
  const f = e.target, d = new FormData(f);
  const msg = `Consultation request\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nType: ${d.get('type')}\nDate: ${d.get('date')}` + (f.dataset.outfit ? `\nOutfit: ${f.dataset.outfit}` : '');
  window.open(waLink(msg), '_blank');
  $('#status').innerHTML = `Press send in WhatsApp to finish. <a href="${waLink(msg)}" target="_blank" rel="noopener"><u>Open WhatsApp again</u></a>`;
  $('#status').innerHTML = $('#status').innerHTML.replace('Press send in WhatsApp to finish.', '<span>Press send in WhatsApp to finish.</span>');
  tr($('#status'));
};
$('#wa').href = waLink('Hello Janvi, I would like to know about a custom outfit.');
$('#year').textContent = now.getFullYear();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.08});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
$('#look').innerHTML = IMG.map(s => `<div class="pic"><img src="${s}" alt="Lookbook photo" loading="lazy"></div>`).join('');
const THEMES = [["#fbf8ff", "#e0bd5c", "#1d1440", "✦"], ["#eef5fb", "#9cc3e0", "#12314f", "❄"], ["#FAF8F5", "#C5A059", "#1C1C1C", ""], ["#f6faf1", "#d9a6b8", "#2f4a35", "❀"], ["#fffaf0", "#f0b43c", "#0d4f57", ""], ["#f0f7f5", "#7fc0b0", "#143b3a", "•"], ["#fff6ea", "#f2a93b", "#5a1230", "✺"], ["#fff7fb", "#f28ac0", "#3b1763", "●"]];
function theme(i){
  const [bg, gold, head, sym] = THEMES[i] || THEMES[0], r = document.documentElement.style;
  r.setProperty('--ivory', bg); r.setProperty('--gold', gold); r.setProperty('--head', head);
  document.querySelectorAll('.fall').forEach(e => e.remove());
  if(sym) for(let n = 0; n < 18; n++){
    const s = document.createElement('span'); s.className = 'fall'; s.textContent = sym; s.setAttribute('aria-hidden','true');
    s.style.cssText = `left:${Math.random()*98}%;animation-duration:${8+Math.random()*10}s;animation-delay:-${Math.random()*14}s`;
    document.body.append(s);
  }
  $('#theme').value = i;
  try{ localStorage.setItem('jbTheme', i); }catch(e){}
}
$('#theme').onchange = e => theme(+e.target.value);
let saved = 0; try{ saved = +localStorage.getItem('jbTheme') || 0; }catch(e){}
theme(saved);
const DEF = {size:'16px', night:'off', fx:'on', slide:'on', font:'modern'};
let prefs = {...DEF};
try{ Object.assign(prefs, JSON.parse(localStorage.getItem('jbPrefs'))); }catch(e){}
function apply(){
  Object.keys(DEF).forEach(k => $('#'+k).value = prefs[k]);
  document.documentElement.style.fontSize = prefs.size;
  document.body.style.fontSize = '1rem';
  document.body.style.fontFamily = prefs.font === 'classic' ? "'Cormorant Garamond', serif" : '';
  document.body.classList.toggle('night', prefs.night === 'on');
  document.body.classList.toggle('nofall', prefs.fx === 'off');
  try{ localStorage.setItem('jbPrefs', JSON.stringify(prefs)); }catch(e){}
}
Object.keys(DEF).forEach(k => $('#'+k).onchange = e => { prefs[k] = e.target.value; apply(); });
$('#gear').onclick = () => $('#settings').showModal();
$('#done').onclick = () => $('#settings').close();
$('#reset').onclick = () => { prefs = {...DEF}; apply(); theme(0); };
apply();
const ODESC = ["A rani pink set with a long embroidered kurta and flowing sharara. A lovely choice for sangeet and family weddings.", "Sequin panels give this set a rich festive shine. Keep jewellery light so the work stands out.", "A graceful dupatta is the highlight of this look. Drape it over one shoulder for easy movement.", "A bright sharara look for evening celebrations. Green earrings add a fresh contrast.", "A sheer black saree with a mirror border. Simple jewellery keeps it elegant.", "A coral anarkali with embroidery across the bodice and flare. Comfortable for festivals.", "A soft floral top with a smocked fit. Pair it with jeans or a plain skirt.", "A floral top with ruffle detail for day outings. Small studs suit it well."];
outfits.forEach((o,n) => o[4] = ODESC[n]);
const fig = (img, title, text) => `<figure><img src="${img.src}" alt="${img.alt}" loading="lazy"><figcaption><h3>${title}</h3><p>${text}</p></figcaption></figure>`;
document.querySelectorAll('.card').forEach((c,n) => c.querySelector('.link').insertAdjacentHTML('beforebegin', `<p>${ODESC[n]}</p>`));
$('#mine').innerHTML = [...document.querySelectorAll('#grid img')].map((m,n) => fig(m, outfits[n][0], ODESC[n])).join('');
$('#look').innerHTML = $('#mine').innerHTML;
$('#look').className = 'wall';
$('#refs').innerHTML = [...document.querySelectorAll('#inspiration article')].map(a => fig(a.querySelector('img'), a.querySelector('summary').textContent, a.querySelector('p').textContent)).join('');
document.querySelectorAll('#inspiration details').forEach(d => d.open = true);
const zoom = document.createElement('dialog'); zoom.id = 'zoom'; zoom.innerHTML = '<img alt="">'; document.body.append(zoom);
tr($('main'));
document.querySelectorAll('.wall').forEach(w => w.onclick = e => { if(e.target.tagName === 'IMG'){ zoom.firstChild.src = e.target.src; zoom.showModal(); } });
zoom.onclick = () => zoom.close();
