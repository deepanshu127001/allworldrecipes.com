import { addUSMeasures, toUS } from "../utils/measurements";
import { catalogueFaqs } from "./catalogue";
import type { CatalogueFaq, KeepFamily } from "./catalogue/types";
import type { Recipe } from "./recipes";

export type Faq = {
  q: string;
  a: string;
  /** Optional numbered list shown after the answer text. */
  list?: string[];
};

/** Hand-written, recipe-specific answers. Everything else is derived from the recipe data. */
type FaqNotes = {
  /** Items the method uses that are not in the measured ingredient list. */
  alsoNeed: string;
  /** Soaking, marinating or resting time worth flagging. */
  timeNote?: string;
  yieldNote?: string;
  substitute: string;
  advance: string;
  store: string;
  fridge: string;
  freeze: string;
  reheat: string;
  healthier: string;
  vegetarianVegan: string;
  equipment: string;
  doneness: string;
  serveWith: string;
  spiceAdjust: string;
  lessSpicy: string;
  mistakes: string;
  beginner: string;
  scaling: string;
};

const notes: Record<string, FaqNotes> = {
  "paneer-butter-masala": {
    alsoNeed: "salt and water",
    substitute: "Yes. Use pressed, fried firm tofu instead of paneer, and the same quantity of coconut cream instead of cream. For a nut-free gravy, leave out the cashews and add a little extra cream.",
    advance: "Yes. Make the tomato-cashew gravy up to 3 days ahead and refrigerate it. Add the paneer and cream only when reheating.",
    store: "Cool the curry, then refrigerate it in an airtight container within 2 hours of cooking.",
    fridge: "The finished curry keeps for up to 3 days. The paneer firms up slightly but softens again as it warms.",
    freeze: "Freeze the gravy without paneer or cream for up to 2 months. Paneer turns crumbly after freezing, so add it fresh.",
    reheat: "Warm it gently in a pan over low heat with a splash of water or milk until steaming hot. Avoid a hard boil, which can split the cream and toughen the paneer.",
    healthier: "Halve the butter, replace some of the cream with milk or extra blended cashews, and skip frying the paneer.",
    vegetarianVegan: "It is already vegetarian. For a vegan version, replace the butter with oil, the paneer with firm tofu and the cream with coconut cream.",
    equipment: "You need a kadai or deep frying pan, a saucepan for the onions and tomatoes, and a blender for a smooth gravy.",
    doneness: "The masala is ready when oil separates at the edges and it no longer smells raw. After adding the paneer, 5 minutes of simmering is enough to heat it through.",
    serveWith: "Serve it with naan, roti or jeera rice, plus sliced onion and a wedge of lemon.",
    spiceAdjust: "For more heat, add a slit green chilli with the ginger-garlic paste, or a pinch of regular red chilli powder.",
    lessSpicy: "Reduce the Kashmiri chilli powder to ½ tsp and stir in a little extra cream at the end.",
    mistakes: "The main ones are not cooking the masala until the oil separates, boiling hard after adding cream, and overcooking the paneer until it turns rubbery.",
    beginner: "The blender does most of the work, and the gravy is forgiving.",
    scaling: "When doubling, use a wider pan and allow extra time for the larger volume of masala to reduce.",
  },
  "butter-chicken": {
    alsoNeed: "salt",
    timeNote: "Allow at least 30 minutes for the chicken to marinate.",
    substitute: "Yes. Chicken breast can replace thighs if you cook it for less time, coconut cream can replace cream, and fresh puréed tomatoes work instead of crushed ones. Mild paprika can stand in for Kashmiri chilli powder.",
    advance: "Yes. Marinate the chicken overnight in the fridge, and make the sauce up to 2 days ahead. Grill the chicken and combine them before serving.",
    store: "Cool it quickly, then refrigerate the chicken and sauce together in an airtight container within 2 hours of cooking.",
    fridge: "It keeps for up to 3 days in the fridge.",
    freeze: "Yes, for up to 2 months. Ideally freeze it before adding the cream, then thaw it overnight in the fridge and stir in the cream while reheating.",
    reheat: "Simmer it gently in a covered pan with a splash of water until the chicken is steaming hot all the way through, at least 74°C. Reheat only the portion you need.",
    healthier: "Use skinless chicken breast, halve the butter, and replace some of the cream with milk.",
    vegetarianVegan: "Yes. For a vegetarian version, replace the chicken with paneer. For a vegan one, use firm tofu or cauliflower, plant-based yogurt, oil and coconut cream.",
    equipment: "You need a grill pan or oven grill, a kadai or deep pan, a blender and a sieve for straining the sauce.",
    doneness: "The thickest piece of chicken should reach 74°C, with no pink meat and clear juices. The sauce is ready when it is thick and the oil begins to separate.",
    serveWith: "Serve it with naan, roti or jeera rice, with sliced onions and lemon on the side.",
    spiceAdjust: "For more heat, add regular red chilli powder to the sauce or a chopped green chilli with the ginger-garlic paste.",
    lessSpicy: "Halve the Kashmiri chilli powder in the marinade and sauce, then finish with a little more cream.",
    mistakes: "Avoid skipping the char on the chicken, rushing the tomato sauce before it thickens, and leaving out the blending and straining that make it velvety.",
    beginner: "There are two stages, grilling and making the sauce, but neither needs special technique.",
    scaling: "When doubling, grill the chicken in batches so it chars instead of steaming.",
  },
  "dal-tadka": {
    alsoNeed: "salt and water",
    substitute: "Yes. Masoor dal cooks faster than toor dal, while chana dal stays firmer. Use oil instead of ghee, and a pinch of hing in the tempering if you want to leave out garlic.",
    advance: "Yes. Cook the dal with its onion-tomato base up to 2 days ahead. Make the tadka just before serving to keep its aroma.",
    store: "Cool the dal, then refrigerate it in an airtight container within 2 hours of cooking.",
    fridge: "It keeps for up to 3 days. It thickens as it sits, which is normal.",
    freeze: "Yes, for up to 3 months. Freeze it without the tadka if you can, and make a fresh tempering after reheating.",
    reheat: "Heat it in a pan with a splash of hot water, stirring until it is loose and steaming. A small fresh tadka revives the flavour.",
    healthier: "Cut the ghee to 1 to 1½ tbsp in total, go easy on the salt, and stir in a handful of spinach.",
    vegetarianVegan: "It is already vegetarian. Swap the ghee for mustard oil or a neutral oil to make it vegan.",
    equipment: "You need a pressure cooker or a covered pot, a kadai for the onion-tomato base and a small pan for the tadka.",
    doneness: "The lentils should crush easily between your fingers and look creamy, with no hard centre.",
    serveWith: "Serve it with jeera rice or roti, alongside a dry vegetable dish such as aloo gobi.",
    spiceAdjust: "For more heat, break the dried chillies open before tempering or add a chopped green chilli to the onions.",
    lessSpicy: "Use one whole dried chilli, or leave the chillies out. The cumin and garlic still carry the tadka.",
    mistakes: "Do not undercook the lentils, burn the garlic in the tadka, or add the tempering long before serving.",
    beginner: "The only step that needs attention is the tempering, because garlic and cumin burn quickly.",
    scaling: "When doubling, never fill the pressure cooker more than half full, because lentils foam.",
  },
  "palak-paneer": {
    alsoNeed: "oil and salt",
    substitute: "Yes. Use firm tofu instead of paneer, cashew cream instead of dairy cream, and thawed, squeezed frozen spinach instead of fresh.",
    advance: "Yes. Make the spinach purée a day ahead and refrigerate it. Finish the sauce and add the paneer just before serving for the best colour.",
    store: "Cool it quickly, then refrigerate it in an airtight container within 2 hours of cooking.",
    fridge: "It is best within 2 days and keeps for up to 3. The green may dull a little.",
    freeze: "Freeze the spinach sauce without paneer or cream for up to 2 months, then add both when reheating.",
    reheat: "Warm it over low heat with a splash of water until steaming. High heat darkens the spinach and can make it bitter.",
    healthier: "Reduce the cream or replace it with milk, use low-fat paneer, and skip pan-frying the paneer.",
    vegetarianVegan: "It is already vegetarian. For a vegan version, use pressed, fried firm tofu and cashew cream.",
    equipment: "You need a large pot for blanching, a bowl of ice water, a blender and a kadai or deep pan.",
    doneness: "The sauce should be thick, smooth and gently bubbling, with no raw spinach taste. The paneer only needs 3 to 4 minutes to heat through.",
    serveWith: "Serve it with roti, naan or jeera rice, and a simple onion salad.",
    spiceAdjust: "For more heat, blend an extra green chilli with the spinach.",
    lessSpicy: "Remove the seeds from the green chilli or leave it out, then add a little more cream.",
    mistakes: "Avoid over-blanching the spinach, skipping the ice water, cooking the purée on high heat, and stirring so hard that the paneer breaks.",
    beginner: "Have the ice water ready before you blanch the spinach and the rest is simple.",
    scaling: "When doubling, blanch the spinach in batches so the water stays hot.",
  },
  "chicken-biryani": {
    alsoNeed: "oil, ginger-garlic paste, whole spices (bay leaf, cloves and cardamom) and salt",
    timeNote: "The chicken also needs at least 30 minutes to marinate, so allow extra time if you do not overlap it with other prep.",
    substitute: "Yes. Boneless chicken works, though bone-in has more flavour. Use oil instead of ghee, and a small pinch of turmeric in the milk for colour if you have no saffron.",
    advance: "Yes. Fry the onions and marinate the chicken a day ahead, keeping the chicken in the fridge. Boil the rice and assemble the layers on the day.",
    store: "Spread leftovers out to cool quickly, then refrigerate them in a shallow airtight container within 1 hour. Cooked rice should not sit at room temperature.",
    fridge: "Eat it within 1 to 2 days, because cooked rice does not keep as long as a curry.",
    freeze: "Yes, for up to 1 month if you cool and freeze it promptly. Thaw it overnight in the fridge. The rice will be slightly softer.",
    reheat: "Sprinkle it with water, cover, and heat over low heat or in the microwave until steaming throughout, at least 74°C. Reheat it only once.",
    healthier: "Use skinless chicken, halve the ghee, bake the onions with a little oil instead of frying, and serve it with plenty of salad and raita.",
    vegetarianVegan: "Yes. Replace the chicken with 600 g of mixed vegetables such as potato, carrot, peas and cauliflower, partly cooked before layering. For vegan, also use plant-based yogurt and milk, and oil instead of ghee.",
    equipment: "You need a heavy-bottomed pot with a tight lid, a large pot for the rice, a frying pan or kadai for the onions, and foil or dough to seal the lid.",
    doneness: "The rice grains should be tender and separate. The chicken at the bottom should come away from the bone easily and reach 74°C at its thickest point.",
    serveWith: "Serve it with raita, mirchi ka salan, sliced onions and lemon wedges.",
    spiceAdjust: "For more heat, add slit green chillies or red chilli powder to the marinade.",
    lessSpicy: "Reduce the biryani masala to 2 tbsp, use extra yogurt in the marinade and serve it with cooling raita.",
    mistakes: "Avoid fully cooking the rice before layering, leaving gaps in the seal, using high heat during dum, and opening the pot before it has rested.",
    beginner: "It has several stages that need good timing, so prepare everything before you start layering.",
    scaling: "When doubling, use a wider pot or two pots instead of deeper layers, so the chicken cooks evenly.",
  },
  "masala-dosa": {
    alsoNeed: "salt, plus coconut chutney and sambar to serve",
    timeNote: "This assumes ready-made batter. Homemade batter needs overnight soaking and fermenting.",
    substitute: "Yes. Sweet potato can replace some of the potato, and any neutral oil works. If you have no curry leaves, leave them out and finish with fresh coriander.",
    advance: "Yes. Make the potato filling a day ahead, and keep fermented batter in the fridge. Cook the dosas just before eating, because they soften quickly.",
    store: "Store the batter and filling in separate airtight containers in the fridge. Do not store filled dosas, as they turn soggy.",
    fridge: "The potato filling keeps for up to 2 days. Homemade batter keeps for 3 to 4 days and turns more sour; follow the pack date for ready-made batter.",
    freeze: "Cooked dosas and the potato filling do not freeze well, as both change texture. Batter can be frozen for about 1 month, but dosas made from it may be less crisp.",
    reheat: "Warm the filling in a pan with a splash of water until steaming. Crisp leftover plain dosas on a hot tawa for about a minute per side.",
    healthier: "Use a well-seasoned or non-stick tawa with less oil, and replace some potato with peas, carrot or cabbage.",
    vegetarianVegan: "It is already vegetarian and vegan as written. Avoid brushing the dosas with ghee or butter if you need them vegan.",
    equipment: "You need a cast-iron or non-stick tawa, a ladle for spreading, a thin spatula, a pot for the potatoes and a pan for the filling.",
    doneness: "The base should be golden and crisp, the top should look dry, and the edges should lift from the tawa on their own.",
    serveWith: "Serve it with coconut chutney, tomato chutney and hot sambar.",
    spiceAdjust: "For more heat, add another green chilli to the filling or spread red chilli-garlic chutney inside the dosa.",
    lessSpicy: "Remove the seeds from the green chillies, or leave them out of the potato filling.",
    mistakes: "The usual problems are a tawa that is too cool or too hot, batter that is too thick, spreading too slowly, and flipping before the edges lift.",
    beginner: "Spreading thin dosas takes practice. Start with ready-made batter and expect the first one or two to be imperfect.",
    scaling: "Dosas are cooked one at a time, so doubling also roughly doubles the time at the tawa. Use two pans if you can.",
  },
  "idli-sambhar": {
    alsoNeed: "turmeric, oil, salt and water, plus coconut chutney to serve",
    timeNote: "This assumes ready-made idli batter.",
    substitute: "Yes. Use masoor dal instead of toor dal, whatever firm vegetables you have, and lemon juice added at the end instead of tamarind.",
    advance: "Yes. Make the sambar a day ahead; its flavour improves overnight. Steam the idlis fresh, or steam them earlier and re-steam before serving.",
    store: "Keep idlis and sambar in separate airtight containers, and refrigerate both within 2 hours of cooking.",
    fridge: "Idlis keep for 2 days, and sambar keeps for up to 3 days.",
    freeze: "Yes. Freeze cooled idlis in a single layer, then bag them for up to 1 month. Sambar freezes for up to 2 months, though the vegetables soften.",
    reheat: "Steam idlis for 3 to 5 minutes, or microwave them under a damp cloth. Bring the sambar to a simmer with a little water.",
    healthier: "Idlis are steamed and already low in fat. Add more vegetables to the sambar and use just 1 tsp of oil for the tempering.",
    vegetarianVegan: "It is already vegetarian and vegan as written.",
    equipment: "You need an idli steamer with moulds, a pressure cooker for the dal, a pot for the sambar and a small tempering pan. Small bowls on a rack in a covered pot can replace the idli steamer.",
    doneness: "A toothpick pushed into the centre of an idli should come out clean, and the edges should pull away from the mould. Sambar is ready when the vegetables are tender.",
    serveWith: "Serve it with coconut chutney, tomato chutney or a spoonful of idli podi mixed with oil.",
    spiceAdjust: "For more heat, add an extra dried chilli to the tempering or a slit green chilli to the sambar.",
    lessSpicy: "Reduce the sambar powder to 1½ tbsp and leave the dried chillies whole, or omit them.",
    mistakes: "Avoid overfilling the moulds, oversteaming the idlis until they turn dry, unmoulding them straight away, and undercooking the dal.",
    beginner: "Ready-made batter makes the idlis simple. The main challenge is timing them with the sambar.",
    scaling: "When doubling, steam the idlis in batches. Season the larger pot of sambar gradually.",
  },
  "chana-masala": {
    alsoNeed: "oil, salt and water",
    timeNote: "This uses cooked or canned chickpeas. Dried ones need overnight soaking and about 25 minutes in a pressure cooker.",
    substitute: "Yes. Use lemon juice instead of amchur, fresh tomatoes instead of crushed, or a mix of coriander, cumin and garam masala if you have no chana masala powder.",
    advance: "Yes. It tastes even better the next day, so make it a day ahead and add fresh coriander when serving.",
    store: "Cool it, then refrigerate it in an airtight container within 2 hours of cooking.",
    fridge: "It keeps for 3 to 4 days in the fridge.",
    freeze: "Yes, it freezes very well for up to 3 months. Thaw it overnight in the fridge.",
    reheat: "Simmer it in a pan with a splash of water until steaming hot, then finish with fresh coriander and a squeeze of lemon.",
    healthier: "Measure the oil, rinse canned chickpeas to reduce the salt, and serve it with brown rice or roti instead of fried bhatura.",
    vegetarianVegan: "It is already vegetarian and vegan as written.",
    equipment: "You need a kadai or heavy pan. A pressure cooker is only needed if you start with dried chickpeas.",
    doneness: "The oil should separate from the masala before the chickpeas go in. At the end, the chickpeas should be soft and coated in a thick gravy.",
    serveWith: "Serve it with bhatura, puri, roti or rice, with sliced onions, lemon and pickle.",
    spiceAdjust: "For more heat, add slit green chillies with the ginger-garlic paste or a pinch of red chilli powder.",
    lessSpicy: "Reduce the chana masala powder to 1 tbsp and stir in a little yogurt off the heat, or coconut milk to keep it vegan.",
    mistakes: "Avoid rushing the onions, adding chickpeas before the oil separates, and using undercooked chickpeas, which will not soften in the acidic sauce.",
    beginner: "It uses one pan and mostly needs patience while the onions brown.",
    scaling: "When doubling, use a wide pan and allow more time for the onions to brown.",
  },
  "aloo-gobi": {
    alsoNeed: "oil, salt and fresh coriander",
    substitute: "Yes. Sweet potato can replace potato if you shorten its cooking time, broccoli can replace some cauliflower, and amchur or lemon juice can replace the tomatoes.",
    advance: "You can cut the cauliflower a day ahead and refrigerate it. Keep cut potatoes in cold water and dry them well. The finished dish is best fresh.",
    store: "Cool it, then refrigerate it in an airtight container within 2 hours of cooking.",
    fridge: "It keeps for up to 3 days in the fridge, though the cauliflower softens over time.",
    freeze: "It is not ideal, because potato and cauliflower turn watery and soft when thawed. If you need to, freeze it for up to 1 month.",
    reheat: "Reheat it uncovered in a hot pan with a few drops of oil until steaming. A microwave works but makes it softer.",
    healthier: "Use 1 tbsp of oil in a non-stick pan, and shift the balance towards more cauliflower and less potato.",
    vegetarianVegan: "It is already vegetarian and vegan as written.",
    equipment: "You need a wide kadai or frying pan with a lid. A clean kitchen towel helps to dry the vegetables.",
    doneness: "A knife should slide easily into the potato, while the cauliflower is tender but still holds its shape. The pan should look dry.",
    serveWith: "Serve it with roti or paratha, or as a side to dal tadka and jeera rice.",
    spiceAdjust: "For more heat, add another green chilli or ½ tsp of red chilli powder with the turmeric.",
    lessSpicy: "Leave out the green chilli, or add it whole and remove it before serving. The ginger still gives gentle warmth.",
    mistakes: "Avoid overcrowding the pan, adding water, cutting uneven pieces, and stirring so often that the vegetables break up.",
    beginner: "Cut the vegetables to an even size and it largely looks after itself.",
    scaling: "When doubling, cook in two pans or two batches. A crowded pan steams the vegetables and makes them mushy.",
  },
  "matar-paneer": {
    alsoNeed: "oil, cumin powder, coriander powder, salt, water and fresh coriander",
    substitute: "Yes. Use firm tofu instead of paneer, frozen peas instead of fresh, and canned crushed tomatoes instead of fresh ones.",
    advance: "Yes. Make the tomato-onion gravy up to 2 days ahead, then add the peas and paneer when reheating.",
    store: "Cool it, then refrigerate it in an airtight container within 2 hours of cooking.",
    fridge: "It keeps for up to 3 days in the fridge.",
    freeze: "Freeze the gravy on its own for up to 2 months. Add the paneer fresh, because freezing makes it crumbly.",
    reheat: "Warm it over low to medium heat with a splash of water until steaming, stirring gently so the paneer stays whole.",
    healthier: "Use low-fat paneer, reduce the oil, skip the optional cream and add extra peas.",
    vegetarianVegan: "It is already vegetarian. Use firm tofu and leave out the optional cream to make it vegan.",
    equipment: "You need a kadai or deep pan with a lid, and a blender for the tomato purée.",
    doneness: "The gravy base is ready when it is thick and the oil separates. The peas should be tender and the paneer soft and hot through.",
    serveWith: "Serve it with roti, paratha, naan or jeera rice.",
    spiceAdjust: "For more heat, add a chopped green chilli with the onion or ½ tsp of red chilli powder with the tomato purée.",
    lessSpicy: "It has no chilli as written. For an even milder gravy, reduce the garam masala to ½ tsp and add a little cream.",
    mistakes: "Avoid undercooking the tomato purée, overcooking the peas until they dull, and simmering the paneer for too long.",
    beginner: "It is a good first paneer curry because it uses one pan and a short ingredient list.",
    scaling: "When doubling, allow extra time for the tomato purée to thicken, and add the water gradually.",
  },
  "vegetable-samosas": {
    alsoNeed: "salt and water, plus coriander and tamarind chutneys to serve",
    timeNote: "The dough needs 30 minutes to rest; make the filling during that time.",
    yieldNote: "The dough makes 16 samosas, or 2 per serving.",
    substitute: "Yes. Use lemon juice instead of amchur, cumin seeds instead of ajwain in the dough, or ready-made samosa pastry to save time.",
    advance: "Yes. Make the filling a day ahead, or shape the samosas a few hours ahead and refrigerate them covered. Fry them just before serving.",
    store: "Cool them completely, then refrigerate them within 2 hours in a container lined with kitchen paper.",
    fridge: "Cooked samosas keep for 2 to 3 days. The pastry softens but crisps up again in the oven.",
    freeze: "Yes. Freeze them raw after shaping, in a single layer, then bag them for up to 2 months. Fry straight from frozen, adding 3 to 4 minutes.",
    reheat: "Heat them in the oven at 180°C for 10 to 12 minutes, or in an air fryer for about 5 minutes, until hot in the centre. Microwaving makes them soft.",
    healthier: "Brush them with oil and bake at 200°C for 25 minutes, turning halfway. You can also use part wholewheat flour and more peas in the filling.",
    vegetarianVegan: "They are already vegetarian and vegan as written. Check the label if you use ready-made pastry.",
    equipment: "You need a kadai or deep pan for frying, a rolling pin, a slotted spoon and a pot for the potatoes. A kitchen thermometer helps you hold the oil at 160°C.",
    doneness: "The pastry should be evenly golden and firm, with fewer bubbles in the oil. This takes 10 to 12 minutes at 160°C.",
    serveWith: "Serve them with coriander chutney, tamarind chutney and masala chai, or turn them into samosa chaat with chickpeas and yogurt.",
    spiceAdjust: "For more heat, add chopped green chilli or ½ tsp of red chilli powder to the filling.",
    lessSpicy: "The filling has no chilli as written. Serve it with sweet tamarind chutney instead of a hot green one.",
    mistakes: "Avoid soft dough, oil that is too hot, overfilling, and poorly sealed edges that open while frying.",
    beginner: "Shaping and slow frying take practice. Ready-made pastry is an easier starting point.",
    scaling: "When doubling, keep the spare dough covered so it does not dry out, and fry in small batches.",
  },
  "tandoori-chicken": {
    alsoNeed: "salt, plus sliced onion, lemon and mint chutney to serve",
    timeNote: "You must also allow at least 4 hours for marinating, ideally overnight.",
    substitute: "Yes. Strained plain yogurt can replace Greek yogurt, mild paprika can replace Kashmiri chilli powder, and vinegar can replace lemon juice.",
    advance: "Yes. Marinating overnight in the fridge gives the best result. Keep it to 24 hours, as the acid can make the meat mushy.",
    store: "Cool it, then refrigerate it in an airtight container within 2 hours of cooking. Discard any used marinade.",
    fridge: "Cooked tandoori chicken keeps for up to 3 days.",
    freeze: "Yes. Freeze the raw chicken in its marinade, or the cooked chicken, for up to 2 months. Thaw it overnight in the fridge.",
    reheat: "Cover it with foil and heat at 180°C for 10 to 15 minutes, until it reaches 74°C inside. Uncover it at the end to crisp the edges.",
    healthier: "It is already grilled instead of fried. Remove the skin, use low-fat Greek yogurt and halve the oil.",
    vegetarianVegan: "Yes. Use paneer or cauliflower for a vegetarian version and roast it for less time. For vegan, choose tofu or cauliflower with thick plant-based yogurt.",
    equipment: "You need an oven with a grill setting or a barbecue, a wire rack, a foil-lined tray, a large bowl and a sharp knife. A meat thermometer is useful.",
    doneness: "The thickest part, away from the bone, should reach at least 74°C. The juices should run clear and the edges should be charred.",
    serveWith: "Serve it with mint chutney, sliced onions, lemon wedges, and naan or jeera rice.",
    spiceAdjust: "For more heat, add 1 tsp of regular red chilli powder or cayenne to the marinade.",
    lessSpicy: "Halve the Kashmiri chilli powder, replace the rest with sweet paprika for colour, and serve it with yogurt or raita.",
    mistakes: "Avoid a watery marinade, cutting the marinating time short, skipping the scoring, and crowding the rack so the chicken steams.",
    beginner: "The marinade does most of the work. Plan ahead and check the temperature of the chicken.",
    scaling: "When doubling, use two trays with space between the pieces and swap their positions halfway through.",
  },
  "jeera-rice": {
    alsoNeed: "salt and water",
    timeNote: "Allow 20 minutes extra for soaking the rice and 10 minutes for resting.",
    substitute: "Yes. Use oil or butter instead of ghee. Other long-grain rice works if you adjust the water, and you can leave out any whole spice except the cumin.",
    advance: "It is best fresh. You can soak and drain the rice shortly beforehand, or cook it, cool it quickly and refrigerate it for the next day.",
    store: "Spread the rice out to cool quickly, then refrigerate it in an airtight container within 1 hour. Cooked rice should not sit at room temperature.",
    fridge: "Eat it within 1 to 2 days.",
    freeze: "Yes, for up to 1 month. Cool it quickly, freeze it in flat portions and reheat it straight from frozen.",
    reheat: "Sprinkle it with water, cover, and microwave or steam it until piping hot throughout. Reheat it only once.",
    healthier: "Halve the ghee, or use brown basmati with more water and a longer cooking time. Peas add fibre.",
    vegetarianVegan: "It is already vegetarian. Replace the ghee with oil to make it vegan.",
    equipment: "You need a heavy saucepan with a tight-fitting lid, a sieve for draining the rice and a fork for fluffing. A rice cooker also works.",
    doneness: "The water should be fully absorbed and the grains tender and separate, with no hard centre.",
    serveWith: "Serve it with dal tadka, chana masala, paneer butter masala, butter chicken or raita.",
    spiceAdjust: "It is very mild as written. For some heat, add a slit green chilli or a few black peppercorns to the ghee.",
    lessSpicy: "It contains no chilli. For an even gentler flavour, leave out the cloves and cardamom.",
    mistakes: "Avoid skipping the rinse, burning the cumin, lifting the lid during cooking, and stirring the rice before it has rested.",
    beginner: "Measure the water carefully and leave the lid closed.",
    scaling: "When doubling, use a wider pot and slightly less than double the water, because less evaporates in proportion.",
  },
  "pav-bhaji": {
    alsoNeed: "ginger-garlic paste, salt and water",
    substitute: "Yes. Use any soft vegetables you have, burger buns instead of pav, and oil or vegan butter instead of butter.",
    advance: "Yes. Make the bhaji up to 2 days ahead and refrigerate it. Toast the pav and add the final butter, onion and lemon when serving.",
    store: "Cool the bhaji, then refrigerate it in an airtight container within 2 hours. Keep the pav separate at room temperature.",
    fridge: "The bhaji keeps for up to 3 days in the fridge.",
    freeze: "Yes. Freeze the bhaji without pav for up to 2 months, then thaw it overnight in the fridge.",
    reheat: "Heat the bhaji in a pan with a splash of water, stirring until steaming, and finish with a little butter. Toast the pav fresh.",
    healthier: "Cut the butter to 2 tbsp, replace some potato with cauliflower or carrot, and serve it with wholewheat pav.",
    vegetarianVegan: "It is already vegetarian. For a vegan version, use oil or vegan butter and check that the rolls contain no dairy or egg.",
    equipment: "You need a pressure cooker or large pot for the vegetables, a wide tawa, kadai or frying pan, and a potato masher.",
    doneness: "The vegetables should be almost smooth, and the bhaji should be thick and glossy, with no raw tomato taste.",
    serveWith: "Serve it with buttered pav, chopped onion, lemon wedges, fresh coriander and an extra knob of butter.",
    spiceAdjust: "For more heat, add chopped green chilli with the onions or a spoonful of red chilli-garlic paste.",
    lessSpicy: "Reduce the pav bhaji masala to 2 tbsp, leave out the Kashmiri chilli powder and add a little more potato.",
    mistakes: "Avoid undercooking the vegetables, not mashing enough, rushing the tomatoes, and leaving the bhaji watery.",
    beginner: "Everything gets mashed together, so neat chopping and exact timing do not matter much.",
    scaling: "When doubling, use your widest pan, mash the vegetables before adding them and add the masala gradually.",
  },
  "gulab-jamun": {
    alsoNeed: "chopped pistachios to garnish",
    timeNote: "Allow at least 2 hours more for soaking in syrup; overnight is best.",
    yieldNote: "That is 20 pieces, so many people will want two.",
    substitute: "Yes. Replace the milk powder and ghee with 200 g of grated khoya for a richer version. You can also leave out the saffron or use extra cardamom instead of rose water.",
    advance: "Yes, they are ideal for making ahead. Fry and soak them a day before serving so they absorb the syrup fully.",
    store: "Keep them covered in their syrup in an airtight container in the fridge.",
    fridge: "They keep for up to 5 days in the fridge, submerged in syrup.",
    freeze: "Yes. Freeze the fried balls without syrup for up to 1 month, then thaw them and soak them in fresh warm syrup.",
    reheat: "Warm them gently in their syrup over low heat, or microwave them for 10 to 20 seconds. Do not boil them, as they can break.",
    healthier: "They are a treat, so smaller pieces are the easiest change. You can also drain off the syrup before serving. Baking is possible, but the texture is firmer.",
    vegetarianVegan: "They are already vegetarian. A vegan version is harder because the dough is based on milk powder; use a recipe designed for plant-based milk powder instead of a straight swap.",
    equipment: "You need a kadai or deep pan for frying, a saucepan for the syrup, a mixing bowl and a slotted spoon. A kitchen thermometer helps you hold the oil at 150°C.",
    doneness: "They should be evenly deep golden after 8 to 10 minutes at 150°C. Cut one open to check that the centre is cooked and not doughy.",
    serveWith: "Serve them warm with vanilla ice cream or rabri, or at room temperature with chopped pistachios.",
    spiceAdjust: "This dessert has no chilli heat. You can add more cardamom or saffron for a stronger aroma.",
    lessSpicy: "There is nothing hot to remove. If you find cardamom strong, use 2 pods instead of 4.",
    mistakes: "Avoid cracks in the dough balls, overworking the dough, frying in hot oil, and putting them in boiling syrup.",
    beginner: "Fry one test piece first to check the dough and oil temperature before cooking the rest.",
    scaling: "When doubling, fry in small batches and keep the waiting dough balls covered. Use a wide container so every piece can soak.",
  },
};

