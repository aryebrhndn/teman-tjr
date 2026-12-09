export interface TemplateAgendaItem {
  start_time: string;
  title: string;
  location?: string;
  notes?: string;
  is_halal_spot?: boolean;
}

export interface TemplateDayDefinition {
  day_number: number;
  title: string;
  city: string;
  notes?: string;
  items: TemplateAgendaItem[];
}

export const ITINERARY_TEMPLATE_7H6M: TemplateDayDefinition[] = [
  {
    day_number: 1,
    title: 'Tiba di Kansai',
    city: 'Osaka / Kyoto',
    items: [
      {
        start_time: '14:00',
        title: 'Mendarat di Kansai International Airport',
        location: 'Kansai International Airport',
        notes: 'Imigrasi pakai QR Visit Japan Web',
      },
      {
        start_time: '16:00',
        title: 'Naik Haruka Express menuju Kyoto/Osaka',
        location: 'Kansai Airport Station',
        notes: 'Aktifkan ICOCA',
      },
      {
        start_time: '18:00',
        title: 'Check-in hotel, istirahat',
        notes: 'Sholat jamak di kamar',
      },
      {
        start_time: '19:30',
        title: 'Cari makan malam di konbini terdekat',
        notes: 'Cek label bahan',
      },
    ],
  },
  {
    day_number: 2,
    title: 'Kyoto klasik',
    city: 'Kyoto',
    items: [
      {
        start_time: '07:30',
        title: 'Sarapan bekal/konbini',
      },
      {
        start_time: '08:30',
        title: 'Fushimi Inari Taisha',
        location: 'Fushimi Ward, Kyoto',
        notes: 'Datang pagi, lebih sepi',
      },
      {
        start_time: '11:30',
        title: 'Kiyomizu-dera & Higashiyama',
        location: 'Higashiyama, Kyoto',
        notes: 'Banyak jalan menanjak',
      },
      {
        start_time: '15:00',
        title: 'Gion & Nishiki Market',
        location: 'Gion / Nakagyo, Kyoto',
        notes: 'Street food halal-friendly terbatas',
      },
      {
        start_time: '18:30',
        title: 'Kembali ke hotel',
      },
    ],
  },
  {
    day_number: 3,
    title: 'Arashiyama & Nara',
    city: 'Kyoto & Nara',
    items: [
      {
        start_time: '08:00',
        title: 'Arashiyama Bamboo Grove',
        location: 'Arashiyama, Kyoto',
        notes: 'Gratis',
      },
      {
        start_time: '12:00',
        title: 'Perjalanan ke Nara',
        notes: 'Kereta Kintetsu',
      },
      {
        start_time: '13:30',
        title: 'Nara Park & Todai-ji',
        location: 'Nara Park, Nara',
        notes: 'Beli shika senbei untuk rusa',
      },
      {
        start_time: '17:30',
        title: 'Kembali ke Osaka',
        location: 'Osaka',
      },
    ],
  },
  {
    day_number: 4,
    title: 'Osaka kota',
    city: 'Osaka',
    items: [
      {
        start_time: '09:00',
        title: 'Osaka Castle',
        location: 'Chuo Ward, Osaka',
        notes: 'Taman luas, banyak spot foto',
      },
      {
        start_time: '13:00',
        title: 'Sholat jamak qasar di mal',
        location: 'Namba City',
        notes: 'Namba City lantai B2F',
        is_halal_spot: true,
      },
      {
        start_time: '13:40',
        title: 'Makan siang',
        location: 'Namba / Dotonbori',
        notes: 'Restoran halal Gyukatsu / ramen no-pork',
        is_halal_spot: true,
      },
      {
        start_time: '16:00',
        title: 'Coffee shop & jalan santai',
      },
      {
        start_time: '19:00',
        title: 'Dotonbori malam hari',
        location: 'Dotonbori, Osaka',
        notes: 'Ramai setelah gelap',
      },
    ],
  },
  {
    day_number: 5,
    title: 'Universal Studios Japan',
    city: 'Osaka',
    items: [
      {
        start_time: '07:30',
        title: 'Berangkat ke USJ',
        location: 'Universal City Station',
        notes: 'Tiket sudah dibeli online',
      },
      {
        start_time: '09:00',
        title: 'Masuk taman',
        location: 'Universal Studios Japan',
        notes: 'Prioritaskan wahana favorit dulu',
      },
      {
        start_time: '12:30',
        title: 'Sholat di prayer room area taman',
        location: 'USJ Prayer Room',
        notes: 'Tanya Guest Services',
        is_halal_spot: true,
      },
      {
        start_time: '20:00',
        title: 'Kembali ke hotel',
      },
    ],
  },
  {
    day_number: 6,
    title: 'Belanja & oleh-oleh',
    city: 'Osaka',
    items: [
      {
        start_time: '10:00',
        title: 'Shinsaibashi & Don Quijote',
        location: 'Shinsaibashi, Osaka',
        notes: 'Simpan struk untuk tax free',
      },
      {
        start_time: '14:00',
        title: 'Umeda / Osaka Station City',
        location: 'Umeda, Osaka',
      },
      {
        start_time: '18:00',
        title: 'Packing koper, timbang bagasi',
        notes: 'Sisakan ruang oleh-oleh',
      },
    ],
  },
  {
    day_number: 7,
    title: 'Pulang',
    city: 'Osaka',
    items: [
      {
        start_time: '07:00',
        title: 'Sarapan dan check-out',
      },
      {
        start_time: '09:00',
        title: 'Menuju Osaka Station',
        location: 'Osaka Station',
      },
      {
        start_time: '09:15',
        title: 'Redeem tiket Limousine Bus',
        notes: 'Ke Kansai Airport',
      },
      {
        start_time: '12:00',
        title: 'Tiba di bandara, klaim tax free',
        location: 'Kansai International Airport',
        notes: 'Datang 3 jam sebelum terbang',
      },
    ],
  },
];
