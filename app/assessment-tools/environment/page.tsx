"use client";

import "./explorer.css";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Human Design Spaces Developmental Environment Explorer · pilot v3
// Replace the existing assessment page with this file. Existing public images are reused.
type Point = {
  x: number;
  y: number;
};

type Scene = {
  id: string;
  title: string;
  question: string;
  image: string;
  group: "arrival" | "indoor" | "transition" | "outdoor";
  tip: string;
  note?: string;
  split?: number;
  points?: [Point, Point];
};

const IMAGE_PATH = "/images/assessment-tools/environment/";

const scenes: Scene[] = [
  {
    id: "entrance",
    title: "The morning arrival",
    question:
      "Which front entrance most closely resembles your early childhood service?",
    image: "front-entrance.webp",
    group: "arrival",
    points: [
      { x: 27, y: 52 },
      { x: 65, y: 52 },
    ],
    tip: "Try an optional hopscotch trail, a child-accessible herb planter or a simple morning nature ritual without obstructing the entrance.",
  },
  {
    id: "greeting",
    title: "The morning greeting",
    question:
      "How are children welcomed into your service?",
    image: "front-entrance-greeting.webp",
    group: "arrival",
    points: [
      { x: 25, y: 55 },
      { x: 67, y: 55 },
    ],
    tip: "Offer a personal greeting and optional points of interest, such as nature images or an aquarium, to support the transition into care.",
  },
  {
    id: "hallway",
    title: "Moving through the hallway",
    question:
      "Does your hallway offer purposeful movement and visual interest?",
    image: "hallway-transition.webp",
    group: "arrival",
    tip: "Consider supervised stepping or jumping activities in a suitable space while keeping circulation and emergency exits clear.",
  },
  {
    id: "arrival",
    title: "Entering the kindergarten",
    question:
      "How independently can children manage their morning belongings?",
    image: "kindergarten-arrival.webp",
    group: "arrival",
    tip: "Provide accessible bag storage and a drink bottle station. Give children time and individual support to manage their belongings.",
  },
  {
    id: "craft",
    title: "Preparing to create",
    question:
      "Do children help prepare their craft environment and choose their resources?",
    image: "kindergarten-craft-station.webp",
    group: "indoor",
    tip: "Invite children to arrange flowers, lay out materials and choose whether to work seated or standing.",
  },
  {
    id: "shoes",
    title: "Shoes, socks and textures",
    question:
      "Do children have opportunities to practise dressing skills and explore floor textures?",
    image: "shoe-routine.webp",
    group: "indoor",
    tip: "Offer an optional shoes-off routine and safe, clean floor textures. Respect individual footwear, sensory and mobility needs.",
  },
  {
    id: "nature",
    title: "Bringing nature indoors",
    question:
      "Can children independently investigate natural and open-ended resources?",
    image: "natural-play-resources.webp",
    group: "indoor",
    tip: "Add age-appropriate leaves, seed pods, timber pieces and magnifiers to an accessible discovery shelf, with supervision as needed.",
  },
  {
    id: "playdough",
    title: "Making playdough together",
    question:
      "Are children involved in preparing playdough, or is it ready before they arrive?",
    image: "kindergarten-playdough.webp",
    group: "indoor",
    tip: "Invite children to measure, pour and mix safe, cooled ingredients, with optional herbs and appropriate allergy precautions.",
  },
  {
    id: "quiet",
    title: "A place to slow down",
    question:
      "Can children choose a comfortable, low-stimulation retreat when they need one?",
    image: "kindergarten-quiet-retreat.webp",
    group: "indoor",
    tip: "Provide an easily supervised retreat with books, soft textures and optional sensory resources. Consider glare, noise and individual preferences.",
  },
  {
    id: "blocks",
    title: "A flexible floor-play space",
    question:
      "Can the same floor space support construction, movement and regulation throughout the day?",
    image: "block-play.webp",
    group: "indoor",
    tip: "Use a clear floor area for building, crawling, stretching and supervised movement games. Keep blocks outside active movement and fall areas.",
  },
  {
    id: "indoor-outdoor",
    title: "Moving between indoors and outdoors",
    question:
      "How much choice do children have about moving between indoor and outdoor play?",
    image: "indoor-outdoor-program.webp",
    group: "transition",
    note: "We understand that some teams share an outdoor yard and need to remain inside at certain times. Please don't worry if this applies to your service. Focus on providing safe, meaningful vestibular (balance and movement) and proprioceptive (muscle and joint) activities indoors, such as crawling, dancing, stretching, pushing and carrying. Indoor–outdoor access must always be appropriately supervised.",
    tip: "Where free flow is not practical, plan regular indoor movement opportunities and make the most of scheduled outdoor access.",
  },
  {
    id: "playground",
    title: "Climbing and movement",
    question:
      "Does your climbing equipment offer varied, age-appropriate movement challenges?",
    image: "outdoor-playground.webp",
    group: "outdoor",
    split: 35,
    tip: "Look for opportunities to climb, hang, balance and traverse at different levels of challenge. Assess equipment safety, supervision and accessibility, regardless of material.",
  },
  {
    id: "sandpit",
    title: "Exploring sand",
    question:
      "Does your sandpit allow children to move through the area, investigate and create together?",
    image: "sandpit-play.webp",
    group: "outdoor",
    split: 33,
    tip: "Consider accessible entry points, a preparation table, scoops and controlled water access for wet-sand play. Keep surrounding circulation clear.",
  },
  {
    id: "fence",
    title: "Making the boundary interactive",
    question:
      "Does your boundary offer opportunities for purposeful sensory play?",
    image: "fence-play-zone.webp",
    group: "outdoor",
    split: 35,
    tip: "Explore safely positioned water channels, sound resources, vertical planting or a mud kitchen without compromising fence security or supervision.",
  },
  {
    id: "water",
    title: "Water and riverbed exploration",
    question:
      "Can children investigate water flow and use their whole body during water play?",
    image: "waterplay-zone.webp",
    group: "outdoor",
    split: 33,
    tip: "Introduce safe, supervised pouring, pumping and water-flow experiments, with drainage and clear paths. A portable setup can also provide these opportunities.",
  },
  {
    id: "garden",
    title: "Growing and harvesting",
    question:
      "Can children participate in caring for plants and harvesting edible resources?",
    image: "garden-bed.webp",
    group: "outdoor",
    split: 33,
    tip: "Provide accessible, safe edible plants, small watering cans and baskets for harvesting. Build gardening into everyday routines.",
  },
];

const sceneById = Object.fromEntries(
  scenes.map((scene) => [scene.id, scene])
) as Record<string, Scene>;

type Zone = Point & {
  id: string;
  label: string;
  target?: string;
  area?: {
    w: number;
    h: number;
  };
};

type RoomMap = {
  title: string;
  description: string;
  image: string;
  zones: Zone[];
};

const maps: Record<string, RoomMap> = {
  "indoor-map": {
    title: "Explore your kindergarten",
    description:
      "Choose a learning zone. You can explore the room in any order.",
    image: "kindergarten-overview.webp",
    zones: [
      {
        id: "craft",
        label: "Craft",
        x: 28,
        y: 24,
      },
      {
        id: "nature",
        label: "Natural resources",
        x: 43,
        y: 23,
      },
      {
        id: "shoes",
        label: "Shoes and socks",
        x: 74,
        y: 30,
      },
      {
        id: "quiet",
        label: "Quiet retreat",
        x: 12,
        y: 70,
      },
      {
        id: "blocks",
        label: "Block play",
        x: 34,
        y: 49,
      },
      {
        id: "playdough",
        label: "Playdough",
        x: 62,
        y: 67,
      },
      {
        id: "indoor-outdoor",
        label: "Go outdoors",
        x: 10,
        y: 22,
      },
    ],
  },

  "outdoor-map": {
    title: "Explore the outdoor learning environment",
    description:
      "Explore five outdoor play experiences. Each outlined area opens one comparison.",
    image: "outdoor-playground-overview.webp",
    zones: [
      {
        id: "playground",
        label: "Playground and movement lawn",
        x: 36,
        y: 14,
        area: { w: 64, h: 20 },
      },
      {
        id: "garden",
        label: "Edible garden",
        x: 83,
        y: 14,
        area: { w: 26, h: 20 },
      },
      {
        id: "sandpit",
        label: "Sandpit and outdoor retreat",
        x: 29,
        y: 36,
        area: { w: 49, h: 13.5 },
      },
      {
        id: "water",
        label: "Riverbed and water play",
        x: 66.5,
        y: 36,
        area: { w: 21.5, h: 13.5 },
      },
      {
        id: "fence",
        label: "Interactive fence and mud kitchen",
        x: 87,
        y: 60,
        area: { w: 16.5, h: 37 },
      },
      {
        id: "indoor-map",
        label: "Return to kindergarten",
        x: 38,
        y: 66,
        area: { w: 65, h: 25 },
      },
      {
        id: "entrance",
        label: "Front entrance",
        x: 35,
        y: 85,
        area: { w: 30, h: 13 },
      },
    ],
  },
};


