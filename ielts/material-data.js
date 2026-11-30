"use strict";

const IELTS_READING = [
  {
    title: "1. The city's library of things",
    minutes: 18,
    judgments: ["True", "False", "Not Given"],
    instruction: "Questions 1–6: choose True, False or Not Given. Questions 7–13: write ONE WORD OR A NUMBER from the passage.",
    source: [
      "A. When the Northbank library opened its tool-lending room, its project team assumed that power tools would attract most borrowers. During the first three months, however, sewing machines were requested more often than drills. Several members said they needed a machine only occasionally, usually to repair uniforms or curtains. The programme lent items at no charge to library cardholders. Borrowers could keep most items for seven days, while carpet cleaners were limited to three days because the library owned so few.",
      "B. Preparing the stock took longer than buying it. A repair technician examined each donated item before it could be lent. Some donations were rejected because no replacement parts were available. Accepted items received printed instruction cards and a label showing their previous service date. At first, staff gave borrowers a printed safety checklist. After seeing that users often overlooked it, the library made a short induction compulsory for electric saws, though it kept the printed checklist for all other tools.",
      "C. The team originally used an online reservation system alone. Access improved when patrons were allowed to reserve at the desk or by telephone. The programme did not abolish online bookings. It introduced a waiting list that could be reviewed weekly so that nobody had to call each day about a popular item. Staff noticed that weekend demand for garden equipment changed with the weather, while requests for kitchen equipment were steadier throughout the month.",
      "D. In its second year, the library introduced neighbourhood collection points. An electric van delivered reservation boxes to two community centres on Wednesdays. The main branch continued to handle all repairs because its workbench and testing equipment were already in place. Items returned to a community centre were held there until the van collected them. The arrangement saved some borrowers a lengthy trip, but staff cautioned that an item returned on Thursday might not be available again until the following week.",
      "E. Evaluating the project proved difficult. Borrowers could indicate whether a loan had saved them from buying an item, but the library could not check the accuracy of every response. A sample of households also reported lending privately to friends after meeting them at repair workshops. The library decided to report two separate figures: loans actually completed and purchases that borrowers thought they had avoided. Its next report will include the proportion of items returned with minor damage so that the council can estimate the ongoing cost of repairs."
    ],
    questions: [
      ["The project team expected power tools to be the most popular items initially.", "True", "A says the team assumed power tools would attract most borrowers."],
      ["At launch, cardholders had to pay to borrow a sewing machine.", "False", "A says the programme lent items at no charge to cardholders."],
      ["The library bought its carpet cleaners from a local business.", "Not Given", "A explains why the loan was short. It does not name a supplier."],
      ["All donated items became part of the collection.", "False", "B says some donations were rejected."],
      ["The online reservation option was removed.", "False", "C explicitly says online bookings were retained."],
      ["The electric van was cheaper to operate than a diesel van.", "Not Given", "D identifies the van as electric without comparing costs."],
      ["The standard loan period was ______ days.", ["seven", "7"], "A gives seven days for most items."],
      ["Donations were rejected when replacement ______ were unavailable.", "parts", "B gives unavailable parts as the reason in some cases."],
      ["Borrowers of electric saws had to attend an ______.", "induction", "B describes the new requirement for saws."],
      ["People could also book using the ______.", "telephone", "C lists the desk and telephone as alternatives."],
      ["The van visited the centres on ______.", "Wednesdays", "D sets the delivery day."],
      ["All ______ were still carried out at the main branch.", "repairs", "D explains why the workbench stayed central."],
      ["The new report will track returns with minor ______.", "damage", "E links this measure to future repair costs."]
    ]
  },
  {
    title: "2. Cooling streets without moving the heat",
    minutes: 20,
    paragraphChoices: ["A", "B", "C", "D", "E"],
    instruction: "Questions 14–18: match each statement to paragraph A–E. Questions 19–22: write ONE WORD from the passage. Questions 23–26: select one answer.",
    source: [
      "A. A street can be several degrees warmer than a nearby park, even when both are measured at the same hour. The difference is often attributed to dark surfaces, but urban heat also depends on how quickly buildings release heat overnight and whether air can move between them. A reflective surface can reduce its own temperature in daylight while sending additional radiation towards a pedestrian or a neighbouring wall. This is why some researchers distinguish the temperature of a pavement from the heat a person experiences while walking over it.",
      "B. A trial in the fictional city of Elmside compared three streets with similar building heights. One kept its original asphalt. The second received a pale coating, and the third received temporary fabric shades above its busiest footpath. Sensors measured surface temperatures and air temperatures. Volunteers also pushed identical carts carrying instruments that measured radiation at shoulder height. The carts passed the same points in the morning, at midday and late in the evening. Researchers excluded rainy days so that wet surfaces would not distort the comparison.",
      "C. The painted street had the coolest midday surface, but its improvement at walking height was modest. The shaded footpath sometimes had a warmer underlying surface than the painted one, yet it exposed pedestrians to less radiation. After sunset, the gap between the two modified streets narrowed considerably. Researchers declined to draw conclusions for winter because the trial took place during one summer. They also noted that the fabric screens covered only a small area, so their result could not be treated as proof that a whole city would cool by the same amount.",
      "D. The project examined consequences for street users. The pale coating was inexpensive to apply, although it needed cleaning because dirt reduced its reflectivity. The temporary screens were easier to move, but supporting frames took up room on narrow footpaths. One shop owner pointed out that a frame near the entrance could obstruct deliveries. A street maintenance team then tested smaller screens beside a bus shelter, leaving shop entrances and vehicle access clear. By holding sessions with different street users, the project identified obstacles that the temperature measurements alone would not have shown.",
      "E. Researchers proposed a simple way to choose between measures. First, identify the hours when residents face the greatest exposure. Next, distinguish between people waiting in one place and people travelling along a route. A bus stop may benefit from a small shaded area, while a long walking route may require shade at intervals. They also recommended keeping separate records of pedestrian comfort, energy costs and maintenance. Using a single average would make it harder to see whether the improvement came with a new burden elsewhere."
    ],
    questions: [
      ["A limitation involving the season in which observations were made.", "C", "C says the summer trial did not support conclusions about winter."],
      ["A distinction between a personal sensation and the temperature of a material.", "A", "A contrasts pavement temperature with heat experienced by a pedestrian."],
      ["A potential conflict between cooling equipment and shop access.", "D", "D describes a frame that could obstruct deliveries."],
      ["A suggested sequence for selecting an intervention.", "E", "E begins with exposure hours and then separates waiting from walking."],
      ["A condition that caused some days to be left out of the comparison.", "B", "B says rainy days were excluded."],
      ["Carts measured radiation at ______ height.", "shoulder", "B describes cart-mounted measurements at shoulder height."],
      ["The reflective coating needed regular ______.", "cleaning", "D says dirt reduced reflectivity."],
      ["The team later tried smaller screens beside a bus ______.", "shelter", "D describes the revised test location."],
      ["A long walking route may require shade at ______.", "intervals", "E recommends shade at intervals for moving pedestrians."],
      ["Why was the original asphalt street retained in the trial?", "To provide a comparison point", "An untreated street gives a reference against which the two changes can be compared.", ["To test three new coatings", "To provide a comparison point", "To avoid measuring radiation", "To give volunteers a shorter route"]],
      ["Which outcome was observed at midday?", "Paint lowered surface temperature most", "C says the painted street had the coolest midday surface.", ["The asphalt was coolest", "All changes worked equally well", "Paint lowered surface temperature most", "Screens made no difference at walking height"]],
      ["What is the main purpose of paragraph D?", "To describe practical constraints identified with users", "D uses maintenance and delivery examples to show constraints outside temperature readings.", ["To compare winter results", "To describe practical constraints identified with users", "To show that deliveries were cancelled", "To reject all shade measures"]],
      ["Why are separate records recommended?", "They make trade-offs easier to detect", "E warns that a single average can hide a new burden elsewhere.", ["They make trade-offs easier to detect", "They remove the need for volunteers", "They ensure the same measure works everywhere", "They simplify the technical equipment"]]
    ]
  },
  {
    title: "3. What repaired objects can tell us",
    minutes: 22,
    judgments: ["Yes", "No", "Not Given"],
    paragraphChoices: ["A", "B", "C", "D", "E", "F"],
    instruction: "Questions 27–32: choose Yes, No or Not Given about the writer's claims. Questions 33–36: match each finding to paragraph A–F. Questions 37–40: select one answer.",
    source: [
      "A. A museum collecting household objects often faces a choice about whether to display an item as it looked when new or as it looked at the end of its working life. Repair marks complicate the choice. A handle secured with a mismatched screw may look untidy, yet it can tell us something about access to parts and the skills available to an owner. Treating every repair mark as damage would make that evidence less visible. The value of a mark, however, depends on recording it carefully and resisting the temptation to tell stories the evidence cannot support.",
      "B. In one collection of kettles, conservators found handles joined with wire. Accounts from owners suggested at least two explanations. Some used wire because original fittings were hard to obtain. Others said that a wire loop was easier to adjust if a handle became loose. The apparent similarity of the repairs did not establish a common cause. In three cases, the museum had invoices showing that the replacements were installed by professional repairers. In the rest, staff recorded who might have made the repair without assigning a maker.",
      "C. A later study compared objects gathered through public appeals with objects acquired directly from repair shops. The first group contained more personalised fixes, while the second contained more generic replacements. This could reflect different working methods. It could also reflect selection bias: people may remember a conspicuous home repair and offer it to a museum, while leaving routinely repaired objects in cupboards. The balance within the collection therefore says as much about how objects were selected as about how they were repaired.",
      "D. Conservation decisions can affect the evidence before a researcher sees it. A corroded wire might have to be removed to protect the metal beneath. An alternative is to record its size, location and material first, then store it separately. Photographs capture how a repair looked in place, but an image rarely records how firmly a component was attached. In an experimental project, researchers combined photographs with written condition reports and sample measurements. Their method made it possible to distinguish a loosely fitted wire from a tightly wound one without keeping the kettle permanently assembled.",
      "E. Visitors sometimes assume every visible fix was made out of necessity. A survey at one exhibition asked what information would change their interpretation. Participants mentioned access to spare parts, the repairer's skill, the owner's taste and the original price. The responses encouraged the museum to put more than one explanation on some labels. When an interview established a reason, the label named the evidence. When several explanations remained plausible, the label said so. That approach invited visitors to reach their own conclusions without giving each possibility equal weight.",
      "F. The writer argues that repair is best understood through comparisons between objects, records and testimony. A trace can establish that some work took place, but it rarely reveals a single motive on its own. Museum records should retain uncertainty and state how an interpretation was reached. The same principle applies when an object is undamaged: a lack of visible repairs does not show that it was never altered. A careful collection tells us which claims are supported, which are plausible and which remain open."
    ],
    questions: [
      ["Repair traces can preserve useful historical evidence.", "Yes", "A describes what a mismatched screw can show."],
      ["Repairs that look alike necessarily have the same cause.", "No", "B gives different explanations and explicitly rejects a common cause inference."],
      ["Public appeals cost the museum less than collecting from shops.", "Not Given", "C compares collection contents without discussing budgets."],
      ["Photographs usually reveal the firmness of a connection on their own.", "No", "D says images rarely capture firmness."],
      ["Labels should give every plausible explanation the same weight.", "No", "E supports multiple interpretations without treating all as equally likely."],
      ["Objects in the exhibition came from a single city.", "Not Given", "E mentions a survey without naming where the display items originated."],
      ["Some repairers could be identified using invoices.", "B", "B describes three cases with professional repair invoices."],
      ["Displays explained the certainty behind different interpretations.", "E", "E explains how staff made evidence and uncertainty visible on labels."],
      ["The collection method could change the apparent pattern of repairs.", "C", "C explains the effect of selection bias."],
      ["A method combined several kinds of conservation records.", "D", "D names photographs, condition reports and measurements."],
      ["Why might conservators remove a wire?", "To preserve the material under it", "D names protection of the underlying metal.", ["To improve the kettle's price", "To copy the wire for a visitor", "To preserve the material under it", "To determine who fitted it"]],
      ["What might explain the greater number of personalised fixes in publicly donated items?", "Unusual repairs were more likely to be remembered", "C suggests memorable repairs were more likely to be offered.", ["Shop repairs were better documented", "Households owned more tools", "The oldest objects had been excluded", "Unusual repairs were more likely to be remembered"]],
      ["What does the writer say about an apparently undamaged object?", "It may still have been altered", "F states that a lack of visible marks cannot establish that the item was never altered.", ["It should stay out of a collection", "It may still have been altered", "Its repairer can usually be identified", "It offers more evidence of motive"]],
      ["Which title best captures the passage?", "Reading repair evidence with care", "The passage weighs what repair marks can establish and how other evidence supports interpretation.", ["Why museums should restore every object", "Choosing the right tools for home repair", "Reading repair evidence with care", "How professional repairs replaced domestic skills"]]
    ]
  }
];

