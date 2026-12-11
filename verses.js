/* Bible = KJV (public domain). Other sources are short paraphrases; please verify with a trusted translation. */
const S = {
  gita: { name:"Hinduism · Bhagavad Gita", sym:"🕉", grad:"#3a2a12,#1a1208",
    img:{ career:"ganesh.jpg", lonely:"krishna.jpg", heart:"krishna.jpg", stress:"shiva.jpg", calm:"shiva.jpg" },
    v:{
      career:[["You have the right to your actions, never to their fruits. Act with full effort and release the outcome.","Bhagavad Gita 2.47"],
              ["Do your duty without attachment, and you reach the highest.","Bhagavad Gita 3.19"],
              ["No effort on this path is ever wasted, and no step is ever lost.","Bhagavad Gita 2.40"]],
      lonely:[["The Divine dwells in the heart of every being. You are never truly alone.","Bhagavad Gita 15.15"],
              ["I am the same to all beings; whoever turns to Me with love is close to Me.","Bhagavad Gita 9.29"],
              ["One who sees the Divine everywhere is never lost to It, nor It to them.","Bhagavad Gita 6.30"]],
      heart:[["Lift yourself by your own self; do not let yourself sink. You are your own friend.","Bhagavad Gita 6.5"],
             ["The wise do not grieve for what has passed; they know the self is deeper than loss.","Bhagavad Gita 2.11"],
             ["Nothing real can ever be lost; only forms change.","Bhagavad Gita 2.16"]],
      stress:[["Pleasure and pain come and go like seasons. Endure them with a steady mind.","Bhagavad Gita 2.14"],
              ["A disciplined mind resting in the Self is like a lamp in a windless place.","Bhagavad Gita 6.19"],
              ["Balance in food, rest and work destroys sorrow.","Bhagavad Gita 6.17"]],
      calm:[["Be steady, be still. Peace comes to the one who lets go of restlessness.","Bhagavad Gita 2.71"],
            ["The mind is restless, yet it can be tamed by practice and letting go.","Bhagavad Gita 6.35"],
            ["Stay even-minded in success and failure; this evenness is yoga.","Bhagavad Gita 2.48"]]
    } },

  buddha: { name:"Buddhism · Dhammapada", sym:"☸", grad:"#3b2a10,#17110a",
    img:{ career:"buddha.jpg", lonely:"buddha.jpg", heart:"buddha.jpg", stress:"buddha.jpg", calm:"buddha.jpg" },
    v:{
      career:[["Like a solid rock that wind cannot shake, the wise are not moved by praise or blame.","Dhammapada 81"],
              ["Drop by drop, the water jar is filled.","Dhammapada 122"],
              ["Archers shape arrows, carpenters shape wood; the wise shape themselves.","Dhammapada 80"]],
      lonely:[["Be a lamp unto yourself. Take refuge in your own steady mind.","Mahaparinibbana Sutta"],
              ["May all beings be happy and at ease, including you.","Metta Sutta"],
              ["Better to walk alone than in the company of fools.","Dhammapada 61"]],
      heart:[["Hatred is never ended by hatred, but by love. This is an ancient truth.","Dhammapada 5"],
             ["Let go of the past, let go of the future, and cross to the far shore.","Dhammapada 348"],
             ["All things change. Seeing this with wisdom, you grow weary of suffering.","Dhammapada 277"]],
      stress:[["The mind is the forerunner of all things. Calm the mind, and suffering softens.","Dhammapada 1–2"],
              ["Do not dwell in the past or dream of the future; return to this present moment.","Bhaddekaratta Sutta"],
              ["When craving loosens, sorrow falls away like water from a lotus leaf.","Dhammapada 336"]],
      calm:[["Better than a thousand empty words is one word that brings peace.","Dhammapada 100"],
            ["Peaceful is the one whose thought, word and deed are peaceful.","Dhammapada 96"],
            ["Happily we live, free from hate among the hateful.","Dhammapada 197"]]
    } },

  jain: { name:"Jainism · Jain Agamas", sym:"🤲", grad:"#3a1f1f,#150d0d",
    img:{ career:"mahavira.jpg", lonely:"mahavira.jpg", heart:"mahavira.jpg", stress:"mahavira.jpg", calm:"mahavira.jpg" },
    v:{
      career:[["Conquer yourself, not a thousand others. Victory over the self is the greatest victory.","Uttaradhyayana Sutra"],
              ["Every soul has infinite potential; steady effort unlocks it.","Jain teaching"],
              ["Your own effort, not luck, shapes your path.","Jain teaching · Karma"]],
      lonely:[["All souls are connected and support one another.","Tattvartha Sutra 5.21"],
              ["Friendship toward all, joy in others’ virtues, compassion for those who suffer.","Jain Maitri Bhavana"],
              ["You walk your journey alone, yet you are one with all life.","Jain teaching"]],
      heart:[["I forgive all beings; may all beings forgive me. I hold friendship toward all and enmity toward none.","Khamemi Savva Jive"],
             ["Forgive, and be free: a heart without grudges is light.","Jain teaching · Kshama"],
             ["Supreme forgiveness frees both the one who forgives and the one forgiven.","Paryushana"]],
      stress:[["The soul is its own best friend, and its own worst enemy.","Uttaradhyayana Sutra"],
              ["Equanimity is the heart of practice: stay balanced in joy and sorrow.","Samayika"],
              ["Non-attachment lightens every burden.","Aparigraha"]],
      calm:[["Live and let live. Let kindness be your quiet strength.","Teaching of Mahavira"],
            ["Non-violence is the highest duty; begin with gentle thoughts.","Ahimsa Paramo Dharma"],
            ["Silence and stillness are a form of strength.","Jain teaching · Mauna"]]
    } },

  sikh: { name:"Sikhism · Guru Granth Sahib", sym:"☬", grad:"#3a2e10,#15110a",
    img:{ career:"golden-temple.jpg", lonely:"golden-temple.jpg", heart:"golden-temple.jpg", stress:"golden-temple.jpg", calm:"golden-temple.jpg" },
    v:{
      career:[["Work honestly, remember the Divine, share with others. Success and failure both pass.","Guru Nanak · Kirat Karo"],
              ["Those who earn by honest labour and give to others truly know the way.","Guru Granth Sahib (paraphrase)"],
              ["Put aside the fear of failure; honest effort is never wasted.","Sikh teaching"]],
      lonely:[["Why fear, when the Creator is always with you?","Guru Granth Sahib (paraphrase)"],
              ["The Divine is with you, within you, as close as your breath.","Guru Granth Sahib (paraphrase)"],
              ["In a gathering of the faithful, no one is a stranger.","Sangat teaching"]],
      heart:[["Remember the Name, and in time every wound is healed.","Guru Granth Sahib (paraphrase)"],
             ["The One who made you also holds your pain; trust that care.","Guru Granth Sahib (paraphrase)"],
             ["Humility and sweet words are the best medicine for hurt.","Sikh teaching"]],
      stress:[["May your spirit stay rising and cheerful; in the Divine will, may all be well.","Ardas · Chardi Kala"],
              ["Hold on to the Divine Name and anxiety melts away.","Naam Simran"],
              ["Be content; contentment itself is a treasure.","Santokh teaching"]],
      calm:[["One Universal Presence (Ik Onkar). Rest in that stillness.","Mool Mantar"],
            ["Live in Sehaj: natural poise and gentle balance.","Sikh teaching"],
            ["Sing the praises of the Divine, and your heart grows light.","Kirtan"]]
    } },

  bible: { name:"Christianity · Bible", sym:"✝", grad:"#1e2a3a,#0c121a",
    img:{ career:"christ.jpg", lonely:"christ.jpg", heart:"christ.jpg", stress:"christ.jpg", calm:"christ.jpg" },
    v:{
      career:[["They that wait upon the LORD shall renew their strength; they shall run, and not be weary.","Isaiah 40:31 (KJV)"],
              ["I can do all things through Christ which strengtheneth me.","Philippians 4:13 (KJV)"],
              ["Let us not be weary in well doing: for in due season we shall reap, if we faint not.","Galatians 6:9 (KJV)"]],
      lonely:[["The LORD, he it is that doth go before thee; he will not fail thee, neither forsake thee.","Deuteronomy 31:8 (KJV)"],
              ["Fear thou not; for I am with thee: be not dismayed; for I am thy God.","Isaiah 41:10 (KJV)"],
              ["I will never leave thee, nor forsake thee.","Hebrews 13:5 (KJV)"]],
      heart:[["The LORD is nigh unto them that are of a broken heart.","Psalm 34:18 (KJV)"],
             ["He healeth the broken in heart, and bindeth up their wounds.","Psalm 147:3 (KJV)"],
             ["Weeping may endure for a night, but joy cometh in the morning.","Psalm 30:5 (KJV)"]],
      stress:[["Come unto me, all ye that labour and are heavy laden, and I will give you rest.","Matthew 11:28 (KJV)"],
              ["Casting all your care upon him; for he careth for you.","1 Peter 5:7 (KJV)"],
              ["Peace I leave with you, my peace I give unto you.","John 14:27 (KJV)"]],
      calm:[["Be still, and know that I am God.","Psalm 46:10 (KJV)"],
            ["The LORD is my shepherd; I shall not want.","Psalm 23:1 (KJV)"],
            ["He maketh me to lie down in green pastures: he leadeth me beside the still waters.","Psalm 23:2 (KJV)"]]
    } },

  quran: { name:"Islam · Quran", sym:"☪", grad:"#12302a,#08140f",
    img:{ career:"mosque.jpg", lonely:"mosque.jpg", heart:"mosque.jpg", stress:"mosque.jpg", calm:"mosque.jpg" },
    v:{
      career:[["Allah does not burden a soul beyond what it can bear.","Quran 2:286"],
              ["A person receives only what they strive for.","Quran 53:39"],
              ["Whoever puts their trust in Allah, He is enough for them.","Quran 65:3"]],
      lonely:[["I am near. I answer the call of the one who calls upon Me.","Quran 2:186"],
              ["We are closer to you than your own pulse.","Quran 50:16"],
              ["Do not despair of the mercy of Allah.","Quran 39:53"]],
      heart:[["Do not lose heart and do not grieve; you will rise if you hold on.","Quran 3:139"],
             ["Perhaps you dislike something that is actually good for you.","Quran 2:216"],
             ["So be patient, with beautiful patience.","Quran 70:5"]],
      stress:[["Truly, with hardship comes ease.","Quran 94:5–6"],
              ["Allah intends ease for you, not hardship.","Quran 2:185"],
              ["Seek help through patience and prayer.","Quran 2:153"]],
      calm:[["Surely in the remembrance of God do hearts find rest.","Quran 13:28"],
            ["Peace: a word from a Merciful Lord.","Quran 36:58"],
            ["Allah is with the patient.","Quran 8:46"]]
    } }
};

/* Simple keyword matching (no deep analysis) */
const KW = {
  career:["job","career","fail","failed","failure","exam","work","boss","interview","fired","result","study","money","reject","marks"],
  lonely:["alone","lonely","nobody","no one","friend","isolated","empty","miss"],
  heart:["breakup","broke up","love","girlfriend","boyfriend","relationship","heart","cheat","divorce","ex "],
  stress:["stress","anxious","anxiety","pressure","tired","overwhelm","worry","scared","fear","panic","tense"]
};

/* If any of these appear, show a care message instead of a verse */
const CRISIS = ["suicide","kill myself","end my life","want to die","self harm","hurt myself"];
