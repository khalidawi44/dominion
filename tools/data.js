// [nom, lon, lat, pays, capitale?]
const C = (s) => s.trim().split('\n').map(l => { const [n, x, y, o, c] = l.split('|'); return [n.trim(), +x, +y, o.trim(), c === '1']; });

exports.countries = {
  FR: ['France', '#3f6fb5'], GB: ['Royaume-Uni', '#b8423a'], DE: ['Empire allemand', '#5c6470'], AH: ['Autriche-Hongrie', '#c9a23a'],
  RU: ['Empire russe', '#4f8a4a'], IT: ['Italie', '#3e9a8a'], OT: ['Empire ottoman', '#a8643a'], ES: ['Espagne', '#d4883a'],
  PT: ['Portugal', '#7a9a3a'], BE: ['Belgique', '#d9c24a'], NL: ['Pays-Bas', '#e07a3a'], CH: ['Suisse', '#b35a7a'],
  DK: ['Danemark', '#c25a5a'], NO: ['Norvège', '#8a4a6a'], SE: ['Suède', '#4a7ab5'], RO: ['Roumanie', '#c9b23a'],
  BG: ['Bulgarie', '#6a9a5a'], RS: ['Serbie', '#9a5a4a'], GR: ['Grèce', '#5aa0c9'], AL: ['Albanie', '#7a3a3a'],
  ME: ['Monténégro', '#8a7a5a'], PE: ['Perse', '#6a8a7a'], US: ['États-Unis', '#4a5ab5'], JP: ['Japon', '#c95a8a'],
  CN: ['Chine', '#b5a05a'], BR: ['Brésil', '#5ab56a'], AR: ['Argentine', '#7ab5d4'], MX: ['Mexique', '#9ab55a'],
  CL: ['Chili', '#b57a5a'], PU: ['Pérou', '#a05ab5'], CO: ['Colombie', '#d4b05a'], SI: ['Siam', '#5ab5a0'],
  ET: ['Éthiopie', '#8ab53a'], AF: ['Afghanistan', '#a08a6a'], NJ: ['Nejd', '#c9b58a']
};