const IELTS_LISTENING = [
  {
    title: "1. Reserving a workspace",
    audio: "audio/workshop.mp3",
    instruction: "Questions 1–10: complete the booking notes. Write ONE WORD OR A NUMBER for each answer.",
    source: [
      ["Host", "Good morning. Westbank Community Workshop. How can I help?"],
      ["Visitor", "I'd like to book a workbench next week. I'm making a shelf, so I only need the general woodworking room."],
      ["Host", "We have one space on Tuesday at six and two places on Thursday. The early Thursday session is popular, but there's a bench free later."],
      ["Visitor", "Thursday is perfect. Could I take that later place?"],
      ["Host", "Certainly. The six o'clock session is full, but yours begins at seven. Can I take your name?"],
      ["Visitor", "Jamie Palmer. Palmer is P, A, L, M, E, R."],
      ["Host", "Thanks. A half-day bench used to cost nine pounds. It's twelve pounds now, including use of our hand tools."],
      ["Visitor", "Is there anything that I need to bring from home?"],
      ["Host", "We supply goggles. You'll need your own apron as we ran out of the loan ones. Please wear closed shoes. There's a locker by reception, so you can store a coat or bag there."],
      ["Visitor", "Will I need to collect any wood somewhere else first?"],
      ["Host", "Yes. The workshop shop won't be open that evening. If you buy wood in town, ask for pine. It's suitable for the shelf. Bring your measurements as there isn't a cutting service in the evening."],
      ["Visitor", "How do I find you from the station?"],
      ["Host", "The entrance on Hill Road is closed. Use the entrance in Green Lane. That's Green, like the colour. Look for a sign beside the bicycle racks. If you're driving, leave extra time to park."],
      ["Visitor", "What happens if I've never used the room before?"],
      ["Host", "All new visitors get a short safety induction. Our volunteer will meet you at reception, then take you into the room. I had pencilled in bench eight, but it is being repaired, so your bench will be number six."],
      ["Visitor", "Can I pay when I arrive?"],
      ["Host", "We don't take cash in the evening. You can pay by card. If you need to cancel, give us at least twenty-four hours' notice. I'll send a confirmation later today."]
    ],
    questions: [
      ["Day booked: ______.", "Thursday", "Tuesday was offered, but Jamie chooses Thursday."],
      ["Session starts at ______ o'clock.", ["7", "seven"], "The full session starts at six. Jamie's starts at seven."],
      ["Booking surname: ______.", "Palmer", "Jamie spells P-A-L-M-E-R."],
      ["Current price: £______.", ["12", "twelve"], "Nine pounds is the old price."],
      ["Bring your own ______.", "apron", "The workshop supplies goggles but has run out of spare aprons."],
      ["Recommended type of wood: ______.", "pine", "Pine is recommended for the shelf."],
      ["Use the entrance on ______ Lane.", "Green", "Hill Road is closed."],
      ["Meet the volunteer at ______.", "reception", "Reception is the meeting point before the induction."],
      ["Assigned bench number: ______.", ["6", "six"], "Number eight is being repaired."],
      ["Pay by ______ on arrival.", "card", "Cash is unavailable in the evening."]
    ]
  },
  {
    title: "2. A visit to the pond project",
    audio: "audio/pond.mp3",
    instruction: "Questions 11–15 and 17: select one answer. Questions 16 and 18–20: complete the notes using ONE WORD OR A NUMBER.",
    source: [
      ["Host", "Welcome to Millfield Nature Park. During the first year, we collected data on water quality. We are now restoring habitats around the edge, which is the focus of this tour. Today is purely a visit, but I'll explain how to volunteer afterwards."],
      ["Host", "We normally start at the main gate. Because its path is still wet after yesterday's rain, we're meeting at the visitor centre instead. Leaving the centre, turn left and follow the wooden fence."],
      ["Host", "The first stop is the viewing platform. Wait behind the low rail until the whole group arrives. This is a good place for photographs. The beach on the far side is closed because it's where young birds feed."],
      ["Host", "At the second stop you'll see how we stabilise the bank. We first planned to lay stones along the lower edge. That would have held the soil but offered little shelter for small animals. Instead, we're planting rushes. Once their roots spread, they'll help hold the soil and provide cover."],
      ["Host", "The team measures water depth near the middle of the pond. In most of the park, monthly checks are enough. Here, we take a reading every Wednesday during the restoration. This tells us whether dry conditions are lasting long enough to affect the new plants."],
      ["Host", "If you join a volunteer session, you'll be issued gloves and a paper map. We no longer provide bottles because most participants bring one. Please fill yours before setting out. We keep tools in the shed, so you won't need to bring any."],
      ["Host", "A small bridge near the end of the route is open to walkers. If you'd like a step-free route, continue beside the orchard and you'll reach the centre without using the bridge. The centre has a model of the pond you can explore by touch."],
      ["Host", "If you spot a bird or insect, add it to our records afterwards. We used to ask for a written note. Now you place a marker on the park map and tell us when you saw it. The next volunteer session is on the fourteenth of June. The sign-up details are next to the map."]
    ],
    questions: [
      ["What is the main focus of today's tour?", "Restoring habitats", "Water quality was the first-year focus.", ["Testing water quality", "Restoring habitats", "Training volunteers"]],
      ["Where is today's meeting point?", "The visitor centre", "The usual main-gate route is wet.", ["The main gate", "The viewing platform", "The visitor centre"]],
      ["What may visitors do at the platform?", "Take photographs", "The speaker calls it a good place for photographs.", ["Take photographs", "Walk on the beach", "Feed the birds"]],
      ["Why was the plan to use stones changed?", "Stones would offer little shelter", "The stones could hold the soil, but would leave little shelter.", ["The site could not be reached", "Stones would offer little shelter", "The water was too deep"]],
      ["Which plants will cover the bank?", "Rushes", "The speaker names rushes as the alternative to stones.", ["Reeds", "Grasses", "Rushes"]],
      ["What is checked every Wednesday? Water ______.", "depth", "They take a water depth reading more often during restoration."],
      ["What does the park issue to volunteers?", "A map and gloves", "Bottles are no longer supplied.", ["A bottle and gloves", "A map and gloves", "A bottle and a map"]],
      ["The step-free route goes beside the ______.", "orchard", "This route bypasses the bridge."],
      ["Record an observation by placing a ______ on the map.", "marker", "A written note was the earlier system."],
      ["The next volunteer session is on ______ June.", ["14", "14th", "fourteenth"], "The speaker says the fourteenth of June."]
    ]
  },
  {
    title: "3. Planning a research project",
    audio: "audio/research.mp3",
    instruction: "Questions 21–25: select one answer. Questions 26–30: choose the person who agrees to do each task.",
    source: [
      ["First student", "We agreed to study how the design of a study room affects its use. I wanted to include temperature and furniture as well as noise, but the tutor said that was too much for one project."],
      ["Second student", "Let's focus on whether quieter rooms get more visitors in the afternoon. We can mention the other things as possible influences when we write up the results."],
      ["First student", "Which rooms? We talked about the library and the science building."],
      ["Second student", "The science building has longer opening hours. We might mistake a difference in opening times for a difference in popularity. All the library rooms use the same schedule."],
      ["First student", "I thought we could start Monday, but there's a special induction and the library expects extra people. Can Tuesday be the first day?"],
      ["Second student", "Yes. For the observations, we could ask people how long they've been there. But that might interrupt them, and people won't always remember."],
      ["First student", "Let's count the people in each room every fifteen minutes. We still won't know individual visit lengths, but we'll see how full the rooms are at regular intervals."],
      ["Second student", "Let's pilot the form with two observers. If we get different totals for the same room and time, we can check whether we're treating bags and people moving in the same way."],
      ["First student", "I can prepare the observation form. Do you want to handle that instead?"],
      ["Second student", "You know the form software better, so you take it. I'll email the library manager for access. We only need counts, so don't ask for names."],
      ["First student", "Let's both record the first pilot period. After that we can work different shifts to cover more times."],
      ["Second student", "I can make the final chart too. A line showing room occupancy over the afternoon would be more readable than a separate bar for each count."],
      ["First student", "Then I'll draft the limitations. Room location might affect occupancy, and we aren't assigning people to rooms. We'll need to describe the association without saying noise definitely caused it."],
      ["Second student", "Good point. The tutor wants a design we can carry out, so let's pilot it before making any recommendations."]
    ],
    questions: [
      ["What did the tutor suggest about the original scope?", "It covered too many factors", "The tutor said temperature, furniture and noise were too much for one project.", ["It covered too many factors", "It needed more buildings", "It was limited to the wrong season"]],
      ["Why do they choose rooms in the library?", "The rooms share opening hours", "The science building's different hours could distort the comparison.", ["They have better furniture", "The rooms share opening hours", "They have higher afternoon attendance"]],
      ["Why avoid starting on Monday?", "An event could change the number of visitors", "A student induction is expected to bring extra people.", ["The manager is on holiday", "The library is closed", "An event could change the number of visitors"]],
      ["What will they record?", "Room occupancy at set intervals", "They choose counts every fifteen minutes.", ["Room occupancy at set intervals", "The length of each person's visit", "Each user's name and room preference"]],
      ["Why will they pilot with two observers?", "To check that their counting is consistent", "They can compare results for the same room and time.", ["To get access to two rooms", "To check that their counting is consistent", "To increase the total number of visits"]],
      ["Prepare the observation form.", "First student", "The first student offers, and the second agrees.", ["First student", "Second student", "Both students"]],
      ["Email the library manager.", "Second student", "The second student volunteers to email the manager.", ["First student", "Second student", "Both students"]],
      ["Record the first pilot period.", "Both students", "They agree to observe the same period.", ["First student", "Second student", "Both students"]],
      ["Make the final chart.", "Second student", "The second student volunteers to create the chart.", ["First student", "Second student", "Both students"]],
      ["Draft the limitations.", "First student", "The first student takes this task and names a possible confound.", ["First student", "Second student", "Both students"]]
    ]
  },
  {
    title: "4. Tracking the life of used packaging",
    audio: "audio/packaging.mp3",
    instruction: "Questions 31–40: complete the lecture notes using ONE WORD OR A NUMBER.",
    source: [
      ["Lecturer", "Today I'd like to discuss an experiment that followed used packaging through a city waste system. Traditional audits tell us how much material is collected. Our pilot asked how much is actually accepted for processing. We placed small labels on individual objects. Each label had a unique code so it could be scanned at different stages."],
      ["Lecturer", "We worked with three groups of households. A small trial showed that technical words confused some residents, so the final instructions used pictures. The groups kept the same collection service. Their material travelled in the same vehicles."],
      ["Lecturer", "The most common cause of a missing scan at collection was rain. Wet labels were difficult for older scanners to read. We covered each label with a transparent strip. It left the code visible and kept water away."],
      ["Lecturer", "At sorting, tubs that once contained food were separated from clean plastic, even if they belonged to an accepted type. The amount of food mattered less than whether it would contaminate surrounding items. A small dirty container could therefore be rejected while a larger clean one was accepted."],
      ["Lecturer", "Very dark items were sometimes missed by optical sensors, even when they were clean. This tells us about the equipment, rather than the quality of the plastic. We compared failure rates before and after the sensors were adjusted. We kept each batch at forty objects so the rates could be compared directly."],
      ["Lecturer", "We could often recognise an item with a missing label because we'd taken a photograph before collection. The image showed its shape and size. It couldn't tell us when the label came off, but it kept us from treating every lost label as a lost item."],
      ["Lecturer", "The company then measured the total weight of accepted material in each batch. That answered a different question from a simple count. A batch can contain many small objects and still contribute less material than one with fewer, heavier objects."],
      ["Lecturer", "We presented the number of items and their weight in separate columns. Next time, we will add a final check at the factory. The current trial ended when a batch left the sorting centre, so we could not show that every accepted item reached its intended destination."]
    ],
    questions: [
      ["Each tracking label contained a unique ______.", "code", "Codes identify individual objects."],
      ["The final household instructions used ______.", "pictures", "These replaced language that confused residents."],
      ["The most frequent collection-stage scanning problem was caused by ______.", "rain", "Wet labels proved difficult for the old scanners."],
      ["The label was protected using a transparent ______.", "strip", "The strip kept water off without hiding the code."],
      ["At sorting, the concern was contamination by ______.", "food", "Food on the containers could contaminate surrounding objects."],
      ["Dark plastic was sometimes missed by optical ______.", "sensors", "The lecture distinguishes equipment from plastic quality."],
      ["The researchers kept ______ objects in each batch.", ["40", "forty"], "Fixed batches of forty made the comparisons fair."],
      ["Researchers used a ______ to help recognise containers with lost labels.", "photograph", "The image showed shape and size."],
      ["The company measured total ______ per batch.", "weight", "Counting pieces and weighing material answer different questions."],
      ["Next time, the team will add a check at the ______.", "factory", "The final destination was outside the original trial."]
    ]
  }
];

