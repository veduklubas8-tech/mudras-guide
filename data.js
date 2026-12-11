export const ELEMENTS = [
  {
    id: 'fire',
    name: 'Fire',
    sanskrit: 'Agni',
    devanagari: 'अग्नि',
    finger: 'Thumb',
    fingerSanskrit: 'Angushtha',
    color: '#B84A32',
    softBg: '#F9EAE5',
    qualities: 'Willpower, transformation, solar vitality, inner clarity',
    description:
      'The thumb represents cosmic consciousness and the fire element. Touching any other finger to the thumb kindles, balances, or seals that finger’s elemental energy.'
  },
  {
    id: 'air',
    name: 'Air',
    sanskrit: 'Vayu',
    devanagari: 'वायु',
    finger: 'Index Finger',
    fingerSanskrit: 'Tarjani',
    color: '#4B7487',
    softBg: '#E7F0F4',
    qualities: 'Thought, perception, movement, individual awareness',
    description:
      'The index finger governs the air element and the restless mind. Joining it with the thumb calms scattered thoughts and unites individual awareness with universal wisdom.'
  },
  {
    id: 'space',
    name: 'Space (Ether)',
    sanskrit: 'Akasha',
    devanagari: 'आकाश',
    finger: 'Middle Finger',
    fingerSanskrit: 'Madhyama',
    color: '#6C5682',
    softBg: '#EFEBF4',
    qualities: 'Patience, intuition, spaciousness, release',
    description:
      'The middle finger embodies infinite space and subtle harmony. Activating it cultivates patience, clears mental congestion, and supports gentle release.'
  },
  {
    id: 'earth',
    name: 'Earth',
    sanskrit: 'Prithvi',
    devanagari: 'पृथ्वी',
    finger: 'Ring Finger',
    fingerSanskrit: 'Anamika',
    color: '#8D6E3B',
    softBg: '#F4EFE3',
    qualities: 'Stability, grounding, strength, nourishment',
    description:
      'The ring finger anchors the earth element. It is linked to physical endurance, steadiness of spirit, and feeling rooted in the present moment.'
  },
  {
    id: 'water',
    name: 'Water',
    sanskrit: 'Jala',
    devanagari: 'जल',
    finger: 'Little Finger',
    fingerSanskrit: 'Kanishthika',
    color: '#3B6F6C',
    softBg: '#E5F1F0',
    qualities: 'Fluidity, emotion, intuition, clear communication',
    description:
      'The little finger carries the water element, governing emotional flow, adaptability, and vitality throughout the body’s subtle channels.'
  }
];