type Rating = 0 | 2.5 | 5 | "U";
type Column = "a" | "o";
type Entry = { a?: Rating; o?: Rating; note?: string; action?: string; achieved?: boolean; reviewA?: boolean; reviewO?: boolean };
type Item = { id: string; domain: string; title: string; levels: string[]; weight: number; essential: boolean; look: string; ops: string; tip: string };
type Mode = "site" | "photo";
type Session = { version: 3; name: string; service: string; mode: Mode; page: string; resumePage?: string; answers: Record<string, Entry>; measures: Record<string, string>; gates: Record<string, "yes" | "no" | "U">; feedbackSent: boolean };
const ITEMS: Item[] = [
  {
    "id": "1.1",
    "domain": "Physical development",
    "title": "Core strength and posture",
    "levels": [
      "Floor-level movement is mainly limited to busy or shared traffic areas.",
      "There is some clear floor space or a mat, but access or room to change positions is limited.",
      "A protected, accessible floor-level zone invites varied positions, reaching and supported movement."
    ],
    "weight": 5,
    "essential": true,
    "look": "A protected, accessible floor-level zone invites varied positions, reaching and supported movement.",
    "ops": "Can children regularly use the protected floor space to lie, crawl, kneel, reach and change position, with support when needed?",
    "tip": "Move an existing mat into a supervised, low-traffic area with space for an educator and a clear accessible approach."
  },
  {
    "id": "1.2",
    "domain": "Physical development",
    "title": "Upper-body strength and shoulders",
    "levels": [
      "The yard mainly offers a fixed slide or ladder, with little pushing, pulling or hanging.",
      "Some suitable low climbing, pushing or pulling resources are available; challenge levels are limited.",
      "Varied, graduated pushing, pulling, hanging and sideways climbing options are accessible with appropriate support."
    ],
    "weight": 5,
    "essential": true,
    "look": "Varied, graduated pushing, pulling, hanging and sideways climbing options are accessible with appropriate support.",
    "ops": "How regularly can children try suitable pushing, pulling, hanging and sideways climbing challenges?",
    "tip": "Audit your climbing structure for pushing, pulling, hanging and sideways movement. Ask a playground specialist about compatible attachments or low-level traversing options."
  },
  {
    "id": "1.3",
    "domain": "Physical development",
    "title": "Lower-body strength",
    "levels": [
      "The yard is mostly flat or offers only a standard ladder or low stepping stones.",
      "Some stepping, jumping or landing features are available, with limited changes in height or terrain.",
      "Varied low heights, slopes, jumping spaces and appropriate landing surfaces offer graduated and accessible choices."
    ],
    "weight": 4,
    "essential": false,
    "look": "Varied low heights, slopes, jumping spaces and appropriate landing surfaces offer graduated and accessible choices.",
    "ops": "How often can children practise stepping, jumping, leaping and controlled landing at a level suited to them?",
    "tip": "Use hoops and chalk shapes in a clear movement space. Introduce educator-modelled stepping and jumping with suitable landing areas."
  },
  {
    "id": "1.4",
    "domain": "Physical development",
    "title": "Balance, agility and locomotion",
    "levels": [
      "Fixed equipment or a bike track occupies much of the usable movement area; surfaces are mostly uniform.",
      "There is some uninterrupted space or varied balance terrain, but simultaneous group movement is limited.",
      "A continuous movement area and varied balance surfaces allow groups to stop, start, turn and move together."
    ],
    "weight": 5,
    "essential": true,
    "look": "A continuous movement area and varied balance surfaces allow groups to stop, start, turn and move together.",
    "ops": "How regularly can small groups move together, practise balance and change direction across varied surfaces?",
    "tip": "Reclaim an uninterrupted movement area. Try a supervised group game and a separate soft-mat activity without bike traffic."
  },
  {
    "id": "1.5",
    "domain": "Physical development",
    "title": "Bilateral coordination and midline",
    "levels": [
      "Resources mainly invite small, individual hand movements at a table.",
      "Some wider tools or surfaces support bilateral movement and reaching across the body.",
      "Wide drawing or water-painting surfaces, large construction and suitable sweeping or rhythmic tools invite varied two-handed movement."
    ],
    "weight": 4,
    "essential": false,
    "look": "Wide drawing or water-painting surfaces, large construction and suitable sweeping or rhythmic tools invite varied two-handed movement.",
    "ops": "How regularly do children use both hands together and reach across their bodies during meaningful play and practical tasks?",
    "tip": "Provide several water brushes and a wide, accessible washable surface so children can paint together using large movements."
  },
  {
    "id": "1.6",
    "domain": "Physical development",
    "title": "Fine motor development",
    "levels": [
      "A basic sandpit or small toy selection offers limited sensory variety or accessible tool use.",
      "Some scooping, pouring or grasping tools and natural materials are available; participation options vary.",
      "Accessible sand and practical-life zones provide multiple real tools, different participation options and varied sensations — for example dry sand, damp sand, smooth stones, textured timber, leaves, water, soil and nearby real grass."
    ],
    "weight": 4,
    "essential": false,
    "look": "Accessible sand and practical-life zones provide multiple real tools, different participation options and varied sensations — for example dry sand, damp sand, smooth stones, textured timber, leaves, water, soil and nearby real grass.",
    "ops": "Can children with different abilities regularly choose and use real tools and varied sensory materials for fine-motor exploration?",
    "tip": "Add an accessible preparation surface beside sand or gardening, with several suitable scoops, tongs and brushes."
  },
  {
    "id": "1.7",
    "domain": "Physical development",
    "title": "Motor planning",
    "levels": [
      "A fixed course or single route offers little choice in how children move.",
      "Several over, under or through features exist, but few resources can be rearranged.",
      "Multiple routes and appropriate functional loose parts enable children to adapt movement challenges at different ability levels."
    ],
    "weight": 4,
    "essential": false,
    "look": "Multiple routes and appropriate functional loose parts enable children to adapt movement challenges at different ability levels.",
    "ops": "How often can children choose different movement routes and safely change or build their own challenges?",
    "tip": "Offer a small, organised collection of safe timber and other functional loose parts to build alternative movement routes with supervision."
  },
  {
    "id": "1.8",
    "domain": "Physical development",
    "title": "Ball and object control",
    "levels": [
      "There are few accessible balls, targets or clear spaces for ball games.",
      "Some balls and a usable play area are available; targets or variety are limited.",
      "Accessible balls of different sizes and textures, open space and suitable targets or rebound surfaces support varied ball skills."
    ],
    "weight": 4,
    "essential": false,
    "look": "Accessible balls of different sizes and textures, open space and suitable targets or rebound surfaces support varied ball skills.",
    "ops": "How regularly are children able to select balls and practise rolling, throwing, catching and kicking?",
    "tip": "Create a visible ball basket near a clear play area. Offer varied balls, accessible targets and an appropriate rebound surface."
  },
  {
    "id": "2.1",
    "domain": "Sensory development",
    "title": "Vestibular",
    "levels": [
      "The environment has few movement experiences beyond a standard fixed swing or slide.",
      "Some rocking, rolling or swinging options are available, with limited variation.",
      "Graduated rocking, swinging, rolling and rotational experiences offer varied movements and accessible alternatives."
    ],
    "weight": 5,
    "essential": true,
    "look": "Graduated rocking, swinging, rolling and rotational experiences offer varied movements and accessible alternatives.",
    "ops": "How regularly do children experience safe, varied swinging, rocking, rolling and changes in head position?",
    "tip": "Review the movement planes your equipment offers. Model rolling, rocking and varied head positions; investigate compatible swing attachments with your supplier."
  },
  {
    "id": "2.2",
    "domain": "Sensory development",
    "title": "Proprioceptive",
    "levels": [
      "Few opportunities exist for children to move against resistance or carry manageable materials.",
      "Some push, pull, carry or digging resources are available.",
      "Varied resistance resources and protected soft-movement areas offer meaningful, adaptable choices."
    ],
    "weight": 5,
    "essential": true,
    "look": "Varied resistance resources and protected soft-movement areas offer meaningful, adaptable choices.",
    "ops": "How regularly can children choose suitable pushing, pulling, carrying, digging and resistance-based movement?",
    "tip": "Set up a protected supervised soft movement area and offer manageable carrying or pushing activities with accessible alternatives."
  },
  {
    "id": "2.3",
    "domain": "Sensory development",
    "title": "Tactile",
    "levels": [
      "Footwear stays on and available surfaces are mostly artificial or offer little safe tactile variety.",
      "Some natural textures are available, but the environment has limited seating, shoe storage or cleaning support.",
      "Real grass, sand, soil and water offer accessible tactile exploration, with seating, shoe storage and cleaning facilities."
    ],
    "weight": 5,
    "essential": true,
    "look": "Real grass, sand, soil and water offer accessible tactile exploration, with seating, shoe storage and cleaning facilities.",
    "ops": "Where appropriate for individual children, how regularly are optional barefoot and hands-on natural-texture experiences supported?",
    "tip": "Place a shoe basket, seating and foot-cleaning resources near a safe natural play area; make barefoot exploration optional."
  },
  {
    "id": "2.4",
    "domain": "Sensory development",
    "title": "Auditory",
    "levels": [
      "Sound-making and quiet activities share the same area, or one type of experience is unavailable.",
      "A few musical or quiet-space options exist, but separation or comfort is limited.",
      "Accessible sound-making resources and a distinct comfortable quiet retreat support choices without excessive noise overlap."
    ],
    "weight": 3,
    "essential": false,
    "look": "Accessible sound-making resources and a distinct comfortable quiet retreat support choices without excessive noise overlap.",
    "ops": "How regularly can children choose both sound-making activities and quieter listening, drawing or relaxation?",
    "tip": "Separate music-making from quiet listening. Offer simple rhythm resources and identify a comfortable place to hear natural sounds."
  },
  {
    "id": "2.5",
    "domain": "Sensory development",
    "title": "Sensory regulation",
    "levels": [
      "There are few protected, comfortable places for children to pause or move safely.",
      "A basic rest area or active zone is available, but choice and access are limited.",
      "Accessible active movement zones and comfortable, protected quiet retreats offer distinct, supervised choices."
    ],
    "weight": 5,
    "essential": true,
    "look": "Accessible active movement zones and comfortable, protected quiet retreats offer distinct, supervised choices.",
    "ops": "How regularly can children choose between active sensory movement and a comfortable restorative space?",
    "tip": "Move existing outdoor-safe cushions and books into a supervised shaded nook with room for an educator and a small group."
  },
  {
    "id": "2.6",
    "domain": "Sensory development",
    "title": "Interoception",
    "levels": [
      "Drinking water, shade or comfortable rest is difficult to reach from outdoor learning areas.",
      "Some hydration, shade or seating is available, but children may need adult help or have limited choices.",
      "Dedicated accessible drinking water, separate play water, shade and comfortable dry resting areas are available."
    ],
    "weight": 4,
    "essential": false,
    "look": "Dedicated accessible drinking water, separate play water, shade and comfortable dry resting areas are available.",
    "ops": "Can children regularly access drinking water, shade, rest and cooling opportunities, with appropriate support?",
    "tip": "Check that children can reach drinking water and choose comfortable rest, shade and cooling options with appropriate support."
  },
  {
    "id": "3.1",
    "domain": "Visual development",
    "title": "Visual tracking",
    "levels": [
      "The space offers mostly fixed, visually static features.",
      "Some moving natural features, ribbons or water are visible, with limited visual variety.",
      "Changing shadows, reflected or coloured light, vegetation, wind and dripping water create varied visual tracking opportunities."
    ],
    "weight": 4,
    "essential": false,
    "look": "Changing shadows, reflected or coloured light, vegetation, wind and dripping water create varied visual tracking opportunities.",
    "ops": "How regularly are children able to notice and visually follow changing natural movement, shadows, reflections, dripping water or wind-blown objects?",
    "tip": "Add safely positioned ribbons or wind chimes outside circulation and reach hazards. Notice changing shadows and movement together."
  },
  {
    "id": "3.2",
    "domain": "Visual development",
    "title": "Near and far focus",
    "levels": [
      "Solid barriers or room layout largely limit near-to-far viewing opportunities.",
      "Some close-up objects or distant views are available, but viewing at children's eye level is limited.",
      "Accessible close-up exploration and protected, clear distant views offer varied focal distances at children's eye level."
    ],
    "weight": 4,
    "essential": false,
    "look": "Accessible close-up exploration and protected, clear distant views offer varied focal distances at children's eye level.",
    "ops": "How regularly can children shift their focus between close-up discoveries and safe, unobstructed distant views?",
    "tip": "Create a shared observation seat with near, intermediate and distant views. Add accessible safe plants to an otherwise blank wall."
  },
  {
    "id": "3.3",
    "domain": "Visual development",
    "title": "Depth perception",
    "levels": [
      "Mostly flat surfaces and uniform distances provide little depth or height variation.",
      "Some slopes, steps or objects offer opportunities to judge distances.",
      "Graduated heights, safe gaps, slopes and varied target distances support depth exploration and accessible alternatives."
    ],
    "weight": 4,
    "essential": false,
    "look": "Graduated heights, safe gaps, slopes and varied target distances support depth exploration and accessible alternatives.",
    "ops": "How often do children explore height, depth, gaps and distances at a challenge level suited to them?",
    "tip": "Offer varied target distances and safe routes across existing gradients. Consider accessible elevated viewpoints in future design work."
  },
  {
    "id": "3.4",
    "domain": "Visual development",
    "title": "Visual scanning and periphery",
    "levels": [
      "Most interesting resources are concentrated at one height or in one direction.",
      "Some resources or visual destinations invite looking in different directions.",
      "Varied accessible visual destinations across heights and directions invite scanning and noticing peripheral movement."
    ],
    "weight": 3,
    "essential": false,
    "look": "Varied accessible visual destinations across heights and directions invite scanning and noticing peripheral movement.",
    "ops": "How regularly can children look up, down, around and to the sides to discover or follow things in their environment?",
    "tip": "Place reusable nature search cards near the entrance and model looking up, down and around during a short walk."
  },
  {
    "id": "4.1",
    "domain": "Nature connection",
    "title": "Living landscapes",
    "levels": [
      "Planting is mainly decorative, fenced off or out of reach.",
      "Some suitable herbs or plants are reachable, but diversity or gardening access is limited.",
      "Accessible diverse living plants, edible gardens and growing resources invite touching, smelling, harvesting and care."
    ],
    "weight": 5,
    "essential": true,
    "look": "Accessible diverse living plants, edible gardens and growing resources invite touching, smelling, harvesting and care.",
    "ops": "How regularly can children reach, touch, smell, grow, harvest and care for suitable living plants?",
    "tip": "Move a suitable potted plant to an accessible activity area. Give children a way to observe, water and care for it."
  },
  {
    "id": "4.2",
    "domain": "Nature connection",
    "title": "Natural elements",
    "levels": [
      "Raised borders, loose surfaces or inaccessible resources limit participation in natural play.",
      "Some areas have accessible approaches or seating, but not all children can participate meaningfully.",
      "Level approaches, reachable natural materials, seated play edges and suitable roll-under workstations offer different ways to participate."
    ],
    "weight": 5,
    "essential": true,
    "look": "Level approaches, reachable natural materials, seated play edges and suitable roll-under workstations offer different ways to participate.",
    "ops": "How regularly can children with different physical and sensory needs participate meaningfully in natural play, using their preferred positions and supports?",
    "tip": "Bring stable decking flush to an accessible sandpit edge for seated barefoot play. Provide reachable sand, leaves and water at a raised work surface with clear wheelchair approach and knee space; seek access advice for fixed alterations."
  },
  {
    "id": "4.3",
    "domain": "Nature connection",
    "title": "Seasonal experiences",
    "levels": [
      "Little usable shade, shelter or protection from weather is provided.",
      "Some shaded or sheltered areas are available, but opportunities vary across weather conditions.",
      "Varied shade, shelter, ventilation and suitable wet-weather arrangements support adaptable outdoor learning."
    ],
    "weight": 4,
    "essential": true,
    "look": "Varied shade, shelter, ventilation and suitable wet-weather arrangements support adaptable outdoor learning.",
    "ops": "How regularly can outdoor learning continue across seasons, with appropriate weather and safety adjustments?",
    "tip": "Audit usable shade, shelter and surface temperatures. Create a wet-weather storage and dressing station using existing resources."
  },
  {
    "id": "4.4",
    "domain": "Nature connection",
    "title": "Wildlife connection",
    "levels": [
      "The space has few plants or features intentionally supporting wildlife or observation.",
      "Some flowering plants, a wildlife habitat or observation resources are available.",
      "Suitable local plants, maintained habitats such as a bird bath or worm farm, and accessible observation tools support wildlife discovery."
    ],
    "weight": 3,
    "essential": false,
    "look": "Suitable local plants, maintained habitats such as a bird bath or worm farm, and accessible observation tools support wildlife discovery.",
    "ops": "How regularly can children observe and care for local wildlife habitats and living creatures safely?",
    "tip": "Introduce a suitable native pollinator plant and a comfortable observation spot with accessible magnifiers. Check plant and wildlife safety."
  },
  {
    "id": "4.5",
    "domain": "Nature connection",
    "title": "Environmental stewardship",
    "levels": [
      "Few accessible gardening, harvesting or composting resources are provided.",
      "Some tools or growing areas exist, with limited room for ongoing stewardship.",
      "Reachable garden beds, potting areas, harvesting tools and suitable compost or worm systems support ongoing care."
    ],
    "weight": 4,
    "essential": false,
    "look": "Reachable garden beds, potting areas, harvesting tools and suitable compost or worm systems support ongoing care.",
    "ops": "How regularly can children participate in the ongoing care of gardens and sustainable practices?",
    "tip": "Set up a child-accessible potting and harvesting station. Invite children to arrange safe flowers for indoor tables."
  },
  {
    "id": "6.1",
    "domain": "Exploration and discovery",
    "title": "Curiosity and investigation",
    "levels": [
      "Few accessible observation tools or dedicated places for investigating are available.",
      "Some magnifiers, clipboards or discovery resources are available when set up.",
      "Reachable investigation tools, collection areas and observation surfaces encourage self-directed discoveries."
    ],
    "weight": 3,
    "essential": false,
    "look": "Reachable investigation tools, collection areas and observation surfaces encourage self-directed discoveries.",
    "ops": "How regularly can children use investigation tools and return to their own discoveries?",
    "tip": "Provide a labelled clipboard holder, collection basket and accessible magnifiers near a permanent discovery table."
  },
  {
    "id": "6.2",
    "domain": "Exploration and discovery",
    "title": "Cause and effect",
    "levels": [
      "Fixed systems or toys provide little scope for children to modify flow or movement.",
      "Some ramps, guttering or materials can be rearranged with adult set-up.",
      "Accessible, suitably designed adjustable resources let children build and change ramps, water channels or ball runs."
    ],
    "weight": 4,
    "essential": false,
    "look": "Accessible, suitably designed adjustable resources let children build and change ramps, water channels or ball runs.",
    "ops": "How regularly can children build, test and change their own ramps, channels or ball runs?",
    "tip": "Offer safely designed adjustable attachment points with nearby guttering and large balls so children can build and test their own systems."
  },
  {
    "id": "6.3",
    "domain": "Exploration and discovery",
    "title": "Experimentation and problem-solving",
    "levels": [
      "Mostly fixed or finished resources offer limited room to build and test ideas.",
      "Some open-ended materials and workspaces allow simple construction or experimentation.",
      "Varied accessible materials, protected workspaces and room to test and modify ideas support experimentation."
    ],
    "weight": 4,
    "essential": false,
    "look": "Varied accessible materials, protected workspaces and room to test and modify ideas support experimentation.",
    "ops": "How regularly can children build, test and adapt their own ideas rather than use only fixed outcomes?",
    "tip": "Set out suitable natural materials for a bridge or ramp investigation, with space to test and modify it away from circulation."
  },
  {
    "id": "6.4",
    "domain": "Exploration and discovery",
    "title": "Creating and transforming",
    "levels": [
      "Projects are generally cleared away after use; no protected space is available.",
      "Some projects can be kept temporarily, but dedicated protected storage is limited.",
      "Dedicated, protected project surfaces or storage and clear work-in-progress markers allow projects to continue."
    ],
    "weight": 4,
    "essential": false,
    "look": "Dedicated, protected project surfaces or storage and clear work-in-progress markers allow projects to continue.",
    "ops": "Can children safely leave a project unfinished and return to it on another day?",
    "tip": "Designate a protected project area and make a crossed-out finish flag sign so children can return to unfinished creations."
  },
  {
    "id": "7.1",
    "domain": "Independence, Participation and Community Connection",
    "title": "Independent resource access",
    "levels": [
      "Most loose play resources are stored away and require adult access.",
      "Children can independently reach a small selection, but variety or return arrangements are limited.",
      "A varied rotating selection of balls, hoops, chalk and loose parts is visible, reachable and organised; secure storage remains for other items."
    ],
    "weight": 4,
    "essential": true,
    "look": "A varied rotating selection of balls, hoops, chalk and loose parts is visible, reachable and organised; secure storage remains for other items.",
    "ops": "How regularly can children select, use and return a manageable range of engaging outdoor resources without waiting for a shed to be unlocked?",
    "tip": "Organise a small set of frequently used resources close to their activity, with picture labels and separate rotational or supervised storage."
  },
  {
    "id": "7.2",
    "domain": "Independence, Participation and Community Connection",
    "title": "Independent navigation",
    "levels": [
      "Routes, thresholds or layout limit independent movement between learning areas.",
      "Connected routes exist but access, navigation or step-free transitions have some gaps.",
      "Recognisable, accessible routes and thresholds support movement between indoor and outdoor learning areas under safe arrangements."
    ],
    "weight": 5,
    "essential": true,
    "look": "Recognisable, accessible routes and thresholds support movement between indoor and outdoor learning areas under safe arrangements.",
    "ops": "How regularly can children move between indoor and outdoor areas, where supervision, safety and shared-yard arrangements allow?",
    "tip": "Review indoor–outdoor access with your team and coordinate times for shared yards. Make transitions clear, accessible and as independently manageable as safely possible."
  },
  {
    "id": "7.3",
    "domain": "Independence, Participation and Community Connection",
    "title": "Personal care",
    "levels": [
      "Storage and care facilities are largely positioned for adult use.",
      "Some child-height facilities or supports exist; children need help with several routines.",
      "Accessible personal storage, seating, hooks, sinks and drinking facilities enable children to practise everyday care."
    ],
    "weight": 4,
    "essential": true,
    "look": "Accessible personal storage, seating, hooks, sinks and drinking facilities enable children to practise everyday care.",
    "ops": "How often do adults encourage children to manage belongings, dress, wash hands and access drinking water themselves, with assistance when needed?",
    "tip": "Bring existing hooks, shoe storage, seating and cleaning resources together into an accessible transition station."
  },
  {
    "id": "7.4",
    "domain": "Independence, Participation and Community Connection",
    "title": "Practical life",
    "levels": [
      "Learning materials are mostly prepared in advance; accessible preparation tools are limited.",
      "A basic work surface and some tools or ingredients allow supported preparation.",
      "Accessible preparation workspaces, suitable tools and ingredients enable children to mix, measure and create their own materials."
    ],
    "weight": 4,
    "essential": false,
    "look": "Accessible preparation workspaces, suitable tools and ingredients enable children to mix, measure and create their own materials.",
    "ops": "How regularly are children involved in preparing the materials or ingredients for their own learning activities?",
    "tip": "Offer a reachable preparation surface, suitable measuring and mixing tools, safe ingredients and picture-based instructions so children can make their own playdough or other materials."
  },
  {
    "id": "7.5",
    "domain": "Independence, Participation and Community Connection",
    "title": "Choice and autonomy",
    "levels": [
      "The environment mainly offers one scheduled activity or limited alternative destinations.",
      "Some different activity zones are available, but independent choice or project continuity is limited.",
      "Distinct accessible learning destinations and protected ongoing-project spaces support independent choice and continuity."
    ],
    "weight": 4,
    "essential": false,
    "look": "Distinct accessible learning destinations and protected ongoing-project spaces support independent choice and continuity.",
    "ops": "How regularly can children choose between active, creative, investigative and quiet experiences, and revisit unfinished work?",
    "tip": "Create clear resource homes, visible choices and a protected place for unfinished projects. Offer active, creative, investigative and quiet options without requiring every child to move on at once."
  },
  {
    "id": "7.6",
    "domain": "Independence, Participation and Community Connection",
    "title": "Shared outdoor practical life",
    "weight": 4,
    "essential": false,
    "levels": [
      "Practical outdoor tools are mainly adult-sized, locked away or not available to children.",
      "Some child-sized tools and storage exist, but multiple children cannot easily participate together.",
      "Several reachable child-sized brooms, rakes, watering cans, brushes and garden tools plus adequate working space invite shared jobs."
    ],
    "look": "Several reachable child-sized brooms, rakes, watering cans, brushes and garden tools plus adequate working space invite shared jobs.",
    "ops": "How regularly do children work together on purposeful outdoor jobs such as sweeping, raking, watering or garden care?",
    "tip": "Set up a reachable, clearly labelled outdoor station with several child-sized brooms, rakes, watering cans and brushes so small groups can help care for the space together."
  },
  {
    "id": "5.4",
    "domain": "Independence, Participation and Community Connection",
    "title": "Family and intergenerational participation",
    "levels": [
      "Arrival or collection areas offer little space or resource access for meaningful family contributions.",
      "Some family seating or activity resources exist, but shared practical opportunities are limited.",
      "Welcoming step-free spaces and reachable garden, sustainability or construction resources enable meaningful intergenerational participation."
    ],
    "weight": 4,
    "essential": false,
    "look": "Welcoming step-free spaces and reachable garden, sustainability or construction resources enable meaningful intergenerational participation.",
    "ops": "How regularly are family members invited to participate in everyday learning, practical tasks, gardening or shared projects?",
    "tip": "Invite families and people of different generations to refresh the bird bath, check the worm farm, water suitable plants or bring clean cardboard for shared construction. Make a welcoming, step-free contribution station with a clear role and everyday access."
  }
];
const MEASURES = [
  {
    "group": "ACD",
    "title": "Direct outdoor connectivity",
    "hint": "Doors/gates; travel metres",
    "verify": "Plans and site"
  },
  {
    "group": "ACD",
    "title": "Natural indoor daylight",
    "hint": "Daylight access; measured lux where appropriate",
    "verify": "Plans/site"
  },
  {
    "group": "ACD",
    "title": "Terrain and ground elevation",
    "hint": "Height variation mm; slopes",
    "verify": "Survey/plan"
  },
  {
    "group": "ACD",
    "title": "Structural capacity for soil/sand/water",
    "hint": "Engineering confirmation",
    "verify": "Engineer"
  },
  {
    "group": "ACD",
    "title": "Community connectivity",
    "hint": "Shared spaces; protected infant areas; views",
    "verify": "Plans/site"
  },
  {
    "group": "ACD",
    "title": "Design for mess",
    "hint": "Cleaning stations, drainage, thresholds",
    "verify": "Site"
  },
  {
    "group": "ACD",
    "title": "Seasonal usability",
    "hint": "% usable in hot/rain conditions",
    "verify": "Measured areas, seasonal observation"
  },
  {
    "group": "ACD",
    "title": "Natural vs manufactured shade",
    "hint": "% outdoor area each",
    "verify": "Plan and time of day"
  },
  {
    "group": "ACD",
    "title": "Summer surface temperature",
    "hint": "°C by material and condition",
    "verify": "Site measurement"
  },
  {
    "group": "ACD",
    "title": "Safe plants and materials",
    "hint": "Toxicity, suitability, hygiene checks",
    "verify": "Qualified verification"
  },
  {
    "group": "DSEI",
    "title": "Total usable outdoor area",
    "hint": "m²",
    "verify": "Dimensioned plan"
  },
  {
    "group": "DSEI",
    "title": "Largest continuous movement area",
    "hint": "m² and % usable; 6–8 children target",
    "verify": "Plan/observed capacity"
  },
  {
    "group": "DSEI",
    "title": "Dedicated bike path",
    "hint": "m² and % usable area",
    "verify": "Plan"
  },
  {
    "group": "DSEI",
    "title": "Fixed structure footprint",
    "hint": "m² incl exclusive clearance",
    "verify": "Plan"
  },
  {
    "group": "DSEI",
    "title": "Multipurpose movement area",
    "hint": "m² and % usable area",
    "verify": "Plan"
  },
  {
    "group": "DSEI",
    "title": "Natural ground surfaces",
    "hint": "% usable area",
    "verify": "Plan"
  },
  {
    "group": "DSEI",
    "title": "Accessible living vegetation",
    "hint": "% planted area accessible",
    "verify": "Plan/site"
  },
  {
    "group": "DSEI",
    "title": "Developmentally active boundary",
    "hint": "% boundary length",
    "verify": "Plan/site"
  },
  {
    "group": "DSEI",
    "title": "Developmental diversity by zone",
    "hint": "Distinct evidenced opportunities per zone",
    "verify": "Site/plan"
  },
  {
    "group": "DSEI",
    "title": "Concurrent participation",
    "hint": "Children per activity zone; inclusive access",
    "verify": "Observation"
  },
  {
    "group": "DSEI",
    "title": "Adaptability by zone",
    "hint": "Number of feasible alternate uses",
    "verify": "Observation"
  },
  {
    "group": "DSEI",
    "title": "Cost comparison (optional)",
    "hint": "Capital + maintenance; actual quotes",
    "verify": "Quotes and maintenance records"
  }
];
const SECTIONS = [
  {
    "title": "Building and access",
    "desc": "Start at the building. Follow the routes children actually use.",
    "keys": [
      0,
      1,
      2,
      3,
      4,
      5
    ]
  },
  {
    "title": "Weather and comfort",
    "desc": "Imagine the yard on a hot day and in winter.",
    "keys": [
      6,
      7,
      8,
      9
    ]
  },
  {
    "title": "Make every metre count",
    "desc": "Use a dimensioned plan if available. Leave unknown measurements blank.",
    "keys": [
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17
    ]
  },
  {
    "title": "How many ways to play?",
    "desc": "Compare fixed structures and flexible zones by opportunity, not appearance.",
    "keys": [
      18,
      19,
      20,
      21
    ]
  }
];

