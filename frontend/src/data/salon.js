// Centralized salon data — content in French
export const ASSETS = {
  hero1: "https://fveasrldkddtzwspzgfg.supabase.co/storage/v1/object/public/SALON-IMAGES/hero-1.jpg.png",
  hero2: "https://fveasrldkddtzwspzgfg.supabase.co/storage/v1/object/public/SALON-IMAGES/hero-2.jpg.png",
  hero3: "https://fveasrldkddtzwspzgfg.supabase.co/storage/v1/object/public/SALON-IMAGES/hero-3.jpg.png",
  decor: "https://fveasrldkddtzwspzgfg.supabase.co/storage/v1/object/public/SALON-IMAGES/salon-decor.jpg.png",
  hair1: "https://fveasrldkddtzwspzgfg.supabase.co/storage/v1/object/public/SALON-IMAGES/hair-1.jpg.png",
  nails1: "https://fveasrldkddtzwspzgfg.supabase.co/storage/v1/object/public/SALON-IMAGES/nails-1.jpg.png",
  nails2: "https://fveasrldkddtzwspzgfg.supabase.co/storage/v1/object/public/SALON-IMAGES/nails-2.jpg.png",
  nails3: "https://fveasrldkddtzwspzgfg.supabase.co/storage/v1/object/public/SALON-IMAGES/nails-3.jpg.png",
  nails4: "https://fveasrldkddtzwspzgfg.supabase.co/storage/v1/object/public/SALON-IMAGES/nails-4.jpg.png",
  nails5: "https://fveasrldkddtzwspzgfg.supabase.co/storage/v1/object/public/SALON-IMAGES/nails-5.jpg.png",
  cils1: "https://fveasrldkddtzwspzgfg.supabase.co/storage/v1/object/public/SALON-IMAGES/cils-1.jpg.png",
  cils2: "https://fveasrldkddtzwspzgfg.supabase.co/storage/v1/object/public/SALON-IMAGES/cils-2.jpg.png",
};

export const CONTACT = {
  whatsapp: "0660299190",
  whatsappIntl: "212660299190",
  instagram: "bynassbeautylounge_",
  instagramUrl: "https://instagram.com/bynassbeautylounge_",
  address: "En face Hôtel Diwane & Spa, 24 Rue Yougoslavie, Guéliz, Marrakech 40000",
  city: "Marrakech",
  hours: [
    { day: "Lundi — Vendredi", time: "10h00 — 20h00" },
    { day: "Samedi", time: "10h00 — 21h00" },
    { day: "Dimanche", time: "Sur rendez-vous" },
  ],
};

export const SERVICES = [
  {
    id: "coiffure",
    label: "Coiffure & Cheveux",
    subtitle: "Brushing · Coupe · Coloration · Soin Kératine",
    image: ASSETS.hair1,
    items: [
      { name: "Brushing Signature", price: "Sur consultation" },
      { name: "Coupe & Forme", price: "Sur consultation" },
      { name: "Coloration / Balayage", price: "Sur consultation" },
      { name: "Soin Kératine Premium", price: "Sur consultation" },
    ],
  },
  {
    id: "esthetique",
    label: "Esthétique & Onglerie",
    subtitle: "Manucure · Pédicure · Semi-Permanent · Pose Gel",
    image: ASSETS.nails1,
    items: [
      { name: "Manucure Russe (sans permanent)", price: "150 DH" },
      { name: "Manucure Russe + Vernis Permanent", price: "220 DH" },
      { name: "Manucure Russe + BIAB (GelBottle)", price: "250 DH" },
      { name: "Manucure Russe + Gel / Pose Gel X", price: "399 DH" },
      { name: "Beauté des mains « Signature by Nass »", price: "210 DH" },
      { name: "Pédicure Russe (sans permanent)", price: "184 DH" },
      { name: "Pédicure Russe + Vernis Permanent", price: "320 DH" },
      { name: "Pédicure Russe + Gel", price: "384 DH" },
      { name: "Beauté des pieds « Signature by Nass »", price: "392 DH" },
    ],
  },
  {
    id: "regard",
    label: "Regard & Cils",
    subtitle: "Extension de cils · Rehaussement · Sourcils",
    image: ASSETS.cils1,
    secondary: ASSETS.cils2,
    items: [
      { name: "Pose Complète 1D — Natural", price: "250 DH" },
      { name: "Pose Complète 2D", price: "350 DH" },
      { name: "Pose Complète 3D", price: "399 DH" },
      { name: "Volume Russe (4–5D)", price: "500 DH" },
      { name: "Mega Volume (6–10D)", price: "599 DH" },
      { name: "Rehaussement de Cils (Lamination)", price: "224 DH" },
      { name: "Brow Lamination (Lifting des sourcils)", price: "224 DH" },
    ],
  },
  {
    id: "visage",
    label: "Soin Visage & Makeup",
    subtitle: "Hydrafacial · Soin Éclat Natus · Maquillage Soirée",
    image: ASSETS.decor,
    items: [
      { name: "Hydrafacial Premium", price: "Sur consultation" },
      { name: "Soin Éclat « Natus »", price: "Sur consultation" },
      { name: "Maquillage Soirée", price: "Sur consultation" },
      { name: "Maquillage Mariée", price: "Sur consultation" },
    ],
  },
];

export const GALLERY = [
  { src: ASSETS.hero1, caption: "L'Atelier · Marrakech", span: "lg:col-span-8 lg:row-span-2" },
  { src: ASSETS.hero3, caption: "Arches & Miroirs", span: "lg:col-span-4" },
  { src: ASSETS.nails1, caption: "Nude Almond — Signature", span: "lg:col-span-4" },
  { src: ASSETS.cils1, caption: "Regard Velvet", span: "lg:col-span-4" },
  { src: ASSETS.hair1, caption: "Soin & Kératine", span: "lg:col-span-4" },
  { src: ASSETS.nails2, caption: "French Ring", span: "lg:col-span-4" },
  { src: ASSETS.decor, caption: "Décor du Salon", span: "lg:col-span-8" },
  { src: ASSETS.nails3, caption: "Détail · Close-up", span: "lg:col-span-3" },
  { src: ASSETS.nails4, caption: "Pédicure · Nature", span: "lg:col-span-3" },
  { src: ASSETS.nails5, caption: "Pédicure Session", span: "lg:col-span-3" },
  { src: ASSETS.cils2, caption: "Volume Russe", span: "lg:col-span-3" },
  { src: ASSETS.hero2, caption: "By Nass · Logotype", span: "lg:col-span-12" },
];
