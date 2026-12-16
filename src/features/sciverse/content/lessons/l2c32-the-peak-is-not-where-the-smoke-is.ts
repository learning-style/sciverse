import { DialogNode } from '../../types';

/**
 * Level 2 (grades 6-8) for Big Idea 32, chemistry.
 *
 * C32 gave the recipe 'NOx + VOCs + sunlight = ozone', which reads as though ozone is
 * worst where the exhaust is. It is not, and for two separate reasons that both point
 * the same way.
 *
 * One: fresh nitric oxide DESTROYS ozone. NO + O3 -> NO2 + O2 is the titration reaction,
 * so the kerbside of a busy road is one of the lowest-ozone places in a city.
 *
 * Two: the sunlight chemistry that MAKES ozone takes hours, and the air is moving the
 * whole time.
 *
 *   distance to the peak = wind speed x hours to build
 *
 * So 15 km/h for 3 hours puts the peak 45 km downwind -- in the countryside, not the
 * city. Rural sites downwind of cities really do record higher ozone than the city
 * centres that made it, which is the lesson's decision and it is thoroughly measured.
 *
 * The weekend effect is the same fact from the other side: urban ozone averages about
 * 12% HIGHER at weekends, when traffic and therefore NO are lower, because there is less
 * nitric oxide to destroy it.
 *
 * L2C25 owns what ozone IS (three oxygen atoms, absorbing ultraviolet) and the chain
 * chemistry that destroys it high up, so that is cited rather than retaught -- and the
 * contrast is a gift: the same molecule is a shield 30 km up and a poison at head height.
 *
 * Frame of reference stated: the distance is measured downwind from the source, the
 * build time is how long the sunlight chemistry takes to reach its peak, and 'the peak'
 * means the highest concentration anywhere along the wind rather than at any one place.
 *
 * Still standing: the build time is measured and shifts with how strong the sunlight is
 * and what else is in the air. It treats the plume as travelling in a straight line at
 * one speed, when a real wind turns and the air mixes. And it cannot say WHY adding
 * exhaust lowers ozone in one place and raises it in another -- that needs the cycle
 * itself, which is L3C32.
 */
