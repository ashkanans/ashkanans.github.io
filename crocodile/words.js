// Word decks for Crocoboom. One word or phrase per comma. Add your own freely.
const deck = (text) => text.split(',').map((w) => w.trim()).filter(Boolean);

export const WORDS = {
  easy: deck(`
    penguin, toothbrush, pizza, snowman, elephant, guitar, umbrella, banana, bicycle, monkey,
    spider, butterfly, shower, piano, football, ice cream, rabbit, helicopter, candle, scissors,
    kangaroo, sleeping, swimming, hammer, camera, chicken, baby, ghost, robot, snake,
    mirror, ladder, balloon, coffee, sandwich, telephone, giraffe, frog, dancing, crying,
    sunglasses, spaghetti, fishing, clock, birthday cake, book, glasses, hat, dog, cat,
    horse, duck, bee, lion, shark, crab, octopus, turtle, mouse, owl,
    apple, lemon, onion, carrot, popcorn, egg, cheese, chocolate, soup, hamburger,
    airplane, train, boat, bus, motorcycle, rocket, car, taxi, tractor, elevator,
    chair, bed, pillow, door, key, window, lamp, broom, fridge, washing machine,
    rain, snow, wind, sun, moon, rainbow, volcano, beach, mountain, river,
    doctor, teacher, chef, police officer, firefighter, clown, king, queen, pirate, magician,
    singer, farmer, dentist, painter, astronaut, superhero, vampire, zombie, witch, mermaid,
    jumping, running, laughing, sneezing, yawning, whispering, driving, cooking, reading, singing,
    tennis, basketball, boxing, bowling, golf, skiing, drums, violin, trumpet, microphone,
    shoes, socks, ring, watch, scarf, gloves, backpack, wallet, belt, necklace,
    tree, flower, cactus, mushroom, grass, tooth, nose, beard, elbow, belly button,
    knife, spoon, plate, bottle, teapot, soap, towel, toilet paper, hairdryer, comb,
    Christmas tree, present, fireworks, pumpkin, kite, swing, slide, puzzle, dice, teddy bear
  `),

  medium: deck(`
    traffic jam, lifeguard, hangover, wrapping a present, selfie, hiccups, tightrope walker, vacuum cleaner, parallel parking, sunburn,
    job interview, roller coaster, alarm clock, haircut, fortune teller, chewing gum, mosquito bite, flat tyre, treadmill, karaoke,
    babysitter, tug of war, moonwalk, hide and seek, sleepwalking, brain freeze, food poisoning, wedding speech, lost luggage, passport photo,
    chopsticks, contact lenses, cable car, photocopier, revolving door, metal detector, escalator, vending machine, traffic light, speed camera,
    snoring, tickling, arm wrestling, hitchhiking, meditation, yoga class, push-ups, belly dancing, limbo, skipping rope,
    scuba diving, surfing, ice skating, rock climbing, archery, fencing, sumo wrestling, bungee jumping, parachute, trampoline,
    hedgehog, chameleon, ostrich, sloth, peacock, jellyfish, woodpecker, flamingo, porcupine, hamster wheel,
    barista, plumber, librarian, bodyguard, hairdresser, orchestra conductor, tour guide, flight attendant, goalkeeper, referee,
    detective, locksmith, beekeeper, ventriloquist, stuntman, butcher, tailor, surgeon, optician, night guard,
    campfire, tent, sleeping bag, compass, treasure map, message in a bottle, desert island, quicksand, avalanche, lighthouse,
    earthquake, tornado, thunderstorm, eclipse, shooting star, waterfall, iceberg, sandcastle, scarecrow, windmill,
    fondue, sushi, pancake, garlic bread, hot sauce, candy floss, fortune cookie, wedding cake, leftovers, takeaway,
    blind date, first kiss, break-up, engagement ring, honeymoon, mother-in-law, twins, best man, surprise party, housewarming,
    password, wrong number, group chat, voice message, low battery, video call, autocorrect, spam email, screenshot, headphones,
    pickpocket, bank robbery, escape room, handcuffs, fingerprint, lie detector, witness, getaway car, burglar, safe,
    crossword, chess, poker face, juggling, magic trick, puppet show, pinball machine, darts, jigsaw, musical chairs,
    ironing, changing a light bulb, washing the dishes, changing a nappy, burnt toast, blocked sink, moving house, flat-pack furniture, spring cleaning, wet paint,
    haunted house, werewolf, dragon, genie, crystal ball, time machine, invisible man, flying carpet, mummy, unicorn
  `),

  hard: deck(`
    déjà vu, jealousy, inflation, peer pressure, awkward silence, procrastination, gravity, nostalgia, white lie, second-hand embarrassment,
    stage fright, midlife crisis, plot twist, free will, sarcasm, small talk, guilty pleasure, writer's block, culture shock, jet lag,
    impostor syndrome, butterfly effect, placebo, evolution, black hole, artificial intelligence, optical illusion, photosynthesis, parallel universe, chain reaction,
    karma, irony, patience, revenge, freedom, boredom, curiosity, stubbornness, confidence, forgiveness,
    deadline, bankruptcy, overtime, monopoly, stock market, insurance, small print, loophole, bribery, lawsuit,
    conspiracy theory, urban legend, superstition, propaganda, censorship, democracy, bureaucracy, diplomacy, espionage, treason,
    piece of cake, spill the beans, break the ice, cold feet, elephant in the room, the last straw, once in a blue moon, under the weather, cry over spilt milk, bite the bullet,
    barking up the wrong tree, let the cat out of the bag, when pigs fly, a storm in a teacup, the tip of the iceberg, a needle in a haystack, walking on eggshells, burning bridges, skeleton in the closet, a wild goose chase,
    double standard, comfort zone, vicious circle, domino effect, catch-22, blind spot, grey area, turning point, common sense, gut feeling,
    side effect, blood pressure, sleep deprivation, phobia, reflex, instinct, metabolism, hypnosis, immune system, muscle memory,
    encryption, algorithm, cloud storage, browser history, two-factor authentication, clickbait, echo chamber, influencer, screen time, software update,
    renaissance, archaeology, extinction, ice age, time zone, leap year, equator, continental drift, prehistoric, industrial revolution,
    ventilation, camouflage, magnetism, friction, evaporation, echo, vacuum, static electricity, centrifugal force, speed of light,
    punchline, cliffhanger, stunt double, standing ovation, soundtrack, improvisation, body language, tongue twister, rhetorical question, running joke,
    passive-aggressive, overthinking, absent-minded, two-faced, nosy, gullible, clumsy, bossy, homesick, speechless,
    minimalism, etiquette, fashion victim, bargain hunting, impulse buy, sibling rivalry, generation gap, empty nest, family reunion, inheritance,
    wake-up call, false alarm, close call, dead end, blank cheque, ghost town, red carpet, silver lining, thin ice, rat race,
    mind reader, control freak, party pooper, backseat driver, early bird, black sheep, couch potato, devil's advocate, teacher's pet, third wheel
  `),
};