const GUIDED_WALK = [
  {
    "title": "Getting outside",
    "question": "Stand inside your learning room. How do children get to their outdoor play area?",
    "image": "indoor-outdoor-program.webp",
    "why": "Each extra door, gate or shared corridor can make spontaneous outdoor play harder. Direct access can make movement and nature part of everyday learning.",
    "choices": [
      "There is a door straight from our room into the yard.",
      "We go through another room, corridor or shared gate.",
      "We need to travel to another level or separate part of the building.",
      "I cannot tell from the information available."
    ]
  },
  {
    "title": "Natural light",
    "question": "From a child’s eye level, what can you see when you look outside from your learning room?",
    "image": "kindergarten-overview.webp",
    "why": "Daylight, views and changing shadows offer different experiences from artificial lighting. Do not judge light levels from a photograph alone.",
    "choices": [
      "Children can see the sky, trees or garden from several places.",
      "Some windows offer daylight or a view, but many are high or obstructed.",
      "We rely mainly on artificial lighting or have very limited views.",
      "I’m not sure."
    ]
  },
  {
    "title": "Is the yard flat?",
    "question": "Walk around your yard. What changes in ground height can children explore?",
    "image": "movement-landscape.webp",
    "why": "Slopes, mounds and crossings create opportunities to balance, judge distances and adapt movements. An accessible direct path is important too.",
    "choices": [
      "Mostly flat ground, with little change in height.",
      "One or two small slopes, steps or mounds.",
      "Several different slopes, levels and crossing opportunities, with accessible routes.",
      "I’m not sure."
    ]
  },
  {
    "title": "What can the building support?",
    "question": "Do children have access to real soil, sand and water in their yard?",
    "image": "sandpit-play.webp",
    "why": "Roof terraces and upper floors may have limits on what can be installed. Educators do not need to know the load capacity; an engineer must confirm it.",
    "choices": [
      "There are accessible areas of real soil, sand and water.",
      "Some are available, but others are missing or limited.",
      "There are no meaningful opportunities for these materials.",
      "I’m not sure."
    ]
  },
  {
    "title": "A place for the whole community",
    "question": "Look at the fences and entrances. How connected are the different age groups and families?",
    "image": "community-courtyard.webp",
    "why": "Protected infant spaces can still feel connected. Shared gardens and seating can invite siblings, families and different age groups to spend time together, under appropriate supervision.",
    "choices": [
      "Age groups have separate yards with little connection.",
      "There are some views or shared spaces between age groups.",
      "There are welcoming shared spaces, with protected areas where needed.",
      "I’m not sure."
    ]
  },
  {
    "title": "Making a mess",
    "question": "Imagine a child has been mixing wet sand. What is available to help them clean up before going inside?",
    "image": "sandpit-play.webp",
    "why": "Shoe baskets, seating, brushes, foot washing and easy-clean transitions can make it easier to welcome messy play.",
    "choices": [
      "There is nowhere convenient to clean sandy feet or belongings.",
      "We have some cleaning resources, but children often need adult help.",
      "There are accessible cleaning resources and a comfortable transition area.",
      "I’m not sure."
    ]
  },
  {
    "title": "Playing when it rains",
    "question": "On an ordinary rainy day, how much of the yard could children use comfortably and safely?",
    "image": "all-weather-garden.webp",
    "why": "A covered walkway is different from an outdoor learning space with room for gardening, movement and shared activities. Extreme weather can still require staying inside.",
    "choices": [
      "Very little; there is no useful sheltered play area.",
      "Some; there is a small sheltered area.",
      "Several meaningful activities can continue under shelter.",
      "I’m not sure."
    ]
  },
  {
    "title": "Playing on hot days",
    "question": "Look for shade, real grass and surfaces exposed to the sun. What could children safely use on a hot day?",
    "image": "movement-landscape.webp",
    "why": "Shade and surface materials affect usability. Do not guess surface temperatures or assume any surface is safe without checking conditions.",
    "choices": [
      "Very little; most areas are exposed or become too hot.",
      "Some shaded areas remain available.",
      "There are several shaded activity areas and comfortable places to rest.",
      "I’m not sure."
    ]
  },
  {
    "title": "Room to move together",
    "question": "Where could six to eight children play What’s the Time, Mr Wolf? without crossing a bike path or running into equipment?",
    "image": "movement-landscape.webp",
    "why": "A large continuous open space can support running, stopping, jumping, ball skills and cooperative games. This group size is a pilot target, not a regulatory minimum.",
    "choices": [
      "There is no clear space for a group movement game.",
      "A small group could move, but space is restricted.",
      "Six to eight children could move freely together in a clear area.",
      "I’m not sure."
    ]
  },
  {
    "title": "Make every metre count",
    "question": "Look at your bike path and largest fixed playground structure. What else can those spaces be used for?",
    "image": "movement-landscape.webp",
    "why": "A bike path is useful, but a flexible area can also support hopscotch, soccer, tug of war and supervised crash mat activities. Compare the alternatives without assuming actual costs.",
    "choices": [
      "Most of that space can only be used for one activity.",
      "Some areas can be used in different ways at different times.",
      "Several areas support different activities without conflicting traffic or safety zones.",
      "I’m not sure."
    ]
  },
  {
    "title": "A wall that invites play",
    "question": "Look along your fences and outdoor walls. What can children actually do there?",
    "image": "build-your-own-water-wall.webp",
    "why": "Wide drawing surfaces, rebound walls and adjustable water or ball runs can support play without taking up much ground space. Security and supervision must be maintained.",
    "choices": [
      "Mostly plain fencing or planting that blocks access.",
      "A few fixed activities or accessible plants.",
      "Several accessible, adaptable activities and open views.",
      "I’m not sure."
    ]
  },
  {
    "title": "Living gardens",
    "question": "Can children reach plants, help care for them and bring suitable flowers or herbs indoors?",
    "image": "garden-bed.webp",
    "why": "Accessible planting can support shared daily routines. All plants must be checked for child safety, including suitability for eating where relevant.",
    "choices": [
      "Plants are mainly decorative or out of reach.",
      "Some plants can be reached and explored.",
      "Children have accessible gardens and suitable tools for growing and harvesting.",
      "I’m not sure."
    ]
  }
];

