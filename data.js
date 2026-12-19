/* Catálogo, mini-pantallas y textos (ES / EN) */

/* Mini pantallas de teléfono para cada creación */
window.CO_SCREENS = {
  amor:{bg:"linear-gradient(180deg,#7A0F2E,#22040E)",c:"#FFEFF3",s:{es:"Para",en:"For"},t:{es:"Mi amor",en:"My love"},emo:"💝",pill:{es:"Girar la ruleta",en:"Spin the wheel"}},
  mama:{bg:"linear-gradient(180deg,#5A1838,#3F0F27)",c:"#FFF4F7",s:{es:"Para ti",en:"For you"},t:{es:"Mamá",en:"Mom"},emo:"💐",pill:{es:"3 giros de regalo",en:"3 gift spins"}},
  cumple:{bg:"linear-gradient(180deg,#3A1A5E,#0E0A18)",c:"#FFF7E6",s:{es:"Feliz cumple",en:"Happy birthday"},t:{es:"Karla",en:"Karla"},emo:"🥂",pill:{es:"Gira tu regalo",en:"Spin your gift"}},
  papa:{bg:"linear-gradient(180deg,#1F3A5C,#0A1422)",c:"#FFF6E6",s:{es:"Para el mejor",en:"For the best"},t:{es:"Papá",en:"Dad"},emo:"🏆",pill:{es:"Gira y gana",en:"Spin & win"}},
  cal:{bg:"linear-gradient(180deg,#0F1630,#1A2347)",c:"#F2F5FF",s:{es:"Para Mariana",en:"For Mariana"},t:{es:"24 días",en:"24 days"},doors:["#D7263D","#1B7A5A","#E9A93A","#3C5AA6"]},
  lejos:{bg:"linear-gradient(180deg,#1B2A5C,#5A1838)",c:"#FFF4F7",s:{es:"Para Mamá",en:"For Mom"},t:{es:"Te extraño",en:"Missing you"},emo:"🌎💌",pill:{es:"Enviar un abrazo",en:"Send a hug"}},
  toda:{bg:"linear-gradient(180deg,#14304F,#0B1A2E)",c:"#F7F1E3",s:{es:"Para Daniela",en:"For Daniela"},t:{es:"¡Lo lograste!",en:"You did it!"},emo:"🎓",pill:{es:"Lanzar el birrete",en:"Toss the cap"}},
  ruleta:{bg:"linear-gradient(180deg,#7A0F2E,#22040E)",c:"#FFF4F7",s:{es:"Hazla tú",en:"DIY"},t:{es:"Tu ruleta",en:"Your wheel"},emo:"🎡",pill:{es:"Escribe tus premios",en:"Write your prizes"}},
  yo:{bg:"linear-gradient(180deg,#FFF4F7,#F6D6DF)",c:"#5A1838",s:{es:"Hazlo tú",en:"DIY"},t:{es:"Tu calendario",en:"Your calendar"},emo:"✍️",pill:{es:"Llenar con ideas ✨",en:"Fill with ideas ✨"}},
  taco:{bg:"linear-gradient(180deg,#0F4A44,#06201E)",c:"#F2FFFB",s:{es:"Los Primos",en:"Los Primos"},t:{es:"Gira y gana",en:"Spin & win"},emo:"🌮",pill:{es:"¡Girar ahora!",en:"Spin now!"}},
  flor:{bg:"linear-gradient(180deg,#FFE3EC,#FFF6F8)",c:"#5A1530",s:{es:"Florería Pétalos",en:"Pétalos Florist"},t:{es:"San Valentín",en:"Valentine’s"},emo:"💐",pill:{es:"Girar la ruleta",en:"Spin the wheel"}},
  salon:{bg:"linear-gradient(180deg,#5B1F3C,#8A4B68)",c:"#FFF7EE",s:{es:"Bella Rosa",en:"Bella Rosa"},t:{es:"Promos",en:"Deals"},doors:["#E58BA5","#C69A5A","#B33A62","#FFF7EE"]},
  pan:{bg:"linear-gradient(180deg,#F4A6B8,#FFD66B)",c:"#4A2C21",s:{es:"Dulce Hogar",en:"Dulce Hogar"},t:{es:"Gira y gana",en:"Spin & win"},emo:"🥐",pill:{es:"⭐ 3/8 sellos",en:"⭐ 3/8 stamps"}}
};

