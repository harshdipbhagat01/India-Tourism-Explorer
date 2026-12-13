import React, { useEffect, useState } from 'react';
import DestinationDetail from './pages/DestinationDetail.jsx';
import Login from './pages/Login.jsx';
import Hero from './components/Hero.jsx';
import IntroSection from './components/introSection.jsx';
import DestinationList from './components/DEstinationsGrid.jsx';
import ExperienceSection from './components/ExperienceSection.jsx';
import QuoteBand from './components/QuoteBand.jsx';
import ContactForm from './components/ContactForm.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import './styles.css';

const destinations = [
  {
    id: 'agra', name: 'Agra & the Taj Mahal', region: 'Uttar Pradesh', category: 'Heritage',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85',
    tag: 'A wonder of the world', rating: '4.9', bestTime: 'October – March', duration: '2–3 days',
    description: 'Stand before the Taj Mahal at sunrise and watch its marble change with the light. Agra’s Mughal story continues at the grand Agra Fort and the delicate, riverside tomb of Itimad-ud-Daulah.',
    highlights: ['Taj Mahal at sunrise', 'Agra Fort', 'Mehtab Bagh sunset view', 'Local petha and Mughlai cuisine'],
  },
  {
    id: 'jaipur', name: 'Jaipur, the Pink City', region: 'Rajasthan', category: 'Heritage',
    image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=85',
    tag: 'Palaces & pink streets', rating: '4.8', bestTime: 'October – March', duration: '3–4 days',
    description: 'Jaipur is a living showcase of Rajput architecture, lively bazaars and warm Rajasthani hospitality. Explore the hilltop Amber Fort, the City Palace and the honeycomb façade of Hawa Mahal.',
    highlights: ['Amber Fort and its mirrored halls', 'Hawa Mahal', 'City Palace and Jantar Mantar', 'Bazaars of Johari and Bapu'],
  },
  {
    id: 'varanasi', name: 'Varanasi & the Ganges', region: 'Uttar Pradesh', category: 'Spiritual',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=85',
    tag: 'A city unlike any other', rating: '4.9', bestTime: 'October – March', duration: '2–3 days',
    description: 'One of the world’s oldest continuously inhabited cities, Varanasi is best experienced slowly. Take a dawn boat ride along the ghats, wander the old lanes and witness the evening Ganga Aarti.',
    highlights: ['Sunrise boat ride on the Ganges', 'Evening Ganga Aarti at Dashashwamedh Ghat', 'Kashi Vishwanath Temple', 'Sarnath archaeological site'],
  },
  {
    id: 'kerala', name: 'Kerala Backwaters', region: 'Kerala', category: 'Nature',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=85',
    tag: 'Slow down by the water', rating: '4.8', bestTime: 'September – March', duration: '4–6 days',
    description: 'Drift past coconut groves and village life on a traditional houseboat through Kerala’s peaceful backwaters. Add a visit to a tea garden in Munnar or a quiet beach for a wonderfully varied escape.',
    highlights: ['Houseboat cruise in Alleppey', 'Kumarakom bird sanctuary', 'Munnar tea gardens', 'Kerala seafood and local cuisine'],
  },
  {
    id: 'hampi', name: 'Hampi, the Lost Kingdom', region: 'Karnataka', category: 'Heritage',
    image: 'https://loremflickr.com/1200/800/Hampi,India,temple%20ruins?lock=205',
    tag: 'Ruins among the boulders', rating: '4.8', bestTime: 'October – February', duration: '2–3 days',
    description: 'The spectacular ruins of the Vijayanagara Empire stretch across a surreal landscape of giant boulders and banana groves. Explore the temples and royal enclosures, then catch sunset from Matanga Hill.',
    highlights: ['Virupaksha Temple', 'Vittala Temple and stone chariot', 'Royal Enclosure', 'Sunset from Matanga Hill'],
  },
  {
    id: 'goa', name: 'Goa, Beyond the Beaches', region: 'Goa', category: 'Coast',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=85',
    tag: 'Sun, sand & old-world charm', rating: '4.7', bestTime: 'November – February', duration: '3–5 days',
    description: 'Goa pairs the easy rhythm of the coast with Portuguese-era architecture, spice farms and a celebrated food scene. Balance beach time with the churches of Old Goa and a wander through Fontainhas.',
    highlights: ['Old Goa churches and basilicas', 'Fontainhas Latin Quarter', 'Palolem or Agonda beach', 'Local markets and Goan cuisine'],
  },
  {
    id: 'ladakh', name: 'Ladakh, Land of High Passes', region: 'Ladakh', category: 'Nature',
    image: 'https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?auto=format&fit=crop&w=1200&q=85',
    tag: 'Big skies & quiet monasteries', rating: '4.9', bestTime: 'June – September', duration: '5–8 days',
    description: 'A high-altitude landscape of stark mountains, turquoise lakes and welcoming Buddhist monasteries. Give yourself time to acclimatize in Leh before exploring the Indus Valley and the extraordinary blue waters of Pangong Lake.',
    highlights: ['Leh Palace and old town', 'Thiksey and Hemis monasteries', 'Pangong Tso', 'Nubra Valley and its dunes'],
  },
  {
    id: 'amritsar', name: 'Amritsar & the Golden Temple', region: 'Punjab', category: 'Spiritual',
    image: 'https://images.unsplash.com/photo-1588096344356-6f8ffb21e482?auto=format&fit=crop&w=1200&q=85',
    tag: 'A place of welcome', rating: '4.9', bestTime: 'October – March', duration: '2 days',
    description: 'The Golden Temple’s reflection in the sacred pool is unforgettable, especially after dark. Experience the Sikh tradition of langar, visit the moving Partition Museum and sample Amritsari kulcha.',
    highlights: ['Harmandir Sahib (Golden Temple)', 'Community langar kitchen', 'Partition Museum', 'Wagah-Attari border ceremony'],
  },
];