export const MUDRAS = [
  {
    id: 'gyan',
    name: 'Gyan Mudra',
    altName: 'Also known as Chin Mudra',
    sanskrit: 'Jñāna Mudrā',
    devanagari: 'ज्ञान मुद्रा',
    translation: 'Seal of Wisdom & Consciousness',
    category: 'meditation',
    categoryLabel: 'Meditation & Focus',
    elements: ['fire', 'air'],
    elementLabel: 'Fire & Air',
    chakra: 'Root (Muladhara) & Third Eye (Ajna)',
    traditions: ['Yoga', 'Hinduism', 'Buddhism'],
    associatedWith: 'Lord Dakshinamurti (Shiva as teacher), Shakyamuni Buddha, contemplative yoga',
    appearanceSummary:
      'The tip of the index finger gently meets the tip of the thumb to form a clean circle, while the middle, ring, and little fingers remain extended and relaxed.',
    meaning:
      'Gyan Mudra symbolizes the union of individual consciousness (the index finger) with universal consciousness (the thumb). It is the quintessential gesture of receptivity, quiet wisdom, and mental clarity. When palms face upward on the knees it is often called Chin Mudra (gesture of consciousness); when palms face downward it is called Gyan Mudra (grounding wisdom).',
    howToForm: [
      'Sit comfortably with an upright, relaxed spine and rest the backs of your hands on your knees or thighs.',
      'Bring the tip of your index finger to lightly touch the tip of your thumb, forming an open circle.',
      'Keep the middle, ring, and little fingers gently extended together without tension.',
      'Maintain light, effortless contact—like holding a delicate flower petal—while breathing slowly.'
    ],
    benefits: [
      'Sharpens concentration, memory, and meditative awareness',
      'Calms restlessness and balances an overactive mind',
      'Creates a closed energetic circuit that keeps focus inward'
    ],
    practice: 'Hold for 10–30 minutes during seated meditation or pranayama, ideally in the morning.'
  },
  {
    id: 'anjali',
    name: 'Anjali Mudra',
    altName: 'Namaste / Prayer Gesture',
    sanskrit: 'Añjali Mudrā',
    devanagari: 'अञ्जलि मुद्रा',
    translation: 'Seal of Reverence & Offering',
    category: 'devotion',
    categoryLabel: 'Heart & Devotion',
    elements: ['fire', 'air', 'space', 'earth', 'water'],
    elementLabel: 'All Five Elements Balanced',
    chakra: 'Heart Chakra (Anahata)',
    traditions: ['Yoga', 'Hinduism', 'Buddhism', 'Jainism'],
    associatedWith: 'Namaste greeting, Bodhisattvas, temple worship, Sun Salutations',
    appearanceSummary:
      'Both palms press softly together upright at the center of the chest, fingers aligned and pointing skyward, with thumbs resting lightly against the sternum.',
    meaning:
      'Derived from the Sanskrit root anj ("to honor or celebrate"), Anjali Mudra is a universal gesture of gratitude, humility, and respect. By bringing the right hand (solar, active) and left hand (lunar, receptive) together at the heart, it honors the harmony of opposites and acknowledges the sacred presence in oneself and others.',
    howToForm: [
      'Bring both hands together in front of your heart center (sternum), elbows relaxed slightly downward.',
      'Press the bases of the palms, the inner edges, and all ten fingers gently together.',
      'Leave a subtle, soft hollow at the very center of the palms as if cradling a tiny flame.',
      'Rest the knuckles of your thumbs lightly against your chest bone and bow the head slightly.'
    ],
    benefits: [
      'Centers attention and harmonizes left and right hemispheres of the brain',
      'Cultivates gratitude, humility, and emotional equilibrium',
      'Marks a mindful transition into or out of practice'
    ],
    practice: 'Hold for a few deep breaths at the beginning or end of yoga, meditation, or as a mindful greeting.'
  },
  {
    id: 'dhyana',
    name: 'Dhyana Mudra',
    altName: 'Samadhi / Meditation Seal',
    sanskrit: 'Dhyāna Mudrā',
    devanagari: 'ध्यान मुद्रा',
    translation: 'Seal of Deep Meditation',
    category: 'meditation',
    categoryLabel: 'Meditation & Focus',
    elements: ['fire', 'space'],
    elementLabel: 'Fire & Space',
    chakra: 'Third Eye (Ajna) & Crown (Sahasrara)',
    traditions: ['Buddhism', 'Yoga', 'Hinduism'],
    associatedWith: 'Amitabha Buddha, Shakyamuni Buddha under the Bodhi Tree, Zen & Vipassana meditation',
    appearanceSummary:
      'Both hands rest palm-up in the lap—the right hand nested gently atop the left—with the tips of the two thumbs lightly touching to form a serene oval or mystic triangle.',
    meaning:
      'Dhyana Mudra is the ancient posture of absorbed contemplation and inner stillness. In Buddhist iconography, the right hand represents enlightenment and skillful action, resting over the left hand of illusion and quiet receptivity. The meeting of the thumbs forms the "mystic triangle," symbolizing spiritual fire and the Three Jewels (Buddha, Dharma, Sangha).',
    howToForm: [
      'Sit in a stable cross-legged posture or upright in a chair with your shoulders soft.',
      'Place your left hand palm-up in your lap, fingers relaxed and gently curved.',
      'Rest your right hand palm-up directly on top of your left hand so the fingers align.',
      'Bring the tips of both thumbs together lightly to create a gentle oval above the palms.'
    ],
    benefits: [
      'Induces deep stillness, calm breathing, and mental absorption',
      'Provides immediate physical feedback—if the thumbs slump or press hard, you notice drowsiness or tension',
      'Supports long, steady periods of silent contemplation'
    ],
    practice: 'Ideal for 15–45 minutes of silent seated meditation, breath awareness, or mindfulness.'
  },
  {
    id: 'abhaya',
    name: 'Abhaya Mudra',
    altName: 'Gesture of Protection',
    sanskrit: 'Abhaya Mudrā',
    devanagari: 'अभय मुद्रा',
    translation: 'Seal of Fearlessness & Peace',
    category: 'protection',
    categoryLabel: 'Protection & Peace',
    elements: ['fire', 'air', 'space'],
    elementLabel: 'Fire, Air & Space',
    chakra: 'Heart (Anahata) & Throat (Vishuddha)',
    traditions: ['Buddhism', 'Hinduism', 'Jainism'],
    associatedWith: 'Shakyamuni Buddha, Lord Shiva (Nataraja), Lord Vishnu, Amoghasiddhi',
    appearanceSummary:
      'The right hand is raised to shoulder or chest height with the open palm facing straight outward, fingers held upright and close together, thumb resting naturally at the side.',
    meaning:
      'Abhaya literally means "no fear." Showing an open, empty palm is one of humanity’s oldest signs of peace and reassurance—signaling that one comes without weapons and offers protection. In Buddhist legend, the Buddha raised this mudra to calm a charging elephant through pure fearless compassion.',
    howToForm: [
      'Sit or stand tall with relaxed shoulders and an open chest.',
      'Bend your right elbow and raise your right hand to roughly chest or shoulder height.',
      'Turn the palm directly outward away from your body, keeping all four fingers straight and softly together.',
      'Rest your left hand comfortably in your lap or at your side, breathing steadily.'
    ],
    benefits: [
      'Encourages inner courage, reassurance, and calm presence',
      'Helps dissolve anxiety and defensive tension',
      'Projects openness, benevolence, and peaceful boundaries'
    ],
    practice: 'Hold for 3–5 minutes during moments of stress, or visualize the gesture during loving-kindness meditation.'
  },
  {
    id: 'prana',
    name: 'Prana Mudra',
    altName: 'Gesture of Vital Energy',
    sanskrit: 'Prāṇa Mudrā',
    devanagari: 'प्राण मुद्रा',
    translation: 'Seal of Life Force',
    category: 'vitality',
    categoryLabel: 'Vitality & Healing',
    elements: ['fire', 'earth', 'water'],
    elementLabel: 'Fire, Earth & Water',
    chakra: 'Root Chakra (Muladhara)',
    traditions: ['Yoga', 'Ayurveda'],
    associatedWith: 'Prana (vital life breath), Muladhara grounding, restorative yoga',
    appearanceSummary:
      'The tips of the ring finger and little finger touch the tip of the thumb, while the index and middle fingers remain comfortably straight and extended.',
    meaning:
      'Prana is the animating life force that moves through breath and body. By uniting Earth (ring finger) and Water (little finger) with Fire (thumb), Prana Mudra symbolizes the nourishment of life—just as sunlight, soil, and water awaken a seed. In Ayurvedic yoga practice, it is treasured for restoring depleted energy and steadying vitality.',
    howToForm: [
      'Sit comfortably or lie down in a relaxed position with both hands resting easily.',
      'Curl the ring finger and little finger inward so their tips lightly meet the tip of the thumb.',
      'Keep the index finger and middle finger extended straight and relaxed.',
      'Practice with both hands simultaneously while taking slow, full belly breaths.'
    ],
    benefits: [
      'Revitalizes low energy and combats afternoon fatigue',
      'Supports grounded endurance and resilient focus',
      'Traditionally paired with steady breathing to calm eye strain and nervousness'
    ],
    practice: 'Hold for 10–15 minutes whenever you feel tired, ungrounded, or in need of gentle renewal.'
  },
  {
    id: 'apana',
    name: 'Apana Mudra',
    altName: 'Gesture of Energy Flow & Release',
    sanskrit: 'Apāna Mudrā',
    devanagari: 'अपान मुद्रा',
    translation: 'Seal of Purification & Letting Go',
    category: 'vitality',
    categoryLabel: 'Vitality & Healing',
    elements: ['fire', 'space', 'earth'],
    elementLabel: 'Fire, Space & Earth',
    chakra: 'Root (Muladhara) & Sacral (Svadhisthana)',
    traditions: ['Yoga', 'Ayurveda'],
    associatedWith: 'Apana Vayu (downward-moving wind), detoxification, inner balance',
    appearanceSummary:
      'The tips of the middle finger and ring finger touch the tip of the thumb, while the index finger and little finger extend straight outward.',
    meaning:
      'In yogic physiology, Apana Vayu is the downward, releasing current that clears waste, heaviness, and stagnant emotions. Combining Space (middle finger) and Earth (ring finger) with Fire (thumb), Apana Mudra symbolizes clearing space for renewal, grounding scattered energy, and gracefully releasing what is no longer needed.',
    howToForm: [
      'Rest both hands comfortably on your knees or thighs, palms facing upward.',
      'Bring the tips of your middle finger and ring finger to gently touch the tip of your thumb.',
      'Keep your index finger and little finger extended comfortably without strain.',
      'Exhale slowly and completely, visualizing tension leaving the body with each breath.'
    ],
    benefits: [
      'Encourages emotional release, patience, and inner steadiness',
      'Traditionally associated in Ayurveda with gentle digestive and purifying balance',
      'Grounds restless energy at the end of a busy day'
    ],
    practice: 'Hold for 10–20 minutes, especially in the evening or after a demanding day.'
  },
  {
    id: 'padma',
    name: 'Padma Mudra',
    altName: 'Lotus Blossom Gesture',
    sanskrit: 'Padma Mudrā',
    devanagari: 'पद्म मुद्रा',
    translation: 'Seal of the Blooming Lotus',
    category: 'devotion',
    categoryLabel: 'Heart & Devotion',
    elements: ['fire', 'water', 'air', 'space'],
    elementLabel: 'Fire, Water, Air & Space',
    chakra: 'Heart Chakra (Anahata)',
    traditions: ['Yoga', 'Hinduism', 'Buddhism'],
    associatedWith: 'Goddess Lakshmi, Avalokiteshvara (Bodhisattva of Compassion), the sacred lotus',
    appearanceSummary:
      'The bases of both palms, outer edges of the thumbs, and outer edges of the little fingers touch like a chalice, while the index, middle, and ring fingers open wide like lotus petals.',
    meaning:
      'The lotus grows through dark mud yet blooms spotless in the sunlight—making it one of the deepest symbols of spiritual awakening, resilience, and purity across Hinduism and Buddhism. Forming Padma Mudra at the heart invites compassion, openness, and light even in the midst of life’s difficulties.',
    howToForm: [
      'Start in Anjali Mudra with both palms pressed together at your heart center.',
      'Keep the heels of your palms, the sides of your thumbs, and the sides of your little fingers touching.',
      'Slowly open the index, middle, and ring fingers outward like a flower blooming toward the sun.',
      'Breathe into your chest, imagining warmth and compassion radiating from the open lotus.'
    ],
    benefits: [
      'Opens the heart center and nurtures compassion and warmth',
      'Eases feelings of isolation, heaviness, or emotional closure',
      'Pairs beautifully with loving-kindness (Metta) meditation'
    ],
    practice: 'Hold for 5–10 minutes at heart height, inhaling openness and exhaling kindness.'
  },
  {
    id: 'bhumisparsha',
    name: 'Bhumisparsha Mudra',
    altName: 'Earth-Witness Gesture',
    sanskrit: 'Bhūmisparśa Mudrā',
    devanagari: 'भूमिस्पर्श मुद्रा',
    translation: 'Seal of Calling the Earth to Witness',
    category: 'protection',
    categoryLabel: 'Protection & Peace',
    elements: ['earth'],
    elementLabel: 'Earth',
    chakra: 'Root Chakra (Muladhara)',
    traditions: ['Buddhism'],
    associatedWith: 'Shakyamuni Buddha’s Enlightenment at Bodh Gaya, Akshobhya Buddha, Earth Goddess Bhudevi',
    appearanceSummary:
      'The right hand drapes downward over the right knee with the palm turned inward and fingertips pointing toward or touching the ground, while the left hand rests palm-up in the lap.',
    meaning:
      'One of the most iconic gestures in Buddhist art, Bhumisparsha Mudra commemorates the moment of Siddhartha Gautama’s awakening beneath the Bodhi Tree. When Mara, the personification of doubt and temptation, challenged his right to enlightenment, the Buddha touched the earth with his right fingertips—calling the steadfast Earth herself to bear witness to his truth and unshakable resolve.',
    howToForm: [
      'Sit cross-legged on the floor or a cushion, grounding your sitting bones firmly.',
      'Rest your left hand palm-up in your lap in a quiet meditative pose.',
      'Extend your right arm softly downward over your right knee, palm facing inward toward your leg.',
      'Let the fingertips point toward or lightly touch the ground beneath you, feeling steady and unmoved.'
    ],
    benefits: [
      'Cultivates deep grounding, steadiness, and unwavering resolve',
      'Transforms self-doubt into quiet, rooted confidence',
      'Connects awareness directly with the stability of the earth element'
    ],
    practice: 'Hold for 5–15 minutes when seeking stability, clarity of purpose, or calm strength.'
  }
];