/* Catálogo. price = número para ordenar; desde = true si es "Desde $X" */
window.CO_ITEMS = [
  {id:"ruleta",k:"ruleta",cat:"tarjetas",url:"crea-tu-ruleta.html",nuevo:true,price:9.99,desde:false,diy:true,
   es:["Crea tu propia ruleta™","Elige la ocasión y los colores, escribe tus premios, pruébala y recíbela al instante."],
   en:["Create your own wheel™","Pick the occasion and colors, write your prizes, try it and get it instantly."]},
  {id:"distancia",k:"lejos",cat:"tarjetas",url:"distancia.html",nuevo:true,price:15,desde:true,
   es:["Te recuerdo en la distancia™","Para quien vive en otro país o no se pueden ver: un mensaje, un abrazo virtual y una ruleta de promesas. También para felicitar a distancia."],
   en:["Missing you from afar™","For loved ones in another country or who can’t meet: a message, a virtual hug and a promise wheel. Also to celebrate from afar."]},
  {id:"toda",k:"toda",cat:"tarjetas",url:"tarjeta.html",nuevo:true,price:15,desde:true,
   es:["Tarjetas para toda ocasión™","Aniversario, graduación, XV años, boda, bautizo, primera comunión, bebé, jubilación, que te mejores, gracias, condolencias y aniversario luctuoso (para cualquier ser querido). Con mensaje, animación y ruleta."],
   en:["Cards for every occasion™","Anniversary, graduation, quinceañera, wedding, baptism, first communion, new baby, retirement, get well, thank you, condolences and remembrance (for any loved one). With message, animation and wheel."]},
  {id:"amor",k:"amor",cat:"tarjetas",url:"san-valentin.html",nuevo:true,price:15,desde:true,
   es:["San Valentín™","Tarjeta que se abre con un mensaje de amor y una ruleta de vales románticos."],
   en:["Valentine’s Day™","A card that opens with a love note and a wheel of romantic coupons."]},
  {id:"mama",k:"mama",cat:"tarjetas",url:"para-mama.html",nuevo:true,price:15,desde:true,
   es:["Para mamá™","Un detalle elegante para el 10 de mayo o su cumpleaños, con 3 giros de regalos."],
   en:["For Mom™","An elegant gift for Mother’s Day or her birthday, with 3 gift spins."]},
  {id:"cumple",k:"cumple",cat:"tarjetas",url:"cumpleanos-karla.html",price:15,desde:true,
   es:["Cumpleaños™","Glamour, confeti y una ruleta de regalos que cumplen sus amistades o su familia."],
   en:["Birthday™","Glamour, confetti and a gift wheel their friends or family make come true."]},
  {id:"papa",k:"papa",cat:"tarjetas",url:"dia-del-padre.html",price:15,desde:true,
   es:["Día del Padre™","Para el mejor papá: carne asada, partido, siesta… ¡lo que le toque en la ruleta!"],
   en:["Father’s Day™","For the best dad: cookout, the game, a nap… whatever the wheel picks!"]},
  {id:"cal",k:"cal",cat:"calendarios",url:"calendario-mariana.html",price:25,desde:true,
   es:["Calendario de sorpresas™","24 puertitas con mensajes, recuerdos y vales. Cada una se abre solo en su día."],
   en:["Surprise calendar™","24 little doors with messages, memories and coupons. Each one opens only on its day."]},
  {id:"yo",k:"yo",cat:"calendarios",url:"crea-tu-calendario.html",price:12.99,desde:false,diy:true,
   es:["Créalo tú mismo™","Arma tu calendario en 5 minutos con nuestras ideas y recíbelo al instante."],
   en:["Make it yourself™","Build your calendar in 5 minutes with our ideas and get it instantly."]},
  {id:"taco",k:"taco",cat:"negocios",url:"taqueria-los-primos.html",nuevo:true,price:100,desde:true,
   es:["Ruleta para restaurante™","Los clientes giran, ganan un taco o un descuento y regresan a cobrarlo."],
   en:["Restaurant prize wheel™","Customers spin, win a taco or a discount and come back to claim it."]},
  {id:"flor",k:"flor",cat:"negocios",url:"floreria-petalos.html",nuevo:true,price:100,desde:true,
   es:["Promoción de temporada™","Ruleta de San Valentín para una florería: más pedidos en su semana más fuerte."],
   en:["Seasonal promotion™","A Valentine’s wheel for a florist: more orders in their busiest week."]},
  {id:"salon",k:"salon",cat:"negocios",url:"bella-rosa.html",price:150,desde:true,
   es:["Calendario de promociones™","Una oferta nueva cada día con código y cita por WhatsApp. Para cualquier temporada."],
   en:["Promo calendar™","A new deal every day with a code and WhatsApp booking. For any season."]},
  {id:"pan",k:"pan",cat:"negocios",url:"panaderia-dulce-hogar.html",price:100,desde:true,
   es:["Ruleta y tarjeta de lealtad™","Gira y gana, más tarjeta de sellos digital. En español e inglés."],
   en:["Prize wheel & loyalty™","Spin to win, plus a digital stamp card. In Spanish and English."]}
];

/* Lo que incluye cada tipo de creación (se muestra en la vista rápida) */
window.CO_INCLUDES = {
  tarjetas:{
    es:["Mensaje personalizado con sus nombres","Ruleta con los premios o vales que tú elijas","Tus colores y fotos","Enlace para compartir por WhatsApp, mensaje o redes","Funciona en cualquier celular, sin descargar nada"],
    en:["Personalized message with your names","A wheel with the prizes or coupons you choose","Your colors and photos","A link to share by WhatsApp, text or social media","Works on any phone, nothing to download"]},
  calendarios:{
    es:["Puertitas que se abren una por día","Mensajes, recuerdos, fotos y vales","Tus colores y nombres","Enlace para compartir","Funciona en cualquier celular, sin descargar nada"],
    en:["Little doors that open one per day","Messages, memories, photos and coupons","Your colors and names","A shareable link","Works on any phone, nothing to download"]},
  negocios:{
    es:["Diseño con el nombre, logo y colores de tu negocio","Premios, descuentos o promociones que tú defines","Botón para que el cliente te escriba por WhatsApp","Español, inglés o los dos","Enlace y código QR para tu local o redes"],
    en:["Design with your business name, logo and colors","Prizes, discounts or deals you define","A button so customers can message you on WhatsApp","Spanish, English or both","A link and QR code for your shop or social media"]}
};