const slides = [
  {
    eyebrow: 'A journey through a thousand stories', title: <>Find your<br /><em>India.</em></>,
    text: 'From Himalayan horizons to sunlit shores, discover the places that stay with you long after you leave.',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=2200&q=90',
  },
  {
    eyebrow: 'Timeless by nature', title: <>Walk through<br /><em>history.</em></>,
    text: 'Trace the footsteps of empires through magnificent forts, palaces and cities built to last.',
    image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=2200&q=90',
  },
  {
    eyebrow: 'Take the scenic route', title: <>Stay a little<br /><em>closer to nature.</em></>,
    text: 'Find a slower pace among quiet backwaters, dramatic mountains and the open coast.',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=2200&q=90',
  },
];

const extraPlaceData = `
Jodhpur|Jodhpur, the Blue City|Rajasthan|Heritage|Blue lanes & desert forts|Explore Mehrangarh Fort above the blue old city, then browse the lively Sardar Market.|Mehrangarh Fort; Jaswant Thada; Clock Tower market|October – March|2–3 days
Udaipur|Udaipur, City of Lakes|Rajasthan|Heritage|Palaces beside quiet lakes|See the City Palace, take a boat across Lake Pichola and enjoy sunset views from the ghats.|City Palace; Lake Pichola boat ride; Jagdish Temple|October – March|2–3 days
Jaisalmer|Jaisalmer, the Golden City|Rajasthan|Heritage|A fort in the Thar Desert|Walk the living sandstone fort and discover carved havelis before an optional desert camp.|Jaisalmer Fort; Patwon Ki Haveli; Sam dunes|October – March|2–3 days
Pushkar|Pushkar & its sacred lake|Rajasthan|Spiritual|A small town with a big soul|Walk the lakeside ghats, visit the Brahma Temple and browse the colorful local bazaar.|Pushkar Lake; Brahma Temple; Savitri Temple ropeway|October – March|1–2 days
Ranthambore|Ranthambore National Park|Rajasthan|Wildlife|Wildlife and a hilltop fort|Join a guided safari in search of tigers and other wildlife, with a historic fort inside the park.|Tiger safari; Ranthambore Fort; Padam Talao|October – April|2–3 days
Mount-Abu|Mount Abu|Rajasthan|Nature|A cool hill retreat|Enjoy forested viewpoints, a peaceful lake and the intricately carved Dilwara temples.|Dilwara Temples; Nakki Lake; Sunset Point|October – March|2 days
Kutch|Kutch craft villages|Gujarat|Culture|Textiles, craft and desert life|Meet local artisans and discover embroidery, pottery and distinctive village traditions.|Bhujodi weaving; Ajrakhpur prints; Bhuj markets|November – February|2–4 days
Rann-of-Kutch|Great Rann of Kutch|Gujarat|Nature|A vast white salt desert|Visit the salt flats at sunset and learn about local crafts during the seasonal Rann Utsav.|White Rann sunset; Kala Dungar; Rann Utsav|November – February|2–3 days
Dwarka|Dwarka, coastal Gujarat|Gujarat|Spiritual|A pilgrimage by the sea|Visit the revered Dwarkadhish Temple and take in the calm coastal views and evening aarti.|Dwarkadhish Temple; Gomti Ghat; Bet Dwarka|October – March|1–2 days
Somnath|Somnath Temple|Gujarat|Spiritual|A landmark on the Arabian Sea|See the celebrated seaside temple, its evening light display and the nearby archaeological museum.|Somnath Temple; seaside promenade; Prabhas Patan Museum|October – March|1 day
Ajmer|Ajmer & Ana Sagar Lake|Rajasthan|Spiritual|A city of faith and history|Visit the revered Dargah Sharif and unwind beside Ana Sagar Lake and its marble pavilions.|Ajmer Sharif Dargah; Ana Sagar Lake; Adhai Din Ka Jhonpra|October – March|1–2 days
Bikaner|Bikaner & Junagarh Fort|Rajasthan|Heritage|Desert stories and grand courtyards|Explore an unusually well-preserved fort, old-city havelis and the region’s famous savory snacks.|Junagarh Fort; Rampuria Havelis; National Research Centre on Camels|October – March|2 days
Chittorgarh|Chittorgarh Fort|Rajasthan|Heritage|A mighty fort with epic stories|Discover the enormous hilltop fort complex, its towers, palaces and reservoirs at your own pace.|Vijay Stambh; Kirti Stambh; Padmini Palace|October – March|1–2 days
Bundi|Bundi, the blue-painted town|Rajasthan|Heritage|Stepwells and painted palaces|Wander quiet lanes to find ornate stepwells, murals and a palace overlooking the town.|Taragarh Fort; Garh Palace murals; Raniji ki Baori|October – March|1–2 days
Shekhawati|Shekhawati painted havelis|Rajasthan|Culture|Open-air galleries in old towns|Look closely at the colorful frescoes covering merchant mansions in Mandawa, Nawalgarh and nearby villages.|Mandawa havelis; Nawalgarh murals; local craft shops|October – March|2 days
Bharatpur|Bharatpur bird sanctuary|Rajasthan|Wildlife|A gentle day among birds|Cycle or walk the flat trails at Keoladeo, a world-famous wetland that is especially rewarding for birdwatching.|Keoladeo cycle trails; bird hides; Bharatpur Palace|November – February|1–2 days
Sariska|Sariska Tiger Reserve|Rajasthan|Wildlife|Forest drives in the Aravallis|Take a guided wildlife drive through dry forest and visit the ancient temples near the reserve.|Jeep safari; Pandupol Hanuman Temple; Siliserh Lake|October – April|2 days
Dholavira|Dholavira Harappan city|Gujarat|Heritage|An ancient city in the salt desert|Walk the remarkable remains of a planned Indus Valley city and learn about its reservoirs and water systems.|Archaeological site; signboard museum; sunset over the Rann|November – February|1–2 days
Gir|Gir National Park|Gujarat|Wildlife|Home of the Asiatic lion|Join a licensed safari to look for Asiatic lions and other wildlife in their natural forest habitat.|Guided lion safari; Devalia safari park; Gir Interpretation Zone|December – March|2–3 days
Mumbai|Mumbai, the city by the sea|Maharashtra|City|Street life, art and sea views|Pair landmark architecture with galleries, markets and a breezy walk along Marine Drive.|Gateway of India; Kala Ghoda; Marine Drive|November – February|2–4 days
Elephanta|Elephanta Caves|Maharashtra|Heritage|Ancient art reached by boat|Take a ferry from Mumbai Harbour to see rock-cut temples and monumental sculptures on Elephanta Island.|Ferry ride; Shiva sculptures; island paths|November – February|1 day
Ajanta|Ajanta Caves|Maharashtra|Heritage|Buddhist art inside the hills|Follow the horseshoe-shaped gorge to discover ancient cave monasteries and celebrated painted murals.|Cave murals; Chaitya halls; viewpoint over the gorge|October – March|1 day
Ellora|Ellora Caves|Maharashtra|Heritage|A masterpiece carved from rock|Explore Buddhist, Hindu and Jain caves, including the immense Kailasa Temple carved from a single rock face.|Kailasa Temple; Buddhist caves; Jain caves|October – March|1 day
Lonavala|Lonavala & Khandala|Maharashtra|Nature|Green hills and easy family breaks|Enjoy monsoon waterfalls, hill viewpoints and a relaxed stop for local chikki on a Western Ghats getaway.|Tiger Point; Bhushi Dam area; Karla Caves|June – February|1–2 days
Mahabaleshwar|Mahabaleshwar hill station|Maharashtra|Family|Strawberries, viewpoints and fresh air|A pleasant family hill escape with lake boating, strawberry farms in season and easy scenic lookouts.|Venna Lake boating; Mapro Garden; Wilson Point|October – June|2–3 days
Pune|Pune, culture and green spaces|Maharashtra|City|A lively city with room to explore|Mix historic landmarks and museums with gardens, family attractions and a lively local food scene.|Aga Khan Palace; Shaniwar Wada; Raja Dinkar Kelkar Museum|October – February|2 days
Nashik|Nashik & the Godavari|Maharashtra|Spiritual|Temple lanes and vineyard country|Visit the old riverfront and temples, or explore vineyards and nearby scenic countryside.|Panchavati; Trimbakeshwar Temple; vineyard tours|October – March|2 days
Tadoba|Tadoba-Andhari Tiger Reserve|Maharashtra|Wildlife|A classic central Indian safari|With a local guide, explore forest and lakeside habitats known for tigers, sloth bears and birds.|Jeep safari; Tadoba Lake; Moharli safari gate|November – April|2–3 days
Alibaug|Alibaug beach escape|Maharashtra|Coast|A relaxed break near Mumbai|Spend an easy day on the coast, explore the sea fort at low tide with local guidance and enjoy fresh seafood.|Alibaug Beach; Kolaba Fort; Kihim Beach|November – February|1–2 days
Kolhapur|Kolhapur, temples and cuisine|Maharashtra|Culture|A flavorful cultural stop|Visit the landmark Mahalaxmi Temple, see royal collections and try the city’s celebrated spicy cuisine.|Mahalaxmi Temple; New Palace Museum; Rankala Lake|October – March|1–2 days
Panjim|Panjim & Fontainhas|Goa|Culture|Colorful lanes and riverside charm|Walk the Latin Quarter’s painted houses, browse art spaces and enjoy the Mandovi waterfront.|Fontainhas heritage walk; Our Lady of the Immaculate Conception Church; riverfront|November – February|1–2 days
Dudhsagar|Dudhsagar Waterfalls|Goa|Nature|A dramatic waterfall in the forest|See one of India’s tallest waterfalls on an organized visit; access conditions vary by season and must be checked locally.|Dudhsagar viewpoint; Bhagwan Mahavir Wildlife Sanctuary; forest scenery|October – February|1 day
Gokarna|Gokarna beaches|Karnataka|Coast|A quieter coastal escape|Choose a relaxed beach day or a scenic coastal walk, and visit the town’s historic temples.|Om Beach; Kudle Beach; Mahabaleshwar Temple|October – March|2 days
Mysuru|Mysuru, palace city|Karnataka|Family|Palace lights and easy family outings|See the grand palace, watch it illuminate on special evenings and visit gardens and family-friendly museums.|Mysore Palace; Brindavan Gardens; Mysuru Zoo|October – February|2 days
Coorg|Coorg coffee country|Karnataka|Nature|Coffee hills and waterfalls|Stay among coffee plantations, visit a waterfall and enjoy the green Western Ghats at a relaxed pace.|Coffee estate visit; Abbey Falls; Raja’s Seat|October – March|2–3 days
Chikmagalur|Chikmagalur coffee hills|Karnataka|Nature|Mountain air and coffee trails|Discover coffee farms and mountain viewpoints, with gentle walks and scenic drives through the hills.|Mullayanagiri; coffee estate tour; Baba Budangiri|October – March|2–3 days
Hampi|Hampi, the Lost Kingdom|Karnataka|Heritage|Ruins among giant boulders|The Vijayanagara ruins are spread across a striking landscape; explore temples and royal sites with time for sunset.|Virupaksha Temple; Vittala Temple; Matanga Hill|October – February|2–3 days
Badami|Badami cave temples|Karnataka|Heritage|Caves carved into red sandstone|Climb to rock-cut cave temples and take in the views across the lake and surrounding cliffs.|Badami cave temples; Agastya Lake; Bhutanatha temples|October – March|1–2 days
Bengaluru|Bengaluru gardens and science|Karnataka|Family|A city break with plenty to do|Mix leafy parks and historic sights with hands-on science exhibits that are fun for curious children.|Lalbagh Botanical Garden; Visvesvaraya Museum; Cubbon Park|October – February|2 days
Bandipur|Bandipur National Park|Karnataka|Wildlife|Forest and wildlife in the Nilgiris|Join an authorized wildlife drive through a protected forest landscape and look for elephants, deer and birds.|Guided safari; forest interpretation; nearby viewpoints|October – May|2 days
Belur-Halebidu|Belur and Halebidu temples|Karnataka|Heritage|Stonework full of intricate detail|See celebrated Hoysala temple sculpture and discover stories carved into every wall and pillar.|Chennakesava Temple; Hoysaleswara Temple; local craft stalls|October – March|1–2 days
Murudeshwar|Murudeshwar seaside temple|Karnataka|Coast|A towering statue above the sea|Visit the seaside temple complex, enjoy coastal views and make time for nearby beaches.|Murudeshwar Temple; Raja Gopura; Netrani Island boat trips|October – March|1–2 days
Ooty|Ooty, the Nilgiri hills|Tamil Nadu|Family|A classic hill-station family trip|Ride the heritage mountain railway, stroll botanical gardens and enjoy cool weather and lake activities.|Nilgiri Mountain Railway; Botanical Gardens; Ooty Lake|October – June|2–3 days
Kodaikanal|Kodaikanal lake and hills|Tamil Nadu|Nature|A peaceful lake in the hills|Take a gentle lakeside walk, visit viewpoints and explore pine forests in this cool hill town.|Coaker’s Walk; Kodai Lake; Bryant Park|October – June|2–3 days
Chennai|Chennai, coast and culture|Tamil Nadu|City|Museums, temples and a long shoreline|Explore the city’s historic neighborhoods and museums, then visit the beach in the cooler morning or evening.|Kapaleeshwarar Temple; Government Museum; Marina Beach|November – February|2–3 days
Mahabalipuram|Mahabalipuram shore temples|Tamil Nadu|Heritage|Stone carvings beside the Bay of Bengal|Discover Pallava-era monuments, cave temples and a famous shorefront temple complex.|Shore Temple; Arjuna’s Penance; Five Rathas|November – February|1–2 days
Madurai|Madurai and Meenakshi Temple|Tamil Nadu|Spiritual|A temple city alive with color|Admire the towering gateways of Meenakshi Amman Temple and explore the city’s traditional markets.|Meenakshi Amman Temple; Thirumalai Nayakkar Palace; flower market|October – March|1–2 days
Thanjavur|Thanjavur and the Great Temple|Tamil Nadu|Heritage|Chola art and living traditions|Visit the UNESCO-listed Brihadisvara Temple and explore the region’s music, bronze work and palace collections.|Brihadisvara Temple; Thanjavur Palace; Saraswathi Mahal Library|October – March|1–2 days
Rameswaram|Rameswaram island|Tamil Nadu|Spiritual|Sacred sites and sea bridges|Visit the celebrated Ramanathaswamy Temple and see the island’s beaches and long coastal bridge.|Ramanathaswamy Temple; Pamban Bridge; Dhanushkodi|October – April|2 days
Kanyakumari|Kanyakumari, India’s southern tip|Tamil Nadu|Coast|Sunrise and sunset by three seas|Take a ferry to the memorials offshore and enjoy the meeting of the Arabian Sea, Bay of Bengal and Indian Ocean.|Vivekananda Rock Memorial; Thiruvalluvar Statue; sunrise viewpoint|October – March|1–2 days
Yercaud|Yercaud hill retreat|Tamil Nadu|Family|A calm, compact hill escape|Enjoy lake boating, garden walks and scenic viewpoints in a quieter hill station suitable for a relaxed family break.|Yercaud Lake; Anna Park; Lady’s Seat viewpoint|October – June|1–2 days
Tiruchirappalli|Tiruchirappalli and Srirangam|Tamil Nadu|Heritage|A river city with temple landmarks|Climb Rockfort for city views and visit the vast temple complex on the island of Srirangam.|Rockfort Temple; Sri Ranganathaswamy Temple; Kallanai Dam|October – March|1–2 days
Ramoji|Ramoji Film City|Telangana|Film & Fun|Movie sets, shows and family fun|Explore a huge film-studio complex with themed sets, gardens, live shows and attractions; check the official visitor schedule before you go.|Film sets tour; live performances; themed gardens|October – February|1 full day
Hyderabad|Hyderabad, history and science|Telangana|Family|A city break for curious families|See the Charminar and museums, sample local food and enjoy interactive science exhibits and family attractions.|Charminar; Salar Jung Museum; Birla Science Museum|October – February|2–3 days
Visakhapatnam|Visakhapatnam, city and coast|Andhra Pradesh|Family|Beaches, hills and a submarine museum|Enjoy the coastline and choose family attractions such as the submarine museum, zoo or hilltop viewpoints.|RK Beach; INS Kurusura Submarine Museum; Kailasagiri|October – March|2 days
Araku|Araku Valley|Andhra Pradesh|Nature|A scenic train through the hills|Take a memorable rail journey into the Eastern Ghats, visit coffee gardens and learn about local tribal culture respectfully.|Araku train journey; coffee museum; Borra Caves|October – March|2 days
Tirupati|Tirupati and Tirumala|Andhra Pradesh|Spiritual|A major pilgrimage in the hills|Plan ahead for the hilltop temple visit and explore the waterfalls and historic sites in the surrounding area.|Sri Venkateswara Temple; Sri Kapileswara Swamy Temple; Chandragiri Fort|September – March|1–2 days
Amaravati|Amaravati Buddhist heritage|Andhra Pradesh|Heritage|Ancient Buddhist history by the Krishna|Learn about the region’s Buddhist heritage through the archaeological remains, museum and peaceful river landscape.|Amaravati Stupa site; archaeological museum; Krishna riverfront|October – March|1 day
Konark|Konark Sun Temple|Odisha|Heritage|A temple shaped like a stone chariot|Study the remarkable carvings and wheel details at the Sun Temple, then visit the nearby beach and interpretation center.|Sun Temple; ASI museum; Chandrabhaga Beach|October – February|1 day
Puri|Puri, temple and beach|Odisha|Spiritual|A lively pilgrimage beside the sea|Visit the historic Jagannath Temple area and enjoy the beach; follow local access guidance for temple visits.|Jagannath Temple; Puri Beach; Raghurajpur artisan village|October – February|2 days
Chilika|Chilika Lake|Odisha|Wildlife|A lagoon alive with birdlife|Take a locally operated boat trip to see the lagoon, fishing villages and seasonal migratory birds.|Satapada boat ride; Nalabana bird sanctuary; local seafood|November – February|1–2 days
Bhubaneswar|Bhubaneswar temple trail|Odisha|Heritage|Ancient temples and modern museums|Explore Odisha’s temple architecture and pair it with an accessible museum or a visit to nearby Udayagiri caves.|Lingaraj Temple; Udayagiri and Khandagiri caves; Odisha State Museum|October – March|2 days
Darjeeling|Darjeeling tea and toy train|West Bengal|Family|Mountain views and a beloved railway|Ride the heritage toy train, visit a tea estate and enjoy mountain views on clear mornings.|Darjeeling Himalayan Railway; tea garden; Himalayan Mountaineering Institute|March – May, October – December|2–3 days
Kolkata|Kolkata, art and city life|West Bengal|City|Grand architecture and cultural energy|Explore museums, markets and historic buildings, with parks and hands-on science stops for families.|Victoria Memorial; Indian Museum; Science City|October – February|2–3 days
Sundarbans|Sundarbans mangrove forest|West Bengal|Wildlife|A boat journey through mangroves|Take an authorized guided boat tour through the mangrove waterways and learn about this unique tiger habitat.|Guided mangrove cruise; watchtowers; local village experiences|November – February|2–3 days
Kalimpong|Kalimpong hill town|West Bengal|Nature|Quiet gardens and mountain air|Visit monasteries and flower nurseries, and enjoy a slower hill-town stay with views across the valleys.|Deolo Hill; Zang Dhok Palri Monastery; flower nurseries|March – May, October – December|1–2 days
Shillong|Shillong, waterfalls and music|Meghalaya|Nature|Waterfalls, caves and hill scenery|Use Shillong as a base for scenic drives, local markets and nearby waterfalls; allow extra time in the rainy season.|Elephant Falls; Ward’s Lake; Don Bosco Museum|October – April|2–3 days
Cherrapunji|Cherrapunji and living root bridges|Meghalaya|Adventure|Rainforest paths and natural bridges|See dramatic waterfalls and, with a local guide and suitable fitness, trek to living root bridges.|Nohkalikai Falls; Mawsmai Cave; living root bridge trek|October – April|2 days
Dawki|Dawki and the Umngot River|Meghalaya|Nature|Clear river water and borderland hills|Take a responsible local boat trip when water conditions allow and enjoy the river scenery near the Bangladesh border.|Umngot River boat ride; Dawki bridge; nearby village visits|November – April|1–2 days
Kaziranga|Kaziranga National Park|Assam|Wildlife|Grasslands and one-horned rhinos|Join an authorized safari to see rhinos, elephants and wetland birds in a UNESCO-listed landscape.|Jeep safari; elephant grasslands; Kaziranga Orchid Park|November – April|2–3 days
Guwahati|Guwahati river and temple city|Assam|Family|River cruises and easy cultural outings|See the Brahmaputra from a ferry, visit the hilltop Kamakhya Temple and choose a museum or planetarium stop.|Brahmaputra river cruise; Assam State Museum; Assam State Zoo|October – March|2 days
Tawang|Tawang monastery|Arunachal Pradesh|Nature|High Himalayan views and monastery life|Discover the hilltop monastery and mountain scenery; check permits, road conditions and altitude guidance before travel.|Tawang Monastery; Sela Pass; local craft center|April – October|3–4 days
Ziro|Ziro Valley|Arunachal Pradesh|Nature|Pine hills and valley culture|Explore the valley’s scenery and local culture with a knowledgeable guide, respecting community customs and seasonal events.|Talley Valley viewpoint; pine groves; local villages with permission|March – October|2–3 days
Gangtok|Gangtok, Sikkim|Sikkim|Family|A comfortable base in the mountains|Ride a cable car, visit monasteries and enjoy mountain viewpoints; check weather and permits for day trips.|MG Marg; Enchey Monastery; Gangtok Ropeway|March – June, October – December|2–3 days
Pelling|Pelling and Kanchenjunga views|Sikkim|Nature|Mountain vistas and forest bridges|Visit monasteries and waterfalls and walk across the scenic glass bridge; mountain views depend on weather.|Pemayangtse Monastery; Sky Walk; Kanchenjunga Falls|March – May, October – December|2 days
Kohima|Kohima and Naga heritage|Nagaland|Culture|Mountain town and living traditions|Learn about local history and Naga cultures through museums, markets and guided visits to nearby villages.|Kisama Heritage Village; Kohima War Cemetery; local markets|October – April|2 days
Imphal|Imphal, Manipur|Manipur|Culture|Markets, history and a floating lake|Visit the remarkable women-run market and explore nearby historic sites and Loktak Lake on a guided day trip.|Ima Keithel market; Kangla Fort; Loktak Lake|October – March|2 days
Leh|Leh and the Indus Valley|Ladakh|Adventure|Monasteries beneath vast mountain skies|Acclimatize slowly before day trips, then visit nearby monasteries and old-town landmarks with a local guide.|Leh Palace; Thiksey Monastery; Shanti Stupa|June – September|3–4 days
Pangong|Pangong Tso|Ladakh|Nature|A high-altitude lake of changing blues|Plan an overnight trip only after acclimatizing in Leh; weather, road access and permits can change.|Lake viewpoints; Chang La route; local homestay experience|June – September|1–2 days
Nubra|Nubra Valley|Ladakh|Adventure|Sand dunes between high mountains|Travel over a high pass after acclimatizing and discover monasteries, river valleys and the dunes near Hunder.|Diskit Monastery; Hunder dunes; Nubra river valley|June – September|2 days
Srinagar|Srinagar and Dal Lake|Jammu and Kashmir|Family|Gardens, houseboats and lake views|Take a shikara ride, explore Mughal gardens and enjoy a relaxed family stay on or beside Dal Lake.|Dal Lake shikara; Nishat Bagh; Shankaracharya Temple|April – October|2–3 days
Gulmarg|Gulmarg meadow and gondola|Jammu and Kashmir|Adventure|Alpine meadows and mountain air|Enjoy meadow walks in summer or snow activities in winter; check gondola operations and weather before visiting.|Gulmarg Gondola; Gulmarg meadow; St Mary’s Church|May – October, December – March|1–2 days
Pahalgam|Pahalgam, Kashmir Valley|Jammu and Kashmir|Nature|River walks and pine-covered valleys|Enjoy the Lidder River scenery and choose gentle walks or locally organized excursions suited to your group.|Lidder riverside; Betaab Valley; Aru Valley|April – October|2–3 days
Amritsar|Amritsar and the Golden Temple|Punjab|Spiritual|Hospitality, history and a shining shrine|Visit the Golden Temple respectfully, share a community meal and explore the Partition Museum.|Golden Temple; langar kitchen; Partition Museum|October – March|2 days
Delhi|Delhi, monuments and museums|Delhi|Family|A capital full of history and discovery|Balance landmark monuments with a children’s science museum, planetarium, gardens and easy metro journeys.|Humayun’s Tomb; National Rail Museum; National Science Centre|October – March|2–4 days
Agra|Agra and the Taj Mahal|Uttar Pradesh|Heritage|A world wonder best seen at sunrise|See the Taj Mahal early, explore the red sandstone fort and take a relaxed break in the garden across the river.|Taj Mahal; Agra Fort; Mehtab Bagh|October – March|2 days
Lucknow|Lucknow, food and architecture|Uttar Pradesh|Culture|Nawabi courtyards and celebrated cuisine|Explore grand historic buildings, museums and old-city markets, with family-friendly food stops along the way.|Bara Imambara; Rumi Darwaza; State Museum|October – March|2 days
Ayodhya|Ayodhya on the Sarayu|Uttar Pradesh|Spiritual|Riverfront traditions and temple visits|Walk the riverfront ghats and visit local temples, checking opening hours and visitor guidance before your trip.|Sarayu riverfront; Hanuman Garhi; local heritage walk|October – March|1–2 days
Khajuraho|Khajuraho temples|Madhya Pradesh|Heritage|Remarkable temples and stone sculpture|Explore the temple groups and museum to understand the artistry and history of this UNESCO-listed site.|Western Group of Temples; Eastern Group; Archaeological Museum|October – March|1–2 days
Kanha|Kanha National Park|Madhya Pradesh|Wildlife|Forest landscapes and guided safaris|Join a regulated safari with a naturalist and learn about central India’s forests and wildlife.|Jeep safari; nature interpretation; forest buffer villages|October – June|2–3 days
Bandhavgarh|Bandhavgarh National Park|Madhya Pradesh|Wildlife|A forest safari beneath an old fort|Explore forest zones with an authorized naturalist and learn about wildlife conservation in tiger country.|Guided jeep safari; Bandhavgarh Fort area; local nature guides|October – June|2–3 days
Ujjain|Ujjain and the Shipra River|Madhya Pradesh|Spiritual|A historic city of riverfront rituals|Visit Mahakaleshwar Temple and the Shipra ghats, planning ahead for busy festival days.|Mahakaleshwar Temple; Ram Ghat; observatory|October – March|1–2 days
Bhopal|Bhopal, lakes and museums|Madhya Pradesh|Family|A relaxed city break with great museums|Enjoy the Upper Lake, discover tribal art and visit the interactive science center with children.|Upper Lake; Tribal Museum; Regional Science Centre|October – March|2 days
Sanchi|Sanchi Buddhist monuments|Madhya Pradesh|Heritage|A peaceful hilltop of Buddhist history|Walk among ancient stupas and gateways and visit the museum to learn about the site’s long history.|Great Stupa; carved gateways; Archaeological Museum|October – March|1 day
Orchha|Orchha riverside palaces|Madhya Pradesh|Heritage|Palaces and cenotaphs beside the Betwa|Explore the quiet palace complex and riverside cenotaphs, then enjoy sunset over the Betwa River.|Orchha Fort; Chaturbhuj Temple; Betwa riverfront|October – March|1–2 days
Rishikesh|Rishikesh, river and foothills|Uttarakhand|Adventure|Yoga, river walks and outdoor activities|Choose a calm riverside stay or guided activities such as rafting, following local safety and seasonal advice.|Ganga aarti; Beatles Ashram; guided rafting|September – April|2–3 days
Nainital|Nainital lake town|Uttarakhand|Family|Boating and easy mountain views|Enjoy a family boat ride, visit the viewpoints and allow time for relaxed walks along the lake.|Naini Lake boating; Snow View ropeway; Eco Cave Gardens|March – June, September – November|2 days
Mussoorie|Mussoorie hill station|Uttarakhand|Family|A classic mountain-town getaway|Walk the promenade, visit waterfalls and take a short cable-car ride for a simple family holiday.|Gun Hill ropeway; Kempty Falls; Company Garden|March – June, September – November|2–3 days
Jim-Corbett|Jim Corbett National Park|Uttarakhand|Wildlife|Riverside forest and wildlife drives|Book authorized activities in advance and discover the forest with trained local guides.|Jeep safari; Corbett Museum; riverside nature walks|November – June|2–3 days
Haridwar|Haridwar and the Ganges|Uttarakhand|Spiritual|A riverside city of evening lights|Visit Har Ki Pauri respectfully and experience the evening aarti from designated public areas.|Har Ki Pauri; Mansa Devi ropeway; local bazaar|October – March|1–2 days
Manali|Manali, mountains and family fun|Himachal Pradesh|Family|Rivers, orchards and mountain outings|Choose gentle valley walks and family attractions, checking road and snow conditions for excursions beyond town.|Hadimba Temple; Vashisht hot springs; Solang Valley|March – June, October – February|2–4 days
Shimla|Shimla and the toy train|Himachal Pradesh|Family|Colonial-era walks and a mountain railway|Ride the UNESCO-listed toy train, stroll the Ridge and explore the pedestrian-friendly center.|Kalka–Shimla Railway; The Ridge; Jakhu Temple ropeway|March – June, September – November|2–3 days
Dharamshala|Dharamshala and McLeod Ganj|Himachal Pradesh|Culture|Mountain views and Tibetan culture|Visit monasteries and museums, explore local cafés and choose a gentle nature walk with a local guide.|Tsuglagkhang Complex; Norbulingka Institute; Bhagsu waterfall|March – June, September – November|2–3 days
Dalhousie|Dalhousie and Khajjiar|Himachal Pradesh|Nature|Pine walks and meadow scenery|Enjoy relaxed forest walks and day trips to Khajjiar, checking seasonal road conditions.|Khajjiar meadow; Dainkund Peak; colonial-era town walk|March – June, September – November|2 days
`;

