/* DI CASA – JELOVNIK
 * Da promijenite cijenu: nađite jelo i promijenite broj u "price", npr. "16,00 KM" -> "17,00 KM".
 * Ne brišite navodnike ni zareze. Sačuvajte fajl i osvježite stranicu.
 * Nazivi i opisi su na 4 jezika: bs (bosanski), en, de, ar.
 */
window.DICASA_MENU = [
  { id: "pizze", img: "pizza.jpg",
    label: {"bs": "Pizze 30 cm", "en": "Pizza 30 cm", "de": "Pizza 30 cm", "ar": "بيتزا 30 سم"},
    note: {"bs": "Dodatni prilog na pizzu: 1,50 KM", "en": "Extra topping: 1.50 KM", "de": "Extra-Belag: 1,50 KM", "ar": "إضافة على البيتزا: 1.50 KM"},
    cap: {"bs": "Pizza iz naše peći", "en": "Pizza from our oven", "de": "Pizza aus unserem Ofen", "ar": "بيتزا من فرننا"},
    items: [
      { price: "13,00 KM", name: {"bs": "Margherita", "en": "Margherita", "de": "Margherita", "ar": "مارغريتا"}, desc: {"bs": "paradajz sos, sir, origano", "en": "tomato sauce, cheese, oregano", "de": "Tomatensauce, Käse, Oregano", "ar": "صلصة طماطم، جبن، أوريغانو"} },
      { price: "15,00 KM", name: {"bs": "Funghi", "en": "Funghi", "de": "Funghi", "ar": "فونغي"}, desc: {"bs": "paradajz sos, sir, šampinjoni, origano", "en": "tomato sauce, cheese, mushrooms, oregano", "de": "Tomatensauce, Käse, Champignons, Oregano", "ar": "صلصة طماطم، جبن، فطر، أوريغانو"} },
      { price: "15,00 KM", name: {"bs": "Salami", "en": "Salami", "de": "Salami", "ar": "سلامي"}, desc: {"bs": "paradajz sos, sir, salama, origano", "en": "tomato sauce, cheese, salami, oregano", "de": "Tomatensauce, Käse, Salami, Oregano", "ar": "صلصة طماطم، جبن، سلامي، أوريغانو"} },
      { price: "15,00 KM", name: {"bs": "Pureća", "en": "Turkey", "de": "Pute", "ar": "بالديك الرومي"}, desc: {"bs": "paradajz sos, sir, pureća šunka, origano", "en": "tomato sauce, cheese, turkey ham, oregano", "de": "Tomatensauce, Käse, Putenschinken, Oregano", "ar": "صلصة طماطم، جبن، لحم ديك رومي مدخن، أوريغانو"} },
      { price: "16,00 KM", name: {"bs": "Bolognese", "en": "Bolognese", "de": "Bolognese", "ar": "بولونيز"}, desc: {"bs": "paradajz sos, sir, faširano meso, kajmak, origano", "en": "tomato sauce, cheese, minced meat, kajmak, oregano", "de": "Tomatensauce, Käse, Hackfleisch, Kajmak, Oregano", "ar": "صلصة طماطم، جبن، لحم مفروم، قيماق، أوريغانو"} },
      { price: "16,00 KM", name: {"bs": "Tono", "en": "Tono (tuna)", "de": "Tono (Thunfisch)", "ar": "تونو (تونة)"}, desc: {"bs": "paradajz sos, sir, tunjevina, luk, origano", "en": "tomato sauce, cheese, tuna, onion, oregano", "de": "Tomatensauce, Käse, Thunfisch, Zwiebel, Oregano", "ar": "صلصة طماطم، جبن، تونة، بصل، أوريغانو"} },
      { price: "16,00 KM", name: {"bs": "Domaća", "en": "Domaća (house style)", "de": "Domaća (nach Hausart)", "ar": "دوماتشا (على الطريقة المحلية)"}, desc: {"bs": "paradajz sos, sir, sudžuk, kajmak, origano", "en": "tomato sauce, cheese, sudžuk (dry-cured sausage), kajmak, oregano", "de": "Tomatensauce, Käse, Sudžuk (luftgetrocknete Wurst), Kajmak, Oregano", "ar": "صلصة طماطم، جبن، سجق مجفف، قيماق، أوريغانو"} },
      { price: "16,00 KM", name: {"bs": "Regina", "en": "Regina", "de": "Regina", "ar": "ريجينا"}, desc: {"bs": "paradajz sos, sir, salama, šampinjoni, origano", "en": "tomato sauce, cheese, salami, mushrooms, oregano", "de": "Tomatensauce, Käse, Salami, Champignons, Oregano", "ar": "صلصة طماطم، جبن، سلامي، فطر، أوريغانو"} },
      { price: "16,00 KM", name: {"bs": "Purina", "en": "Purina", "de": "Purina", "ar": "بورينا"}, desc: {"bs": "paradajz sos, sir, pureća šunka, šampinjoni, origano", "en": "tomato sauce, cheese, turkey ham, mushrooms, oregano", "de": "Tomatensauce, Käse, Putenschinken, Champignons, Oregano", "ar": "صلصة طماطم، جبن، لحم ديك رومي مدخن، فطر، أوريغانو"} },
      { price: "16,50 KM", name: {"bs": "Vegetarijanska", "en": "Vegetarian", "de": "Vegetarisch", "ar": "نباتية"}, desc: {"bs": "paradajz sos, sir, šampinjoni, paprika, masline, origano", "en": "tomato sauce, cheese, mushrooms, peppers, olives, oregano", "de": "Tomatensauce, Käse, Champignons, Paprika, Oliven, Oregano", "ar": "صلصة طماطم، جبن، فطر، فلفل حلو، زيتون، أوريغانو"} },
      { price: "16,50 KM", name: {"bs": "Picante", "en": "Picante", "de": "Picante", "ar": "بيكانتي (حارة)"}, desc: {"bs": "paradajz sos, sir, šampinjoni, pureća šunka, feferoni, origano", "en": "tomato sauce, cheese, mushrooms, turkey ham, hot peppers, oregano", "de": "Tomatensauce, Käse, Champignons, Putenschinken, Peperoni, Oregano", "ar": "صلصة طماطم، جبن، فطر، لحم ديك رومي مدخن، فلفل حار، أوريغانو"} },
      { price: "16,50 KM", name: {"bs": "Mozzarella", "en": "Mozzarella", "de": "Mozzarella", "ar": "موتزاريلا"}, desc: {"bs": "paradajz sos, sir, svježi paradajz, mozzarella, bosiljak, origano", "en": "tomato sauce, cheese, fresh tomato, mozzarella, basil, oregano", "de": "Tomatensauce, Käse, frische Tomaten, Mozzarella, Basilikum, Oregano", "ar": "صلصة طماطم، جبن، طماطم طازجة، موتزاريلا، ريحان، أوريغانو"} },
      { price: "16,50 KM", name: {"bs": "Calzone – preklopljena", "en": "Calzone (folded)", "de": "Calzone (gefaltet)", "ar": "كالزوني (مطوية)"}, desc: {"bs": "paradajz sos, sir, suho meso, šampinjoni, kajmak, origano", "en": "tomato sauce, cheese, dried meat, mushrooms, kajmak, oregano", "de": "Tomatensauce, Käse, Trockenfleisch, Champignons, Kajmak, Oregano", "ar": "صلصة طماطم، جبن، لحم مجفف، فطر، قيماق، أوريغانو"} },
      { price: "17,00 KM", name: {"bs": "Frutti di mare", "en": "Frutti di mare", "de": "Frutti di mare", "ar": "فواكه البحر"}, desc: {"bs": "paradajz sos, sir, plodovi mora, bijeli luk, origano", "en": "tomato sauce, cheese, seafood, garlic, oregano", "de": "Tomatensauce, Käse, Meeresfrüchte, Knoblauch, Oregano", "ar": "صلصة طماطم، جبن، مأكولات بحرية، ثوم، أوريغانو"} },
      { price: "17,00 KM", name: {"bs": "Di Casa", "en": "Di Casa", "de": "Di Casa", "ar": "دي كازا"}, desc: {"bs": "paradajz sos, sir, pureća šunka, šampinjoni, paprika, kajmak, origano", "en": "tomato sauce, cheese, turkey ham, mushrooms, peppers, kajmak, oregano", "de": "Tomatensauce, Käse, Putenschinken, Champignons, Paprika, Kajmak, Oregano", "ar": "صلصة طماطم، جبن، لحم ديك رومي مدخن، فطر، فلفل حلو، قيماق، أوريغانو"} },
      { price: "17,50 KM", name: {"bs": "Kebab-pizza", "en": "Kebab pizza", "de": "Kebab-Pizza", "ar": "بيتزا كباب"}, desc: {"bs": "paradajz sos, sir, šampinjoni, ramstek, salata, origano", "en": "tomato sauce, cheese, mushrooms, rump steak, salad, oregano", "de": "Tomatensauce, Käse, Champignons, Rumpsteak, Salat, Oregano", "ar": "صلصة طماطم، جبن، فطر، رامستيك، سلطة، أوريغانو"} },
      { price: "17,50 KM", name: {"bs": "Mexicana", "en": "Mexicana", "de": "Mexicana", "ar": "مكسيكانا"}, desc: {"bs": "paradajz sos, sir, ljuta kobasica, grah, kukuruz, feferoni, origano", "en": "tomato sauce, cheese, spicy sausage, beans, sweetcorn, hot peppers, oregano", "de": "Tomatensauce, Käse, scharfe Wurst, Bohnen, Mais, Peperoni, Oregano", "ar": "صلصة طماطم، جبن، نقانق حارة، فاصولياء، ذرة، فلفل حار، أوريغانو"} },
      { price: "19,00 KM", name: {"bs": "Rose pizza", "en": "Rose pizza", "de": "Rose-Pizza", "ar": "بيتزا روز"}, desc: {"bs": "paradajz sos, sir, šampinjoni, teletina, salata, origano", "en": "tomato sauce, cheese, mushrooms, veal, salad, oregano", "de": "Tomatensauce, Käse, Champignons, Kalbfleisch, Salat, Oregano", "ar": "صلصة طماطم، جبن، فطر، لحم عجل، سلطة، أوريغانو"} }
    ]
  },
  { id: "pogacice", img: "pogacica.jpg",
    label: {"bs": "Pogačice", "en": "Pogačice", "de": "Pogačice", "ar": "بوغاتشيتسا"},
    note: {"bs": "Sve pogačice služimo uz salatu.", "en": "Pogačica is our signature home-baked filled bread. All are served with salad.", "de": "Die Pogačica ist unser hausgebackenes gefülltes Brot und unsere Spezialität. Alle werden mit Salat serviert.", "ar": "البوغاتشيتسا خبزنا المحشو المخبوز في المطعم وطبقنا المميز. تُقدَّم جميعها مع السلطة."},
    cap: {"bs": "Pogačica sa sosom i salatom", "en": "Pogačica with sauce and salad", "de": "Pogačica mit Sauce und Salat", "ar": "بوغاتشيتسا مع الصلصة والسلطة"},
    items: [
      { price: "13,00 KM", name: {"bs": "Pogačica 1", "en": "Pogačica 1", "de": "Pogačica 1", "ar": "بوغاتشيتسا 1"}, desc: {"bs": "sir, kajmak", "en": "cheese, kajmak", "de": "Käse, Kajmak", "ar": "جبن، قيماق"} },
      { price: "15,50 KM", name: {"bs": "Pogačica 2", "en": "Pogačica 2", "de": "Pogačica 2", "ar": "بوغاتشيتسا 2"}, desc: {"bs": "sir, kajmak, šampinjoni", "en": "cheese, kajmak, mushrooms", "de": "Käse, Kajmak, Champignons", "ar": "جبن، قيماق، فطر"} },
      { price: "15,50 KM", name: {"bs": "Pogačica 3", "en": "Pogačica 3", "de": "Pogačica 3", "ar": "بوغاتشيتسا 3"}, desc: {"bs": "sir, kajmak, salama", "en": "cheese, kajmak, salami", "de": "Käse, Kajmak, Salami", "ar": "جبن، قيماق، سلامي"} },
      { price: "15,50 KM", name: {"bs": "Pogačica 4", "en": "Pogačica 4", "de": "Pogačica 4", "ar": "بوغاتشيتسا 4"}, desc: {"bs": "sir, kajmak, pureća šunka", "en": "cheese, kajmak, turkey ham", "de": "Käse, Kajmak, Putenschinken", "ar": "جبن، قيماق، لحم ديك رومي مدخن"} },
      { price: "15,50 KM", name: {"bs": "Pogačica 5", "en": "Pogačica 5", "de": "Pogačica 5", "ar": "بوغاتشيتسا 5"}, desc: {"bs": "sir, kajmak, suho meso", "en": "cheese, kajmak, dried meat", "de": "Käse, Kajmak, Trockenfleisch", "ar": "جبن، قيماق، لحم مجفف"} },
      { price: "16,50 KM", name: {"bs": "Pogačica 6", "en": "Pogačica 6", "de": "Pogačica 6", "ar": "بوغاتشيتسا 6"}, desc: {"bs": "sir, kajmak, salama, šampinjoni", "en": "cheese, kajmak, salami, mushrooms", "de": "Käse, Kajmak, Salami, Champignons", "ar": "جبن، قيماق، سلامي، فطر"} },
      { price: "16,50 KM", name: {"bs": "Pogačica 7", "en": "Pogačica 7", "de": "Pogačica 7", "ar": "بوغاتشيتسا 7"}, desc: {"bs": "sir, kajmak, pureća šunka, šampinjoni", "en": "cheese, kajmak, turkey ham, mushrooms", "de": "Käse, Kajmak, Putenschinken, Champignons", "ar": "جبن، قيماق، لحم ديك رومي مدخن، فطر"} },
      { price: "16,50 KM", name: {"bs": "Pogačica 8", "en": "Pogačica 8", "de": "Pogačica 8", "ar": "بوغاتشيتسا 8"}, desc: {"bs": "sir, kajmak, suho meso, šampinjoni", "en": "cheese, kajmak, dried meat, mushrooms", "de": "Käse, Kajmak, Trockenfleisch, Champignons", "ar": "جبن، قيماق، لحم مجفف، فطر"} },
      { price: "16,50 KM", name: {"bs": "Pogačica 9", "en": "Pogačica 9", "de": "Pogačica 9", "ar": "بوغاتشيتسا 9"}, desc: {"bs": "sir, kajmak, faširano meso", "en": "cheese, kajmak, minced meat", "de": "Käse, Kajmak, Hackfleisch", "ar": "جبن، قيماق، لحم مفروم"} },
      { price: "16,50 KM", name: {"bs": "Pogačica 10", "en": "Pogačica 10", "de": "Pogačica 10", "ar": "بوغاتشيتسا 10"}, desc: {"bs": "sir, kajmak, špinat, jaja", "en": "cheese, kajmak, spinach, eggs", "de": "Käse, Kajmak, Spinat, Eier", "ar": "جبن، قيماق، سبانخ، بيض"} },
      { price: "19,50 KM", name: {"bs": "Kebab-pogačica", "en": "Kebab pogačica", "de": "Kebab-Pogačica", "ar": "بوغاتشيتسا كباب"}, desc: {"bs": "sir, kajmak, ramstek, šampinjoni", "en": "cheese, kajmak, rump steak, mushrooms", "de": "Käse, Kajmak, Rumpsteak, Champignons", "ar": "جبن، قيماق، رامستيك، فطر"} },
      { price: "19,50 KM", name: {"bs": "Chicken pogačica", "en": "Chicken pogačica", "de": "Hähnchen-Pogačica", "ar": "بوغاتشيتسا بالدجاج"}, desc: {"bs": "sir, kajmak, pileći file, sos od šampinjona", "en": "cheese, kajmak, chicken fillet, mushroom sauce", "de": "Käse, Kajmak, Hähnchenfilet, Champignonsauce", "ar": "جبن، قيماق، فيليه دجاج، صلصة الفطر"} },
      { price: "25,00 KM", name: {"bs": "Maslenica", "en": "Maslenica", "de": "Maslenica", "ar": "ماسلينيتسا"}, desc: {"bs": "sir, kajmak, teletina, sos od šampinjona", "en": "cheese, kajmak, veal, mushroom sauce", "de": "Käse, Kajmak, Kalbfleisch, Champignonsauce", "ar": "جبن، قيماق، لحم عجل، صلصة الفطر"} }
    ]
  },
  { id: "jela", img: "burger.jpg",
    label: {"bs": "Jela po narudžbi", "en": "Made to order", "de": "Gerichte nach Bestellung", "ar": "أطباق حسب الطلب"},
    note: {"bs": "", "en": "", "de": "", "ar": ""},
    cap: {"bs": "Di Casa burger na dasci", "en": "Di Casa burger on a board", "de": "Di Casa Burger auf dem Brett", "ar": "برغر دي كازا على لوح خشبي"},
    items: [
      { price: "14,00 KM", name: {"bs": "Di Casa burger na dasci 140 g", "en": "Di Casa burger on a board 140 g", "de": "Di Casa Burger auf dem Brett 140 g", "ar": "برغر دي كازا على لوح خشبي 140 غ"}, desc: {"bs": "domaće pecivo, faširana teletina, pomfrit, sosovi", "en": "home-made bun, minced veal, fries, sauces", "de": "hausgemachtes Brötchen, Kalbshackfleisch, Pommes frites, Saucen", "ar": "خبز برغر بيتي، لحم عجل مفروم، بطاطس مقلية، صلصات"} },
      { price: "17,50 KM", name: {"bs": "Di Casa burger na dasci 280 g", "en": "Di Casa burger on a board 280 g", "de": "Di Casa Burger auf dem Brett 280 g", "ar": "برغر دي كازا على لوح خشبي 280 غ"}, desc: {"bs": "domaće pecivo, faširana teletina, pomfrit, sosovi", "en": "home-made bun, minced veal, fries, sauces", "de": "hausgemachtes Brötchen, Kalbshackfleisch, Pommes frites, Saucen", "ar": "خبز برغر بيتي، لحم عجل مفروم، بطاطس مقلية، صلصات"} },
      { price: "14,00 KM", name: {"bs": "Pljeskavica 140 g", "en": "Pljeskavica (grilled patty) 140 g", "de": "Pljeskavica (Grill-Fleischlaibchen) 140 g", "ar": "بليسكافيتسا (لحم مشوي) 140 غ"}, desc: {"bs": "pomfrit, ajvar, luk, salata", "en": "fries, ajvar (pepper relish), onion, salad", "de": "Pommes frites, Ajvar (Paprikamus), Zwiebel, Salat", "ar": "بطاطس مقلية، أيفار (معجون الفلفل)، بصل، سلطة"} },
      { price: "18,50 KM", name: {"bs": "Pljeskavica 280 g", "en": "Pljeskavica (grilled patty) 280 g", "de": "Pljeskavica (Grill-Fleischlaibchen) 280 g", "ar": "بليسكافيتسا (لحم مشوي) 280 غ"}, desc: {"bs": "pomfrit, ajvar, luk, salata", "en": "fries, ajvar (pepper relish), onion, salad", "de": "Pommes frites, Ajvar (Paprikamus), Zwiebel, Salat", "ar": "بطاطس مقلية، أيفار (معجون الفلفل)، بصل، سلطة"} },
      { price: "18,00 KM", name: {"bs": "Piletina Di Casa 200 g", "en": "Chicken Di Casa 200 g", "de": "Hähnchen Di Casa 200 g", "ar": "دجاج دي كازا 200 غ"}, desc: {"bs": "povrće, pekarski krompir, salata", "en": "vegetables, baked potatoes, salad", "de": "Gemüse, Ofenkartoffeln, Salat", "ar": "خضار، بطاطس بالفرن، سلطة"} },
      { price: "18,50 KM", name: {"bs": "Pileći fileti 250 g", "en": "Chicken fillets 250 g", "de": "Hähnchenfilets 250 g", "ar": "فيليه دجاج 250 غ"}, desc: {"bs": "pomfrit, salata", "en": "fries, salad", "de": "Pommes frites, Salat", "ar": "بطاطس مقلية، سلطة"} },
      { price: "19,00 KM", name: {"bs": "Pileći karabatak bez kosti 250 g", "en": "Boneless chicken thigh 250 g", "de": "Hähnchenschenkel ohne Knochen 250 g", "ar": "فخذ دجاج بدون عظم 250 غ"}, desc: {"bs": "pomfrit, salata", "en": "fries, salad", "de": "Pommes frites, Salat", "ar": "بطاطس مقلية، سلطة"} },
      { price: "19,00 KM", name: {"bs": "Pileći fileti u gorgonzola sosu 200 g", "en": "Chicken fillets in gorgonzola sauce 200 g", "de": "Hähnchenfilets in Gorgonzolasauce 200 g", "ar": "فيليه دجاج بصلصة الغورغونزولا 200 غ"}, desc: {"bs": "pomfrit, salata", "en": "fries, salad", "de": "Pommes frites, Salat", "ar": "بطاطس مقلية، سلطة"} },
      { price: "26,50 KM", name: {"bs": "Mućkalica", "en": "Mućkalica (veal with vegetables)", "de": "Mućkalica (Kalbfleisch mit Gemüse)", "ar": "موتشكاليتسا (لحم عجل مع خضار)"}, desc: {"bs": "teletina 200 g, povrće", "en": "veal 200 g, vegetables", "de": "Kalbfleisch 200 g, Gemüse", "ar": "لحم عجل 200 غ، خضار"} },
      { price: "29,00 KM", name: {"bs": "Ramstek 250 g", "en": "Rump steak 250 g", "de": "Rumpsteak 250 g", "ar": "رامستيك 250 غ"}, desc: {"bs": "pomfrit, sos od šampinjona, začinski puter", "en": "fries, mushroom sauce, herb butter", "de": "Pommes frites, Champignonsauce, Kräuterbutter", "ar": "بطاطس مقلية، صلصة الفطر، زبدة الأعشاب"} },
      { price: "29,00 KM", name: {"bs": "Teletina Di Casa 200 g", "en": "Veal Di Casa 200 g", "de": "Kalbfleisch Di Casa 200 g", "ar": "لحم عجل دي كازا 200 غ"}, desc: {"bs": "povrće, pekarski krompir, salata", "en": "vegetables, baked potatoes, salad", "de": "Gemüse, Ofenkartoffeln, Salat", "ar": "خضار، بطاطس بالفرن، سلطة"} },
      { price: "31,00 KM", name: {"bs": "Teletina 250 g", "en": "Veal 250 g", "de": "Kalbfleisch 250 g", "ar": "لحم عجل 250 غ"}, desc: {"bs": "pomfrit, sos od šampinjona, začinski puter", "en": "fries, mushroom sauce, herb butter", "de": "Pommes frites, Champignonsauce, Kräuterbutter", "ar": "بطاطس مقلية، صلصة الفطر، زبدة الأعشاب"} },
      { price: "45,00 KM", name: {"bs": "Plata Di Casa 300 g", "en": "Di Casa platter 300 g", "de": "Di Casa Platte 300 g", "ar": "طبق دي كازا المشكّل 300 غ"}, desc: {"bs": "biftek, teletina, ramstek, sos od šampinjona, začinski puter, pomfrit", "en": "beef tenderloin, veal, rump steak, mushroom sauce, herb butter, fries", "de": "Rinderfilet, Kalbfleisch, Rumpsteak, Champignonsauce, Kräuterbutter, Pommes frites", "ar": "فيليه لحم بقري، لحم عجل، رامستيك، صلصة الفطر، زبدة الأعشاب، بطاطس مقلية"} }
    ]
  },
  { id: "biftek", img: "steak.jpg",
    label: {"bs": "Biftek i planstek", "en": "Steak & planstek", "de": "Steak & Planstek", "ar": "ستيك وبلانستيك"},
    note: {"bs": "", "en": "", "de": "", "ar": ""},
    cap: {"bs": "Biftek sa začinskim puterom", "en": "Beef tenderloin steak with herb butter", "de": "Rinderfilet mit Kräuterbutter", "ar": "ستيك فيليه لحم بقري مع زبدة الأعشاب"},
    items: [
      { price: "20,00 KM", name: {"bs": "Planstek sa pilećim filetima 200 g", "en": "Planstek with chicken fillets 200 g", "de": "Planstek mit Hähnchenfilets 200 g", "ar": "بلانستيك مع فيليه دجاج 200 غ"}, desc: {"bs": "zapečeni pire, grašak, gljive sa žara, pileći file", "en": "baked mashed potatoes, peas, grilled mushrooms, chicken fillet", "de": "überbackenes Püree, Erbsen, gegrillte Pilze, Hähnchenfilet", "ar": "بطاطس مهروسة مخبوزة، بازلاء، فطر مشوي، فيليه دجاج"} },
      { price: "27,00 KM", name: {"bs": "Planstek sa ramstekom 200 g", "en": "Planstek with rump steak 200 g", "de": "Planstek mit Rumpsteak 200 g", "ar": "بلانستيك مع رامستيك 200 غ"}, desc: {"bs": "zapečeni pire, grašak, gljive sa žara, ramstek", "en": "baked mashed potatoes, peas, grilled mushrooms, rump steak", "de": "überbackenes Püree, Erbsen, gegrillte Pilze, Rumpsteak", "ar": "بطاطس مهروسة مخبوزة، بازلاء، فطر مشوي، رامستيك"} },
      { price: "30,00 KM", name: {"bs": "Planstek sa teletinom 200 g", "en": "Planstek with veal 200 g", "de": "Planstek mit Kalbfleisch 200 g", "ar": "بلانستيك مع لحم عجل 200 غ"}, desc: {"bs": "zapečeni pire, grašak, gljive sa žara, teletina", "en": "baked mashed potatoes, peas, grilled mushrooms, veal", "de": "überbackenes Püree, Erbsen, gegrillte Pilze, Kalbfleisch", "ar": "بطاطس مهروسة مخبوزة، بازلاء، فطر مشوي، لحم عجل"} },
      { price: "46,00 KM", name: {"bs": "Planstek sa biftekom 200 g", "en": "Planstek with beef tenderloin 200 g", "de": "Planstek mit Rinderfilet 200 g", "ar": "بلانستيك مع فيليه لحم بقري 200 غ"}, desc: {"bs": "zapečeni pire, grašak, gljive sa žara, biftek", "en": "baked mashed potatoes, peas, grilled mushrooms, beef tenderloin", "de": "überbackenes Püree, Erbsen, gegrillte Pilze, Rinderfilet", "ar": "بطاطس مهروسة مخبوزة، بازلاء، فطر مشوي، فيليه لحم بقري"} },
      { price: "36,00 KM", name: {"bs": "Biftek 150 g", "en": "Beef tenderloin steak 150 g", "de": "Rinderfilet 150 g", "ar": "ستيك فيليه لحم بقري 150 غ"}, desc: {"bs": "pomfrit, sos od šampinjona, začinski puter", "en": "fries, mushroom sauce, herb butter", "de": "Pommes frites, Champignonsauce, Kräuterbutter", "ar": "بطاطس مقلية، صلصة الفطر، زبدة الأعشاب"} },
      { price: "50,00 KM", name: {"bs": "Biftek 250 g", "en": "Beef tenderloin steak 250 g", "de": "Rinderfilet 250 g", "ar": "ستيك فيليه لحم بقري 250 غ"}, desc: {"bs": "pomfrit, sos od šampinjona, začinski puter", "en": "fries, mushroom sauce, herb butter", "de": "Pommes frites, Champignonsauce, Kräuterbutter", "ar": "بطاطس مقلية، صلصة الفطر، زبدة الأعشاب"} },
      { price: "51,00 KM", name: {"bs": "Biftek sa jajetom 250 g", "en": "Beef tenderloin steak with egg 250 g", "de": "Rinderfilet mit Ei 250 g", "ar": "ستيك فيليه لحم بقري مع بيضة 250 غ"}, desc: {"bs": "pomfrit, sos od šampinjona, začinski puter, jaje", "en": "fries, mushroom sauce, herb butter, egg", "de": "Pommes frites, Champignonsauce, Kräuterbutter, Ei", "ar": "بطاطس مقلية، صلصة الفطر، زبدة الأعشاب، بيضة"} },
      { price: "51,00 KM", name: {"bs": "Biftek sa gljivama 250 g", "en": "Beef tenderloin steak with mushrooms 250 g", "de": "Rinderfilet mit Pilzen 250 g", "ar": "ستيك فيليه لحم بقري مع الفطر 250 غ"}, desc: {"bs": "pomfrit, sos od šampinjona, začinski puter, gljive na žaru", "en": "fries, mushroom sauce, herb butter, grilled mushrooms", "de": "Pommes frites, Champignonsauce, Kräuterbutter, gegrillte Pilze", "ar": "بطاطس مقلية، صلصة الفطر، زبدة الأعشاب، فطر مشوي"} }
    ]
  },
  { id: "riba", img: "food_spread.jpg",
    label: {"bs": "Riba", "en": "Fish", "de": "Fisch", "ar": "سمك"},
    note: {"bs": "", "en": "", "de": "", "ar": ""},
    cap: {"bs": "Iz naše kuhinje", "en": "From our kitchen", "de": "Aus unserer Küche", "ar": "من مطبخنا"},
    items: [
      { price: "19,50 KM", name: {"bs": "Pohovani file oslića 200 g", "en": "Breaded hake fillet 200 g", "de": "Paniertes Seehechtfilet 200 g", "ar": "فيليه سمك النازلي المقلي 200 غ"}, desc: {"bs": "pomfrit, salata", "en": "fries, salad", "de": "Pommes frites, Salat", "ar": "بطاطس مقلية، سلطة"} },
      { price: "29,00 KM", name: {"bs": "Losos odrezak 200 g", "en": "Salmon steak 200 g", "de": "Lachssteak 200 g", "ar": "ستيك سلمون 200 غ"}, desc: {"bs": "špinat, pekarski krompir, salata", "en": "spinach, baked potatoes, salad", "de": "Spinat, Ofenkartoffeln, Salat", "ar": "سبانخ، بطاطس بالفرن، سلطة"} }
    ]
  },
  { id: "tjestenina", img: "food_spread.jpg",
    label: {"bs": "Tjestenina", "en": "Pasta", "de": "Pasta", "ar": "معكرونة"},
    note: {"bs": "", "en": "", "de": "", "ar": ""},
    cap: {"bs": "Iz naše kuhinje", "en": "From our kitchen", "de": "Aus unserer Küche", "ar": "من مطبخنا"},
    items: [
      { price: "14,00 KM", name: {"bs": "Spaghetti bolognese", "en": "Spaghetti bolognese", "de": "Spaghetti Bolognese", "ar": "سباغيتي بولونيز"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "14,00 KM", name: {"bs": "Spaghetti funghi", "en": "Spaghetti with mushrooms", "de": "Spaghetti mit Pilzen", "ar": "سباغيتي بالفطر"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "14,00 KM", name: {"bs": "Spaghetti špinat", "en": "Spaghetti with spinach", "de": "Spaghetti mit Spinat", "ar": "سباغيتي بالسبانخ"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "14,00 KM", name: {"bs": "Spaghetti vegetarijanski", "en": "Vegetarian spaghetti", "de": "Vegetarische Spaghetti", "ar": "سباغيتي نباتية"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "14,00 KM", name: {"bs": "Tortiglioni bolognese", "en": "Tortiglioni bolognese", "de": "Tortiglioni Bolognese", "ar": "تورتيليوني بولونيز"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "14,00 KM", name: {"bs": "Tortiglioni funghi", "en": "Tortiglioni with mushrooms", "de": "Tortiglioni mit Pilzen", "ar": "تورتيليوني بالفطر"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "14,00 KM", name: {"bs": "Tortiglioni špinat", "en": "Tortiglioni with spinach", "de": "Tortiglioni mit Spinat", "ar": "تورتيليوني بالسبانخ"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "14,00 KM", name: {"bs": "Tortiglioni vegetarijanski", "en": "Vegetarian tortiglioni", "de": "Vegetarische Tortiglioni", "ar": "تورتيليوني نباتية"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "15,00 KM", name: {"bs": "Tortiglioni al forno", "en": "Baked tortiglioni", "de": "Überbackene Tortiglioni", "ar": "تورتيليوني بالفرن"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "15,00 KM", name: {"bs": "Lasagne al forno", "en": "Lasagne al forno", "de": "Lasagne al forno", "ar": "لازانيا بالفرن"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "15,00 KM", name: {"bs": "Lasagne špinat", "en": "Spinach lasagne", "de": "Spinat-Lasagne", "ar": "لازانيا بالسبانخ"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} }
    ]
  },
  { id: "salate", img: "food_spread.jpg",
    label: {"bs": "Salate", "en": "Salads", "de": "Salate", "ar": "سلطات"},
    note: {"bs": "", "en": "", "de": "", "ar": ""},
    cap: {"bs": "Iz naše kuhinje", "en": "From our kitchen", "de": "Aus unserer Küche", "ar": "من مطبخنا"},
    items: [
      { price: "6,00 KM", name: {"bs": "Svježa salata", "en": "Fresh salad", "de": "Frischer Salat", "ar": "سلطة طازجة"}, desc: {"bs": "paradajz, krastavci, kupus, mrkva", "en": "tomato, cucumbers, cabbage, carrot", "de": "Tomate, Gurken, Kraut, Karotte", "ar": "طماطم، خيار، ملفوف، جزر"} },
      { price: "7,00 KM", name: {"bs": "Svježa salata sa dresingom", "en": "Fresh salad with dressing", "de": "Frischer Salat mit Dressing", "ar": "سلطة طازجة مع صلصة"}, desc: {"bs": "paradajz, krastavci, kupus", "en": "tomato, cucumbers, cabbage", "de": "Tomate, Gurken, Kraut", "ar": "طماطم، خيار، ملفوف"} },
      { price: "8,00 KM", name: {"bs": "Šopska salata", "en": "Shopska salad", "de": "Schopska-Salat", "ar": "سلطة شوبسكا"}, desc: {"bs": "miješana salata, ovčiji sir", "en": "mixed salad, sheep cheese", "de": "gemischter Salat, Schafskäse", "ar": "سلطة مشكلة، جبنة غنم"} },
      { price: "15,00 KM", name: {"bs": "Tunjevina salata", "en": "Tuna salad", "de": "Thunfischsalat", "ar": "سلطة تونة"}, desc: {"bs": "miješana salata, tunjevina, ovčiji sir, kukuruz, grah, masline", "en": "mixed salad, tuna, sheep cheese, sweetcorn, beans, olives", "de": "gemischter Salat, Thunfisch, Schafskäse, Mais, Bohnen, Oliven", "ar": "سلطة مشكلة، تونة، جبنة غنم، ذرة، فاصولياء، زيتون"} },
      { price: "15,00 KM", name: {"bs": "Paradajz-mozzarella salata", "en": "Tomato and mozzarella salad", "de": "Tomaten-Mozzarella-Salat", "ar": "سلطة طماطم وموتزاريلا"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "15,00 KM", name: {"bs": "Di Casa salata", "en": "Di Casa salad", "de": "Di Casa Salat", "ar": "سلطة دي كازا"}, desc: {"bs": "miješana salata, pureća šunka, ovčiji sir, jaje, kukuruz, masline", "en": "mixed salad, turkey ham, sheep cheese, egg, sweetcorn, olives", "de": "gemischter Salat, Putenschinken, Schafskäse, Ei, Mais, Oliven", "ar": "سلطة مشكلة، لحم ديك رومي مدخن، جبنة غنم، بيضة، ذرة، زيتون"} },
      { price: "16,00 KM", name: {"bs": "Chicken salata", "en": "Chicken salad", "de": "Hähnchensalat", "ar": "سلطة دجاج"}, desc: {"bs": "miješana salata, pileći fileti, sir edamer, kukuruz, grah", "en": "mixed salad, chicken fillets, edam cheese, sweetcorn, beans", "de": "gemischter Salat, Hähnchenfilets, Edamer, Mais, Bohnen", "ar": "سلطة مشكلة، فيليه دجاج، جبنة إيدام، ذرة، فاصولياء"} }
    ]
  },
  { id: "supe", img: "food_spread.jpg",
    label: {"bs": "Čorbe i supe", "en": "Soups", "de": "Suppen", "ar": "شوربات"},
    note: {"bs": "", "en": "", "de": "", "ar": ""},
    cap: {"bs": "Iz naše kuhinje", "en": "From our kitchen", "de": "Aus unserer Küche", "ar": "من مطبخنا"},
    items: [
      { price: "7,00 KM", name: {"bs": "Pileća krem supa", "en": "Cream of chicken soup", "de": "Hühnercremesuppe", "ar": "شوربة كريمة الدجاج"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "7,00 KM", name: {"bs": "Šampinjon krem supa", "en": "Cream of mushroom soup", "de": "Champignoncremesuppe", "ar": "شوربة كريمة الفطر"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "9,00 KM", name: {"bs": "Pileća čorba sa povrćem", "en": "Chicken soup with vegetables", "de": "Hühnersuppe mit Gemüse", "ar": "شوربة دجاج بالخضار"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "9,00 KM", name: {"bs": "Gulaš čorba", "en": "Goulash soup", "de": "Gulaschsuppe", "ar": "شوربة غولاش"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "9,00 KM", name: {"bs": "Bolognese čorba", "en": "Bolognese soup", "de": "Bolognese-Suppe", "ar": "شوربة بولونيز"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} }
    ]
  },
  { id: "gotova", img: "food_spread.jpg",
    label: {"bs": "Gotova jela", "en": "Daily dishes", "de": "Tagesgerichte", "ar": "أطباق اليوم"},
    note: {"bs": "", "en": "", "de": "", "ar": ""},
    cap: {"bs": "Iz naše kuhinje", "en": "From our kitchen", "de": "Aus unserer Küche", "ar": "من مطبخنا"},
    items: [
      { price: "13,50 KM", name: {"bs": "Grah sa mesom", "en": "Beans with meat", "de": "Bohnen mit Fleisch", "ar": "فاصولياء باللحم"}, desc: {"bs": "zapečeni, 100 g junetine", "en": "baked, 100 g beef", "de": "überbacken, 100 g Rindfleisch", "ar": "مخبوزة بالفرن، 100 غ لحم بقري"} },
      { price: "18,50 KM", name: {"bs": "Gulaš sa prilogom", "en": "Goulash with a side", "de": "Gulasch mit Beilage", "ar": "غولاش مع طبق جانبي"}, desc: {"bs": "200 g junetine; pire krompir, tjestenina ili pekarski krompir", "en": "200 g beef, mashed potatoes, pasta or baked potatoes", "de": "200 g Rindfleisch, Kartoffelpüree, Nudeln oder Ofenkartoffeln", "ar": "200 غ لحم بقري، بطاطس مهروسة، معكرونة أو بطاطس بالفرن"} }
    ]
  },
  { id: "hladna", img: "food_spread.jpg",
    label: {"bs": "Hladna predjela", "en": "Cold starters", "de": "Kalte Vorspeisen", "ar": "مقبلات باردة"},
    note: {"bs": "", "en": "", "de": "", "ar": ""},
    cap: {"bs": "Iz naše kuhinje", "en": "From our kitchen", "de": "Aus unserer Küche", "ar": "من مطبخنا"},
    items: [
      { price: "6,50 KM", name: {"bs": "Sudžuk 100 g", "en": "Sudžuk (dry-cured sausage) 100 g", "de": "Sudžuk (luftgetrocknete Wurst) 100 g", "ar": "سجق مجفف 100 غ"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "7,50 KM", name: {"bs": "Vlašićki sir 100 g", "en": "Vlašić cheese 100 g", "de": "Vlašić-Käse 100 g", "ar": "جبنة فلاشيتش 100 غ"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "7,50 KM", name: {"bs": "Kajmak 100 g", "en": "Kajmak (clotted cream) 100 g", "de": "Kajmak (Rahmkäse) 100 g", "ar": "قيماق 100 غ"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "9,00 KM", name: {"bs": "Goveđa pečenica 100 g", "en": "Smoked beef 100 g", "de": "Geräuchertes Rindfleisch 100 g", "ar": "لحم بقري مدخن 100 غ"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} }
    ]
  },
  { id: "topla", img: "food_spread.jpg",
    label: {"bs": "Topla predjela i uštipci", "en": "Warm starters & uštipci", "de": "Warme Vorspeisen & Uštipci", "ar": "مقبلات ساخنة وأوشتيبتسي"},
    note: {"bs": "", "en": "", "de": "", "ar": ""},
    cap: {"bs": "Iz naše kuhinje", "en": "From our kitchen", "de": "Aus unserer Küche", "ar": "من مطبخنا"},
    items: [
      { price: "8,50 KM", name: {"bs": "Jaja na oko (4 kom)", "en": "Fried eggs (4)", "de": "Spiegeleier (4 Stk.)", "ar": "بيض مقلي (4 حبات)"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "9,00 KM", name: {"bs": "Omlet sa sirom", "en": "Cheese omelette", "de": "Käseomelett", "ar": "أومليت بالجبن"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "9,00 KM", name: {"bs": "Omlet sa šampinjonima", "en": "Mushroom omelette", "de": "Champignonomelett", "ar": "أومليت بالفطر"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "9,00 KM", name: {"bs": "Omlet sa presovanom puretinom", "en": "Omelette with pressed turkey", "de": "Omelett mit gepresster Pute", "ar": "أومليت بالديك الرومي المضغوط"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "9,00 KM", name: {"bs": "Omlet sa faširanim mesom", "en": "Omelette with minced meat", "de": "Omelett mit Hackfleisch", "ar": "أومليت باللحم المفروم"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "9,00 KM", name: {"bs": "Jaja (2 kom) i kobasice (2 kom)", "en": "Eggs (2) and sausages (2)", "de": "Eier (2 Stk.) und Würstchen (2 Stk.)", "ar": "بيض (2) ونقانق (2)"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "9,50 KM", name: {"bs": "Uštipci", "en": "Uštipci (fried dough balls)", "de": "Uštipci (frittierte Teigbällchen)", "ar": "أوشتيبتسي (كرات عجين مقلية)"}, desc: {"bs": "sir i kajmak, salata", "en": "cheese and kajmak, salad", "de": "Käse und Kajmak, Salat", "ar": "جبن وقيماق، سلطة"} },
      { price: "11,00 KM", name: {"bs": "Uštipci sa presovanom puretinom", "en": "Uštipci with pressed turkey", "de": "Uštipci mit gepresster Pute", "ar": "أوشتيبتسي مع ديك رومي مضغوط"}, desc: {"bs": "sir i kajmak, presovana puretina, salata", "en": "cheese and kajmak, pressed turkey, salad", "de": "Käse und Kajmak, gepresste Pute, Salat", "ar": "جبن وقيماق، ديك رومي مضغوط، سلطة"} },
      { price: "11,00 KM", name: {"bs": "Uštipci sa suhim mesom", "en": "Uštipci with dried meat", "de": "Uštipci mit Trockenfleisch", "ar": "أوشتيبتسي مع لحم مجفف"}, desc: {"bs": "sir i kajmak, suho meso, salata", "en": "cheese and kajmak, dried meat, salad", "de": "Käse und Kajmak, Trockenfleisch, Salat", "ar": "جبن وقيماق، لحم مجفف، سلطة"} }
    ]
  },
  { id: "sendvici", img: "food_spread.jpg",
    label: {"bs": "Domaći topli sendviči", "en": "Home-made warm sandwiches", "de": "Hausgemachte warme Sandwiches", "ar": "سندويشات ساخنة بيتية"},
    note: {"bs": "", "en": "", "de": "", "ar": ""},
    cap: {"bs": "Iz naše kuhinje", "en": "From our kitchen", "de": "Aus unserer Küche", "ar": "من مطبخنا"},
    items: [
      { price: "8,00 KM", name: {"bs": "Sendvič 1", "en": "Sandwich 1", "de": "Sandwich 1", "ar": "ساندويتش 1"}, desc: {"bs": "domaća pogačica, sir, kajmak", "en": "home-made bread, cheese, kajmak", "de": "hausgemachtes Brot, Käse, Kajmak", "ar": "خبز بيتي، جبن، قيماق"} },
      { price: "9,00 KM", name: {"bs": "Sendvič 2", "en": "Sandwich 2", "de": "Sandwich 2", "ar": "ساندويتش 2"}, desc: {"bs": "domaća pogačica, sir, kajmak, pureća šunka", "en": "home-made bread, cheese, kajmak, turkey ham", "de": "hausgemachtes Brot, Käse, Kajmak, Putenschinken", "ar": "خبز بيتي، جبن، قيماق، لحم ديك رومي مدخن"} },
      { price: "9,00 KM", name: {"bs": "Sendvič 3", "en": "Sandwich 3", "de": "Sandwich 3", "ar": "ساندويتش 3"}, desc: {"bs": "domaća pogačica, sir, kajmak, suho meso", "en": "home-made bread, cheese, kajmak, dried meat", "de": "hausgemachtes Brot, Käse, Kajmak, Trockenfleisch", "ar": "خبز بيتي، جبن، قيماق، لحم مجفف"} },
      { price: "9,00 KM", name: {"bs": "Sendvič 4", "en": "Sandwich 4", "de": "Sandwich 4", "ar": "ساندويتش 4"}, desc: {"bs": "domaća pogačica, sir, kajmak, salama", "en": "home-made bread, cheese, kajmak, salami", "de": "hausgemachtes Brot, Käse, Kajmak, Salami", "ar": "خبز بيتي، جبن، قيماق، سلامي"} }
    ]
  },
  { id: "prilozi", img: "food_spread.jpg",
    label: {"bs": "Prilozi i hljeb", "en": "Sides & bread", "de": "Beilagen & Brot", "ar": "أطباق جانبية وخبز"},
    note: {"bs": "Domaću pogačicu uz jela naplaćujemo posebno (1,00 KM).", "en": "Home-made bread with meals is charged separately (1.00 KM).", "de": "Hausgemachtes Brot zu den Gerichten berechnen wir extra (1,00 KM).", "ar": "يُحتسب الخبز البيتي مع الأطباق بشكل منفصل (1.00 KM)."},
    cap: {"bs": "Iz naše kuhinje", "en": "From our kitchen", "de": "Aus unserer Küche", "ar": "من مطبخنا"},
    items: [
      { price: "2,50 KM", name: {"bs": "Majoneza", "en": "Mayonnaise", "de": "Mayonnaise", "ar": "مايونيز"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "2,50 KM", name: {"bs": "Ajvar", "en": "Ajvar (pepper relish)", "de": "Ajvar (Paprikamus)", "ar": "أيفار (معجون الفلفل)"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "4,50 KM", name: {"bs": "Miješano povrće", "en": "Mixed vegetables", "de": "Gemischtes Gemüse", "ar": "خضار مشكلة"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "4,50 KM", name: {"bs": "Pire krompir", "en": "Mashed potatoes", "de": "Kartoffelpüree", "ar": "بطاطس مهروسة"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "4,50 KM", name: {"bs": "Pomfrit", "en": "French fries", "de": "Pommes frites", "ar": "بطاطس مقلية"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "4,50 KM", name: {"bs": "Sos od šampinjona", "en": "Mushroom sauce", "de": "Champignonsauce", "ar": "صلصة الفطر"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "4,50 KM", name: {"bs": "Mladi pečeni krompir", "en": "Roasted new potatoes", "de": "Gebratene junge Kartoffeln", "ar": "بطاطس صغيرة محمرة"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "4,50 KM", name: {"bs": "Tjestenina", "en": "Pasta", "de": "Nudeln", "ar": "معكرونة"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "9,50 KM", name: {"bs": "Gljive sa roštilja", "en": "Grilled mushrooms", "de": "Gegrillte Pilze", "ar": "فطر مشوي"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "1,00 KM", name: {"bs": "Hljeb (porcija)", "en": "Bread (portion)", "de": "Brot (Portion)", "ar": "خبز (حصة)"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "1,00 KM", name: {"bs": "Domaća pogačica", "en": "Home-made bread (pogačica)", "de": "Hausgemachtes Brot (Pogačica)", "ar": "خبز بيتي (بوغاتشيتسا)"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "7,00 KM", name: {"bs": "Lepina sa bijelim lukom", "en": "Garlic flatbread", "de": "Fladenbrot mit Knoblauch", "ar": "خبز بالثوم"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "8,50 KM", name: {"bs": "Salata sos za ponijeti 0,20 l", "en": "Salad dressing to take away 0.20 l", "de": "Salatsauce zum Mitnehmen 0,20 l", "ar": "صلصة سلطة سفري 0.20 ل"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} }
    ]
  },
  { id: "deserti", img: "desserts.jpg",
    label: {"bs": "Deserti", "en": "Desserts", "de": "Desserts", "ar": "حلويات"},
    note: {"bs": "", "en": "", "de": "", "ar": ""},
    cap: {"bs": "Naši deserti", "en": "Our desserts", "de": "Unsere Desserts", "ar": "حلوياتنا"},
    items: [
      { price: "6,00 KM", name: {"bs": "Panna cotta", "en": "Panna cotta", "de": "Panna cotta", "ar": "بانا كوتا"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "6,00 KM", name: {"bs": "Tiramisu", "en": "Tiramisu", "de": "Tiramisu", "ar": "تيراميسو"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "6,00 KM", name: {"bs": "Di Casica", "en": "Di Casica (house dessert)", "de": "Di Casica (Hausdessert)", "ar": "دي كازيتسا (حلوى البيت)"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} },
      { price: "6,00 KM", name: {"bs": "Voćna salata", "en": "Fruit salad", "de": "Obstsalat", "ar": "سلطة فواكه"}, desc: {"bs": "", "en": "", "de": "", "ar": ""} }
    ]
  }
];
