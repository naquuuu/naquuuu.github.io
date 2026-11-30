/*
  IELTS Academic Writing practice desk (target 7.0).
  Classic script: load with a plain script tag, then read IELTS_WRITING.
  Original data, process, and essay tasks.
  Model answers are teaching examples of strong writing; they do not
  represent an official band score.
*/

const IELTS_WRITING = [
  {
    title: "Task 1: Household water use in one town, 2005 and 2025",
    minutes: 20,
    minWords: 150,
    prompt: "The table shows the average amount of water used each day by a single household in one town in 2005 and in 2025, broken down into five purposes. The figures are in litres per household per day. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. You should spend about 20 minutes on this task and write at least 150 words.",
    table: {
      caption: "Average daily water use per household in one town, in litres, 2005 and 2025",
      headers: ["Purpose", "2005 (litres)", "2025 (litres)"],
      rows: [
        ["Showering", "48", "55"],
        ["Toilet flushing", "44", "32"],
        ["Laundry", "30", "26"],
        ["Kitchen", "18", "15"],
        ["Garden", "40", "22"]
      ]
    },
    model: [
      "The table compares the average volume of water used each day by a single household in one town in 2005 and in 2025, divided into five purposes. All figures are in litres per household per day.",
      "Overall, daily use fell from 180 litres to 150 litres across the two decades. Showering was the largest category in both years and the only one to increase, whereas garden watering recorded by far the steepest fall.",
      "In 2005, showers used 48 litres per household per day, just over a quarter of the total, and this rose to 55 litres in 2025, when it represented more than a third of the smaller total. Toilet flushing moved the other way, falling from 44 litres to 32 litres, a reduction of 12 litres.",
      "The remaining uses all declined. Laundry dropped by 4 litres, from 30 to 26, and kitchen use slipped from 18 to 15 litres. The sharpest change was in the garden, where consumption almost halved, from 40 litres to 22 litres. In combination, the four non-shower uses fell by 37 litres, more than cancelling out the 7-litre rise in showering."
    ],
    review: [
      "Check that both years appear for every category you mention and that each figure matches the table, including the 180-litre and 150-litre totals.",
      "Make sure your overview states the direction of total use and the one category that rose, without listing individual figures in that sentence.",
      "Confirm the percentages you calculate: 48 out of 180 is 26.7 per cent, and 55 out of 150 is 36.7 per cent.",
      "If you have fewer than 150 words, add a meaningful comparison supported by the table."
    ]
  },
  {
    title: "Task 1: Daily public transport journeys in one city",
    minutes: 20,
    minWords: 150,
    prompt: "The table gives the average number of passenger journeys made each day on five forms of public transport in one city in 2015 and in 2025. All figures are in thousands of journeys per day. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. You should spend about 20 minutes on this task and write at least 150 words.",
    table: {
      caption: "Average daily passenger journeys by mode in one city, in thousands, 2015 and 2025",
      headers: ["Mode", "2015 (thousands)", "2025 (thousands)"],
      rows: [
        ["Bus", "210", "165"],
        ["Tram", "45", "80"],
        ["Metro", "120", "190"],
        ["Commuter rail", "95", "130"],
        ["Ferry", "30", "35"]
      ]
    },
    model: [
      "The table shows the average number of passenger journeys made each day on five modes of public transport in one city in 2015 and 2025. The figures are in thousands of journeys per day.",
      "Overall, total daily travel rose by 100,000 journeys, from 500,000 to 600,000. The metro replaced the bus as the most popular mode, and the ferry remained the least used in both years.",
      "Bus journeys fell from 210,000 to 165,000 a day, a loss of 45,000 or just over one fifth. Metro use rose from 120,000 to 190,000, an increase of 70,000, while tram journeys almost doubled from 45,000 to 80,000.",
      "Commuter rail accounted for 95,000 daily journeys in 2015 and 130,000 in 2025, a gain of 35,000, and ferry traffic edged up from 30,000 to 35,000. Metro and commuter rail together lifted their share of all journeys from 43 per cent to 53.3 per cent. The tram, metro and commuter rail together gained 140,000 daily journeys, a rise that more than offset the decline in bus travel."
    ],
    review: [
      "Check that units are stated as thousands of journeys per day and that no figure is quoted without naming its transport mode.",
      "Verify any comparison you add, for example that a fall from 210,000 to 165,000 is 45,000, which is 21.4 per cent of the 2015 figure.",
      "Ensure the overview identifies the total rise, the change in the leading mode and the least used mode, without copying the table row by row.",
      "Re-read for clear grouping: falling bus travel should be contrasted with growth in metro, tram and commuter rail, not mixed into one list."
    ]
  },
  {
    title: "Task 2: Independent shops and large retail chains",
    minutes: 40,
    minWords: 250,
    prompt: "In many large cities, small independent shops are closing while large retail chains expand. What problems does this cause, and what solutions can you suggest? Give reasons for your answer and include any relevant examples from your own knowledge or experience. You should spend about 40 minutes on this task and write at least 250 words.",
    table: null,
    model: [
      "Independent shops give a city much of its character, yet in many large cities they are losing ground to national chains. This essay outlines two problems that this shift creates, namely the hollowing out of local high streets and the weakening of competition, and then proposes two practical responses.",
      "The first problem is both economic and social. When a family-run shop closes, the money that local people spent there stops circulating in the neighbourhood, because chains tend to move profits to head offices and distant shareholders. High streets then fill with vacant units, which make an area feel neglected and can push down nearby property values. For example, if three shops on a short street close and stay empty, shoppers may begin making fewer trips to the area, reducing visits to the businesses that remain.",
      "The second problem is weaker competition. If a few large chains dominate a shopping area, they can set prices with little pressure from rivals and can stock only the products that sell in high volume, leaving customers with less choice. Jobs may also become more uniform, with fewer chances to learn the full range of running a business. Smaller suppliers suffer too, since chains often buy in bulk from a narrow group of producers.",
      "Councils could address vacancies by helping landlords convert empty premises into shared markets. A seller who cannot afford an entire shop could rent a stall and test whether there is enough local demand to expand. Another option is to give small producers access to city-run markets through short leases. This would help sustain a wider choice for customers, including goods that larger chains have little reason to stock. Both measures would need clear eligibility rules so the available space reaches traders facing the biggest barriers.",
      "In conclusion, the spread of large chains threatens both the vitality of high streets and the level of competition that customers enjoy. Shared retail space and short leases offer practical ways to keep premises in use and give more sellers access to customers."
    ],
    review: [
      "Check that the answer addresses both questions, problems and solutions, and that each body paragraph clearly belongs to one of them.",
      "Make sure every solution matches a problem you have already described; a solution that appears from nowhere weakens the response.",
      "Test the example you use: it should be brief, relevant and presented as an illustration rather than as statistical evidence.",
      "Confirm that the conclusion restates your position in new words and introduces no fresh problem; the model is a teaching example, not a band score claim."
    ]
  },
  {
    title: "Task 2: Paid volunteering leave for employees",
    minutes: 40,
    minWords: 250,
    prompt: "Some people believe that employers should give every member of staff one paid day each month to volunteer in the community. Others argue that volunteering should be a personal choice made outside working hours. Discuss both views and give your own opinion. You should spend about 40 minutes on this task and write at least 250 words.",
    table: null,
    model: [
      "Paid volunteering leave is an attractive idea, but it raises a genuine conflict between community benefit and personal freedom. This essay examines the case for a monthly paid volunteering day and the case against it before explaining my own position.",
      "Supporters argue that a paid day each month would turn good intentions into action. Many employees would like to help a charity or a school but cannot spare a full day at the weekend, especially if they have caring duties. Releasing staff during working hours would let them contribute skills that charities rarely afford, such as accounting, building repairs or computer support. Companies could also benefit, because volunteering is often reported to improve morale, teamwork and public goodwill, and the cost of one day per month is modest compared with the expense of recruiting and training replacements.",
      "Critics reply that the scheme is expensive and subtly coercive. A small firm with ten staff would lose 120 working days a year, which many cannot absorb without hiring cover or delaying orders. Employees who prefer to volunteer privately, or not at all, might feel pressured to take part and to choose a cause their manager approves. Some also question why an employer should decide how staff spend charitable time, when the same money could be given directly to the organisations that need it.",
      "On balance, I favour the scheme, but only in a flexible form. Volunteering should be offered rather than required, the days should be taken when work allows, and staff should choose their own cause. Under those conditions the benefits to charities and to team morale outweigh the disruption, and firms that cannot manage a full day could offer half days instead.",
      "In conclusion, paid volunteering leave can strengthen both communities and workplaces, yet it works best as an option rather than an obligation, with small employers free to adapt the model to their capacity."
    ],
    review: [
      "Check that both views receive roughly equal space and that your own opinion is stated clearly and supported, not merely announced.",
      "Make sure you explain why each view is held, not just what it is; reasons and consequences raise the quality of the discussion.",
      "Verify any figures you invent, such as ten staff multiplied by twelve days equalling 120 working days a year.",
      "If you are short of 250 words, develop a reason or example that supports your position."
    ]
  },
  {
    title: "Task 1: Turning food waste into compost",
    minutes: 20,
    minWords: 150,
    prompt: "The stages below show how a community centre turns food waste into compost. Summarise the main features and describe how the stages are linked.\n1. Households bring vegetable scraps to a collection point.\n2. Staff remove unsuitable material.\n3. The scraps are shredded and mixed with dry leaves.\n4. The mixture stays in a covered bin and is turned weekly.\n5. After six weeks, it is transferred to a separate maturation bay.\n6. The finished compost is screened. Fine pieces go to gardens and large pieces return to the next batch.",
    table: null,
    model: [
      "The process shows how a community centre produces compost from vegetable scraps brought in by nearby households.",
      "Overall, the scraps are first sorted and prepared, then processed in a covered container before being left to mature in a separate bay. Screening is the final step. At that point fine material is sent to gardens, while larger pieces are fed back into production.",
      "The process begins when residents take their vegetable scraps to a collection point. Staff inspect the material and remove anything unsuitable. The remaining scraps are shredded before dry leaves are added. This mixture is then put into a covered bin, where it is turned once a week.",
      "After six weeks in the bin, the mixture is moved to a different bay to mature. It is screened once this stage is complete. Material small enough to pass through the screen is distributed to gardens. The pieces retained by the screen go back into the next batch, forming a loop at the end of the process."
    ],
    review: [
      "Check that your overview covers preparation, processing and screening. Mention that larger pieces return to the next batch.",
      "Link the stages in order. Make clear that turning takes place weekly in the bin and that the six-week period precedes maturation.",
      "Use the information provided for the sequence and timing. Check who performs each action or use a passive form where the actor is unnecessary."
    ]
  },
  {
    title: "Task 2: Repair skills in secondary school",
    minutes: 40,
    minWords: 250,
    prompt: "All secondary school students should learn how to repair common household items as part of their education. To what extent do you agree or disagree? Give reasons and relevant examples.",
    table: null,
    model: [
      "Schools already teach students how to understand the world around them, and basic repair can make some of that knowledge immediately useful. I agree that all secondary school students should learn a few safe repair skills, provided schools teach them through short projects and leave specialist work to trained adults.",
      "First, basic repair gives students a way to respond when something simple goes wrong. A student who can sew on a button, tighten a loose handle or patch a tear can make an item usable again with a small amount of time and material. Moreover, a practical classroom activity can connect several subjects. When students repair a torn school bag, for instance, they can compare types of fabric, measure the damaged area and explain why one stitching method holds better than another. This turns a familiar problem into an opportunity to practise observation and reasoning.",
      "Requiring schools to teach repair does have costs. Tools, materials and staff training would compete with other needs, and some household items pose risks that are inappropriate for a classroom. These concerns justify a narrow course. Schools could begin with textiles, simple mechanical fastenings and safe tool handling, using worn or donated items. They could also teach students when to stop and ask an adult or professional to intervene. A few short projects during an existing design or science course would be more feasible than a separate weekly subject.",
      "For these reasons, I support a basic repair component in secondary education. A limited programme would give every student useful experience while allowing schools to keep costs and risks under control."
    ],
    review: [
      "Check that your degree of agreement is clear in the introduction and stays consistent through the conclusion.",
      "For each benefit, explain how a classroom activity would produce it. Use examples that directly support your point.",
      "If you introduce a limitation, explain how it affects your position. Check paragraph focus and grammatical accuracy before time runs out."
    ]
  }
];
