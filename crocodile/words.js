// Word decks for Crocoboom. Words and phrases are separated by commas. Add your own freely.
const deck = (text) => text.split(',').map((w) => w.trim().replace(/\s+/g, ' ')).filter(Boolean);

export const WORDS = {
  easy: deck(`
    penguin, toothbrush, pizza, snowman, elephant, guitar, umbrella, banana, bicycle, monkey, spider, butterfly, shower, piano, football, ice cream,
    rabbit, helicopter, candle, scissors, kangaroo, sleeping, swimming, hammer, camera, chicken, baby, ghost, robot, snake, mirror, ladder, balloon,
    coffee, sandwich, telephone, giraffe, frog, dancing, crying, sunglasses, spaghetti, fishing, clock, birthday cake, book, glasses, hat, dog, cat,
    horse, duck, bee, lion, shark, crab, octopus, turtle, mouse, owl, apple, lemon, onion, carrot, popcorn, egg, cheese, chocolate, soup, hamburger,
    airplane, train, boat, bus, motorcycle, rocket, car, taxi, tractor, elevator, chair, bed, pillow, door, key, window, lamp, broom, fridge, washing
    machine, rain, snow, wind, sun, moon, rainbow, volcano, beach, mountain, river, doctor, teacher, chef, police officer, firefighter, clown, king,
    queen, pirate, magician, singer, farmer, dentist, painter, astronaut, superhero, vampire, zombie, witch, mermaid, jumping, running, laughing,
    sneezing, yawning, whispering, driving, cooking, reading, singing, tennis, basketball, boxing, bowling, golf, skiing, drums, violin, trumpet,
    microphone, shoes, socks, ring, watch, scarf, gloves, backpack, wallet, belt, necklace, tree, flower, cactus, mushroom, grass, tooth, nose, beard,
    elbow, belly button, knife, spoon, plate, bottle, teapot, soap, towel, toilet paper, hairdryer, comb, Christmas tree, present, fireworks, pumpkin,
    kite, swing, slide, puzzle, dice, teddy bear, tiger, bear, wolf, fox, deer, zebra, camel, gorilla, hippo, rhino, crocodile, dolphin, whale, seal,
    polar bear, panda, koala, squirrel, bat, pig, cow, sheep, goat, donkey, rooster, turkey, goose, swan, parrot, eagle, pigeon, seagull, goldfish,
    starfish, lobster, snail, worm, ant, fly, mosquito, ladybird, caterpillar, dragonfly, scorpion, lizard, dinosaur, puppy, kitten, bull, pony, hen,
    chick, lamb, beaver, otter, raccoon, skunk, moose, leopard, orange, strawberry, grapes, pineapple, watermelon, cherry, peach, pear, coconut,
    mango, kiwi, avocado, tomato, potato, cucumber, broccoli, garlic, pepper, corn, peas, lettuce, chilli, bread, butter, milk, yogurt, honey, jam,
    sugar, salt, rice, pasta, lasagne, risotto, tiramisu, gelato, cappuccino, espresso, tea, juice, water, wine, beer, cocktail, lemonade, milkshake,
    smoothie, hot chocolate, croissant, doughnut, muffin, cookie, biscuit, cupcake, cake, pie, waffle, cereal, omelette, fried egg, bacon, sausage,
    hot dog, steak, meatball, kebab, taco, chips, crisps, ketchup, mustard, mayonnaise, salad, olive, nuts, peanut butter, lollipop, candy,
    marshmallow, picnic, breakfast, dinner, fish and chips, noodles, table, sofa, armchair, desk, shelf, wardrobe, drawer, carpet, curtain, blanket,
    mattress, cushion, clothes hanger, iron, bucket, mop, bin, sink, bath, toilet, tap, sponge, oven, toaster, microwave, kettle, frying pan,
    saucepan, fork, bowl, cup, mug, glass, straw, napkin, tin opener, corkscrew, blender, dishwasher, television, radio, remote control, computer,
    laptop, keyboard, computer mouse, printer, tablet, charger, battery, light bulb, torch, plug, fan, heater, air conditioner, doorbell, stairs,
    roof, chimney, garage, garden, fence, gate, balcony, swimming pool, letterbox, vase, picture frame, matches, lighter, ashtray, basket, trousers,
    jeans, shorts, skirt, dress, shirt, T-shirt, jumper, coat, jacket, raincoat, pyjamas, swimsuit, bikini, underwear, bra, tie, bow tie, suit,
    wedding dress, trainers, boots, sandals, slippers, high heels, flip-flops, cap, helmet, crown, earrings, bracelet, handbag, suitcase, button, zip,
    pocket, apron, uniform, wig, mask, lipstick, perfume, nail polish, make-up, razor, shampoo, toothpaste, hairbrush, tissue, plaster, head, hair,
    face, eye, ear, mouth, lips, tongue, chin, neck, shoulder, arm, hand, finger, thumb, fingernail, chest, back, stomach, leg, knee, foot, toe, heel,
    eyebrow, moustache, muscle, heart, brain, bone, skeleton, blood, wrinkles, freckles, ponytail, curly hair, bald, school, hospital, church, castle,
    supermarket, bank, restaurant, cinema, theatre, museum, library, zoo, circus, park, playground, airport, train station, bus stop, petrol station,
    car park, hotel, office, factory, farm, bakery, pharmacy, post office, police station, prison, stadium, gym, nightclub, bridge, tunnel, road,
    motorway, roundabout, pyramid, tower, skyscraper, house, igloo, treehouse, village, city, island, cave, forest, jungle, desert, lake, ocean, wave,
    hill, cliff, field, pond, sunrise, sunset, star, cloud, lightning, storm, fog, ice, fire, smoke, sky, planet, rock, sand, mud, leaf, rose,
    sunflower, tulip, palm tree, branch, seed, puddle, icicle, snowball, summer, winter, spring, autumn, night, morning, shadow, bike, scooter,
    skateboard, roller skates, ambulance, fire engine, police car, truck, van, ship, submarine, sailing boat, canoe, ferry, tram, underground,
    spaceship, hot-air balloon, wheel, steering wheel, seat belt, traffic cone, stop sign, zebra crossing, map, passport, ticket, anchor, nurse,
    waiter, bartender, postman, builder, soldier, pilot, sailor, cleaner, driver, baker, judge, thief, spy, scientist, actor, dancer, ballerina, DJ,
    model, photographer, journalist, footballer, cowboy, knight, ninja, prince, princess, wizard, fairy, angel, devil, elf, giant, monster, alien,
    Santa Claus, reindeer, bride, groom, grandmother, grandfather, boss, student, neighbour, tourist, cavewoman, caveman, eating, drinking, walking,
    falling, climbing, flying, crawling, hopping, kicking, throwing, catching, pushing, pulling, digging, writing, drawing, painting, counting,
    thinking, listening, talking, shouting, clapping, waving, pointing, hugging, kissing, smiling, winking, blinking, coughing, scratching,
    stretching, shivering, sweating, shaving, brushing your teeth, washing your hands, taking a shower, getting dressed, tying shoelaces, waking up,
    snoozing, dreaming, shopping, paying, knocking, whistling, clicking your fingers, blowing a kiss, sitting down, standing up, hiding, fighting,
    stealing, chasing, bowing, sweeping, watering plants, washing the car, feeding the ducks, walking the dog, riding a horse, taking a photo, making
    a phone call, sending a text, opening a present, blowing out candles, lighting a candle, peeling a banana, cutting an onion, stirring soup,
    pouring water, licking an ice cream, volleyball, rugby, baseball, cricket, table tennis, badminton, ice hockey, karate, judo, gymnastics, cycling,
    sailing, rowing, diving, weightlifting, goal, whistle, medal, trophy, racket, ball, hopscotch, tag, marbles, playing cards, board game, video
    game, jack-in-the-box, yo-yo, spinning top, doll, toy car, building blocks, see-saw, sandpit, bubble, bubble bath, frisbee, water pistol,
    merry-go-round, ferris wheel, saxophone, flute, harp, accordion, tambourine, triangle, bell, choir, song, band, concert, disco ball, loudspeaker,
    record player, maracas, bagpipes, recorder, harmonica, pen, pencil, rubber, ruler, paper, notebook, glue, tape, stapler, paper clip, calculator,
    blackboard, chalk, school bag, exam, homework, newspaper, magazine, comic, dictionary, letter, envelope, stamp, postcard, calendar, diary,
    sticker, paintbrush, crayon, globe, magnet, magnifying glass, telescope, microscope, binoculars, thermometer, syringe, pill, bandage, wheelchair,
    crutches, stethoscope, screwdriver, saw, drill, nail, screw, spanner, axe, shovel, rake, wheelbarrow, lawnmower, hose, watering can, paint roller,
    toolbox, rope, chain, padlock, needle, thread, sewing machine, knitting, tape measure, money, coin, credit card, piggy bank, cash machine,
    treasure chest, gold, diamond, sword, shield, bow and arrow, cannon, flag, lucky charm, horseshoe, four-leaf clover, magic wand, broomstick,
    cauldron, magic lamp, birthday, party, wedding, New Year's Eve, Halloween, Easter egg, carnival, Christmas stocking, bauble, tinsel, candy cane,
    gingerbread man, sleigh, snowflake, mistletoe, nativity scene, panettone, champagne
  `),

  medium: deck(`
    traffic jam, lifeguard, hangover, wrapping a present, selfie, hiccups, tightrope walker, vacuum cleaner, parallel parking, sunburn, job interview,
    roller coaster, alarm clock, haircut, fortune teller, chewing gum, mosquito bite, flat tyre, treadmill, karaoke, babysitter, tug of war, moonwalk,
    hide and seek, sleepwalking, brain freeze, food poisoning, wedding speech, lost luggage, passport photo, chopsticks, contact lenses, cable car,
    photocopier, revolving door, metal detector, escalator, vending machine, traffic light, speed camera, snoring, tickling, arm wrestling,
    hitchhiking, meditation, yoga class, push-ups, belly dancing, limbo, skipping rope, scuba diving, surfing, ice skating, rock climbing, archery,
    fencing, sumo wrestling, bungee jumping, parachute, trampoline, hedgehog, chameleon, ostrich, sloth, peacock, jellyfish, woodpecker, flamingo,
    porcupine, hamster wheel, barista, plumber, librarian, bodyguard, hairdresser, orchestra conductor, tour guide, flight attendant, goalkeeper,
    referee, detective, locksmith, beekeeper, ventriloquist, stuntman, butcher, tailor, surgeon, optician, night guard, campfire, tent, sleeping bag,
    compass, treasure map, message in a bottle, desert island, quicksand, avalanche, lighthouse, earthquake, tornado, thunderstorm, eclipse, shooting
    star, waterfall, iceberg, sandcastle, scarecrow, windmill, fondue, sushi, pancake, garlic bread, hot sauce, candy floss, fortune cookie, wedding
    cake, leftovers, takeaway, blind date, first kiss, break-up, engagement ring, honeymoon, mother-in-law, twins, best man, surprise party,
    housewarming, password, wrong number, group chat, voice message, low battery, video call, autocorrect, spam email, screenshot, headphones,
    pickpocket, bank robbery, escape room, handcuffs, fingerprint, lie detector, witness, getaway car, burglar, safe, crossword, chess, poker face,
    juggling, magic trick, puppet show, pinball machine, darts, jigsaw, musical chairs, ironing, changing a light bulb, washing the dishes, changing a
    nappy, burnt toast, blocked sink, moving house, flat-pack furniture, spring cleaning, wet paint, haunted house, werewolf, dragon, genie, crystal
    ball, time machine, invisible man, flying carpet, mummy, unicorn, armadillo, anteater, platypus, meerkat, lemur, orangutan, walrus, narwhal,
    manatee, stingray, seahorse, piranha, swordfish, electric eel, hermit crab, tarantula, praying mantis, stick insect, cockroach, firefly,
    grasshopper, centipede, moth, tadpole, iguana, cobra, rattlesnake, vulture, pelican, toucan, hummingbird, kingfisher, raven, mole, badger, ferret,
    llama, alpaca, buffalo, hyena, cheetah, panther, wild boar, guinea pig, guide dog, sheepdog, sausage dog, poodle, cat flap, fish tank, birdcage,
    beehive, spider's web, cocoon, ant hill, paella, guacamole, hummus, falafel, dumplings, spring roll, curry, chilli con carne, pesto, carbonara,
    bruschetta, mozzarella, parmesan, prosciutto, truffle, oyster, caviar, grater, rolling pin, whisk, oven gloves, colander, pressure cooker, pizza
    cutter, nutcracker, garlic press, food processor, chopping board, cling film, tin foil, lunch box, thermos, ice cube tray, cocktail shaker, wine
    tasting, buffet, menu, tip, bill, reservation, food truck, drive-through, room service, barbecue, food fight, pie in the face, cheese board,
    banana split, soufflé, meringue, icing, sprinkles, sourdough, gluten-free, vegan, cheat day, midnight snack, second helping, sell-by date, doggy
    bag, secret recipe, paramedic, midwife, vet, physiotherapist, psychologist, pharmacist, architect, engineer, electrician, carpenter, bricklayer,
    welder, mechanic, gardener, florist, jeweller, blacksmith, shoemaker, fishmonger, greengrocer, estate agent, accountant, lawyer, translator,
    receptionist, secretary, intern, air traffic controller, train conductor, bus driver, lorry driver, delivery rider, street artist, mime, acrobat,
    trapeze artist, lion tamer, fire-eater, hypnotist, stand-up comedian, film director, cameraman, make-up artist, sound engineer, weather presenter,
    newsreader, game show host, auctioneer, croupier, bouncer, chauffeur, butler, nanny, chimney sweep, window cleaner, dog walker, pet sitter,
    personal trainer, yoga teacher, ski instructor, football coach, cheerleader, mascot, linesman, jockey, matador, gladiator, samurai, Viking,
    pharaoh, monk, nun, priest, food critic, wedding planner, tattoo artist, sculptor, archaeologist, astronomer, marine biologist, park ranger,
    lumberjack, miner, private investigator, undercover cop, bomb disposal expert, secret agent, paragliding, hang-gliding, windsurfing, kitesurfing,
    water polo, synchronised swimming, snorkelling, white-water rafting, canoeing, rodeo, polo, squash, curling, bobsleigh, ski jump, snowboarding,
    figure skating, speed skating, pole vault, high jump, long jump, javelin, discus, shot put, hurdles, relay race, marathon, triathlon, penalty
    shoot-out, own goal, offside, corner kick, slam dunk, home run, hole in one, knockout, headlock, photo finish, false start, lap of honour,
    warm-up, sit-ups, star jumps, plank, squats, bench press, rowing machine, spin class, zumba, tango, salsa, waltz, breakdancing, tap dancing,
    ballet, line dancing, conga line, twerking, air guitar, headbanging, crowd surfing, encore, soundcheck, opera singer, lullaby, beatboxing,
    tone-deaf, national anthem, one-man band, airport security, boarding pass, duty-free, window seat, turbulence, emergency exit, life jacket,
    passport control, jet ski, cruise ship, seasick, sleeper train, missed flight, hand luggage, travel pillow, hostel, bunk beds, do not disturb,
    souvenir, guidebook, sightseeing bus, gondola, tuk-tuk, camel ride, safari, beach towel, sun cream, parasol, sun lounger, inflatable flamingo, tan
    lines, beach volleyball, rock pool, high tide, camper van, caravan, road trip, sat nav, breakdown lorry, jump leads, spare tyre, windscreen
    wipers, car wash, parking ticket, handbrake, reverse gear, three-point turn, learner driver, driving test, road rage, speeding fine, traffic
    warden, honking, overtaking, hairpin bend, toll booth, level crossing, tandem, unicycle, stabilisers, puncture, water cooler, swivel chair, coffee
    break, business card, briefcase, name badge, whiteboard, sticky note, shredder, filing cabinet, conference call, you're on mute, out of office,
    pay rise, night shift, strike, retirement party, office party, lunch break, team building, photocopying your face, clocking in, fire drill, sick
    note, daydreaming in class, detention, school play, spelling test, science experiment, graduation, prom, report card, cheating in a test, falling
    asleep at your desk, raising your hand, show and tell, sports day, school trip, lost property, toothache, headache, sore throat, runny nose,
    fever, stomach ache, sprained ankle, broken leg, black eye, nosebleed, paper cut, splinter, blister, insect bite, allergy, hay fever, cramp, pins
    and needles, stiff neck, backache, dizzy, fainting, first aid, stretcher, waiting room, eye test, blood test, injection, X-ray, plaster cast, neck
    brace, braces, false teeth, wisdom tooth, root canal, hearing aid, reading glasses, eyepatch, facelift, massage, sauna, face mask, manicure,
    pedicure, waxing, hair dye, perm, dreadlocks, mohawk, bad hair day, hair extensions, fake tan, beauty spot, goosebumps, dimples, double chin,
    six-pack, love handles, bow legs, tiptoes, smoke alarm, fuse box, power cut, leaking tap, blocked toilet, hot-water bottle, electric blanket,
    four-poster bed, rocking chair, beanbag, hammock, chandelier, lava lamp, grandfather clock, cuckoo clock, egg timer, hourglass, dimmer switch,
    doormat, dust, cobweb, laundry basket, clothes line, tumble dryer, odd socks, shrunken jumper, ironing board, feather duster, rubber gloves,
    plunger, bin day, recycling, compost, garden gnome, bird table, greenhouse, hedge trimmer, leaf blower, sprinkler, paddling pool, noisy
    neighbours, burglar alarm, spare key, locked out, peephole, removal van, open house, landlord, flatmate, housework, wallpaper, DIY, bubble wrap,
    instruction manual, sandpaper, spirit level, stepladder, crowbar, chainsaw, pickaxe, blowtorch, swiping right, ghosting someone, love letter, love
    at first sight, holding hands, spooning, pillow talk, love triangle, jealous ex, speed dating, candlelit dinner, going down on one knee, hen
    party, stag do, bouquet toss, first dance, vows, wedding crasher, mother of the bride, golden anniversary, divorce, baby shower, pregnancy test,
    giving birth, newborn, dummy, pushchair, high chair, potty training, bedtime story, tooth fairy, tantrum, terrible twos, naughty step, pocket
    money, imaginary friend, only child, godfather, stepmother, distant cousin, family tree, family photo, school run, hand-me-downs, awkward hug,
    double date, wingman, chat-up line, getting stood up, long-distance relationship, selfie stick, ring light, emoji, hashtag, notification, profile
    picture, blocking someone, friend request, left on read, voicemail, ringtone, cracked screen, dropping your phone in the toilet, forgotten
    password, buffering, no signal, wi-fi password, airplane mode, wireless headphones, tangled headphones, smartwatch, virtual reality, drone, 3D
    printer, robot vacuum, self-checkout, unexpected item in the bagging area, online shopping, unboxing, livestream, podcast, viral video, meme,
    photobomb, photo filter, pop-up advert, computer virus, blue screen, game over, extra life, final boss, loading screen, joystick, arcade, prison
    break, shoplifting, police chase, mugshot, courtroom, jury, hostage, ransom note, bulletproof vest, tear gas, night vision, secret passage,
    trapdoor, booby trap, decoy, disguise, false moustache, alibi, crime scene, chalk outline, autopsy, murder mystery, blackmail, forgery, smuggling,
    treasure hunt, pirate ship, walking the plank, wooden leg, hook hand, stowaway, shipwreck, castaway, mutiny, sea monster, sword fight, duel,
    catapult, drawbridge, moat, suit of armour, jousting, court jester, throne, dungeon, guillotine, Trojan horse, chariot, cave painting, time
    capsule, sphinx, centaur, minotaur, Medusa, cyclops, phoenix, griffin, goblin, troll, leprechaun, bigfoot, yeti, banshee, poltergeist, silver
    bullet, voodoo doll, ouija board, séance, zombie apocalypse, evil twin, mad scientist, love potion, magic beans, glass slipper, poisoned apple,
    sleeping beauty, big bad wolf, three little pigs, wishing well, fairy godmother, magic mirror, happily ever after, pumpkin carriage, alien
    abduction, flying saucer, laser gun, teleportation, force field, cape, sidekick, secret identity, X-ray vision, dominoes, backgammon, roulette,
    slot machine, bingo, raffle, lottery ticket, scratch card, bluffing, dealing cards, house of cards, table football, air hockey, snooker, crazy
    golf, laser tag, paintball, bouncy castle, dunk tank, coconut shy, tin can alley, hall of mirrors, ghost train, log flume, bumper cars, balloon
    animal, face painting, piñata, pass the parcel, pin the tail on the donkey, sack race, egg and spoon race, three-legged race, apple bobbing, water
    balloon, snowball fight, snow angel, making a snowman, sledging, ski lift, ice fishing, hot tub, fancy dress, masquerade ball, party hat,
    confetti, party popper, glow stick, standing in line, front row, VIP, backstage, autograph, paparazzi, catwalk, photo shoot, film set,
    clapperboard, 3D glasses, subtitles, trailer, horror film, silent film, western, musical, cartoon, spoiler, opening a stubborn jar, walking into a
    glass door, slipping on a banana skin, sneezing with your mouth full, getting out of a small car, chewing with your mouth open, looking for your
    glasses on your head, pushing a pull door, missing the last bus, spilling red wine, running for the train, carrying too many shopping bags,
    stepping in chewing gum, a wasp in the car, brushing a dog, bathing a cat, threading a needle, parking a caravan, putting up a tent, folding a
    fitted sheet, untangling fairy lights, assembling a wardrobe, plucking eyebrows, squeezing a spot, putting on tight jeans, eating spaghetti,
    eating with chopsticks, eating a hot pepper, eating corn on the cob, opening champagne, milking a cow, shearing a sheep, defusing a bomb, robbing
    a bank, delivering a baby, walking on the moon, escaping quicksand, taming a lion, wrestling a crocodile, fighting a bear, riding a mechanical
    bull, crossing a rope bridge, swimming with sharks, catching a chicken, chasing a bus, hailing a taxi, waiting for the kettle, trying to stay
    awake, sneaking in late, pretending to work, pretending to laugh, forgetting someone's name, waving at the wrong person, tripping in public,
    laughing at a funeral, crying at a film, dancing alone, singing in the shower, arguing with a satnav, talking to plants, regifting, haggling,
    queue-jumping, people-watching, hot-air balloon ride, volcano eruption, tidal wave, whirlpool, landslide, hurricane, hailstorm, heatwave, drought,
    flood, blizzard, frostbite, northern lights, full moon, meteor shower, Milky Way, space station, moon landing, countdown, spacewalk,
    weightlessness, oasis, mirage, sand dune, rainforest, canyon, glacier, geyser, coral reef, swamp, mangrove, stalactite, hot spring, hedge maze,
    bonsai, Venus flytrap, dandelion, poison ivy, stinging nettle, conker, acorn, bird's nest, dream catcher, wind chimes, weather vane, sundial,
    scented candle, incense, picket fence, park bench, statue, fountain, monument, leaning tower, Colosseum, Eiffel Tower, Great Wall of China, Big
    Ben, Statue of Liberty, Taj Mahal, Niagara Falls, Mount Everest, North Pole
  `),

  hard: deck(`
    déjà vu, jealousy, inflation, peer pressure, awkward silence, procrastination, gravity, nostalgia, white lie, second-hand embarrassment, stage
    fright, midlife crisis, plot twist, free will, sarcasm, small talk, guilty pleasure, writer's block, culture shock, jet lag, impostor syndrome,
    butterfly effect, placebo, evolution, black hole, artificial intelligence, optical illusion, photosynthesis, parallel universe, chain reaction,
    karma, irony, patience, revenge, freedom, boredom, curiosity, stubbornness, confidence, forgiveness, deadline, bankruptcy, overtime, monopoly,
    stock market, insurance, small print, loophole, bribery, lawsuit, conspiracy theory, urban legend, superstition, propaganda, censorship,
    democracy, bureaucracy, diplomacy, espionage, treason, piece of cake, spill the beans, break the ice, cold feet, elephant in the room, the last
    straw, once in a blue moon, under the weather, cry over spilt milk, bite the bullet, barking up the wrong tree, let the cat out of the bag, when
    pigs fly, a storm in a teacup, the tip of the iceberg, a needle in a haystack, walking on eggshells, burning bridges, skeleton in the closet, a
    wild goose chase, double standard, comfort zone, vicious circle, domino effect, catch-22, blind spot, grey area, turning point, common sense, gut
    feeling, side effect, blood pressure, sleep deprivation, phobia, reflex, instinct, metabolism, hypnosis, immune system, muscle memory, encryption,
    algorithm, cloud storage, browser history, two-factor authentication, clickbait, echo chamber, influencer, screen time, software update,
    renaissance, archaeology, extinction, ice age, time zone, leap year, equator, continental drift, prehistoric, industrial revolution, ventilation,
    camouflage, magnetism, friction, evaporation, echo, vacuum, static electricity, centrifugal force, speed of light, punchline, cliffhanger, stunt
    double, standing ovation, soundtrack, improvisation, body language, tongue twister, rhetorical question, running joke, passive-aggressive,
    overthinking, absent-minded, two-faced, nosy, gullible, clumsy, bossy, homesick, speechless, minimalism, etiquette, fashion victim, bargain
    hunting, impulse buy, sibling rivalry, generation gap, empty nest, family reunion, inheritance, wake-up call, false alarm, close call, dead end,
    blank cheque, ghost town, red carpet, silver lining, thin ice, rat race, mind reader, control freak, party pooper, backseat driver, early bird,
    black sheep, couch potato, devil's advocate, teacher's pet, third wheel, ambition, loyalty, courage, wisdom, honesty, generosity, greed, envy,
    pride, guilt, shame, regret, hope, despair, panic, relief, anticipation, disappointment, frustration, embarrassment, admiration, contempt,
    compassion, empathy, gratitude, humility, arrogance, optimism, pessimism, indifference, enthusiasm, melancholy, euphoria, serenity, obsession,
    temptation, suspicion, betrayal, trust, loneliness, solitude, privacy, dignity, reputation, charisma, intuition, imagination, inspiration,
    creativity, motivation, willpower, self-control, perfectionism, laziness, impulsiveness, naivety, cynicism, paranoia, denial, closure, chemistry,
    tension, chaos, harmony, balance, justice, equality, tolerance, prejudice, stereotype, identity, conscience, morality, destiny, coincidence, luck,
    eternity, infinity, silence, emptiness, tradition, progress, success, failure, victory, sacrifice, compromise, responsibility, independence,
    adolescence, tax return, mortgage, pension, interest rate, recession, budget, bonus, commission, supply and demand, black market, money
    laundering, pyramid scheme, tax haven, exchange rate, venture capital, start-up, merger, hostile takeover, shareholder, dividend, invoice,
    warranty, refund, product placement, market research, brand loyalty, planned obsolescence, free trial, subscription, hidden fees, terms and
    conditions, brainstorming, networking, micromanagement, outsourcing, work-life balance, burnout, corporate jargon, performance review, glass
    ceiling, golden handshake, probation period, freelance, side hustle, middle management, whistle-blower, office politics, conflict of interest,
    nepotism, unpaid internship, team spirit, scapegoat, red tape, paper trail, crowdfunding, philanthropy, relativity, quantum physics, big bang,
    dark matter, wormhole, supernova, light year, absolute zero, antimatter, nuclear fusion, radioactivity, half-life, electron, chemical reaction,
    catalyst, acid rain, greenhouse effect, carbon footprint, renewable energy, ozone layer, biodiversity, ecosystem, food chain, natural selection,
    survival of the fittest, missing link, genetic engineering, cloning, DNA, stem cell, antibiotic, vaccine, epidemic, quarantine, anaesthesia,
    transplant, prosthetic limb, insomnia, amnesia, dehydration, adrenaline, hormone, allergic reaction, peripheral vision, colour blindness, vertigo,
    claustrophobia, arachnophobia, agoraphobia, narcolepsy, hypochondriac, photographic memory, short attention span, sixth sense, out-of-body
    experience, near-death experience, lucid dream, subconscious, reverse psychology, Pavlov's dog, body clock, fight or flight, velocity,
    acceleration, inertia, momentum, buoyancy, erosion, condensation, osmosis, viscosity, refraction, wavelength, frequency, resonance, combustion,
    corrosion, fermentation, pollination, hibernation, migration, metamorphosis, symbiosis, parasite, predator, tectonic plates, magnetic field, solar
    system, orbit, sea level, water cycle, fossil fuel, hydroelectric power, perpetual motion, symmetry, probability, percentage, fraction, square
    root, prime number, pi, geometry, statistics, logic, paradox, hypothesis, theory, experiment, control group, trial and error, margin of error,
    correlation, cause and effect, scientific method, eureka moment, machine learning, neural network, chatbot, virtual assistant, search engine,
    firewall, hacker, phishing, malware, backup, open source, operating system, source code, debugging, infinite loop, pixel, resolution, bandwidth,
    download speed, internet of things, blockchain, cryptocurrency, digital detox, doomscrolling, cancel culture, online troll, fake news, deepfake,
    filter bubble, data breach, facial recognition, biometrics, surveillance, big data, user interface, dark mode, beta version, glitch, obsolete,
    analogue, self-driving car, smart home, singularity, Turing test, republic, monarchy, dictatorship, constitution, parliament, referendum, election
    campaign, exit poll, lobbying, coalition, veto, opposition, minister, ambassador, embassy, sanctions, ceasefire, peace treaty, cold war, civil
    disobedience, hunger strike, revolution, coup, colonialism, empire, human rights, freedom of speech, asylum, border control, citizenship, double
    agent, immunity, impeachment, scandal, public opinion, swing voter, landslide victory, minority government, welfare state, globalisation,
    gentrification, urbanisation, overpopulation, housing crisis, public transport, infrastructure, tourist trap, rush hour, neighbourhood watch,
    community service, life sentence, bail, parole, perjury, plea bargain, witness protection, circumstantial evidence, reasonable doubt, copyright,
    patent, plagiarism, power of attorney, statute of limitations, baroque, surrealism, impressionism, cubism, abstract art, still life,
    self-portrait, masterpiece, fresco, mosaic, perspective, silhouette, negative space, calligraphy, graffiti, installation art, performance art, art
    critic, metaphor, simile, alliteration, onomatopoeia, oxymoron, euphemism, hyperbole, pun, palindrome, anagram, acronym, synonym, cliché, satire,
    parody, allegory, foreshadowing, flashback, unreliable narrator, happy ending, anticlimax, breaking the fourth wall, dramatic irony, tragic hero,
    comic relief, antihero, sequel, prequel, spin-off, remake, cult classic, box-office flop, method acting, typecasting, ad-lib, monologue,
    understudy, dress rehearsal, stage whisper, intermission, prologue, epilogue, autobiography, ghostwriter, bestseller, page-turner, haiku,
    limerick, nursery rhyme, folklore, mythology, proverb, moral of the story, lost in translation, mother tongue, dialect, sign language, Morse code,
    body double, crescendo, falsetto, a cappella, one-hit wonder, earworm, minor key, kill two birds with one stone, the ball is in your court, hit
    the nail on the head, back to square one, beat around the bush, burn the midnight oil, bite off more than you can chew, add fuel to the fire, cut
    corners, face the music, get out of hand, go the extra mile, hang in there, hit the sack, jump on the bandwagon, let sleeping dogs lie, miss the
    boat, no pain no gain, on the ball, pull someone's leg, rain on someone's parade, see eye to eye, sit on the fence, take it with a pinch of salt,
    the best of both worlds, the whole nine yards, throw in the towel, time flies, turn a blind eye, wrap your head around it, you can't judge a book
    by its cover, a blessing in disguise, a dime a dozen, a taste of your own medicine, actions speak louder than words, all ears, all thumbs, an arm
    and a leg, apple of my eye, at the drop of a hat, back to the drawing board, blood is thicker than water, born with a silver spoon, break a leg,
    bring home the bacon, butterflies in your stomach, by the skin of your teeth, caught red-handed, chip on your shoulder, cross that bridge when we
    come to it, curiosity killed the cat, cut to the chase, don't count your chickens, don't put all your eggs in one basket, down to earth, drive
    someone up the wall, drop in the ocean, easier said than done, every cloud has a silver lining, everything but the kitchen sink, fish out of
    water, fit as a fiddle, get a grip, get off on the wrong foot, get your act together, give the benefit of the doubt, go with the flow, great minds
    think alike, have your cake and eat it, head in the clouds, head over heels, hold your horses, icing on the cake, in a nutshell, in hot water, in
    the same boat, it takes two to tango, keep your chin up, know the ropes, leave no stone unturned, let off steam, like father like son, long story
    short, lose your marbles, make a mountain out of a molehill, make ends meet, neck and neck, not my cup of tea, off the hook, off the record, on
    cloud nine, on thin ice, once bitten twice shy, out of the blue, out of the frying pan into the fire, over the moon, over the top, play it by ear,
    practice makes perfect, pull yourself together, put your foot in it, put your foot down, raining cats and dogs, read between the lines, rock the
    boat, Rome wasn't built in a day, rule of thumb, save for a rainy day, second wind, shoot yourself in the foot, sleep on it, slip of the tongue,
    speak of the devil, steal someone's thunder, stab in the back, swallow your pride, sweep it under the carpet, the early bird catches the worm, the
    grass is always greener, the pot calling the kettle black, third time lucky, through thick and thin, tie the knot, too many cooks spoil the broth,
    twist someone's arm, up in the air, wear your heart on your sleeve, when in Rome, wolf in sheep's clothing, you snooze you lose, social butterfly,
    drama queen, know-it-all, workaholic, night owl, chatterbox, busybody, troublemaker, daredevil, free spirit, hopeless romantic, people pleaser,
    penny-pincher, show-off, wallflower, copycat, heartbreaker, big mouth, big-headed, cold-blooded, thick-skinned, short-tempered, narrow-minded,
    open-minded, level-headed, light-fingered, soft-hearted, stuck-up, street-smart, tech-savvy, superficial, pretentious, eccentric, introvert,
    extrovert, narcissist, hypocrite, rebel, snob, optimist, sceptic, amateur, underdog, late bloomer, role model, arch-enemy, frenemy, soulmate,
    in-laws, humblebrag, backhanded compliment, retail therapy, buyer's remorse, first-world problem, bucket list, New Year's resolution, quarter-life
    crisis, senior moment, beginner's luck, Freudian slip, Achilles heel, Pandora's box, golden rule, safe bet, wild card, loose cannon, last resort,
    plan B, point of no return, moment of truth, worst-case scenario, slippery slope, self-fulfilling prophecy, snowball effect, ripple effect,
    bystander effect, survivor's guilt, Stockholm syndrome, fear of missing out, sunk cost, hindsight, tunnel vision, information overload, attention
    span, learning curve, food for thought, acquired taste, unspoken rule, open secret, public speaking, mixed feelings, bittersweet, love-hate
    relationship, unconditional love, unrequited love, poetic justice, pet peeve, inside joke, personal space, eye contact, daylight saving time,
    fifteen minutes of fame, golden age, stone age, dark ages, space race, gold rush, age of discovery, ancient ruins, lost civilisation,
    archaeological dig, hieroglyphics, carbon dating, cultural heritage, rite of passage, coming of age, Generation Z, retro, vintage, avant-garde,
    mainstream, counterculture, status symbol, mid-air collision, emergency landing, autopilot, no man's land, middle of nowhere, uncharted territory,
    international waters, bird's-eye view, vanishing point, horizon, altitude, latitude, foundation, blueprint, scale model, prototype, assembly line,
    quality control, supply chain, expiry date, preservative, calorie, protein, vitamin, digestion, appetite, aftertaste, aroma, texture, delicacy,
    Michelin star
  `),
};