const DESIGN_QUESTIONS: Record<string,string> = {
  "1.1": "Is there a protected place for children to lie down, crawl, kneel and reach?",
  "1.2": "Can children find places to push, pull, hang and climb sideways, not just climb a ladder?",
  "1.3": "Beyond low stepping stones and ladders, does your yard offer varied heights, slopes and spaces for children to practise jumping, leaping and controlled landing?",
  "1.4": "Beyond fixed balance beams and stepping stones, can children experience uneven or moving surfaces and play group games that require stopping, starting and changing direction?",
  "1.5": "Are there activities that invite large arm movements and using both hands together?",
  "1.6": "Does your sand and practical-life area offer accessible, multi-sensory opportunities for children of all abilities to scoop, pour, pick, grip, mix and explore with real tools and materials?",
  "1.7": "Can children choose different routes, move over, under and through varied obstacles, and build or modify their own movement challenges using accessible materials?",
  "1.8": "Are balls, targets and suitable spaces for throwing, rolling, catching and kicking available?",
  "2.1": "Can children swing, rock, spin, roll and change their head position in different ways?",
  "2.2": "Are there places and resources for pushing, pulling, carrying and safe soft movement?",
  "2.3": "Are children regularly provided with opportunities to safely remove their shoes and socks and explore natural textures such as real grass, sand, water and soil?",
  "2.4": "Can children choose between opportunities to experiment with sound and separate, comfortable spaces for quiet listening, drawing, reading or relaxation?",
  "2.5": "Can children find both active movement areas and comfortable, quiet places to rest?",
  "2.6": "Can children easily reach drinking water, shade, places to rest and cooling opportunities?",
  "3.1": "Are children provided with opportunities to visually track naturally changing movement, light, shadows, reflections, dripping water and wind-blown objects throughout the day?",
  "3.2": "Does the environment encourage children to shift their visual focus between nearby objects and distant views, with opportunities to look beyond the boundaries of their play space?",
  "3.3": "Are there varied heights, gaps, slopes and distances for children to explore?",
  "3.4": "Are there interesting things to find at different heights and in different directions?",
  "4.1": "Are children provided with opportunities to reach, touch, smell, grow, harvest and care for a diverse range of living plants, rather than simply observing decorative gardens?",
  "4.2": "Are natural play spaces designed so children with different physical and sensory abilities can meaningfully participate through standing, sitting, barefoot exploration or wheelchair access?",
  "4.3": "Are there outdoor areas that remain usable in rain, wind and hot weather when safe?",
  "4.4": "Does the environment actively attract and support local wildlife, providing children with regular opportunities to observe birds, butterflies, insects, worms and other living creatures?",
  "4.5": "Are there tools and spaces for planting, harvesting, composting and caring for the garden?",
  "6.1": "Can children find magnifiers, clipboards and places to examine their discoveries?",
  "6.2": "Can children build and change their own water channels, ramps or ball runs?",
  "6.3": "Are there materials and space for children to build, test and change their ideas?",
  "6.4": "Is there a place where unfinished projects can stay safely until another day?",
  "7.1": "Can children independently select, access and return a variety of engaging play resources, such as balls, hoops, chalk and loose parts, without relying on educators to unlock storage areas?",
  "7.2": "Are children regularly provided with opportunities to move independently between indoor and outdoor learning environments, where supervision, safety and shared-yard arrangements allow?",
  "7.3": "Does the environment support children to practise everyday independence, including managing their belongings, dressing, washing their hands and accessing drinking water, with adult encouragement and assistance when needed?",
  "7.4": "Does the environment provide accessible workspaces, ingredients and practical tools for children to prepare their own learning materials, such as making playdough, mixing paint or preparing craft projects?",
  "7.5": "Does the environment enable children to independently choose between active, creative, investigative and quiet experiences, with dedicated spaces to revisit and continue unfinished projects?",
  "7.6": "Are there accessible outdoor workstations with multiple child-sized tools at reachable heights, allowing children to work together on meaningful tasks such as sweeping, raking, watering plants and caring for the garden?",
  "5.4": "Does the environment provide meaningful opportunities for families and people of different generations to contribute to children’s learning through everyday tasks, gardening, sustainability and shared projects?"
};
const DOMAINS = Array.from(new Set(ITEMS.map(i => i.domain)));
const WEIGHTS = [25, 25, 15, 15, 5, 15];
const DOMAIN_COPY: string[][] = [
  [
    "Move with confidence",
    "Strength, coordination, balance and active play",
    "balance-agility.webp",
    "outdoor-playground.webp"
  ],
  [
    "Feel the world",
    "Movement, touch, sound and regulation",
    "barefoot-natural-textures.webp",
    "sandpit-play.webp"
  ],
  [
    "Look beyond the screen",
    "Tracking, distance, depth and discovery",
    "natural-visual-tracking.webp",
    "fence-play-zone.webp"
  ],
  [
    "Grow with nature",
    "Living landscapes, weather and care",
    "accessible-living-garden.webp",
    "garden-bed.webp"
  ],
  [
    "Discover possibilities",
    "Curiosity, experimentation and creation",
    "build-your-own-water-wall.webp",
    "waterplay-zone.webp"
  ],
  [
    "I can do it, together",
    "Choice, practical life and intergenerational participation",
    "family-community-participation.webp",
    "community-courtyard.webp"
  ]
];
const ZONE_ITEMS: Record<string,string[]> = {
  "entrance": [
    "5.4",
    "3.2",
    "7.2"
  ],
  "greeting": [
    "5.4"
  ],
  "hallway": [
    "7.2",
    "3.4",
    "1.4"
  ],
  "arrival": [
    "7.3",
    "7.1"
  ],
  "craft": [
    "1.5",
    "1.6",
    "6.4",
    "7.4",
    "5.4"
  ],
  "nature": [
    "4.1",
    "4.4",
    "6.1",
    "3.2"
  ],
  "shoes": [
    "2.3",
    "7.3"
  ],
  "quiet": [
    "2.5",
    "2.6",
    "2.4"
  ],
  "blocks": [
    "1.1",
    "1.7",
    "2.2",
    "6.3",
    "6.4"
  ],
  "playdough": [
    "1.6",
    "2.3",
    "7.4",
    "6.4"
  ],
  "indoor-outdoor": [
    "7.2",
    "7.5",
    "4.3",
    "2.6"
  ],
  "playground": [
    "1.1",
    "1.2",
    "1.3",
    "1.4",
    "1.7",
    "1.8",
    "2.1",
    "2.2",
    "3.3",
    "3.4"
  ],
  "garden": [
    "4.1",
    "4.3",
    "4.4",
    "4.5",
    "5.4",
    "6.1",
    "7.4",
    "7.6"
  ],
  "sandpit": [
    "1.1",
    "1.6",
    "2.3",
    "2.5",
    "4.2",
    "6.4"
  ],
  "water": [
    "1.3",
    "2.6",
    "3.1",
    "4.2",
    "6.2",
    "6.3"
  ],
  "fence": [
    "1.5",
    "1.8",
    "2.4",
    "3.1",
    "3.2",
    "6.2",
    "7.1",
    "7.6"
  ]
};
const ITEM_VISUAL: Record<string,string> = {
  "1.1": "blocks",
  "1.2": "playground",
  "1.3": "playground",
  "1.4": "playground",
  "1.5": "fence",
  "1.6": "sandpit",
  "1.7": "playground",
  "1.8": "playground",
  "2.1": "playground",
  "2.2": "playground",
  "2.3": "shoes",
  "2.4": "fence",
  "2.5": "quiet",
  "2.6": "water",
  "3.1": "water",
  "3.2": "fence",
  "3.3": "playground",
  "3.4": "garden",
  "4.1": "garden",
  "4.2": "sandpit",
  "4.3": "garden",
  "4.4": "garden",
  "4.5": "garden",
  "6.1": "nature",
  "6.2": "fence",
  "6.3": "water",
  "6.4": "blocks",
  "7.1": "fence",
  "7.2": "indoor-outdoor",
  "7.3": "arrival",
  "7.4": "playdough",
  "7.5": "indoor-outdoor",
  "7.6": "garden",
  "5.4": "entrance"
};
const OPTIONAL_VISUAL: Record<string,string> = {
  "1.1": "core-strength-zone.webp",
  "1.2": "outdoor-playground.webp",
  "1.3": "movement-landscape.webp",
  "1.4": "balance-agility.webp",
  "1.7": "motor-planning.webp",
  "1.8": "ball-skills.webp",
  "2.1": "suspended-movement.webp",
  "2.2": "soft-movement-zone.webp",
  "2.3": "barefoot-natural-textures.webp",
  "2.4": "sound-and-quiet-zones.webp",
  "2.5": "soft-movement-zone.webp",
  "2.6": "hydration-rest-cooling.webp",
  "3.1": "natural-visual-tracking.webp",
  "3.2": "near-and-distant-vision.webp",
  "3.3": "movement-landscape.webp",
  "4.1": "accessible-living-garden.webp",
  "4.2": "inclusive-natural-play.webp",
  "4.3": "all-weather-garden.webp",
  "4.4": "urban-wildlife-garden.webp",
  "6.2": "build-your-own-water-wall.webp",
  "6.4": "ongoing-project-space.webp",
  "7.1": "independent-outdoor-resources.webp",
  "7.3": "everyday-independence.webp",
  "7.5": "independent-learning-choices.webp",
  "7.6": "outdoor-practical-life.webp",
  "5.4": "family-community-participation.webp"
};
const SMALL_WINS: Record<string,string> = {
  "1.1": "Move an existing mat into a supervised, low-traffic area with space for an educator and a clear accessible approach.",
  "1.2": "Audit your climbing structure for pushing, pulling, hanging and sideways movement. Ask a playground specialist about compatible attachments or low-level traversing options.",
  "1.3": "Use hoops and chalk shapes in a clear movement space. Introduce educator-modelled stepping and jumping with suitable landing areas.",
  "1.4": "Reclaim an uninterrupted movement area. Try a supervised group game and a separate soft-mat activity without bike traffic.",
  "1.5": "Provide several water brushes and a wide, accessible washable surface so children can paint together using large movements.",
  "1.6": "Add an accessible preparation surface beside sand or gardening, with several suitable scoops, tongs and brushes.",
  "1.7": "Offer a small, organised collection of safe timber and other functional loose parts to build alternative movement routes with supervision.",
  "1.8": "Create a visible ball basket near a clear play area. Offer varied balls, accessible targets and an appropriate rebound surface.",
  "2.1": "Review the movement planes your equipment offers. Model rolling, rocking and varied head positions; investigate compatible swing attachments with your supplier.",
  "2.2": "Set up a protected supervised soft movement area and offer manageable carrying or pushing activities with accessible alternatives.",
  "2.3": "Place a shoe basket, seating and foot-cleaning resources near a safe natural play area; make barefoot exploration optional.",
  "2.4": "Separate music-making from quiet listening. Offer simple rhythm resources and identify a comfortable place to hear natural sounds.",
  "2.5": "Move existing outdoor-safe cushions and books into a supervised shaded nook with room for an educator and a small group.",
  "2.6": "Check that children can reach drinking water and choose comfortable rest, shade and cooling options with appropriate support.",
  "3.1": "Add safely positioned ribbons or wind chimes outside circulation and reach hazards. Notice changing shadows and movement together.",
  "3.2": "Create a shared observation seat with near, intermediate and distant views. Add accessible safe plants to an otherwise blank wall.",
  "3.3": "Offer varied target distances and safe routes across existing gradients. Consider accessible elevated viewpoints in future design work.",
  "3.4": "Place reusable nature search cards near the entrance and model looking up, down and around during a short walk.",
  "4.1": "Move a suitable potted plant to an accessible activity area. Give children a way to observe, water and care for it.",
  "4.2": "Bring stable decking flush to an accessible sandpit edge for seated barefoot play. Provide reachable sand, leaves and water at a raised work surface with clear wheelchair approach and knee space; seek access advice for fixed alterations.",
  "4.3": "Audit usable shade, shelter and surface temperatures. Create a wet-weather storage and dressing station using existing resources.",
  "4.4": "Introduce a suitable native pollinator plant and a comfortable observation spot with accessible magnifiers. Check plant and wildlife safety.",
  "4.5": "Set up a child-accessible potting and harvesting station. Invite children to arrange safe flowers for indoor tables.",
  "6.1": "Provide a labelled clipboard holder, collection basket and accessible magnifiers near a permanent discovery table.",
  "6.2": "Offer safely designed adjustable attachment points with nearby guttering and large balls so children can build and test their own systems.",
  "6.3": "Set out suitable natural materials for a bridge or ramp investigation, with space to test and modify it away from circulation.",
  "6.4": "Designate a protected project area and make a crossed-out finish flag sign so children can return to unfinished creations.",
  "7.1": "Organise a small set of frequently used resources close to their activity, with picture labels and separate rotational or supervised storage.",
  "7.2": "Review indoor–outdoor access with your team and coordinate times for shared yards. Make transitions clear, accessible and as independently manageable as safely possible.",
  "7.3": "Bring existing hooks, shoe storage, seating and cleaning resources together into an accessible transition station.",
  "7.4": "Offer a reachable preparation surface, suitable measuring and mixing tools, safe ingredients and picture-based instructions so children can make their own playdough or other materials.",
  "7.5": "Create clear resource homes, visible choices and a protected place for unfinished projects. Offer active, creative, investigative and quiet options without requiring every child to move on at once.",
  "7.6": "Set up a reachable, clearly labelled outdoor station with several child-sized brooms, rakes, watering cans and brushes so small groups can help care for the space together.",
  "5.4": "Invite families and people of different generations to refresh the bird bath, check the worm farm, water suitable plants or bring clean cardboard for shared construction. Make a welcoming, step-free contribution station with a clear role and everyday access."
};
const PRACTICE_ANSWERS: Record<string,string[]> = {
  "1.1": [
    "Children rarely have uninterrupted floor-level movement time.",
    "Children use the space at selected times, often with adult set-up.",
    "Children regularly choose and use varied floor-level positions with appropriate support."
  ],
  "1.2": [
    "Upper-body challenges are usually adult-directed or seldom available.",
    "Some climbing or resistance experiences are offered at selected times.",
    "Children routinely have varied, supervised opportunities to try upper-body challenges at their own level."
  ],
  "1.3": [
    "Children have few chances to practise jumps and landings.",
    "Stepping and jumping are modelled during some planned experiences.",
    "Children frequently choose from graduated jumping, stepping and landing experiences with appropriate support."
  ],
  "1.4": [
    "Group movement or varied balance experiences are seldom possible.",
    "Groups can move together at selected times; some equipment or traffic conflicts limit access.",
    "Small groups regularly move, play games and explore varied surfaces with appropriate supervision."
  ],
  "1.5": [
    "Activities requiring large arm movements or both hands together are uncommon.",
    "Children use these resources in some planned experiences.",
    "Children regularly use both hands and reach across their bodies through varied play, projects and useful jobs."
  ],
  "1.6": [
    "Children have limited opportunities to use real tools or explore varied textures.",
    "Adults provide some supported scooping, mixing or exploration experiences.",
    "Children regularly choose tools and explore varied materials, with adaptations and support when needed."
  ],
  "1.7": [
    "Children mainly use a fixed route selected by adults.",
    "Some route choices or loose-part changes are supported at selected times.",
    "Children regularly choose and adapt varied movement challenges with suitable support and supervision."
  ],
  "1.8": [
    "Ball play is uncommon or depends on adults bringing equipment out.",
    "Children access some ball activities at selected times.",
    "Children regularly choose balls and practise a range of skills with educator modelling and inclusive alternatives."
  ],
  "2.1": [
    "Varied movement experiences are seldom offered.",
    "Some are available during scheduled or supported activities.",
    "Children regularly access varied movement experiences with appropriate supervision and choice."
  ],
  "2.2": [
    "Resistance-based experiences are seldom available.",
    "Adults set up some carrying, pushing or digging experiences.",
    "Children regularly engage in varied resistance and soft movement with appropriate support."
  ],
  "2.3": [
    "Barefoot or hands-on natural-texture exploration is seldom offered.",
    "Children can explore some textures at selected times with adult help.",
    "Optional barefoot and hands-on exploration is routinely supported, respecting individual footwear, sensory and mobility needs."
  ],
  "2.4": [
    "Children have limited choice between noisy and quiet experiences.",
    "Both are offered at certain times, usually organised by adults.",
    "Children regularly choose sound-making or quiet listening, drawing, reading and rest with support."
  ],
  "2.5": [
    "Children usually rely on adults to arrange movement or rest.",
    "Children can access active or restorative areas at selected times.",
    "Children can regularly choose movement or rest and receive support to respond to their needs."
  ],
  "2.6": [
    "Children generally depend on adults or scheduled breaks for water and rest.",
    "Children can use some hydration, rest or cooling options at selected times.",
    "Children can regularly access drinking water, shade, comfortable rest and safe cooling with support as needed."
  ],
  "3.1": [
    "Children seldom pause to notice or follow changing visual features.",
    "Educators draw attention to some visual changes during planned experiences.",
    "Children regularly observe and follow changing visual features at different heights, directions and distances."
  ],
  "3.2": [
    "Children mainly focus on nearby materials or rarely have access to distant views.",
    "Some opportunities to observe close objects and look further away occur.",
    "Children regularly choose and share close-up discoveries and distant observations, with accessible viewing options."
  ],
  "3.3": [
    "Children have few opportunities to judge varied heights and distances.",
    "Some depth and distance experiences are offered with support.",
    "Children routinely explore and judge a range of distances, slopes and heights at their own level."
  ],
  "3.4": [
    "Children rarely have experiences that invite looking in different directions.",
    "Educators sometimes organise searches or observation activities.",
    "Children regularly scan, search and notice changing features across varied directions during play."
  ],
  "4.1": [
    "Children mainly look at gardens rather than participating.",
    "Children sometimes touch, water or harvest plants with support.",
    "Children regularly choose to care for, smell, touch, grow and harvest suitable plants with appropriate support."
  ],
  "4.2": [
    "Some children depend on adults to bring materials to them or miss out on natural play.",
    "Adapted participation is available in some activities or with additional adult set-up.",
    "Children with varied abilities regularly participate alongside peers through standing, sitting, tactile exploration or suitable mobility access."
  ],
  "4.3": [
    "Outdoor play is often limited to a narrow range of weather conditions.",
    "Children can access outdoor learning in some weather conditions, with adjustments.",
    "Outdoor learning is routinely considered across seasons, with appropriate safe alternatives and weather-responsive routines."
  ],
  "4.4": [
    "Wildlife observations are mostly incidental.",
    "Children occasionally observe wildlife or help with a habitat-related task.",
    "Children regularly observe and participate in caring for suitable habitats, with appropriate hygiene and supervision."
  ],
  "4.5": [
    "Garden care and sustainability tasks are mainly managed by adults.",
    "Children sometimes help water, plant, harvest or compost.",
    "Children routinely participate in meaningful growing, harvesting and sustainability tasks with suitable support."
  ],
  "6.1": [
    "Investigation tools are seldom available independently.",
    "Children explore tools or collections during some planned experiences.",
    "Children regularly select investigation tools, share discoveries and return to ongoing enquiries."
  ],
  "6.2": [
    "Children mainly watch or use adult-prepared systems.",
    "Children sometimes change parts of a system with support.",
    "Children frequently design, test and revise their own gravity, movement and flow investigations."
  ],
  "6.3": [
    "Experiences are mainly adult-prepared or have fixed outcomes.",
    "Children sometimes build and modify ideas with adult support.",
    "Children regularly choose materials, test solutions and adapt their own constructions with appropriate support."
  ],
  "6.4": [
    "Children usually have to finish or dismantle their work in one session.",
    "Some projects can be revisited when adults arrange storage.",
    "Children regularly leave work in progress, return to it and continue developing their ideas."
  ],
  "7.1": [
    "Children generally wait for adults to unlock or distribute resources.",
    "Children independently access some everyday resources at selected times.",
    "Children routinely select, use and return a manageable range of resources, with support or supervision where required."
  ],
  "7.2": [
    "Indoor and outdoor movement is mainly restricted to scheduled whole-group transitions.",
    "Children have some opportunities to move between areas when staffing and shared-yard arrangements allow.",
    "Independent indoor–outdoor movement is regularly supported where supervision, safety and shared-yard arrangements permit."
  ],
  "7.3": [
    "Adults generally complete these tasks for children.",
    "Children practise some care routines with encouragement or adult assistance.",
    "Children are regularly encouraged to manage everyday care tasks, with time and individual support when needed."
  ],
  "7.4": [
    "Children usually receive ready-prepared learning materials.",
    "Children sometimes help prepare materials when adults organise it.",
    "Children regularly participate in making, mixing and preparing learning materials with suitable hygiene and support."
  ],
  "7.5": [
    "Children mainly follow adult-selected activities and transitions.",
    "Children can choose among some experiences or revisit selected projects.",
    "Children routinely initiate, choose and continue different experiences with appropriate support and supervision."
  ],
  "7.6": [
    "Outdoor responsibilities are generally completed by adults.",
    "Children sometimes join selected practical jobs with adult guidance.",
    "Children routinely choose and share meaningful outdoor jobs, with multiple tools and appropriate support."
  ],
  "5.4": [
    "Families mainly use the space for arrival and collection.",
    "Families occasionally contribute to activities or shared projects.",
    "People of different generations are regularly welcomed to contribute through suitable shared tasks, gardening and ongoing projects."
  ]
};
const GATES = [
  [
    "climb",
    "Are children supported to try suitable climbing and physical challenges at their own level?",
    "Look for opportunities to vary challenges and provide appropriate supervision and equipment.",
    "Review how suitable challenges can be offered with appropriate support, rather than making them unavailable to everyone."
  ],
  [
    "water",
    "Can children explore water across seasons when weather and conditions are suitable?",
    "Consider safe temperatures, clothing, supervision and access to water play.",
    "Discuss manageable ways to offer water exploration in suitable conditions across the year."
  ],
  [
    "movement",
    "Can a group of approximately 6–8 children move freely together in an open area?",
    "Consider continuous movement space, traffic, different abilities and the size of your group.",
    "Look for multipurpose open space and ways to reduce competing traffic during movement experiences."
  ],
  [
    "nature",
    "Can children meaningfully engage with living plants and natural materials during everyday play?",
    "Look at reachable plants, varied natural materials and opportunities to care for living things.",
    "Begin with a reachable, suitable living plant and simple opportunities for children to care for it."
  ],
  [
    "rest",
    "Can children choose a protected, comfortable place to rest or regulate when they need it?",
    "Consider quiet, shade, physical comfort, accessibility and supervision.",
    "Identify a supervised comfortable retreat that children can choose, with support when needed."
  ],
  [
    "resources",
    "Can children access and return frequently used play resources with appropriate support?",
    "Consider the difference between independent-access resources and equipment that legitimately needs supervised storage.",
    "Select a small range of everyday tools and play materials for reachable, organised storage."
  ],
  [
    "inclusion",
    "Can children with different physical and sensory abilities meaningfully participate in the environment?",
    "Consider step-free routes, reachable tools, seated options, and flexible ways to take part.",
    "Invite families and relevant allied health or access professionals to identify participation opportunities."
  ]
] as const;
// Reflection checkpoints are woven into the journey. They never affect scores.
const PRACTICE_AFTER: Record<string,number> = {"1.2":0,"1.8":2,"2.6":4,"4.1":3,"4.2":6,"6.2":1,"7.1":5};
type Stage = {kind:"item"; id:string; domain:string} | {kind:"practice"; index:number; domain:string};
const STAGES: Stage[] = ITEMS.flatMap((i):Stage[] => [
  {kind:"item",id:i.id,domain:i.domain},
  ...(PRACTICE_AFTER[i.id]===undefined?[]:[{kind:"practice" as const,index:PRACTICE_AFTER[i.id],domain:i.domain}])
]);
const STORAGE="hds-developmental-explorer-v3", LEGACY_STORAGE="hds-developmental-explorer-v2";
const fresh=():Session=>({version:3,name:"",service:"",mode:"site",page:"home",answers:{},measures:{},gates:{},feedbackSent:false});
const isNumber=(v:unknown):v is 0|2.5|5=>v===0||v===2.5||v===5;
const isRating=(v:unknown):v is Rating=>isNumber(v)||v==="U";
const itemById=Object.fromEntries(ITEMS.map(i=>[i.id,i])) as Record<string,Item>;
const validPage=(p:string)=>p==="home"||p==="paused"||p==="report"||p==="domains"||!!itemById[p]||!!maps[p]||(p.endsWith(":access")&&!!itemById[p.slice(0,-7)])||(p.startsWith("zone:")&&!!sceneById[p.slice(5)])||(/^guide:\d+$/.test(p)&&Number(p.slice(6))<GUIDED_WALK.length)||(/^measure:\d+$/.test(p)&&Number(p.slice(8))<SECTIONS.length)||(/^domain:\d+$/.test(p)&&Number(p.slice(7))<DOMAINS.length)||(/^gate:\d+$/.test(p)&&Number(p.slice(5))<GATES.length);
const confirmed=(e:Entry|undefined,c:Column):Rating|undefined=>e?.[c==="a"?"reviewA":"reviewO"]?undefined:e?.[c];
function sanitise(raw:unknown):Session {
  if(!raw||typeof raw!=="object")throw new Error("Invalid backup");
  const v=raw as Omit<Partial<Session>,"version"> & {version?:number};
  if(v.version!==2&&v.version!==3)throw new Error("Use a website explorer v2 or v3 backup.");
  const legacy=v.version===2,s=fresh();
  s.name=typeof v.name==="string"?v.name.slice(0,100):"";
  s.service=typeof v.service==="string"?v.service.slice(0,150):"";
  s.mode=v.mode==="photo"?"photo":"site";
  const restorePage=(p:unknown)=>typeof p==="string"&&validPage(p)?(legacy&&(p.startsWith("domain:")||p.startsWith("gate:")||p==="report")?"domains":p):"home";
  s.page=restorePage(v.page);
  if(typeof v.resumePage==="string"){const p=restorePage(v.resumePage);if(p!=="home"&&p!=="paused")s.resumePage=p}
  for(const i of ITEMS){
    const e=v.answers?.[i.id];if(!e||typeof e!=="object")continue;
    const clean:Entry={};
    for(const c of ["a","o"] as const){
      const x:unknown=e[c], flag=c==="a"?"reviewA":"reviewO";
      if(legacy&&(x==="U"||(typeof x==="number"&&Number.isInteger(x)&&x>=0&&x<=5))){clean[c]=x==="U"?"U":(x as number)<=1?0:(x as number)<=3?2.5:5;clean[flag]=true}
      else if(isRating(x)){clean[c]=x;clean[flag]=e[flag]===true}
    }
    if(typeof e.note==="string")clean.note=e.note.slice(0,4000);
    if(typeof e.action==="string")clean.action=e.action.slice(0,1000);
    clean.achieved=e.achieved===true;s.answers[i.id]=clean;
  }
  for(let j=0;j<MEASURES.length;j++)if(typeof v.measures?.[j]==="string")s.measures[j]=v.measures[j].slice(0,1000);
  for(let j=0;j<GUIDED_WALK.length;j++){const k=`guide${j}`,x=v.measures?.[k];if(typeof x==="string"&&GUIDED_WALK[j].choices.includes(x))s.measures[k]=x;}
  for(const k of ["hotArea","rainArea","naturalArea","artificialArea","childrenCapacity"])if(typeof v.measures?.[k]==="string")s.measures[k]=v.measures[k].slice(0,100);
  // Old check answers are intentionally not carried forward as confirmed reflections.
  if(!legacy)for(const [k] of GATES){const x=v.gates?.[k];if(x==="yes"||x==="no"||x==="U")s.gates[k]=x;}
  s.feedbackSent=v.feedbackSent===true;return s;
}
function assessed(e:Entry|undefined,mode:Mode){return confirmed(e,"a")!==undefined&&(mode==="photo"||confirmed(e,"o")!==undefined)}
function score(s:Session,domain:string,col:Column){
  if(s.mode==="photo"&&col==="o")return {pct:null,coverage:0,complete:false};
  const all=ITEMS.filter(i=>i.domain===domain),known=all.filter(i=>isNumber(confirmed(s.answers[i.id],col)));
  const totalW=all.reduce((n,i)=>n+i.weight,0),knownW=known.reduce((n,i)=>n+i.weight,0);
  const points=known.reduce((n,i)=>n+i.weight*(confirmed(s.answers[i.id],col) as number),0);
  return {pct:knownW?points/(knownW*5)*100:null,coverage:totalW?knownW/totalW*100:0,complete:known.length===all.length};
}
function band(p:number){return p<40?["Opportunities to develop","#f4e8d3"]:p<80?["Developing opportunities","#e8eddf"]:["Well-supported opportunities","#d6e9dc"]}
const reflectionLabels={"yes":"Yes, this is currently supported","no":"This is an opportunity for improvement","U":"We’d like to explore this further"} as const;
function answerText(i:Item,c:Column,r:Rating|undefined){return r===undefined?"Not yet reviewed":r==="U"?"We’d like to explore this further":(c==="a"?i.levels:PRACTICE_ANSWERS[i.id])[r===0?0:r===2.5?1:2]}
const panel="rounded-3xl border border-[#d5ddd2] bg-white p-5 shadow-sm sm:p-8";
const btn="rounded-xl border border-[#b8c9b9] bg-white px-4 py-3 text-sm font-semibold text-[#254b39] transition hover:bg-[#e8eee5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254b39] disabled:opacity-40";
const primary="rounded-xl bg-[#254b39] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#38664e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254b39] disabled:opacity-40";
const field="mt-1 w-full rounded-xl border border-[#b8c9b9] bg-white p-3 text-base text-[#263b30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#254b39]";
function Visual({file, fallback, alt, className=""}:{file:string;fallback?:string;alt:string;className?:string}) {
  const [src,setSrc] = useState(file), [failed,setFailed] = useState(false);
  useEffect(()=>{setSrc(file);setFailed(false)},[file,fallback]);
  return failed ? <div className={`grid min-h-24 place-items-center rounded-xl bg-[#e6ecdf] p-4 text-center text-sm text-[#536c58] ${className}`}>Illustration unavailable — you can still explore this challenge.</div> : <Image src={`${IMAGE_PATH}${src}`} alt={alt} width={1728} height={864} unoptimized className={`h-auto w-full rounded-xl ${className}`} onError={()=>{if(fallback && src!==fallback)setSrc(fallback);else setFailed(true)}}/>;
}
function ScoreTile({result}:{result:ReturnType<typeof score>}){
  const b=result.pct===null?null:band(result.pct);
  return <div className="rounded-xl p-3 text-[#263b30]" style={{background:b?b[1]:"#edf0ea"}}><div className="text-2xl font-semibold tabular-nums">{result.pct===null?"—":`${Math.round(result.pct)}%`}</div><div className="mt-1 text-xs">{b?.[0]??"Not yet rated"}</div><div className="mt-1 text-xs text-[#536c58]">{Math.round(result.coverage)}% evidence coverage</div></div>;
}

