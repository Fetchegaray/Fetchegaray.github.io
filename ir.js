"use strict";
/* Lleva cada enlace viejo a la misma página de la dirección nueva. La web va a www; el menú y las apps, a app. */
(()=>{
  const p=location.pathname, web=p.match(/^\/SApps\/web(\/.*)?$/i), app=/^\/(SApps|prevision-meteo|BP-cal|tableros|SInt|Hull-Maint|DD-Mate|DistaCal|master)(\/|$)/.test(p);
  const u=(web?'https://www.sapps.com.ar'+(web[1]||'/'):app?'https://app.sapps.com.ar'+p:'https://app.sapps.com.ar/')+location.search+location.hash;
  document.getElementById('ir').href=u; location.replace(u);
})();
