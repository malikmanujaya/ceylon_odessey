// Content for the guide. Every photo here was checked against its Unsplash
// location tag and by eye before it was captioned.

export type Rating = 0 | 1 | 2; // 0 = wet / closed, 1 = mixed, 2 = good

export type Photo = {
  src: string; // file name in /public/photos without extension
  w: number;
  h: number;
  alt: string;
  caption: string;
  credit: string;
  source: "Unsplash" | "Pexels";
};

export type Place = {
  id: string;
  num: string;
  name: string;
  local?: string;
  region: RegionId;
  lat: number;
  lon: number;
  // Jan..Dec
  months: Rating[];
  headline: string;
  body: string[];
  notes: { label: string; value: string }[];
  tip: string;
  photos: Photo[];
  video?: { src: string; poster: string; label: string; credit: string };
};

export type RegionId = "triangle" | "hills" | "south" | "east";

export const regions: { id: RegionId; numeral: string; name: string; line: string }[] = [
  {
    id: "triangle",
    numeral: "I",
    name: "The old capitals",
    line: "Dry-zone forest, rock fortresses and 2,000-year-old reservoirs in the north-central plains.",
  },
  {
    id: "hills",
    numeral: "II",
    name: "The hill country",
    line: "Tea estates from 600 to 2,200 metres, a sacred mountain and the slowest, best train ride on the island.",
  },
  {
    id: "south",
    numeral: "III",
    name: "The south",
    line: "A Dutch fort town, whale water off Mirissa and the leopard scrub of Yala.",
  },
  {
    id: "east",
    numeral: "IV",
    name: "The east coast",
    line: "When the south-west monsoon shuts the south, the east coast has its dry season.",
  },
];

const ph = (
  src: string,
  w: number,
  h: number,
  alt: string,
  caption: string,
  credit: string,
): Photo => ({ src, w, h, alt, caption, credit, source: "Unsplash" });