exports.maps = {
  europe: {
    name: 'Europe 1914', bbox: [-12, 28, 50, 67], W: 1600, H: 1250, conic: true, sea: 95,
    cities: C(`
Paris|2.35|48.86|FR|1
Lille|3.06|50.63|FR
Brest|-4.49|48.39|FR
Nantes|-1.55|47.22|FR
Bordeaux|-0.58|44.84|FR
Toulouse|1.44|43.6|FR
Marseille|5.37|43.3|FR
Lyon|4.84|45.76|FR
Nancy|6.18|48.69|FR
Dijon|5.04|47.32|FR
Rouen|1.1|49.44|FR
Alger|3.06|36.75|FR
Oran|-0.64|35.7|FR
Constantine|6.61|36.36|FR
Tunis|10.18|36.8|FR
Rabat|-6.84|34.02|FR
Fès|-4.0|33.4|FR
Ajaccio|8.74|41.92|FR
Ouargla|5.33|31.95|FR
Londres|-0.13|51.5|GB|1
Birmingham|-1.9|52.48|GB
Manchester|-2.24|53.48|GB
Newcastle|-1.61|54.97|GB
Glasgow|-4.25|55.86|GB
Édimbourg|-3.19|56.2|GB
Inverness|-4.22|57.48|GB
Cardiff|-3.18|51.48|GB
Plymouth|-4.14|50.37|GB
Dublin|-6.26|53.35|GB
Belfast|-5.93|54.6|GB
Cork|-8.47|51.9|GB
Le Caire|31.24|30.04|GB
Alexandrie|29.92|31.2|GB
Nicosie|33.36|35.17|GB
Berlin|13.4|52.52|DE|1
Hambourg|9.99|53.55|DE
Cologne|6.96|50.94|DE
Francfort|8.68|50.11|DE
Munich|11.58|48.14|DE
Stuttgart|9.18|48.78|DE
Strasbourg|7.75|48.58|DE
Leipzig|12.37|51.34|DE
Breslau|17.04|51.11|DE
Posen|16.93|52.41|DE
Dantzig|18.65|54.35|DE
Königsberg|20.51|54.71|DE
Kiel|10.13|54.32|DE
Hanovre|9.73|52.37|DE
Vienne|16.37|48.21|AH|1
Budapest|19.04|47.5|AH
Prague|14.42|50.08|AH
Cracovie|19.94|50.06|AH
Lemberg|24.03|49.84|AH
Trieste|13.77|45.65|AH
Zagreb|15.98|45.81|AH
Sarajevo|18.41|43.86|AH
Innsbruck|11.4|47.27|AH
Kolozsvár|23.6|46.77|AH
Czernowitz|25.94|48.29|AH
Brünn|16.6|49.2|AH
Temesvár|21.23|45.75|AH
Saint-Pétersbourg|30.32|59.94|RU|1
Moscou|37.62|55.75|RU
Varsovie|21.01|52.23|RU
Riga|24.1|56.95|RU
Helsingfors|24.94|60.17|RU
Vilna|25.28|54.69|RU
Minsk|27.56|53.9|RU
Kiev|30.52|50.45|RU
Odessa|30.73|46.48|RU
Kharkov|36.23|49.99|RU
Smolensk|32.05|54.78|RU
Arkhangelsk|40.5|64.54|RU
Vologda|39.9|59.2|RU
Kazan|49.1|55.8|RU
Tsaritsyne|44.5|48.7|RU
Rostov|39.7|47.23|RU
Tiflis|44.8|41.7|RU
Bakou|49.87|40.4|RU
Sébastopol|33.9|44.9|RU
Kichinev|28.86|47.0|RU
Reval|24.75|59.44|RU
Voronej|39.2|51.67|RU
Nijni Novgorod|44.0|56.33|RU
Uleåborg|25.47|65.01|RU
Brest-Litovsk|23.7|52.1|RU
Lublin|22.57|51.25|RU
Kuopio|27.68|62.89|RU
Petrozavodsk|34.35|61.79|RU
Samara|50.1|53.2|RU
Astrakhan|48.03|46.35|RU
Rome|12.5|41.9|IT|1
Milan|9.19|45.46|IT
Turin|7.69|45.07|IT
Venise|12.33|45.44|IT
Florence|11.26|43.77|IT
Naples|14.27|40.85|IT
Bari|16.87|41.12|IT
Palerme|13.36|37.9|IT
Cagliari|9.11|39.6|IT
Tripoli|13.19|32.89|IT
Benghazi|20.07|32.12|IT
Reggio|16.2|38.9|IT
Constantinople|28.98|41.01|OT|1
Andrinople|26.56|41.68|OT
Smyrne|27.14|38.42|OT
Brousse|29.06|40.19|OT
Angora|32.86|39.93|OT
Konya|32.49|37.87|OT
Trébizonde|39.72|41.0|OT
Erzurum|41.27|39.9|OT
Adana|35.32|37.0|OT
Alep|37.16|36.2|OT
Damas|36.29|33.51|OT
Jérusalem|35.21|31.77|OT
Mossoul|43.13|36.34|OT
Sivas|37.0|39.75|OT
Bagdad|44.36|33.31|OT
Médine|39.6|28.6|OT
Madrid|-3.7|40.42|ES|1
Barcelone|2.17|41.39|ES
Séville|-5.98|37.39|ES
Valence|-0.38|39.47|ES
Bilbao|-2.93|43.26|ES
La Corogne|-8.41|43.36|ES
Saragosse|-0.88|41.65|ES
Lisbonne|-9.14|38.72|PT|1
Porto|-8.61|41.15|PT
Bruxelles|4.35|50.85|BE|1
Anvers|4.4|51.22|BE
Amsterdam|4.9|52.37|NL|1
Berne|7.45|46.95|CH|1
Copenhague|12.57|55.68|DK|1
Aarhus|9.6|56.2|DK
Kristiania|10.75|59.91|NO|1
Bergen|5.32|60.39|NO
Trondheim|10.4|63.43|NO
Stockholm|18.07|59.33|SE|1
Göteborg|11.97|57.71|SE
Malmö|13.6|56.0|SE
Sundsvall|17.3|62.39|SE
Luleå|21.5|66.0|SE
Bucarest|26.1|44.43|RO|1
Iași|27.6|47.16|RO
Craiova|23.8|44.32|RO
Constanța|28.65|44.17|RO
Ploiești|25.6|45.3|RO
Sofia|23.32|42.7|BG|1
Varna|27.91|43.21|BG
Plovdiv|24.75|42.15|BG
Belgrade|20.46|44.79|RS|1
Niš|21.9|43.32|RS
Uskub|21.43|42.0|RS
Athènes|23.73|37.98|GR|1
Salonique|22.94|40.64|GR
Ioannina|20.85|39.67|GR
La Canée|24.5|35.3|GR
Durazzo|19.75|41.0|AL|1
Cetinje|19.1|42.6|ME|1
Tabriz|46.29|38.08|PE|1
Téhéran|49.5|35.69|PE`)
  },
  monde: {
    name: 'Monde 1914', bbox: [-170, -50, 180, 76], W: 2400, H: 1150, conic: false, sea: 120,
    cities: C(`
Londres|-0.13|51.5|GB|1
Édimbourg|-3.19|56.5|GB
Dublin|-7.5|53.3|GB
Ottawa|-75.7|45.42|GB
Vancouver|-123.1|50.5|GB
Winnipeg|-97.14|51.5|GB
Halifax|-63.57|46.5|GB
Baie d'Hudson|-90|60|GB
Yukon|-135|63|GB
Grand Nord|-110|67|GB
Le Caire|31.24|30.04|GB
Khartoum|32.53|15.5|GB
Lagos|3.38|8.0|GB
Nairobi|36.82|-1.29|GB
Le Cap|20.42|-32.0|GB
Johannesburg|28.05|-26.2|GB
Salisbury|31.05|-15.83|GB
Delhi|77.2|28.6|GB
Bombay|74.88|19.08|GB
Calcutta|88.36|23.57|GB
Madras|79.27|13.08|GB
Karachi|67.0|26.86|GB
Rangoun|96.16|18.84|GB
Singapour|102.5|3.0|GB
Sydney|149.2|-32.87|GB
Melbourne|144.96|-37.0|GB
Perth|117.86|-28.95|GB
Darwin|132.84|-15.46|GB
Brisbane|149.03|-24.47|GB
Alice Springs|134|-24|GB
Wellington|174.78|-40.29|GB
Aden|45.03|14.0|GB
Paris|2.35|48.86|FR|1
Marseille|4.37|44.3|FR
Alger|3.06|33.75|FR
Dakar|-15.44|14.69|FR
Bamako|-6.0|14.64|FR
Tombouctou|-3.0|20.0|FR
Fort-Lamy|17.04|14.13|FR
Brazzaville|13.28|-2.27|FR
Hanoï|104.85|21.03|FR
Saïgon|106.66|12.76|FR
Tananarive|46.52|-18.88|FR
Rabat|-6.84|32.02|FR
Berlin|13.4|52.52|DE|1
Munich|10.58|48.84|DE
Douala|11.7|4.05|DE
Windhoek|17.08|-22.56|DE
Dar es Salam|36.28|-6.79|DE
Lomé|1.22|10.13|DE
Saint-Pétersbourg|30.32|59.94|RU|1
Moscou|37.62|55.75|RU
Varsovie|21.01|52.23|RU
Kiev|30.52|50.45|RU
Odessa|33.73|47.48|RU
Tiflis|44.8|42.7|RU
Tachkent|69.24|41.3|RU
Achgabat|58.38|38.95|RU
Omsk|73.37|54.98|RU
Iekaterinbourg|60.6|57.84|RU
Samara|50.1|53.2|RU
Arkhangelsk|43.5|64.54|RU
Irkoutsk|104.3|54.29|RU
Krasnoïarsk|92.87|58.0|RU
Iakoutsk|129.73|62.03|RU
Vladivostok|134.89|45.12|RU
Khabarovsk|135.07|52.48|RU
Okhotsk|148.2|61.36|RU
Anadyr|170.5|65.73|RU
Semipalatinsk|80.25|49.4|RU
Turukhansk|87.98|66.8|RU
Tobolsk|68.25|61.2|RU
Helsingfors|25.94|62.17|RU
Washington|-77.04|38.9|US|1
New York|-74.0|41.71|US
Chicago|-87.63|41.88|US
La Nouvelle-Orléans|-90.07|31.95|US
Denver|-104.99|39.74|US
San Francisco|-121.42|37.77|US
Seattle|-121.33|46.6|US
Dallas|-98.8|32.78|US
Atlanta|-84.39|33.75|US
Los Angeles|-116.24|34.05|US
Minneapolis|-93.26|45.98|US
Juneau|-145.42|62.3|US
Manille|121.98|15.6|US
Tokyo|139.69|36.69|JP|1
Osaka|134.5|34.69|JP
Séoul|127.48|37.57|JP
Sapporo|142.35|43.36|JP
Taipei|121.06|23.53|JP
Pékin|116.4|39.9|CN|1
Shanghai|119.47|31.23|CN
Canton|113.26|23.73|CN
Chongqing|106.55|29.56|CN
Wuhan|113.3|30.59|CN
Moukden|123.43|43.8|CN
Lhassa|91.1|31.65|CN
Ouroumtchi|87.6|43.8|CN
Lanzhou|103.8|36.06|CN
Kunming|102.7|25.04|CN
Ourga|106.9|46.92|CN
Kachgar|76|39.5|CN
Vienne|16.37|48.21|AH|1
Budapest|20.04|46.5|AH
Rome|12.5|42.9|IT|1
Tripoli|15.19|30.89|IT
Mogadiscio|45.32|4.04|IT
Asmara|38.93|16.33|IT
Constantinople|28.98|40.01|OT|1
Angora|34.86|39.13|OT
Bagdad|44.36|33.31|OT
Damas|37.29|32.51|OT
Médine|40.6|24.47|OT
Madrid|-3.7|40.42|ES|1
Lisbonne|-8.14|39.5|PT|1
Luanda|15.23|-10.84|PT
Lourenço Marques|35.57|-21.97|PT
Amsterdam|5.9|52.37|NL|1
Batavia|110.85|-7.21|NL
Medan|100.67|0.59|NL
Makassar|119.4|-3.15|NL
Bornéo|114|1|NL
Bruxelles|4.35|50.6|BE|1
Élisabethville|26.48|-10.66|BE
Stanleyville|23.2|0.52|BE
Stockholm|16.07|61.33|SE|1
Kristiania|9.75|61.91|NO|1
Copenhague|10.57|55.68|DK|1
Groenland|-45|70|DK
Rio de Janeiro|-45.17|-21.91|BR|1
Manaus|-61.02|-4.12|BR
Recife|-38.88|-8.05|BR
Porto Alegre|-53.23|-29.03|BR
Cuiabá|-55.1|-13.6|BR
Buenos Aires|-60.38|-34.6|AR|1
Córdoba|-65.18|-28.42|AR
Patagonie|-68.5|-43.86|AR
Santiago|-70.67|-33.45|CL|1
Lima|-75.04|-11.05|PU|1
Bogota|-74.07|4.71|CO|1
Caracas|-66.9|8.48|CO
Mexico|-100.13|20.43|MX|1
Monterrey|-104.3|27.67|MX
Téhéran|52.39|33.69|PE|1
Kaboul|67.17|33.53|AF|1
Bangkok|100.5|15.75|SI|1
Addis-Abeba|38.74|9.03|ET|1
Riyad|46.7|23.7|NJ|1
Bucarest|25.1|45.43|RO|1
Belgrade|20.46|43.79|RS|1
Sofia|25.32|42.7|BG|1
Athènes|22.73|39.0|GR|1`)
  },
  balkans: {
    name: 'Balkans 1914', bbox: [12, 34.3, 36, 48.8], W: 1500, H: 1150, conic: true, sea: 70,
    cities: C(`
Vienne|16.37|48.21|AH|1
Budapest|19.04|47.5|AH
Zagreb|15.98|45.81|AH
Sarajevo|18.41|43.86|AH
Trieste|13.77|45.65|AH
Szeged|20.15|46.25|AH
Kolozsvár|23.6|46.77|AH
Temesvár|21.23|45.75|AH
Mostar|17.8|43.34|AH
Pécs|18.23|46.07|AH
Czernowitz|25.94|48.29|AH
Brassó|25.6|45.65|AH
Debrecen|21.63|47.53|AH
Raguse|18.09|42.65|AH
Belgrade|20.46|44.79|RS|1
Niš|21.9|43.32|RS
Uskub|21.43|42.0|RS
Kragujevac|20.91|44.01|RS
Monastir|21.33|41.03|RS
Prizren|20.74|42.21|RS
Cetinje|19.0|42.6|ME|1
Durazzo|19.75|41.32|AL|1
Valona|19.69|40.47|AL
Sofia|23.32|42.7|BG|1
Varna|27.91|43.21|BG
Plovdiv|24.75|42.15|BG
Roustchouk|25.95|43.85|BG
Bourgas|27.47|42.5|BG
Vidin|22.88|43.99|BG
Bucarest|26.1|44.43|RO|1
Iași|27.6|47.16|RO
Craiova|23.8|44.32|RO
Constanța|28.65|44.17|RO
Galați|28.05|45.43|RO
Ploiești|26.02|44.94|RO
Athènes|23.73|37.98|GR|1
Salonique|22.94|40.64|GR
Ioannina|20.85|39.67|GR
Patras|21.73|38.25|GR
Larissa|22.42|39.64|GR
Kavala|24.4|40.94|GR
La Canée|24.5|35.3|GR
Kalamata|22.1|37.04|GR
Constantinople|28.98|41.01|OT|1
Andrinople|26.56|41.68|OT
Smyrne|27.14|38.42|OT
Brousse|29.06|40.19|OT
Ismid|29.92|40.77|OT
Gallipoli|26.67|40.41|OT
Balıkesir|27.88|39.65|OT
Aydın|28.4|37.85|OT
Eskişehir|30.52|39.78|OT
Konya|32.49|37.87|OT
Angora|32.86|39.93|OT
Antalya|30.7|36.9|OT
Kastamonu|33.78|41.38|OT
Rome|12.5|41.9|IT|1
Naples|14.6|40.85|IT
Bari|16.87|41.12|IT
Reggio|16.2|38.9|IT
Palerme|13.36|37.9|IT
Ancône|13.5|43.6|IT
Rhodes|28.0|36.2|IT
Odessa|30.73|46.48|RU|1
Kichinev|28.86|47.0|RU
Sébastopol|33.9|44.9|RU
Kherson|32.6|46.63|RU`)
  }
};