type Keeping = Pick<FaqNotes, "store" | "fridge" | "freeze" | "reheat" | "scaling">;

const sealed = "Cool it, then refrigerate it in an airtight container within 2 hours of cooking.";
const cookedRice = "Spread it out to cool quickly, then refrigerate it in an airtight container within 1 hour. Cooked rice should not sit at room temperature.";

const keeping: Record<KeepFamily, Keeping> = {
  curry: {
    store: sealed,
    fridge: "It keeps for up to 3 days in the fridge.",
    freeze: "Yes, for up to 2 months. Thaw it overnight in the fridge. Any paneer or potato will be softer or more crumbly afterwards.",
    reheat: "Warm it over medium-low heat with a splash of water, stirring gently, until steaming hot throughout.",
    scaling: "When doubling, use a wider pan, add liquid gradually and allow extra time for the base to cook down.",
  },
  meat: {
    store: sealed,
    fridge: "It keeps for up to 3 days in the fridge.",
    freeze: "Yes, for up to 2 months. Thaw it overnight in the fridge before reheating.",
    reheat: "Heat it, covered, until it is steaming hot and reaches 74°C throughout. Add a splash of water if needed, and reheat only what you will eat.",
    scaling: "When doubling, brown or cook the meat in batches so the pan stays hot, and season gradually.",
  },
  rice: {
    store: cookedRice,
    fridge: "Eat it within 1 to 2 days.",
    freeze: "Yes, for up to 1 month if you cool and freeze it promptly in flat portions.",
    reheat: "Sprinkle it with water, cover, and heat until piping hot throughout. Reheat it only once.",
    scaling: "When doubling, use a wider pot or pan so the grains stay separate.",
  },
  fried: {
    store: "Cool them fully, then refrigerate them within 2 hours in a container lined with kitchen paper.",
    fridge: "They keep for up to 2 days, but they lose their crunch.",
    freeze: "Yes. Freeze them cooked and cooled in a single layer, then bag them for up to 1 month. Crisp them from frozen in a hot oven.",
    reheat: "Heat them in an oven or air fryer at 190°C for 6 to 10 minutes until hot and crisp. A microwave makes them soft.",
    scaling: "When doubling, cook in more batches instead of crowding the pan.",
  },
  bread: {
    store: "Let them cool, wrap them in a clean towel or foil, and keep them in an airtight container.",
    fridge: "They are best on the day. Refrigerated in an airtight container, they keep for 2 to 3 days.",
    freeze: "Yes. Stack them with baking paper between each one and freeze for up to 2 months.",
    reheat: "Warm them on a hot skillet for about 30 seconds per side, or wrap them in a damp towel and microwave briefly.",
    scaling: "When doubling, keep the spare dough covered so it does not dry out.",
  },
  chutney: {
    store: "Spoon it into a clean, sealed container, refrigerate it straight away, and always use a clean spoon.",
    fridge: "It keeps for 3 to 4 days in the fridge.",
    freeze: "Yes. Freeze it in an ice cube tray, then bag the cubes for up to 2 months.",
    reheat: "It is served cold, so there is no need to reheat it.",
    scaling: "It scales easily. Add chilli and salt gradually and taste as you go.",
  },
  breakfast: {
    store: sealed,
    fridge: "It is best fresh and keeps for up to 2 days in the fridge.",
    freeze: "It is not ideal, because it dries out and the texture changes.",
    reheat: "Sprinkle it with a little water, cover, and steam or microwave until hot.",
    scaling: "When doubling, use a wider pan or cook in two batches so it heats evenly.",
  },
  dessert: {
    store: "Cool it, then refrigerate it in a covered container within 2 hours.",
    fridge: "It keeps for up to 4 days in the fridge.",
    freeze: "Yes, for up to 1 month, though the texture may be slightly grainier. Thaw it overnight in the fridge.",
    reheat: "Warm it gently with a splash of milk, or serve it chilled.",
    scaling: "When doubling, use a wide, heavy pot and allow more time for the milk to reduce.",
  },
  drink: {
    store: "Pour it into a sealed bottle or jar and refrigerate it straight away.",
    fridge: "It is best fresh and keeps for up to 1 day in the fridge.",
    freeze: "It is not ideal as a drink, because the dairy can separate. You can freeze it as ice pops.",
    reheat: "It is served cold, so there is no need to reheat it.",
    scaling: "It scales easily. Work in batches if your blender or pan is small.",
  },
};