export const places: Place[] = [
  {
    id: "sigiriya",
    num: "01",
    name: "Sigiriya",
    local: "සීගිරිය",
    region: "triangle",
    lat: 7.957,
    lon: 80.76,
    months: [2, 2, 2, 2, 1, 2, 2, 2, 2, 1, 0, 1],
    headline: "A king's palace on top of a 180-metre rock",
    body: [
      "In the late 5th century King Kashyapa moved his court to the summit of this granite plug and built a palace, pools and gardens on top. The way up is about 1,200 steps: through the water gardens, past the painted women on the western face and the polished Mirror Wall, then between two enormous carved lion paws to the final iron stairway.",
      "Pidurangala, the rock 1.5 km to the north, is the cheaper and quieter climb. It takes 30–40 minutes and ends in a short boulder scramble, and it's the place to watch the sun come up over Sigiriya itself.",
    ],
    notes: [
      { label: "Best months", value: "Jan–Apr, Jun–Sep" },
      { label: "Give it", value: "3 hours for the rock, 1.5 for Pidurangala" },
      { label: "From the airport", value: "about 4 hours by road" },
      { label: "From Kandy", value: "2.5–3 hours" },
    ],
    tip: "Gates open at 7am. Be at the ticket office before then: by 9:30 the stairs queue and the rock radiates heat. There's no water on top.",
    photos: [
      ph("sigiriya-aerial", 1600, 1200, "Aerial view of Sigiriya rock with the palace terraces on its flat summit, surrounded by forest", "The summit terraces seen from the air. The palace foundations cover the whole top.", "Dylan Shaw"),
      ph("sigiriya-dawn", 1100, 1650, "Sigiriya rock silhouetted at dawn under pink clouds", "First light from Pidurangala, the rock next door.", "Elisa Kerschbaumer"),
      ph("sigiriya-path", 1600, 1068, "A straight sandy path through the water gardens leading to Sigiriya rock", "The axis of the water gardens points straight at the rock.", "Shashank Hudkar"),
    ],
    video: {
      src: "/video/sigiriya-summit.mp4",
      poster: "/video/sigiriya-summit.webp",
      label: "Drone footage of the Lion's Paw gate, the iron stairway up the rock face and the summit palace",
      credit: "7 Zelenskij / Pexels",
    },
  },
  {
    id: "dambulla",
    num: "02",
    name: "Dambulla",
    local: "දඹුල්ල",
    region: "triangle",
    lat: 7.856,
    lon: 80.649,
    months: [2, 2, 2, 2, 1, 2, 2, 2, 2, 1, 0, 1],
    headline: "Five caves and 153 Buddhas under one overhang",
    body: [
      "Monks have lived in these caves since the 1st century BC. Every surface inside is painted: about 2,100 square metres of murals, with seated and reclining Buddhas lined up beneath them.",
      "The large golden Buddha at the roadside belongs to a modern temple. The caves are a 20-minute climb up the rock behind it.",
    ],
    notes: [
      { label: "Best months", value: "Jan–Apr, Jun–Sep" },
      { label: "Give it", value: "1.5 hours" },
      { label: "From Sigiriya", value: "30 minutes" },
    ],
    tip: "Shoes come off at the top and the rock gets hot by midday. Bring socks. Shoulders and knees must be covered.",
    photos: [
      ph("dambulla-cave", 1600, 1280, "A long row of golden seated Buddha statues inside a dim, painted cave", "Cave II, the largest, is lit only through its doorway.", "Vedanth Ravi"),
    ],
  },
  {
    id: "polonnaruwa",
    num: "03",
    name: "Polonnaruwa",
    local: "පොළොන්නරුව",
    region: "triangle",
    lat: 7.94,
    lon: 81.0,
    months: [2, 2, 2, 2, 1, 2, 2, 2, 2, 1, 0, 1],
    headline: "The 12th-century capital, best seen by bicycle",
    body: [
      "Polonnaruwa became the capital after Anuradhapura was sacked in 1017. Its golden age came under Parakramabahu I (1153–1186), who also built the huge Parakrama Samudra reservoir that still waters the rice fields here.",
      "The ruins are spread along about 4 km, so hire a bicycle by the museum. Don't miss the Quadrangle, with its round Vatadage relic house, or Gal Vihara, where four Buddhas are carved from a single granite face. The reclining one is 14 metres long.",
    ],
    notes: [
      { label: "Best months", value: "Jan–Apr, Jun–Sep" },
      { label: "Give it", value: "half a day, from 7:30am" },
      { label: "From Sigiriya", value: "1 hour 15 minutes" },
      { label: "Nearby", value: "Minneriya elephant gathering, Aug–Sep" },
    ],
    tip: "Buy your ticket at the museum near the entrance, not at the site. Nobody sells them inside the ruins.",
    photos: [
      ph("polonnaruwa-gal-vihara", 1600, 1200, "The reclining Buddha of Gal Vihara carved into a granite rock face", "Gal Vihara. The reclining figure shows the Buddha's final passing.", "Secret Travel Guide"),
      ph("polonnaruwa-vatadage", 1600, 1280, "Stone steps with carved guardstones leading up to the ruined Vatadage at Polonnaruwa", "Steps up to the Vatadage, with carved guardstones on either side.", "Birendra Padmaperuma"),
      ph("polonnaruwa-buddha", 1600, 1064, "A weathered seated stone Buddha among brick ruins at Polonnaruwa", "A seated Buddha in the Quadrangle.", "Vlada"),
    ],
  },
  {
    id: "anuradhapura",
    num: "04",
    name: "Anuradhapura",
    local: "අනුරාධපුරය",
    region: "triangle",
    lat: 8.335,
    lon: 80.396,
    months: [2, 2, 2, 2, 1, 2, 2, 2, 2, 1, 0, 1],
    headline: "Thirteen centuries of kings, and a tree planted in 288 BC",
    body: [
      "This was the island's capital from the 4th century BC until 1017. The Sri Maha Bodhi grew from a cutting of the tree in India under which the Buddha reached enlightenment. It is the oldest human-planted tree with a recorded planting date.",
      "The great white dagobas such as Ruwanwelisaya are still active places of worship. Come in the late afternoon, when families dressed in white carry lotus flowers around them. Kuttam Pokuna, the twin bathing ponds, shows how well the old engineers moved water.",
    ],
    notes: [
      { label: "Best months", value: "Jan–Apr, Jun–Sep" },
      { label: "Give it", value: "a full day, or two half days" },
      { label: "From Sigiriya", value: "1.5–2 hours" },
      { label: "From Colombo", value: "about 5 hours by train" },
    ],
    tip: "Wear white or light colours, and carry socks. You'll walk barefoot on sun-hot stone between the shrines.",
    photos: [
      ph("anuradhapura-ruwanwelisaya", 1600, 1068, "The white dome of Ruwanwelisaya silhouetted against a purple sunset sky behind trees", "Ruwanwelisaya at dusk, framed by a rain tree.", "Chathura Anuradha Subasinghe"),
      ph("anuradhapura-kuttam-pokuna", 1600, 1068, "An ancient rectangular stone bathing pond with steps and carved pots", "Kuttam Pokuna, the twin ponds, fed by underground channels.", "Sajith Dhanapala"),
      ph("anuradhapura-dusk", 1100, 1650, "A distant dagoba spire on the horizon under an orange and purple sky", "The spire of Ruwanwelisaya on the evening skyline.", "Chathura Anuradha Subasinghe"),
    ],
  },
  {
    id: "kandy",
    num: "05",
    name: "Kandy",
    local: "මහනුවර",
    region: "hills",
    lat: 7.293,
    lon: 80.641,
    months: [2, 2, 2, 2, 1, 1, 1, 1, 1, 0, 0, 1],
    headline: "The last royal city and the Temple of the Tooth",
    body: [
      "Kandy held out against the Portuguese and the Dutch and only fell to the British in 1815. The Temple of the Sacred Tooth Relic, Sri Dalada Maligawa, sits beside the lake the last king dug in 1807. The relic itself stays in a gold casket. You come for the drumming, the crowds of offerings and the evening puja.",
      "For ten nights in July or August the Esala Perahera fills the streets with dancers, whip-crackers and caparisoned elephants. Rooms book out months ahead.",
    ],
    notes: [
      { label: "Best months", value: "Jan–Apr; Jul–Aug for the Perahera" },
      { label: "Give it", value: "1–2 nights" },
      { label: "From Colombo", value: "3 hours by road, 2.5–3 by train" },
      { label: "Puja times", value: "around 5:30am, 9:30am and 6:30pm" },
    ],
    tip: "Kandy's one-way system jams from 4pm to 7pm. Walk around the lake instead of taking a tuk-tuk, and go to the Peradeniya botanic garden in the morning.",
    photos: [
      ph("kandy-temple", 1100, 1650, "The octagonal pavilion of the Temple of the Tooth with Buddhist flags and its white wave-patterned wall", "The Pattirippuwa, the octagon, with Buddhist flags strung across it.", "Chathura Anuradha Subasinghe"),
      ph("kandy-lake", 1600, 1068, "Kandy Lake with the Queen's Bath pavilion and temple buildings on the far shore", "The Ulpange (Queen's Bath) on Kandy Lake.", "Polina Kocheva"),
      ph("kandy-octagon", 1100, 1650, "The white cloud-wall of the Temple of the Tooth leading to the octagon tower", "The Diya Ralla, the white 'cloud wall' that runs around the temple.", "Thilina Alagiyawanna"),
    ],
  },
  {
    id: "nuwara-eliya",
    num: "06",
    name: "Nuwara Eliya & tea country",
    local: "නුවරඑළිය",
    region: "hills",
    lat: 6.97,
    lon: 80.783,
    months: [2, 2, 2, 2, 1, 1, 1, 1, 1, 0, 0, 1],
    headline: "1,868 metres up, where Ceylon tea comes from",
    body: [
      "Commercial tea came to Sri Lanka in 1867 and now covers the hills from Kandy to Haputale. The pluckers, mostly Tamil women whose families came from South India in the 1800s, pick two leaves and a bud. Mackwoods Labookellie on the Kandy road and Pedro near town both run factory tours.",
      "The town still has its colonial relics: a red-brick Tudor-style post office from 1894, a racecourse and Gregory Lake. Nights in January drop to around 10°C. Horton Plains and its World's End drop are an hour south.",
    ],
    notes: [
      { label: "Best months", value: "Jan–Apr" },
      { label: "Avoid", value: "mid-April, when the holiday crowds arrive" },
      { label: "From Kandy", value: "about 3 hours by road" },
      { label: "Railway station", value: "Nanu Oya, 7 km below town" },
    ],
    tip: "Do Horton Plains early. The 9 km loop opens at 6am, and by 10am the cloud usually fills the view from World's End.",
    photos: [
      ph("tea-nuwara-eliya", 1600, 1182, "Rows of bright green tea bushes on a misty hillside with shade trees near Nuwara Eliya", "Tea under silver-oak shade trees outside Nuwara Eliya.", "Erik Esly"),
      ph("tea-pluckers", 1600, 982, "Aerial view of a tea field with pluckers carrying white sacks", "Pluckers working an estate from the air.", "Erik Esly"),
      ph("nuwara-eliya-post-office", 1600, 1042, "The red-brick Tudor-style post office in Nuwara Eliya", "The post office, open since 1894.", "Ranmali Kirinde"),
      ph("gerandi-ella-falls", 1100, 1184, "A tall waterfall pouring down a green cliff into a misty valley", "Gerandi Ella falls, in the Nuwara Eliya district.", "Thushal Madhushankha"),
    ],
    video: {
      src: "/video/tea-country.mp4",
      poster: "/video/tea-country.webp",
      label: "Drone footage over tea estates and a winding estate road in the hill country",
      credit: "Eslam Mohammed Abdelmaksoud / Pexels",
    },
  },
  {
    id: "adams-peak",
    num: "07",
    name: "Adam's Peak",
    local: "ශ්‍රී පාදය",
    region: "hills",
    lat: 6.809,
    lon: 80.499,
    months: [2, 2, 2, 2, 1, 0, 0, 0, 0, 0, 0, 2],
    headline: "A night climb to a footprint four religions claim",
    body: [
      "At the top of the 2,243-metre Sri Pada is a hollow in the rock. Buddhists say it is the Buddha's footprint, Hindus say Shiva's, and Muslims and Christians say Adam's. Pilgrims climb all night to reach it by dawn.",
      "From Dalhousie (Nallathanni) it's about 5,500 steps and 3–4 hours up. In season the path is lit and teashops stay open all the way. At sunrise the peak casts a sharp triangular shadow across the clouds to the west.",
    ],
    notes: [
      { label: "Season", value: "December full moon to Vesak in May" },
      { label: "Start walking", value: "2–2:30am for a 6:15 sunrise" },
      { label: "From Hatton", value: "1 hour by tuk-tuk or bus" },
      { label: "Avoid", value: "weekends and poya (full-moon) days" },
    ],
    tip: "Out of season the lights are off, the shops are shut and the summit is usually in cloud. Climb between December and May or not at all.",
    photos: [
      ph("adams-peak", 1600, 1064, "The pointed green summit of Adam's Peak with cloud rising off its flank", "Sri Pada from the north, with the summit shrine just visible.", "Vlada"),
      ph("adams-peak-sunrise", 1600, 1200, "Buddhist prayer flags over hazy ridges and a reservoir at sunrise, seen from the summit of Adam's Peak", "Sunrise from the top, over the Maskeliya reservoir.", "Chamika Jayasri"),
      ph("adams-peak-steps", 1100, 1592, "Pilgrims climbing stone steps under strings of prayer flags towards forested mountains", "The lower steps, strung with prayer flags.", "Egle Sidaraviciute"),
    ],
  },
  {
    id: "ella",
    num: "08",
    name: "Ella",
    local: "ඇල්ල",
    region: "hills",
    lat: 6.867,
    lon: 81.046,
    months: [2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 0, 1],
    headline: "A gap in the hills, a viaduct and two good walks",
    body: [
      "Ella sits at about 1,040 metres, in a pass where the hills drop away to the southern plains. The Nine Arch Bridge at Demodara, finished in 1921, is built of stone, brick and cement with no steel. It's a 25-minute walk from town along the tracks.",
      "Little Adam's Peak takes 45 minutes each way and is easy. Ella Rock takes 3–4 hours there and back and is steeper. Start it early and follow the railway line out of town.",
    ],
    notes: [
      { label: "Best months", value: "Jan–Apr; drier than Nuwara Eliya most of the year" },
      { label: "From Kandy", value: "about 7 hours by train" },
      { label: "To Yala (Tissa)", value: "2 hours by road" },
      { label: "To Arugam Bay", value: "3 hours by road" },
    ],
    tip: "Ask at Ella station when the next trains are due, then walk to the bridge 20 minutes before. Mornings are clearer and much less crowded.",
    photos: [
      ph("ella-nine-arch", 1600, 1000, "A blue train crossing the Nine Arch Bridge surrounded by jungle", "The Nine Arch Bridge at Demodara, with a Kandy-bound train.", "Hendrik Cornelissen"),
      ph("ella-nine-arch-morning", 1100, 1650, "The curving Nine Arch Bridge in soft early-morning light with forested hills behind", "Early morning, before the crowds.", "Robin Grevers"),
      ph("ella-little-adams", 1600, 1068, "View from Little Adam's Peak over green ridges and a valley", "The view from Little Adam's Peak.", "Tom Nicholson"),
      ph("ella-train-door", 1600, 1068, "A traveller leaning from the open door of a blue train passing tea estates near Ella", "The open doors of the hill-country trains.", "Matt Dany"),
    ],
  },
  {
    id: "galle",
    num: "09",
    name: "Galle Fort",
    local: "ගාල්ල",
    region: "south",
    lat: 6.026,
    lon: 80.217,
    months: [2, 2, 2, 2, 0, 0, 1, 1, 1, 0, 1, 2],
    headline: "A walled Dutch town still lived in",
    body: [
      "The Portuguese built the first fort here in 1588, and the Dutch rebuilt it in granite and coral from 1663. Inside the walls is a grid of streets with churches, a mosque, merchants' houses and a lighthouse from 1939. The fort has been a UNESCO site since 1988, and people still live in it.",
      "Walk the full loop of the ramparts in the late afternoon. At Flag Rock bastion, local divers jump into the sea for tips, and the walls fill up at sunset.",
    ],
    notes: [
      { label: "Best months", value: "Dec–Apr" },
      { label: "Give it", value: "1 night inside the walls" },
      { label: "From Colombo", value: "1.5–2 hours on the expressway; 2.5 by coast train" },
      { label: "To Mirissa", value: "45 minutes" },
    ],
    tip: "Stay inside the fort, not in the new town. After the day-trippers leave around 5pm, the streets go quiet.",
    photos: [
      ph("galle-ramparts", 1600, 1068, "The grassy ramparts of Galle Fort with the clock tower and people sitting on the walls", "The ramparts by the clock tower, late afternoon.", "Thilina Alagiyawanna"),
      ph("galle-lighthouse", 1600, 1068, "Galle lighthouse and the white Meeran mosque on the sea wall", "The lighthouse and the Meeran Jumma mosque.", "Rahul Singh Bhadoriya"),
      ph("galle-clock-tower", 1100, 1650, "The stone clock tower of Galle Fort rising above old terracotta roofs", "The clock tower over the main gate, built in 1883.", "Polina Kneis"),
    ],
    video: {
      src: "/video/galle-fort.mp4",
      poster: "/video/galle-fort.webp",
      label: "Drone footage rising over the stone walls of Galle Fort towards the clock tower",
      credit: "Eslam Mohammed Abdelmaksoud / Pexels",
    },
  },
  {
    id: "mirissa",
    num: "10",
    name: "Mirissa & the south coast",
    local: "මිරිස්ස",
    region: "south",
    lat: 5.946,
    lon: 80.459,
    months: [2, 2, 2, 2, 0, 0, 1, 1, 1, 0, 1, 2],
    headline: "Blue whales from December, palm-lined coves all season",
    body: [
      "The continental shelf here is narrow, so deep water comes close to shore. From December to April blue whales and spinner dolphins feed a few hours out. Boats leave around 6:30am and are back by midday.",
      "Ahangama and Koggala, 20 minutes west, are where you'll see stilt fishermen. Many now pose for photographs and ask for a tip, so if you want to see real fishing, go at dawn. Weligama, next door, has the gentlest beginner surf on the coast.",
    ],
    notes: [
      { label: "Whale season", value: "Dec–Apr" },
      { label: "Beach season", value: "Nov–Apr; rough seas May–Sep" },
      { label: "From Galle", value: "45 minutes" },
      { label: "To Tissa (Yala)", value: "about 2 hours" },
    ],
    tip: "Take a seasickness tablet an hour before the whale boat leaves. Choose an operator who keeps its distance and doesn't chase pods.",
    photos: [
      ph("mirissa-coconut-hill", 1600, 1200, "Tall coconut palms on a red-earth headland above a turquoise bay at Mirissa", "Coconut Tree Hill, at the east end of Mirissa beach.", "Dinuka Lankaloka"),
      ph("stilt-fishermen", 1600, 1068, "Stilt fishermen perched on wooden poles in shallow water off a palm-lined beach", "Stilt fishermen on the south coast.", "Daniel Klein"),
      ph("mirissa-bay", 1600, 1200, "Aerial view of the curving bay at Mirissa with palms and the headland", "Mirissa bay and headland from above.", "Sarmat Batagov"),
    ],
    video: {
      src: "/video/mirissa.mp4",
      poster: "/video/mirissa.webp",
      label: "Drone footage of surf rolling into the sandy bay at Mirissa",
      credit: "Malik Cil / Pexels",
    },
  },
  {
    id: "yala",
    num: "11",
    name: "Yala & Udawalawe",
    local: "යාල",
    region: "south",
    lat: 6.42,
    lon: 81.4,
    months: [2, 2, 2, 2, 2, 2, 2, 2, 0, 1, 1, 2],
    headline: "Leopards in the scrub, elephants on the plains",
    body: [
      "Block 1 of Yala has one of the highest densities of leopards anywhere. The dry scrub, rock outcrops and lagoons also hold sloth bears, elephants, crocodiles and painted storks. Jeeps queue at the gate from 5:30am.",
      "Udawalawe, 1.5 hours inland, is more open grassland, and you'll almost certainly see elephants there. Its Elephant Transit Home raises orphaned calves for release, and you can watch the feeds from a platform.",
    ],
    notes: [
      { label: "Best months", value: "Feb–Jul" },
      { label: "Closed", value: "Yala usually closes for part of Sep–Oct" },
      { label: "Stay in", value: "Tissamaharama or Kirinda" },
      { label: "Safari", value: "5:30–10am or 2:30–6pm" },
    ],
    tip: "Book a half-day, not a full day: the middle hours are hot and the animals hide. Ask your driver to stay out of the crowd of jeeps around a leopard.",
    photos: [
      ph("yala-leopard", 1600, 1068, "A Sri Lankan leopard walking across dry ground in Yala National Park", "A Sri Lankan leopard in Yala.", "Geoff Brooks"),
      ph("yala-elephants", 1600, 1068, "Two wild elephants feeding among trees in Yala National Park", "Elephants in the Yala scrub.", "Silver Ringvee"),
      ph("udawalawe-elephants", 1600, 1068, "A herd of elephants wading through water at Udawalawe National Park", "A herd at the reservoir edge, Udawalawe.", "Shyaman Prasad"),
    ],
  },
  {
    id: "arugam-bay",
    num: "12",
    name: "Arugam Bay",
    region: "east",
    lat: 6.84,
    lon: 81.836,
    months: [0, 0, 1, 2, 2, 2, 2, 2, 2, 1, 0, 0],
    headline: "A right-hand point break and a fishing village",
    body: [
      "Arugam Bay's surf season runs from April to October, the opposite of the south coast. Main Point is a long right-hander for experienced surfers. Whiskey Point and Peanut Farm are gentler and better for beginners.",
      "Outside the surf, the place is a working fishing village. The outrigger canoes come in mid-morning. Kumana National Park and the Pottuvil lagoon mangroves are both within half an hour.",
    ],
    notes: [
      { label: "Best months", value: "May–Sep" },
      { label: "Quiet season", value: "Nov–Feb; many places close" },
      { label: "From Ella", value: "3 hours" },
      { label: "From Colombo", value: "7–8 hours" },
    ],
    tip: "Elephants cross the Pottuvil–Panama road at dusk. Don't ride a scooter on it after dark.",
    photos: [
      ph("arugam-boats", 1600, 1200, "Aerial view of rows of colourful fishing boats pulled up on the sand at Arugam Bay", "Fishing boats on the beach, Arugam Bay.", "Tomáš Malík"),
      ph("arugam-beach", 1100, 1728, "Palm trees, beach huts and people on the sand at Arugam Bay in golden light", "The main beach in the evening.", "Djordje Djordjevic"),
      ph("arugam-shore", 1600, 900, "Aerial view of fishermen's boats coming back to the shore at Arugam Bay", "Boats coming in with the catch.", "Etienne Boulanger"),
    ],
  },
];