/* Premios de ejemplo para la ruleta de prueba */
window.CO_WHEEL = {
  es:["Una cena","Masaje 💆","Película 🎬","Desayuno en la cama","Un abrazo largo","Salida sorpresa"],
  en:["A dinner","Massage 💆","Movie night 🎬","Breakfast in bed","A long hug","Surprise outing"]
};

/* Ideas listas para la ruleta de prueba (botones rápidos) */
window.CO_PRESETS = [
  {id:"pareja",emo:"💝",es:["Pareja","Una cena","Masaje 💆","Película 🎬","Desayuno en la cama","Un abrazo largo","Salida sorpresa"],
                        en:["Couple","A dinner","Massage 💆","Movie night 🎬","Breakfast in bed","A long hug","Surprise outing"]},
  {id:"familia",emo:"🏡",es:["Familia","Noche de juegos 🎲","Helado 🍦","Tú eliges la cena","Día de parque","Pijamada en la sala","Postre sorpresa"],
                         en:["Family","Game night 🎲","Ice cream 🍦","You pick dinner","Park day","Living-room sleepover","Surprise dessert"]},
  {id:"amigas",emo:"🥂",es:["Amistades","Café invitado ☕","Karaoke 🎤","Día de spa","Brunch","Maratón de series","Paseo sorpresa"],
                        en:["Friends","Coffee on me ☕","Karaoke 🎤","Spa day","Brunch","Series marathon","Surprise trip"]},
  {id:"negocio",emo:"🏪",es:["Negocio","10 % menos","Bebida gratis 🥤","2x1","Postre gratis","15 % menos","¡Otra vez!"],
                         en:["Business","10% off","Free drink 🥤","2 for 1","Free dessert","15% off","Try again!"]}
];

/* Fechas especiales para el aviso de temporada.
   m = mes (1-12), d = día; o bien "dom3" = tercer domingo del mes.
   item = la creación que se abre al tocar el aviso. */
window.CO_SEASONS = [
  {id:"valentin",m:2,d:14,emo:"💝",item:"amor",es:"San Valentín",en:"Valentine’s Day"},
  {id:"mama",m:5,d:10,emo:"💐",item:"mama",es:"el Día de las Madres",en:"Mother’s Day (May 10)"},
  {id:"papa",m:6,dom3:true,emo:"🏆",item:"papa",es:"el Día del Padre",en:"Father’s Day"},
  {id:"navidad",m:12,d:1,emo:"🎄",item:"cal",es:"el calendario de diciembre",en:"the December calendar"},
  {id:"navidad2",m:12,d:24,emo:"🎁",item:"cal",es:"Navidad",en:"Christmas"}
];

/* Muestra del calendario de sorpresas (24 puertitas) */
window.CO_CAL = {
  es:["Hoy te toca un abrazo de 20 segundos 🤗","Vale por un chocolate caliente ☕","Recuerdo: el día que nos conocimos 💭","Vale por una película que tú elijas 🎬","Te quiero más que ayer ❤️","Vale por un desayuno en la cama 🥞","Canción del día: la nuestra 🎶","Vale por un masaje de 10 minutos 💆","Hoy no lavas los trastes 🍽️","Foto sorpresa: busca debajo de tu almohada 📸","Vale por una salida a donde quieras 🚗","Eres mi persona favorita ⭐","Vale por un postre 🍰","Hoy decides la cena 🌮","Recuerdo: nuestro mejor viaje ✈️","Vale por una noche de juegos 🎲","Tu sonrisa me alegra el día 😊","Vale por un paseo de noche 🌙","Mira por la ventana: ¡hay algo para ti! 🎈","Vale por una carta escrita a mano ✉️","Tres cosas que amo de ti: … 💌","Vale por un día sin alarmas ⏰","Mañana es la gran sorpresa… 🤫","¡Feliz Navidad! Tu regalo te espera 🎁"],
  en:["Today you get a 20-second hug 🤗","Coupon: one hot chocolate ☕","Memory: the day we met 💭","Coupon: a movie of your choice 🎬","I love you more than yesterday ❤️","Coupon: breakfast in bed 🥞","Song of the day: ours 🎶","Coupon: a 10-minute massage 💆","No dishes for you today 🍽️","Surprise photo: look under your pillow 📸","Coupon: an outing anywhere you want 🚗","You’re my favorite person ⭐","Coupon: one dessert 🍰","You pick dinner tonight 🌮","Memory: our best trip ✈️","Coupon: a game night 🎲","Your smile makes my day 😊","Coupon: a night walk 🌙","Look out the window: something’s there for you! 🎈","Coupon: a handwritten letter ✉️","Three things I love about you: … 💌","Coupon: a day without alarms ⏰","Tomorrow is the big surprise… 🤫","Merry Christmas! Your gift is waiting 🎁"]
};

