import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://xvswuznozennnlpgbjkb.supabase.co'
const supabaseKey = 'sb_publishable_2m_NsWBLuICk-goyPqTkSg_XFyEyRPf'

const supabase = createClient(supabaseUrl, supabaseKey)

const newCoords = [
  { name: 'Penedagandor', lat: -8.6620, lng: 116.5450 },
  { name: 'Labuhan Haji', lat: -8.6850, lng: 116.5730 },
  { name: 'Teros', lat: -8.6810, lng: 116.5450 },
  { name: 'Tanjung', lat: -8.6720, lng: 116.5600 },
  { name: 'Surya Wangi', lat: -8.6940, lng: 116.5720 },
  { name: 'Ijobalit', lat: -8.6920, lng: 116.5580 },
  { name: 'Korleko', lat: -8.6010, lng: 116.5910 },
  { name: 'Kerta Sari', lat: -8.6430, lng: 116.5740 },
  { name: 'Banjar Sari', lat: -8.6250, lng: 116.5850 },
  { name: 'Tirtanadi', lat: -8.6530, lng: 116.5610 },
  { name: 'Korleko Selatan', lat: -8.6140, lng: 116.5890 },
  { name: 'Geres', lat: -8.6650, lng: 116.5400 }
];

async function updateDesa() {
  console.log("Memulai update koordinat ke Supabase...");
  
  for (const item of newCoords) {
    // There are some variations in database naming (e.g. "Kertasari" vs "Kerta Sari", "Banjarsari" vs "Banjar Sari").
    // We will do an ilike or just update by exact name first.
    // Wait, the db names might be uppercase or titlecase. We will use ilike to be safe, replacing spaces with % just in case.
    const nameSearch = item.name.replace(" ", "%");
    const { data, error } = await supabase
      .from('desa')
      .update({ lat: item.lat, lng: item.lng })
      .ilike('name', nameSearch);

    if (error) {
      console.error(`Gagal update ${item.name}:`, error);
    } else {
      console.log(`Berhasil update: ${item.name} -> lat: ${item.lat}, lng: ${item.lng}`);
    }
  }
  
  console.log("Update selesai!");
}

updateDesa();