export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const monthsLong = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// A sentence per month for the map readout.
export const monthNotes: string[] = [
  "South coast and hills at their best. The east coast is wet and quiet.",
  "The driest, busiest month in the south and the hills. Whales are off Mirissa.",
  "Still dry in the south-west. Hot afternoons in the old capitals.",
  "The last good month for the south. The Sinhala and Tamil New Year fills the hills mid-month.",
  "The south-west monsoon arrives. Head for the Cultural Triangle and the east.",
  "Rough seas in the south. Arugam Bay's surf season is in full swing.",
  "East coast and the old capitals are dry. Perahera season in Kandy starts.",
  "Peak month in the east. Elephants gather at Minneriya near Polonnaruwa.",
  "East still good. Yala usually closes for its dry-season break.",
  "Inter-monsoon month: short, heavy afternoon storms almost everywhere.",
  "The wettest month overall. Rain on both coasts; the hills are often in cloud.",
  "The south dries out and Adam's Peak season opens on the December full moon.",
];

export type RouteStop = { day: string; place: string; leg?: string; note: string };
export type Route = { id: string; title: string; length: string; when: string; summary: string; stops: RouteStop[] };

export const routes: Route[] = [
  {
    id: "classic",
    title: "The classic loop",
    length: "10 days",
    when: "Dec–Apr",
    summary: "Ancient cities first, then up into the hills by train, then down to the south coast to finish.",
    stops: [
      { day: "1", place: "Airport → Sigiriya", leg: "4 h by road", note: "Arrive, drive north, sleep near the rock." },
      { day: "2", place: "Sigiriya & Pidurangala", note: "Pidurangala at sunrise, Sigiriya after breakfast." },
      { day: "3", place: "Polonnaruwa", leg: "1 h 15", note: "Bicycle the ruins; evening jeep at Minneriya or Kaudulla." },
      { day: "4", place: "Dambulla → Kandy", leg: "2.5 h", note: "Caves in the morning, Temple of the Tooth at the 6:30pm puja." },
      { day: "5", place: "Kandy → Ella", leg: "≈7 h by train", note: "Morning train through Nanu Oya and Haputale. Sit on the right." },
      { day: "6", place: "Ella", note: "Little Adam's Peak at dawn, Nine Arch Bridge for a train." },
      { day: "7", place: "Ella → Yala", leg: "2 h", note: "Afternoon safari from Tissamaharama." },
      { day: "8", place: "Yala → Mirissa", leg: "2 h", note: "Morning safari, then the coast." },
      { day: "9", place: "Mirissa", note: "Whale boat at 6:30am, Coconut Tree Hill at sunset." },
      { day: "10", place: "Galle → Airport", leg: "45 min + 2.5 h", note: "Walk the ramparts, then up the expressway." },
    ],
  },
  {
    id: "east",
    title: "Monsoon dodger",
    length: "12 days",
    when: "May–Sep",
    summary: "While the south-west coast is stormy, go up the middle and finish on the dry east side.",
    stops: [
      { day: "1–2", place: "Airport → Anuradhapura", leg: "4.5 h", note: "Dagobas at dusk; the Bodhi tree early the next morning." },
      { day: "3–4", place: "Sigiriya & Polonnaruwa", leg: "1.5–2 h", note: "August–September: the elephant gathering at Minneriya." },
      { day: "5–6", place: "Kandy", leg: "2.5–3 h", note: "If your dates line up, see the Esala Perahera." },
      { day: "7–8", place: "Nuwara Eliya", leg: "3 h", note: "Tea factory, Horton Plains at 6am." },
      { day: "9", place: "Nanu Oya → Ella", leg: "≈3 h by train", note: "The most scenic stretch of the line." },
      { day: "10–12", place: "Ella → Arugam Bay", leg: "3 h", note: "Surf lessons at Whiskey Point, lagoon trip at Pottuvil." },
    ],
  },
  {
    id: "short",
    title: "One week, no rushing",
    length: "7 days",
    when: "Jan–Apr",
    summary: "Hills and coast only. Fewer stops, and more nights in each.",
    stops: [
      { day: "1–2", place: "Airport → Kandy", leg: "3 h", note: "Recover by the lake; Peradeniya gardens." },
      { day: "3", place: "Kandy → Ella", leg: "≈7 h by train", note: "Book reserved second class a few weeks ahead." },
      { day: "4", place: "Ella", note: "Ella Rock early, then a long lunch." },
      { day: "5–6", place: "Ella → Mirissa", leg: "4 h", note: "Two nights on the coast; one whale trip." },
      { day: "7", place: "Galle → Airport", leg: "3 h total", note: "Afternoon in the fort before an evening flight." },
    ],
  },
];

