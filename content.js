'use strict';
// Curated English content; generated challenges require no external API.
const {randomInt}=require('node:crypto');
const triviaText=`What is the capital of France?|Paris
What is the capital of Italy?|Rome
What is the capital of Spain?|Madrid
What is the capital of Portugal?|Lisbon
What is the capital of Germany?|Berlin
What is the capital of Greece?|Athens
What is the capital of Norway?|Oslo
What is the capital of Finland?|Helsinki
What is the capital of Sweden?|Stockholm
What is the capital of Denmark?|Copenhagen
What is the capital of Poland?|Warsaw
What is the capital of Thailand?|Bangkok
What is the capital of Vietnam?|Hanoi
What is the capital of the Philippines?|Manila
What is the capital of Australia?|Canberra
What is the capital of New Zealand?|Wellington
What is the capital of Canada?|Ottawa
What is the capital of Brazil?|Brasilia|Brasília
What is the capital of Argentina?|Buenos Aires
What is the capital of Peru?|Lima
What is the capital of Chile?|Santiago
What is the capital of Egypt?|Cairo
What is the capital of Kenya?|Nairobi
What is the capital of Morocco?|Rabat
What is the capital of Bangladesh?|Dhaka
What is the capital of South Korea?|Seoul
What is the capital of Nepal?|Kathmandu
What is the capital of India?|New Delhi
What is the capital of Mongolia?|Ulaanbaatar|Ulan Bator
What is the capital of Iceland?|Reykjavik|Reykjavík
What is the chemical symbol for oxygen?|O
What is the chemical symbol for hydrogen?|H
What is the chemical symbol for iron?|Fe
What is the chemical symbol for silver?|Ag
What is the chemical symbol for sodium?|Na
What is the chemical symbol for potassium?|K
What is the chemical symbol for carbon?|C
What is the chemical symbol for calcium?|Ca
What is the chemical symbol for copper?|Cu
What is the chemical symbol for helium?|He
Which planet is known as the Red Planet?|Mars
Which planet is the largest in our solar system?|Jupiter
Which planet has the shortest year?|Mercury
What is Earth's natural satellite called?|Moon|The Moon
What is the name of our galaxy?|Milky Way|The Milky Way
What is the closest star to Earth?|Sun|The Sun
What is the process by which plants make food using light?|Photosynthesis
What is the basic unit of life?|Cell|A cell
What organ pumps blood around the body?|Heart|The heart
What is the largest organ of the human body?|Skin|The skin
What type of animal is a frog?|Amphibian|An amphibian
What is a baby kangaroo called?|Joey|A joey
What is a group of lions called?|Pride|A pride
What is the largest living mammal?|Blue whale|The blue whale
What is the tallest living land animal?|Giraffe|The giraffe
What is the hardest naturally occurring mineral on the Mohs scale?|Diamond
What is the freezing point of pure water in Celsius at standard pressure?|0|0°C|zero
What is the boiling point of pure water in Celsius at standard pressure?|100|100°C|one hundred
What is H2O commonly called?|Water
What gas makes up most of Earth's atmosphere?|Nitrogen
What is the SI unit of electric current?|Ampere|Amp|Amperes
What is the SI unit of force?|Newton|Newtons
What is the SI unit of energy?|Joule|Joules
What is the SI unit of frequency?|Hertz|Hz
What is the name for a polygon with eight sides?|Octagon|An octagon
What is the name for a polygon with five sides?|Pentagon|A pentagon
How many degrees are in a right angle?|90|90 degrees
How many faces does a cube have?|6|six
How many sides does a triangle have?|3|three
How many minutes are in two hours?|120
How many seconds are in one minute?|60|sixty
How many players per team are on court in standard basketball?|5|five
How many players per team start a standard soccer match?|11|eleven
How many rings are on the Olympic symbol?|5|five
What sport uses a shuttlecock?|Badminton
What sport uses a puck on ice?|Ice hockey|Hockey
Who wrote Romeo and Juliet?|William Shakespeare|Shakespeare
Who wrote The Hobbit?|J. R. R. Tolkien|JRR Tolkien|Tolkien
Who wrote Pride and Prejudice?|Jane Austen|Austen
Who painted The Starry Night?|Vincent van Gogh|Van Gogh
Which language is primarily spoken in Brazil?|Portuguese
What is the main ingredient in guacamole?|Avocado|Avocados
What is the name of the Japanese art of paper folding?|Origami
What does HTML stand for?|Hypertext Markup Language
What does CSS stand for?|Cascading Style Sheets
What does USB stand for?|Universal Serial Bus
What does RAM stand for?|Random Access Memory
What does GPS stand for?|Global Positioning System
What number is represented by the Roman numeral X?|10|ten
What number is represented by the Roman numeral L?|50|fifty`;
const wordsText=`apple|A fruit often red or green
banana|A curved yellow fruit
orange|A citrus fruit and a color
pineapple|A tropical fruit with a spiky crown
mango|A tropical stone fruit
watermelon|A large fruit with green rind and red flesh
avocado|A creamy green fruit
strawberry|A red berry with seeds on its surface
broccoli|A green vegetable with florets
carrot|An orange root vegetable
potato|A starchy tuber
cucumber|A long green vegetable often used in salads
pepper|A spicy or sweet vegetable
coconut|A tropical fruit with a hard shell
coffee|A drink made from roasted beans
chocolate|A sweet made from cacao
sandwich|Food between slices of bread
pancake|A flat breakfast cake
noodle|A long thin strip of dough
popcorn|A snack made from heated corn kernels
mountain|A very high natural landform
volcano|A mountain that can erupt
waterfall|Water dropping over a steep edge
desert|A very dry landscape
forest|A large area of trees
island|Land surrounded by water
river|A flowing natural watercourse
ocean|A vast body of salt water
glacier|A slow-moving mass of ice
rainbow|A colorful arc caused by light and water
thunder|Sound produced by lightning
hurricane|A powerful tropical storm
snowflake|An individual ice crystal
sunshine|Light from the sun
butterfly|An insect with colorful wings
elephant|A large animal with a trunk
giraffe|An animal with a long neck
penguin|A flightless seabird
dolphin|An intelligent marine mammal
kangaroo|A hopping marsupial
crocodile|A large reptile with powerful jaws
octopus|A marine animal with eight arms
squirrel|A small rodent with a bushy tail
cheetah|A very fast big cat
rhinoceros|A large animal with a horn on its nose
chameleon|A lizard known for color changes
flamingo|A tall pink bird
helicopter|An aircraft with rotating blades
airplane|A powered fixed-wing aircraft
bicycle|A two-wheeled pedal vehicle
submarine|A vehicle that travels underwater
scooter|A small two-wheeled vehicle
spaceship|A vehicle for travel beyond Earth
keyboard|A set of keys for typing
monitor|A computer display
speaker|A device producing sound
camera|A device for taking photographs
microphone|A device for recording sound
password|A secret used for authentication
network|A group of connected systems
browser|Software for viewing websites
algorithm|A set of steps for solving a problem
library|A place to borrow books
notebook|A book for writing notes
pencil|A writing instrument with graphite
calendar|A system showing days and months
compass|An instrument for finding direction
scissors|A tool for cutting
umbrella|An object protecting you from rain
backpack|A bag carried on the back
telescope|An instrument for viewing distant objects
microscope|An instrument for viewing tiny objects
hospital|A place for medical treatment
museum|A place displaying collections
stadium|A large sports venue
theater|A venue for plays or movies
pyramid|A solid with triangular sides and a base
diamond|A very hard precious stone
crystal|A solid with an ordered internal structure
triangle|A shape with three sides
rectangle|A four-sided shape with right angles
horizon|Where sky and land or sea appear to meet
gravity|The attraction between masses
magnet|An object attracting certain metals
battery|A source of stored electrical energy
robot|A programmable machine
satellite|An object orbiting another object
astronaut|A person trained to travel in space
universe|All space, time and matter
adventure|An exciting or unusual experience
mystery|Something difficult to explain
treasure|A valuable collection or object
friendship|A bond between friends
courage|Bravery when facing difficulty
imagination|The ability to form new ideas
victory|Success in a contest
challenge|A difficult task
champion|A winner of a competition
strategy|A plan for reaching a goal
mission|An assigned important task`;
const riddlesText=`What has keys but cannot open locks?|Piano|A piano|Keyboard|A keyboard
What gets wetter as it dries?|Towel|A towel
What has a neck but no head?|Bottle|A bottle
What has hands but cannot clap?|Clock|A clock|Watch|A watch
What has a face and two hands but no arms?|Clock|A clock|Watch|A watch
What has one eye but cannot see?|Needle|A needle
What has many teeth but cannot bite?|Comb|A comb
What has a thumb and four fingers but is not alive?|Glove|A glove
What can travel around the world while staying in a corner?|Stamp|A stamp|Postage stamp
What can you catch but not throw?|Cold|A cold
What has a head and a tail but no body?|Coin|A coin
What goes up but never comes down?|Age|Your age
What has cities but no houses, rivers but no water?|Map|A map
What has words but never speaks?|Book|A book
What has legs but cannot walk?|Table|A table|Chair|A chair|Bed|A bed
What has an endless supply of letters but no mailbox?|Alphabet|The alphabet
What begins with T, ends with T, and has T inside?|Teapot|A teapot
What runs but never walks, has a mouth but never talks?|River|A river
What has a ring but no finger?|Telephone|Phone|A telephone|A phone
What has a bottom at the top?|Leg|A leg|Your legs|Legs
What can fill a room but takes up no space?|Light
What is full of holes but holds water?|Sponge|A sponge
What building has the most stories (wordplay)?|Library|A library
What goes through towns and over hills but never moves?|Road|A road
What belongs to you but others use it more than you do?|Name|Your name|My name
What gets bigger the more you take away from it?|Hole|A hole
What has a bed but never sleeps?|River|A river
What has ears but cannot hear?|Corn|An ear of corn
What can be broken without being touched?|Promise|A promise|Silence
What has branches but no leaves, trunk or fruit?|Bank|A bank
What comes down but never goes up?|Rain
What has a spine but no bones?|Book|A book
What has a tongue but never talks?|Shoe|A shoe
What has a cap but no head?|Bottle|A bottle|Pen|A pen
What can you hold in your right hand but not in your left hand?|Left hand|Your left hand|Left elbow|Your left elbow`;
const parse=s=>s.split('\n').map(x=>x.split('|'));
const creative=[
'Invent the worst possible superpower and explain why it is useful.','Pitch a new planet as a vacation destination.','Write a funny excuse for being late to a space mission.','Invent a ridiculous product and give it a slogan.','Write a two-sentence horror story set in a supermarket.','Describe your dream house on Mars.','Create a new holiday and its traditions.','Explain why an alien should hire you.','Invent a restaurant with an impossible menu.','Write the opening line of a mystery novel.','Describe a superhero whose weakness is ordinary.','Name a fictional band and its first hit song.','Write a dramatic movie title about a missing sock.','Make a weather forecast for a planet made of candy.','Pitch a movie starring a talking household object.','Invent a sport played in zero gravity.','Write a message to your future self.','Describe an unusual pet and its personality.','Make a slogan for the secret AREA 51 cafeteria.','Write a tiny story ending in a surprising twist.','Invent a useless app that becomes a global hit.','Create a new word and its definition.','Write a funny conversation between a robot and a toaster.','Describe a world where everyone can teleport.','Invent a bizarre law for an imaginary country.','Explain the rules of a game no one has ever played.','Write the first line of a pirate space adventure.','Invent a gadget for a very lazy wizard.','Describe the strangest museum in the universe.','Pitch a friendly alien mascot for AREA 51.'];
const truth=['What skill would you learn instantly if you could?','What is your favorite childhood memory you are comfortable sharing?','What fictional world would you visit?','What small thing always improves your day?','What is a funny harmless mistake you made?','What is your dream job in an alternate universe?','What food could you eat every day?','What is an underrated talent you have?','What is the best advice you have received?','What game would you master if you had a year?','What is a hobby you want to try?','What makes you laugh every time?','What is your ideal weekend?','What is a movie you could rewatch forever?','What invention would make your life easier?','What is a goal you are proud of?','What would you name your own spaceship?','What is your favorite way to relax?','What is a song that makes you happy?','What is your favorite fictional character?'];
const dare=['Write a sentence using only words starting with S.','Invent a three-word alien greeting.','Describe your day using five emojis.','Write a tiny poem about a potato.','Type a dramatic speech about a missing pen.','Write a tongue twister using the letter B.','Create a silly nickname for yourself.','Tell a joke using the word spaceship.','Write a compliment to the whole room.','Invent a dance move and describe it.','Write a six-word science fiction story.','Describe a cat as if it were a king.','Give a fake news headline about a dancing robot.','Write an advertising slogan for a glass of water.','Make a rhyme about the moon.','Write a message as a friendly alien.','Invent a funny superhero name.','Describe a sandwich like a luxury product.','Write an imaginary award acceptance speech.','Make up a friendly chant for the room.'];
const subjects=['The curious robot','A tiny alien','The brave explorer','A sleepy astronaut','The clever detective','A friendly dragon','The lost traveler','A cheerful penguin','The secret agent','A daring pilot','A mysterious visitor','The young inventor','A silent submarine','The silver spaceship','An ancient machine','A playful dolphin'];
const verbs=['discovered','carried','followed','found','examined','protected','delivered','rescued','observed','imagined','designed','painted','explored','opened','repaired','photographed'];
const objects=['a glowing crystal','a hidden map','a blue lantern','a mysterious signal','a small golden key','a forgotten notebook','a strange machine','a floating island','a secret message','a silver compass','a broken telescope','a colorful balloon','a tiny garden','a new planet','a giant pumpkin','a magical clock'];
const places=['near the old station','under the moonlight','before sunrise','inside the laboratory','on a distant planet','beside the ocean','during the festival','in the quiet forest','behind the library','at the mountain peak','in the secret arcade','after the storm','near the river','above the clouds','in the abandoned castle','at the harbor'];
const pick=a=>a[randomInt(a.length)];
function sentence(){return `${pick(subjects)} ${pick(verbs)} ${pick(objects)} ${pick(places)}.`;}
function math(){const a=randomInt(2,101),b=randomInt(2,51),c=randomInt(2,16);switch(randomInt(6)){case 0:return [`${a} + ${b}`,String(a+b)];case 1:return [`${a} − ${b}`,String(a-b)];case 2:return [`${b} × ${c}`,String(b*c)];case 3:return [`${b*c} ÷ ${c}`,String(b)];case 4:return [`(${a} + ${b}) × ${c}`,String((a+b)*c)];default:return [`${c}² + ${b}`,String(c*c+b)];}}
module.exports={trivia:parse(triviaText),words:parse(wordsText),riddles:parse(riddlesText),creative,truth,dare,sentence,math};
