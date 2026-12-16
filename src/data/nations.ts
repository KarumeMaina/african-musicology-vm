export type InstrumentFamily = 'lyre' | 'harp' | 'lute' | 'fiddle' | 'bow' | 'drum' | 'slitdrum' | 'xylophone' | 'lamellophone' | 'flute' | 'horn';
export type SoundProfile = 'pluck' | 'bow' | 'drum' | 'mallet' | 'lamella' | 'wind';

export interface InstrumentItem {
  name: string;
  family: InstrumentFamily;
  sound: SoundProfile;
  tuning: string;
  description: string;
}

export interface NationPavilion {
  id: number;
  name: string;
  region: 'East Africa' | 'Southern Africa' | 'West Africa' | 'Central Africa' | 'North Africa';
  flagColors: string[];
  flagLayout: 'horizontal' | 'vertical' | 'cross' | 'diagonal';
  instruments: InstrumentItem[];
}

export const NATIONS: NationPavilion[] = [
  {
    id: 1, name: 'Algeria', region: 'North Africa', flagColors: ['#006233', '#FFFFFF', '#D21034'], flagLayout: 'vertical',
    instruments: [
      { name: 'Mandole', family: 'lute', sound: 'pluck', tuning: 'Chaabi Modal', description: 'Flat-backed ten-string lute central to Algerian Chaabi music.' },
      { name: 'Gasba', family: 'flute', sound: 'wind', tuning: 'Pentatonic Reed', description: 'Oblique end-blown reed flute of the Aurès and Berber highlands.' },
      { name: 'Bendir', family: 'drum', sound: 'drum', tuning: 'Snared Frame', description: 'Wooden frame drum fitted with gut snares across the inner skin.' },
      { name: 'Guembri', family: 'lute', sound: 'pluck', tuning: 'Bass Gnawa', description: 'Three-stringed skin-covered bass lute used in Diwan ceremonies.' },
      { name: 'Imzad', family: 'fiddle', sound: 'bow', tuning: 'Tuareg Single-String', description: 'Single-stringed gourd fiddle played by Tuareg women of Ahaggar.' }
    ]
  },
  {
    id: 2, name: 'Angola', region: 'Southern Africa', flagColors: ['#CC092F', '#000000', '#FFCB00'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Marimba de Malanje', family: 'xylophone', sound: 'mallet', tuning: 'Equi-Heptatonic', description: 'Gourd-resonated hardwood xylophone played in ensembles.' },
      { name: 'Hungu', family: 'bow', sound: 'bow', tuning: 'Harmonic Overtones', description: 'Gourd-resonated musical bow and ancestor of the berimbau.' },
      { name: 'Kissange', family: 'lamellophone', sound: 'lamella', tuning: 'Bantu Hexatonic', description: 'Hand-held iron-tongued lamellophone on a carved soundboard.' },
      { name: 'Ngoma Angola', family: 'drum', sound: 'drum', tuning: 'Low Ritual Bass', description: 'Tall single-headed pegged drum used in Semba and Kilapanga.' },
      { name: 'Puita', family: 'drum', sound: 'drum', tuning: 'Friction Pulse', description: 'Internal-stick friction drum producing deep vocal growls.' }
    ]
  },
  {
    id: 3, name: 'Benin', region: 'West Africa', flagColors: ['#008751', '#FCD116', '#E8112D'], flagLayout: 'vertical',
    instruments: [
      { name: 'Kpegisu Drum', family: 'drum', sound: 'drum', tuning: 'Polyrhythmic Lead', description: 'Barrel-shaped hardwood drum anchoring royal Fon ensembles.' },
      { name: 'Gankogui', family: 'slitdrum', sound: 'mallet', tuning: 'High/Low Bell', description: 'Forged double iron bell setting the timeline across coastal Benin.' },
      { name: 'Toba', family: 'drum', sound: 'drum', tuning: 'Calabash Bass', description: 'Inverted calabash water drum struck with padded beaters.' },
      { name: 'Kpété', family: 'flute', sound: 'wind', tuning: 'Four-Tone Whistle', description: 'Carved wooden side-blown flute used in ceremonial processions.' },
      { name: 'Sato', family: 'drum', sound: 'drum', tuning: 'Monumental Bass', description: 'Towering ceremonial drum played standing in pairs.' }
    ]
  },
  {
    id: 4, name: 'Botswana', region: 'Southern Africa', flagColors: ['#6DA9D2', '#000000', '#FFFFFF'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Segaba', family: 'fiddle', sound: 'bow', tuning: 'Tswana Overtones', description: 'Single-stringed trough zither bowed with a hair-strung stick.' },
      { name: 'Setinkane', family: 'lamellophone', sound: 'lamella', tuning: 'Pentatonic', description: 'Metal-keyed thumb piano played by herd boys and storytellers.' },
      { name: 'Lengope', family: 'bow', sound: 'bow', tuning: 'Mouth-Resonated', description: 'Reed mouth-bow shaped by oral cavity harmonics.' },
      { name: 'Moropa', family: 'drum', sound: 'drum', tuning: 'Initiation Cadence', description: 'Conical wooden drum played during Bogwera and Bojale ceremonies.' },
      { name: 'Phala', family: 'horn', sound: 'wind', tuning: 'Signal Fundamental', description: 'Antelope horn trumpet used for royal assemblies and celebrations.' }
    ]
  },
  {
    id: 5, name: 'Burkina Faso', region: 'West Africa', flagColors: ['#EF2B2D', '#009E49', '#FCD116'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Balafon Sambla', family: 'xylophone', sound: 'mallet', tuning: 'Pentatonic Surrogate', description: 'Gourd-resonated xylophone capable of encoding spoken Sambla tone language.' },
      { name: 'Bendré', family: 'drum', sound: 'drum', tuning: 'Mossi Royal', description: 'Large spherical calabash drum central to Mossi court praise.' },
      { name: 'Kundé', family: 'lute', sound: 'pluck', tuning: 'Pentatonic Plucked', description: 'Three-stringed resonator lute played by Mossi griots.' },
      { name: 'Wiire', family: 'flute', sound: 'wind', tuning: 'Lobi Pentatonic', description: 'Notched bamboo flute played in Lobi funeral and harvest rites.' },
      { name: 'Dundunba', family: 'drum', sound: 'drum', tuning: 'Deep Bass', description: 'Double-headed cylindrical bass drum played with curved sticks.' }
    ]
  },
  {
    id: 6, name: 'Burundi', region: 'East Africa', flagColors: ['#CE1126', '#1EB53A', '#FFFFFF'], flagLayout: 'cross',
    instruments: [
      { name: 'Inanga', family: 'lyre', sound: 'pluck', tuning: 'Whispered Trough', description: 'Eight-stringed carved trough zither accompanying whispered epic poetry.' },
      { name: 'Karyenda', family: 'drum', sound: 'drum', tuning: 'Royal Sacred', description: 'Sacred royal drum symbolizing sovereignty in Burundian heritage.' },
      { name: 'Inkiranya', family: 'drum', sound: 'drum', tuning: 'Lead Master', description: 'Central lead drum directing the semicircle of Abatimbo drummers.' },
      { name: 'Umuduri', family: 'bow', sound: 'bow', tuning: 'Gourd Resonated', description: 'Single-string musical bow struck with a light reed stick.' },
      { name: 'Umwironge', family: 'flute', sound: 'wind', tuning: 'Pastoral Reed', description: 'End-blown pastoral flute played by cattle herders at dusk.' }
    ]
  },
  {
    id: 7, name: 'Cabo Verde', region: 'West Africa', flagColors: ['#003893', '#FFFFFF', '#CF2027'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Cavaquinho Crioulo', family: 'lute', sound: 'pluck', tuning: 'Coladeira Strumming', description: 'Small four-stringed lute driving upbeat Coladeira rhythms.' },
      { name: 'Violão de Morna', family: 'lute', sound: 'pluck', tuning: 'Minor Expressive', description: 'Acoustic six-string guitar voicing the soulful Morna tradition.' },
      { name: 'Cimboa', family: 'fiddle', sound: 'bow', tuning: 'Santiago Single-String', description: 'Calabash-bodied single-string fiddle from Santiago Island.' },
      { name: 'Batuque Tchabeta', family: 'drum', sound: 'drum', tuning: 'Polyrhythmic Pulse', description: 'Rolled-cloth percussion cushion beaten in call-and-response circles.' },
      { name: 'Ferrinho', family: 'slitdrum', sound: 'mallet', tuning: 'Metallic Timekeeper', description: 'Scraped iron bar providing crisp syncopated Funaná drive.' }
    ]
  },
  {
    id: 8, name: 'Cameroon', region: 'Central Africa', flagColors: ['#007A5E', '#CE1126', '#FCD116'], flagLayout: 'vertical',
    instruments: [
      { name: 'Mvet', family: 'harp', sound: 'pluck', tuning: 'Beti Epic Modal', description: 'Stick-zither with four calabash resonators used by Beti-Fang bards.' },
      { name: 'Nkul', family: 'slitdrum', sound: 'mallet', tuning: 'Two-Tone Telegraphic', description: 'Hollowed padauk log slit drum transmitting tonal messages across valleys.' },
      { name: 'Mendzan', family: 'xylophone', sound: 'mallet', tuning: 'Heptatonic Ensemble', description: 'Gourd-amplified xylophone played in multi-part Ewondo orchestras.' },
      { name: 'Nkuu', family: 'drum', sound: 'drum', tuning: 'Grassfields Royal', description: 'Carved wooden royal drum from the Bamileke Grassfields.' },
      { name: 'Kakaki Cameroon', family: 'horn', sound: 'wind', tuning: 'Sultanate Fanfare', description: 'Elongated metal ceremonial trumpet of northern Lamidats.' }
    ]
  },
  {
    id: 9, name: 'Central African Republic', region: 'Central Africa', flagColors: ['#003082', '#FFFFFF', '#289728', '#FFCE00', '#D21034'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Kundi', family: 'harp', sound: 'pluck', tuning: 'Nzakara Pentatonic', description: 'Arched five-string harp with carved anthropomorphic neck.' },
      { name: 'Manza', family: 'xylophone', sound: 'mallet', tuning: 'Banda Pentatonic', description: 'Gourd-resonated xylophone central to Banda-Linda court music.' },
      { name: 'Lingá', family: 'slitdrum', sound: 'mallet', tuning: 'Zoomorphic Slit', description: 'Buffalo-shaped wooden slit drum carved from solid hardwood.' },
      { name: 'Mbi', family: 'lamellophone', sound: 'lamella', tuning: 'Forest Polyphony', description: 'Rattan-keyed lamellophone played by Aka forest musicians.' },
      { name: 'Ongo', family: 'horn', sound: 'wind', tuning: 'Hocket Ensemble', description: 'Wooden trumpet played in interlocking hocket ensembles.' }
    ]
  },
  {
    id: 10, name: 'Chad', region: 'Central Africa', flagColors: ['#002664', '#FECB00', '#C60C30'], flagLayout: 'vertical',
    instruments: [
      { name: 'Kinde', family: 'harp', sound: 'pluck', tuning: 'Kanembu Pentatonic', description: 'Five-stringed arched harp played in the Lake Chad basin.' },
      { name: 'Ganga', family: 'drum', sound: 'drum', tuning: 'Double-Headed', description: 'Snared cylindrical drum used in royal processions and festivities.' },
      { name: 'Algaita', family: 'horn', sound: 'wind', tuning: 'Double-Reed Shawm', description: 'Conical double-reed oboe with piercing royal fanfare timbre.' },
      { name: 'Kundung', family: 'xylophone', sound: 'mallet', tuning: 'Sara Pentatonic', description: 'Calabash-resonated xylophone of southern Sara communities.' },
      { name: 'Huwaya', family: 'fiddle', sound: 'bow', tuning: 'Sahelian Bowed', description: 'Lizard-skin resonator fiddle bowed with horsehair.' }
    ]
  },
  {
    id: 11, name: 'Comoros', region: 'East Africa', flagColors: ['#FFD100', '#FFFFFF', '#CE1126', '#3A75C4'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Gabusi', family: 'lute', sound: 'pluck', tuning: 'Swahili-Arab Maqam', description: 'Pear-shaped fretless plucked lute carved from a single block of wood.' },
      { name: 'Ndzendze', family: 'lute', sound: 'pluck', tuning: 'Box Zither', description: 'Long stick zither with a coconut or gourd resonator.' },
      { name: 'Tari', family: 'drum', sound: 'drum', tuning: 'Frame Cadence', description: 'Shallow goatskin frame drum played in Twarab and Maulida.' },
      { name: 'Msumari', family: 'flute', sound: 'wind', tuning: 'Island Reed', description: 'End-blown bamboo flute accompanying wedding dances.' },
      { name: 'Msondo Comoros', family: 'drum', sound: 'drum', tuning: 'Tall Pegged', description: 'Standing wooden goblet drum anchoring festive Ngoma.' }
    ]
  },
  {
    id: 12, name: 'Congo (Republic)', region: 'Central Africa', flagColors: ['#009543', '#FBDE4A', '#DC241F'], flagLayout: 'diagonal',
    instruments: [
      { name: 'Nsambi', family: 'harp', sound: 'pluck', tuning: 'Kongo Pluriarc', description: 'Five-necked bow-lute prized across the historic Kongo kingdom.' },
      { name: 'Ngoma Kongo', family: 'drum', sound: 'drum', tuning: 'Carved Relief', description: 'Tall footed drum adorned with geometric Kongo carvings.' },
      { name: 'Sanza Teke', family: 'lamellophone', sound: 'lamella', tuning: 'Bateke Modal', description: 'Iron-tongued lamellophone on a bell-shaped wooden box.' },
      { name: 'Lokole', family: 'slitdrum', sound: 'mallet', tuning: 'Riverine Signal', description: 'Trapezoidal slit drum used along the Congo River.' },
      { name: 'Mpungi', family: 'horn', sound: 'wind', tuning: 'Royal Ivory-Style', description: 'Side-blown ceremonial trumpet played in royal ensembles.' }
    ]
  },
  {
    id: 13, name: 'Côte d’Ivoire', region: 'West Africa', flagColors: ['#F77F00', '#FFFFFF', '#009E60'], flagLayout: 'vertical',
    instruments: [
      { name: 'Balafon Senufo', family: 'xylophone', sound: 'mallet', tuning: 'Pentatonic', description: 'Large 21-key Senufo xylophone played during Poro ceremonies.' },
      { name: 'Dozo Ngoni', family: 'harp', sound: 'pluck', tuning: 'Hunter Pentatonic', description: 'Six-stringed calabash harp-lute of traditional Dozo hunters.' },
      { name: 'Djébé', family: 'drum', sound: 'drum', tuning: 'Goblet Slap/Bass', description: 'Carved hardwood goblet drum with rope-tuned goatskin.' },
      { name: 'Attoungblan', family: 'drum', sound: 'drum', tuning: 'Akan Talking Pair', description: 'Paired male-and-female talking drums of Baoulé and Agni courts.' },
      { name: 'Bolon', family: 'harp', sound: 'pluck', tuning: 'Arched Bass Harp', description: 'Three-stringed arched calabash harp providing resonant bass lines.' }
    ]
  },
  {
    id: 14, name: 'DR Congo', region: 'Central Africa', flagColors: ['#007FFF', '#F7D618', '#CE1021'], flagLayout: 'diagonal',
    instruments: [
      { name: 'Likembe', family: 'lamellophone', sound: 'lamella', tuning: 'Equi-Heptatonic', description: 'Box-resonated metal lamellophone that shaped Congolese Rumba.' },
      { name: 'Kundi Azande', family: 'harp', sound: 'pluck', tuning: 'Pentatonic', description: 'Five-stringed arched harp from northeastern Uele.' },
      { name: 'Ekonda Slit Drum', family: 'slitdrum', sound: 'mallet', tuning: 'Two-Pitch Speech', description: 'Massive hollowed hardwood drum played with rubber-tipped mallets.' },
      { name: 'Madimba', family: 'xylophone', sound: 'mallet', tuning: 'Luba Heptatonic', description: 'Gourd-resonated xylophone of Kasai and Katanga.' },
      { name: 'Ndungu', family: 'drum', sound: 'drum', tuning: 'Ceremonial Tall', description: 'Elongated single-headed drum played at royal investitures.' }
    ]
  },
  {
    id: 15, name: 'Djibouti', region: 'East Africa', flagColors: ['#6AB2E7', '#12AD2B', '#FFFFFF', '#D7141A'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Tanbura', family: 'lyre', sound: 'pluck', tuning: 'Red Sea Pentatonic', description: 'Six-stringed bowl lyre connecting Horn of Africa and Red Sea traditions.' },
      { name: 'Oud Djiboutien', family: 'lute', sound: 'pluck', tuning: 'Rast & Bayati', description: 'Short-necked pear-shaped lute used in Somali and Afar urban song.' },
      { name: 'Durbaan', family: 'drum', sound: 'drum', tuning: 'Double-Headed', description: 'Wooden barrel drum played at coastal weddings and Zeila dances.' },
      { name: 'Siinley Flute', family: 'flute', sound: 'wind', tuning: 'Pastoral Reed', description: 'End-blown reed flute accompanying traditional Afar and Somali poetry.' },
      { name: 'Mirwas', family: 'drum', sound: 'drum', tuning: 'Sharp Crisp', description: 'Compact double-headed hand drum providing brisk syncopation.' }
    ]
  },
  {
    id: 16, name: 'Egypt', region: 'North Africa', flagColors: ['#CE1126', '#FFFFFF', '#000000'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Simsimiyya', family: 'lyre', sound: 'pluck', tuning: 'Suez Pentatonic', description: 'Five-stringed bowl lyre of Port Said, Ismailia, and Suez.' },
      { name: 'Ney', family: 'flute', sound: 'wind', tuning: 'Maqam Rim-Blown', description: 'End-blown reed flute spanning three millennia of Nile music.' },
      { name: 'Oud Misri', family: 'lute', sound: 'pluck', tuning: 'Quarter-Tone Maqam', description: 'Eleven-string fretless lute anchoring classical Takht ensembles.' },
      { name: 'Rababa Saidi', family: 'fiddle', sound: 'bow', tuning: 'Upper Egypt Epic', description: 'Coconut-resonated spike fiddle used to sing the Hilali epic.' },
      { name: 'Tabla Baladi', family: 'drum', sound: 'drum', tuning: 'Doum & Tek', description: 'Hourglass goblet drum driving Saidi and urban rhythms.' }
    ]
  },
  {
    id: 17, name: 'Equatorial Guinea', region: 'Central Africa', flagColors: ['#3E9A00', '#FFFFFF', '#E32118', '#0073CE'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Mvet Fang', family: 'harp', sound: 'pluck', tuning: 'Heroic Cycle', description: 'Raffia-strung stick zither with gourd resonators used by Fang storytellers.' },
      { name: 'Mendjang', family: 'xylophone', sound: 'mallet', tuning: 'Pentatonic', description: 'Portable gourd xylophone played in multi-player ensembles.' },
      { name: 'Nku', family: 'slitdrum', sound: 'mallet', tuning: 'Signal Dual-Tone', description: 'Carved wooden slit drum sounding community announcements.' },
      { name: 'Tam-Tam Bubi', family: 'drum', sound: 'drum', tuning: 'Bioko Island', description: 'Carved hardwood drum of Bioko Island rituals.' },
      { name: 'Sanza Fang', family: 'lamellophone', sound: 'lamella', tuning: 'Intimate Modal', description: 'Bamboo-tongued lamellophone played during evening gatherings.' }
    ]
  },
  {
    id: 18, name: 'Eritrea', region: 'East Africa', flagColors: ['#12AD2B', '#EA0437', '#4189DD', '#FFC726'], flagLayout: 'diagonal',
    instruments: [
      { name: 'Krar', family: 'lyre', sound: 'pluck', tuning: 'Tizita & Ambassel', description: 'Five- or six-stringed bowl lyre central to Tigrinya and Tigre song.' },
      { name: 'Masinko', family: 'fiddle', sound: 'bow', tuning: 'Single-String', description: 'Diamond-shaped single-string fiddle bowed by Azmari poet-musicians.' },
      { name: 'Kebero', family: 'drum', sound: 'drum', tuning: 'Liturgical & Festive', description: 'Conical double-headed drum used in sacred and celebratory music.' },
      { name: 'Washint', family: 'flute', sound: 'wind', tuning: 'Four-Hole Bamboo', description: 'End-blown bamboo flute played across the Eritrean highlands.' },
      { name: 'Shambuko', family: 'flute', sound: 'wind', tuning: 'Lowland Reed', description: 'Long reed pipe played in Gash-Barka pastoral traditions.' }
    ]
  },
  {
    id: 19, name: 'Eswatini', region: 'Southern Africa', flagColors: ['#3E5EB9', '#FFD900', '#B10C0C'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Makhoyane', family: 'bow', sound: 'bow', tuning: 'Swazi Overtones', description: 'Calabash-resonated braced musical bow played by young women.' },
      { name: 'Ligubhu', family: 'bow', sound: 'bow', tuning: 'Unbraced Harmonic', description: 'Large unbraced gourd bow accompanying traditional Swazi praise songs.' },
      { name: 'Sitolotolo', family: 'lamellophone', sound: 'lamella', tuning: 'Mouth-Resonated', description: 'Forged iron jaw-harp shaped by oral resonance.' },
      { name: 'Ingungu', family: 'drum', sound: 'drum', tuning: 'Ceremonial Bass', description: 'Hide-covered wooden drum sounding at national cultural ceremonies.' },
      { name: 'Impalampala', family: 'horn', sound: 'wind', tuning: 'Kudu Horn', description: 'Spiral kudu horn blown to summon regiments during Incwala.' }
    ]
  },
  {
    id: 20, name: 'Ethiopia', region: 'East Africa', flagColors: ['#078930', '#FCDD09', '#DA121A'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Begena', family: 'lyre', sound: 'pluck', tuning: 'Ten-String Buzzing', description: 'Large ten-stringed meditative box lyre with leather buzzing bridges.' },
      { name: 'Krar', family: 'lyre', sound: 'pluck', tuning: 'Anchihoye & Bati', description: 'Six-stringed secular lyre tuned to Ethiopia’s four classic qenet modes.' },
      { name: 'Masinko', family: 'fiddle', sound: 'bow', tuning: 'Expressive Slide', description: 'Single-stringed horsehair fiddle of highland Azmari troubadours.' },
      { name: 'Washint', family: 'flute', sound: 'wind', tuning: 'Pentatonic Bamboo', description: 'End-blown bamboo flute weaving intricate melodic ornaments.' },
      { name: 'Kebero', family: 'drum', sound: 'drum', tuning: 'Sacred Double-Head', description: 'Large conical drum anchoring Ethiopian Orthodox liturgical chant.' }
    ]
  },
  {
    id: 21, name: 'Gabon', region: 'Central Africa', flagColors: ['#009E60', '#FCD116', '#3A75C4'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Ngombi', family: 'harp', sound: 'pluck', tuning: 'Bwiti Eight-String', description: 'Eight-stringed arched harp sacred to Mitsogo and Fang Bwiti traditions.' },
      { name: 'Obaka', family: 'slitdrum', sound: 'mallet', tuning: 'Bamboo Percussion', description: 'Resonant bamboo beam struck with paired sticks in rhythmic ostinatos.' },
      { name: 'Mongongo', family: 'bow', sound: 'bow', tuning: 'Mouth-Bow', description: 'Flexible wooden mouth-bow played in forest storytelling.' },
      { name: 'Ndjimba', family: 'xylophone', sound: 'mallet', tuning: 'Pentatonic', description: 'Hardwood-keyed xylophone over calabash resonators.' },
      { name: 'Mvet Oyem', family: 'harp', sound: 'pluck', tuning: 'Northern Fang', description: 'Three-calabash stick zither used for epic genealogical recitals.' }
    ]
  },
  {
    id: 22, name: 'Gambia', region: 'West Africa', flagColors: ['#CE1126', '#0C1C8C', '#3A7728', '#FFFFFF'], flagLayout: 'horizontal',
    instruments: [
      { name: '21-String Kora', family: 'harp', sound: 'pluck', tuning: 'Tomora & Hardino', description: 'Calabash bridge-harp played by Mandinka Jali hereditary historians.' },
      { name: 'Balafon Mandinka', family: 'xylophone', sound: 'mallet', tuning: 'Equi-Heptatonic', description: 'Rosewood-keyed xylophone with spider-silk mirliton resonators.' },
      { name: 'Sabar Gambian', family: 'drum', sound: 'drum', tuning: 'Stick & Hand', description: 'Pegged Wolof drum played with one bare hand and one thin stick.' },
      { name: 'Xalam', family: 'lute', sound: 'pluck', tuning: 'Five-String Plucked', description: 'Boat-shaped plucked lute with skin soundboard.' },
      { name: 'Tama', family: 'drum', sound: 'drum', tuning: 'Pitch-Bending', description: 'Underarm pressure hourglass drum mimicking Wolof speech tones.' }
    ]
  },
  {
    id: 23, name: 'Ghana', region: 'West Africa', flagColors: ['#CE1126', '#FCD116', '#006B3F'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Fontomfrom', family: 'drum', sound: 'drum', tuning: 'Asante Royal', description: 'Monumental Asante state drums played with curved wooden sticks.' },
      { name: 'Atumpan', family: 'drum', sound: 'drum', tuning: 'Akan Talking Pair', description: 'Paired goblet talking drums reciting proverbs and royal history.' },
      { name: 'Seperewa', family: 'harp', sound: 'pluck', tuning: 'Akan Harp-Lute', description: 'Six- to fourteen-stringed Akan harp-lute predating palm-wine guitar.' },
      { name: 'Gyil', family: 'xylophone', sound: 'mallet', tuning: 'Dagara Pentatonic', description: 'Fourteen-key gourd xylophone of the Dagara and Lobi peoples.' },
      { name: 'Goje Dagomba', family: 'fiddle', sound: 'bow', tuning: 'Northern Bowed', description: 'Single-stringed calabash fiddle from Tamale and Dagbon.' }
    ]
  },
  {
    id: 24, name: 'Guinea', region: 'West Africa', flagColors: ['#CE1126', '#FCD116', '#009460'], flagLayout: 'vertical',
    instruments: [
      { name: 'Sosso Bala', family: 'xylophone', sound: 'mallet', tuning: 'Sacred Heptatonic', description: 'Historic Mandé balafon lineage preserved in Niagassola.' },
      { name: 'Djembe Kouroussa', family: 'drum', sound: 'drum', tuning: 'High-Tension Malinké', description: 'Carved lenke-wood goblet drum from the Hamana heartland.' },
      { name: 'Dundun', family: 'drum', sound: 'drum', tuning: 'Kenkeni / Sangban / Dununba', description: 'Trio of cylindrical bass drums with top-mounted iron bells.' },
      { name: 'Kora Fouta', family: 'harp', sound: 'pluck', tuning: 'Sauta Modal', description: 'Twenty-one-string calabash harp-lute of Upper Guinea.' },
      { name: 'Tambin', family: 'flute', sound: 'wind', tuning: 'Fula Overblown', description: 'Three-hole Fula transverse flute with expressive vocalized breath.' }
    ]
  },
  {
    id: 25, name: 'Guinea-Bissau', region: 'West Africa', flagColors: ['#CE1126', '#FCD116', '#009E49'], flagLayout: 'vertical',
    instruments: [
      { name: 'Tina', family: 'drum', sound: 'drum', tuning: 'Water-Calabash', description: 'Inverted calabash floating in water, struck in Gumbe ensembles.' },
      { name: 'Bombolom', family: 'slitdrum', sound: 'mallet', tuning: 'Hollow Log', description: 'Large hollowed tree-trunk slit drum used for community signaling.' },
      { name: 'Kora Bissau', family: 'harp', sound: 'pluck', tuning: 'Gabú Mandinka', description: 'Twenty-one-string harp-lute rooted in the historic Gabú kingdom.' },
      { name: 'Sikó', family: 'drum', sound: 'drum', tuning: 'Square Frame', description: 'Square goatskin frame drum central to Creole Gumbe music.' },
      { name: 'Balafon Bijagó', family: 'xylophone', sound: 'mallet', tuning: 'Archipelago Modal', description: 'Island xylophone accompanying Bijagó age-grade dances.' }
    ]
  },
  {
    id: 26, name: 'Kenya', region: 'East Africa', flagColors: ['#000000', '#BB0000', '#006600', '#FFFFFF'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Nyatiti', family: 'lyre', sound: 'pluck', tuning: 'Luo Pentatonic', description: 'Eight-stringed bowl lyre of the Luo people of the Lake Victoria basin.' },
      { name: 'Obokano', family: 'lyre', sound: 'pluck', tuning: 'Gusii Deep Bass', description: 'Large eight-stringed bass lyre of the Abagusii highlands.' },
      { name: 'Orutu', family: 'fiddle', sound: 'bow', tuning: 'Single-String', description: 'Single-stringed bowed tube fiddle with vivid melodic agility.' },
      { name: 'Isukuti', family: 'drum', sound: 'drum', tuning: 'Luhya Polyrhythm', description: 'Set of three graduated conical drums of the Luhya community.' },
      { name: 'Chivoti', family: 'flute', sound: 'wind', tuning: 'Mijikenda Coastal', description: 'Six-hole bamboo transverse flute of the Kenyan coast.' }
    ]
  },
  {
    id: 27, name: 'Lesotho', region: 'Southern Africa', flagColors: ['#00209F', '#FFFFFF', '#009543'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Lesiba', family: 'bow', sound: 'wind', tuning: 'Breath-Blown Quill', description: 'Unique breath-vibrated quill-and-string wind-bow of Basotho herders.' },
      { name: 'Thomo', family: 'bow', sound: 'bow', tuning: 'Calabash Resonated', description: 'Gourd-resonated braced musical bow played by Basotho women.' },
      { name: 'Mamokhorong', family: 'fiddle', sound: 'bow', tuning: 'Tin-Can Resonator', description: 'Single-stringed bowed fiddle accompanying Famo and praise poetry.' },
      { name: 'Moropa Basotho', family: 'drum', sound: 'drum', tuning: 'Ceremonial Clay/Wood', description: 'Single-headed drum beaten during girls’ initiation schools.' },
      { name: 'Lekolulo', family: 'flute', sound: 'wind', tuning: 'Reed Shepherd Pipe', description: 'End-blown reed flute played across the Maloti mountains.' }
    ]
  },
  {
    id: 28, name: 'Liberia', region: 'West Africa', flagColors: ['#BF0A30', '#FFFFFF', '#002868'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Konkoma', family: 'lamellophone', sound: 'lamella', tuning: 'Bass Box', description: 'Large box-resonated lamellophone anchoring coastal palm-wine ensembles.' },
      { name: 'Bala Kpelle', family: 'xylophone', sound: 'mallet', tuning: 'Kpelle Pentatonic', description: 'Free-key log xylophone played by two musicians facing each other.' },
      { name: 'Sangar', family: 'drum', sound: 'drum', tuning: 'Goblet Carved', description: 'Footed wooden goblet drum played at Poro and Sande gatherings.' },
      { name: 'Gbegbetele', family: 'bow', sound: 'bow', tuning: 'Multiple-Bow', description: 'Three-stringed bow-harp played by Kpelle storytellers.' },
      { name: 'Keli', family: 'slitdrum', sound: 'mallet', tuning: 'Two-Tone Log', description: 'Hardwood slit drum coordinating communal farm work.' }
    ]
  },
  {
    id: 29, name: 'Libya', region: 'North Africa', flagColors: ['#E70013', '#000000', '#239E46'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Zukra', family: 'horn', sound: 'wind', tuning: 'Double-Pipe Reed', description: 'Double-chantered bagpipe with horn bells central to Libyan festivities.' },
      { name: 'Magruna', family: 'flute', sound: 'wind', tuning: 'Twin Cane Reed', description: 'Double-pipe cane clarinet with single beating reeds.' },
      { name: 'Darbuka', family: 'drum', sound: 'drum', tuning: 'Clay Goblet', description: 'Ceramic goblet drum driving Malouf and coastal rhythms.' },
      { name: 'Oud Tarabulsi', family: 'lute', sound: 'pluck', tuning: 'Andalusi-Libyan', description: 'Fretless wooden lute preserving Tripolitanian Malouf suites.' },
      { name: 'Bandir Fezzan', family: 'drum', sound: 'drum', tuning: 'Oasis Frame', description: 'Large goatskin frame drum played in southern oasis gatherings.' }
    ]
  },
  {
    id: 30, name: 'Madagascar', region: 'East Africa', flagColors: ['#FFFFFF', '#FC3D32', '#007E3A'], flagLayout: 'vertical',
    instruments: [
      { name: 'Valiha', family: 'harp', sound: 'pluck', tuning: 'Tubular Bamboo', description: 'National tubular bamboo zither with strings raised from its own bark.' },
      { name: 'Marovany', family: 'harp', sound: 'pluck', tuning: 'Double-Sided Box', description: 'Rectangular wooden box zither played in ceremonial Tromba rites.' },
      { name: 'Kabosy', family: 'lute', sound: 'pluck', tuning: 'Open-Chord Fretted', description: 'Four- to six-stringed rectangular lute with partial frets.' },
      { name: 'Jejo Voatavo', family: 'bow', sound: 'bow', tuning: 'Calabash Stick-Zither', description: 'Gourd-resonated stick zither with braided frets.' },
      { name: 'Hazolahy', family: 'drum', sound: 'drum', tuning: 'Sacred Hardwood', description: 'Double-headed barrel drum carved from sacred hardwood.' }
    ]
  },
  {
    id: 31, name: 'Malawi', region: 'Southern Africa', flagColors: ['#000000', '#CE1126', '#339E35'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Bangwe', family: 'harp', sound: 'pluck', tuning: 'Seven-String Board', description: 'Seven-stringed board zither placed inside a gourd resonator.' },
      { name: 'Ulimba', family: 'xylophone', sound: 'mallet', tuning: 'Sena Gourd', description: 'Large gourd-resonated xylophone from the Lower Shire Valley.' },
      { name: 'Sansi', family: 'lamellophone', sound: 'lamella', tuning: 'Chewa Modal', description: 'Iron-keyed thumb piano played across central Malawi.' },
      { name: 'Mambilira', family: 'xylophone', sound: 'mallet', tuning: 'Log Xylophone', description: 'Banana-stem supported log xylophone played in pairs.' },
      { name: 'Gule Wamkulu Drum', family: 'drum', sound: 'drum', tuning: 'Chewa Sacred', description: 'Set of tall pegged drums accompanying Nyau masquerades.' }
    ]
  },
  {
    id: 32, name: 'Mali', region: 'West Africa', flagColors: ['#14B53A', '#FCD116', '#CE1126'], flagLayout: 'vertical',
    instruments: [
      { name: 'Kora', family: 'harp', sound: 'pluck', tuning: 'Sawaba & Tomora', description: 'Twenty-one-string calabash harp-lute of Mandé Jeliya.' },
      { name: 'Ngoni', family: 'lute', sound: 'pluck', tuning: 'Bambara Pentatonic', description: 'Boat-shaped skin-topped lute and ancestor of the banjo.' },
      { name: 'Lenke Djembe', family: 'drum', sound: 'drum', tuning: 'Bamako Goblet', description: 'Hand-carved hardwood goblet drum tuned with braided tension ropes.' },
      { name: 'Balafon', family: 'xylophone', sound: 'mallet', tuning: 'Pentatonic / Heptatonic', description: 'Fire-dried rosewood keys suspended over calabash resonators.' },
      { name: 'Kamale Ngoni', family: 'harp', sound: 'pluck', tuning: 'Wassoulou Youth', description: 'Eight- to twelve-stringed calabash harp-lute of Wassoulou.' }
    ]
  },
  {
    id: 33, name: 'Mauritania', region: 'North Africa', flagColors: ['#006233', '#FFC400', '#D01C1F'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Ardin', family: 'harp', sound: 'pluck', tuning: 'Moorish Griotte', description: 'Eleven- to fourteen-stringed calabash harp played exclusively by Iggawin women.' },
      { name: 'Tidinit', family: 'lute', sound: 'pluck', tuning: 'Fretless Four-String', description: 'Four-stringed wooden lute played by male Iggawin bards.' },
      { name: 'Tbal', family: 'drum', sound: 'drum', tuning: 'Kettledrum', description: 'Large hemisphere kettledrum played at desert assemblies.' },
      { name: 'Nifara', family: 'flute', sound: 'wind', tuning: 'Saharan Reed', description: 'End-blown reed flute with warm breathy harmonics.' },
      { name: 'Daghumma', family: 'slitdrum', sound: 'mallet', tuning: 'Gourd Percussion', description: 'Open-ended calabash struck for crisp rhythmic accompaniment.' }
    ]
  },
  {
    id: 34, name: 'Mauritius', region: 'East Africa', flagColors: ['#EA2839', '#1A206D', '#FFD500', '#00A551'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Ravanne', family: 'drum', sound: 'drum', tuning: 'Fire-Tuned Frame', description: 'Large goatskin frame drum warmed over fire before Sega performances.' },
      { name: 'Maravanne', family: 'slitdrum', sound: 'mallet', tuning: 'Sugarcane Rattle', description: 'Flat wooden box filled with seeds producing continuous Sega shimmer.' },
      { name: 'Triangle Mauricien', family: 'slitdrum', sound: 'mallet', tuning: 'High Metallic', description: 'Forged steel triangle cutting cleanly above the Ravanne pulse.' },
      { name: 'Bobre', family: 'bow', sound: 'bow', tuning: 'Calabash Bow', description: 'Single-string musical bow linking Sega to East African heritage.' },
      { name: 'Dholak Mauricien', family: 'drum', sound: 'drum', tuning: 'Bhojpuri Geet-Gawai', description: 'Double-headed barrel drum central to Geet-Gawai ceremonies.' }
    ]
  },
  {
    id: 35, name: 'Morocco', region: 'North Africa', flagColors: ['#C1272D', '#006233'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Sintir (Guembri)', family: 'lute', sound: 'pluck', tuning: 'Gnawa Bass', description: 'Three-stringed camel-skin bass lute played by Gnawa Maâlems.' },
      { name: 'Ribab Soussi', family: 'fiddle', sound: 'bow', tuning: 'Amazigh Single-String', description: 'Single-stringed bowed fiddle of Rways poet-musicians.' },
      { name: 'Lotar', family: 'lute', sound: 'pluck', tuning: 'Middle Atlas', description: 'Four-stringed pear-shaped lute of Amazigh Atlas ensembles.' },
      { name: 'Taarija', family: 'drum', sound: 'drum', tuning: 'Terracotta Goblet', description: 'Painted clay hand drum used in Malhun and Dakka Marrakchia.' },
      { name: 'Ghaita', family: 'horn', sound: 'wind', tuning: 'Double-Reed Shawm', description: 'Piercing wooden shawm played with circular breathing at festivals.' }
    ]
  },
  {
    id: 36, name: 'Mozambique', region: 'Southern Africa', flagColors: ['#007168', '#000000', '#FCE100', '#D21034'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Timbila', family: 'xylophone', sound: 'mallet', tuning: 'Chopi Orchestral', description: 'Orchestral mwenje-wood xylophones of the Chopi people of Inhambane.' },
      { name: 'Mbira Nyunga-Nyunga', family: 'lamellophone', sound: 'lamella', tuning: 'Tete Fifteen-Key', description: 'Fifteen-key lamellophone from Tete province.' },
      { name: 'Xitende', family: 'bow', sound: 'bow', tuning: 'Braced Gourd Bow', description: 'Large braced musical bow played in southern Mozambique.' },
      { name: 'N’goma Makonde', family: 'drum', sound: 'drum', tuning: 'Mapiko Mask', description: 'Carved wooden drum accompanying northern Mapiko masquerades.' },
      { name: 'Lipenenga', family: 'horn', sound: 'wind', tuning: 'Gourd Horn', description: 'Composite gourd trumpet blown in ensemble fanfares.' }
    ]
  },
  {
    id: 37, name: 'Namibia', region: 'Southern Africa', flagColors: ['#003580', '#D21034', '#009543', '#FFCE00'], flagLayout: 'diagonal',
    instruments: [
      { name: 'Otjihumba', family: 'harp', sound: 'pluck', tuning: 'Ovahimba Pluriarc', description: 'Five-stringed bow-lute played by Ovahimba musicians.' },
      { name: 'Rugoma', family: 'bow', sound: 'bow', tuning: 'Kavango Mouth-Bow', description: 'Notched wooden musical bow scraped with a reed stick.' },
      { name: 'Kambulumbumba', family: 'bow', sound: 'bow', tuning: 'Gourd-Resonated', description: 'Braced gourd bow played across northern Namibia.' },
      { name: 'Ongoma Ovambo', family: 'drum', sound: 'drum', tuning: 'Tall Goblet', description: 'Elongated hardwood drum used in Efundula celebrations.' },
      { name: 'San Lamellophone', family: 'lamellophone', sound: 'lamella', tuning: 'Kalahari Pentatonic', description: 'Compact iron-keyed lamellophone played around evening fires.' }
    ]
  },
  {
    id: 38, name: 'Niger', region: 'West Africa', flagColors: ['#E05206', '#FFFFFF', '#0DB02B'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Molo', family: 'lute', sound: 'pluck', tuning: 'Songhai-Zarma', description: 'Single- or three-stringed plucked lute of Zarma griots.' },
      { name: 'Goge', family: 'fiddle', sound: 'bow', tuning: 'Hausa Bowed', description: 'Calabash-bodied fiddle with horsehair string used in Bori and praise song.' },
      { name: 'Tendé', family: 'drum', sound: 'drum', tuning: 'Tuareg Mortar Drum', description: 'Goatskin stretched over a wooden grain mortar played by Tuareg women.' },
      { name: 'Kalangu', family: 'drum', sound: 'drum', tuning: 'Hausa Talking', description: 'Double-headed hourglass pressure drum articulating Hausa tonal speech.' },
      { name: 'Kakaki', family: 'horn', sound: 'wind', tuning: 'Zinder Royal', description: 'Three-meter brass royal trumpet of the Sultanate of Damagaram.' }
    ]
  },
  {
    id: 39, name: 'Nigeria', region: 'West Africa', flagColors: ['#008751', '#FFFFFF', '#008751'], flagLayout: 'vertical',
    instruments: [
      { name: 'Dùndún (Iyá ìlù)', family: 'drum', sound: 'drum', tuning: 'Yorùbá Tonal', description: 'Hourglass talking drum capable of gliding across all three Yorùbá speech tones.' },
      { name: 'Ogene', family: 'slitdrum', sound: 'mallet', tuning: 'Igbo Double Bell', description: 'Forged iron double gong anchoring Igbo ceremonial music.' },
      { name: 'Udu', family: 'drum', sound: 'drum', tuning: 'Clay Aerophone', description: 'Side-hole clay vessel drum producing deep liquid bass tones.' },
      { name: 'Goje Hausa', family: 'fiddle', sound: 'bow', tuning: 'Northern Fiddle', description: 'Bowed calabash fiddle central to northern Nigerian griot repertoire.' },
      { name: 'Ekwe', family: 'slitdrum', sound: 'mallet', tuning: 'Carved Hardwood', description: 'Hollowed log slit drum used for town assemblies and masquerades.' }
    ]
  },
  {
    id: 40, name: 'Rwanda', region: 'East Africa', flagColors: ['#00A1DE', '#FAD201', '#20603D'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Inanga', family: 'lyre', sound: 'pluck', tuning: 'Rwandan Pentatonic', description: 'Carved wooden trough zither with eight strings cut from a single strand.' },
      { name: 'Ingoma', family: 'drum', sound: 'drum', tuning: 'Royal Ensemble', description: 'Conical cowhide-covered drums played in synchronized acrobatic troupes.' },
      { name: 'Iningiri', family: 'fiddle', sound: 'bow', tuning: 'Single-String', description: 'Single-stringed bowed fiddle accompanying lyrical storytelling.' },
      { name: 'Umuduri', family: 'bow', sound: 'bow', tuning: 'Calabash Bow', description: 'Single-string musical bow played with a gourd rattle in the right hand.' },
      { name: 'Amakondera', family: 'horn', sound: 'wind', tuning: 'Royal Bamboo/Gourd', description: 'Ensemble of side-blown royal horns played at court ceremonies.' }
    ]
  },
  {
    id: 41, name: 'São Tomé and Príncipe', region: 'Central Africa', flagColors: ['#12AD2B', '#FFCE00', '#D21034', '#000000'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Sucupira Drum', family: 'drum', sound: 'drum', tuning: 'Tchiloli Cadence', description: 'Hardwood-shelled drum driving Tchiloli theatrical processions.' },
      { name: 'Pita Flute', family: 'flute', sound: 'wind', tuning: 'Bamboo Transverse', description: 'Six-hole bamboo flute leading Tchiloli melodies.' },
      { name: 'Canzá', family: 'slitdrum', sound: 'mallet', tuning: 'Notched Bamboo', description: 'Scraped bamboo idiophone providing crisp rhythmic texture.' },
      { name: 'Violão Santomense', family: 'lute', sound: 'pluck', tuning: 'Ússua & Socopé', description: 'Acoustic guitar voicing Ússua and Socopé ballroom traditions.' },
      { name: 'Bombo', family: 'drum', sound: 'drum', tuning: 'Processional Bass', description: 'Deep double-headed bass drum played in island street festivals.' }
    ]
  },
  {
    id: 42, name: 'Senegal', region: 'West Africa', flagColors: ['#00853F', '#FDEF42', '#E31B23'], flagLayout: 'vertical',
    instruments: [
      { name: 'Kora Casamance', family: 'harp', sound: 'pluck', tuning: 'Tomora & Silaba', description: 'Twenty-one-string calabash harp-lute celebrated across Casamance.' },
      { name: 'Sabar (Mbalax)', family: 'drum', sound: 'drum', tuning: 'Wolof High-Tension', description: 'Pegged wooden drum played with hand and galan stick.' },
      { name: 'Xalam', family: 'lute', sound: 'pluck', tuning: 'Five-String Plucked', description: 'Traditional Wolof and Fulani five-string plucked lute.' },
      { name: 'Tama', family: 'drum', sound: 'drum', tuning: 'Speaking Hourglass', description: 'Underarm tension drum famous in both griot praise and Mbalax.' },
      { name: 'Riti', family: 'fiddle', sound: 'bow', tuning: 'Fulani Single-String', description: 'Calabash single-stringed fiddle played by Fulani musicians.' }
    ]
  },
  {
    id: 43, name: 'Seychelles', region: 'East Africa', flagColors: ['#003F87', '#FCD856', '#D62828', '#FFFFFF', '#007A3D'], flagLayout: 'diagonal',
    instruments: [
      { name: 'Moutya Drum', family: 'drum', sound: 'drum', tuning: 'Fire-Tuned Goatskin', description: 'Large flat frame drum heated over a beach bonfire for Moutya dances.' },
      { name: 'Bom', family: 'bow', sound: 'bow', tuning: 'Single-String Bow', description: 'Gourd-resonated musical bow accompanying Moutya and Contredanse.' },
      { name: 'Makalapo', family: 'bow', sound: 'bow', tuning: 'Earth-Bow', description: 'Ground-resonated single-string bow played in traditional gatherings.' },
      { name: 'Zez', family: 'lute', sound: 'pluck', tuning: 'Stick Zither', description: 'Gourd-resonated stick zither sharing lineage with East African zeze.' },
      { name: 'Triyang', family: 'slitdrum', sound: 'mallet', tuning: 'Steel Bell', description: 'Forged iron triangle marking the syncopated pulse of Kanmtole.' }
    ]
  },
  {
    id: 44, name: 'Sierra Leone', region: 'West Africa', flagColors: ['#1EB53A', '#FFFFFF', '#0072C6'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Balangi', family: 'xylophone', sound: 'mallet', tuning: 'Temne & Limba', description: 'Gourd-resonated wooden xylophone central to Sierra Leonean ensembles.' },
      { name: 'Kondingi', family: 'lamellophone', sound: 'lamella', tuning: 'Bass Box', description: 'Large seated bass lamellophone providing rich low-end grooves.' },
      { name: 'Bata Krio', family: 'drum', sound: 'drum', tuning: 'Freetown Gumbe', description: 'Square frame drum on wooden legs anchoring Krio Gumbe music.' },
      { name: 'Sangba', family: 'drum', sound: 'drum', tuning: 'Conical Goblet', description: 'Carved wooden goblet drum played at community celebrations.' },
      { name: 'Kelee', family: 'slitdrum', sound: 'mallet', tuning: 'Mende Log Drum', description: 'Hardwood slit drum used in Mende ceremonial ensembles.' }
    ]
  },
  {
    id: 45, name: 'South Africa', region: 'Southern Africa', flagColors: ['#007749', '#FFB81C', '#DE3831', '#002395', '#FFFFFF', '#000000'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Mbila Mutondo', family: 'xylophone', sound: 'mallet', tuning: 'Venda Heptatonic', description: 'Twenty-one-key mutondo-wood xylophone of Vhavenda court ensembles.' },
      { name: 'Tshihwana', family: 'bow', sound: 'bow', tuning: 'Venda Braced Bow', description: 'Calabash-resonated braced musical bow of Limpopo.' },
      { name: 'Uhadi', family: 'bow', sound: 'bow', tuning: 'Xhosa Overtones', description: 'Large calabash-resonated musical bow of the amaXhosa people.' },
      { name: 'Ngoma Venda', family: 'drum', sound: 'drum', tuning: 'Domba Sacred Bass', description: 'Hemispherical wooden drum central to Venda Tshikona and Domba.' },
      { name: 'Umrhubhe', family: 'bow', sound: 'bow', tuning: 'Mouth-Resonated Friction', description: 'Scraped wooden mouth-bow producing flute-like vocal harmonics.' }
    ]
  },
  {
    id: 46, name: 'South Sudan', region: 'East Africa', flagColors: ['#000000', '#DA121A', '#078930', '#0F47AF', '#FCDD09'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Thom', family: 'lyre', sound: 'pluck', tuning: 'Nuer & Dinka', description: 'Six-stringed bowl lyre accompanying pastoral songs along the White Nile.' },
      { name: 'Kundi Zande', family: 'harp', sound: 'pluck', tuning: 'Western Equatoria', description: 'Five-stringed arched harp with carved human head finial.' },
      { name: 'Lór', family: 'drum', sound: 'drum', tuning: 'Double-Headed', description: 'Wooden barrel drum played in Bari and Lotuko circle dances.' },
      { name: 'Kang', family: 'horn', sound: 'wind', tuning: 'Antelope Horn', description: 'Side-blown horn blown during wrestling and harvest celebrations.' },
      { name: 'Gugu', family: 'slitdrum', sound: 'mallet', tuning: 'Carved Log', description: 'Large wooden slit drum sounding communal rhythms in Equatoria.' }
    ]
  },
  {
    id: 47, name: 'Sudan', region: 'North Africa', flagColors: ['#D21034', '#FFFFFF', '#000000', '#007229'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Kissar', family: 'lyre', sound: 'pluck', tuning: 'Nubian Pentatonic', description: 'Five-stringed Nubian bowl lyre decorated with beads and cowrie shells.' },
      { name: 'Tambour', family: 'lyre', sound: 'pluck', tuning: 'Northern Nile', description: 'Six-stringed lyre central to northern Sudanese Daluka gatherings.' },
      { name: 'Daluka', family: 'drum', sound: 'drum', tuning: 'Clay Goblet', description: 'Decorated clay drum played by women at weddings and celebrations.' },
      { name: 'Oud Sudani', family: 'lute', sound: 'pluck', tuning: 'Pentatonic Haqiba', description: 'Fretless wooden lute adapted to Sudanese pentatonic melodies.' },
      { name: 'Waza', family: 'horn', sound: 'wind', tuning: 'Blue Nile Gourd', description: 'Ensemble of ten graduated gourd trumpets played in hocket.' }
    ]
  },
  {
    id: 48, name: 'Tanzania', region: 'East Africa', flagColors: ['#1EB53A', '#00A3DD', '#000000', '#FCD116'], flagLayout: 'diagonal',
    instruments: [
      { name: 'Zeze', family: 'fiddle', sound: 'bow', tuning: 'Wagogo Bowed', description: 'One- or two-stringed spike fiddle with calabash resonator.' },
      { name: 'Ilomba', family: 'lamellophone', sound: 'lamella', tuning: 'Wagogo Bass', description: 'Large gourd-resonated lamellophone played in Dodoma.' },
      { name: 'Marimba ya Mkono', family: 'lamellophone', sound: 'lamella', tuning: 'Zaramo Pentatonic', description: 'Hand-held iron-tongued lamellophone of coastal Tanzania.' },
      { name: 'Msondo', family: 'drum', sound: 'drum', tuning: 'Tall Swahili', description: 'Standing carved wooden drum anchoring coastal Ngoma dances.' },
      { name: 'Filimbi', family: 'flute', sound: 'wind', tuning: 'Bamboo Transverse', description: 'Six-hole bamboo flute accompanying Chakacha and Beni.' }
    ]
  },
  {
    id: 49, name: 'Togo', region: 'West Africa', flagColors: ['#006A4E', '#FFCE00', '#D21034', '#FFFFFF'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Atsiagbekor Drum', family: 'drum', sound: 'drum', tuning: 'Ewe Ensemble', description: 'Barrel-shaped hardwood drum lead in Ewe war and social dances.' },
      { name: 'Sogo & Kidi', family: 'drum', sound: 'drum', tuning: 'Supporting Trio', description: 'Closed-bottom supporting drums conversing with the master drum.' },
      { name: 'Gankogui Togo', family: 'slitdrum', sound: 'mallet', tuning: 'Double Iron Bell', description: 'Forged twin bell establishing the rhythmic timeline.' },
      { name: 'Kora Kabye', family: 'harp', sound: 'pluck', tuning: 'Northern Pentatonic', description: 'Calabash harp-lute played in northern Kara traditions.' },
      { name: 'Blekete', family: 'drum', sound: 'drum', tuning: 'Brekete Bass', description: 'Double-headed cylindrical drum with snare cord.' }
    ]
  },
  {
    id: 50, name: 'Tunisia', region: 'North Africa', flagColors: ['#E70013', '#FFFFFF'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Mezoued', family: 'horn', sound: 'wind', tuning: 'Double-Reed Bagpipe', description: 'Goatskin bagpipe with twin cane pipes and cow-horn bells.' },
      { name: 'Oud Arbi', family: 'lute', sound: 'pluck', tuning: 'Tunisian Four-Course', description: 'Four-course Tunisian lute specialized for classical Malouf.' },
      { name: 'Bendir Tunisien', family: 'drum', sound: 'drum', tuning: 'Snared Frame', description: 'Wooden frame drum driving Stambeli and folk dances.' },
      { name: 'Gumbri Stambeli', family: 'lute', sound: 'pluck', tuning: 'Sub-Saharan Bass', description: 'Three-stringed bass lute used in Tunisian Stambeli healing rites.' },
      { name: 'Zukra Tunisien', family: 'horn', sound: 'wind', tuning: 'Festive Shawm', description: 'Conical wooden oboe played with circular breathing at weddings.' }
    ]
  },
  {
    id: 51, name: 'Uganda', region: 'East Africa', flagColors: ['#000000', '#FCDC04', '#D90000'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Endongo', family: 'lyre', sound: 'pluck', tuning: 'Baganda Pentatonic', description: 'Eight-stringed monitor-lizard-skin bowl lyre of the Baganda.' },
      { name: 'Amadinda', family: 'xylophone', sound: 'mallet', tuning: 'Equi-Pentatonic', description: 'Twelve-log royal xylophone played simultaneously by three musicians.' },
      { name: 'Endingidi', family: 'fiddle', sound: 'bow', tuning: 'Single-String Tube', description: 'Single-stringed bowed tube fiddle with bright singing tone.' },
      { name: 'Adungu', family: 'harp', sound: 'pluck', tuning: 'Alur Arched Harp', description: 'Nine-stringed arched harp of the Alur people of West Nile.' },
      { name: 'Engalabi', family: 'drum', sound: 'drum', tuning: 'Long Goblet', description: 'Elongated single-headed drum covered with monitor-lizard skin.' }
    ]
  },
  {
    id: 52, name: 'Zambia', region: 'Southern Africa', flagColors: ['#198A00', '#DE2010', '#000000', '#EF7D00'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Silimba', family: 'xylophone', sound: 'mallet', tuning: 'Lozi Gourd', description: 'Large gourd-resonated xylophone of the Lozi people of Barotseland.' },
      { name: 'Kalimba Lusaka', family: 'lamellophone', sound: 'lamella', tuning: 'Bantu Modal', description: 'Gourd-mounted iron-tongued lamellophone played across Zambia.' },
      { name: 'Budima', family: 'drum', sound: 'drum', tuning: 'Tonga Ceremonial', description: 'Set of graduated wooden drums played during Tonga ceremonies.' },
      { name: 'Nyele', family: 'horn', sound: 'wind', tuning: 'Antelope Horn', description: 'Ensemble of side-blown antelope horns played in interlocking patterns.' },
      { name: 'Babemba Drum', family: 'drum', sound: 'drum', tuning: 'Double-Headed', description: 'Carved hardwood drum anchoring Bemba royal songs.' }
    ]
  },
  {
    id: 53, name: 'Zimbabwe', region: 'Southern Africa', flagColors: ['#006400', '#FFD200', '#D40000', '#000000', '#FFFFFF'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Mbira Dzavadzimu', family: 'lamellophone', sound: 'lamella', tuning: 'Nyamamaropa / Gandanga', description: 'Twenty-two-key sacred Shona lamellophone played inside a deze gourd.' },
      { name: 'Nyunga-Nyunga', family: 'lamellophone', sound: 'lamella', tuning: 'Fifteen-Key', description: 'Fifteen-key mbira standardized for school and ensemble performance.' },
      { name: 'Chipendani', family: 'bow', sound: 'bow', tuning: 'Mouth-Resonated', description: 'Thick-handled braced mouth-bow plucked with index finger.' },
      { name: 'Hosho & Ngoma', family: 'drum', sound: 'drum', tuning: 'Bira Ceremonial', description: 'Tall wooden ngoma drum paired with maraka gourd shakers.' },
      { name: 'Marimba Zimbabwe', family: 'xylophone', sound: 'mallet', tuning: 'Diatonic Ensemble', description: 'Resonated wooden marimba developed in Bulawayo and Harare.' }
    ]
  },
  {
    id: 54, name: 'Sahrawi Republic', region: 'North Africa', flagColors: ['#000000', '#FFFFFF', '#007A3D', '#C4111B'], flagLayout: 'horizontal',
    instruments: [
      { name: 'Tidinit Sahrawi', family: 'lute', sound: 'pluck', tuning: 'Azawan Modal', description: 'Four-stringed fretless wooden lute anchoring Hassaniya Azawan suites.' },
      { name: 'Ardin Sahrawi', family: 'harp', sound: 'pluck', tuning: 'Twelve-String', description: 'Calabash-resonated harp played by Sahrawi women vocalists.' },
      { name: 'Tbal Sahrawi', family: 'drum', sound: 'drum', tuning: 'Desert Kettledrum', description: 'Hide-covered wooden kettledrum played with curved sticks.' },
      { name: 'Nifara Hassaniya', family: 'flute', sound: 'wind', tuning: 'Pentatonic Reed', description: 'End-blown desert reed flute played in nomadic encampments.' },
      { name: 'Gambra', family: 'lute', sound: 'pluck', tuning: 'Bass Plucked', description: 'Deep-voiced skin-covered lute providing rhythmic ostinatos.' }
    ]
  }
];