const additionalDestinations = extraPlaceData.trim().split('\n').map((row, index) => {
  const [id, name, region, category, tag, description, highlights, bestTime, duration] = row.split('|');
  return {
    id,
    name,
    region,
    category,
    tag,
    description,
    highlights: highlights.split('; '),
    bestTime,
    duration,
    rating: (4.6 + (index % 4) * 0.1).toFixed(1),
    image: id === 'Ranthambore'
      ? 'https://loremflickr.com/1200/800/Ranthambore%20National%20Park%20tiger?lock=5'
      : `https://loremflickr.com/1200/800/${encodeURIComponent(`${name},${region},${tag},${category},India`)}?lock=${index + 1}`,
  };
});

const allDestinations = [...destinations, ...additionalDestinations];
const filters = ['All places', 'Heritage', 'Nature', 'Spiritual', 'Coast', 'Family', 'Film & Fun', 'Wildlife', 'Adventure', 'City', 'Culture'];

function App() {
  const [slide, setSlide] = useState(0);
  const [activeFilter, setActiveFilter] = useState('All places');
  const [query, setQuery] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [activeRegion, setActiveRegion] = useState('All regions');
  const [stateFilter, setStateFilter] = useState('All states');
  const [sortBy, setSortBy] = useState('recommended');
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [loginOpen, setLoginOpen] = useState(true);
  const [whiteBackground, setWhiteBackground] = useState(false);
  const toggleBackground = () => setWhiteBackground((current) => !current);

  useEffect(() => {
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  const toggleFavorite = (id) => {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const changeSlide = (direction) => setSlide((current) => (current + direction + slides.length) % slides.length);

  if (selectedPlace) {
    return <DestinationDetail place={selectedPlace} destinations={allDestinations} onSelectPlace={setSelectedPlace} onBack={() => setSelectedPlace(null)} onPlan={() => { setSelectedPlace(null); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }} whiteBackground={whiteBackground} onToggleBackground={toggleBackground} />;
  }
  if (loginOpen) return <Login onBack={() => setLoginOpen(false)} onSuccess={() => setLoginOpen(false)} whiteBackground={whiteBackground} onToggleBackground={toggleBackground} />;

  return (
    <div className={`site-shell${whiteBackground ? ' theme-white' : ' theme-dark'}`}>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Roam India home"><span className="brand-mark">r.</span><span>roam<span className="brand-light">india</span></span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#destinations">Destinations</a>
          <a href="#experiences">Experiences</a>
          <a href="#about">Our story</a>
        </nav>
        <div className="nav-actions"><button className="theme-toggle" type="button" onClick={toggleBackground} aria-pressed={whiteBackground} aria-label={`Switch to ${whiteBackground ? 'dark' : 'white'} background`}>{whiteBackground ? '◐ Dark' : '◯ White'}</button><button className="login-link" type="button" onClick={() => setLoginOpen(true)}>Log in</button><a className="nav-cta" href="#contact">Plan your trip <span aria-hidden="true">↗</span></a></div>
      </header>

      <main>
                <Hero slide={slide} slides={slides} onChangeSlide={changeSlide} />
        <IntroSection />
        <DestinationList
          destinations={allDestinations}
          filters={filters}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          query={query}
          onQueryChange={setQuery}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          showFavorites={showFavorites}
          onToggleShowFavorites={() => setShowFavorites((current) => !current)}
          activeRegion={activeRegion}
          onRegionChange={(region) => { setActiveRegion(region); setStateFilter('All states'); }}
          stateFilter={stateFilter}
          onStateChange={setStateFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onSelectPlace={setSelectedPlace}
          onReset={() => { setQuery(''); setActiveFilter('All places'); setShowFavorites(false); setActiveRegion('All regions'); setStateFilter('All states'); setSortBy('recommended'); }}
        />
        <ExperienceSection />
        <QuoteBand />
        <ContactForm />
      </main>
      <SiteFooter />


    </div>
  );
}

export default App;
