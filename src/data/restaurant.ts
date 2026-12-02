export const RESTAURANT_INFO = {
  name: "Basil & Brick",
  tagline: "Good food. Great company.",
  heroHeadline: "Come hungry. Leave happy.",
  heroSubheading:
    "Wood-fired plates, vibrant small bowls, and easy evenings around warm brick and fresh herbs.",
  isDemoNotice:
    "Fictional concept restaurant created as an independent portfolio demo. Addresses, phone numbers, and booking inquiries are for demonstration purposes only.",
  address: {
    line1: "42, 12th Main Road, HAL 2nd Stage",
    line2: "Indiranagar, Bengaluru 560038",
    landmark: "Opposite Courtyard Park (Demo Address)",
  },
  contact: {
    phone: "+91 80 4123 9876",
    phoneHref: "tel:+918041239876",
    whatsappDisplay: "+91 98450 12345",
    whatsappHref: "https://wa.me/919845012345?text=Hi%20Basil%20%26%20Brick%20(Demo)%2C%20I%20would%20like%20to%20inquire%20about%20a%20table.",
    email: "hello@basilandbrick.demo",
    emailHref: "mailto:hello@basilandbrick.demo",
  },
  hours: [
    { days: "Tue – Thu", time: "12:00 PM – 11:00 PM" },
    { days: "Fri – Sun", time: "12:00 PM – 11:45 PM" },
    { days: "Monday", time: "Closed for prep" },
  ],
  socials: [
    { label: "Instagram", handle: "@basilandbrick.demo", href: "#instagram-demo" },
    { label: "Facebook", handle: "Basil & Brick Kitchen", href: "#facebook-demo" },
  ],
} as const;

export const CHEF_PROFILE = {
  sectionTitle: "Meet Our Chef",
  name: "Ayush Sail",
  role: "Head Chef",
  image: "/images/chef-ayush-sail.jpg",
  imageAlt:
    "Head Chef Ayush Sail finishing a wood-fired sourdough pizza with fresh basil at the open kitchen pass",
  bio: "Head Chef Ayush Sail leads the Basil & Brick kitchen with a focus on bold wood-fired flavours, seasonal produce, and bright herb-driven sauces. He believes great casual dining starts with honest ingredients cooked over live heat and plated for easy sharing around the table.",
} as const;