export const ledger: { from: string; to: string; time: string; how: string }[] = [
  { from: "Airport (BIA)", to: "Sigiriya", time: "4 h", how: "car" },
  { from: "Airport (BIA)", to: "Kandy", time: "3 h", how: "car" },
  { from: "Airport (BIA)", to: "Galle", time: "2–2.5 h", how: "expressway" },
  { from: "Sigiriya", to: "Polonnaruwa", time: "1 h 15", how: "car" },
  { from: "Sigiriya", to: "Anuradhapura", time: "1.5–2 h", how: "car" },
  { from: "Sigiriya", to: "Kandy", time: "2.5–3 h", how: "car" },
  { from: "Kandy", to: "Nuwara Eliya", time: "3 h", how: "car" },
  { from: "Kandy", to: "Ella", time: "≈7 h", how: "train" },
  { from: "Nanu Oya", to: "Ella", time: "≈3 h", how: "train" },
  { from: "Ella", to: "Tissamaharama", time: "2 h", how: "car" },
  { from: "Ella", to: "Arugam Bay", time: "3 h", how: "car" },
  { from: "Tissamaharama", to: "Mirissa", time: "2 h", how: "car" },
  { from: "Mirissa", to: "Galle", time: "45 min", how: "car" },
  { from: "Colombo Fort", to: "Galle", time: "2.5 h", how: "coast train" },
];

export const credits = {
  videos: [
    { what: "Sigiriya summit terraces (opening film)", who: "7 Zelenskij", source: "Pexels" },
    { what: "Sigiriya, Lion's Paw to summit", who: "7 Zelenskij", source: "Pexels" },
    { what: "Train on the Nine Arch Bridge", who: "Eslam Mohammed Abdelmaksoud", source: "Pexels" },
    { what: "Tea country", who: "Eslam Mohammed Abdelmaksoud", source: "Pexels" },
    { what: "Galle Fort", who: "Eslam Mohammed Abdelmaksoud", source: "Pexels" },
    { what: "Mirissa", who: "Malik Cil", source: "Pexels" },
  ],
};