export default function Assessment() {
  const [s,setS]=useState<Session>(fresh), [ready,setReady]=useState(false), [storageOK,setStorageOK]=useState(true);
  const [reportDomain,setReportDomain]=useState(0);
  function selectReportDomain(j:number){setReportDomain(j);requestAnimationFrame(()=>document.getElementById(`report-domain-${j}`)?.scrollIntoView({block:"start",behavior:"auto"}));}
  const [baseline,setBaseline]=useState<Session|null>(null);
  const baselineRef=useRef<HTMLInputElement>(null);
  const [message,setMessage]=useState("");
  const [zoom,setZoom]=useState<Point|null>(null);
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null), busy=useRef(false);
  const importRef=useRef<HTMLInputElement>(null);
  useEffect(()=>{try{const raw=localStorage.getItem(STORAGE)??localStorage.getItem(LEGACY_STORAGE);if(raw){setS(sanitise(JSON.parse(raw)));}}catch{setStorageOK(false)}setReady(true);return()=>{if(timer.current)clearTimeout(timer.current)}},[]);
  useEffect(()=>{if(ready)try{localStorage.setItem(STORAGE,JSON.stringify(s))}catch{setStorageOK(false)}},[s,ready]);
  useEffect(()=>{window.scrollTo({top:0,behavior:"auto"})},[s.page]);
  const count=ITEMS.filter(i=>assessed(s.answers[i.id],s.mode)).length;
  const reflectionCount=GATES.filter(([k])=>s.gates[k]!==undefined).length;
  const ratingCount=ITEMS.reduce((n,i)=>n+Number(isNumber(confirmed(s.answers[i.id],"a")))+(s.mode==="site"?Number(isNumber(confirmed(s.answers[i.id],"o"))):0),0);
  const needsReview=ITEMS.some(i=>s.answers[i.id]?.reviewA||(s.mode==="site"&&s.answers[i.id]?.reviewO));
  function firstStep(i:Item){const e=s.answers[i.id];return confirmed(e,"a")!==undefined&&s.mode==="site"&&confirmed(e,"o")===undefined?`${i.id}:access`:i.id}
  function stageFirst(stage:Stage){return stage.kind==="practice"?`gate:${stage.index}`:firstStep(itemById[stage.id])}
  function stageLast(stage:Stage){return stage.kind==="practice"?`gate:${stage.index}`:s.mode==="site"?`${stage.id}:access`:stage.id}
  function stageDone(stage:Stage){return stage.kind==="practice"?s.gates[GATES[stage.index][0]]!==undefined:assessed(s.answers[stage.id],s.mode)}
  function nextStagePage(stage:Stage){const next=STAGES[STAGES.indexOf(stage)+1];return !next?"report":next.domain===stage.domain?stageFirst(next):`domain:${DOMAINS.indexOf(next.domain)}`}
  function prevStagePage(stage:Stage){const prev=STAGES[STAGES.indexOf(stage)-1];return prev&&prev.domain===stage.domain?stageLast(prev):`domain:${DOMAINS.indexOf(stage.domain)}`}
  const nextStage=STAGES.find(x=>!stageDone(x)),nextStep=nextStage?stageFirst(nextStage):"report";
  const guideNext=GUIDED_WALK.findIndex((_,j)=>!s.measures[`guide${j}`]);
  const guideCount=GUIDED_WALK.filter((_,j)=>!!s.measures[`guide${j}`]).length;
  const current=itemById[s.page.replace(/:access$/, "")], accessStep=s.page.endsWith(":access"), map=maps[s.page], zone=s.page.startsWith("zone:")?sceneById[s.page.slice(5)]:undefined;
  const allScores=(c:Column)=>DOMAINS.map(d=>score(s,d,c));
  const overall=(c:Column)=>{const rows=allScores(c);const coverage=rows.reduce((n,x,j)=>n+x.coverage*WEIGHTS[j]/100,0);return {pct:coverage?rows.reduce((n,x,j)=>n+(x.pct??0)*x.coverage*WEIGHTS[j]/100,0)/coverage:null,coverage,complete:rows.every(x=>x.complete)}};
  function go(page:string,point?:Point) {
    if(!ready||busy.current||!validPage(page))return;
    if(point&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){busy.current=true;setZoom(point);timer.current=setTimeout(()=>{setS(p=>({...p,page}));setZoom(null);busy.current=false;timer.current=null},350)}else setS(p=>({...p,page,resumePage:page==="home"&&p.page!=="paused"&&p.page!=="home"?p.page:p.resumePage}));
  }
  function openItem(id:string,_from:string){go(firstStep(itemById[id]))}
  function saveExit(){
    if(busy.current)return;
    const saved:Session={...s,page:"paused",resumePage:s.page==="home"||s.page==="paused"?s.resumePage:s.page};
    try{localStorage.setItem(STORAGE,JSON.stringify(saved));setStorageOK(true)}catch{setStorageOK(false)}
    setS(saved);
  }
  function resume(){go(s.resumePage??(guideNext>=0?`guide:${guideNext}`:nextStep))}
  function update(id:string,patch:Partial<Entry>){setS(p=>({...p,answers:{...p.answers,[id]:{...p.answers[id],...patch,...(patch.a!==undefined?{reviewA:false}:{}),...(patch.o!==undefined?{reviewO:false}:{})}}}))}
  function measure(k:string|number,value:string){setS(p=>({...p,measures:{...p.measures,[k]:value}}))}
  function exportAssessment(){const url=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="HDS-developmental-assessment-v3.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
  async function importAssessment(file?:File){if(!file)return;try{const restored=sanitise(JSON.parse(await file.text()));if(window.confirm("Replace this browser's assessment with the imported backup?")){setS(restored);setMessage("Assessment restored.")}}catch{setMessage("Unable to import. Use a JSON backup exported from explorer v2 or v3.")}if(importRef.current)importRef.current.value=""}
  async function importBaseline(file?:File){if(!file)return;try{const raw=JSON.parse(await file.text());if(raw.version!==3)throw new Error("Incompatible baseline");setBaseline(sanitise(raw));setMessage("Baseline loaded for this visit.")}catch{setMessage("Unable to load baseline. Choose a v3 JSON export; older scores are not directly comparable.")}if(baselineRef.current)baselineRef.current.value=""}
  function reset(){if(window.confirm("Start a new assessment? Export a backup first if you want to keep these answers.")){setS(fresh());setBaseline(null);setMessage("");}}
  function itemList(ids:string[],from:string){return <div className="mt-5 grid gap-2">{ids.map(id=>{const i=itemById[id];if(!i)return null;const e=s.answers[id];return <button key={id} className={`${btn} flex items-center justify-between gap-3 text-left`} onClick={()=>openItem(id,from)}><span><span className="block text-xs font-normal text-[#637e6b]">{i.domain} · {i.id}</span>{i.title}</span><span className="shrink-0 text-xs">{assessed(e,s.mode)?"Explored ✓":"Explore →"}</span></button>})}</div>}
  function ratingControl(i:Item,c:Column){
    const value=confirmed(s.answers[i.id],c),review=s.answers[i.id]?.[c==="a"?"reviewA":"reviewO"];
    const choices=c==="a"?i.levels:PRACTICE_ANSWERS[i.id];
    const labels=["An opportunity to develop","Some opportunities are available","Well supported"];
    return <fieldset className="min-w-0"><legend className="sr-only">{c==="a"?"What does your space provide?":"What happens in everyday practice?"}</legend>{review&&<p className="mb-3 rounded-xl bg-[#f4e8d3] p-3 text-xs">Your earlier answer has been retained, but please choose again using the updated wording. It is not counted until reviewed.</p>}<div className="grid gap-2">{([0,2.5,5] as const).map((n,index)=><button type="button" key={n} aria-pressed={value===n} className={`rounded-xl border px-4 py-3 text-left text-sm ${value===n?"border-[#254b39] bg-[#e4ecdc] ring-1 ring-[#254b39]":"border-[#d5ddd2] bg-white hover:bg-[#f5f7f1]"}`} onClick={()=>update(i.id,{[c]:n})}><span className="font-semibold">{value===n?"✓ ":""}{labels[index]}</span><span className="mt-1 block text-sm leading-relaxed text-[#536c58]">{choices[index]}</span></button>)}<button type="button" className={`${btn} text-sm ${value==="U"?"!border-[#254b39] !bg-[#e4ecdc]":""}`} aria-pressed={value==="U"} onClick={()=>update(i.id,{[c]:"U"})}>We’d like to explore this further</button></div></fieldset>
  }
  function gap(i:Item,c:Column){const r=confirmed(s.answers[i.id],c);return isNumber(r)&&r<5}
  function strength(i:Item,c:Column){return confirmed(s.answers[i.id],c)===5}
  function activeCols():Column[]{return s.mode==="photo"?["a"]:["a","o"]}
  function domainDetail(d:string,j:number){
    const list=ITEMS.filter(i=>i.domain===d),cols=activeCols();
    const strong=list.filter(i=>cols.some(c=>strength(i,c))),opps=list.filter(i=>cols.some(c=>gap(i,c))).sort((a,b)=>Number(b.essential)-Number(a.essential)||b.weight-a.weight),unconfirmed=list.filter(i=>cols.some(c=>!isNumber(confirmed(s.answers[i.id],c))));
    const practices=STAGES.filter((x):x is Extract<Stage,{kind:"practice"}>=>x.kind==="practice"&&x.domain===d);
    return <section key={d} id={`report-domain-${j}`} className={`${panel} scroll-mt-28 pmi-domain-detail ${reportDomain===j?"":"hidden"}`}>
      <div className="grid gap-5 items-center lg:grid-cols-[1.2fr_1fr]"><Visual file={DOMAIN_COPY[j][2]} fallback={DOMAIN_COPY[j][3]} alt={`Illustrative ideas for ${d}`}/><div><p className="text-xs font-semibold uppercase tracking-widest text-[#637e6b]">{DOMAIN_COPY[j][0]}</p><h2 className="mt-2 text-3xl font-light">{d}</h2><p className="mt-2 text-sm text-[#536c58]">{DOMAIN_COPY[j][1]}</p><div className="mt-4 grid gap-2 grid-cols-2"><div><p className="mb-1 text-xs font-semibold">Design</p><ScoreTile result={score(s,d,"a")}/></div>{s.mode==="site"?<div><p className="mb-1 text-xs font-semibold">Everyday practice</p><ScoreTile result={score(s,d,"o")}/></div>:<div className="rounded-xl bg-[#eef2eb] p-3 text-xs">Everyday practice is not rated from photographs alone.</div>}</div></div></div>
      <div className="mt-6 border-t border-[#d5ddd2] pt-5"><h3 className="text-xl font-semibold">Build on your strengths</h3>{strong.length?<ul className="mt-3 space-y-2 text-sm">{strong.map(i=><li key={i.id} className="rounded-xl bg-[#eef4e8] p-3"><strong>{i.title}</strong>{cols.filter(c=>strength(i,c)).map(c=><p key={c} className="mt-1">{c==="a"?"Design: ":"Practice: "}{answerText(i,c,5)}</p>)}</li>)}</ul>:<p className="mt-2 text-sm text-[#536c58]">No well-supported responses recorded yet. Your observations will help identify strengths.</p>}</div>
      <div className="mt-6"><h3 className="text-xl font-semibold">Small steps and future possibilities</h3>{opps.length?<div className="mt-3 grid gap-4 lg:grid-cols-2">{opps.map(i=>{const visual=sceneById[ITEM_VISUAL[i.id]],e=s.answers[i.id];return <article key={i.id} className="overflow-hidden rounded-2xl border border-[#d5ddd2] pmi-print"><Visual file={OPTIONAL_VISUAL[i.id]??visual.image} fallback={i.id==="5.4"?"community-courtyard.webp":visual.image} alt={`Illustrative possibilities for ${i.title}`} className="!rounded-none"/><div className="p-4"><h4 className="font-semibold">{i.title}</h4>{cols.filter(c=>gap(i,c)).map(c=><p className="mt-2 text-sm text-[#536c58]" key={c}><strong>{c==="a"?"Design: ":"Everyday practice: "}</strong>{answerText(i,c,confirmed(e,c))}</p>)}<p className="mt-3 text-sm"><strong>Start with what you have</strong><br/>{e?.action||SMALL_WINS[i.id]}</p>{gap(i,"a")&&<p className="mt-3 text-sm"><strong>Consider for future design</strong><br/>{i.levels[2]}</p>}{s.mode==="site"&&gap(i,"o")&&<p className="mt-3 text-sm"><strong>Everyday practice to work towards</strong><br/>{PRACTICE_ANSWERS[i.id][2]}</p>}<button className={`${btn} mt-3 pmi-no-print`} onClick={()=>openItem(i.id,"report")}>Review and plan</button></div></article>})}</div>:<p className="mt-2 text-sm text-[#536c58]">No improvement opportunities identified in rated responses so far.</p>}</div>
      {!!unconfirmed.length&&<div className="mt-5 rounded-xl bg-[#f4f2e8] p-4"><h3 className="font-semibold">Explore further</h3><p className="mt-1 text-sm">These areas need more evidence rather than being treated as gaps.</p><ul className="mt-2 space-y-1 text-sm">{unconfirmed.map(i=><li key={i.id}>{i.title} — {cols.filter(c=>!isNumber(confirmed(s.answers[i.id],c))).map(c=>c==="a"?"design":"practice").join(" and ")} <button className="pmi-no-print underline text-[#254b39]" onClick={()=>openItem(i.id,"report")}>Review</button></li>)}</ul></div>}
      {!!practices.length&&<div className="mt-5"><h3 className="text-lg font-semibold">Environment in practice</h3>{practices.map(({index})=>{const [k,question,_,suggestion]=GATES[index],r=s.gates[k];return <div key={k} className="mt-2 rounded-xl bg-[#eef2eb] p-4 text-sm"><strong>{question}</strong><p className="mt-1">{r?reflectionLabels[r]:"Not yet explored"}</p>{r!=="yes"&&<p className="mt-2 text-[#536c58]">{suggestion}</p>}<button className="pmi-no-print mt-2 underline" onClick={()=>go(`gate:${index}`)}>Revisit reflection</button></div>})}</div>}
      <div className="mt-5 flex flex-wrap justify-between gap-2 pmi-no-print"><button className={btn} disabled={j===0} onClick={()=>selectReportDomain(j-1)}>← Previous domain</button><button className={btn} onClick={()=>go(`domain:${j}`)}>Revisit assessment</button><button className={btn} disabled={j===DOMAINS.length-1} onClick={()=>selectReportDomain(j+1)}>Next domain →</button></div>
    </section>
  }
  function numberAt(k:string|number){const raw=s.measures[k];if(raw===undefined||raw.trim()==="")return null;const n=Number(raw);return Number.isFinite(n)&&n>=0?n:null}
  const totalArea=numberAt(10);
  function percentage(k:string|number){const n=numberAt(k);return totalArea!==null&&totalArea>0&&n!==null&&n<=totalArea?`${(100*n/totalArea).toFixed(1)}%`:null}
  function areaRatio(k:string|number){const n=numberAt(k);if(n!==null&&totalArea!==null&&n>totalArea&&k!==10)return "Check: exceeds total area";return percentage(k)??"—"}
  if(!ready)return <div className="hds-environment-explorer min-h-screen bg-[#f5f4ef] p-10 text-[#254b39]" role="status">Preparing your explorer…</div>;
  return <div className="hds-environment-explorer min-h-screen bg-[#f5f4ef] text-[#263b30]">
    <style>{`@keyframes pmiReveal{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}} .pmi-reveal{animation:pmiReveal .25s ease-out both}@media(prefers-reduced-motion:reduce){.pmi-reveal{animation:none}}@media print{.pmi-no-print{display:none!important}main{background:white!important}button.pmi-no-print{display:none!important}details>summary{display:none!important}details:not([open])>*:not(summary){display:block!important}button{print-color-adjust:exact;-webkit-print-color-adjust:exact}.pmi-domain-detail{display:block!important;break-before:page}.pmi-print{break-inside:avoid;print-color-adjust:exact;-webkit-print-color-adjust:exact}}`}</style>
    <header className="pmi-no-print bg-[#203c31] px-5 py-5 text-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4"><div><p className="text-xs uppercase tracking-[.25em] text-[#d7e4d7]">Human Design Spaces · pilot</p><h1 className="mt-1 text-2xl font-light sm:text-3xl">Developmental Environment Explorer</h1></div><div className="w-full sm:w-64"><div className="flex justify-between text-xs"><span>{count} / {ITEMS.length} challenges explored</span><span>{reflectionCount}/{GATES.length} reflections</span></div><div role="progressbar" aria-label="Challenges explored" aria-valuenow={count} aria-valuemin={0} aria-valuemax={ITEMS.length} className="mt-2 h-2 overflow-hidden rounded-full bg-white/20"><div className="h-full rounded-full bg-[#c5dda5] transition-all" style={{width:`${count/ITEMS.length*100}%`}}/></div><p className="mt-1 text-xs text-[#d7e4d7]">Progress celebrates reflection, not high ratings.</p></div></div></header>
    <div className="mx-auto max-w-7xl px-3 py-5 sm:px-6">
      <nav aria-label="Explorer navigation" className="pmi-no-print sticky top-0 z-30 mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#d5ddd2] bg-[#f5f4ef]/95 p-2 shadow-sm backdrop-blur"><div className="flex flex-wrap gap-2"><button className={btn} onClick={()=>go("home")}>Home</button><button className={btn} onClick={()=>go("domains")}>Explore domains</button><button className={btn} onClick={()=>go("report")}>My profile</button></div><div className="flex flex-wrap items-center gap-2"><span className="text-xs text-[#536c58]" role="status">{storageOK?"Progress saved on this browser":"Saving unavailable — export backup"}</span>{s.page!=="paused"&&<button className={primary} onClick={saveExit}>Save &amp; exit</button>}</div></nav>
      {!storageOK&&<p className="mb-4 rounded-lg bg-[#f7e1ce] p-3 text-sm">Browser storage is unavailable or could not be restored. Export a backup before leaving.</p>}
      {needsReview&&<p className="mb-4 rounded-xl bg-[#f4e8d3] p-3 text-sm">Your earlier responses and notes are saved. Revisit the updated answer choices to confirm your ratings; previous scores are not directly comparable.</p>}
      <div key={s.page} className="pmi-reveal">
      {s.page==="paused"&&<section className={`${panel} mx-auto max-w-2xl text-center`}><Visual file="environment-explorer-banner.webp" fallback="outdoor-playground-overview.webp" alt="A welcoming developmental learning environment"/><p className="mt-5 text-xs font-semibold uppercase tracking-widest text-[#637e6b]">Take your time</p><h2 className="mt-2 text-3xl font-light">{storageOK?"Your progress is saved":"Keep a backup of your progress"}</h2><p className="mt-3 text-sm text-[#536c58]">{storageOK?"You can close this page and return on the same browser and device. We'll take you back to where you stopped.":"Browser storage is unavailable. Download a backup before closing this page."}</p><p className="mt-3 text-sm font-semibold">{guideCount}/{GUIDED_WALK.length} building discoveries · {count}/{ITEMS.length} developmental challenges</p><div className="mt-5 flex flex-wrap justify-center gap-2"><button className={primary} onClick={resume}>Resume where I left off →</button><button className={btn} onClick={exportAssessment}>Download backup</button><button className={btn} onClick={()=>importRef.current?.click()}>Restore backup</button><input type="file" accept=".json,application/json" ref={importRef} className="hidden" onChange={e=>void importAssessment(e.target.files?.[0])}/></div><p className="mt-4 text-xs text-[#536c58]">For another device, download and restore your backup. No account or cloud sync is used.</p><p role="status" className="mt-2 text-sm">{message}</p></section>}
      {s.page==="home"&&<>
        <section className={`${panel} grid items-center gap-6 lg:grid-cols-2`}><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#637e6b]">A walk through your own environment</p><h2 className="mt-3 text-4xl font-light leading-tight sm:text-5xl">See the possibilities.<br/><span className="font-medium text-[#315b46]">Not just the playground.</span></h2><p className="mt-4 text-[#536c58]">Explore how your environment supports movement, sensory development, nature, connection and independence. Discover what your spaces provide, and what children actually get to experience.</p><div className="mt-5 grid gap-3"><label className="text-sm font-semibold">Your service (optional)<input className={field} maxLength={150} value={s.service} onChange={e=>setS(p=>({...p,service:e.target.value}))} placeholder="Kindergarten or early childhood service"/></label><fieldset><legend className="mb-2 text-sm font-semibold">How are you exploring?</legend><div className="grid gap-2 sm:grid-cols-2">{([ ["site","Walking through our service"],["photo","Using photographs or plans"] ] as const).map(([v,l])=><button key={v} className={`${btn} ${s.mode===v?"!bg-[#e4ecdc] !border-[#254b39]":""}`} aria-pressed={s.mode===v} onClick={()=>setS(p=>({...p,mode:v}))}>{l}</button>)}</div></fieldset></div><div className="mt-5 flex flex-wrap gap-2"><button className={primary} onClick={resume}>{count||guideCount||s.resumePage?"Continue exploring →":"Begin your walk →"}</button><button className={btn} onClick={()=>go("outdoor-map")}>Explore the yard map</button></div></div><div><Visual file="environment-explorer-banner.webp" fallback="outdoor-playground-overview.webp" alt="Illustrated early childhood outdoor learning environment" className="max-h-[520px] object-contain bg-[#e6ecdf]"/><p className="mt-2 text-center text-xs text-[#637e6b]">Illustrative example · not your actual yard</p></div></section>
        <section className={`${panel} mt-5`}><h3 className="text-xl font-semibold">Three ways to see your environment</h3><div className="mt-4 grid gap-3 sm:grid-cols-3">{[["01","Architectural capacity","Building, access, weather and structural constraints"],["02","Developmental opportunities","Six domains, with separate design and operational ratings"],["03","Space efficiency","How much room each feature uses and what it enables"]].map(([n,t,d])=><div key={n} className="rounded-2xl bg-[#eef2eb] p-4"><p className="text-xs font-bold text-[#637e6b]">{n}</p><h4 className="mt-2 font-semibold">{t}</h4><p className="mt-1 text-sm text-[#536c58]">{d}</p></div>)}</div><p className="mt-5 text-sm text-[#536c58]">This pilot is a reflective environment tool for kindergarten-aged children, not a validated assessment of children or environments, a compliance certificate or a measure of educator performance. Evidence is saved in this browser. No child details are required. Assessment responses are stored in your browser. Please do not enter identifiable or confidential information.</p></section>
      </>}
      {(s.page==="domains")&&<section className={`${panel} mt-5`}><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#637e6b]">Choose your own route</p><h2 className="mt-1 text-3xl font-light">Six developmental domains</h2><div className="mt-3 flex flex-wrap gap-2"><button className={btn} onClick={()=>go(`guide:${guideNext<0?0:guideNext}`)}>Building discoveries</button><button className={btn} onClick={()=>go("outdoor-map")}>Yard map</button><button className={btn} onClick={()=>go("indoor-map")}>Indoor map</button></div></div><button className={btn} onClick={()=>go(nextStep)}>Next unexplored challenge →</button></div><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{DOMAINS.map((d,j)=>{const list=ITEMS.filter(i=>i.domain===d),done=list.filter(i=>assessed(s.answers[i.id],s.mode)).length;return <button key={d} className="overflow-hidden rounded-2xl border border-[#d5ddd2] bg-white text-left transition hover:border-[#254b39] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#254b39]" onClick={()=>go(`domain:${j}`)}><Visual file={DOMAIN_COPY[j][2]} fallback={DOMAIN_COPY[j][3]} alt={`Illustrative ${d.toLowerCase()} opportunities`} className="aspect-[2/1] !rounded-none object-cover"/><div className="p-4"><p className="text-xs font-semibold uppercase tracking-wide text-[#637e6b]">Domain {j+1} · {done}/{list.length} explored</p><h3 className="mt-1 text-lg font-semibold">{d}</h3><p className="mt-1 text-sm text-[#536c58]">{DOMAIN_COPY[j][1]}</p><div className="mt-3 h-1.5 rounded-full bg-[#e4ecdc]"><div className="h-full rounded-full bg-[#527e5b]" style={{width:`${100*done/list.length}%`}}/></div></div></button>})}</div></section>}
      {s.page.startsWith("domain:")&&(()=>{const j=Number(s.page.slice(7)),d=DOMAINS[j],list=ITEMS.filter(i=>i.domain===d),stages=STAGES.filter(x=>x.domain===d),done=list.filter(i=>assessed(s.answers[i.id],s.mode)).length,target=stages.find(x=>!stageDone(x));return <section className={`${panel} mx-auto max-w-3xl`}><Visual file={DOMAIN_COPY[j][2]} fallback={DOMAIN_COPY[j][3]} alt={`Illustration of ${d.toLowerCase()}`}/><p className="mt-4 text-xs font-semibold uppercase tracking-[.2em] text-[#637e6b]">Domain {j+1} of {DOMAINS.length} · {done}/{list.length} explored</p><h2 className="mt-2 text-3xl font-light">{DOMAIN_COPY[j][0]}</h2><p className="mt-2 text-[#536c58]">{d} · {DOMAIN_COPY[j][1]}</p><div className="mt-5 flex flex-wrap gap-2"><button className={primary} onClick={()=>go(stageFirst(target??stages[0]))}>{target?(done?"Continue this domain →":"Start this domain →"):"Review this domain →"}</button>{!target&&<button className={btn} onClick={()=>go(j+1<DOMAINS.length?`domain:${j+1}`:"report")}>{j+1<DOMAINS.length?"Next domain →":"See your profile →"}</button>}<button className={btn} onClick={()=>go("domains")}>All domains</button></div><div className="mt-5 grid gap-2">{stages.map(stage=>stage.kind==="item"?<button key={stage.id} className={`${btn} text-left flex justify-between gap-2`} onClick={()=>go(stageFirst(stage))}><span>{itemById[stage.id].title}</span><span className="text-xs">{stageDone(stage)?"Explored ✓":"Explore →"}</span></button>:<button key={`practice-${stage.index}`} className={`${btn} text-left bg-[#f1f3ec]`} onClick={()=>go(stageFirst(stage))}><span className="block text-xs text-[#637e6b]">Environment in practice · {stageDone(stage)?"Reflected ✓":"Reflect"}</span>{GATES[stage.index][1]}</button>)}</div></section>})()}
      {map&&<section className={panel}><h2 className="text-3xl font-light">{map.title}</h2><p className="mt-2 text-[#536c58]">Choose a zone to discover the developmental challenges it connects to. You score each challenge only once, no matter where you open it.</p><div className={`relative mx-auto mt-5 overflow-hidden rounded-2xl bg-[#e8e6dc] ${s.page==="outdoor-map"?"max-w-[660px]":"max-w-5xl"}`}><div className="relative transition-transform duration-[350ms] motion-reduce:transition-none" style={{transform:zoom?"scale(1.7)":"scale(1)",transformOrigin:zoom?`${zoom.x}% ${zoom.y}%`:"center"}}><Image src={`${IMAGE_PATH}${map.image}`} alt={`Illustrated ${map.title.toLowerCase()}`} width={s.page==="outdoor-map"?1122:1728} height={s.page==="outdoor-map"?1402:864} unoptimized className="block h-auto w-full"/>{map.zones.map(z=>{const target=maps[z.id]?z.id:`zone:${z.target??z.id}`,ids=ZONE_ITEMS[z.id]??[],done=ids.length>0&&ids.every(id=>assessed(s.answers[id],s.mode));return <button key={z.id} disabled={!!zoom} aria-label={`Explore ${z.label}`} onClick={()=>go(target,z)} className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border-2 border-white font-semibold text-white shadow-lg transition hover:bg-[#254b39]/50 focus-visible:ring-4 focus-visible:ring-[#e6c781] ${z.area?"bg-[#254b39]/10":"bg-[#254b39]/90 px-2 py-2 text-xs"}`} style={{left:`${z.x}%`,top:`${z.y}%`,width:z.area?`${z.area.w}%`:undefined,height:z.area?`${z.area.h}%`:undefined}}><span className={z.area?"absolute right-1 top-1 rounded-full bg-[#254b39] px-2 py-1 text-xs":""}>{done?"✓":"+"}</span>{!z.area&&<span className="ml-1 hidden sm:inline">{z.label}</span>}</button>})}</div></div><div className="mt-5 flex flex-wrap justify-center gap-2">{map.zones.map(z=><button key={z.id} className={btn} onClick={()=>go(maps[z.id]?z.id:`zone:${z.target??z.id}`)}>{z.label}</button>)}{s.page==="outdoor-map"&&<button className={btn} onClick={()=>go("zone:indoor-outdoor")}>Indoor–outdoor connection</button>}{s.page==="indoor-map"&&["entrance","greeting","hallway","arrival"].map(id=><button key={id} className={btn} onClick={()=>go(`zone:${id}`)}>{sceneById[id].title}</button>)}</div><p className="mt-4 text-center text-xs text-[#637e6b]">Illustrative map. The images are ideas, not evidence of your own environment.</p></section>}
      {zone&&<section className={panel}><h2 className="text-3xl font-light">{zone.title}</h2><p className="mt-2 text-[#536c58]">Look at your own space. The illustrated comparison below is a conversation starter, not a score.</p><div className="mt-4"><Visual file={zone.image} alt={`Illustrated comparison: ${zone.title}`}/></div><p className="mt-3 rounded-xl bg-[#eef2eb] p-4 text-sm">{zone.tip}</p>{itemList(ZONE_ITEMS[zone.id]??[],s.page)}<button className={`${btn} mt-5`} onClick={()=>go(zone.group==="outdoor"||zone.group==="transition"?"outdoor-map":"indoor-map")}>← Return to map</button></section>}
      {current&&(()=>{const i=current,j=DOMAINS.indexOf(i.domain),list=ITEMS.filter(x=>x.domain===i.domain),n=list.indexOf(i),e=s.answers[i.id]??{},visual=sceneById[ITEM_VISUAL[i.id]],c:Column=accessStep?"o":"a",steps=s.mode==="site"?2:1,position=n*steps+(accessStep&&steps===2?2:1),stage=STAGES.find(x=>x.kind==="item"&&x.id===i.id)!,nextPage=!accessStep&&s.mode==="site"?`${i.id}:access`:nextStagePage(stage),prevPage=accessStep?i.id:prevStagePage(stage),question=c==="a"?DESIGN_QUESTIONS[i.id]:i.ops;return <section className={`${panel} mx-auto max-w-5xl`}><div className="flex flex-wrap justify-between gap-2 text-xs font-semibold text-[#637e6b]"><span>Domain {j+1} of {DOMAINS.length} · {i.domain}</span><span>Question {position} of {list.length*steps}</span></div><div className="mt-2 h-1.5 rounded-full bg-[#e4ecdc]"><div className="h-full rounded-full bg-[#527e5b]" style={{width:`${100*position/(list.length*steps)}%`}}/></div><p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#637e6b]">{c==="a"?"Look around · the space":"Think about your day · what children do"}</p><h2 className="mt-2 text-2xl font-light sm:text-3xl">{question}</h2><div className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_1fr]"><div><Visual file={OPTIONAL_VISUAL[i.id]??visual.image} fallback={i.id==="5.4"?"community-courtyard.webp":visual.image} alt={`Illustrative ideas for ${i.title.toLowerCase()}`}/><p className="mt-2 text-xs text-[#637e6b]">Ideas, not a requirement to copy the picture.</p><details className="mt-3 rounded-xl bg-[#eef2eb] p-3 text-sm"><summary className="cursor-pointer font-semibold">Need a hint? What to look for</summary><p className="mt-2">{i.tip}</p><p className="mt-2">{i.levels.join(" · ")}</p><p className="mt-2 text-xs">If you cannot verify an opportunity, choose “We’d like to explore this further”. Equivalent safe and accessible options count.</p></details></div><div>{accessStep&&s.mode==="photo"?<div className="rounded-xl bg-[#eef2eb] p-4 text-sm">A photograph cannot establish everyday access. <button className={`${btn} mt-2`} onClick={()=>setS(p=>({...p,mode:"site"}))}>Use onsite evidence</button></div>:ratingControl(i,c)}{confirmed(e,c)!==undefined&&<p role="status" className="mt-2 text-xs text-[#315b46]">Answer recorded{storageOK?" · saved on this browser":" · download a backup before leaving"}.</p>}</div></div><details className="mt-4 border-t border-[#d5ddd2] pt-3 text-sm"><summary className="cursor-pointer font-semibold">Optional · notes and small improvement ideas</summary><label className="mt-3 block">What did you observe?<textarea className={field} maxLength={4000} value={e.note??""} onChange={ev=>update(i.id,{note:ev.target.value})} placeholder="No child names."/></label><label className="mt-3 block">One small change<textarea className={field} maxLength={1000} value={e.action??""} onChange={ev=>update(i.id,{action:ev.target.value,achieved:false})}/></label><button className={`${btn} mt-2`} onClick={()=>update(i.id,{action:SMALL_WINS[i.id],achieved:false})}>Suggest a small win</button>{e.action&&<label className="mt-3 flex gap-2"><input type="checkbox" checked={!!e.achieved} onChange={ev=>update(i.id,{achieved:ev.target.checked})}/> Improvement implemented (verify before reassessing)</label>}</details><div className="pmi-no-print mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#d5ddd2] pt-4"><button className={btn} onClick={()=>go(prevPage)}>← Back</button><button className={btn} onClick={()=>go(`domain:${j}`)}>Domain overview</button><button className={primary} disabled={confirmed(e,c)===undefined&&!(accessStep&&s.mode==="photo")} onClick={()=>go(nextPage)}>{nextPage==="report"?"See your profile →":nextPage.startsWith("domain:")?"Next domain →":nextPage.startsWith("gate:")?"Reflect on everyday practice →":"Next question →"}</button></div></section>})()}
      {s.page.startsWith("guide:")&&(()=>{const j=Number(s.page.slice(6)),g=GUIDED_WALK[j],selected=s.measures[`guide${j}`];return <section className={panel}><div className="flex flex-wrap justify-between gap-2 text-sm text-[#536c58]"><span>Explore your building and yard · {j+1} of {GUIDED_WALK.length}</span><span>{guideCount} discoveries recorded</span></div><div className="mt-3 h-2 rounded-full bg-[#e4ecdc]"><div className="h-2 rounded-full bg-[#527e5b] transition-all" style={{width:`${guideCount/GUIDED_WALK.length*100}%`}}/></div><h2 className="mt-4 text-3xl font-light sm:text-4xl">{g.title}</h2><p className="mt-3 text-lg font-semibold">{g.question}</p><div className="mt-5 grid items-start gap-5 lg:grid-cols-[1.15fr_1fr]"><div><Visual file={g.image} fallback="outdoor-playground-overview.webp" alt={`Illustrative environment: ${g.title}`}/><p className="mt-2 text-xs text-[#536c58]">Illustration for inspiration. Your environment does not need to look like this.</p><details className="mt-3 rounded-xl bg-[#eef2eb] p-3"><summary className="cursor-pointer text-sm font-semibold">Why does this matter?</summary><p className="mt-2 text-sm leading-relaxed">{g.why}</p></details></div><fieldset className="min-w-0"><legend className="mb-3 font-semibold">Choose the answer closest to your service</legend><div className="grid gap-3">{g.choices.map(choice=><button key={choice} type="button" aria-pressed={selected===choice} onClick={()=>measure(`guide${j}`,choice)} className={`rounded-xl border p-4 text-left text-base ${selected===choice?"border-[#254b39] bg-[#e4ecdc] ring-1 ring-[#254b39]":"border-[#d5ddd2] bg-white hover:bg-[#f5f7f1]"}`}>{selected===choice?"✓ ":""}{choice}</button>)}</div>{selected&&<p role="status" className="mt-3 text-sm text-[#315b46]">Discovery saved. You can change your answer anytime.</p>}<p className="mt-3 text-xs text-[#536c58]">These answers guide reflection; they do not establish a technical measurement or change your developmental scores.</p></fieldset></div><div className="mt-6 flex flex-wrap justify-between gap-2"><button className={btn} onClick={()=>go(j?`guide:${j-1}`:"home")}>← Back</button><button className={btn} onClick={()=>go("domains")}>Explore developmental domains</button><button className={primary} disabled={!selected} onClick={()=>go(j+1<GUIDED_WALK.length?`guide:${j+1}`:"domains")}>{j+1<GUIDED_WALK.length?"Next discovery →":"Explore the six domains →"}</button></div><details className="mt-5 border-t border-[#d5ddd2] pt-4 text-sm"><summary className="cursor-pointer font-medium">Optional: have a building plan or measurements?</summary><p className="mt-2 text-[#536c58]">If you have measured areas or professional evidence, you can record these separately. Educators do not need to provide technical measurements to complete the explorer.</p><button className={`${btn} mt-3`} onClick={()=>go("measure:0")}>Open technical evidence →</button></details></section>})()}
      {s.page.startsWith("measure:")&&(()=>{const j=Number(s.page.slice(8)),section=SECTIONS[j];return <section className={panel}><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#637e6b]">{j<2?"Architectural capacity":"Developmental space efficiency"} · {j+1} of 4</p><h2 className="mt-2 text-4xl font-light">{section.title}</h2><p className="mt-2 text-[#536c58]">{section.desc} Optional professional evidence only. Leave unknown measurements blank; these are evidence records, not automatic scores.</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{section.keys.map(k=>{const m=MEASURES[k],isArea=[10, 11, 12, 13, 14].includes(k);return <label key={k} className="rounded-xl border border-[#d5ddd2] p-4 text-sm font-semibold">{m.title}<span className="mt-1 block text-xs font-normal text-[#536c58]">{m.hint} · Verify using {m.verify.toLowerCase()}</span><input className={field} type={isArea?"number":"text"} min={isArea?0:undefined} step={isArea?"any":undefined} maxLength={1000} value={s.measures[k]??""} placeholder={isArea?"Enter m²":"Unknown / measured value or notes"} onChange={e=>measure(k,e.target.value)}/>{isArea&&k!==10&&<span className="mt-2 block text-xs font-normal">Share of total: {areaRatio(k)}</span>}</label>})}</div>{j===1&&<div className="mt-5 rounded-2xl bg-[#eef2eb] p-4"><h3 className="font-semibold">How much of the yard can children use?</h3><p className="mt-1 text-sm">Record measured usable area under defined weather conditions, not an estimate from a photograph. Café blinds and shelters need safe ventilation and temperature control.</p><div className="mt-3 grid gap-3 sm:grid-cols-2">{[["hotArea","Usable in hot weather"],["rainArea","Usable in rain"]].map(([k,l])=><label key={k} className="text-sm font-semibold">{l} (m²)<input className={field} type="number" min={0} step="any" value={s.measures[k]??""} onChange={e=>measure(k,e.target.value)}/><span className="text-xs font-normal">Share of total: {areaRatio(k)}</span></label>)}</div></div>}{j===2&&<div className="mt-5 rounded-2xl bg-[#eef2eb] p-4"><h3 className="font-semibold">Every square metre matters</h3><p className="mt-2 text-sm">Compare the dedicated bike path with flexible play space. A multi-use path is not automatically a waste. Record overlaps and exclusive clearances in your evidence notes rather than adding overlapping areas together.</p><div className="mt-3 space-y-3">{[[12,"Dedicated bike path"],[13,"Fixed structure and exclusive clearance"],[11,"Largest continuous movement space"],[14,"Multipurpose movement space"]].map(([k,l])=>{const pct=percentage(k);return <div key={k}><div className="flex justify-between gap-2 text-sm"><span>{l}</span><strong>{areaRatio(k)}</strong></div><div className="mt-1 h-2 rounded-full bg-white"><div className="h-2 rounded-full bg-[#527e5b]" style={{width:pct??"0%"}}/></div></div>})}</div><label className="mt-4 block text-sm font-semibold">Children who can move freely together (observed)<input className={field} type="number" min={0} step={1} value={s.measures.childrenCapacity??""} onChange={e=>measure("childrenCapacity",e.target.value)}/></label><p className="mt-2 text-xs">Pilot target: at least 6–8 children. No validated minimum square metres has been established.</p></div>}<div className="pmi-no-print mt-6 flex flex-wrap justify-between gap-2"><button className={btn} onClick={()=>go(j?`measure:${j-1}`:"guide:0")}>← Back</button><button className={btn} onClick={()=>go("guide:0")}>Return to guided walk</button><button className={primary} onClick={()=>go(j<3?`measure:${j+1}`:"domains")}>{j<3?"Next →":"Explore domains →"}</button></div></section>})()}
      {s.page.startsWith("gate:")&&(()=>{const j=Number(s.page.slice(5)),[k,question,hint]=GATES[j],selected=s.gates[k],stage=STAGES.find(x=>x.kind==="practice"&&x.index===j)!,d=DOMAINS.indexOf(stage.domain),next=nextStagePage(stage);return <section className={`${panel} mx-auto max-w-3xl`}><Visual file={DOMAIN_COPY[d][2]} fallback={DOMAIN_COPY[d][3]} alt={`Illustrative opportunities for ${stage.domain}`}/><p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#637e6b]">Environment in practice · {stage.domain}</p><h2 className="mt-3 text-3xl font-light">{question}</h2><p className="mt-3 text-sm text-[#536c58]">Reflect on how your environment supports children during everyday routines and experiences. Where needed, discuss this with your team or observe how children use the space.</p><p className="mt-2 text-sm text-[#536c58]">This reflection helps shape your recommendations and does not affect your score.{s.mode==="photo"?" Choose explore further if everyday practice cannot be verified from the information available.":""}</p><div className="mt-5 grid gap-2">{(["yes","no","U"] as const).map(v=><button key={v} className={`${btn} text-left ${selected===v?"!border-[#254b39] !bg-[#e4ecdc]":""}`} aria-pressed={selected===v} onClick={()=>setS(p=>({...p,gates:{...p.gates,[k]:v}}))}>{selected===v?"✓ ":""}{reflectionLabels[v]}</button>)}</div><details className="mt-4 text-sm"><summary className="cursor-pointer font-semibold">What to look for</summary><p className="mt-2">{hint}</p></details><div className="mt-6 flex justify-between gap-2"><button className={btn} onClick={()=>go(prevStagePage(stage))}>← Back</button><button className={primary} disabled={!selected} onClick={()=>go(next)}>{next==="report"?"See your profile →":next.startsWith("domain:")?"Next domain →":"Continue exploring →"}</button></div></section>})()}
      {s.page==="report"&&<div className="space-y-5">
        <section className={`${panel} pmi-print`}><div className="grid items-center gap-5 lg:grid-cols-2"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#637e6b]">Your developmental environment profile</p><h2 className="mt-2 text-4xl font-light">{s.service||"Your environment"}</h2><p className="mt-3 text-[#536c58]">Celebrate what your space already supports. Explore practical changes, and plan for future possibilities.</p><p className="mt-3 text-sm">{count}/{ITEMS.length} challenges explored · {reflectionCount}/{GATES.length} reflections · {ratingCount}/{ITEMS.length*(s.mode==="site"?2:1)} numeric responses</p><p className="mt-2 text-xs text-[#637e6b]">{s.mode==="photo"?"Photo / plan review — everyday practice requires separate evidence":"Onsite / consultation review"}</p><div className="mt-4 flex flex-wrap gap-2 pmi-no-print"><button className={primary} onClick={()=>window.print()}>Print / save PDF</button><button className={btn} onClick={()=>go(nextStep==="report"?"domains":nextStep)}>Continue exploring</button></div></div><Visual file="environment-explorer-banner.webp" fallback="outdoor-playground-overview.webp" alt="A developmentally enriched environment concept"/></div><div className="mt-5 grid gap-3 sm:grid-cols-2"><div><p className="mb-2 text-sm font-semibold">Architectural opportunities</p><ScoreTile result={overall("a")}/></div><div><p className="mb-2 text-sm font-semibold">Everyday practice and access</p>{s.mode==="site"?<ScoreTile result={overall("o")}/>:<p className="rounded-xl bg-[#eef2eb] p-4 text-sm">Not scored from photos. Switch to onsite review to assess how the space is used.</p>}</div></div><p className="mt-4 text-xs leading-relaxed text-[#536c58]">These pilot indicators describe rated environmental opportunities, not educator performance or child outcomes. Evidence coverage shows how much of the weighted assessment has confirmed ratings. Unknown and unreviewed responses are excluded, never treated as zero. Partial results are provisional; the two scores remain separate and practice reflections never cap either score.</p></section>
        <section className={panel}><div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-2xl font-light">Explore your six domains</h2><p className="mt-1 text-sm text-[#536c58]">Select a card to see your strengths, small steps, future design ideas and reflections.</p></div><span className="text-sm text-[#637e6b]">Domain {reportDomain+1} of {DOMAINS.length}</span></div><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{DOMAINS.map((d,j)=>{const a=score(s,d,"a"),o=score(s,d,"o");return <button key={d} aria-pressed={reportDomain===j} onClick={()=>selectReportDomain(j)} className={`overflow-hidden rounded-2xl border text-left transition pmi-print ${reportDomain===j?"border-[#254b39] ring-2 ring-[#254b39] bg-[#eef4e8]":"border-[#d5ddd2] bg-white hover:border-[#254b39]"}`}><Visual file={DOMAIN_COPY[j][2]} fallback={DOMAIN_COPY[j][3]} alt={`Illustrative ${d} design`} className="aspect-[2/1] !rounded-none object-cover"/><div className="p-4"><h3 className="font-semibold">{d}</h3><p className="mt-1 text-xs text-[#536c58]">{DOMAIN_COPY[j][1]}</p><p className="mt-3 text-sm">Design: {a.pct===null?"Not rated":`${Math.round(a.pct)}%`}{s.mode==="site"&&<> · Practice: {o.pct===null?"Not rated":`${Math.round(o.pct)}%`}</>}</p><span className="pmi-no-print mt-2 block text-xs font-semibold text-[#254b39]">{reportDomain===j?"Viewing details":"Explore this domain →"}</span></div></button>})}</div></section>
        {(()=>{const priorities=ITEMS.filter(i=>activeCols().some(c=>gap(i,c))).sort((a,b)=>Number(b.essential)-Number(a.essential)||Math.min(...activeCols().map(c=>isNumber(confirmed(s.answers[a.id],c))?Number(confirmed(s.answers[a.id],c)):5))-Math.min(...activeCols().map(c=>isNumber(confirmed(s.answers[b.id],c))?Number(confirmed(s.answers[b.id],c)):5))||b.weight-a.weight).slice(0,3);return priorities.length>0&&<section className={panel}><h2 className="text-2xl font-light">Three places to start</h2><p className="mt-1 text-sm text-[#536c58]">Suggested starting points based on your rated opportunities. Choose what is achievable for your team.</p><div className="mt-4 grid gap-3 md:grid-cols-3">{priorities.map(i=><article key={i.id} className="rounded-xl border border-[#d5ddd2] bg-[#f6f7f2] p-4"><p className="text-xs text-[#637e6b]">{i.domain}</p><h3 className="mt-1 font-semibold">{i.title}</h3><p className="mt-2 text-xs font-semibold">{activeCols().filter(c=>gap(i,c)).map(c=>c==="a"?"Design":"Everyday practice").join(" and ")}</p><p className="mt-2 text-sm">{s.answers[i.id]?.action||SMALL_WINS[i.id]}</p><button className={`${btn} pmi-no-print mt-3`} onClick={()=>openItem(i.id,"report")}>Review and plan</button></article>)}</div></section>})()}
        {DOMAINS.map((d,j)=>domainDetail(d,j))}
        <section className={panel}><h2 className="text-2xl font-light">See what has changed</h2><p className="mt-2 text-sm text-[#536c58]">Load a previous export to compare the same domain and scoring column. Baseline data is kept in memory for this visit, not uploaded. Compare the same yard, age group and conditions. Changes describe environmental ratings, not measured child outcomes.</p><div className="pmi-no-print mt-4 flex flex-wrap gap-2"><button className={btn} onClick={()=>baselineRef.current?.click()}>Load earlier assessment</button><input ref={baselineRef} type="file" accept=".json,application/json" className="hidden" onChange={e=>void importBaseline(e.target.files?.[0])}/>{baseline&&<button className={btn} onClick={()=>setBaseline(null)}>Clear baseline</button>}</div>{baseline&&<><p className="mt-3 text-sm font-semibold">Baseline: {baseline.service||"Previous assessment"}{baseline.service!==s.service&&<span className="ml-2 font-normal">· Confirm both assessments refer to the same service and comparable conditions.</span>}</p><div className="mt-4 grid grid-cols-[1.2fr_1fr_1fr] gap-2 text-sm"><strong>Domain</strong><strong>Design change</strong><strong>Access change</strong>{DOMAINS.map(d=><div key={d} className="contents"><span>{d}</span>{(["a","o"] as const).map(c=>{const before=score(baseline,d,c),after=score(s,d,c);const delta=before.complete&&after.complete&&before.pct!==null&&after.pct!==null?after.pct-before.pct:null;return <div key={c} className="rounded-lg bg-[#eef2eb] p-2 tabular-nums">{delta===null?"Needs full evidence":`${delta>0?"+":""}${delta.toFixed(1)} pp`}</div>})}</div>)}</div></>}</section>


        {ITEMS.some(i=>s.answers[i.id]?.action)&&<section className={panel}><h2 className="text-2xl font-light">My saved improvement plan</h2>{ITEMS.filter(i=>s.answers[i.id]?.action).map(i=><div key={i.id} className="mt-3 border-t border-[#d5ddd2] pt-3"><strong>{i.title}</strong><p className="text-sm">{s.answers[i.id].action}</p><p className="text-xs">{s.answers[i.id].achieved?"Implemented · needs verification":"Planned"}</p><button className={`${btn} pmi-no-print mt-2`} onClick={()=>openItem(i.id,"report")}>Review</button></div>)}</section>}
        <section className={panel}><h2 className="text-2xl font-light">Architecture and space evidence</h2><p className="mt-2 text-sm">These measurements are not yet combined into a validated architectural or space efficiency score.</p><div className="mt-4 grid gap-3 sm:grid-cols-3">{[[12,"Dedicated bike path"],[13,"Fixed structure footprint"],[11,"Largest continuous open area"],[14,"Multipurpose movement"],["hotArea","Usable in hot weather"],["rainArea","Usable during rain"]].map(([k,l])=><div key={k} className="rounded-xl bg-[#eef2eb] p-4"><p className="text-xs">{l}</p><strong className="mt-1 block text-xl">{areaRatio(k)}</strong></div>)}</div><details className="mt-4"><summary className="cursor-pointer font-semibold">Review your building and yard discoveries ({guideCount}/{GUIDED_WALK.length})</summary>{GUIDED_WALK.map((g,j)=><p key={j} className="mt-2 border-b border-[#d5ddd2] pb-2 text-sm"><strong>{g.title}: </strong>{s.measures[`guide${j}`]||"Not yet explored"}</p>)}</details><details className="mt-4"><summary className="cursor-pointer font-semibold">Review optional technical measurements</summary>{MEASURES.map((m,j)=><p key={j} className="mt-2 border-b border-[#d5ddd2] pb-2 text-sm"><strong>{m.title}: </strong>{s.measures[j]||"Unknown"}</p>)}</details><button className={`${btn} mt-4`} onClick={()=>go("guide:0")}>Review building and space</button></section>
        <section className={panel}><details><summary className="cursor-pointer text-lg font-semibold">Review all {ITEMS.length} challenges and evidence</summary>{ITEMS.map(i=>{const e=s.answers[i.id];return <div key={i.id} className="mt-3 border-t border-[#d5ddd2] pt-3"><strong>{i.title}</strong><p className="mt-1 text-sm">Design: {answerText(i,"a",confirmed(e,"a"))}</p>{s.mode==="site"&&<p className="mt-1 text-sm">Everyday practice: {answerText(i,"o",confirmed(e,"o"))}</p>}{e?.note&&<p className="mt-1 text-sm text-[#536c58]">{e.note}</p>}<button className={`${btn} pmi-no-print mt-2`} onClick={()=>openItem(i.id,"report")}>Review</button></div>})}</details></section>
        <section className={`${panel} pmi-no-print`}><h2 className="text-2xl font-light">Save your progress</h2><p className="mt-2 text-sm">Keep an export as a baseline, then start a new assessment after changes. Assessment responses remain in this browser unless you export or print them. No child information is required.</p><div className="mt-4 flex flex-wrap gap-2"><button className={primary} onClick={exportAssessment}>Export assessment</button><button className={btn} onClick={()=>window.print()}>Print / save PDF</button><button className={btn} onClick={()=>importRef.current?.click()}>Import backup</button><input type="file" accept=".json,application/json" ref={importRef} className="hidden" onChange={e=>void importAssessment(e.target.files?.[0])}/><button className={btn} onClick={reset}>Start new assessment</button></div><p className="mt-3 text-sm" role="status">{message}</p></section>

      </div>}
      </div>
      <aside className="pmi-no-print mt-6 rounded-2xl !bg-[#e8efe3] p-5 !text-[#203c31] sm:p-7"><div className="grid gap-4 items-center lg:grid-cols-[1fr_auto]"><div><h2 className="text-2xl font-light !text-[#203c31]">Your environment. Your people. Your possibilities.</h2><p className="mt-2 text-sm leading-relaxed !text-[#365342]">This interactive assessment and its AI-assisted design visualisations were created by Robyn Papworth, Exercise Physiologist and Interior Designer.</p><p className="mt-2 text-sm !text-[#365342]">Need a customised interactive assessment, visual learning tool or environmental design resource for your organisation? Robyn can design a tool for your team across early childhood, healthcare, aged care, hospitality, tourism and workplaces.</p></div><a href="/enquiries" className="inline-block rounded-xl bg-white px-5 py-3 text-center text-sm font-semibold text-[#203c31]">Let’s brainstorm your project →</a></div></aside>
    </div>
    <footer className="pmi-no-print p-6 text-center text-xs text-[#536c58]">Human Design Spaces · Developmentally informed environments · Pilot · version 3</footer>
  </div>;
}