window.CO_T = {
  es:{
    nav_crea:"Creaciones",nav_prueba:"Pruébala",nav_como:"Cómo funciona",nav_faq:"Preguntas",nav_pedido:"Pedir",
    menu:"Menú",tema:"Cambiar tema",
    lema:"Crea tu propio calendario o ruleta de sorpresas, descuentos, cupones y artículos gratis.",
    hp:"Tarjetas, calendarios y ruletas digitales elegantes, llamativas y hechas para sorprender. La gente las abre, las juega y las comparte.",
    cta1:"Ver creaciones",cta2:"Pedir la mía por WhatsApp",
    t1:"Entrega en 24–48 h",t2:"Español e inglés",t3:"Se comparte con un enlace",
    m_s:"nuestras",m_t:"Creaciones",m_p:"Toca cualquiera para ver los detalles y probarla. Todo se personaliza con tus nombres, fotos y colores.",
    f_todo:"Todo",f_tarjetas:"💝 Tarjetas con ruleta",f_calendarios:"🎄 Calendarios",f_negocios:"🏪 Negocios",
    buscar:"Buscar: mamá, distancia, cumpleaños, restaurante…",orden:"Ordenar",o_dest:"Destacados",o_bajo:"Precio: menor a mayor",o_alto:"Precio: mayor a menor",
    vacio:"No encontramos creaciones con esa búsqueda.",limpiar:"Ver todo",
    ver:"Ver detalles",muestra:"Probar muestra en vivo",pedir_esta:"Quiero esta",nuevo:"Nuevo",desde:"Desde",instante:"Al instante",
    incluye:"Qué incluye",cerrar:"Cerrar",
    cat_tarjetas:"Tarjeta con ruleta",cat_calendarios:"Calendario",cat_negocios:"Para negocios",
    w_s:"pruébala",w_t:"Gira la ruleta",w_p:"Así se siente recibir una de nuestras tarjetas. Escribe tus propios premios y gira.",
    w_girar:"¡Girar!",w_editar:"Escribe tus premios (uno por línea, de 2 a 10)",w_aplicar:"Actualizar ruleta",w_reset:"Restablecer",
    w_gana:"¡Te tocó!",w_quiero:"Quiero una así",w_otra:"Girar otra vez",w_min:"Escribe al menos 2 premios.",
    c_s:"así de fácil",c_t:"Cómo funciona",
    p1t:"Elige tu diseño",p1:"Mira las creaciones y escríbeme cuál te gusta.",
    p2t:"Cuéntame tu historia",p2:"Respondes unas preguntas sencillas por WhatsApp y apartas con el {a} %.",
    p3t:"Recibe tu enlace",p3:"En 24 a 48 horas te mando el borrador, lo revisas y listo para compartir.",
    b_s:"bilingüe",b_t:"En español, en inglés o en los dos",b_p:"Para familias donde los abuelos hablan español y los nietos inglés, y para negocios que quieren llegar a toda su comunidad.",
    o_s:"tu pedido",o_t:"Arma tu pedido",o_p:"Llena lo que sepas y te llega todo listo por WhatsApp. Nada se cobra hasta que confirmemos los detalles.",
    o_prod:"¿Qué te gustaría?",o_elige:"Elige una creación…",o_otro:"Otra idea / aún no lo decido",
    o_nombre:"Tu nombre",o_para:"¿Para quién es? (nombre)",o_ocasion:"Ocasión o negocio",o_ocasion_ph:"Ej.: aniversario, cumpleaños de mi mamá, mi taquería…",
    o_idioma:"Idioma",o_es:"Español",o_en:"Inglés",o_ambos:"Los dos",
    o_fecha:"¿Para cuándo la necesitas?",o_notas:"Ideas, premios o detalles",o_notas_ph:"Colores, frases, premios, fotos que quieres incluir…",
    o_enviar:"Enviar pedido por WhatsApp",o_guardado:"Tu borrador se guarda en este dispositivo.",o_borrar:"Borrar formulario",
    o_req:"Elige una creación y escribe tu nombre.",o_fecha_err:"La fecha ya pasó.",o_rapido:"Para menos de 2 días pregúntame primero si hay espacio.",
    o_resumen:"Resumen",o_precio:"Precio de referencia",o_anticipo:"Anticipo para apartar",
    q_s:"dudas",q_t:"Preguntas frecuentes",
    q1:"¿Cómo la recibo y cómo la comparto?",a1:"Te mando un enlace. Lo puedes enviar por WhatsApp, mensaje, correo o redes. Quien lo recibe lo abre en su celular o computadora, sin descargar nada.",
    q2:"¿Cuánto tarda?",a2:"Las creaciones personalizadas tardan de 24 a 48 horas desde que me das los detalles. Las de “Hazlo tú” las recibes al instante.",
    q3:"¿Cómo se paga?",a3:"Apartas con el {a} % de anticipo y pagas el resto cuando apruebas el diseño final. Te paso las formas de pago por WhatsApp.",
    q4:"¿Puedo pedir cambios?",a4:"Sí. Te mando un borrador para que lo revises y ajustamos textos, colores o premios antes de entregarlo.",
    q5:"¿Sirve para mi negocio?",a5:"Sí. Las ruletas y calendarios de promociones atraen clientes, les dan un motivo para volver y se comparten solas. Incluyen tu logo, colores y un botón de WhatsApp.",
    q6:"¿Puede ser en inglés o en los dos idiomas?",a6:"Claro. Puede ser en español, en inglés o bilingüe, para que toda la familia o toda tu clientela la disfrute.",
    f_t:"¿Quieres sorprender a alguien?",f_p:"Escríbeme y te ayudo a elegir la mejor opción para tu regalo o tu negocio.",
    foot:"Tarjetas y calendarios personalizados",derechos:"Todos los derechos reservados.",
    hablemos:"Hablemos",arriba:"Volver arriba",copiado:"¡Enlace copiado!",compartir:"Compartir",
    wa:"¡Hola! Vi las creaciones de Creaciones Orozco™ y me interesa una 😊",
    wa_item:"¡Hola! Me interesa la creación “{n}” de Creaciones Orozco™ 😊",
    wa_wheel:"¡Hola! Probé la ruleta en su página y quiero una así 🎡",
    nav_neg:"Negocios",
    s_hoy:"¡{o} es hoy! {e}",s_dias:"{e} Faltan {n} días para {o}",s_manana:"{e} ¡{o} es mañana!",s_antes:"Pide la tuya antes del {f}",s_ultimo:"Pregúntame si aún hay espacio",s_ver:"Ver",s_cerrar:"Cerrar aviso",
    oc_t:"¿Qué quieres celebrar?",oc_amor:"Amor",oc_mama:"Mamá",oc_cumple:"Cumpleaños",oc_papa:"Papá",oc_navidad:"Navidad",oc_negocio:"Mi negocio",oc_mas:"Más ocasiones",
    rb_t:"Descuento para mis primeros clientes",rb_p:"Gira la ruleta y gana hasta 25 % de descuento en tu primera creación.",rb_b:"Girar la ruleta →",
    nv_t:"¡Ya llegó la Navidad!",nv_p:"Abre mi tarjeta navideña: trae un regalo para ti y puedes compartirla con tu familia.",nv_b:"Abrir tarjeta →",
    ca_t:"Cumpleaños y aniversarios",ca_p:"Todos los días alguien cumple. Mira cómo regalar algo que se abre, se gira y se recuerda.",ca_b:"Ver ideas →",
    ng_t:"¿Tienes un negocio?",ng_p:"Mira cómo una ruleta de premios hace que tus clientes giren, ganen y regresen.",ng_b:"Ver presentación →",
    ta_s:"para cada momento de la vida",ta_t:"Tarjetas para toda ocasión",ta_p:"Desde una graduación hasta un aniversario luctuoso: cada tarjeta se abre como carta, trae su propia animación y se personaliza con nombres, mensaje y fecha. El aniversario luctuoso trae textos para cualquier ser querido: bebé, niño o niña, joven, mamá, papá, abuelos, pareja o amistad. Toca una para ver la muestra.",
    ta_g1:"🎉 Para celebrar",ta_g2:"🤍 Para acompañar",ta_todas:"Ver todas las ocasiones",ta_pedir:"Quiero mandar una",
    tab_ruleta:"🎡 Ruleta",tab_cal:"🎄 Calendario",
    w_ideas:"Ideas rápidas",w_compartir:"Enviar mi ruleta",w_compartir_t:"Gira mi ruleta 🎁",w_sonido:"Sonido",w_regalo:"{n} te mandó esta ruleta. ¡Gírala! 🎁",w_regalo_anon:"Te mandaron esta ruleta. ¡Gírala! 🎁",w_de:"Tu nombre (opcional, para el enlace)",w_copiado:"¡Enlace de tu ruleta copiado!",
    k_p:"Así se ve un calendario de sorpresas: cada puertita se abre solo en su día. Toca las que ya se pueden abrir.",k_dia:"Día {n}",k_bloq:"Esta puertita se abre el {n} de diciembre 🔒",k_demo:"Modo muestra: fuera de diciembre puedes abrir todas.",k_reset:"Cerrar todas",k_quiero:"Quiero un calendario así",k_abiertas:"{n} de 24 abiertas",
    oc_lejos:"A distancia",
    l_s:"para quienes aman de lejos",l_t:"Un abrazo que cruza fronteras",l_p:"Para la familia que vive en otro país, para quien no puede viajar, para los que se extrañan. Un mensaje que se abre como carta, un abrazo virtual que se envía con el dedo y una ruleta de promesas para cuando se vuelvan a ver.",
    l_b1:"💌 Te recuerdo en la distancia",l_b2:"🎂 Felicitándote en la distancia",l_pedir:"Quiero mandar uno",l_tag1:"Abrazo virtual",l_tag2:"Cuenta regresiva para verse",l_tag3:"Ruleta de promesas",
    an_flag:"ATENCIÓN, NEGOCIOS",an_t1:"¿Tus clientes vienen una vez… y no regresan?",an_t2:"Mantenlos conectados contigo.",
    an_p:"Dales un motivo para volver cada semana: un premio, un cupón o una promoción nueva directo a su celular. Ellos juegan, ganan y regresan a tu negocio. Tú solo compartes un enlace o un código QR.",
    an_f1:"Ruleta de premios",an_f2:"Cupones digitales",an_f3:"Tarjeta de lealtad",an_f4:"Una promo cada día",
    an_cta:"¡Quiero que mis clientes regresen! →",an_wa:"Pregunta sin compromiso",
    an_n1t:"¡Ganaste!",an_n1:"2x1 en tu próxima visita",an_n2t:"Cupón nuevo",an_n2:"Hoy: postre gratis 🍰",
    bp_t:"¿Tienes un negocio?",bp_p:"Mantén a tus clientes conectados y volviendo con premios y cupones digitales.",bp_go:"Ver cómo →",
    n_kicker:"¿Tienes un negocio? Mira esto 👀",n_big1:"Tus clientes",n_big2:"juegan,",n_big3:"ganan y",n_big4:"regresan.",
    n_p:"Convierte cada visita en un premio: ruletas, cupones y calendarios de promociones con tu logo, listos para compartir por WhatsApp. Más divertido que un volante, y tus clientes vuelven a cobrar su premio.",
    sc_t:"Pruébalo: rasca y gana 🪙",sc_gano:"¡Ganaste!",sc_codigo:"Código:",sc_help:"Rasca con el dedo o con el mouse. Así de fácil se engancha tu cliente.",sc_revelar:"Rascar todo",sc_otra:"Otra tarjeta",sc_cover:"RASCA AQUÍ",
    n_precios:"Precios para negocios",n_ver_ej:"Ver ejemplo",n_cta_t:"Imagina esto con tu logo, tus colores y tus premios.",n_wa_btn:"¡Lo quiero para mi negocio!",
    biz:"Para negocios: ruletas de premios y cupones desde {p}",
    n1t:"Llama la atención",n1:"Un código QR en tu mostrador o un enlace en tus redes invita a girar. Es más divertido que un cupón de papel.",
    n2t:"Hace que regresen",n2:"El premio se cobra en tu local, así que el cliente tiene un motivo para volver. Ideal con tarjeta de sellos.",
    n3t:"Se comparte solo",n3:"Quien gana lo presume. El enlace corre por WhatsApp y redes sin que pagues anuncios.",
    n_cta:"Ver ejemplos para negocios",n_wa:"¡Hola! Tengo un negocio y me interesa una ruleta o calendario de promociones 🏪",
    o_copiar:"Copiar mensaje",o_correo:"Enviar por correo",o_copiado:"¡Mensaje copiado! Pégalo donde quieras.",
    q7:"¿Y si lo necesito muy pronto?",a7:"Escríbeme por WhatsApp. Si hay espacio, hago entregas urgentes. Las opciones de “Hazlo tú” las recibes al instante.",
    redes:"Síguenos",
    title:"Creaciones Orozco · Calendarios y ruletas de sorpresas"
  },
  en:{
    nav_crea:"Creations",nav_prueba:"Try it",nav_como:"How it works",nav_faq:"FAQ",nav_pedido:"Order",
    menu:"Menu",tema:"Toggle theme",
    lema:"Create your own calendar or wheel of surprises, discounts, coupons and free gifts.",
    hp:"Elegant, eye-catching digital cards, calendars and prize wheels made to surprise. People open them, play with them and share them.",
    cta1:"See our work",cta2:"Order mine on WhatsApp",
    t1:"Ready in 24–48 h",t2:"Spanish & English",t3:"Shared with a link",
    m_s:"our",m_t:"Creations",m_p:"Tap any of them to see the details and try it. Everything is customized with your names, photos and colors.",
    f_todo:"All",f_tarjetas:"💝 Wheel cards",f_calendarios:"🎄 Calendars",f_negocios:"🏪 Business",
    buscar:"Search: mom, far away, birthday, restaurant…",orden:"Sort",o_dest:"Featured",o_bajo:"Price: low to high",o_alto:"Price: high to low",
    vacio:"We couldn’t find creations matching that search.",limpiar:"Show all",
    ver:"See details",muestra:"Try the live sample",pedir_esta:"I want this one",nuevo:"New",desde:"From",instante:"Instant",
    incluye:"What’s included",cerrar:"Close",
    cat_tarjetas:"Wheel card",cat_calendarios:"Calendar",cat_negocios:"For business",
    w_s:"try it",w_t:"Spin the wheel",w_p:"This is what receiving one of our cards feels like. Write your own prizes and spin.",
    w_girar:"Spin!",w_editar:"Write your prizes (one per line, 2 to 10)",w_aplicar:"Update wheel",w_reset:"Reset",
    w_gana:"You got:",w_quiero:"I want one like this",w_otra:"Spin again",w_min:"Write at least 2 prizes.",
    c_s:"that easy",c_t:"How it works",
    p1t:"Pick your design",p1:"Browse the creations and tell me which one you like.",
    p2t:"Tell me your story",p2:"Answer a few simple questions on WhatsApp and book with a {a}% deposit.",
    p3t:"Get your link",p3:"In 24 to 48 hours I send you a draft, you review it and it’s ready to share.",
    b_s:"bilingual",b_t:"In Spanish, in English, or both",b_p:"For families where grandparents speak Spanish and grandkids speak English, and for businesses that want to reach their whole community.",
    o_s:"your order",o_t:"Build your order",o_p:"Fill in what you know and it arrives ready on WhatsApp. Nothing is charged until we confirm the details.",
    o_prod:"What would you like?",o_elige:"Choose a creation…",o_otro:"Another idea / not sure",
    o_nombre:"Your name",o_para:"Who is it for? (name)",o_ocasion:"Occasion or business",o_ocasion_ph:"E.g. anniversary, my mom’s birthday, my taco shop…",
    o_idioma:"Language",o_es:"Spanish",o_en:"English",o_ambos:"Both",
    o_fecha:"When do you need it?",o_notas:"Ideas, prizes or details",o_notas_ph:"Colors, phrases, prizes, photos you want to include…",
    o_enviar:"Send order on WhatsApp",o_guardado:"Your draft is saved on this device.",o_borrar:"Clear form",
    o_req:"Choose a creation and write your name.",o_fecha_err:"That date has already passed.",o_rapido:"For less than 2 days, ask me first if there’s room.",
    o_resumen:"Summary",o_precio:"Reference price",o_anticipo:"Deposit to book",
    q_s:"questions",q_t:"Frequently asked questions",
    q1:"How do I get it and share it?",a1:"I send you a link. You can share it by WhatsApp, text, email or social media. Whoever receives it opens it on their phone or computer, with nothing to download.",
    q2:"How long does it take?",a2:"Custom creations take 24 to 48 hours after you send the details. “Make it yourself” ones arrive instantly.",
    q3:"How do I pay?",a3:"You book with a {a}% deposit and pay the rest when you approve the final design. I’ll send you the payment options on WhatsApp.",
    q4:"Can I ask for changes?",a4:"Yes. I send you a draft to review and we adjust texts, colors or prizes before delivery.",
    q5:"Does it work for my business?",a5:"Yes. Prize wheels and promo calendars attract customers, give them a reason to come back and get shared on their own. They include your logo, colors and a WhatsApp button.",
    q6:"Can it be in English or in both languages?",a6:"Of course. It can be in Spanish, English or bilingual, so the whole family or all your customers can enjoy it.",
    f_t:"Ready to surprise someone?",f_p:"Message me and I’ll help you choose the best option for your gift or your business.",
    foot:"Custom cards & calendars",derechos:"All rights reserved.",
    hablemos:"Let’s talk",arriba:"Back to top",copiado:"Link copied!",compartir:"Share",
    wa:"Hi! I saw the Creaciones Orozco™ designs and I’m interested 😊",
    wa_item:"Hi! I’m interested in the “{n}” design from Creaciones Orozco™ 😊",
    wa_wheel:"Hi! I tried the wheel on your website and I want one like it 🎡",
    nav_neg:"Business",
    s_hoy:"{o} is today! {e}",s_dias:"{e} {n} days until {o}",s_manana:"{e} {o} is tomorrow!",s_antes:"Order yours before {f}",s_ultimo:"Ask me if there’s still room",s_ver:"See",s_cerrar:"Dismiss notice",
    oc_t:"What do you want to celebrate?",oc_amor:"Love",oc_mama:"Mom",oc_cumple:"Birthday",oc_papa:"Dad",oc_navidad:"Christmas",oc_negocio:"My business",oc_mas:"More occasions",
    rb_t:"Discount for my first customers",rb_p:"Spin the wheel and win up to 25% off your first creation.",rb_b:"Spin the wheel →",
    nv_t:"Christmas is here!",nv_p:"Open my Christmas card: there’s a gift inside and you can share it with your family.",nv_b:"Open card →",
    ca_t:"Birthdays & anniversaries",ca_p:"Someone has a birthday every day. See how to give a gift they open, spin and remember.",ca_b:"See ideas →",
    ng_t:"Own a business?",ng_p:"See how a prize wheel makes your customers spin, win and come back.",ng_b:"See presentation →",
    ta_s:"for every moment in life",ta_t:"Cards for every occasion",ta_p:"From a graduation to a remembrance anniversary: each card opens like a letter, has its own animation and is personalized with names, message and date. The remembrance card has texts for any loved one: baby or child, young person, mom, dad, grandparents, partner or friend. Tap one to see the sample.",
    ta_g1:"🎉 To celebrate",ta_g2:"🤍 To comfort",ta_todas:"See all occasions",ta_pedir:"I want to send one",
    tab_ruleta:"🎡 Wheel",tab_cal:"🎄 Calendar",
    w_ideas:"Quick ideas",w_compartir:"Send my wheel",w_compartir_t:"Spin my wheel 🎁",w_sonido:"Sound",w_regalo:"{n} sent you this wheel. Spin it! 🎁",w_regalo_anon:"Someone sent you this wheel. Spin it! 🎁",w_de:"Your name (optional, for the link)",w_copiado:"Your wheel link was copied!",
    k_p:"This is what a surprise calendar looks like: each little door opens only on its day. Tap the ones you can already open.",k_dia:"Day {n}",k_bloq:"This door opens on December {n} 🔒",k_demo:"Sample mode: outside December you can open them all.",k_reset:"Close all",k_quiero:"I want a calendar like this",k_abiertas:"{n} of 24 open",
    oc_lejos:"Far away",
    l_s:"for those who love from afar",l_t:"A hug that crosses borders",l_p:"For family living in another country, for those who can’t travel, for anyone missing someone. A message that opens like a letter, a virtual hug sent with your finger and a promise wheel for when you meet again.",
    l_b1:"💌 Missing you from afar",l_b2:"🎂 Celebrating you from afar",l_pedir:"I want to send one",l_tag1:"Virtual hug",l_tag2:"Countdown to meet",l_tag3:"Promise wheel",
    an_flag:"ATTENTION, BUSINESSES",an_t1:"Customers come once… and never come back?",an_t2:"Keep them connected to you.",
    an_p:"Give them a reason to come back every week: a prize, a coupon or a new deal right on their phone. They play, win and return to your business. You just share a link or a QR code.",
    an_f1:"Prize wheel",an_f2:"Digital coupons",an_f3:"Loyalty card",an_f4:"A deal every day",
    an_cta:"I want my customers back! →",an_wa:"Ask, no commitment",
    an_n1t:"You won!",an_n1:"Buy 1 get 1 on your next visit",an_n2t:"New coupon",an_n2:"Today: free dessert 🍰",
    bp_t:"Own a business?",bp_p:"Keep your customers connected and coming back with digital prizes and coupons.",bp_go:"See how →",
    n_kicker:"Own a business? Check this out 👀",n_big1:"Your customers",n_big2:"play,",n_big3:"win and",n_big4:"come back.",
    n_p:"Turn every visit into a prize: wheels, coupons and promo calendars with your logo, ready to share on WhatsApp. More fun than a flyer, and customers come back to claim their prize.",
    sc_t:"Try it: scratch & win 🪙",sc_gano:"You won!",sc_codigo:"Code:",sc_help:"Scratch with your finger or mouse. That’s how easily customers get hooked.",sc_revelar:"Scratch it all",sc_otra:"Another card",sc_cover:"SCRATCH HERE",
    n_precios:"Business pricing",n_ver_ej:"See example",n_cta_t:"Picture this with your logo, your colors and your prizes.",n_wa_btn:"I want it for my business!",
    biz:"For businesses: prize wheels & coupons from {p}",
    n1t:"Grabs attention",n1:"A QR code on your counter or a link on your social media invites people to spin. It’s more fun than a paper coupon.",
    n2t:"Brings them back",n2:"The prize is claimed at your shop, so customers have a reason to return. Great with a stamp card.",
    n3t:"Shares itself",n3:"Winners show it off. The link spreads on WhatsApp and social media without paying for ads.",
    n_cta:"See business examples",n_wa:"Hi! I have a business and I’m interested in a prize wheel or promo calendar 🏪",
    o_copiar:"Copy message",o_correo:"Send by email",o_copiado:"Message copied! Paste it anywhere.",
    q7:"What if I need it very soon?",a7:"Message me on WhatsApp. If there’s room, I do rush orders. “Make it yourself” options arrive instantly.",
    redes:"Follow us",
    title:"Creaciones Orozco · Surprise calendars & prize wheels"
  }
};

/* Sección de negocios: cinta de cupones y tarjeta "rasca y gana" de muestra */
window.CO_TICKER = {
  es:["🎟️ 2x1","🔥 15 % OFF","🍰 Postre gratis","🥤 Bebida gratis","☕ Café gratis","⭐ Tarjeta de lealtad","🎡 Gira y gana","🎁 Cupón sorpresa"],
  en:["🎟️ Buy 1 get 1","🔥 15% OFF","🍰 Free dessert","🥤 Free drink","☕ Free coffee","⭐ Loyalty card","🎡 Spin & win","🎁 Surprise coupon"]
};
window.CO_SCRATCH = [
  {code:"VUELVE15",es:"15 % de descuento en tu próxima visita",en:"15% off your next visit"},
  {code:"DULCE",es:"Postre gratis 🍰",en:"Free dessert 🍰"},
  {code:"2X1",es:"2x1 en bebidas 🥤",en:"Buy 1 get 1 drinks 🥤"},
  {code:"CAFE",es:"Café gratis ☕",en:"Free coffee ☕"},
  {code:"AMIGO10",es:"10 % para ti y un amigo",en:"10% off for you and a friend"}
];