const IELTS_SPEAKING = [
  {
    title: "Learning a practical skill",
    part1: ["What skills do you use most often at home?", "Do you prefer to learn with someone or on your own?", "Have your interests changed since you were a child?", "What would you like to learn this year?"],
    part2: "Describe a practical skill you learned. Say what the skill was, where you learned it, what was difficult at first, and how you use it now.",
    part3: ["Why are some practical skills hard to teach in school?", "Should employers make time for staff to learn?", "How does learning online differ from learning in person?", "Which practical skills might become more important in the future?"],
    outline: "Choose one skill. Describe your first unsuccessful attempt, the adjustment you made, and one occasion when the skill helped you.",
    example: "I learned to repair my bicycle after a puncture left me beside a busy road. At first I kept pinching the new inner tube because I tried to force the tyre back on. A friend showed me how to push the tyre into the centre of the rim, which left just enough room. Now a small puncture doesn't have to end the journey."
  },
  {
    title: "A public space you use",
    part1: ["What public spaces are near where you live?", "How often do you visit a park?", "Do you prefer busy places or quiet places?", "What makes your area easy to walk around?"],
    part2: "Describe a public space that is useful to you. Say where it is, what you do there, who uses it, and what you would change about it.",
    part3: ["How should cities decide which public spaces to improve?", "Should public spaces be designed differently for different age groups?", "Why might a well-designed park attract few visitors?", "How can cities balance safety and openness?"],
    outline: "Describe when you use the place, how it differs at another time of day, and one change tied to a concrete problem.",
    example: "The space I use most is a square near the bus stop. Office workers cross it quickly around eight, but in the evening people sit there to eat. Huge trees make it cooler than nearby streets. I'd add a few seats along the edge because the benches in the middle get direct sun in the afternoon."
  },
  {
    title: "A change to your routine",
    part1: ["When is the busiest part of your day?", "How do you remember what you need to do?", "Do you enjoy making plans?", "Which part of your routine would you change?"],
    part2: "Describe a change you made to your routine. Say what you changed, why, what was hard to adjust to, and whether you plan to keep it.",
    part3: ["Why do some habits last while others fade?", "Should schools teach time management?", "How might remote work change people's routines over time?", "Can a strict routine make it harder to respond to change?"],
    outline: "Explain the problem, then contrast a typical day before and after the change. Give an honest example of when it failed.",
    example: "I began packing my bag the night before work because I kept leaving small things behind. It felt like extra work at first. After a week, I noticed that I was leaving the house on time more often. The routine still breaks if I get home late, so I keep a short list by the door."
  },
  {
    title: "A tool that solved a problem",
    part1: ["What tools do you use every day?", "Do you prefer physical or digital notes?", "Which tool is easiest to learn?", "Do you often lend things to other people?"],
    part2: "Describe a tool that helped you solve a problem. Say what it was, how you found it, how you used it, and how things would have been different without it.",
    part3: ["Why do some people resist new tools?", "When can technology make things more complicated?", "Should communities share expensive tools?", "How should designers decide which features a tool needs?"],
    outline: "Name one problem. Explain how you chose the tool, the result it produced and one limitation you noticed.",
    example: "I used a spreadsheet to plan food for a family gathering. In previous years I guessed the quantities, so we often ran out of one dish while another went untouched. This time I estimated the servings for each dish. The spreadsheet helped with quantities, though I still had to ask everyone what they could eat."
  }
];
