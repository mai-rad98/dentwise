/*
 * ============================================================
 *  DENTWISE SURGERY — PRACTICE DETAILS
 *  Edit the values below; the whole website updates itself.
 *  Values marked TODO are placeholders and must be replaced.
 * ============================================================
 */
window.PRACTICE = {
  name: "Dentwise Surgery",

  // TODO: WhatsApp number in international format, digits only.
  // No "+" or spaces. Example: +267 7778 1447 (Botswana) -> "26777781447"
  whatsapp: "26700000000",

  // Message that is pre-filled when a patient opens WhatsApp
  whatsappMessage: "Hi Dentwise Surgery, I'd like to book an appointment.",

  // Phone numbers as shown to visitors, and the dialable versions
  phoneDisplay: "+267 7778 1447",
  phoneDial: "+26777781447",
  phone2Display: "+267 7295 6194",
  phone2Dial: "+26772956194",

  email: "dentwisedental@gmail.com",

  address: "Molepolole, opposite Bahumi and Access Bank",

  // TODO: Google Maps -> search the practice -> Share -> Embed a map -> copy the src="..." URL
  mapsEmbedUrl:
    "https://www.google.com/maps?q=" + encodeURIComponent("Dentwise Surgery, Molepolole, Botswana") + "&output=embed",

  facebookUrl: "https://www.facebook.com/share/p/1K82QUhi3G/",

  // TODO: opening hours
  hours: [
    ["Monday – Friday", "08:00 – 17:00"],
    ["Saturday", "08:00 – 13:00"],
    ["Sunday & Public Holidays", "Closed"],
  ],
};