function fromCatalogue(recipe: Recipe, faq: CatalogueFaq): FaqNotes {
  const equipment = recipe.equipment ?? [];
  const list = equipment.length > 1 ? `${equipment.slice(0, -1).join(", ")} and ${equipment.at(-1)}` : equipment[0];
  return {
    ...keeping[faq.keeps],
    alsoNeed: "",
    vegetarianVegan: "It is already vegetarian and vegan as written.",
    equipment: `You need the following: ${list}.`,
    spiceAdjust: "It has no chilli heat, but you can adjust the aromatic spices to taste.",
    lessSpicy: "It contains no chilli, so there is nothing to reduce.",
    ...faq,
  };
}

function getNotes(recipe: Recipe): FaqNotes | undefined {
  const faq = catalogueFaqs[recipe.slug];
  return faq ? fromCatalogue(recipe, faq) : notes[recipe.slug];
}

const spiceLabels = ["", "very mild", "mild", "medium", "hot", "very hot"];

const formatMinutes = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${rest} minutes`;
  return `${hours} hour${hours > 1 ? "s" : ""}${rest ? ` ${rest} minutes` : ""}`;
};

const formatIngredient = ({ name, quantity, unit, note }: Recipe["ingredients"][number]) =>
  `${name} – ${quantity}${unit === "whole" ? "" : ` ${unit}`}${toUS(quantity, unit) && ` (${toUS(quantity, unit)})`}${note ? `, ${note}` : ""}`;

const join = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(" ");

/** The standard recipe questions, followed by any extra questions on the recipe itself. */
export function getRecipeFaqs(recipe: Recipe): Faq[] {
  const n = getNotes(recipe);
  const { title, prepMinutes, cookMinutes, servings, spiceLevel, difficulty } = recipe;

  const faqs: Faq[] = [
    {
      q: "How do I make this recipe?",
      a: `To make ${title}, follow these ${recipe.steps.length} steps:`,
      list: recipe.steps.map((s) => s.instruction),
    },
    {
      q: "What ingredients are required for this recipe?",
      a: join(
        `For ${servings} servings of ${title} you need: ${recipe.ingredients.map(formatIngredient).join("; ")}.`,
        n?.alsoNeed && `You will also need ${n.alsoNeed}.`,
      ),
    },
    {
      q: "How long does it take to prepare and cook?",
      a: join(
        `${title} takes about ${formatMinutes(prepMinutes + cookMinutes)}: ${formatMinutes(prepMinutes)} to prepare and ${cookMinutes ? `${formatMinutes(cookMinutes)} to cook` : "no cooking"}.`,
        n?.timeNote,
      ),
    },
    {
      q: "How many servings does this recipe make?",
      a: join(`This ${title} recipe makes ${servings} servings.`, n?.yieldNote),
    },
    // Recipes without hand-written notes show only the questions the data can answer.
    ...(n
      ? [
          { q: "Can I substitute any ingredients?", a: n.substitute },
          { q: "Can I prepare this recipe in advance?", a: n.advance },
          { q: "How should I store leftovers?", a: n.store },
          { q: "How long does this recipe last in the refrigerator?", a: n.fridge },
          { q: "Can I freeze this recipe?", a: n.freeze },
          { q: "How do I reheat this dish?", a: n.reheat },
          { q: "Can I make this recipe healthier?", a: n.healthier },
          { q: "Can I make this recipe vegetarian or vegan?", a: n.vegetarianVegan },
          { q: "What kitchen equipment is needed?", a: n.equipment },
          { q: "How do I know when the dish is fully cooked?", a: n.doneness },
          { q: "What can I serve with this recipe?", a: n.serveWith },
          {
            q: "Can I adjust the spice level?",
            a: `${title} is rated ${spiceLevel} out of 5 (${spiceLabels[spiceLevel]}). ${n.spiceAdjust}`,
          },
          { q: "How can I make this recipe less spicy?", a: n.lessSpicy },
          { q: "What are the common mistakes to avoid?", a: n.mistakes },
        ]
      : []),
    {
      q: "Is this recipe suitable for beginners?",
      a: join(
        {
          Easy: `Yes. ${title} is rated easy.`,
          Medium: `Yes, with a little care. ${title} is rated medium difficulty.`,
          Advanced: `It is better suited to cooks with some experience, as ${title} is rated advanced.`,
        }[difficulty],
        n?.beginner,
      ),
    },
    {
      q: "Can I double or reduce the recipe quantities?",
      a: join(
        "Yes. Use the plus and minus buttons beside the ingredients to scale the quantities.",
        n?.scaling,
      ),
    },
  ];

  return [...faqs.map((faq) => ({ ...faq, a: addUSMeasures(faq.a) })), ...(recipe.faqs ?? [])];
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function buildFaqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a, list }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: {
        "@type": "Answer",
        text:
          `<p>${escapeHtml(a)}</p>` +
          (list ? `<ol>${list.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>` : ""),
      },
    })),
  };
}