export function getL2C32Script(): Record<string, DialogNode> {
    return {
        root: {
            id: 'root',
            speaker: 'AI',
            content: "L2P32 followed particles that already existed. This lesson is about a pollutant that **does not exist when it leaves the exhaust pipe** -- it gets made later, in the air, out of sunlight.\n\nC32 gave the recipe:\n\n**NOx + VOCs + sunlight = ozone**\n\nThose need unpacking, because a recipe written in abbreviations is not an explanation. **NOx** is the **oxides of nitrogen** -- mostly **nitric oxide, NO**, which every engine makes by burning nitrogen straight out of the air it took in, and **nitrogen dioxide, NO₂**. **VOCs** are **volatile organic compounds**, carbon-based molecules light enough to evaporate: petrol vapour, solvents, paint, and a great deal from trees. And **ozone** is **O₃**, three oxygen atoms joined together, which L2C25 met thirty kilometres up, where it absorbs **ultraviolet** light and shields the planet -- ordinary breathable oxygen is **O₂**, with two.\n\n**The same molecule, at head height, is a lung irritant.** Nothing about it changed; only where it is.\n\nNow the thing the recipe hides. It reads as though ozone must be worst where the exhaust is -- a busy junction, rush hour, lots of cars. So here is a measurement that ought to be impossible:\n\n| **where** | **ozone** |\n| --- | --- |\n| At the kerb of a busy city road | **low** |\n| A village 40 km downwind | **high** |\n\nYour dials are **Wind Speed**, in kilometres per hour, and **Hours of Sunlight to Build**.\n\n**The city makes it and the countryside gets it.** Why?",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'intro' } },
            options: [
                { id: 'time', label: "Because making it takes hours, and the air has moved a long way by the time it is made.", nextNodeId: 'defining', sentiment: 'positive' },
                { id: 'settle', label: "Because ozone is heavier than air, so it sinks out of the city and collects in the countryside.", nextNodeId: 'misconception' }
            ]
        },

        misconception: {
            id: 'misconception',
            speaker: 'AI',
            content: "**Ozone does not sink, and no gas in the air sorts itself by weight** -- the air is far too well stirred for that, which is why oxygen does not pool on the floor and nitrogen does not float above it. Whatever is made in a parcel of air travels with that parcel.\n\nSo think about **time** instead, because the recipe has a step hidden in it.\n\nSunlight-driven chemistry is not fast. Taking the exhaust from an engine and turning it into a peak of ozone takes **two to five hours** of daylight. And during those hours the air is not standing still over the junction -- it is being blown somewhere.\n\n**So the pollutant arrives somewhere its ingredients never were.** That gives the sum:\n\n**distance to the peak = wind speed x hours to build**\n\n**15 km/h x 3 hours = 45 kilometres**\n\nForty-five kilometres from the traffic that caused it.\n\nAnd there is a second reason, entirely separate, which makes the kerbside reading even lower than the delay alone would explain. **Fresh nitric oxide destroys ozone on contact:**\n\n**nitric oxide + ozone → nitrogen dioxide + oxygen**\n\n**NO + O₃ → NO₂ + O₂**\n\nThat reaction is fast and it needs no sunlight. So the air immediately around a busy road, which is full of fresh nitric oxide, is actively **stripped** of whatever ozone drifts into it. Chemists call it the **titration** reaction.\n\n| **effect** | **what it does to kerbside ozone** |\n| --- | --- |\n| The chemistry takes hours | moves the peak **downwind** |\n| Fresh nitric oxide | **destroys** what is there |\n\n**Both arrows point the same way**, which is why the busiest place in a city can be one of the lowest-ozone places in it.",
            options: [
                { id: 'cont', label: "So where exactly does it peak?", nextNodeId: 'defining' }
            ]
        },

        defining: {
            id: 'defining',
            speaker: 'AI',
            content: "**Right -- and there is a second reason as well, which makes the kerbside reading lower still.**\n\nThe first is the one you named. Sunlight chemistry is slow: turning engine exhaust into a peak of ozone takes **two to five hours** of daylight, and the air moves the whole time. So:\n\n**distance to the peak = wind speed x hours to build**\n\nThe frame of reference matters here. The **distance** is measured **downwind from the source**. The **build time** is how long the chemistry takes to reach its highest point. And **the peak** means the highest concentration anywhere along the wind -- not at any fixed place.\n\n**15 km/h x 3 hours = 45 kilometres.**\n\nThe second reason is a reaction that needs no sunlight at all and is fast. **Fresh nitric oxide destroys ozone on contact:**\n\n**nitric oxide + ozone → nitrogen dioxide + oxygen**\n\n**NO + O₃ → NO₂ + O₂**\n\nSo air full of fresh exhaust is actively **stripped** of any ozone that drifts into it. Chemists call this the **titration** reaction, and it is why a kerbside monitor reads low while a hilltop twenty miles away reads high.\n\n| **effect** | **what it does to kerbside ozone** |\n| --- | --- |\n| The chemistry takes hours | carries the peak **downwind** |\n| Fresh nitric oxide | **destroys** what is already there |\n\nPut a wind speed to it and the answer moves across the map:\n\n| **wind** | **build time** | **peak lands** |\n| --- | --- | --- |\n| 5 km/h, nearly still | 4 h | **20 km** -- the outer suburbs |\n| **15 km/h** | **3 h** | **45 km** -- open country |\n| 30 km/h | 2 h | **60 km** -- the next county |\n\n**The same city, the same cars, and the victim is chosen by the weather.** That is what C32 meant by *same cars, different air quality* -- it is not only how much is made, it is **who receives it**.",
            options: [
                { id: 'work', label: "Does cutting traffic help, then?", nextNodeId: 'worked' }
            ]
        },

        worked: {
            id: 'worked',
            speaker: 'AI',
            content: "**In the countryside, yes. In the city centre it can make the ozone worse, and that is measured rather than argued.**\n\nIt is called the **weekend effect**, and it is one of the strangest findings in air pollution. At weekends there is far less traffic, so there is far less nitric oxide. And across a large study of city monitoring stations, weekend ozone averaged about **12% higher** than weekday ozone.\n\n**Less traffic, more ozone.**\n\nThe titration reaction is the reason. Weekday exhaust is destroying ozone as fast as it arrives; take the exhaust away and there is nothing to destroy it with:\n\n| | **weekday** | **weekend** |\n| --- | --- | --- |\n| Traffic | heavy | light |\n| Fresh nitric oxide | **lots** | little |\n| Ozone destroyed at the kerb | **a great deal** | **much less** |\n| Ozone measured in the city | **lower** | **about 12% higher** |\n\nSo a city that cuts its traffic can watch one of its pollution numbers go **up**, which is politically awful and chemically correct.\n\n**But look at what the same change does downwind.** Less nitric oxide and less of the organic vapour means less of the raw material travelling out of the city, so the **peak** forty kilometres away falls. The city's own monitor reads worse and the region reads better.\n\n**Which means a single number cannot tell you whether an air quality policy worked.** You have to say where you measured, and the answer is usually different in the two places.\n\nAnd it reframes what a city is. **A city is not where its ozone is. It is where its ozone is manufactured**, and the product is delivered somewhere else by the wind, hours later, to people who did not make it.",
            options: [
                { id: 'check', label: "Let me try one.", nextNodeId: 'math_check' }
            ]
        },

        math_check: {
            id: 'math_check',
            speaker: 'AI',
            content: "A still, hot morning. The wind is only **5 km/h** and the sunlight is strong, so the chemistry reaches its peak in **4 hours**.\n\nA town lies **20 km** downwind of the city.\n\nWhat should that town expect today, and what would a **30 km/h** wind do instead?",
            options: [
                { id: 'right', label: "A bad day — 5 × 4 = 20 km puts the peak right on the town. At 30 km/h the peak lands about 60 km away, so the town is spared and somewhere further out is not.", nextNodeId: 'explore', sentiment: 'positive' },
                { id: 'wind', label: "A good day, because a 5 km/h wind barely moves anything, so the pollution stays in the city where it was made.", nextNodeId: 'math_wrong' },
                { id: 'dilute', label: "A bad day either way — a stronger wind spreads the pollution over more towns, so everyone downwind gets the same peak.", nextNodeId: 'math_wrong' }
            ]
        },

        math_wrong: {
            id: 'math_wrong',
            speaker: 'AI',
            content: "**5 km/h x 4 hours = 20 km**, which lands the peak exactly on that town. At **30 km/h x 2 hours = 60 km** it overshoots them completely.\n\nThe *still air keeps it in the city* answer is the natural one and it is the trap this whole lesson is built around. **A slow wind is still a wind.** Four hours at walking pace is twenty kilometres, which is well outside any city, and meanwhile the city's own ozone is being destroyed by the traffic that is still running. **Still air does not mean the pollution stays put; it means the peak lands closer.**\n\nAnd *everyone downwind gets the same peak* misses what the wind is doing to the concentration. A faster wind carries the air further in the build time **and stretches it out**, so the same ozone is spread through more air:\n\n| | **5 km/h** | **30 km/h** |\n| --- | --- | --- |\n| Peak lands | **20 km** out | **60 km** out |\n| Spread through | a little air | **six times as much** |\n| Height of the peak | **worst** | much lower |\n\n**A still hot day is the dangerous one**, and that is exactly what C32 said about hot, sunny, still weather -- now with a reason and a distance attached. Still air both concentrates the ozone and parks it on the nearest town.\n\nIt is also why **air quality warnings are issued for a region rather than a street.** The street cannot be the unit, because the thing being warned about will be forty kilometres away by the time it exists.",
            options: [
                { id: 'retry', label: "A slow wind is still a wind — it just lands the peak closer.", nextNodeId: 'explore' }
            ]
        },

        explore: {
            id: 'explore',
            speaker: 'AI',
            content: "The picture is a **map strip** running downwind from a city, with the ozone drawn along it: low at the source, rising to a peak, then falling away. A marker shows where the peak has landed.\n\nThings worth doing:\n\n- Start at **15 km/h** with a **3 hour** build. The peak sits at **45 km**, well past the edge of the city, and the reading at the city itself is **low**\n- Watch the city end of the strip as you change the dials. **It stays low whatever you do**, because the titration reaction is destroying ozone there in every setting\n- Now drop the wind to **5 km/h** and raise the build to **4 hours**. The peak slides in to **20 km** -- and it gets **taller**, because slow air spreads the ozone through less of itself\n- Push the wind to **30 km/h** with a **2 hour** build. The peak goes out to **60 km** and **flattens**. **The same city, and nobody gets a bad day**\n- Which is the pairing worth seeing. **Slow wind: close and sharp. Fast wind: far and flat.** The ozone made is much the same; where and how hard it lands is entirely the weather\n- Find the settings that put the peak on a town at **40 km**. There are several -- 10 km/h for 4 hours, 20 km/h for 2 -- and that is the useful part: **a town has no single safe wind, only a safe combination**\n- And try the shortest build the dial allows with the slowest wind. The peak comes almost back to the city, and even then the city's own reading stays low. **The source is the one place that is reliably spared**",
            options: [
                { id: 'cp', label: "Checkpoint", nextNodeId: 'checkpoint' }
            ]
        },

        checkpoint: {
            id: 'checkpoint',
            speaker: 'AI',
            content: "A rural council is angry. Their village, with almost no traffic of its own, records worse ozone than the city 40 km upwind, and they want to know who is responsible.\n\nA city official replies that the village's own trees release large amounts of **volatile organic compounds**, so the village is making its own ozone.\n\n**Is the official right, and what is missing from the argument?**",
            options: [
                { id: 'both', label: "Partly — trees really do release those compounds, but on their own they make almost no ozone, because the other ingredient has to arrive from the city.", nextNodeId: 'checkpoint_correct', sentiment: 'positive' },
                { id: 'official', label: "Yes — the ozone is measured in the village, so whatever is in the village air is what made it.", nextNodeId: 'checkpoint_wrong' },
                { id: 'village', label: "No — trees cannot contribute at all, because the recipe needs exhaust and trees do not produce any.", nextNodeId: 'checkpoint_wrong' }
            ]
        },

        checkpoint_wrong: {
            id: 'checkpoint_wrong',
            speaker: 'AI',
            content: "**The official has half a point and it is the wrong half to argue from.**\n\nTrees genuinely do release volatile organic compounds in large quantities -- that pine smell in a forest is one of them -- so the village air really is rich in one of the two ingredients. But the recipe needs **both**, and the village has almost none of the other:\n\n| | **the city** | **the village** |\n| --- | --- | --- |\n| Oxides of nitrogen | **plenty**, from traffic | almost none |\n| Volatile organic compounds | plenty | **plenty, from the trees** |\n| Can make ozone alone? | partly | **almost not at all** |\n\n**So the village supplies an ingredient and the city supplies the one that is missing locally.** The ozone is made in the mixture, which is to say in the air that travelled out from the city and arrived over the trees three hours later. Neither place could have made it on its own.\n\nWhich makes the *measured here, made here* argument wrong in a way this whole lesson exists to correct. **Where a secondary pollutant is measured tells you nothing about where it was made**, because the whole point of a secondary pollutant is that it did not exist when its ingredients were released.\n\nAnd *trees contribute nothing* goes too far the other way. It is the reason a forested region downwind of a city can be worse than a bare one -- **the trees are not the cause and they are part of the machinery**, which is an uncomfortable fact and a real one.\n\nSo the honest answer to *who is responsible* is that responsibility and location have come apart. **The city released what nobody else had; the sunlight did the work; and the wind chose the address.**",
            options: [
                { id: 'retry', label: "Two ingredients, two places — neither could do it alone.", nextNodeId: 'checkpoint_correct' }
            ]
        },

        checkpoint_correct: {
            id: 'checkpoint_correct',
            speaker: 'AI',
            content: "**Exactly -- and it is the clearest case in this Big Idea of a problem with two addresses.**\n\n| | **the city** | **the village** |\n| --- | --- | --- |\n| Oxides of nitrogen | **plenty**, from traffic | almost none |\n| Volatile organic compounds | plenty | **plenty, from the trees** |\n| Can make ozone alone? | partly | **almost not at all** |\n\nThe village supplies one ingredient and the city supplies the one the village has not got. The ozone is made in the **mixture** -- which is to say in city air that arrived over the trees three hours later. **Neither place could have made it alone.**\n\nAnd that is why *measured here, made here* is the wrong instinct for this kind of pollutant. **A secondary pollutant did not exist when its ingredients were released**, so where it is measured tells you nothing about where it came from.\n\nIt also means the forest is awkwardly implicated. A forested region downwind of a city can be worse than a bare one, because the trees are supplying the organic vapour the chemistry needs. **The trees are not the cause and they are part of the machinery** -- and nobody is going to cut down a forest to fix it.\n\nSo responsibility and location have come apart completely. **The city released what nobody else had, the sunlight did the work, and the wind chose the address** -- which is why ozone is managed by agreements between regions rather than by any one town, and why the measurements that matter are regional averages rather than the reading outside the town hall.",
            options: [
                { id: 'disc', label: "Responsibility and location have come apart!", nextNodeId: 'discovery' }
            ]
        },

        discovery: {
            id: 'discovery',
            speaker: 'AI',
            content: "**You found out that C32's recipe hides a delay, and that the delay sends the product somewhere else.**\n\n- **NOx** is the **oxides of nitrogen**, which every engine makes by burning nitrogen straight out of the air. **VOCs** are **volatile organic compounds** -- carbon-based molecules light enough to evaporate, from petrol, solvents and a great deal from trees\n- **Ozone** is the same three-oxygen molecule L2C25 met 30 km up, where it shields the planet by absorbing **ultraviolet** light. **At head height it is a lung irritant.** Nothing about the molecule changed, only where it is\n- **The sunlight chemistry is slow** -- two to five hours to reach a peak -- and the air moves the whole time. So **distance to the peak = wind speed x hours to build**, and **15 km/h x 3 h = 45 km**\n- **And fresh nitric oxide destroys ozone on contact**: *nitric oxide + ozone -> nitrogen dioxide + oxygen*, the **titration** reaction, which is fast and needs no sunlight. So kerbside air is actively **stripped** of ozone\n- **Both effects point the same way**, which is why the busiest junction in a city is one of the lowest-ozone places in it, while a village 40 km downwind reads high\n- **The weather chooses the victim.** 5 km/h for 4 hours puts the peak **20 km** out and makes it **taller**; 30 km/h for 2 hours puts it **60 km** out and **flattens** it. **Slow wind: close and sharp. Fast wind: far and flat** -- which is why a still hot day is the dangerous one\n- **A slow wind is still a wind.** Four hours at walking pace is twenty kilometres, well outside any city -- still air does not keep the pollution put, it lands the peak nearer\n- **The weekend effect is the same fact from the other side.** Less traffic means less nitric oxide means less destruction, so urban ozone averages about **12% higher at weekends.** A city that cuts its traffic can watch one of its pollution numbers rise, which is politically awful and chemically correct\n- **So one number cannot say whether a policy worked.** The same change makes the city's monitor read worse and the region read better, and you have to say where you measured\n- **A secondary pollutant has two addresses.** A village with no traffic supplies the organic vapour from its trees, the city supplies the oxides of nitrogen, and the ozone is made in the mixture -- **neither place could have made it alone**, and the forest is part of the machinery without being the cause\n- Which means **where it is measured says nothing about where it was made**, because by definition it did not exist when its ingredients were released. **The city released it, the sunlight made it, and the wind chose the address**\n- **Still standing:** the **build time is measured** and shifts with how strong the sunlight is and what else is in the air -- it is not a property of the city. The sum treats the plume as travelling in a **straight line at one speed**, when a real wind turns and the air mixes vertically as well. And this lesson cannot say **why** adding exhaust lowers ozone in one place and raises it in another: the titration reaction explains the kerbside, but not the full picture, and getting that needs the cycle the sunlight is actually driving. **That is L3C32**, and the cycle turns out to make no ozone at all.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'discovery' } },
            options: [
                { id: 'done', label: "On to the biology", nextNodeId: 'complete' }
            ]
        },

        complete: {
            id: 'complete',
            speaker: 'AI',
            content: "**Level 2 Chemistry Complete -- How Does Air Quality Affect Breathing?**\n\nC32 gave a recipe. This one finds the delay inside it, and the delay turns out to decide who breathes the result.\n\n**Summary Table:**\n| | C32 said | L2C32 says |\n| --- | --- | --- |\n| The recipe | NOx + VOCs + sunlight | the same, with **hours** in it |\n| What those are | -- | **oxides of nitrogen**, **volatile organic compounds** |\n| Where ozone is worst | implied: at the source | **40 km downwind** |\n| Why the kerb is low | -- | **titration**: **NO + O₃ → NO₂ + O₂** |\n| The sum | -- | **wind speed x hours to build** |\n| 15 km/h for 3 hours | -- | a peak **45 km** out |\n| A slow wind | -- | **closer and sharper** |\n| A fast wind | -- | **further and flatter** |\n| Cutting traffic | -- | city ozone **up 12%**, region down |\n| Who made it | the city | the city **and** the trees downwind |\n\n**What ties this to the physics:** L2P32's particles were moved about by the air; this pollutant is **assembled** by it. But both lessons end in the same place -- the thing that decides the damage is not how much was released but **where it ends up**, and in both cases the answer is somewhere other than where it started.\n\n**What comes next:** both lessons so far have followed pollution through the air and stopped at the nose. B32 said PM2.5 reaches deep into the lungs and leaves them swollen and sore. L2B32 asks the question underneath that: **what decides how deep a particle gets, and does it ever come back out?**\n\n**The one line to remember:** ground-level ozone is not released by anything -- it is assembled out of exhaust and sunlight over several hours, and because the air keeps moving while the chemistry works, a city's ozone is delivered to the countryside forty kilometres downwind while the traffic at the kerb destroys the little that forms there, which is how a village with no cars comes to breathe worse air than the city that made it.",
            onEnterAction: { type: 'SET_VISUAL', payload: { phase: 'complete' } },
            options: []
        }
    };
}
